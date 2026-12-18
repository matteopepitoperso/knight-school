'use strict';
// A small, fallible chess player for KnightBot: material search, a few plies deep, now and then a lesser move.
// It exists so App Review (and a first-time player with no friends yet) always has an opponent to try online play with.
const { Chess } = require('chess.js');

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

/** Material from the point of view of the side to move. */
function material(chess) {
  let score = 0;
  const turn = chess.turn();
  for (const ch of chess.fen().split(' ')[0]) {
    const v = VALUE[ch.toLowerCase()];
    if (v === undefined) continue;
    score += (ch === ch.toLowerCase()) === (turn === 'b') ? v : -v;
  }
  return score;
}

function search(chess, depth, alpha, beta) {
  if (chess.isCheckmate()) return -1000 - depth;
  if (chess.isDraw() || chess.isStalemate()) return 0;
  if (depth === 0) return material(chess);
  let best = -Infinity;
  for (const move of chess.moves({ verbose: true })) {
    chess.move(move);
    const score = -search(chess, depth - 1, -beta, -alpha);
    chess.undo();
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

/**
 * Picks a legal move for the side to move. `random` is injectable for tests.
 * Returns { from, to, promotion? } or null when there is no legal move.
 */
function chooseMove(chess, random = Math.random) {
  const moves = chess.moves({ verbose: true });
  if (!moves.length) return null;
  const depth = moves.length <= 24 ? 3 : 2;
  const scored = moves.map((move) => {
    chess.move(move);
    const score = -search(chess, depth - 1, -Infinity, Infinity);
    chess.undo();
    return { move, score: score + random() * 0.3 }; // a little noise so games differ
  });
  scored.sort((a, b) => b.score - a.score);
  // A mate is always played; otherwise one move in six is the second or third best, so the bot can be beaten.
  const mate = scored[0].score > 900;
  const pick = !mate && random() < 0.17 ? scored[Math.min(scored.length - 1, 1 + Math.floor(random() * 2))] : scored[0];
  const m = pick.move;
  return { from: m.from, to: m.to, promotion: m.promotion };
}

module.exports = { chooseMove, material };
