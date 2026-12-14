// Measures each bot level on real puzzles: does it find the best first move?
import fs from "node:fs";
import { Chess } from "../vendor/chess.js";
import { chooseMove, LEVELS } from "../js/engine.js";

const puzzles = JSON.parse(fs.readFileSync(new URL("../data/puzzles.json", import.meta.url), "utf8"));

function seeded(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

const random = seeded(20261214);
const sample = [...puzzles]
  .sort(() => random() - 0.5)
  .slice(0, 60);

const uci = (move) => move.slice(0, 2) + move.slice(2, 4) + (move[4] || "");

for (const level of LEVELS) {
  let correct = 0;
  let time = 0;
  let slowest = 0;
  for (const puzzle of sample) {
    const game = new Chess(puzzle.fen);
    const moves = puzzle.moves.split(" ");
    game.move({ from: moves[0].slice(0, 2), to: moves[0].slice(2, 4), promotion: moves[0][4] });
    const expected = uci(moves[1]);
    const start = Date.now();
    const move = chooseMove(game.fen(), { level });
    const elapsed = Date.now() - start;
    time += elapsed;
    slowest = Math.max(slowest, elapsed);
    if (move && move.from + move.to + (move.promotion || "") === expected) correct += 1;
  }
  const percent = Math.round((correct / sample.length) * 100);
  console.log(
    `${level.name.padEnd(7)} depth ${level.depth} noise ${String(level.noise).padEnd(3)} ` +
    `blunder ${level.blunder}: ${String(percent).padStart(3)}% of best moves, ` +
    `avg ${Math.round(time / sample.length)}ms, slowest ${slowest}ms`
  );
}
