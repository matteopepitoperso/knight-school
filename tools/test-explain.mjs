// Checks that the review explains a mistake in plain words, on positions where the answer is known.
import assert from "node:assert/strict";
import { Chess } from "../vendor/chess.js";
import { analyze } from "../js/engine.js";
import { explainMove, describeGood, threatsAgainst } from "../js/review-explain.js";

function run(fen, san, color) {
  const game = new Chess(fen);
  const move = game.move(san);
  const before = analyze(fen, { depth: 4, budget: 600 });
  const after = analyze(game.fen(), { depth: 4, budget: 600 });
  return explainMove({ fen, move, before, after, color, opponent: "Rook", ply: 6 });
}

// 1. Scholar's mate: Black plays Nf6?? and White has Qxf7#.
let r = run("r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", "Nf6", "b");
assert.match(r.why.join(" "), /checkmate/i, `mate allowed: ${r.why}`);
assert.match(r.idea, /king/i);

// 2. A queen walked into a capture: Black plays Qh4?? and Nxh4 wins it for nothing.
r = run("rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2", "Qh4", "b");
assert.match(r.why.join(" "), /queen/i, `hanging queen: ${r.why}`);
assert.match(r.why.join(" "), /nothing protects|wins your queen|only get/i);

// 3. A free queen was on offer and the player played a quiet move instead.
r = run("rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", "d3", "w");
assert.match(r.better, /Nxh4/, `best move: ${r.better}`);
assert.match(r.better, /queen/i);
assert.match(r.idea, /capture/i);

// 4. A threat was ignored: the knight on e5 is attacked by a pawn.
const knightFen = "rnbqkbnr/ppp2ppp/3p4/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 3";
assert.ok(threatsAgainst(knightFen, "w").some((t) => t.square === "e5" && t.piece === "n"), "knight on e5 is attacked");
r = run(knightFen, "d3", "w");
assert.match(r.why.join(" "), /threatening|knight/i, `ignored threat: ${r.why}`);

// 5. A good move gets a reason too.
const good = describeGood({ fen: "rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", move: { san: "Nxh4" }, analysis: null, color: "w", ply: 4 });
assert.match(good, /queen/i, good);

// 6. A fork: Nxe6+ checks the king and attacks the queen at the same time.
const fork = describeGood({ fen: "r1b3r1/1pq1npkp/4p3/PBnp2N1/4P1Q1/2N5/PP1B1PPP/2R2RK1 w - - 0 1", move: { san: "Nxe6+" }, analysis: null, color: "w", ply: 30 });
assert.match(fork, /check and attacks the queen/i, fork);

console.log("PASS explain");
