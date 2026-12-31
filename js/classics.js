// The greatest games: pick one, then watch it (slow motion, normal or fast), step through it, or play it yourself
// with arrows that show the move. Every game is a real game, replayed move by move.

import { Chess } from "../vendor/chess.js";
import { bindBoard, drawBoard, legalTargets, findKing } from "./board.js";
import { GAMES } from "./classics-data.js";
import { moveSound, sound, haptic } from "./sound.js";
import { getState, saveState } from "./store.js";
import { awardXp } from "./academy/levels.js";
import { confetti } from "./fx.js";

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const esc = (text) => String(text ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Moves, and the "17...Be6" style label for each one.
export function parseGame(game) {
  const sans = game.moves.replace(/\d+\.(\.\.)?/g, " ").split(/\s+/).filter(Boolean);
  const chess = new Chess();
  const moves = [];
  const labels = [];
  sans.forEach((san, i) => {
    const move = chess.move(san);
    if (!move) throw new Error(`illegal move ${san} in ${game.id}`);
    moves.push(move);
    const n = Math.ceil((i + 1) / 2);
    labels.push(i % 2 === 0 ? `${n}.${move.san}` : `${n}...${move.san}`);
  });
  return { moves, labels, final: chess };
}

const SPEEDS = { slow: { label: "Slow motion", ms: 3200 }, normal: { label: "Normal", ms: 1500 }, fast: { label: "Fast", ms: 600 } };
const MODES = ["watch", "step", "play"];

export function gamesDone() {
  const done = getState().profile.classics || {};
  return GAMES.filter((g) => done[g.id]).length;
}

export function createClassicsView() {
  if (!$("gamesView")) return null;
  let current = null; // { game, parsed }
  let chess = null;
  let ply = 0;
  let mode = "watch";
  let speed = "normal";
  let playing = false;
  let run = 0; // bumps to cancel a running autoplay
  let selected = null;
  let hero = "w";
  let arrows = true;
  let misses = 0;
  let busy = false;
  let finishedPlay = false;
  const board = $("gvBoard");

  /* ---------- the list ---------- */
  function renderList() {
    const done = getState().profile.classics || {};
    $("gamesList").innerHTML = GAMES.map((g) => `
      <button type="button" class="game-card" data-id="${g.id}">
        <span class="gc-year">${g.year}</span>
        <span class="gc-text"><b>${esc(g.headline)}</b><small>${esc(g.white)} against ${esc(g.black)}</small><em>${esc(g.blurb)}</em></span>
        <i class="gc-go${done[g.id] ? " done" : ""}" aria-hidden="true">${done[g.id] ? "&#10003;" : "&rsaquo;"}</i>
      </button>`).join("");
  }
  function openList() {
    renderList();
    $("gamesView").classList.remove("hidden");
    document.body.classList.add("in-games");
  }
  function closeList() {
    stopPlaying();
    $("gameViewer").classList.add("hidden");
    $("gamesView").classList.add("hidden");
    document.body.classList.remove("in-games");
    window.dispatchEvent(new Event("games-closed"));
  }

  /* ---------- the viewer ---------- */
  function openGame(id) {
    const game = GAMES.find((g) => g.id === id);
    if (!game) return;
    current = { game, parsed: parseGame(game) };
    hero = game.hero;
    mode = "watch";
    $("gameViewer").classList.remove("hidden");
    restart();
    sound.tap();
  }

  function restart() {
    stopPlaying();
    chess = new Chess();
    ply = 0;
    selected = null;
    misses = 0;
    finishedPlay = false;
    render();
    if (mode === "play") afterPlayerTurn();
  }

  // Put the board at move n. A single step forward or back keeps the same game object, so pieces slide.
  function goto(n, sounds = true) {
    const total = current.parsed.moves.length;
    n = Math.max(0, Math.min(total, n));
    if (n === ply + 1) {
      const move = chess.move(current.parsed.moves[ply].san);
      ply = n;
      if (sounds && move) moveSound(move, chess.inCheck());
    } else if (n === ply - 1) {
      chess.undo();
      ply = n;
    } else if (n !== ply) {
      chess = new Chess();
      for (let i = 0; i < n; i += 1) chess.move(current.parsed.moves[i].san);
      ply = n;
    }
    selected = null;
    render();
  }

  function stopPlaying() {
    playing = false;
    run += 1;
    if ($("gvPlay")) updatePlayButton();
  }

  async function autoplay() {
    if (!current) return;
    const total = current.parsed.moves.length;
    if (ply >= total) goto(0, false);
    playing = true;
    const token = ++run;
    updatePlayButton();
    while (playing && token === run && ply < total) {
      goto(ply + 1);
      const note = current.game.notes[current.parsed.labels[ply - 1]];
      await sleep(SPEEDS[speed].ms + (note ? 2200 : 0));
    }
    if (token === run) {
      playing = false;
      markDone("seen");
      updatePlayButton();
      render();
    }
  }

  function markDone(kind) {
    const state = getState();
    state.profile.classics = state.profile.classics || {};
    const had = state.profile.classics[current.game.id];
    if (kind === "played" || !had) state.profile.classics[current.game.id] = kind === "played" ? "played" : had || "seen";
    saveState();
  }

  /* ---------- play it yourself ---------- */
  function heroTurn() {
    return mode === "play" && !busy && !finishedPlay && ply < current.parsed.moves.length && chess.turn() === hero;
  }

  // After a move, the game's other side answers by itself until it is your turn again.
  async function afterPlayerTurn() {
    const total = current.parsed.moves.length;
    busy = true;
    const token = run;
    while (mode === "play" && ply < total && chess.turn() !== hero && token === run) {
      await sleep(650);
      if (token !== run || mode !== "play") break;
      goto(ply + 1);
    }
    if (token !== run || mode !== "play") return;
    busy = false;
    if (ply >= total) {
      finishedPlay = true;
      if (current.game.hero === hero) celebrate();
    }
    misses = 0;
    render();
  }

  function celebrate() {
    const done = getState().profile.classics || {};
    const first = done[current.game.id] !== "played";
    markDone("played");
    if (first) awardXp(25, { toastLevelUp: true });
    sound.win?.();
    confetti({ count: 90, duration: 1600 });
    haptic("success");
  }

  function onSquare(square) {
    if (!heroTurn()) return;
    const piece = chess.get(square);
    if (selected) {
      const targets = legalTargets(chess, selected);
      if (targets.has(square)) return tryMove(selected, square);
    }
    selected = piece && piece.color === hero ? (selected === square ? null : square) : null;
    render();
  }

  async function tryMove(from, to) {
    const want = current.parsed.moves[ply];
    const same = from === want.from && to === want.to;
    selected = null;
    if (!same) {
      misses += 1;
      sound.wrong?.();
      haptic("error");
      board.classList.remove("shake");
      void board.offsetWidth;
      board.classList.add("shake");
      render();
      $("gvNote").textContent = misses >= 2 ? "Not the move from the game. The arrow shows it." : "That is not the move played in the game. Try again.";
      return;
    }
    goto(ply + 1);
    misses = 0;
    await afterPlayerTurn();
  }

  /* ---------- drawing ---------- */
  function render() {
    if (!current) return;
    const { game, parsed } = current;
    const total = parsed.moves.length;
    const orientation = hero;
    const last = ply ? parsed.moves[ply - 1] : null;
    const arrowList = [];
    if (last) arrowList.push({ from: last.from, to: last.to, color: "gold" });
    if (mode === "play" && heroTurn() && (arrows || misses >= 2)) {
      const next = parsed.moves[ply];
      arrowList.push({ from: next.from, to: next.to, color: "green" });
    }
    const targets = mode === "play" && selected ? legalTargets(chess, selected) : new Map();
    drawBoard(board, {
      game: chess,
      orientation,
      selected: mode === "play" ? selected : null,
      targets,
      lastMove: last ? { from: last.from, to: last.to } : null,
      checkSquare: chess.inCheck() ? findKing(chess, chess.turn()) : null,
      locked: !heroTurn(),
      marks: { arrows: arrowList },
      slow: speed === "slow" && mode === "watch",
    });

    $("gvTitle").textContent = game.headline;
    $("gvSub").textContent = `${game.white} - ${game.black}, ${game.place} ${game.year}`;
    const top = orientation === "w" ? "b" : "w";
    $("gvTopName").innerHTML = `<i class="side-dot ${top}"></i>${esc(top === "w" ? game.white : game.black)}`;
    $("gvBottomName").innerHTML = `<i class="side-dot ${orientation}"></i>${esc(orientation === "w" ? game.white : game.black)}`;
    $("gvProgress").style.width = `${total ? Math.round((ply / total) * 100) : 0}%`;

    // Caption: where we are, and the story for this move.
    const label = ply ? parsed.labels[ply - 1] : "Start";
    $("gvLabel").textContent = ply ? `${label}${ply === total ? "" : ""}` : "Start";
    let note = ply ? game.notes[label] || "" : window.innerHeight < 700 ? game.blurb.split(". ")[0].replace(/\.$/, "") + "." : game.blurb;
    if (ply === total) note = `${note ? note + " " : ""}${game.end}. ${game.result}.`;
    if (mode === "play" && !finishedPlay && misses === 0 && ply < total && heroTurn()) note = note || `Your move as ${hero === "w" ? "White" : "Black"}. Play what was played.`;
    if (mode === "play" && finishedPlay) note = `You played the whole game. ${game.end}.`;
    $("gvNote").textContent = note;

    for (const b of $("gvModes").querySelectorAll("button")) b.setAttribute("aria-checked", String(b.dataset.mode === mode));
    for (const m of MODES) $("gvCtl-" + m).classList.toggle("hidden", m !== mode);
    for (const b of $("gvSpeed").querySelectorAll("button")) b.setAttribute("aria-checked", String(b.dataset.speed === speed));
    $("gvArrows").checked = arrows;
    $("gvPrev").disabled = ply === 0;
    $("gvFirst").disabled = ply === 0;
    $("gvNext").disabled = ply === total;
    $("gvLast").disabled = ply === total;
    updatePlayButton();
  }

  function updatePlayButton() {
    const button = $("gvPlay");
    if (!button) return;
    button.querySelector("span").textContent = playing ? "Pause" : current && ply >= current.parsed.moves.length ? "Watch again" : ply ? "Resume" : "Watch";
    button.classList.toggle("playing", playing);
  }

  /* ---------- wiring ---------- */
  bindBoard(board, onSquare);
  $("gamesList").addEventListener("click", (event) => {
    const card = event.target.closest("[data-id]");
    if (card) openGame(card.dataset.id);
  });
  $("gamesClose").addEventListener("click", closeList);
  $("gvClose").addEventListener("click", () => {
    stopPlaying();
    $("gameViewer").classList.add("hidden");
    renderList();
  });
  $("gvModes").addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b || b.dataset.mode === mode) return;
    stopPlaying();
    mode = b.dataset.mode;
    if (mode === "play") {
      busy = false;
      restart();
    } else {
      busy = false;
      render();
    }
  });
  $("gvSpeed").addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b) return;
    speed = b.dataset.speed;
    render();
  });
  $("gvPlay").addEventListener("click", () => {
    if (playing) stopPlaying();
    else autoplay();
    render();
  });
  $("gvRestart").addEventListener("click", () => {
    stopPlaying();
    restart();
  });
  $("gvFirst").addEventListener("click", () => { stopPlaying(); goto(0, false); });
  $("gvPrev").addEventListener("click", () => { stopPlaying(); goto(ply - 1); haptic("selection"); });
  $("gvNext").addEventListener("click", () => { stopPlaying(); goto(ply + 1); });
  $("gvLast").addEventListener("click", () => { stopPlaying(); goto(current.parsed.moves.length, false); });
  $("gvArrows").addEventListener("change", (event) => {
    arrows = event.target.checked;
    render();
  });
  $("gvShow").addEventListener("click", () => {
    if (!heroTurn()) return;
    misses = 2;
    render();
  });
  $("gvRestartPlay").addEventListener("click", () => { stopPlaying(); restart(); });
  $("gvSide").addEventListener("click", () => {
    if (mode !== "play") return;
    hero = hero === "w" ? "b" : "w";
    stopPlaying();
    restart();
  });

  return { open: openList, close: closeList };
}
