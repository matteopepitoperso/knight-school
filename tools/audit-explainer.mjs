// Audits what the explainer SAYS against independent chess facts (chess.js and Stockfish), on real puzzle positions.
// Every sentence that makes a checkable claim is checked: free piece, protected or not, fork, pin, skewer, check, mate in N,
// "keeps the better position", "wins X by force". Prints the claims made, how many were wrong, and examples.
// Usage: node tools/audit-explainer.mjs [samples=150]
import { readFileSync, mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { Chess } from "../vendor/chess.js";
import { explainMove, whyGood } from "../js/review-explain.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const N = Number(process.argv.find((a) => /^\d+$/.test(a)) || 150);
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9 };

// ---- engine
const dir = join(tmpdir(), "ks-audit-sf");
mkdirSync(dir, { recursive: true });
for (const n of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) if (!existsSync(join(dir, n))) copyFileSync(join(ROOT, "assets/engine", n), join(dir, n));
writeFileSync(join(dir, "package.json"), '{"type":"commonjs"}');
const sf = spawn(process.execPath, [join(dir, "stockfish-19-lite-single.js")], { stdio: ["pipe", "pipe", "ignore"] });
let buf = "";
let listener = null;
sf.stdout.on("data", (c) => { buf += c; const lines = buf.split("\n"); buf = lines.pop(); for (const l of lines) listener && listener(l); });
const send = (c) => sf.stdin.write(c + "\n");
const wait = (test) => new Promise((res) => { const got = []; listener = (l) => { got.push(l); if (test(l)) { listener = null; res(got); } }; });
send("uci"); await wait((l) => l === "uciok"); send("isready"); await wait((l) => l === "readyok");
async function search(fen, movetime = 140) {
  send("ucinewgame"); send(`position fen ${fen}`); send("isready"); await wait((l) => l === "readyok");
  send(`go depth 12 movetime ${movetime}`);
  const lines = await wait((l) => l.startsWith("bestmove"));
  const white = fen.split(" ")[1] !== "b";
  let info = null;
  for (let i = lines.length - 1; i >= 0; i--) { const m = / score (cp|mate) (-?\d+).* pv (.+)$/.exec(lines[i]); if (m) { info = m; break; } }
  const best = lines[lines.length - 1].split(" ")[1];
  const g = new Chess(fen);
  let bm = null; try { bm = g.move({ from: best.slice(0, 2), to: best.slice(2, 4), promotion: best[4] }); } catch { return null; }
  const sgn = white ? 1 : -1;
  return { score: info ? (info[1] === "cp" ? Number(info[2]) * sgn : (Number(info[2]) > 0 ? 100000 : -100000) * sgn) : 0, mate: info && info[1] === "mate" ? Number(info[2]) * sgn : null, best: { san: bm.san, from: bm.from, to: bm.to, promotion: bm.promotion }, pv: info ? info[3].trim().split(/\s+/) : [best] };
}
const mv = (g, u) => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });

// ---- claims
const stats = {};
const bad = {};
function claim(kind, ok, detail) { stats[kind] = stats[kind] || { n: 0, wrong: 0 }; stats[kind].n += 1; if (!ok) { stats[kind].wrong += 1; (bad[kind] = bad[kind] || []).push(detail); } }

function checkGood(fen, move, text, analysis, sign) {
  const g = new Chess(fen); const d = g.move(move.san); const mine = d.color; const enemy = mine === "w" ? "b" : "w";
  const recapture = g.moves({ verbose: true }).some((m) => m.to === d.to && m.captured);
  if (/for free, because nothing protects it/.test(text)) claim("free piece", !recapture, `${fen} ${move.san}: ${text}`);
  // A fork: the moved piece really attacks every piece it names, and cannot just be taken.
  const named = [...text.matchAll(/the (\w+) on (\w\d)/g)].map((m) => m[2]);
  if (/gives check and attacks|attacks the .* at once/.test(text)) {
    const flip = new Chess(g.fen().replace(/ [wb] /, ` ${mine} `).replace(/ [a-h][36] /, " - "));
    const hits = flip.moves({ verbose: true }).filter((m) => m.from === d.to && m.captured).map((m) => m.to);
    claim("fork", !recapture && named.length >= 1 && named.every((sq) => hits.includes(sq)), `${fen} ${move.san}: ${text}`);
  }
  const tw = /threatens to win the (\w+) on (\w\d)/.exec(text);
  if (tw) {
    const flip = new Chess(g.fen().replace(/ [wb] /, ` ${mine} `).replace(/ [a-h][36] /, " - "));
    const wins = flip.moves({ verbose: true }).some((m) => m.to === tw[2] && m.captured && (VAL[m.captured] > VAL[m.piece] || !(() => { const y = new Chess(flip.fen()); y.move(m.san); return y.moves({ verbose: true }).some((r) => r.to === m.to && r.captured); })()));
    claim("threat", wins, `${fen} ${move.san}: ${text}`);
  }
  if (/with a cheaper piece/.test(text)) claim("cheaper piece", d.captured && VAL[d.captured] > VAL[d.piece], `${fen} ${move.san}: ${text}`);
  if (/trade comes out in your favour/.test(text)) claim("favourable trade", d.captured && VAL[d.captured] >= VAL[d.piece], `${fen} ${move.san}: ${text}`);
  const bf = /wins (?:a|the|\d+|about) ([^(]*?) by force/.exec(text);
  if (bf) { const p = new Chess(fen); let net = 0; try { for (const [i, u] of analysis.pv.entries()) { const m = mv(p, u); if (m.captured) net += (i % 2 === 0 ? 1 : -1) * VAL[m.captured]; if (m.promotion) net += (i % 2 === 0 ? 1 : -1) * (VAL[m.promotion] - 1); } } catch {} claim("wins by force", net >= 1, `${fen} ${move.san}: ${text} (net ${net})`); }
  if (/it is checkmate|back-rank mate|smothered mate/.test(text)) claim("mate (now)", g.isCheckmate(), `${fen} ${move.san}: ${text}`);
  if (/gives check/.test(text) && !/starts a forcing line|and attacks/.test(text) === false) claim("check", g.inCheck(), `${fen} ${move.san}: ${text}`);
  const mm = /forced checkmate in (\d)/.exec(text);
  if (mm) { const p = new Chess(fen); let ok = false; try { for (const u of analysis.pv) mv(p, u); ok = p.isCheckmate() && analysis.pv.length <= 2 * Number(mm[1]) + 1; } catch { ok = false; } claim("mate in N", ok, `${fen} ${move.san}: ${text}`); }
  if (/you keep a winning attack/.test(text)) claim("winning attack", analysis.score * sign >= 300, `${fen} ${move.san}: ${text} (score ${analysis.score * sign})`);
  if (/you keep the better position/.test(text)) claim("better position", analysis.score * sign >= 100, `${fen} ${move.san}: ${text} (score ${analysis.score * sign})`);
  if (/the game stays level/.test(text)) claim("level", Math.abs(analysis.score * sign) < 100, `${fen} ${move.san}: ${text} (score ${analysis.score * sign})`);
  const pm = /pins the (\w+) on (\w\d) to the (\w+) behind/.exec(text);
  if (pm) { const x = new Chess(g.fen()); x.remove(pm[2]); const back = g.board().flat().find((p) => p && p.color === enemy && p.type === ({ pawn: "p", knight: "n", bishop: "b", rook: "r", queen: "q", king: "k" })[pm[3]]); claim("pin", !!back && x.isAttacked(back.square, mine), `${fen} ${move.san}: ${text}`); }
  const sk = /skewers the (\w+) on (\w\d).*the (\w+) behind/.exec(text);
  if (sk) { const x = new Chess(g.fen()); x.remove(sk[2]); const back = g.board().flat().find((p) => p && p.color === enemy && p.type === ({ pawn: "p", knight: "n", bishop: "b", rook: "r", queen: "q", king: "k" })[sk[3]]); claim("skewer", !!back && x.isAttacked(back.square, mine), `${fen} ${move.san}: ${text}`); }
}
function checkBad(fen, move, why, color) {
  for (const text of why) {
    const g = new Chess(fen); g.move(move.san);
    const np = /can be taken by (\S+) and nothing protects it/.exec(text);
    if (np) { try { const r = g.move(np[1]); const rec = g.moves({ verbose: true }).some((m) => m.to === r.to && m.captured); claim("unprotected piece", !rec, `${fen} ${move.san}: ${text}`); } catch { claim("unprotected piece", false, `${fen} ${move.san}: ${text} (illegal reply)`); } }
    const cm = /After \S+, (\S+) is checkmate/.exec(text);
    if (cm) { try { g.move(cm[1]); claim("mate reply", g.isCheckmate(), `${fen} ${move.san}: ${text}`); } catch { claim("mate reply", false, `${fen} ${move.san}: ${text} (illegal reply)`); } }
  }
}

// ---- corpus
const index = JSON.parse(readFileSync(join(ROOT, "data/puzzles/index.json"), "utf8"));
const puzzles = [];
for (const b of index.bands) if (b.min < 2100) puzzles.push(...JSON.parse(readFileSync(join(ROOT, "data/puzzles", b.file), "utf8")));
let seed = 12345; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
let made = 0;
for (let i = 0; i < N; i += 1) {
  const p = puzzles[Math.floor(rnd() * puzzles.length)];
  const g0 = new Chess(p.fen); const ms = p.moves.split(" ");
  try { mv(g0, ms[0]); } catch { continue; }
  const fen = g0.fen(); const color = g0.turn(); const sign = color === "w" ? 1 : -1;
  const before = await search(fen);
  if (!before) continue;
  // 1) the engine's best move, explained
  checkGood(fen, before.best, whyGood({ fen, move: before.best, analysis: before, sign, ply: 30 }), before, sign);
  // 2) a random other move, explained as a mistake
  const legal = g0.moves({ verbose: true }).filter((m) => m.san !== before.best.san);
  if (!legal.length) continue;
  const bad1 = legal[Math.floor(rnd() * legal.length)];
  const gA = new Chess(fen); gA.move(bad1.san);
  const after = gA.isGameOver() ? null : await search(gA.fen());
  if (!after) continue;
  const exp = explainMove({ fen, move: bad1, color, before, after, ply: 30 });
  checkBad(fen, bad1, exp.why, color);
  checkGood(fen, before.best, exp.better.replace(/^[^:]+: /, ""), before, sign); // the "Better:" sentence is whyGood's text
  made += 1;
}
send("quit"); sf.kill();
let total = 0, wrong = 0;
for (const [k, v] of Object.entries(stats)) { total += v.n; wrong += v.wrong; console.log(`${k.padEnd(20)} claims ${String(v.n).padStart(4)}   wrong ${String(v.wrong).padStart(3)}   (${v.n ? Math.round((v.wrong / v.n) * 100) : 0}%)`); }
console.log(`\nSTATE ${made} positions, ${total} checkable claims, ${wrong} wrong (${total ? ((wrong / total) * 100).toFixed(1) : 0}%)`);
for (const [k, list] of Object.entries(bad)) { console.log(`\n-- ${k}`); for (const d of list.slice(0, 3)) console.log("   " + d); }
