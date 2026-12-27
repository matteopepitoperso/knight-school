// Measures how well the review's explanations say what matters, on real puzzles whose idea is labelled (fork, pin, ...).
// Usage: node tools/eval-explainer.mjs [perTheme=40] [--show=fork]
import { readFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Chess } from "../vendor/chess.js";
import { whyGood } from "../js/review-explain.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const per = Number(process.argv.find((a) => /^\d+$/.test(a)) || 40);
const show = (process.argv.find((a) => a.startsWith("--show=")) || "").slice(7);
const index = JSON.parse(readFileSync(join(ROOT, "data/puzzles/index.json"), "utf8"));
const puzzles = [];
for (const band of index.bands) if (band.min < 1900) puzzles.push(...JSON.parse(readFileSync(join(ROOT, "data/puzzles", band.file), "utf8")));
const THEMES = ["fork", "pin", "skewer", "discoveredAttack", "backRankMate", "mateIn1", "mateIn2", "hangingPiece", "trappedPiece", "sacrifice", "deflection", "attraction", "quietMove", "promotion", "doubleCheck", "smotheredMate", "xRayAttack", "capturingDefender", "advancedPawn", "intermezzo"];
const KINDS = [
  ["mate", /mate\b|checkmate/i], ["fork", /fork|at once|and attacks|at the same time/i], ["pin", /\bpins?\b/i], ["skewer", /skewer/i], ["discovered", /uncover|discover/i],
  ["sacrifice", /sacrifice/i], ["promotion", /promot/i], ["threat", /threatens to win/i], ["wins-material", /\bwins\b|win (a|the|your)|for free|trade comes out|cheaper piece|by force/i],
  ["escape", /out of danger|deals with the threat|saves/i], ["check", /gives check/i], ["castle", /tucks your king/i], ["develop", /into the game|centre/i],
  ["line-only", /engine's line/i], ["generic", /keeps your pieces safe/i],
];
const kindOf = (text) => (KINDS.find(([, re]) => re.test(text)) || ["other"])[0];

let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const summary = [];
for (const theme of THEMES) {
  const pool = puzzles.filter((p) => p.themes.includes(theme));
  const picked = [];
  while (picked.length < Math.min(per, pool.length)) picked.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  const counts = {};
  const samples = [];
  for (const p of picked) {
    const g = new Chess(p.fen);
    const moves = p.moves.split(" ");
    g.move({ from: moves[0].slice(0, 2), to: moves[0].slice(2, 4), promotion: moves[0][4] });
    const fen = g.fen();
    const mv = g.move({ from: moves[1].slice(0, 2), to: moves[1].slice(2, 4), promotion: moves[1][4] });
    const mate = (p.themes.find((t) => /^mateIn\d$/.test(t)) || "").slice(6);
    const text = whyGood({ fen, move: { san: mv.san, from: mv.from, to: mv.to }, analysis: { mate: mate ? Number(mate) : null, score: 0, pv: moves.slice(1) }, sign: mv.color === "w" ? 1 : -1, ply: 30 });
    const kind = kindOf(text);
    counts[kind] = (counts[kind] || 0) + 1;
    if (samples.length < 4) samples.push(`${mv.san}: ${text}`);
  }
  summary.push({ theme, n: picked.length, generic: (counts.generic || 0) + (counts["line-only"] || 0), other: counts.other || 0, ...counts });
  if (show === theme) console.log(samples.join("\n"));
}
let n = 0, weak = 0;
for (const s of summary) { n += s.n; weak += s.generic + s.other; console.log(s.theme.padEnd(18), String(s.n).padStart(3), "weak:", String(s.generic + s.other).padStart(3), JSON.stringify(Object.fromEntries(Object.entries(s).filter(([k]) => !["theme", "n", "generic", "other"].includes(k) ? false : true)))); }
console.log(`TOTAL ${n} puzzles, ${weak} explained generically or not at all (${Math.round((weak / n) * 100)}%)`);
