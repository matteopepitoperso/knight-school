// Play a full game against the computer, with the level you choose.

import { Chess } from "../vendor/chess.js";
import { bindBoard, drawBoard, legalTargets, askPromotion, colorName, findKing, materialBalance } from "./board.js";
import { chooseMove, levelById, levelForRating, LEVELS, STRONG_BOTS, ADAPTIVE } from "./engine.js";
import { searchStockfish } from "./stockfish.js";
import { addHistory, eloDelta, getState, saveState } from "./store.js";
import { faceImg } from "./faces.js";
import { moveSound, sound } from "./sound.js";
import { confetti } from "./fx.js";
import { analyzeFen, describeEval, evalNumber, whiteShare } from "./analysis.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Rating steps for the five difficulty dots on an opponent card.
const PIP_STEPS = [650, 900, 1200, 1600, 2000];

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
async function stockfishMove(fen, level) {
  try {
    const found = await searchStockfish(fen, { elo: level.rating, movetime: 350, depth: 18 });
    if (found.uci) return { from: found.uci.slice(0, 2), to: found.uci.slice(2, 4), promotion: found.uci[4] };
  } catch {
    /* use the built-in engine below */
  }
  return null;
}

function engineMove(fen, options) {
  if (options.level && options.level.engine === "stockfish") {
    return stockfishMove(fen, options.level).then(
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
    ui.onReview({ moves: game.history(), color: meta.playerColor, opponent: meta.botName, result: meta.result });
  });
  ui.newBtn.addEventListener("click", showSetup);
  ui.hint.addEventListener("click", giveHint);
  ui.undo.addEventListener("click", takeBack);
  ui.resign.addEventListener("click", () => {
    if (meta && !meta.result) finish("loss", "You resigned");
  });
  ui.again.addEventListener("click", () => {
    if (lastSetup) startGame(lastSetup);
  });
  ui.setupBack.addEventListener("click", () => {
    if (meta && meta.mode === "league" && meta.result && meta.onExit) meta.onExit();
    else showSetup();
  });

  buildBotCards();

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
        <small>${sub}</small>
        <em>${note}</em>
      </span>
      <span class="bot-rating">${rating ? (approx ? "~" : "") + rating : "Plays at your level"}</span>
      ${pips}
    `;
    card.addEventListener("click", () => {
      startGame({
        key,
        adaptive: !!adaptive,
        level: adaptive ? levelForRating(getState().play.rating) : levelById(key),
        botRating: adaptive ? getState().play.rating : rating,
        botName: name,
        face,
      });
    });
    return card;
  }

  function showSetup() {
    meta = null;
    game = null;
    selected = null;
    stopClock();
    ui.setup.classList.remove("hidden");
    ui.panel.classList.add("hidden");
    ui.turn.textContent = "Pick an opponent";
    drawBoard(ui.board, { game: new Chess(), locked: true, lastMove: null });
  }

  /* ---------- who is ahead ---------- */

  let evalToken = 0;

  async function updateEval() {
    if (!game || !meta) return;
    const mine = ++evalToken;
    const session = meta;
    const analysis = await analyzeFen(game.fen(), { sfDepth: 12, sfTime: 160, depth: 3, budget: 220 });
    if (mine !== evalToken || session !== meta || !analysis) return;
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
  }

  function startGame(setup) {
    lastSetup = setup;
    game = new Chess();
    const playerColor = Math.random() < 0.5 ? "w" : "b";
    meta = {
      mode: setup.mode || "play",
      level: setup.level,
      adaptive: !!setup.adaptive,
      botRating: setup.botRating,
      botName: setup.botName,
      face: setup.face,
      playerColor,
      lastMove: null,
      thinking: false,
      result: null,
      hint: null,
      flip: false,
      hintUsed: 0,
      elapsed: { w: 0, b: 0 },
      onEnd: setup.onEnd || null,
      onExit: setup.onExit || null,
      startedAt: Date.now(),
    };
    selected = null;
    ui.setup.classList.add("hidden");
    ui.panel.classList.remove("hidden");
    ui.panel.classList.remove("over");
    ui.result.className = "result hidden";
    ui.moves.innerHTML = "";
    ui.again.classList.add("hidden");
    ui.reviewBtn.classList.add("hidden");
    ui.resign.classList.remove("hidden");
    ui.setupBack.textContent = meta.mode === "league" ? "Back to league" : "Change opponent";
    startClock();
    render();
    updateEval();

    if (game.turn() !== playerColor) botTurn();
  }

  function tick() {
    if (!meta || meta.result) return;
    meta.elapsed[game.turn()] += 1;
    renderClocks();
  }

  function startClock() {
    stopClock();
    timer = setInterval(tick, 1000);
    renderClocks();
  }

  function stopClock() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderClocks() {
    if (!meta) return;
    ui.botClock.textContent = formatTime(meta.elapsed[meta.playerColor === "w" ? "b" : "w"]);
    ui.meClock.textContent = formatTime(meta.elapsed[meta.playerColor]);
  }

  function isPlayerTurn() {
    return !!meta && !meta.result && !meta.thinking && game.turn() === meta.playerColor;
  }

  function orientation() {
    if (!meta) return "w";
    return meta.flip ? (meta.playerColor === "w" ? "b" : "w") : meta.playerColor;
  }

  function render() {
    if (!game || !meta) return;
    const targets = selected ? legalTargets(game, selected) : new Map();
    drawBoard(ui.board, {
      game,
      orientation: orientation(),
      selected,
      targets,
      lastMove: meta.lastMove,
      checkSquare: game.inCheck() ? findKing(game, game.turn()) : null,
      locked: !isPlayerTurn(),
      hint: meta.hint,
    });

    const opponentColor = meta.playerColor === "w" ? "b" : "w";
    ui.botAvatar.innerHTML = faceImg(meta.botName);
    ui.botName.textContent = meta.botName;
    ui.botSub.textContent = meta.adaptive
      ? `Adaptive · plays near ${meta.botRating}`
      : meta.level.engine === "stockfish"
        ? `Stockfish · rated ${meta.level.rating}`
        : `Level ${meta.level.id} · rated about ${meta.level.rating}`;
    ui.meAvatar.innerHTML = faceImg("you");
    ui.meName.textContent = getState().profile.name || "You";
    ui.meSub.textContent = `${colorName(meta.playerColor)} · ${getState().play.rating} play rating`;

    const balance = materialBalance(game);
    const mine = meta.playerColor === "w" ? balance : -balance;
    ui.botMaterial.textContent = mine < 0 ? `+${-mine}` : "";
    ui.meMaterial.textContent = mine > 0 ? `+${mine}` : "";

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

  function renderMoves() {
    const history = game.history({ verbose: true });
    ui.moves.innerHTML = "";
    if (!history.length) {
      const empty = document.createElement("div");
      empty.className = "move-empty";
      empty.textContent = "No moves yet.";
      ui.moves.appendChild(empty);
      return;
    }
    for (let i = 0; i < history.length; i += 2) {
      const row = document.createElement("div");
      row.className = "move-row";
      const number = document.createElement("span");
      number.className = "move-no";
      number.textContent = `${i / 2 + 1}.`;
      row.appendChild(number);
      for (const move of [history[i], history[i + 1]]) {
        const cell = document.createElement("span");
        cell.className = "move-san";
        cell.textContent = move ? move.san : "";
        row.appendChild(cell);
      }
      ui.moves.appendChild(row);
    }
    ui.moves.scrollTop = ui.moves.scrollHeight;
  }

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
    meta.lastMove = { from: move.from, to: move.to };
    selected = null;
    render();
    moveSound(move, game.inCheck());
    updateEval();

    if (checkEnd()) return;
    botTurn();
  }

  async function botTurn() {
    if (!meta || meta.result) return;
    const session = meta;
    session.thinking = true;
    render();
    await sleep(320);
    if (session !== meta || meta.result) return;

    const fen = game.fen();
    const level = meta.level;
    const move = await engineMove(fen, { level });
    if (session !== meta || meta.result) return;

    if (!move) {
      checkEnd();
      session.thinking = false;
      render();
      return;
    }
    const played = game.move(move);
    meta.lastMove = { from: move.from, to: move.to };
    meta.thinking = false;
    render();
    moveSound(played, game.inCheck());
    updateEval();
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

    const play = getState().play;
    const score = result === "win" ? 1 : result === "draw" ? 0.5 : 0;
    const before = play.rating;
    const { delta, rating } = eloDelta(before, meta.botRating, score, 32);
    play.rating = rating;
    play.games += 1;
    if (result === "win") play.wins += 1;
    else if (result === "draw") play.draws += 1;
    else play.losses += 1;

    const verb = result === "win" ? "You won" : result === "draw" ? "Draw" : "You lost";
    if (meta.mode !== "league") ui.again.classList.remove("hidden");
    ui.resign.classList.add("hidden");
    ui.panel.classList.add("over");
    ui.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    ui.result.className = `result ${result}`;
    ui.result.innerHTML = `
      <b>${verb}</b>
      <span>${reason} · ${meta.botName} ${meta.botRating ? `(${meta.botRating})` : ""} · rating ${delta >= 0 ? "+" : ""}${delta}</span>
    `;
    ui.status.textContent = `${verb} - ${reason}`;

    setTimeout(() => {
      if (result === "win") {
        sound.win();
        confetti();
        window.webkit?.messageHandlers?.haptic?.postMessage("success");
      } else if (result === "loss") {
        sound.loss();
        window.webkit?.messageHandlers?.haptic?.postMessage("error");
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

  async function giveHint() {
    if (!isPlayerTurn()) return;
    meta.hintUsed += 1;
    const session = meta;
    // The best move, from Stockfish when it is there (the built-in engine otherwise).
    const analysis = await analyzeFen(game.fen(), { sfDepth: 16, sfTime: 500, depth: 3, budget: 300 });
    if (session !== meta || !isPlayerTurn()) return;
    const move = analysis && analysis.best ? analysis.best : chooseMove(game.fen(), { level: LEVELS[1], budget: 250, noise: 0, blunder: 0 });
    if (!move) return;
    meta.hint = { from: move.from, to: move.to };
    ui.status.textContent = "Hint: the highlighted piece has a good move.";
    render();
    setTimeout(() => {
      if (!meta) return;
      meta.hint = null;
      render();
    }, 4000);
  }

  function takeBack() {
    if (!meta || meta.result || meta.thinking) return;
    if (game.history().length < 2) return;
    game.undo();
    game.undo();
    const history = game.history({ verbose: true });
    const last = history[history.length - 1];
    meta.lastMove = last ? { from: last.from, to: last.to } : null;
    selected = null;
    render();
    updateEval();
  }

  function refresh() {
    render();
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
