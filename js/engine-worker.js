// Runs the engine off the main thread so the board stays smooth.

import { analyze, chooseMove } from "./engine.js";

self.onmessage = (event) => {
  const { id, fen, options, type } = event.data;
  if (type === "analyze") {
    let analysis = null;
    try {
      analysis = analyze(fen, options || {});
    } catch {
      analysis = null;
    }
    self.postMessage({ id, analysis });
    return;
  }
  let move = null;
  try {
    move = chooseMove(fen, options || {});
  } catch {
    move = null;
  }
  self.postMessage({ id, move });
};
