// Plays bot against bot at different levels and reports results and speed.
import { Chess } from "../vendor/chess.js";
import { chooseMove, LEVELS, evaluate } from "../js/engine.js";

function playGame(whiteLevel, blackLevel, maxPlies = 120) {
  const game = new Chess();
  const times = { w: [], b: [] };
  let plies = 0;
  while (plies < maxPlies && !game.isGameOver()) {
    const level = game.turn() === "w" ? whiteLevel : blackLevel;
    const start = Date.now();
    const move = chooseMove(game.fen(), { level, blunder: 0, noise: 0 });
    times[game.turn()].push(Date.now() - start);
    if (!move) break;
    game.move(move);
    plies++;
  }
  let result = "draw";
  if (game.isCheckmate()) result = game.turn() === "w" ? "black" : "white";
  return { result, plies, times };
}

function avg(list) {
  if (!list.length) return 0;
  return Math.round(list.reduce((a, b) => a + b, 0) / list.length);
}

const pairs = [
  [LEVELS[0], LEVELS[2]],
  [LEVELS[2], LEVELS[4]],
];

for (const [a, b] of pairs) {
  let aScore = 0;
  const games = 4;
  for (let i = 0; i < games; i++) {
    const whiteFirst = i % 2 === 0;
    const out = playGame(whiteFirst ? a : b, whiteFirst ? b : a);
    const winner = out.result === "draw" ? null : out.result === "white" ? (whiteFirst ? a : b) : (whiteFirst ? b : a);
    if (winner === a) aScore += 1;
    else if (!winner) aScore += 0.5;
    console.log(
      `${a.name} vs ${b.name}: ${out.result} in ${out.plies} plies, ` +
      `${avg(out.times.w)}ms / ${avg(out.times.b)}ms per move`
    );
  }
  console.log(`${a.name} scored ${aScore} of ${games} against ${b.name}\n`);
}

// Speed check for the strongest level from the opening.
const game = new Chess();
const start = Date.now();
const move = chooseMove(game.fen(), { level: LEVELS[4] });
console.log(`Level 5 first move: ${move.san} in ${Date.now() - start}ms, eval ${evaluate(new Chess(game.fen()))}`);
