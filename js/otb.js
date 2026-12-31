// Over the board: two people, one device. A full-screen board with a clock for each side, or just the clock for a
// real board on the table. Nothing is rated or saved: it is a tool for playing a real game with someone next to you.

import { Chess } from "../vendor/chess.js";
import { bindBoard, drawBoard, legalTargets, askPromotion, findKing, colorName } from "./board.js";
import { TIME_CONTROLS } from "./play.js";
import { moveSound } from "./sound.js";
import { sharePgn } from "./pgn.js";
import { toast } from "./fx.js";

const $ = (id) => document.getElementById(id);
const CONTROLS = [...TIME_CONTROLS, { id: "30+0", base: 1800, inc: 0, label: "30+0", sub: "Classical" }];

// m:ss, tenths of a second in the last ten seconds, h:mm:ss for long games.
export function formatClock(ms) {
  if (ms < 10000) return (Math.max(0, ms) / 1000).toFixed(1);
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

export function createOtbView() {
  const root = $("otbView");
  if (!root) return null;
  const board = $("otbBoard");
  const setupChoice = { time: "10+0", mode: "board", face: false };
  let game = null;
  let control = null;
  let clock = null; // { w, b } in milliseconds
  let started = false; // clock-only: the first tap has been made
  let turn = "w"; // clock-only: whose clock is running
  let paused = false;
  let result = null;
  let selected = null;
  let lastMove = null;
  let flipped = false; // black at the bottom
  let timer = null;
  let lastTick = 0;
  let wake = null;

  // The full-size board is for the iPad. Phones and the Mac get the clock on its own (the board is already in your hands).
  const roomy = () => !window.__isMac && window.matchMedia("(min-width: 700px)").matches;
  const clockOnly = () => setupChoice.mode === "clock";
  const bottomColor = () => (flipped ? "b" : "w");
  const topColor = () => (flipped ? "w" : "b");

  /* ---------- setup ---------- */
  function renderSetup() {
    const grid = $("otbTimeGrid");
    grid.innerHTML = "";
    for (const c of CONTROLS) {
      if (clockOnly() && !c.base) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "radio");
      button.className = "time-btn" + (c.wide ? " wide" : "");
      button.dataset.value = c.id;
      button.setAttribute("aria-checked", String(c.id === setupChoice.time));
      button.innerHTML = `<b>${c.label}</b><small>${c.sub}</small>`;
      grid.appendChild(button);
    }
    for (const b of $("otbMode").querySelectorAll("button")) b.setAttribute("aria-checked", String(b.dataset.value === setupChoice.mode));
    $("otbFace").checked = setupChoice.face;
    $("otbFaceRow").classList.toggle("hidden", clockOnly());
  }

  function open() {
    stop();
    root.classList.remove("hidden");
    $("otbSetup").classList.remove("hidden");
    $("otbGame").classList.add("hidden");
    document.body.classList.add("otb-open");
    if (!roomy()) setupChoice.mode = "clock";
    $("otbMode").classList.toggle("hidden", !roomy());
    $("otbModeNote").classList.toggle("hidden", !roomy());
    renderSetup();
  }

  function close() {
    stop();
    releaseWake();
    root.classList.add("hidden");
    document.body.classList.remove("otb-open");
    game = null;
  }

  /* ---------- game ---------- */
  function start() {
    if (clockOnly() && !CONTROLS.find((c) => c.id === setupChoice.time && c.base)) setupChoice.time = "10+0";
    control = CONTROLS.find((c) => c.id === setupChoice.time && c.base) || null;
    clock = control ? { w: control.base * 1000, b: control.base * 1000 } : null;
    game = new Chess();
    started = false;
    turn = "w";
    paused = false;
    result = null;
    selected = null;
    lastMove = null;
    flipped = false;
    root.classList.toggle("clock-only", clockOnly());
    root.classList.toggle("face", setupChoice.face && !clockOnly());
    root.classList.toggle("no-clock", !control);
    $("otbSetup").classList.add("hidden");
    $("otbGame").classList.remove("hidden");
    $("otbResult").classList.add("hidden");
    $("otbAsk").classList.add("hidden");
    $("otbUndo").classList.toggle("hidden", clockOnly());
    $("otbPgn").classList.toggle("hidden", clockOnly());
    $("otbPause").classList.toggle("hidden", !control);
    requestWake();
    lastTick = performance.now();
    timer = setInterval(tick, 100);
    render();
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  async function requestWake() {
    try {
      if (navigator.wakeLock) wake = await navigator.wakeLock.request("screen");
    } catch {
      wake = null;
    }
  }
  function releaseWake() {
    try {
      if (wake) wake.release();
    } catch {}
    wake = null;
  }

  // The side whose clock is running right now, if any.
  function running() {
    if (!control || result || paused) return null;
    if (clockOnly()) return started ? turn : null;
    return game.history().length >= 1 ? game.turn() : null;
  }

  function tick() {
    const now = performance.now();
    const spent = Math.min(1500, now - lastTick);
    lastTick = now;
    const side = running();
    if (!side) return;
    clock[side] -= spent;
    if (clock[side] <= 0) {
      clock[side] = 0;
      end(`${colorName(side === "w" ? "b" : "w")} wins`, `${colorName(side)} ran out of time`);
      return;
    }
    renderClocks();
  }

  function addIncrement(side) {
    if (control && control.inc) clock[side] += control.inc * 1000;
  }

  // Clock-only: the player whose clock is running taps their half to hand the turn over.
  function clockTap(color) {
    if (!clockOnly() || result || paused) return;
    if (!started) {
      if (color !== "w") return; // White starts
      started = true;
      turn = "b";
    } else if (color === turn) {
      addIncrement(turn);
      turn = turn === "w" ? "b" : "w";
    } else {
      return;
    }
    lastTick = performance.now();
    tapSound();
    render();
  }

  function tapSound() {
    try {
      moveSound({ san: "e4", flags: "n" }, false);
    } catch {}
  }

  function onSquare(square) {
    if (!game || result || paused || clockOnly()) return;
    const piece = game.get(square);
    if (selected) {
      const targets = legalTargets(game, selected);
      if (targets.has(square)) {
        play(selected, square);
        return;
      }
    }
    selected = piece && piece.color === game.turn() ? (selected === square ? null : square) : null;
    render();
  }

  async function play(from, to) {
    const piece = game.get(from);
    let promotion;
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
      promotion = await askPromotion($("otbPromo"), board, piece.color);
      if (!promotion) return;
    }
    const move = game.move({ from, to, promotion: promotion || undefined });
    if (!move) return;
    if (game.history().length > 1) addIncrement(move.color); // White's first move starts the clock, so it earns nothing
    lastMove = { from: move.from, to: move.to };
    selected = null;
    lastTick = performance.now();
    moveSound(move, game.inCheck());
    render();
    checkEnd();
  }

  function checkEnd() {
    if (game.isCheckmate()) return end(`${colorName(game.turn() === "w" ? "b" : "w")} wins`, "Checkmate");
    if (game.isStalemate()) return end("Draw", "Stalemate");
    if (game.isInsufficientMaterial()) return end("Draw", "Not enough pieces to mate");
    if (game.isThreefoldRepetition()) return end("Draw", "Threefold repetition");
    if (game.isDraw()) return end("Draw", "Fifty moves without progress");
    return null;
  }

  function end(title, reason) {
    result = { title, reason };
    $("otbResultTitle").textContent = title;
    $("otbResultReason").textContent = reason;
    $("otbResult").classList.remove("hidden");
    $("otbRematchPgn").classList.toggle("hidden", clockOnly());
    render();
  }

  function undo() {
    if (!game || result || clockOnly() || !game.history().length) return;
    game.undo();
    const last = game.history({ verbose: true }).slice(-1)[0];
    lastMove = last ? { from: last.from, to: last.to } : null;
    selected = null;
    lastTick = performance.now();
    render();
  }

  // A two-step confirmation both players can read, for resigning and agreeing a draw.
  function ask(text, yes) {
    $("otbAskText").textContent = text;
    $("otbAsk").classList.remove("hidden");
    $("otbAskYes").onclick = () => {
      $("otbAsk").classList.add("hidden");
      yes();
    };
  }

  /* ---------- drawing ---------- */
  const PIECE_START = { q: 1, r: 2, b: 2, n: 2, p: 8 };
  function captured(color) {
    const left = { q: 0, r: 0, b: 0, n: 0, p: 0 };
    for (const row of game.board()) for (const p of row) if (p && p.color === color && p.type !== "k") left[p.type] += 1;
    let html = "";
    for (const type of ["q", "r", "b", "n", "p"]) for (let i = 0; i < Math.max(0, PIECE_START[type] - left[type]); i += 1) html += `<img src="assets/pieces/${color}${type.toUpperCase()}.svg" alt="" draggable="false">`;
    return html;
  }

  function renderClocks() {
    if (!game) return;
    const side = running();
    for (const [where, color] of [["Top", topColor()], ["Bottom", bottomColor()]]) {
      const el = $(`otb${where}Clock`);
      el.textContent = control ? formatClock(clock[color]) : colorName(color);
      el.classList.toggle("active", side === color || (!control && !result && game.turn() === color && !clockOnly()));
      el.classList.toggle("low", !!control && clock[color] < 10000);
    }
  }

  function render() {
    if (!game) return;
    const top = topColor();
    const bottom = bottomColor();
    for (const [where, color] of [["Top", top], ["Bottom", bottom]]) {
      const strip = $(`otb${where}`);
      $(`otb${where}Name`).textContent = colorName(color);
      strip.classList.toggle("is-turn", !result && (clockOnly() ? (started ? turn === color : color === "w") : game.turn() === color));
      $(`otb${where}Taken`).innerHTML = clockOnly() ? "" : captured(color === "w" ? "b" : "w");
      strip.dataset.color = color;
    }
    $("otbPause").classList.toggle("on", paused);
    $("otbPause").querySelector("span").textContent = paused ? "Resume" : "Pause";
    if (!clockOnly()) {
      const targets = selected ? legalTargets(game, selected) : new Map();
      drawBoard(board, {
        game,
        orientation: bottom,
        selected,
        targets,
        lastMove,
        checkSquare: game.inCheck() ? findKing(game, game.turn()) : null,
        locked: !!result || paused,
      });
    }
    $("otbHint").textContent = clockOnly() && !started && !result ? "White taps to start" : paused ? "Paused" : "";
    renderClocks();
  }

  /* ---------- wiring ---------- */
  bindBoard(board, onSquare);
  $("otbCard").addEventListener("click", open);
  $("otbClose").addEventListener("click", close);
  $("otbSetupClose").addEventListener("click", close);
  $("otbMode").addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b) return;
    setupChoice.mode = b.dataset.value;
    if (clockOnly() && !CONTROLS.find((c) => c.id === setupChoice.time && c.base)) setupChoice.time = "10+0";
    renderSetup();
  });
  $("otbTimeGrid").addEventListener("click", (event) => {
    const b = event.target.closest("button");
    if (!b) return;
    setupChoice.time = b.dataset.value;
    renderSetup();
  });
  $("otbFace").addEventListener("change", (event) => {
    setupChoice.face = event.target.checked;
  });
  $("otbStart").addEventListener("click", start);
  $("otbTopTap").addEventListener("click", () => clockTap(topColor()));
  $("otbBottomTap").addEventListener("click", () => clockTap(bottomColor()));
  $("otbPause").addEventListener("click", () => {
    if (!game || result) return;
    paused = !paused;
    lastTick = performance.now();
    render();
  });
  $("otbFlip").addEventListener("click", () => {
    flipped = !flipped;
    render();
  });
  $("otbUndo").addEventListener("click", undo);
  $("otbPgn").addEventListener("click", () => {
    if (!game || !game.history().length) return toast("No moves yet");
    sharePgn(game.pgn(), "Over the board game");
  });
  $("otbAskNo").addEventListener("click", () => $("otbAsk").classList.add("hidden"));
  for (const where of ["Top", "Bottom"]) {
    const color = () => (where === "Top" ? topColor() : bottomColor());
    $(`otb${where}Resign`).addEventListener("click", () => {
      if (!game || result) return;
      ask(`${colorName(color())} resigns?`, () => end(`${colorName(color() === "w" ? "b" : "w")} wins`, `${colorName(color())} resigned`));
    });
    $(`otb${where}Draw`).addEventListener("click", () => {
      if (!game || result) return;
      ask("Both players agree to a draw?", () => end("Draw", "Agreed"));
    });
  }
  $("otbRematch").addEventListener("click", start);
  $("otbRematchPgn").addEventListener("click", () => sharePgn(game.pgn(), "Over the board game"));
  $("otbResultClose").addEventListener("click", () => $("otbResult").classList.add("hidden"));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && game && !result) {
      lastTick = performance.now();
      requestWake();
    }
  });

  return { open, close };
}
