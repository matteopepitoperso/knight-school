// Game review, built to learn from. Full screen, nothing scrolls: the slips and a timeline at the top, the board,
// one explanation, and a row of buttons that never moves. For each mistake you can try to find the better move
// yourself (with hints) and then play on from there against the engine, as if you had played it.
// Engine: js/analysis.js. Plain-language reasons: js/review-explain.js.

import { Chess } from "../vendor/chess.js";
import { askPromotion, bindBoard, drawBoard, legalTargets } from "./board.js";
import { analyzeFen, describeEval, evalNumber, whiteShare } from "./analysis.js";
import { describeGood, describeTheirs, explainMove, lineSan, whyGood } from "./review-explain.js";
import { haptic, moveSound, sound } from "./sound.js";
import { sharePgn, toPgn } from "./pgn.js";
import { getState } from "./store.js";
import { toast } from "./fx.js";

const $ = (id) => document.getElementById(id);
const CLAMP = 1500;
const clamp = (value) => Math.max(-CLAMP, Math.min(CLAMP, value));
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const esc = (text) => String(text ?? "").replace(/[&<>"]/g, (c) => ESCAPES[c]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Centipawns lost by your move compared with the engine's best move.
const GRADES = [
  { id: "best", label: "Best", max: 10 },
  { id: "good", label: "Good", max: 50 },
  { id: "inaccuracy", label: "Slip", max: 120 },
  { id: "mistake", label: "Mistake", max: 300 },
  { id: "blunder", label: "Blunder", max: Infinity },
];
const SLIPS = ["inaccuracy", "mistake", "blunder"];
const CHIPS = [
  { id: "blunder", one: "Blunder", many: "Blunders" },
  { id: "mistake", one: "Mistake", many: "Mistakes" },
  { id: "inaccuracy", one: "Slip", many: "Slips" },
];

function gradeFor(loss, playedBest) {
  if (playedBest) return GRADES[0];
  return GRADES.find((grade) => loss <= grade.max);
}

const uciOf = (move) => move.from + move.to + (move.promotion || "");
const isSlip = (entry) => entry.yours && entry.grade && SLIPS.includes(entry.grade.id);
// The highlights of a game: your slips, and up to two tactics you found.
const isHL = (entry) => isSlip(entry) || !!entry.great;
const FACE = { good: "assets/master/aurelius-good.svg", warn: "assets/master/aurelius-ask.svg", bad: "assets/master/aurelius-bad.svg", info: "assets/master/aurelius-ask.svg" };

/** One word about who is ahead at a position, from your side: Even, Slightly ahead, Way behind ... */
function statusFor(analysis, color) {
  if (!analysis) return null;
  const sign = color === "w" ? 1 : -1;
  if (analysis.mate) return analysis.mate * sign > 0 ? { text: "Mating", tone: "good", arrow: "\u25B2" } : { text: "Getting mated", tone: "bad", arrow: "\u25BC" };
  const mine = (analysis.score * sign) / 100;
  const size = Math.abs(mine);
  if (size < 0.4) return { text: "Even", tone: "info", arrow: "\u25C6" };
  const word = size < 1.2 ? "Slightly" : size < 3 ? "" : "Way";
  const side = mine > 0 ? "ahead" : "behind";
  return { text: `${word ? `${word} ` : ""}${side}`.replace(/^./, (c) => c.toUpperCase()), tone: mine > 0 ? "good" : size < 1.2 ? "warn" : "bad", arrow: mine > 0 ? "\u25B2" : "\u25BC" };
}

export function createReview(hooks = {}) {
  const view = $("reviewView");
  const board = $("reviewBoard");
  const card = $("reviewCard");

  let token = 0;
  let data = null;
  let cur = 0; // the position being looked at: fens[cur], and entries[cur] is the move played from it
  let mode = "browse"; // browse | try | play
  let tryState = null;
  let playState = null;
  let marks = null;
  let fixed = 0;
  let practiceState = null; // { items, index } while practising saved mistakes
  let follow = false; // while the game is being checked, the board replays it at the pace of the check
  let browseSel = null; // { ply, square }: a piece picked on the board while looking at your own move

  bindBoard(board, (square) => onSquare(square));

  function show(on) {
    view.classList.toggle("hidden", !on);
    document.body.classList.toggle("in-review", on);
    if (on && hooks.onShow) hooks.onShow();
  }

  /* ---------- open: read the game, then analyse it in the background ---------- */

  /** Analyse a finished game. `moves` is a list of SAN strings, `color` is the side you played. */
  let lastOpen = null;
  async function open({ moves, color, opponent = "Opponent", result = "", opponentRating = null, ratingBefore = null, at = undefined }) {
    lastOpen = { moves, color, opponent, result, opponentRating, ratingBefore, at };
    const mine = ++token;
    follow = true;
    mode = "browse";
    tryState = playState = null;
    practiceState = null;
    fixed = 0;
    show(true);
    view.classList.remove("practicing");
    $("reviewTitleText").textContent = "Game review";
    $("reviewProgress").classList.remove("hidden");
    $("reviewChips").classList.add("hidden");
    $("reviewAcc").textContent = "";
    $("reviewGraph").innerHTML = "";
    $("reviewSub").textContent = `Against ${opponent}${result ? ` · ${result === "win" ? "you won" : result === "loss" ? "you lost" : "a draw"}` : ""}`;
    $("reviewProgressText").textContent = "Getting ready";
    $("reviewProgressBar").style.width = "0%";

    const chess = new Chess();
    const played = [];
    const fens = [chess.fen()];
    for (const san of moves) {
      let move = null;
      try {
        move = chess.move(san); // chess.js throws on a move that is not legal here
      } catch {
        move = null;
      }
      if (!move) break;
      played.push(move);
      fens.push(chess.fen());
    }
    // A saved game that cannot be read (a damaged save, or one synced from elsewhere) must not leave a spinner.
    if (played.length < 2) {
      data = null;
      $("reviewProgressText").textContent = "This game could not be read, so it cannot be reviewed.";
      card.innerHTML = `<div class="rc-body"><p class="rc-title">Cannot review this game</p><p class="rc-text">Its moves could not be read.</p></div><div class="rc-actions"><button class="primary" type="button" data-act="close">Close</button></div>`;
      setNavDisabled(true);
      return;
    }
    const unread = moves.length - played.length;

    // The board is usable straight away: step through the game while the engine works in the background.
    const evals = [];
    data = { pending: true, fens, evals, entries: played.map((move, ply) => ({ ply, move, yours: move.color === color, loss: 0, grade: null })), color, opponent, result };
    cur = 0;
    paint();

    // A long game gets less time per position so the wait stays about half a minute (short games keep the full 0.4 s).
    const perPosition = Math.max(150, Math.min(400, Math.round(26000 / fens.length)));
    const liveAccuracy = () => {
      const s = color === "w" ? 1 : -1;
      let sum = 0;
      let count = 0;
      for (let p = 0; p < played.length; p += 1) {
        if (played[p].color !== color || !evals[p] || !evals[p + 1]) continue;
        const wp = (cp) => whiteShare(clamp(cp) * s);
        sum += 100 * Math.exp(-(Math.max(0, wp(evals[p].score) - wp(evals[p + 1].score)) * 1600) / 350);
        count += 1;
      }
      return count ? Math.round(sum / count) : null;
    };
    const startedAt = performance.now();
    for (let i = 0; i < fens.length; i += 1) {
      if (mine !== token) return;
      const left = i >= 3 ? Math.max(1, Math.round(((performance.now() - startedAt) / i) * (fens.length - i) / 1000)) : null;
      $("reviewProgressText").textContent = `Checking move ${Math.ceil(i / 2)} of ${Math.ceil(played.length / 2)}${left ? ` · about ${left} s left` : ""}`;
      $("reviewProgressBar").style.width = `${Math.round((i / fens.length) * 100)}%`;
      const got = await analyzeFen(fens[i], { sfDepth: 16, sfTime: perPosition, depth: 4, budget: 320 });
      if (mine !== token) return;
      evals.push(got);
      // The replay: the board shows the position that was just checked, the bar swings, the accuracy builds up.
      if (follow && mode === "browse") cur = i;
      const running = liveAccuracy();
      if (running !== null) $("reviewAcc").textContent = String(running);
      if (mode === "browse" && (follow || i === cur)) paint();
    }

    const sign = color === "w" ? 1 : -1;

    // Second look, longer: the "better move" must hold up a few moves down the line, so the moves that look like
    // slips are searched again, much deeper, before anything is said about them. A slip that disappears is dropped.
    const winShare = (cp) => whiteShare(clamp(cp) * sign);
    const rough = played
      .map((move, ply) => ({ ply, loss: move.color === color && evals[ply] && evals[ply + 1] ? Math.max(0, winShare(evals[ply].score) - winShare(evals[ply + 1].score)) * 1600 : 0 }))
      .filter((item) => item.loss >= 50)
      .sort((a, b) => b.loss - a.loss)
      .slice(0, 8);
    const redo = new Set();
    for (const item of rough) {
      redo.add(item.ply);
      redo.add(item.ply + 1);
    }
    let done = 0;
    for (const index of [...redo].sort((a, b) => a - b)) {
      if (mine !== token) return;
      done += 1;
      $("reviewProgressText").textContent = `Double-checking the key moves (${done} of ${redo.size})`;
      $("reviewProgressBar").style.width = `${Math.round((done / redo.size) * 100)}%`;
      const deep = await analyzeFen(fens[index], { sfDepth: 20, sfTime: 1100, depth: 4, budget: 320 });
      if (mine !== token) return;
      if (deep && deep.engine === "stockfish") evals[index] = deep;
      if (follow && mode === "browse") {
        cur = Math.min(index, fens.length - 1); // the replay jumps to each key moment as it is double-checked
        paint();
      }
    }

    follow = false;
    const entries = played.map((move, ply) => {
      const before = evals[ply];
      const after = evals[ply + 1];
      const yours = move.color === color;
      let loss = 0;
      let grade = null;
      if (yours) {
        // Measured in win chances, not raw pawns: once the game is won, a small slip no longer counts.
        const wp = (cp) => whiteShare(clamp(cp) * sign);
        loss = Math.max(0, wp(before.score) - wp(after.score)) * 1600;
        // A forced mate you let go is never "good": win chances barely move when you are already winning.
        if (before.mate && before.mate * sign > 0 && !(after.mate && after.mate * sign > 0)) loss = Math.max(loss, 350);
        grade = gradeFor(loss, before.best && before.best.san === move.san);
      }
      return { ply, move, yours, loss, grade, before, after };
    });
    const mineEntries = entries.filter((entry) => entry.yours);
    // Tactics you found (the best move, and a named idea: fork, pin, mate, a free piece ...): up to two highlights.
    let greats = 0;
    for (const entry of mineEntries) {
      if (greats >= 2 || entry.grade.id !== "best" || !entry.before) continue;
      const idea = whyGood({ fen: fens[entry.ply], move: entry.move, analysis: entry.before, sign: color === "w" ? 1 : -1, ply: entry.ply });
      if (/fork|pins|skewer|uncovers|checkmate|mate in|for free|sacrifice|promot|at once/i.test(idea)) {
        entry.great = true;
        greats += 1;
      }
    }
    const accuracy = mineEntries.length ? Math.round(mineEntries.reduce((sum, entry) => sum + 100 * Math.exp(-entry.loss / 350), 0) / mineEntries.length) : 100;
    const counts = Object.fromEntries(GRADES.map((grade) => [grade.id, 0]));
    for (const entry of mineEntries) counts[entry.grade.id] += 1;
    data = { fens, evals, entries, color, opponent, result, accuracy, counts, sign, unread, played: played.length };

    // The slips worth practising later: your biggest mistakes and blunders.
    // The biggest mistakes and blunders first, then a few slips, so "practise my mistakes" has all three kinds.
    const bm = mineEntries.filter((entry) => ["mistake", "blunder"].includes(entry.grade.id)).sort((a, b) => b.loss - a.loss).slice(0, 5);
    const slips = mineEntries.filter((entry) => entry.grade.id === "inaccuracy").sort((a, b) => b.loss - a.loss).slice(0, 3);
    const worst = [...bm, ...slips];
    if (hooks.onMistakes && worst.length) {
      hooks.onMistakes(
        worst.map((entry) => {
          const exp = explain(entry);
          return {
            id: fens[entry.ply].split(" ").slice(0, 4).join(" "),
            fen: fens[entry.ply],
            best: uciOf(entry.before.best),
            bestSan: entry.before.best.san,
            score: Math.round(entry.before.score),
            played: entry.move.san,
            playedFrom: entry.move.from,
            playedTo: entry.move.to,
            grade: entry.grade.id,
            loss: Math.round(entry.loss),
            why: exp.why[0] || "",
            better: exp.better,
            idea: exp.idea,
            color,
            opponent,
            at: Date.now(),
          };
        }),
      );
    }

    $("reviewProgress").classList.add("hidden");
    $("reviewChips").classList.remove("hidden");
    $("reviewAcc").textContent = String(accuracy);
    $("reviewSub").textContent += ` · accuracy ${accuracy}`;
    renderChips();
    renderGraph();
    const firstHL = entries.find(isHL);
    cur = firstHL ? firstHL.ply : 0;
    paint();
  }

  /* ---------- explanations ---------- */

  function explain(entry) {
    if (!entry.exp) {
      entry.exp = explainMove({ fen: data.fens[entry.ply], move: entry.move, before: entry.before, after: entry.after, color: data.color, ply: entry.ply });
    }
    return entry.exp;
  }

  const moveLabel = (entry) => `Move ${Math.floor(entry.ply / 2) + 1}${entry.move.color === "b" ? "..." : "."} ${entry.yours ? "You played" : "Your opponent played"} ${esc(entry.move.san)}`;
  const chip = (grade) => `<span class="grade-chip ${grade.id}">${grade.label}</span>`;

  /* ---------- painting ---------- */

  function setBar(score) {
    const bottomWhite = data.color === "w";
    const share = whiteShare(score);
    $("reviewEvalFill").style.height = `${Math.round((bottomWhite ? share : 1 - share) * 100)}%`;
    $("reviewEvalFill").classList.toggle("fill-black", !bottomWhite);
    $("reviewEvalBar").classList.toggle("bar-white", !bottomWhite);
  }

  function paint() {
    if (!data) return;
    const n = data.fens.length - 1;
    cur = Math.max(0, Math.min(n, cur));
    let game;
    let last = null;
    let arrows = [];
    let locked = true;
    let selected = null;
    let targets = new Map();
    let hint = null;

    const replaying = mode === "browse" && data.pending && follow;
    if (mode === "browse") {
      game = new Chess(data.fens[cur]);
      // Replaying: build the position move by move, so the pieces slide from one position to the next.
      if (replaying) {
        game = new Chess();
        for (let k = 0; k < cur; k += 1) game.move(data.entries[k].move.san);
      }
      const previous = cur > 0 ? data.entries[cur - 1].move : null;
      last = previous ? { from: previous.from, to: previous.to } : null;
      const entry = data.entries[cur];
      if (entry) {
        const bad = isSlip(entry);
        arrows.push({ from: entry.move.from, to: entry.move.to, color: bad ? "red" : entry.yours ? "blue" : "gold", dashed: bad });
        if (bad && entry.before.best) arrows.push({ from: entry.before.best.from, to: entry.before.best.to, color: "green" });
      }
      const analysis = data.evals[cur];
      if (analysis) setBar(analysis.score);
      $("reviewEvalNum").textContent = analysis ? evalNumber(analysis, data.color) : "…";
      // On your own moves the board is live: move a piece to try your own idea instead of pressing a button.
      if (canPlayHere()) {
        locked = false;
        selected = browseSel && browseSel.ply === cur ? browseSel.square : null;
        targets = selected ? legalTargets(game, selected) : new Map();
      }
    } else if (mode === "try") {
      const before = data.evals[tryState.ply];
      if (before) {
        setBar(before.score);
        $("reviewEvalNum").textContent = evalNumber(before, data.color);
      }
      game = tryState.game;
      last = tryState.last;
      locked = tryState.busy || tryState.solved;
      selected = tryState.selected;
      targets = selected ? legalTargets(game, selected) : new Map();
      const playedMove = data.entries[tryState.ply].move;
      if (playedMove.from && tryState.game.history().length === 0) arrows.push({ from: playedMove.from, to: playedMove.to, color: "red", dashed: true });
      if (tryState.hint >= 2 && !tryState.solved) hint = { from: data.entries[tryState.ply].before.best.from };
      if (tryState.shown) arrows.push({ from: data.entries[tryState.ply].before.best.from, to: data.entries[tryState.ply].before.best.to, color: "green" });
    } else {
      game = playState.game;
      last = playState.last;
      if (playState.score != null) {
        setBar(playState.score);
        $("reviewEvalNum").textContent = evalNumber({ score: playState.score, mate: null }, data.color);
      }
      // Gold: what your opponent just played. Green: what the engine would play for you.
      if (playState.engineMove && !playState.busy) arrows.push({ from: playState.engineMove.from, to: playState.engineMove.to, color: "gold" });
      if (playState.suggest && !playState.busy && !playState.over) arrows.push({ from: playState.suggest.from, to: playState.suggest.to, color: "green" });
      locked = playState.busy || playState.over;
      selected = playState.selected;
      targets = selected ? legalTargets(game, selected) : new Map();
    }

    const slow = mode === "play" && !!playState.engineMove && !!last && last.from === playState.engineMove.from && last.to === playState.engineMove.to;
    drawBoard(board, { game, orientation: data.color, selected, targets, lastMove: last, hint, locked, animate: mode !== "browse" || replaying, slow, marks: arrows.length ? { arrows } : null });
    renderCard();
    renderNav();
    fitBoard();
    const cursor = $("reviewGraph").querySelector("#graphCursor");
    if (cursor && data.evals.length > 1) {
      const px = 8 + (Math.min(cur, data.evals.length - 1) / (data.evals.length - 1)) * (GRAPH_W - 16);
      cursor.setAttribute("x1", px);
      cursor.setAttribute("x2", px);
    }
  }

  function renderNav() {
    const n = data.fens.length - 1;
    const browsing = mode === "browse";
    $("reviewPrev").disabled = !browsing || cur === 0;
    $("reviewNext").disabled = !browsing || cur >= n;
    const hl = data.pending ? [] : data.entries.filter(isHL);
    const more = hl.some((entry) => entry.ply > cur);
    const big = $("reviewCursor");
    big.disabled = !browsing || !!data.pending;
    big.textContent = practiceState ? `Mistake ${practiceState.index + 1} of ${practiceState.items.length}` : mode === "try" ? "Your turn" : mode === "play" ? "Playing on" : data.pending ? "Checking..." : more ? "Next highlight" : cur < n ? "Finish" : "Done";
    big.classList.toggle("primary", browsing && !data.pending);
  }

  // The big button walks through the highlights, then the end of the game, then closes.
  function nextHighlight() {
    if (!data || data.pending || mode !== "browse") return;
    const n = data.fens.length - 1;
    const target = data.entries.filter(isHL).find((entry) => entry.ply > cur);
    if (target) cur = target.ply;
    else if (cur < n) cur = n;
    else return close();
    paint();
  }

  // You can play on the board where it is your move in the game: a mistake becomes a try, a good move a "what if".
  function canPlayHere() {
    const entry = data && !data.pending && data.entries[cur];
    return !!entry && entry.yours && !!entry.before && !!entry.before.best;
  }

  async function browseTap(square) {
    if (!canPlayHere()) return;
    const entry = data.entries[cur];
    const game = new Chess(data.fens[cur]);
    const piece = game.get(square);
    const picked = browseSel && browseSel.ply === cur ? browseSel.square : null;
    if (picked && legalTargets(game, picked).has(square)) {
      browseSel = null;
      if (isSlip(entry)) {
        startTry(entry.ply);
        return attemptTry(picked, square);
      }
      return whatIf(entry, picked, square);
    }
    browseSel = piece && piece.color === game.turn() && picked !== square ? { ply: cur, square } : null;
    paint();
  }

  // A move that was fine: try another one from here and play on against the engine.
  async function whatIf(entry, from, to) {
    const game = new Chess(data.fens[entry.ply]);
    const promotion = await promotionFor(game, from, to);
    if (promotion === "" || promotion === null) return paint();
    const move = game.move({ from, to, promotion });
    if (!move) return paint();
    moveSound(move, game.inCheck());
    return startPlay({ game, last: { from, to }, best: null, played: entry.move.san });
  }

  function setNavDisabled(off) {
    for (const id of ["reviewPrev", "reviewNext", "reviewCursor"]) $(id).disabled = off;
    $("reviewCursor").textContent = "";
  }

  // The board takes all the room between the timeline and the explanation, in whole squares.
  function fitBoard() {
    const stage = $("reviewStage");
    const wrap = $("reviewBoardWrap");
    const barWidth = 0; // the evaluation bar sits in the screen margin
    const width = stage.clientWidth - 32 - barWidth; // minus the stage padding
    const room = stage.clientHeight - 8;
    const size = Math.max(160, Math.min(width, room));
    board.style.width = `${Math.floor(size / 8) * 8}px`;
    wrap.style.width = "";
  }
  window.addEventListener("resize", () => data && !view.classList.contains("hidden") && fitBoard());

  /* ---------- the card under the board ---------- */

  function setCard(body, actions = "", tone = "info") {
    card.dataset.tone = tone;
    card.innerHTML = `<div class="rc-body">${body}</div><div class="rc-actions">${actions}</div>`;
  }
  const button = (act, label, kind = "ghost") => `<button class="${kind}" type="button" data-act="${act}">${label}</button>`;
  let deeperPly = -1; // the position whose "Go deeper" view is open

  /** The status word, then the coach and what to learn. `deeper` swaps the text for the engine's numbers and line. */
  function say(entry, tone, lines, { deeper = true } = {}) {
    const status = statusFor(data.evals[cur], data.color);
    const num = data.evals[cur] ? evalNumber(data.evals[cur], data.color) : "";
    const top = `<div class="rc-top">${status ? `<span class="rc-status ${status.tone}">${status.arrow} ${status.text}<small>${esc(num)}</small></span>` : "<span></span>"}${deeper ? `<button type="button" class="rc-deeper" data-act="deeper" aria-pressed="${deeperPly === cur}"><svg class="btn-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>${deeperPly === cur ? "Back" : "Go deeper"}</button>` : ""}</div>`;
    const inner = deeperPly === cur && deeper ? deeperHtml(entry) : lines;
    return setCard(`${top}<div class="rc-say"><img class="rc-face" src="${FACE[tone]}" alt="" draggable="false"><div class="rc-lines">${inner}</div></div>`, "", tone);
  }

  // "+0.6", or "mate in 2" / "mated in 2" when the engine sees a forced mate.
  function evalWords(analysis) {
    if (analysis && analysis.mate) return analysis.mate * (data.color === "w" ? 1 : -1) > 0 ? `mate in ${Math.abs(analysis.mate)}` : `mated in ${Math.abs(analysis.mate)}`;
    return evalNumber(analysis, data.color);
  }

  /** The pro layer: your numbers before and after, the engine's best move and its line. */
  function deeperHtml(entry) {
    const fen = data.fens[cur];
    const before = data.evals[cur];
    const after = data.evals[cur + 1];
    const rows = [];
    if (before && after && entry && entry.yours) rows.push(`<p class="rc-text"><b>Evaluation</b> ${esc(evalWords(before))} before your move, ${esc(evalWords(after))} after it.</p>`);
    else if (before) rows.push(`<p class="rc-text"><b>Evaluation</b> ${esc(evalWords(before))} for you here.</p>`);
    if (entry && entry.yours && entry.before && entry.before.best) {
      const same = entry.before.best.san === entry.move.san;
      rows.push(`<p class="rc-text"><b>Best</b> ${esc(entry.before.best.san)}${same ? " (you played it)" : ` (you played ${esc(entry.move.san)})`}</p>`);
    }
    const pv = (entry && entry.yours && entry.before && entry.before.pv && entry.before.pv.length ? entry.before.pv : before && before.pv) || [];
    const line = pv.length ? lineSan(fen, pv, 5) : "";
    if (line) rows.push(`<p class="rc-text"><b>Engine line</b> <span class="rc-chip">${esc(line)}</span></p>`);
    return rows.join("") || `<p class="rc-text muted">No more detail for this position.</p>`;
  }

  function renderCard() {
    if (mode === "try") return renderTryCard();
    if (mode === "play") return renderPlayCard();
    const n = data.fens.length - 1;
    const entry = data.entries[cur];
    if (cur >= n) {
      if (data.pending) return setCard(`<p class="rc-title">End of the game</p><p class="rc-text">Still checking your moves.</p>`);
      const slips = (data.counts.blunder || 0) + (data.counts.mistake || 0) + (data.counts.inaccuracy || 0);
      const lead = data.result === "win" ? "Nice win." : data.result === "loss" ? "That one got away." : "Game over.";
      const text = slips
        ? `You made ${data.counts.blunder} blunder${data.counts.blunder === 1 ? "" : "s"}, ${data.counts.mistake} mistake${data.counts.mistake === 1 ? "" : "s"} and ${data.counts.inaccuracy} small slip${data.counts.inaccuracy === 1 ? "" : "s"}. The fastest way to improve is to fix them.`
        : "No slips at all. Play a stronger opponent next.";
      const act = slips && hooks.practiceCount && hooks.practiceCount() ? button("practise", "Practise my mistakes", "primary") : "";
      return setCard(`<p class="rc-title">${lead}</p><p class="rc-text">${text}</p>`, act, slips ? "warn" : "good");
    }
    if (data.pending) {
      return setCard(`<div class="rc-head"><b>${moveLabel(entry)}</b></div><p class="rc-text muted">I am still checking your moves. Step through the game meanwhile.</p>`);
    }
    if (!entry.yours) {
      const note = describeTheirs({ fen: data.fens[cur], move: entry.move, color: data.color });
      return say(entry, "info", `<p class="rc-head-line"><b>${moveLabel(entry)}</b></p><p class="rc-text">${esc(note) || "Nothing to learn here. Keep going."}</p>`);
    }
    if (!isSlip(entry)) {
      // The engine's line belongs to the engine's move: for any other move do not borrow it (or its mate).
      const isBest = entry.before.best && entry.before.best.san === entry.move.san;
      const mateIn = entry.before.mate && entry.before.mate * data.sign > 0 ? Math.abs(entry.before.mate) : 0;
      if (!isBest && mateIn) {
        const best = entry.before.best.san;
        const mateLine = lineSan(data.fens[cur], entry.before.pv || [], 2 * mateIn - 1);
        const stillMate = entry.after && entry.after.mate && entry.after.mate * data.sign > 0;
        return say(entry, "warn", `<p class="rc-head-line">${chip(entry.grade)}<b>${moveLabel(entry)}</b></p><p class="rc-text">${esc(`Checkmate in ${mateIn} was there: ${best}${mateLine ? ` (${mateLine})` : ""}.`)} ${esc(`${entry.move.san} ${stillMate ? "still wins, but slower. Look for the mate." : "let it slip."}`)}</p><p class="rc-better"><b>Better: ${esc(best)}.</b> It forces checkmate.</p>`);
      }
      const line = describeGood({ fen: data.fens[cur], move: entry.move, analysis: isBest ? entry.before : { ...entry.before, pv: [], mate: null }, color: data.color, ply: cur });
      const lead = entry.great ? "Excellent move! " : entry.grade.id === "best" ? "Best move. " : "Good move. ";
      return say(entry, "good", `<p class="rc-head-line">${chip(entry.grade)}<b>${moveLabel(entry)}</b></p><p class="rc-text">${esc(lead)}${esc(line.replace(/^\S+:\s*/, "").replace(/^./, (c) => c.toUpperCase()))}</p><p class="rc-hint-soft">Move a piece to try another line.</p>`);
    }
    // A slip: what happened, what to play instead and why. The board itself is the way to fix it.
    const exp = explain(entry);
    const text = exp.why.slice(0, 2).map((line) => esc(line)).join(" ");
    const [betterSan, ...betterRest] = exp.better.split(": ");
    const reason = betterRest.join(": ");
    const better = `<p class="rc-better"><b>Better: ${esc(betterSan)}.</b> ${esc(reason.charAt(0).toUpperCase() + reason.slice(1))}</p>`;
    return say(entry, entry.grade.id === "blunder" ? "bad" : "warn", `<p class="rc-head-line">${chip(entry.grade)}<b>${moveLabel(entry)}</b></p><p class="rc-text">${text}</p>${better}`);
  }

  function renderTryCard() {
    const entry = data.entries[tryState.ply];
    const exp = explain(entry);
    const ahead = entry.before && entry.before.score !== undefined ? describeEval(entry.before, data.color, "Your opponent") : "";
    const lines = [`<p class="rc-text"><b>Find a better move than ${esc(entry.move.san)}</b> (the red dashed one). ${esc(tryState.msg || "Tap a piece, then where it goes.")}</p>`];
    if (ahead && !tryState.msg) lines.push(`<p class="rc-hint-soft">The bar: ${esc(ahead)}</p>`);
    if (tryState.hint >= 1) lines.push(`<p class="rc-hint">${esc(exp.idea)}</p>`);
    if (tryState.hint >= 2) lines.push(`<p class="rc-hint">The glowing piece is the one to move.</p>`);
    const actions = `${button("hint", "Hint")}${button("showme", "Show me")}${button("back", practiceState ? "Skip" : "Back")}`;
    return setCard(`<div class="rc-head"><b>Your turn</b></div>${lines.join("")}`, actions);
  }

  function renderPlayCard() {
    const side = data.color === "w" ? "White" : "Black";
    const status = playState.over ? playState.status : playState.busy ? "Thinking…" : `${playState.engineMove ? `Your opponent played ${playState.engineMove.san} (gold arrow). ` : ""}Your move (${side}): the green arrow shows what to play next.`;
    const from = playState.best ? `Playing on with ${esc(playState.best)} instead of ${esc(playState.played)}` : "Playing on from here";
    const note = playState.note ? `<p class="rc-text"><b class="rc-yes">${esc(playState.note.title.replace(/\.$/, ""))}.</b> ${esc(playState.note.text)}</p>` : "";
    return setCard(`<div class="rc-head"><b>${from}</b></div>${note}<p class="${note ? "rc-hint-soft" : "rc-text"}">${esc(status)}</p>`, `${button("takeback", "Take back")}${button("back", practiceState ? practiceLabel() : "Back to review", "primary")}`);
  }

  /* ---------- practise saved mistakes: the same screen, one position at a time ---------- */

  const practiceLabel = () => (practiceState.index + 1 >= practiceState.items.length ? "Finish" : "Next mistake");

  /** Practise saved mistakes (see hooks.onMistakes). Each one is a puzzle that continues: find the move, then play on. */
  function practice(list) {
    const items = (list || []).filter((m) => m && m.fen && m.best && m.bestSan).slice(0, 8);
    if (!items.length) return;
    token += 1;
    practiceState = { items, index: 0 };
    mode = "browse";
    fixed = 0;
    show(true);
    $("reviewTitleText").textContent = "Practise your mistakes";
    view.classList.add("practicing");
    $("reviewProgress").classList.add("hidden");
    $("reviewChips").classList.add("hidden");
    $("reviewGraph").innerHTML = "";
    $("reviewAcc").textContent = "";
    loadPractice();
  }

  function loadPractice() {
    const m = practiceState.items[practiceState.index];
    const best = { san: m.bestSan, from: m.best.slice(0, 2), to: m.best.slice(2, 4), promotion: m.best.slice(4) || undefined };
    const grade = GRADES.find((g) => g.id === m.grade) || GRADES[4];
    const entry = {
      ply: 0,
      move: { san: m.played, from: m.playedFrom || "", to: m.playedTo || "", color: m.color },
      yours: true,
      loss: m.loss,
      grade,
      before: { score: m.score || 0, best, mate: null },
      after: null,
      exp: { why: [m.why], better: m.better, idea: m.idea },
    };
    data = { fens: [m.fen], evals: [entry.before], entries: [entry], color: m.color, opponent: m.opponent || "Opponent", result: "", sign: m.color === "w" ? 1 : -1, counts: {}, pending: false };
    $("reviewSub").textContent = `Mistake ${practiceState.index + 1} of ${practiceState.items.length} · from your game against ${data.opponent}`;
    cur = 0;
    startTry(0);
  }

  function practiceNext() {
    leaveModes();
    practiceState.index += 1;
    if (practiceState.index >= practiceState.items.length) {
      const count = fixed;
      close();
      if (hooks.onPracticeDone) hooks.onPracticeDone(count);
      return;
    }
    loadPractice();
  }

  /* ---------- try a better move ---------- */

  function startTry(ply) {
    const entry = data.entries[ply];
    if (!entry || !entry.before || !entry.before.best) return;
    mode = "try";
    tryState = { ply, game: new Chess(data.fens[ply]), selected: null, hint: 0, solved: false, busy: false, last: null, msg: "", shown: false };
    paint();
  }

  async function onSquare(square) {
    if (!data) return;
    if (mode === "browse") return browseTap(square);
    if (mode === "try" && !tryState.busy && !tryState.solved) return pick(tryState, square, (from, to) => attemptTry(from, to));
    if (mode === "play" && !playState.busy && !playState.over) return pick(playState, square, (from, to) => playerMove(from, to));
  }

  function pick(state, square, then) {
    const game = state.game;
    const piece = game.get(square);
    if (state.selected && legalTargets(game, state.selected).has(square)) {
      const from = state.selected;
      state.selected = null;
      return then(from, square);
    }
    state.selected = piece && piece.color === game.turn() ? (state.selected === square ? null : square) : null;
    paint();
  }

  async function promotionFor(game, from, to) {
    const piece = game.get(from);
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) return askPromotion($("reviewPromo"), board, piece.color);
    return undefined;
  }

  async function attemptTry(from, to) {
    const entry = data.entries[tryState.ply];
    const game = tryState.game;
    const promotion = await promotionFor(game, from, to);
    if (promotion === "" || promotion === null) return paint();
    const move = game.move({ from, to, promotion });
    if (!move) return paint();
    tryState.last = { from, to };
    moveSound(move, game.inCheck());
    const best = entry.before.best;
    if (uciOf(move) === uciOf(best)) return solved(entry, "best");

    const state = tryState;
    state.busy = true;
    state.msg = "Checking your move…";
    paint();
    const mine = token;
    const result = await analyzeFen(game.fen(), { sfDepth: 16, sfTime: 450, depth: 3, budget: 250 });
    if (mine !== token || tryState !== state || mode !== "try") return;
    const loss = Math.max(0, (clamp(entry.before.score) - clamp(result.score)) * data.sign);
    tryState.busy = false;
    if (loss <= 70) return solved(entry, "also");

    // Not good enough: say why, then put the pieces back.
    const why = explainMove({ fen: data.fens[entry.ply], move, before: entry.before, after: result, color: data.color, ply: entry.ply }).why[0];
    sound.wrong?.();
    haptic("error");
    tryState.msg = `${move.san} is not it. ${why}`;
    paint();
    await sleep(1400);
    if (mine !== token || tryState !== state || mode !== "try" || state.solved) return;
    game.undo();
    tryState.last = null;
    tryState.msg = "Try another move.";
    paint();
  }

  function solved(entry, kind) {
    const exp = explain(entry);
    const best = entry.before.best;
    tryState.solved = true;
    tryState.busy = false;
    sound.correct?.();
    haptic("success");
    tryState.verdict = kind === "best" ? `Yes! ${best.san} is the best move` : `That works. The engine prefers ${best.san}`;
    tryState.explainText = kind === "best" ? `${best.san}: ${whyGood({ fen: data.fens[entry.ply], move: best, analysis: entry.before, sign: data.sign, ply: entry.ply })}` : exp.better;
    if (!entry.fixed) {
      entry.fixed = true;
      fixed += 1;
      if (hooks.onFixed) hooks.onFixed({ id: data.fens[entry.ply].split(" ").slice(0, 4).join(" "), count: fixed });
    }
    // No button: the game simply carries on from the better move, with the reason shown on top.
    startPlay({ game: tryState.game, last: tryState.last, best: best.san, played: entry.move.san, note: { title: tryState.verdict, text: tryState.explainText } });
  }

  /* ---------- play on from the better move ---------- */

  async function startPlay({ game, last, best, played, note = null }) {
    const state = { game, last, selected: null, busy: false, over: false, status: "", base: 0, best, played, note };
    playState = state;
    mode = "play";
    if (game.isGameOver()) return endPlay();
    state.busy = true;
    paint();
    await engineReply();
    if (playState === state) state.base = game.history().length;
  }

  async function engineReply() {
    const mine = token;
    const state = playState;
    if (!state) return;
    const game = state.game;
    state.suggest = null;
    state.engineMove = null;
    const started = performance.now();
    // The opponent here plays the engine's best move, never a weakened one: the whole point is to learn against the truth.
    // It searches for the full beat of thinking time (0.9 s), which costs nothing extra.
    const result = await analyzeFen(game.fen(), { sfDepth: 20, sfTime: 900, depth: 3, budget: 220 });
    if (mine !== token || playState !== state) return;
    if (result) state.score = result.score;
    // A beat of thinking time, so the reply is not a blink you miss.
    await sleep(Math.max(0, 900 - (performance.now() - started)));
    if (mine !== token || playState !== state) return;
    if (result && result.best) {
      const move = game.move({ from: result.best.from, to: result.best.to, promotion: result.best.promotion });
      if (move) {
        state.last = { from: move.from, to: move.to };
        state.engineMove = { from: move.from, to: move.to, san: move.san };
        moveSound(move, game.inCheck());
      }
    }
    if (game.isGameOver()) {
      state.busy = false;
      return endPlay();
    }
    await sleep(700); // let the piece finish its slow slide before the arrows appear
    if (mine !== token || playState !== state) return;
    await suggestFor(state, mine);
  }

  // What you should play now: the engine's best move for you, drawn as an arrow (never played for you),
  // and the evaluation of this exact position for the bar.
  async function suggestFor(state, mine = token) {
    state.busy = true;
    paint();
    const fen = state.game.fen();
    const next = await analyzeFen(fen, { sfDepth: 14, sfTime: 320, depth: 3, budget: 220 });
    if (mine !== token || playState !== state || state.game.fen() !== fen) return;
    if (next) {
      state.score = next.score;
      state.suggest = next.best ? { from: next.best.from, to: next.best.to } : null;
    }
    state.busy = false;
    paint();
  }

  async function playerMove(from, to) {
    const state = playState;
    const game = state.game;
    const promotion = await promotionFor(game, from, to);
    if (promotion === "" || promotion === null) return paint();
    const move = game.move({ from, to, promotion });
    if (!move) return paint();
    state.last = { from, to };
    state.note = null;
    state.suggest = null;
    state.engineMove = null;
    moveSound(move, game.inCheck());
    if (game.isGameOver()) return endPlay();
    state.busy = true;
    paint();
    await sleep(250);
    if (playState !== state) return;
    await engineReply();
  }

  function endPlay() {
    const game = playState.game;
    playState.busy = false;
    playState.over = true;
    playState.status = game.isCheckmate() ? (game.turn() === data.color ? "Checkmate. You lost this one." : "Checkmate. You win!") : "Draw. Take back to try again, or go back to the review.";
    paint();
  }

  function takeBack() {
    if (!playState || playState.busy) return;
    const game = playState.game;
    // If your own move ended the game only one ply needs to go; otherwise your move and the reply.
    const ownMoveLast = playState.over && game.turn() !== data.color;
    const plies = ownMoveLast ? 1 : 2;
    if (game.history().length < playState.base + plies) return;
    for (let i = 0; i < plies; i += 1) game.undo();
    const last = game.history({ verbose: true }).slice(-1)[0];
    playState.last = last ? { from: last.from, to: last.to } : null;
    playState.over = false;
    playState.selected = null;
    playState.suggest = null;
    suggestFor(playState);
  }

  /* ---------- the slips and the timeline ---------- */

  function renderChips() {
    $("reviewChips").innerHTML = CHIPS.map((chipDef) => {
      const count = data.counts[chipDef.id] || 0;
      return `<button type="button" class="grade-chip big ${chipDef.id}" data-jump="${chipDef.id}" ${count ? "" : "disabled"}><b>${count}</b> ${count === 1 ? chipDef.one : chipDef.many}</button>`;
    }).join("");
  }

  function jumpTo(kind) {
    const list = data.entries.filter((entry) => entry.yours && entry.grade && entry.grade.id === kind);
    if (!list.length) return;
    const next = list.find((entry) => entry.ply > cur) || list[0];
    leaveModes();
    cur = next.ply;
    paint();
  }

  function leaveModes() {
    mode = "browse";
    tryState = playState = null;
  }

  const GRAPH_W = 360;
  const GRAPH_H = 44;

  function renderGraph() {
    const W = GRAPH_W;
    const H = GRAPH_H;
    const n = data.evals.length - 1;
    if (n < 1) {
      $("reviewGraph").innerHTML = "";
      return;
    }
    const x = (i) => 8 + (i / n) * (W - 16);
    const y = (cp) => H / 2 - (clamp(cp) / CLAMP) * (H / 2 - 5);
    const pov = data.evals.map((a) => a.score * data.sign);
    const line = pov.map((cp, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(cp).toFixed(1)}`).join(" ");
    const area = `${line} L${x(n)} ${H / 2} L${x(0)} ${H / 2} Z`;
    const colors = { inaccuracy: "#f2b441", mistake: "#ff8a4c", blunder: "#ff4b4b" };
    const dots = data.entries
      .filter((entry) => entry.yours && colors[entry.grade.id])
      .map((entry) => `<circle cx="${x(entry.ply)}" cy="${y(pov[entry.ply + 1])}" r="${entry.grade.id === "inaccuracy" ? 2.6 : 4}" fill="${colors[entry.grade.id]}" stroke="#172033" stroke-width="1.6"/>`)
      .join("");
    $("reviewGraph").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Who was ahead during the game. Tap or drag to jump to a moment.">
        <line x1="8" x2="${W - 8}" y1="${H / 2}" y2="${H / 2}" stroke="rgba(255,255,255,0.14)" stroke-dasharray="3 5"/>
        <path d="${area}" fill="rgba(53,211,176,0.18)"/>
        <path d="${line}" fill="none" stroke="#35d3b0" stroke-width="2" stroke-linejoin="round"/>
        ${dots}
        <line id="graphCursor" x1="${x(cur)}" x2="${x(cur)}" y1="2" y2="${H - 2}" stroke="#4f8cff" stroke-width="2.5"/>
      </svg>`;
  }

  function graphPly(event) {
    const svg = $("reviewGraph").querySelector("svg");
    if (!svg || !data) return null;
    const box = svg.getBoundingClientRect();
    const n = data.evals.length - 1;
    const vx = ((event.clientX - box.left) / box.width) * GRAPH_W;
    return Math.max(0, Math.min(n, Math.round(((vx - 8) / (GRAPH_W - 16)) * n)));
  }
  let scrubbing = false;
  const graph = $("reviewGraph");
  graph.addEventListener("pointerdown", (event) => {
    if (!data || data.pending) return;
    const ply = graphPly(event);
    if (ply === null) return;
    scrubbing = true;
    graph.setPointerCapture?.(event.pointerId);
    leaveModes();
    cur = ply;
    paint();
  });
  graph.addEventListener("pointermove", (event) => {
    if (!scrubbing) return;
    const ply = graphPly(event);
    if (ply !== null && ply !== cur) {
      cur = ply;
      paint();
    }
  });
  const stopScrub = () => {
    scrubbing = false;
  };
  graph.addEventListener("pointerup", stopScrub);
  graph.addEventListener("pointercancel", stopScrub);

  /* ---------- buttons ---------- */

  function close() {
    token += 1;
    data = null;
    mode = "browse";
    tryState = playState = practiceState = null;
    show(false);
    if (hooks.onClose) hooks.onClose();
  }

  $("reviewClose").addEventListener("click", close);
  $("reviewAcc").addEventListener("click", () => toast("Accuracy: how close your moves were to the engine's best. 100 is perfect."));
  $("reviewPgn").addEventListener("click", async () => {
    if (!lastOpen) return;
    const how = await sharePgn(toPgn({ ...lastOpen, player: getState().profile.name }), "Chess game");
    if (how === "copied") toast("PGN copied");
    else if (how === "failed") toast("Could not copy the PGN");
  });
  $("reviewPrev").addEventListener("click", () => {
    follow = false;
    cur -= 1;
    paint();
  });
  $("reviewNext").addEventListener("click", () => {
    follow = false;
    cur += 1;
    paint();
  });
  $("reviewCursor").addEventListener("click", nextHighlight);
  $("reviewChips").addEventListener("click", (event) => {
    const target = event.target.closest("[data-jump]");
    if (target && data && !data.pending) jumpTo(target.dataset.jump);
  });
  card.addEventListener("click", (event) => {
    const target = event.target.closest("[data-act]");
    if (target && target.dataset.act === "close") return close();
    if (!target || !data) return;
    const act = target.dataset.act;
    const entry = data.entries[mode === "try" ? tryState.ply : cur];
    if (act === "close") return close();
    if (act === "hint") {
      tryState.hint = Math.min(2, tryState.hint + 1);
      return paint();
    }
    if (act === "showme") {
      tryState.shown = true;
      tryState.hint = 2;
      tryState.msg = `The better move is ${entry.before.best.san}. Play it to carry on.`;
      return paint();
    }
    if (act === "back" && practiceState) return practiceNext();
    if (act === "back") {
      const ply = mode === "try" ? tryState.ply : cur;
      leaveModes();
      cur = ply;
      return paint();
    }
    if (act === "takeback") return takeBack();
    if (act === "practise") {
      close();
      if (hooks.onPractice) hooks.onPractice();
      return;
    }
    if (act === "deeper") {
      deeperPly = deeperPly === cur ? -1 : cur;
      paint();
    }
  });

  return { open, practice, close, isOpen: () => !!data };
}
