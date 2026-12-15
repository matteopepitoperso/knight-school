// Position analysis for the evaluation bar and the game review.
// It uses the app's own search engine (js/engine.js) in a separate Web Worker, so the bot's thinking is never
// slowed down. There is no server and no Stockfish: the review finds hung pieces, missed captures and
// missed mates at a depth of about four moves, which is right for learning, not for grandmasters.

import { analyze } from "./engine.js";

let worker = null;
let broken = false;
let requestId = 0;
const pending = new Map();

function getWorker() {
  if (worker || broken) return worker;
  try {
    worker = new Worker(new URL("./engine-worker.js", import.meta.url), { type: "module" });
    worker.onmessage = (event) => {
      const resolve = pending.get(event.data.id);
      if (resolve) {
        pending.delete(event.data.id);
        resolve(event.data.analysis);
      }
    };
    worker.onerror = () => {
      broken = true;
      worker = null;
      for (const resolve of pending.values()) resolve(null);
      pending.clear();
    };
  } catch {
    broken = true;
    worker = null;
  }
  return worker;
}

/** Resolves with { score, best, mate, over } (score in centipawns, White's point of view). */
export function analyzeFen(fen, options = {}) {
  const active = getWorker();
  if (!active) return Promise.resolve(analyze(fen, options));
  return new Promise((resolve) => {
    const id = ++requestId;
    pending.set(id, resolve);
    active.postMessage({ id, fen, options, type: "analyze" });
    setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        resolve(analyze(fen, options));
      }
    }, 8000);
  });
}

/** Share of the bar (0 to 1) that belongs to White. */
export function whiteShare(score) {
  return 1 / (1 + Math.exp(-Math.max(-2000, Math.min(2000, score)) / 400));
}

/** A short number for the bar: +1.3, -0.4 or M2. */
export function evalNumber(analysis, perspective = "w") {
  if (!analysis) return "";
  const sign = perspective === "w" ? 1 : -1;
  if (analysis.mate) return `M${Math.abs(analysis.mate)}`;
  const pawns = (analysis.score * sign) / 100;
  return `${pawns > 0 ? "+" : ""}${pawns.toFixed(1)}`;
}

/** One plain sentence about who is ahead, from the player's point of view. */
export function describeEval(analysis, playerColor, opponent) {
  if (!analysis) return "";
  const sign = playerColor === "w" ? 1 : -1;
  if (analysis.mate) {
    const mine = analysis.mate * sign > 0;
    const n = Math.abs(analysis.mate);
    return mine ? `You have a forced mate in ${n}.` : `${opponent} has a forced mate in ${n}.`;
  }
  const mine = (analysis.score * sign) / 100;
  const size = Math.abs(mine);
  if (size < 0.4) return "Even game.";
  const who = mine > 0 ? "You are" : `${opponent} is`;
  if (size < 1.2) return `${who} slightly ahead.`;
  if (size < 3) return `${who} clearly ahead.`;
  return `${who} winning.`;
}
