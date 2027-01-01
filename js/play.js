// Play a full game against the computer, with the level you choose.

import { Chess } from "../vendor/chess.js";
import { bindBoard, drawBoard, legalTargets, askPromotion, colorName, findKing, materialBalance } from "./board.js";
import { chooseMove, levelById, levelForRating, LEVELS, STRONG_BOTS, ADAPTIVE } from "./engine.js";
import { searchStockfish } from "./stockfish.js";
import { addHistory, eloDelta, getState, saveState } from "./store.js";
import { awardXp } from "./academy/levels.js";
import { maybeAskForRating } from "./rate.js";
import { toast } from "./fx.js";
import { faceImg, myFaceImg } from "./faces.js";
import { moveSound, sound, haptic } from "./sound.js";
import { confetti } from "./fx.js";
import { hintFor } from "./review-explain.js";
import { sharePgn, toPgn } from "./pgn.js";
import { DRILLS, drillResult } from "./drills.js";
import { analyzeFen, describeEval, evalNumber, whiteShare } from "./analysis.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Rating steps for the five difficulty dots on an opponent card.
const PIP_STEPS = [650, 900, 1200, 1600, 2000];

// Clock choices: base seconds and increment per move. "none" is a relaxed game with no clock.
export const TIME_CONTROLS = [
  { id: "none", label: "No clock", sub: "Relaxed", wide: true },
  { id: "1+0", base: 60, inc: 0, label: "1+0", sub: "Bullet" },
  { id: "2+1", base: 120, inc: 1, label: "2+1", sub: "Bullet" },
  { id: "3+2", base: 180, inc: 2, label: "3+2", sub: "Blitz" },
  { id: "5+0", base: 300, inc: 0, label: "5+0", sub: "Blitz" },
  { id: "10+0", base: 600, inc: 0, label: "10+0", sub: "Rapid" },
  { id: "15+10", base: 900, inc: 10, label: "15+10", sub: "Rapid" },
];
const DEFAULT_GAME = { color: "r", time: "none", help: true, evalBar: true };

// Rating change. A new player moves faster (K 40 for 10 games, then 32, then 24 from game 30). The built-in bots are
// rated with an uncertainty of about 150, so their results count 30 percent less, and a loss to a bot far below you
// never costs more than 15 points.
export function ratingChange(before, opponent, score, games, builtIn) {
  const k = games < 10 ? 40 : games < 30 ? 32 : 24;
  let { delta } = eloDelta(before, opponent, score, k);
  if (builtIn) delta = Math.round(delta * 0.7);
  if (score === 0 && opponent <= before - 300) delta = Math.max(delta, -15);
  return { delta, rating: Math.max(400, Math.min(2600, before + delta)) };
}

/* ---------- engine worker ---------- */

let worker = null;
let workerBroken = false;
let requestId = 0;
const pending = new Map();

function getWorker() {
  if (worker || workerBroken) return worker;
  try {
    worker = new Worker(new URL("./engine-worker.js", import.meta.url), { type: "module" });
    worker.onmessage = (event) => {
      const resolve = pending.get(event.data.id);
      if (resolve) {
        pending.delete(event.data.id);
        resolve(event.data.move);
      }
    };
    worker.onerror = () => {
      workerBroken = true;
      worker = null;
      for (const resolve of pending.values()) resolve(null);
      pending.clear();
    };
  } catch {
    workerBroken = true;
    worker = null;
  }
  return worker;
}

// A bot driven by Stockfish at a fixed Elo. If Stockfish cannot start, the strongest built-in level plays instead.
async function stockfishMove(fen, level, movetime = 350) {
  try {
    const found = await searchStockfish(fen, { elo: level.rating, movetime, depth: 18 });
    if (found.uci) return { from: found.uci.slice(0, 2), to: found.uci.slice(2, 4), promotion: found.uci[4] };
  } catch {
    /* use the built-in engine below */
  }
  return null;
}

function engineMove(fen, options) {
  if (options.level && options.level.engine === "stockfish") {
    return stockfishMove(fen, options.level, options.movetime).then(
      (move) => move || engineMove(fen, { level: LEVELS[LEVELS.length - 1] }),
    );
  }
  const active = getWorker();
  if (!active) return Promise.resolve(chooseMove(fen, options));
  return new Promise((resolve) => {
    const id = ++requestId;
    pending.set(id, resolve);
    active.postMessage({ id, fen, options });
    setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        resolve(chooseMove(fen, options));
      }
    }, 8000);
  });
}

/* ---------- view ---------- */

export function createPlayView(ui) {
  let game = null;
  let meta = null;
  let selected = null;
  let timer = null;
  let lastSetup = null;

  bindBoard(ui.board, onSquare);
  ui.flip.addEventListener("click", () => {
    if (!meta) return;
    meta.flip = !meta.flip;
    render();
    paintEval();
  });
  ui.reviewBtn.addEventListener("click", () => {
    if (!game || !meta || !ui.onReview) return;
    ui.onReview({ moves: game.history(), color: meta.playerColor, opponent: meta.botName, result: meta.result, opponentRating: meta.botRating, ratingBefore: meta.ratingBefore ?? getState().play.rating, at: meta.startedAt });
  });
  // Back to Play, or to the League for a league game. The game-over sheet always goes away first.
  function leaveGame() {
    const exit = meta && meta.mode === "league" ? meta.onExit : null;
    showSetup();
    if (exit) exit();
  }
  ui.newBtn.addEventListener("click", leaveGame);
  // The result sheet can be tucked down to a handle, to look at the final position and the moves.
  const grab = document.getElementById("goGrab");
  grab.addEventListener("click", () => {
    const tucked = ui.sheet.classList.toggle("tucked");
    grab.setAttribute("aria-expanded", String(!tucked));
  });
  ui.lastGame.addEventListener("click", (event) => {
    const act = event.target.closest("[data-act]")?.dataset.act;
    if (act === "practise" && ui.onPractice) return ui.onPractice();
    const item = lastReviewable();
    if (act === "review" && item && ui.onReview) ui.onReview({ moves: item.moves.split(" "), color: item.color, opponent: item.opponent || "Opponent", result: item.result, opponentRating: item.opponentRating, ratingBefore: item.ratingBefore, at: item.at });
  });
  ui.hint.addEventListener("click", giveHint);
  ui.undo.addEventListener("click", takeBack);
  const showMenu = (on) => ui.menu.classList.toggle("hidden", !on);
  ui.menuBtn.addEventListener("click", () => showMenu(true));
  document.getElementById("gameMenuClose").addEventListener("click", () => showMenu(false));
  document.getElementById("gameMenuBackdrop").addEventListener("click", () => showMenu(false));
  document.getElementById("playPgn").addEventListener("click", async () => {
    showMenu(false);
    if (!game || !meta) return;
    const how = await sharePgn(toPgn({ moves: game.history(), color: meta.playerColor, opponent: meta.botName, result: meta.result || "", player: getState().profile.name, opponentRating: meta.botRating, ratingBefore: meta.ratingBefore ?? getState().play.rating }), "Chess game");
    if (how === "copied") toast("PGN copied");
    else if (how === "failed") toast("Could not copy the PGN");
  });
  ui.resign.addEventListener("click", () => {
    showMenu(false);
    if (!meta || meta.result) return;
    if (!window.confirm("Resign this game? It counts as a loss.")) return;
    finish("loss", "You resigned");
  });
  // Leave: the game is saved after every move, so it waits for you in Play (a game with no move yet is dropped).
  ui.leave.addEventListener("click", () => {
    if (!meta) return;
    if (!meta.result && game.history().length) {
      saveOngoing();
      toast("Game saved. It waits under Ongoing games in Play.");
    }
    leaveGame(); // also stops the clock, so a timed game cannot run out while you are away
  });
  // Rematch: same opponent and rules, colours swapped.
  ui.again.addEventListener("click", () => {
    if (!lastSetup) return;
    if (lastSetup.mode === "drill") return startGame({ ...lastSetup }); // a drill keeps your side
    const swapped = meta && meta.playerColor ? (meta.playerColor === "w" ? "b" : "w") : lastSetup.color;
    startGame({ ...lastSetup, color: swapped });
  });
  ui.setupBack.addEventListener("click", leaveGame);

  buildBotCards();
  renderOngoing();
  renderLastGame();

  // Opponents as character cards: the adaptive coach on top, then Beginner, Club and Stockfish groups.
  function buildBotCards() {
    ui.botList.innerHTML = "";
    ui.botList.appendChild(botCard({
      key: "adaptive",
      face: ADAPTIVE.face,
      name: ADAPTIVE.name,
      sub: ADAPTIVE.title,
      rating: null,
      note: ADAPTIVE.note,
      adaptive: true,
    }));
    // One clear way to play (Coach Ada, at your level); the other opponents are one tap away.
    const more = document.createElement("button");
    more.type = "button";
    more.className = "ghost wide more-bots";
    more.textContent = "Choose another opponent";
    more.addEventListener("click", () => {
      const open = ui.botList.classList.toggle("collapsed");
      more.textContent = open ? "Choose another opponent" : "Hide the other opponents";
    });
    ui.botList.classList.add("collapsed");
    ui.botList.appendChild(more);
    const groups = [
      ["Beginner", LEVELS.filter((level) => level.rating < 1000)],
      ["Club", LEVELS.filter((level) => level.rating >= 1000)],
      ["Stockfish", STRONG_BOTS],
    ];
    for (const [title, levels] of groups) {
      const section = document.createElement("div");
      section.className = "bot-section";
      section.innerHTML = `<h3 class="label">${title}</h3><div class="bot-grid"></div>`;
      for (const level of levels) {
        section.querySelector(".bot-grid").appendChild(botCard({
          key: level.id,
          face: level.face,
          name: level.name,
          sub: level.title,
          rating: level.rating,
          approx: !level.engine, // the built-in levels are measured estimates; Stockfish levels are exact
          engine: !!level.engine,
          note: level.note,
        }));
      }
      ui.botList.appendChild(section);
    }
  }

  function botCard({ key, face, name, sub, rating, note, adaptive, approx, engine }) {
    const card = document.createElement("button");
    card.type = "button";
    const tier = rating < 900 ? 1 : rating < 1200 ? 2 : rating < 1600 ? 3 : 4;
    card.className = "bot-card" + (adaptive ? " adaptive" : ` t${tier}`) + (engine ? " engine" : "");
    const pipCount = rating ? Math.min(5, 1 + PIP_STEPS.filter((step) => rating >= step).length) : 0;
    const pips = rating
      ? `<span class="pips" aria-label="Difficulty ${pipCount} of 5">${[1, 2, 3, 4, 5].map((n) => `<i class="pip${n <= pipCount ? " on" : ""}"></i>`).join("")}</span>`
      : "";
    card.innerHTML = `
      <span class="bot-face" aria-hidden="true">${faceImg(name)}</span>
      <span class="bot-text">
        <b>${name}</b>
        ${engine ? '<span class="engine-tag">Stockfish</span>' : ""}
        <small>${sub}</small>
        <em>${note}</em>
      </span>
      <span class="bot-rating">${rating ? (approx ? "~" : "") + rating : "Plays at your level"}</span>
      ${pips}
    `;
    card.addEventListener("click", () => {
      openGameSheet({
        key,
        adaptive: !!adaptive,
        level: adaptive ? levelForRating(getState().play.rating) : levelById(key),
        botRating: adaptive ? getState().play.rating : rating,
        botName: name,
        face,
        approx: !!approx,
      });
    });
    return card;
  }

  /* ---------- new game sheet: colour, clock and help ---------- */

  const sheet = document.getElementById("gameSheet");
  let chosenOpponent = null; // the opponent chosen on the card, until Start is tapped
  let choice = { ...DEFAULT_GAME };

  function renderSheet() {
    for (const button of sheet.querySelectorAll("#segColor button")) {
      button.setAttribute("aria-checked", String(button.dataset.value === choice.color));
    }
    for (const button of sheet.querySelectorAll("#timeGrid button")) {
      button.setAttribute("aria-checked", String(button.dataset.value === choice.time));
    }
    document.getElementById("helpToggle").checked = choice.help;
    document.getElementById("evalToggle").checked = choice.evalBar;
    const note = document.getElementById("ratedNote");
    note.classList.toggle("casual", choice.help);
    note.innerHTML = choice.help
      ? "<b>Rated unless you use help.</b> A hint or a take back makes the game casual, with no rating change."
      : "<b>Rated.</b> No hints and no take backs: your rating changes with the result.";
  }

  function buildTimeGrid() {
    const grid = document.getElementById("timeGrid");
    grid.innerHTML = "";
    for (const control of TIME_CONTROLS) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "radio");
      button.className = "time-btn" + (control.wide ? " wide" : "");
      button.dataset.value = control.id;
      button.innerHTML = `<b>${control.label}</b><small>${control.sub}</small>`;
      grid.appendChild(button);
    }
  }

  function openGameSheet(opponent) {
    chosenOpponent = opponent;
    const saved = getState().profile.game || {};
    choice = { ...DEFAULT_GAME, ...saved };
    document.getElementById("sheetFace").innerHTML = faceImg(opponent.botName);
    document.getElementById("sheetName").textContent = opponent.botName;
    document.getElementById("sheetRating").textContent = opponent.adaptive
      ? `Plays near ${opponent.botRating}`
      : `${opponent.approx ? "~" : ""}${opponent.botRating} rating`;
    renderSheet();
    sheet.classList.remove("hidden");
  }

  function closeGameSheet() {
    sheet.classList.add("hidden");
    chosenOpponent = null;
  }

  buildTimeGrid();
  document.getElementById("sheetBackdrop").addEventListener("click", closeGameSheet);
  document.getElementById("sheetClose").addEventListener("click", closeGameSheet);
  document.getElementById("segColor").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    choice.color = button.dataset.value;
    renderSheet();
  });
  document.getElementById("timeGrid").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    choice.time = button.dataset.value;
    renderSheet();
  });
  document.getElementById("helpToggle").addEventListener("change", (event) => {
    choice.help = event.target.checked;
    renderSheet();
  });
  document.getElementById("evalToggle").addEventListener("change", (event) => {
    choice.evalBar = event.target.checked;
    renderSheet();
  });
  document.getElementById("sheetStart").addEventListener("click", () => {
    if (!chosenOpponent) return;
    const opponent = chosenOpponent;
    getState().profile.game = { ...choice };
    saveState();
    closeGameSheet();
    startGame({ ...opponent, color: choice.color, time: choice.time, help: choice.help, evalBar: choice.evalBar });
  });

  // The newest finished game that can be reviewed, so it is one tap away after you start something new.
  function lastReviewable() {
    return getState().history.find((item) => item.kind !== "puzzle" && item.color && item.moves && item.plies >= 4) || null;
  }

  const esc = (text) => String(text ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function renderLastGame() {
    const item = lastReviewable();
    const waiting = getState().gameMistakes.length;
    ui.lastGame.classList.toggle("hidden", !item);
    if (!item) return;
    const verb = item.result === "win" ? "Won" : item.result === "draw" ? "Drew" : "Lost";
    ui.lastGame.innerHTML = `
      <button type="button" class="lg-main" data-act="review"><span><small>Last game</small><b>${verb} against ${esc(item.opponent || "a bot")}</b></span><span class="lg-go">Review</span></button>
      ${waiting ? `<button type="button" class="lg-practise" data-act="practise"><b>Practise ${waiting} mistake${waiting === 1 ? "" : "s"} from your games</b><span aria-hidden="true">&rsaquo;</span></button>` : ""}`;
  }

  function showSetup() {
    document.body.classList.remove("in-game");
    ui.sheet.classList.add("hidden");
    meta = null;
    game = null;
    selected = null;
    stopClock();
    ui.setup.classList.remove("hidden");
    ui.panel.classList.add("hidden");
    window.scrollTo(0, 0);
    renderLastGame();
    ui.turn.textContent = "Pick an opponent";
    drawBoard(ui.board, { game: new Chess(), locked: true, lastMove: null });
    renderOngoing();
  }

  /* ---------- who is ahead ---------- */

  let evalToken = 0;

  async function updateEval() {
    if (!game || !meta) return;
    const mine = ++evalToken;
    const session = meta;
    if (document.hidden) return; // battery: no analysis in the background
    // The bar follows the position on the board: the live one, or the move you stepped back to.
    const shownFen = () => (meta.view == null || meta.view >= game.history().length ? game.fen() : positionAt(meta.view).fen());
    const fen = shownFen();
    const key = fen.split(" ").slice(0, 4).join(" ");
    meta.evalCache = meta.evalCache || {};
    if (meta.evalCache[key]) {
      meta.lastEval = meta.evalCache[key];
      return paintEval();
    }
    // Low Power Mode keeps the bar, with a lighter search.
    const light = !!window.__lowPower;
    const analysis = await analyzeFen(fen, light ? { sfDepth: 7, sfTime: 60, depth: 2, budget: 80 } : { sfDepth: 10, sfTime: 110, depth: 3, budget: 160 });
    if (session !== meta || !analysis) return;
    meta.evalCache[key] = analysis;
    if (mine !== evalToken || shownFen() !== fen) return; // you moved on while it was thinking
    meta.lastEval = analysis;
    paintEval();
  }

  function paintEval() {
    if (!meta || !meta.lastEval) return;
    const analysis = meta.lastEval;
    const bottom = orientation();
    const share = whiteShare(analysis.score);
    ui.evalFill.style.height = `${Math.round((bottom === "w" ? share : 1 - share) * 100)}%`;
    ui.evalFill.classList.toggle("fill-black", bottom === "b");
    ui.evalBar.classList.toggle("bar-white", bottom === "b");
    ui.evalNum.textContent = analysis.over ? (analysis.score === 0 ? "½" : "#") : evalNumber(analysis, bottom);
    const sentence = analysis.over ? "" : describeEval(analysis, meta.playerColor, meta.botName);
    const number = analysis.over ? "" : evalNumber(analysis, meta.playerColor);
    ui.evalText.textContent = sentence ? `${sentence.replace(/\.$/, "")} · ${number}` : "";
    const mineScore = (analysis.score * (meta.playerColor === "w" ? 1 : -1)) / 100;
    ui.evalText.classList.toggle("ahead", !analysis.over && mineScore >= 0.4);
    ui.evalText.classList.toggle("behind", !analysis.over && mineScore <= -0.4);
  }

  function startGame(setup) {
    lastSetup = { ...setup, resume: null };
    game = setup.fen ? new Chess(setup.fen) : new Chess();
    const resume = setup.resume || null;
    if (resume) for (const san of resume.moves) game.move(san);
    const playerColor = resume ? resume.color : setup.color === "w" || setup.color === "b" ? setup.color : Math.random() < 0.5 ? "w" : "b";
    const control = TIME_CONTROLS.find((entry) => entry.id === (resume ? resume.time : setup.time) && entry.base) || null;
    const last = game.history({ verbose: true }).slice(-1)[0];
    meta = {
      id: resume ? resume.id : `g${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
      control,
      clock: control ? (resume && resume.clock ? { ...resume.clock } : { w: control.base * 1000, b: control.base * 1000 }) : null,
      lastTick: performance.now(),
      help: setup.mode === "league" ? false : resume ? resume.help !== false : setup.help !== false, // a league game is a rated match: no hints, no take backs
      evalBar: resume ? resume.evalBar !== false : setup.evalBar !== false,
      casual: resume ? !!resume.casual : false,
      mode: setup.mode || "play",
      drill: setup.drill || null,
      level: setup.level,
      adaptive: !!setup.adaptive,
      botRating: setup.botRating,
      botName: setup.botName,
      face: setup.face,
      playerColor,
      lastMove: last ? { from: last.from, to: last.to } : null,
      view: null, // null: the live position; a number: looking at the position after that many moves
      unseen: false,
      thinking: false,
      result: null,
      hint: null,
      flip: false,
      hintUsed: resume ? resume.hintUsed || 0 : 0,
      elapsed: resume && resume.elapsed ? { ...resume.elapsed } : { w: 0, b: 0 }, // milliseconds, for games without a clock
      round: setup.round,
      season: setup.season,
      onEnd: setup.onEnd || null,
      onExit: setup.onExit || null,
      startedAt: resume ? resume.startedAt : Date.now(),
    };
    selected = null;
    document.body.classList.add("in-game");
    ui.sheet.classList.add("hidden");
    window.scrollTo(0, 0);
    ui.setup.classList.add("hidden");
    ui.panel.classList.remove("hidden");
    ui.panel.classList.remove("over");
    ui.result.className = "result hidden";
    ui.moves.innerHTML = "";
    ui.again.classList.add("hidden");
    ui.reviewBtn.classList.add("hidden");
    ui.resign.classList.remove("hidden");
    ui.setupBack.textContent = meta.mode === "league" ? "Back to league" : "Change opponent";
    // The rules chosen for this game: help buttons and the evaluation bar can be switched off.
    ui.hint.classList.toggle("hidden", !meta.help);
    ui.undo.classList.toggle("hidden", !meta.help);
    ui.evalBar.classList.toggle("hidden", !meta.evalBar);
    ui.evalText.textContent = "";
    window.dispatchEvent(new Event("resize"));
    startClock();
    render();
    if (meta.evalBar) updateEval();
    saveOngoing();

    if (game.turn() !== playerColor) botTurn();
  }

  /* ---------- ongoing games: saved after every move, so you can leave and come back ---------- */

  function saveOngoing() {
    if (!meta || meta.result || meta.mode === "drill" || !game.history().length) return; // nothing to come back to yet
    const list = getState().ongoing;
    const entry = {
      id: meta.id,
      mode: meta.mode,
      round: meta.round,
      season: meta.season,
      level: meta.level,
      adaptive: meta.adaptive,
      botRating: meta.botRating,
      botName: meta.botName,
      face: meta.face,
      color: meta.playerColor,
      time: meta.control ? meta.control.id : "none",
      help: meta.help,
      evalBar: meta.evalBar,
      casual: meta.casual,
      hintUsed: meta.hintUsed,
      clock: meta.clock,
      elapsed: meta.elapsed,
      startedAt: meta.startedAt,
      moves: game.history(),
      turn: game.turn(),
      at: Date.now(),
    };
    const index = list.findIndex((item) => item.id === entry.id);
    if (index >= 0) list[index] = entry;
    else list.unshift(entry);
    saveState({ silent: true });
  }

  function dropOngoing(id) {
    const state = getState();
    const next = state.ongoing.filter((item) => item.id !== id);
    if (next.length !== state.ongoing.length) {
      state.ongoing = next;
      saveState({ silent: true });
    }
  }

  function resumeGame(entry) {
    if (entry.mode === "league") {
      if (ui.onResumeLeague) ui.onResumeLeague(entry);
      return;
    }
    startGame({ ...entry, time: entry.time, resume: entry, mode: "play" });
  }

  function renderOngoing() {
    const list = getState().ongoing.filter((item) => item.mode !== "league" || leagueEntryIsCurrent(item));
    ui.ongoingBox.classList.toggle("hidden", list.length === 0);
    ui.ongoingList.innerHTML = "";
    for (const item of list) {
      const mine = item.turn === item.color;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ongoing-card" + (mine ? " turn" : "");
      const rated = item.botRating ? ` · ${item.botRating}` : "";
      button.innerHTML = `
        <span class="avatar">${faceImg(item.botName)}</span>
        <span class="ongoing-text"><b>${esc(item.botName)}${rated}</b><small>${mine ? "Your move" : "Their move"} · ${Math.ceil(item.moves.length / 2)} moves${item.time !== "none" ? " · " + item.time : ""}</small></span>
        <span class="tag">${item.mode === "league" ? "League" : "Bot"}</span>
        <span class="go">Resume</span>`;
      button.addEventListener("click", () => resumeGame(item));
      ui.ongoingList.appendChild(button);
    }
  }

  function leagueEntryIsCurrent(item) {
    const league = getState().league;
    return item.round === league.round && (item.season || 1) === (league.season || 1);
  }

  function tick() {
    if (!meta || meta.result) return;
    const now = performance.now();
    const spent = Math.min(1500, now - meta.lastTick); // a paused app must not burn the whole clock
    meta.lastTick = now;
    const side = game.turn();
    if (meta.clock) {
      meta.clock[side] -= spent;
      if (meta.clock[side] <= 0) {
        meta.clock[side] = 0;
        renderClocks();
        const mine = side === meta.playerColor;
        finish(mine ? "loss" : "win", mine ? "You ran out of time" : `${meta.botName} ran out of time`);
        return;
      }
    } else {
      meta.elapsed[side] += spent;
    }
    renderClocks();
  }

  function startClock() {
    stopClock();
    meta.lastTick = performance.now();
    timer = setInterval(tick, 100);
    renderClocks();
  }

  // The mover gets the increment after a move.
  function addIncrement(side) {
    if (meta && meta.clock && meta.control && meta.control.inc) meta.clock[side] += meta.control.inc * 1000;
  }

  function stopClock() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  // m:ss, and tenths of a second in the last ten seconds of a countdown.
  function formatTime(ms, countdown) {
    if (countdown && ms < 10000) return (Math.max(0, ms) / 1000).toFixed(1);
    const seconds = countdown ? Math.ceil(ms / 1000) : Math.floor(ms / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function renderClocks() {
    if (!meta) return;
    const theirs = meta.playerColor === "w" ? "b" : "w";
    const countdown = !!meta.clock;
    const value = (side) => (countdown ? meta.clock[side] : meta.elapsed[side]);
    ui.botClock.textContent = formatTime(value(theirs), countdown);
    ui.meClock.textContent = formatTime(value(meta.playerColor), countdown);
    const turn = meta.result ? null : game.turn();
    ui.botClock.classList.toggle("active", turn === theirs);
    ui.meClock.classList.toggle("active", turn === meta.playerColor);
    ui.botClock.classList.toggle("elapsed", !countdown);
    ui.meClock.classList.toggle("elapsed", !countdown);
    ui.botClock.classList.toggle("low", countdown && meta.clock[theirs] < 10000);
    ui.meClock.classList.toggle("low", countdown && meta.clock[meta.playerColor] < 10000);
  }

  function isPlayerTurn() {
    return !!meta && !meta.result && !meta.thinking && meta.view == null && game.turn() === meta.playerColor;
  }

  function orientation() {
    if (!meta) return "w";
    return meta.flip ? (meta.playerColor === "w" ? "b" : "w") : meta.playerColor;
  }

  // The pieces of `color` that are no longer on the board, as small icons (queens first).
  function capturedHtml(color) {
    const start = { q: 1, r: 2, b: 2, n: 2, p: 8 };
    const left = { q: 0, r: 0, b: 0, n: 0, p: 0 };
    for (const row of game.board()) for (const piece of row) if (piece && piece.color === color && piece.type !== "k") left[piece.type] += 1;
    let html = "";
    for (const type of ["q", "r", "b", "n", "p"]) {
      for (let i = 0; i < Math.max(0, start[type] - left[type]); i += 1) html += `<img src="assets/pieces/${color}${type.toUpperCase()}.svg" alt="" draggable="false">`;
    }
    return html;
  }

  function render() {
    if (!game || !meta) return;
    const total = game.history().length;
    const live = meta.view == null || meta.view >= total;
    const shown = live ? game : positionAt(meta.view);
    const shownHistory = shown.history({ verbose: true });
    const lastShown = shownHistory[shownHistory.length - 1];
    const lastMove = live ? meta.lastMove : lastShown ? { from: lastShown.from, to: lastShown.to } : null;
    // An arrow shows the move that was just played, so you never lose track of what the opponent did.
    const arrow = lastMove && (!live || isPlayerTurn() || meta.result) ? lastMove : null;
    const targets = live && selected ? legalTargets(game, selected) : new Map();
    const givesCheck = live && shown.inCheck() && game.history().length !== meta.flashedAt;
    if (givesCheck) {
      meta.flashedAt = game.history().length;
      ui.board.classList.remove("flash-check");
      void ui.board.offsetWidth;
      ui.board.classList.add("flash-check");
    }
    drawBoard(ui.board, {
      game: shown,
      orientation: orientation(),
      selected: live ? selected : null,
      targets,
      lastMove,
      checkSquare: shown.inCheck() ? findKing(shown, shown.turn()) : null,
      slow: !!lastShown && live && lastShown.color !== meta.playerColor, // the bot's piece travels slowly
      locked: !isPlayerTurn(),
      hint: live ? meta.hint : null,
      marks: arrow ? { arrows: [{ from: arrow.from, to: arrow.to, color: "gold" }] } : null,
    });

    const opponentColor = meta.playerColor === "w" ? "b" : "w";
    ui.botAvatar.innerHTML = faceImg(meta.botName);
    ui.botName.textContent = meta.botName;
    ui.botSub.textContent = meta.adaptive
      ? `Adaptive · plays near ${meta.botRating}`
      : meta.level.engine === "stockfish"
        ? `Stockfish · rated ${meta.level.rating}`
        : `Level ${meta.level.id} · rated about ${meta.level.rating}`;
    ui.meAvatar.innerHTML = myFaceImg();
    ui.meName.textContent = getState().profile.name || "You";
    ui.meSub.textContent = `${colorName(meta.playerColor)} · ${getState().play.rating} play rating${meta.casual ? " · casual" : ""}`;

    const balance = materialBalance(game);
    const mine = meta.playerColor === "w" ? balance : -balance;
    // What each side has captured, as small pieces, with the lead as a number.
    ui.botMaterial.innerHTML = capturedHtml(meta.playerColor) + (mine < 0 ? `<b>+${-mine}</b>` : "");
    ui.meMaterial.innerHTML = capturedHtml(opponentColor) + (mine > 0 ? `<b>+${mine}</b>` : "");
    ui.botAvatar.closest(".player-strip").classList.toggle("turn", !meta.result && game.turn() === opponentColor);
    ui.meAvatar.closest(".player-strip").classList.toggle("turn", !meta.result && game.turn() === meta.playerColor);

    ui.turn.textContent = meta.result
      ? "Game over"
      : meta.thinking
        ? `${meta.botName} is thinking…`
        : isPlayerTurn()
          ? "Your move"
          : "";

    ui.status.textContent = meta.result
      ? "Game over"
      : meta.thinking
        ? `${meta.botName} is thinking…`
        : isPlayerTurn()
          ? `Your move - ${colorName(meta.playerColor)}`
          : `${meta.botName} to move`;

    renderMoves();
    renderClocks();
  }

  // The game as it stood after `ply` moves.
  function positionAt(ply) {
    const replay = new Chess();
    for (const move of game.history({ verbose: true }).slice(0, ply)) replay.move(move);
    return replay;
  }

  function renderMoves() {
    const history = game.history({ verbose: true });
    const viewing = meta.view != null && meta.view < history.length;
    const current = viewing ? meta.view : history.length;
    ui.moves.innerHTML = "";
    if (!history.length) {
      const empty = document.createElement("span");
      empty.className = "move-empty";
      empty.textContent = "Moves will show up here. Tap one to look back at it.";
      ui.moves.appendChild(empty);
    }
    history.forEach((move, index) => {
      if (index % 2 === 0) {
        const number = document.createElement("span");
        number.className = "mv-no";
        number.textContent = `${index / 2 + 1}.`;
        ui.moves.appendChild(number);
      }
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "mv-chip" + (index + 1 === current ? " current" : "");
      chip.dataset.ply = String(index + 1);
      chip.textContent = move.san;
      ui.moves.appendChild(chip);
    });
    const active = ui.moves.querySelector(".mv-chip.current");
    if (active) ui.moves.scrollLeft = active.offsetLeft - ui.moves.clientWidth / 2 + active.clientWidth / 2;
    ui.navFirst.disabled = ui.navPrev.disabled = current === 0;
    ui.navNext.disabled = ui.navLast.disabled = !viewing;
    ui.navLive.classList.toggle("hidden", !viewing);
    ui.navLive.classList.toggle("fresh", viewing && meta.unseen);
    ui.navLive.textContent = meta.unseen ? "New move: back to the game" : "Back to the game";
  }

  // Look back at the game: step through it or tap any move. The board is read-only until you return.
  function viewPly(ply) {
    if (!meta || !game) return;
    const total = game.history().length;
    selected = null;
    const next = Math.max(0, ply);
    const before = meta.view == null ? total : meta.view;
    meta.view = next >= total ? null : next;
    if (meta.view == null) meta.unseen = false;
    render();
    if (meta.evalBar) updateEval();
    // stepping forward replays the move with its sound
    if (next === before + 1) {
      const move = game.history({ verbose: true })[next - 1];
      if (move) moveSound(move, false);
    }
  }
  const currentPly = () => (meta.view == null ? game.history().length : meta.view);
  ui.navFirst.addEventListener("click", () => meta && viewPly(0));
  ui.navPrev.addEventListener("click", () => meta && viewPly(currentPly() - 1));
  ui.navNext.addEventListener("click", () => meta && viewPly(currentPly() + 1));
  ui.navLast.addEventListener("click", () => meta && viewPly(game.history().length));
  ui.navLive.addEventListener("click", () => meta && viewPly(game.history().length));
  ui.moves.addEventListener("click", (event) => {
    const chip = event.target.closest(".mv-chip");
    if (chip && meta) viewPly(Number(chip.dataset.ply));
  });

  function onSquare(square) {
    if (!game || !meta || !isPlayerTurn()) return;
    const piece = game.get(square);

    if (selected) {
      const targets = legalTargets(game, selected);
      if (targets.has(square)) {
        meta.hint = null;
        playMove(selected, square);
        return;
      }
    }

    if (piece && piece.color === meta.playerColor) {
      selected = selected === square ? null : square;
    } else {
      selected = null;
    }
    render();
  }

  async function playMove(from, to) {
    const piece = game.get(from);
    let promotion;
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
      promotion = await askPromotion(ui.promo, ui.board, piece.color);
      if (!promotion) return;
    }
    const session = meta;
    if (!session || session !== meta || meta.result) return;

    const move = game.move({ from, to, promotion: promotion || undefined });
    if (!move) return;
    addIncrement(move.color);
    meta.lastMove = { from: move.from, to: move.to };
    selected = null;
    render();
    moveSound(move, game.inCheck());
    saveOngoing();

    if (checkEnd()) return;
    botTurn();
  }

  async function botTurn() {
    if (!meta || meta.result) return;
    const session = meta;
    session.thinking = true;
    render();
    await sleep(meta.clock ? 100 : 320);
    if (session !== meta || meta.result) return;

    const fen = game.fen();
    const level = meta.level;
    // With a clock the bot thinks for a share of its remaining time, so a fast game stays fast.
    const botSide = meta.playerColor === "w" ? "b" : "w";
    const share = meta.clock ? Math.max(60, Math.min(1500, meta.clock[botSide] / 30)) : null;
    const started = performance.now();
    const move = await engineMove(fen, share ? { level, budget: Math.min(level.budget ?? 800, share), movetime: Math.min(350, share) } : { level });
    if (session !== meta || meta.result) return;
    // The reply should not be a blink: at least a short beat in a relaxed game, a tiny one with a clock.
    await sleep(Math.max(0, (meta.clock ? 250 : 900) - (performance.now() - started)));
    if (session !== meta || meta.result) return;

    if (!move) {
      checkEnd();
      session.thinking = false;
      render();
      return;
    }
    const played = game.move(move);
    addIncrement(played.color);
    meta.lastMove = { from: move.from, to: move.to };
    if (meta.view != null) meta.unseen = true;
    meta.thinking = false;
    render();
    moveSound(played, game.inCheck());
    if (meta.evalBar) updateEval();
    saveOngoing();
    checkEnd();
  }

  function checkEnd() {
    if (!meta || meta.result) return true;
    if (game.isCheckmate()) {
      finish(game.turn() === meta.playerColor ? "loss" : "win", "Checkmate");
      return true;
    }
    if (game.isStalemate()) {
      finish("draw", "Stalemate");
      return true;
    }
    if (game.isInsufficientMaterial()) {
      finish("draw", "Not enough pieces to mate");
      return true;
    }
    if (game.isThreefoldRepetition()) {
      finish("draw", "Threefold repetition");
      return true;
    }
    if (game.isDraw()) {
      finish("draw", "Draw");
      return true;
    }
    return false;
  }

  function finish(result, reason) {
    if (!meta || meta.result) return;
    meta.result = result;
    stopClock();
    selected = null;
    dropOngoing(meta.id);
    if (meta.mode === "drill") return finishDrill(result, reason);

    const play = getState().play;
    const score = result === "win" ? 1 : result === "draw" ? 0.5 : 0;
    const before = play.rating;
    meta.ratingBefore = before; // the review and the PGN show the ratings as they were in this game
    // A game where you used a hint or a take back is casual: it counts in your record but not in your rating.
    const { delta, rating } = meta.casual ? { delta: 0, rating: before } : ratingChange(before, meta.botRating, score, play.games, !meta.level.engine);
    play.rating = rating;
    play.games += 1;
    if (result === "win") play.wins += 1;
    else if (result === "draw") play.draws += 1;
    else play.losses += 1;

    // XP: 30 for a win, 18 for a draw, 12 for a loss; half in a casual game.
    let xp = result === "win" ? 30 : result === "draw" ? 18 : 12;
    if (meta.casual) xp = Math.max(1, Math.floor(xp / 2));
    awardXp(xp);

    const verb = result === "win" ? "You won" : result === "draw" ? "Draw" : "You lost";
    if (meta.mode !== "league") ui.again.classList.remove("hidden");
    ui.resign.classList.add("hidden");
    ui.panel.classList.add("over");
    ui.sheet.classList.remove("tucked");
    ui.sheet.classList.remove("hidden");
    ui.newBtn.textContent = meta.mode === "league" ? "Back to league" : "Back to play";
    ui.result.className = `result ${result}`;
    ui.result.innerHTML = `
      <b>${verb}</b>
      <span>${reason} · ${meta.botName} ${meta.botRating ? `(${meta.botRating})` : ""} · ${meta.casual ? "casual, rating unchanged" : `rating ${delta >= 0 ? "+" : ""}${delta}`}</span>
    `;
    ui.status.textContent = `${verb} - ${reason}`;

    setTimeout(() => {
      if (result === "win") {
        maybeAskForRating();
        sound.win();
        confetti();
        haptic("success");
      } else if (result === "loss") {
        sound.loss();
        haptic("error");
      } else sound.draw();
    }, 350);

    ui.reviewBtn.textContent = result === "loss" ? "See where it went wrong" : "Review this game";
    ui.reviewBtn.classList.toggle("hidden", game.history().length < 4);

    addHistory({
      kind: meta.mode,
      result,
      opponent: meta.botName,
      opponentRating: meta.botRating,
      level: meta.adaptive ? "adaptive" : meta.level.id,
      reason,
      ratingBefore: before,
      ratingAfter: rating,
      moves: game.history().join(" "),
      plies: game.history().length,
      color: meta.playerColor,
    });
    saveState();
    render();

    if (meta.onEnd) meta.onEnd({ result, reason, moves: game.history() });
  }

  // A drill ends with a verdict on its goal, never with a rating change or a history entry.
  function finishDrill(result, reason) {
    const done = drillResult(meta.drill, result);
    if (done) getState().profile.drills = { ...(getState().profile.drills || {}), [meta.drill.id]: true };
    saveState();
    ui.again.classList.remove("hidden");
    ui.again.textContent = done ? "Play it again" : "Try again";
    ui.resign.classList.add("hidden");
    ui.panel.classList.add("over");
    ui.sheet.classList.remove("tucked");
    ui.sheet.classList.remove("hidden");
    ui.reviewBtn.classList.add("hidden");
    ui.newBtn.textContent = "Back to play";
    ui.result.className = `result ${done ? "win" : "loss"}`;
    ui.result.innerHTML = `<b>${done ? "Well done" : "Not this time"}</b><span>${meta.drill.title}: ${esc(reason)}. ${done ? "" : esc(meta.drill.tip)}</span>`;
    ui.status.textContent = done ? "Well done" : "Not this time";
    setTimeout(() => {
      if (done) {
        confetti();
        haptic("success");
        sound.win();
      } else {
        haptic("error");
        sound.loss();
      }
    }, 300);
    render();
  }

  // The drill picker.
  const drillSheet = document.getElementById("drillSheet");
  const showDrills = (on) => {
    drillSheet.classList.toggle("hidden", !on);
    if (!on) return;
    const done = getState().profile.drills || {};
    document.getElementById("drillList").innerHTML = DRILLS.map((d) => `<button type="button" class="drill-row${done[d.id] ? " done" : ""}" data-drill="${d.id}"><span><b>${esc(d.title)}</b><small>${d.goal === "win" ? "Win it" : "Hold the draw"} · you play ${d.color === "w" ? "White" : "Black"}</small></span><i aria-hidden="true">${done[d.id] ? "&#10003;" : "&rsaquo;"}</i></button>`).join("");
  };
  document.getElementById("drillCard").addEventListener("click", () => showDrills(true));
  document.getElementById("drillClose").addEventListener("click", () => showDrills(false));
  document.getElementById("drillBackdrop").addEventListener("click", () => showDrills(false));
  document.getElementById("drillList").addEventListener("click", (event) => {
    const row = event.target.closest("[data-drill]");
    const drill = row && DRILLS.find((d) => d.id === row.dataset.drill);
    if (!drill) return;
    showDrills(false);
    const level = levelById("sf2550");
    startGame({ mode: "drill", drill, fen: drill.fen, color: drill.color, level, botName: "Nyx", botRating: level.rating, face: "Nyx", help: true, evalBar: true });
    toast(drill.tip, { duration: 6000 });
  });

  async function giveHint() {
    if (!isPlayerTurn() || !meta.help) return;
    meta.hintUsed += 1;
    meta.casual = true; // help was used, so this game no longer changes your rating
    const session = meta;
    // The best move, from Stockfish when it is there (the built-in engine otherwise).
    const analysis = await analyzeFen(game.fen(), { sfDepth: 16, sfTime: 500, depth: 3, budget: 300 });
    if (session !== meta || !isPlayerTurn()) return;
    const move = analysis && analysis.best ? analysis.best : chooseMove(game.fen(), { level: LEVELS[1], budget: 250, noise: 0, blunder: 0 });
    if (!move) return;
    meta.hint = { from: move.from, to: move.to };
    const idea = hintFor({ fen: game.fen(), best: move, pv: analysis && analysis.pv });
    ui.status.textContent = `Hint: ${idea}`;
    toast(`${idea} The glowing piece has the move.`, { duration: 5000 }); // the status line is hidden in focus mode
    render();
    setTimeout(() => {
      if (!meta) return;
      meta.hint = null;
      render();
    }, 4000);
  }

  function takeBack() {
    if (!meta || meta.result || meta.thinking || !meta.help) return;
    if (game.history().length < 2) return;
    meta.casual = true;
    game.undo();
    game.undo();
    const history = game.history({ verbose: true });
    const last = history[history.length - 1];
    meta.lastMove = last ? { from: last.from, to: last.to } : null;
    selected = null;
    render();
    updateEval();
    saveOngoing();
  }

  function refresh() {
    render();
    renderOngoing();
    renderLastGame();
  }

  return {
    startGame,
    showSetup,
    refresh,
    get meta() {
      return meta;
    },
  };
}
