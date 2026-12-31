// Helpers for the theory chapter (c8): pages to read and short checks. Positions come from move lists, so they are always legal.
import { Chess } from "../../../vendor/chess.js";

// The position after a list of SAN moves from the start (or from a FEN).
export function after(moves, from) {
  const game = from ? new Chess(from) : new Chess();
  for (const san of String(moves).split(/\s+/).filter(Boolean)) {
    if (!game.move(san)) throw new Error(`illegal move ${san} in "${moves}"`);
  }
  return game.fen();
}

export const read = (title, text, extra = {}) => ({ type: "read", title, text, ...extra });
// The right answer is written first for simplicity; the order is shuffled the same way every time (seeded by the question),
// so it is not always the first button.
export function quiz(prompt, options, answer, done, hint) {
  let seed = 0;
  for (const ch of prompt) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { type: "quiz", prompt, options: order.map((i) => options[i]), answer: order.indexOf(answer), done, hint };
}
