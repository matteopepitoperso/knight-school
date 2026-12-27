// Stockfish 19 (the "lite" network, one thread) running in a Web Worker, spoken to over UCI.
// It ships inside the app (assets/engine/), so it works with no connection. Licence: GPL-3.0, see
// assets/engine/COPYING.txt and the LICENSE file. If it cannot start, callers fall back to js/engine.js.

const ENGINE_URL = new URL("../assets/engine/stockfish-19-lite-single.js", import.meta.url);

let worker = null;
let ready = null;
let failed = false;
let listener = null;
let queue = Promise.resolve();

function start() {
  if (ready) return ready;
  ready = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Stockfish did not start")), 10000);
    try {
      worker = new Worker(ENGINE_URL);
    } catch (error) {
      clearTimeout(timer);
      reject(error);
      return;
    }
    worker.onerror = (event) => {
      clearTimeout(timer);
      reject(new Error(event.message || "Stockfish worker error"));
    };
    worker.onmessage = (event) => {
      const line = typeof event.data === "string" ? event.data : String(event.data?.data ?? event.data ?? "");
      if (line === "uciok") {
        worker.postMessage("setoption name Hash value 16");
        worker.postMessage("isready");
      } else if (line === "readyok" && !listener) {
        clearTimeout(timer);
        resolve();
      } else if (listener) {
        listener(line);
      }
    };
    worker.postMessage("uci");
  }).catch((error) => {
    failed = true;
    worker = null;
    throw error;
  });
  return ready;
}

/** True once Stockfish has failed to start, so callers stop trying. */
export const stockfishFailed = () => failed;

/**
 * Search one position. Resolves with { score, mate, uci } where `score` is in centipawns from White's point of view,
 * `mate` is a signed number of moves (positive: White mates) or null, and `uci` is the best move, like "e2e4".
 * Rejects if the engine is unavailable, so the caller can fall back.
 *
 * options: depth (default 14), movetime in ms (default 250), elo (limits strength, 1320 to 3190), skill (0 to 20).
 */
export function searchStockfish(fen, options = {}) {
  if (failed) return Promise.reject(new Error("Stockfish unavailable"));
  const run = async () => {
    await start();
    return new Promise((resolve, reject) => {
      const whiteToMove = fen.split(" ")[1] !== "b";
      let last = null;
      const timer = setTimeout(() => {
        listener = null;
        worker.postMessage("stop");
        reject(new Error("Stockfish timed out"));
      }, (options.movetime ?? 250) + 6000);
      listener = (line) => {
        if (line.startsWith("info ") && line.includes(" score ")) {
          const cp = /score cp (-?\d+)/.exec(line);
          const mate = /score mate (-?\d+)/.exec(line);
          const pv = / pv (.+)$/.exec(line);
          if (cp || mate) {
            last = {
              score: cp ? Number(cp[1]) * (whiteToMove ? 1 : -1) : null,
              mate: mate ? Number(mate[1]) * (whiteToMove ? 1 : -1) : null,
              uci: pv ? pv[1].split(" ")[0] : null,
              pv: pv ? pv[1].trim().split(/\s+/) : [],
            };
          }
        } else if (line.startsWith("bestmove")) {
          clearTimeout(timer);
          listener = null;
          const best = line.split(" ")[1];
          if (!last) {
            resolve({ score: 0, mate: null, uci: best && best !== "(none)" ? best : null, pv: [] });
            return;
          }
          if (last.mate) last.score = last.mate > 0 ? 100000 - Math.abs(last.mate) : -100000 + Math.abs(last.mate);
          resolve({ ...last, uci: best && best !== "(none)" ? best : last.uci });
        }
      };
      worker.postMessage("ucinewgame");
      if (options.elo) {
        worker.postMessage("setoption name UCI_LimitStrength value true");
        worker.postMessage(`setoption name UCI_Elo value ${Math.max(1320, Math.min(3190, Math.round(options.elo)))}`);
      } else {
        worker.postMessage("setoption name UCI_LimitStrength value false");
        worker.postMessage(`setoption name Skill Level value ${options.skill ?? 20}`);
      }
      worker.postMessage(`position fen ${fen}`);
      worker.postMessage(`go depth ${options.depth ?? 14} movetime ${options.movetime ?? 250}`);
    });
  };
  const result = queue.then(run, run);
  queue = result.catch(() => {});
  return result;
}
