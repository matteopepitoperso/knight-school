// Runs the engine off the main thread so the board stays smooth.

import { chooseMove } from "./engine.js";

self.onmessage = (event) => {
  const { id, fen, options } = event.data;
  let move = null;
  try {
    move = chooseMove(fen, options || {});
  } catch {
    move = null;
  }
  self.postMessage({ id, move });
};
