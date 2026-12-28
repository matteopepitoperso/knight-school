// Checks that the review explains a mistake in plain words, on positions where the answer is known.
import assert from "node:assert/strict";
import { Chess } from "../vendor/chess.js";
import { analyze } from "../js/engine.js";
import { explainMove, describeGood, describeTheirs, hintFor, threatsAgainst } from "../js/review-explain.js";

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

// 7. A mistake that is a missed tactic says so: Be3 walked past Nxe6+ (check, queen attacked).
{
  const fen7 = "r1b3r1/1pq1npkp/4p3/PBnp2N1/4P1Q1/2N5/PP1B1PPP/2R2RK1 w - - 0 1";
  const g = new Chess(fen7);
  const played = g.move("Be3");
  const out = explainMove({
    fen: fen7, move: played, color: "w", ply: 40,
    before: { score: 1734, mate: null, best: { san: "Nxe6+", from: "g5", to: "e6" }, pv: ["g5e6", "g7h8", "g4g8", "h8g8", "e6c7"] },
    after: { score: 80, mate: null, best: { san: "Nxe6", from: "f6", to: "e6" }, pv: [] },
  });
  assert.match(out.why[0], /passed up a winning tactic/i, out.why[0]);
  assert.match(out.better, /Nxe6\+: it gives check and attacks the queen/i, out.better);
  assert.doesNotMatch(out.why.join(" "), /gives check and attacks/i, "the tactic is not said twice");
}

// 8. Hints name the idea without giving the move; the opponent's moves say what they do to you.
assert.match(hintFor({ fen: "r1b3r1/1pq1npkp/4p3/PBnp2N1/4P1Q1/2N5/PP1B1PPP/2R2RK1 w - - 0 1", best: { san: "Nxe6+", from: "g5", to: "e6" } }), /fork/i);
assert.match(hintFor({ fen: "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1", best: { san: "Ra8#", from: "a1", to: "a8" } }), /checkmate/i);
assert.match(describeTheirs({ fen: "r1b3r1/1pq1npkp/4p3/PBnp2N1/4P1Q1/2N5/PP1B1PPP/2R2RK1 w - - 0 1", move: { san: "Nxe6+" }, color: "b" }), /gives check and attacks your queen/i);

// 9. A pin and a skewer are named: Bb5 pins the c6 knight to the king, Ra8+ skewers king and rook.
assert.match(describeGood({ fen: "4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1", move: { san: "Bb5" }, analysis: null, color: "w", ply: 40 }), /pins the knight on c6 to the king/i);
assert.match(describeGood({ fen: "4k2r/8/8/8/8/8/8/R3K3 w - - 0 1", move: { san: "Ra8+" }, analysis: null, color: "w", ply: 40 }), /skewers the king on e8/i);

// 10. A "skewer" that wins a defended pawn for a bishop is not a skewer (Matteo's Be6 position); a loose rook behind is.
assert.doesNotMatch(describeGood({ fen: "4k3/5b2/8/3N4/8/8/P7/R3K3 b - - 0 1", move: { san: "Be6" }, analysis: null, color: "b", ply: 14 }), /skewer/i);
assert.match(describeGood({ fen: "4k3/5b2/8/3Q4/8/8/R7/4K3 b - - 0 1", move: { san: "Be6" }, analysis: null, color: "b", ply: 14 }), /skewer/i);

// 11. A move that gives up a pawn on purpose says so and shows the line (Matteo's d5+ position, simplified).
{
  const fen11 = "8/8/2k5/8/3P4/8/8/R3K3 w - - 0 1";
  const g = new Chess(fen11);
  const mv = g.move("d5+");
  const text = describeGood({ fen: fen11, move: { san: "d5+", from: "d4", to: "d5" }, analysis: { score: 900, mate: null, pv: ["d4d5", "c6d5", "a1d1", "d5e6"] }, color: "w", ply: 40 });
  assert.match(text, /gives up the pawn on d5 on purpose/i, text);
}

// 12. A claim the engine's line contradicts is not made: a "fork" whose line ends a piece down.
{
  const fen12 = "r1b3r1/1pq1npkp/4p3/PBnp2N1/4P1Q1/2N5/PP1B1PPP/2R2RK1 w - - 0 1";
  const text = describeGood({ fen: fen12, move: { san: "Nxe6+" }, analysis: { score: 100, mate: null, pv: ["g5e6", "g7h8", "c7e6", "g4e6"] }, color: "w", ply: 40 });
  assert.doesNotMatch(text, /attacks the queen at the same time/i, text);
}

// 13. A pawn that is protected is not "unprotected" (Matteo: e4 is covered by the knight on c3; dxe4 Nxe4 is an even trade).
{
  const fen13 = "r1bqkb1r/ppp1n2p/2n1pp2/3p2p1/3P4/2N2NB1/PPP1PPPP/R2QKB1R w KQkq - 0 7";
  const g = new Chess(fen13);
  const mv = g.move("e4");
  const out13 = explainMove({
    fen: fen13, move: mv, color: "w", ply: 12,
    before: { score: 110, mate: null, best: { san: "Nb5", from: "c3", to: "b5" }, pv: ["c3b5", "e6e5"] },
    after: { score: 10, mate: null, best: { san: "dxe4", from: "d5", to: "e4" }, pv: ["d5e4", "c3e4"] },
  });
  assert.doesNotMatch(out13.why.join(" "), /nothing protects it/i, out13.why.join(" "));
}

// 14. A rook that takes a recapturable pawn is not "a favourable trade" and not "a quiet move" (Matteo's Rxh2).
{
  const fen14 = "r6r/ppp1kp2/4bn2/2q1p3/Q7/3B4/PPPP1PPP/R1BR2K1 b - - 0 18";
  const text14 = describeGood({ fen: fen14, move: { san: "Rxh2" }, analysis: { score: -547, mate: null, pv: ["h8h2", "a4b5", "c5b5", "d3b5"] }, color: "b", ply: 35 });
  assert.doesNotMatch(text14, /favour|quiet move/i, text14);
  assert.match(text14, /takes a pawn/i, text14);
}

console.log("PASS explain");
