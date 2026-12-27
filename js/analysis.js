// Position analysis for the evaluation bar and the game review.
// It uses the app's own search engine (js/engine.js) in a separate Web Worker, so the bot's thinking is never
// slowed down. There is no server and no Stockfish: the review finds hung pieces, missed captures and
// missed mates at a depth of about four moves, which is right for learning, not for grandmasters.

import { Chess } from "../vendor/chess.js";
import { analyze } from "./engine.js";
import { searchStockfish } from "./stockfish.js";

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

/** UCI move text ("e2e4", "e7e8q") to the { san, from, to, promotion } the rest of the app uses. */
function toBest(fen, uci) {
  if (!uci) return null;
  const game = new Chess(fen);
  const move = game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  return move ? { san: move.san, from: move.from, to: move.to, promotion: move.promotion } : null;
}

/**
 * Resolves with { score, best, mate, over } (score in centipawns, White's point of view).
 * Stockfish does the work when it is available (options.sfTime ms, depth options.sfDepth); the built-in engine
 * is the fallback, and it also answers finished positions.
 */
export async function analyzeFen(fen, options = {}) {
  if (!new Chess(fen).isGameOver()) {
    try {
      const found = await searchStockfish(fen, { movetime: options.sfTime ?? 250, depth: options.sfDepth ?? 14 });
      const best = toBest(fen, found.uci);
      if (best) return { score: found.score, best, mate: found.mate || null, over: false, engine: "stockfish", pv: found.pv || [] };
    } catch {
      /* fall through to the built-in engine */
    }
  }
  return analyzeOwn(fen, options);
}

function analyzeOwn(fen, options = {}) {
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
