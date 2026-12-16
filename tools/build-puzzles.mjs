// Builds data/puzzles/ from the Lichess puzzle database (CC0).
// Usage: node tools/build-puzzles.mjs <path-to-lichess_db_puzzle.csv.zst>
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { spawn } from "node:child_process";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { Chess } from "../vendor/chess.js";

const OUR_THEMES = [
  "mateIn1", "mateIn2", "mateIn3", "fork", "pin", "skewer", "discoveredAttack",
  "discoveredCheck", "doubleCheck", "deflection", "attraction", "sacrifice",
  "hangingPiece", "trappedPiece", "backRankMate", "smotheredMate", "quietMove",
  "zugzwang", "endgame", "opening", "middlegame", "advancedPawn", "promotion",
  "intermezzo", "xRayAttack", "clearance", "interference", "capturingDefender",
  "exposedKing", "kingsideAttack", "queensideAttack", "defensiveMove", "crushing",
  "advantage", "equality", "short", "long",
];
const THEME_ORDER = new Map(OUR_THEMES.map((t, i) => [t, i]));
const MIN_POP = 85, MIN_PLAYS = 300, MAX_RD = 90;
const MIN_RATING = 500, MAX_RATING = 2800;
const MAX_PLIES = 10, MIN_PLIES = 2;
const PER_BAND_TARGET = 1100; // per 100 rating points
const PER_THEME_PER_BAND = 40;

const src = process.argv[2];
if (!src) { console.error("usage: node tools/build-puzzles.mjs <lichess_db_puzzle.csv.zst>"); process.exit(1); }
const outDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "puzzles");

function parseLine(line) {
  const c = line.split(",");
  if (c.length < 8 || c[0] === "PuzzleId") return null;
  const rating = +c[3], rd = +c[4], pop = +c[5], plays = +c[6];
  if (!(pop >= MIN_POP && plays >= MIN_PLAYS && rd <= MAX_RD)) return null;
  if (!(rating >= MIN_RATING && rating <= MAX_RATING)) return null;
  const plies = c[2].split(" ").length;
  if (plies > MAX_PLIES || plies < MIN_PLIES) return null;
  const themes = c[7].split(" ").filter((t) => THEME_ORDER.has(t))
    .sort((a, b) => THEME_ORDER.get(a) - THEME_ORDER.get(b));
  if (!themes.length) return null;
  return { id: c[0], fen: c[1], moves: c[2], rating, themes, pop, plays };
}

function valid(p) {
  try {
    const g = new Chess(p.fen);
    const other = g.turn() === "w" ? "b" : "w";
    for (const row of g.board()) for (const sq of row) {
      if (sq && sq.type === "k" && sq.color === other && g.isAttacked(sq.square, g.turn())) return false;
    }
    for (const m of p.moves.split(" ")) {
      g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
    }
    return true;
  } catch { return false; }
}

// Prefer the zstd CLI (handles the skippable frame at the start of the Lichess file);
// fall back to Node 22+ zlib.createZstdDecompress().
function open() {
  if (!src.endsWith(".zst")) return fs.createReadStream(src);
  try {
    const p = spawn("zstd", ["-dc", src], { stdio: ["ignore", "pipe", "inherit"] });
    p.on("error", () => {});
    if (p.pid) return p.stdout;
  } catch {}
  return fs.createReadStream(src).pipe(zlib.createZstdDecompress());
}
const input = open();
const rl = readline.createInterface({ input, crlfDelay: Infinity });
const bands = new Map(); // 100-band start -> candidates
let read = 0, candidates = 0;
for await (const line of rl) {
  read++;
  const p = parseLine(line);
  if (!p) continue;
  candidates++;
  const b = MIN_RATING + Math.floor((p.rating - MIN_RATING) / 100) * 100;
  if (!bands.has(b)) bands.set(b, []);
  bands.get(b).push(p);
}
console.error(`read ${read} lines, ${candidates} candidates`);

const better = (a, b) => b.pop - a.pop || b.plays - a.plays || (a.id < b.id ? -1 : 1);
let invalid = 0;
const shards = new Map(); // 200-band start -> puzzles

for (const b of [...bands.keys()].sort((x, y) => x - y)) {
  const cand = bands.get(b).sort(better);
  const chosen = new Set();
  const out = [];
  const take = (p) => {
    if (chosen.has(p)) return false;
    chosen.add(p);
    if (!valid(p)) { invalid++; return false; }
    out.push(p);
    return true;
  };
  // Phase 1: up to 40 per theme, rarest themes first.
  const byTheme = new Map();
  for (const p of cand) for (const t of p.themes) {
    if (!byTheme.has(t)) byTheme.set(t, []);
    byTheme.get(t).push(p);
  }
  const themeOrder = [...byTheme.keys()].sort((x, y) => byTheme.get(x).length - byTheme.get(y).length || THEME_ORDER.get(x) - THEME_ORDER.get(y));
  const cover = new Map();
  for (const t of themeOrder) {
    for (const p of byTheme.get(t)) {
      if (out.length >= PER_BAND_TARGET) break;
      if ((cover.get(t) || 0) >= PER_THEME_PER_BAND) break;
      if (chosen.has(p)) continue;
      if (take(p)) for (const x of p.themes) cover.set(x, (cover.get(x) || 0) + 1);
    }
  }
  // Phase 2: fill by popularity.
  for (const p of cand) {
    if (out.length >= PER_BAND_TARGET) break;
    take(p);
  }
  const s = MIN_RATING + Math.floor((b - MIN_RATING) / 200) * 200;
  if (!shards.has(s)) shards.set(s, []);
  shards.get(s).push(...out);
  console.error(`band ${b}: ${cand.length} candidates, ${out.length} kept`);
}

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (/^p-\d{4}\.json$/.test(f)) fs.unlinkSync(path.join(outDir, f));
const index = { version: 1, total: 0, themes: [], themeCounts: {}, bands: [] };
for (const s of [...shards.keys()].sort((x, y) => x - y)) {
  const arr = shards.get(s).sort((a, b) => a.rating - b.rating || (a.id < b.id ? -1 : 1))
    .map(({ id, fen, moves, rating, themes }) => ({ id, fen, moves, rating, themes }));
  const file = `p-${String(s).padStart(4, "0")}.json`;
  const json = JSON.stringify(arr);
  fs.writeFileSync(path.join(outDir, file), json);
  for (const p of arr) for (const t of p.themes) index.themeCounts[t] = (index.themeCounts[t] || 0) + 1;
  index.total += arr.length;
  index.bands.push({ min: s, max: s + 199, file, count: arr.length, bytes: Buffer.byteLength(json) });
}
index.themes = Object.keys(index.themeCounts).sort();
const sorted = {};
for (const t of index.themes) sorted[t] = index.themeCounts[t];
index.themeCounts = sorted;
fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(index));
console.error(`wrote ${index.total} puzzles, dropped ${invalid} invalid`);
