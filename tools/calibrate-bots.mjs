// Measures how strong each bot really is, by playing it against Stockfish at a fixed Elo (or against another bot).
// Stockfish comes from the npm package `stockfish` (WASM, run here under Node). Set STOCKFISH_DIR to the folder
// that contains node_modules/stockfish.
//
//   node tools/calibrate-bots.mjs --level 3 --ref 1500 --games 20 > out/l3-r1500.jsonl     (bot vs Stockfish at Elo 1500)
//   node tools/calibrate-bots.mjs --level 3 --vs-level 2 --games 20 > out/l3-v2.jsonl      (bot vs another bot)
//   node tools/calibrate-summary.mjs out/*.jsonl                                           (turn results into ratings)
//
// One JSON line per game: { level, opponent, botColor, result: "win" | "loss" | "draw", plies }.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { Chess } from "../vendor/chess.js";
import { chooseMove, LEVELS } from "../js/engine.js";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, value, index, all) => (value.startsWith("--") ? [...pairs, [value.slice(2), all[index + 1]]] : pairs), []),
);
const levelId = Number(args.level);
const games = Number(args.games || 10);
const refElo = args.ref ? Number(args.ref) : null;
const vsLevel = args["vs-level"] ? Number(args["vs-level"]) : null;
const movetime = Number(args.movetime || 60);
const maxPlies = Number(args["max-plies"] || 200);
const nodes = args.nodes ? Number(args.nodes) : undefined;
if (!levelId || (!refElo && !vsLevel)) throw new Error("usage: --level N (--ref ELO | --vs-level N) [--games G] [--movetime MS]");

// --custom '{"depth":2,"qdepth":2,"noise":60,"blunder":0.06}' tests a candidate setting instead of a shipped level.
// --label NAME names it in the output.
const level = args.custom ? { id: levelId, ...JSON.parse(args.custom) } : LEVELS.find((entry) => entry.id === levelId);
const other = vsLevel ? LEVELS.find((entry) => entry.id === vsLevel) : null;

/* ---------- Stockfish over UCI ---------- */

function startStockfish() {
  const require = createRequire(`${process.env.STOCKFISH_DIR || process.cwd()}/`);
  const file = require("stockfish").findEngine("lite-single");
  const child = spawn(process.execPath, [file], { stdio: ["pipe", "pipe", "ignore"] });
  let buffer = "";
  const waiting = [];
  child.stdout.on("data", (chunk) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      for (const waiter of [...waiting]) {
        if (waiter.test(line)) {
          waiting.splice(waiting.indexOf(waiter), 1);
          waiter.resolve(line);
        }
      }
    }
  });
  const send = (command) => child.stdin.write(`${command}\n`);
  const until = (regex) =>
    new Promise((resolve) => {
      waiting.push({ test: (line) => regex.test(line), resolve });
    });
  return { send, until, stop: () => child.kill() };
}

async function stockfishMove(engine, fen, time) {
  engine.send(`position fen ${fen}`);
  const done = engine.until(/^bestmove /);
  engine.send(`go movetime ${time}`);
  const line = await done;
  const uci = line.split(" ")[1];
  if (!uci || uci === "(none)") return null;
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] };
}

/* ---------- games ---------- */

async function playGame(engine, botColor) {
  const game = new Chess();
  let plies = 0;
  while (!game.isGameOver() && plies < maxPlies) {
    const botToMove = game.turn() === botColor;
    let move;
    if (botToMove) move = chooseMove(game.fen(), { level, nodes });
    else if (other) move = chooseMove(game.fen(), { level: other, nodes });
    else move = await stockfishMove(engine, game.fen(), movetime);
    if (!move) break;
    game.move(move);
    plies += 1;
  }
  let result = "draw";
  if (game.isCheckmate()) result = game.turn() === botColor ? "loss" : "win";
  return { result, plies };
}

const engine = other ? null : startStockfish();
if (engine) {
  engine.send("uci");
  await engine.until(/^uciok/);
  engine.send("setoption name UCI_LimitStrength value true");
  engine.send(`setoption name UCI_Elo value ${refElo}`);
  engine.send("isready");
  await engine.until(/^readyok/);
}

for (let i = 0; i < games; i += 1) {
  if (engine) {
    engine.send("ucinewgame");
    engine.send("isready");
    await engine.until(/^readyok/);
  }
  const botColor = i % 2 === 0 ? "w" : "b";
  const { result, plies } = await playGame(engine, botColor);
  console.log(JSON.stringify({ level: args.label || levelId, opponent: other ? `bot${vsLevel}` : `sf${refElo}`, botColor, result, plies }));
}
if (engine) engine.stop();
