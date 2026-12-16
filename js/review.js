// Game review: analyse every position of a finished game, grade your moves, show the biggest turning points
// with a recommended move, and let you step through the game. Engine: js/analysis.js (the app's own search).

import { Chess } from "../vendor/chess.js";
import { drawBoard } from "./board.js";
import { analyzeFen, evalNumber, whiteShare } from "./analysis.js";

const CLAMP = 1500;
const clamp = (value) => Math.max(-CLAMP, Math.min(CLAMP, value));

// Centipawns lost by your move compared with the engine's best move.
const GRADES = [
  { id: "best", label: "Best", max: 10 },
  { id: "good", label: "Good", max: 50 },
  { id: "inaccuracy", label: "Inaccuracy", max: 120 },
  { id: "mistake", label: "Mistake", max: 300 },
  { id: "blunder", label: "Blunder", max: Infinity },
];

function gradeFor(loss, playedBest) {
  if (playedBest) return GRADES[0];
  return GRADES.find((grade) => loss <= grade.max);
}

const pawns = (cp) => (Math.abs(cp) / 100).toFixed(1);

export function createReview(ui) {
  let token = 0;
  let data = null;
  let cur = 0;
  let marks = null;

  function show(on) {
    ui.root.classList.toggle("reviewing", on);
    ui.wrap.classList.toggle("hidden", !on);
    ui.panel.classList.toggle("hidden", !on);
  }

  /** Analyse a finished game. `moves` is a list of SAN strings, `color` is the side you played. */
  async function open({ moves, color, opponent = "Opponent", result = "" }) {
    const mine = ++token;
    show(true);
    ui.wrap.classList.add("hidden");
    ui.body.classList.add("hidden");
    ui.progress.classList.remove("hidden");
    ui.progressText.textContent = "Getting ready…";
    ui.progressBar.style.width = "0%";
    window.scrollTo({ top: 0, behavior: "smooth" });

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
      ui.progressText.textContent = "This game could not be read, so it cannot be reviewed.";
      ui.progressBar.style.width = "0%";
      ui.cancel.textContent = "Back";
      return;
    }
    const unread = moves.length - played.length;
    ui.cancel.textContent = "Cancel";

    // The board is usable straight away: step through the game while the engine works in the background.
    const evals = [];
    data = { pending: true, fens, evals, entries: played.map((move, ply) => ({ ply, move, yours: move.color === color, loss: 0, grade: null })), color, opponent, result };
    marks = null;
    cur = fens.length - 1;
    ui.wrap.classList.remove("hidden");
    if (ui.onShow) ui.onShow();
    go(cur);

    const startedAt = performance.now();
    for (let i = 0; i < fens.length; i += 1) {
      if (mine !== token) return;
      // After a few positions we know the pace, so say how long is left.
      const left = i >= 3 ? Math.max(1, Math.round(((performance.now() - startedAt) / i) * (fens.length - i) / 1000)) : null;
      ui.progressText.textContent = `Looking at move ${Math.ceil(i / 2)} of ${Math.ceil(played.length / 2)}…${left ? ` about ${left} s left` : ""} You can step through the game meanwhile.`;
      ui.progressBar.style.width = `${Math.round((i / fens.length) * 100)}%`;
      const got = await analyzeFen(fens[i], { sfDepth: 14, sfTime: 300, depth: 4, budget: 320 });
      if (mine !== token) return;
      evals.push(got);
      if (i === cur && data.pending) go(cur, marks);
    }

    const sign = color === "w" ? 1 : -1;
    const entries = played.map((move, ply) => {
      const before = evals[ply];
      const after = evals[ply + 1];
      const yours = move.color === color;
      let loss = 0;
      let grade = null;
      if (yours) {
        loss = Math.max(0, (clamp(before.score) - clamp(after.score)) * sign);
        const playedBest = before.best && before.best.san === move.san;
        grade = gradeFor(loss, playedBest);
      }
      return { ply, move, yours, loss, grade, before, after };
    });

    const mineEntries = entries.filter((entry) => entry.yours);
    const accuracy = mineEntries.length
      ? Math.round((mineEntries.reduce((sum, entry) => sum + 100 * Math.exp(-entry.loss / 350), 0) / mineEntries.length))
      : 100;
    const counts = Object.fromEntries(GRADES.map((grade) => [grade.id, 0]));
    for (const entry of mineEntries) counts[entry.grade.id] += 1;

    const moments = mineEntries
      .filter((entry) => entry.loss >= 120)
      .sort((a, b) => b.loss - a.loss)
      .slice(0, 3)
      .sort((a, b) => a.ply - b.ply);

    const stockfish = evals.filter((a) => a && a.engine === "stockfish").length > evals.length / 2;
    const engineNote = stockfish
      ? "Analysed by Stockfish on your phone."
      : "Analysed by the app's own engine.";
    const mistakes = mineEntries.filter((entry) => entry.grade.id === "mistake" || entry.grade.id === "blunder");
    const partialNote = unread > 0 ? ` Only the first ${played.length} moves could be read.` : "";
    data = { fens, evals, entries, color, opponent, result, accuracy, counts, moments, sign, engineNote: engineNote + partialNote, mistakes, mistakeIndex: -1 };
    marks = null;
    cur = moments.length ? moments[0].ply : fens.length - 1;
    marks = moments.length ? momentMarks(moments[0]) : null;

    ui.progress.classList.add("hidden");
    ui.body.classList.remove("hidden");
    ui.wrap.classList.remove("hidden");
    if (ui.onShow) ui.onShow();
    renderSummary();
    renderMoments();
    renderList();
    renderGraph();
    go(cur, marks);
  }

  function momentMarks(entry) {
    return { played: { from: entry.move.from, to: entry.move.to }, best: entry.before.best ? { from: entry.before.best.from, to: entry.before.best.to } : null };
  }

  /* ---------- text ---------- */

  function whyBad(entry) {
    const bits = [];
    const { before, after } = entry;
    const sign = data.sign;
    if (after.mate && after.mate * sign < 0) bits.push(`It allows a forced mate in ${Math.abs(after.mate)}.`);
    else if (after.best && after.best.san.includes("x")) bits.push(`It lets ${data.opponent} play ${after.best.san} and win material.`);
    else bits.push(`It gave away about ${pawns(entry.loss)} pawns of advantage.`);
    if (before.mate && before.mate * sign > 0) bits.push(`You had a forced mate in ${Math.abs(before.mate)}.`);
    return bits.join(" ");
  }

  function whyBest(entry) {
    const best = entry.before.best;
    if (!best) return "";
    if (entry.before.mate && entry.before.mate * data.sign > 0) return `${best.san} leads to mate.`;
    if (best.san.includes("#")) return `${best.san} is checkmate.`;
    if (best.san.includes("x")) return `${best.san} wins material.`;
    if (best.san.includes("+")) return `${best.san} gives check and keeps the initiative.`;
    return `${best.san} keeps the position under control.`;
  }

  function renderSummary() {
    const headline =
      data.result === "loss"
        ? "Here is where the game turned."
        : data.result === "win"
          ? "Nice win. Here is how you played."
          : "Here is how you played.";
    const chips = GRADES.map((grade) => `<span class="grade-chip ${grade.id}"><b>${data.counts[grade.id]}</b>${grade.label}</span>`).join("");
    ui.summary.innerHTML = `
      <div class="review-head"><div class="accuracy"><b>${data.accuracy}</b><small>accuracy</small></div><div><h2>${headline}</h2><p class="muted">Against ${data.opponent}. ${data.engineNote}</p></div></div>
      <div class="grade-row">${chips}</div>`;
  }

  function renderMoments() {
    if (!data.moments.length) {
      ui.moments.innerHTML = `<p class="muted">No big turning points. You kept the balance throughout.</p>`;
      return;
    }
    ui.moments.innerHTML = data.moments
      .map(
        (entry) => `
      <div class="moment">
        <div class="moment-top"><span class="grade-chip ${entry.grade.id}">${entry.grade.label}</span>
        <b>Move ${Math.floor(entry.ply / 2) + 1}${entry.move.color === "b" ? "..." : "."} You played ${entry.move.san}</b></div>
        <p>${whyBad(entry)}</p>
        <p class="better">Better: <b>${entry.before.best ? entry.before.best.san : "-"}</b>. ${whyBest(entry)}</p>
        <button class="ghost small" type="button" data-ply="${entry.ply}">Show on the board</button>
      </div>`,
      )
      .join("");
  }

  function renderList() {
    let html = "";
    for (let i = 0; i < data.entries.length; i += 2) {
      const row = [data.entries[i], data.entries[i + 1]];
      html += `<div class="move-row"><span class="move-no">${i / 2 + 1}.</span>`;
      for (const entry of row) {
        if (!entry) {
          html += "<span></span>";
          continue;
        }
        const klass = entry.yours ? `mv ${entry.grade.id}` : "mv";
        html += `<button type="button" class="${klass}" data-ply="${entry.ply}">${entry.move.san}</button>`;
      }
      html += "</div>";
    }
    ui.list.innerHTML = html;
  }

  const GRAPH_W = 360;
  const GRAPH_H = 130;

  function renderGraph() {
    const W = GRAPH_W;
    const H = GRAPH_H;
    const n = data.evals.length - 1;
    if (n < 1) {
      ui.graph.innerHTML = "";
      return;
    }
    const x = (i) => 8 + (i / n) * (W - 16);
    const y = (cp) => H / 2 - (clamp(cp) / CLAMP) * (H / 2 - 8);
    const pov = data.evals.map((a) => a.score * data.sign);
    const line = pov.map((cp, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(cp).toFixed(1)}`).join(" ");
    const area = `${line} L${x(n)} ${H / 2} L${x(0)} ${H / 2} Z`;
    const colors = { inaccuracy: "#f2b441", mistake: "#ff8a4c", blunder: "#ff4b4b" };
    const dots = data.entries
      .filter((entry) => entry.yours && colors[entry.grade.id])
      .map((entry) => {
        const big = entry.grade.id !== "inaccuracy";
        return `<circle cx="${x(entry.ply + 1)}" cy="${y(pov[entry.ply + 1])}" r="${big ? 5.5 : 3.5}" fill="${colors[entry.grade.id]}" stroke="#172033" stroke-width="2"/>`;
      })
      .join("");
    const jump = data.mistakes.length
      ? `<div class="graph-jump"><button type="button" class="ghost small" data-jump="-1">Previous mistake</button><button type="button" class="ghost small" data-jump="1">Next mistake</button></div>`
      : "";
    ui.graph.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Who was ahead during the game. Tap or drag to jump to a moment.">
        <line x1="8" x2="${W - 8}" y1="${H / 2}" y2="${H / 2}" stroke="rgba(255,255,255,0.12)" stroke-dasharray="3 5"/>
        <path d="${area}" fill="rgba(53,211,176,0.16)"/>
        <path d="${line}" fill="none" stroke="#35d3b0" stroke-width="2.5" stroke-linejoin="round"/>
        ${dots}
        <line id="graphCursor" x1="${x(cur)}" x2="${x(cur)}" y1="4" y2="${H - 4}" stroke="#4f8cff" stroke-width="2.5"/>
        <text x="10" y="14" font-size="10" fill="#8a94a0">You ahead</text>
        <text x="10" y="${H - 6}" font-size="10" fill="#8a94a0">${data.opponent} ahead</text>
      </svg>
      <p class="graph-hint">Tap or drag the graph to jump to any moment.${dots ? " The dots are your slips: red is a blunder, orange a mistake, yellow an inaccuracy." : ""}</p>
      ${jump}`;
  }

  // Tap or drag on the graph to jump to a moment; tapping a dot opens that turning point.
  function graphPosition(event) {
    const svg = ui.graph.querySelector("svg");
    if (!svg || !data) return null;
    const box = svg.getBoundingClientRect();
    const vx = ((event.clientX - box.left) / box.width) * GRAPH_W;
    const n = data.evals.length - 1;
    const ply = Math.max(0, Math.min(n, Math.round(((vx - 8) / (GRAPH_W - 16)) * n)));
    return { vx, ply, n };
  }

  let scrubbing = false;
  ui.graph.addEventListener("pointerdown", (event) => {
    if (event.target.closest("[data-jump]")) return;
    const at = graphPosition(event);
    if (!at) return;
    scrubbing = true;
    ui.graph.setPointerCapture?.(event.pointerId);
    const near = data.mistakes.find((entry) => Math.abs(8 + ((entry.ply + 1) / at.n) * (GRAPH_W - 16) - at.vx) < 11);
    if (near) {
      data.mistakeIndex = data.mistakes.indexOf(near);
      go(near.ply, momentMarks(near));
    } else {
      go(at.ply);
    }
  });
  ui.graph.addEventListener("pointermove", (event) => {
    if (!scrubbing) return;
    const at = graphPosition(event);
    if (at && at.ply !== cur) go(at.ply);
  });
  const stopScrub = () => {
    scrubbing = false;
  };
  ui.graph.addEventListener("pointerup", stopScrub);
  ui.graph.addEventListener("pointercancel", stopScrub);
  ui.graph.addEventListener("click", (event) => {
    const button = event.target.closest("[data-jump]");
    if (!button || !data || !data.mistakes.length) return;
    const dir = Number(button.dataset.jump);
    data.mistakeIndex = Math.max(0, Math.min(data.mistakes.length - 1, data.mistakeIndex + dir));
    const entry = data.mistakes[data.mistakeIndex];
    go(entry.ply, momentMarks(entry));
    ui.wrap.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- board ---------- */

  function go(index, withMarks = null) {
    if (!data) return;
    cur = Math.max(0, Math.min(data.fens.length - 1, index));
    marks = withMarks;
    const game = new Chess(data.fens[cur]);
    const shown = cur > 0 ? data.entries[cur - 1].move : null;
    // Arrows: the move that was just played, and, for one of your mistakes, the better move in green.
    const arrowEntry = marks ? data.entries[cur] : cur > 0 ? data.entries[cur - 1] : null;
    const arrows = [];
    if (arrowEntry) {
      const bad = arrowEntry.yours && arrowEntry.grade && !["best", "good"].includes(arrowEntry.grade.id);
      arrows.push({ from: arrowEntry.move.from, to: arrowEntry.move.to, color: bad ? "red" : arrowEntry.yours ? "blue" : "gold", dashed: bad });
      if (bad && arrowEntry.before.best) arrows.push({ from: arrowEntry.before.best.from, to: arrowEntry.before.best.to, color: "green" });
    }
    drawBoard(ui.board, {
      game,
      orientation: data.color,
      locked: true,
      onTargets: false,
      animate: false,
      lastMove: marks ? marks.played : shown ? { from: shown.from, to: shown.to } : null,
      marks: arrows.length ? { arrows } : null,
    });

    const analysis = data.evals[cur];
    const bottomWhite = data.color === "w";
    const bottomShare = analysis ? (bottomWhite ? whiteShare(analysis.score) : 1 - whiteShare(analysis.score)) : 0.5;
    ui.evalFill.style.height = `${Math.round(bottomShare * 100)}%`;
    ui.evalFill.classList.toggle("fill-black", !bottomWhite);
    ui.evalBar.classList.toggle("bar-white", !bottomWhite);
    ui.evalNum.textContent = analysis ? evalNumber(analysis, data.color) : "…";

    ui.cursor.textContent = marks
      ? `Before move ${Math.floor(cur / 2) + 1}`
      : cur === 0
        ? "Start"
        : `After ${Math.floor((cur - 1) / 2) + 1}${data.entries[cur - 1].move.color === "b" ? "..." : "."} ${data.entries[cur - 1].move.san}`;

    const entry = marks ? data.entries[cur] : cur > 0 ? data.entries[cur - 1] : null;
    const showsBest = arrows.length > 1;
    ui.caption.innerHTML = captionFor(entry) + (showsBest ? `<p class="legend"><i class="dot red"></i> your move (dashed) <i class="dot green"></i> the better move (solid)</p>` : "");

    for (const button of ui.list.querySelectorAll(".mv")) {
      button.classList.toggle("current", !marks && Number(button.dataset.ply) === cur - 1);
    }
    ui.first.disabled = ui.prev.disabled = cur === 0;
    ui.next.disabled = ui.last.disabled = cur === data.fens.length - 1;
    const cursor = ui.graph.querySelector("#graphCursor");
    if (cursor) {
      const n = data.evals.length - 1;
      const px = 8 + (cur / n) * (360 - 16);
      cursor.setAttribute("x1", px);
      cursor.setAttribute("x2", px);
    }
  }

  function captionFor(entry) {
    if (!entry || !entry.yours || !entry.grade) return "";
    if (entry.grade.id === "best") return `<b>${entry.move.san}</b> is the engine's choice. Well played.`;
    if (entry.grade.id === "good") return `<b>${entry.move.san}</b> is a good move.`;
    return `<span class="grade-chip ${entry.grade.id}">${entry.grade.label}</span> <b>${entry.move.san}</b> lost about ${pawns(entry.loss)} pawns. Better: <b>${entry.before.best ? entry.before.best.san : "-"}</b>.`;
  }

  function close() {
    token += 1;
    data = null;
    show(false);
    if (ui.onClose) ui.onClose();
  }

  ui.first.addEventListener("click", () => go(0));
  ui.prev.addEventListener("click", () => go(marks ? cur : cur - 1));
  ui.next.addEventListener("click", () => go(cur + 1));
  ui.last.addEventListener("click", () => go(data ? data.fens.length - 1 : 0));
  ui.back.addEventListener("click", close);
  ui.cancel.addEventListener("click", close);
  ui.root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-ply]");
    if (!button || !data || !ui.wrap.contains(button) && !ui.panel.contains(button)) return;
    const ply = Number(button.dataset.ply);
    if (button.closest(".moment")) {
      go(ply, momentMarks(data.entries[ply]));
      ui.wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      go(ply + 1);
    }
  });

  return { open, close, isOpen: () => !!data };
}
