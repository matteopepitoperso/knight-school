import { mkdirSync, copyFileSync, writeFileSync, existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { Chess } from "../vendor/chess.js";
const dir = join(tmpdir(), "ks-audit-sf"); mkdirSync(dir, { recursive: true });
for (const n of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) if (!existsSync(join(dir, n))) copyFileSync(join("assets/engine", n), join(dir, n));
writeFileSync(join(dir, "package.json"), '{"type":"commonjs"}');
const sf = spawn(process.execPath, [join(dir, "stockfish-19-lite-single.js")], { stdio: ["pipe", "pipe", "ignore"] });
let buf = "", listener = null;
sf.stdout.on("data", (c) => { buf += c; const ls = buf.split("\n"); buf = ls.pop(); for (const l of ls) listener && listener(l); });
const send = (c) => sf.stdin.write(c + "\n");
const wait = (t) => new Promise((r) => { const got = []; listener = (l) => { got.push(l); if (t(l)) { listener = null; r(got); } }; });
send("uci"); await wait((l) => l === "uciok"); send("isready"); await wait((l) => l === "readyok");
// usage: node tools/sf-check.mjs "<start fen or startpos>" "<san moves>" [ms] [multipv]
const [startArg, sans = "", ms = "2500", mpv = "3"] = process.argv.slice(2);
const g = startArg === "startpos" ? new Chess() : new Chess(startArg);
for (const m of sans.split(/\s+/).filter(Boolean)) { if (!g.move(m)) { console.log("ILLEGAL", m); process.exit(1); } }
const fen = g.fen(); console.log(fen, g.isCheckmate() ? "CHECKMATE" : "");
send(`setoption name MultiPV value ${mpv}`); send("ucinewgame"); send(`position fen ${fen}`); send("isready"); await wait((l) => l === "readyok");
send(`go movetime ${ms}`);
const lines = await wait((l) => l.startsWith("bestmove"));
const last = {};
for (const l of lines) { const m = /multipv (\d+) .*?score (cp|mate) (-?\d+).*? pv (.+)$/.exec(l); if (m) last[m[1]] = [m[2], m[3], m[4]]; }
const white = fen.split(" ")[1] === "w";
for (const k of Object.keys(last).sort()) { const [t, v, pv] = last[k]; const gg = new Chess(fen); const san = []; for (const u of pv.split(" ").slice(0, 5)) { try { san.push(gg.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; } } console.log(k, t, (white ? 1 : -1) * Number(v), "(White view)", san.join(" ")); }
sf.kill(); process.exit(0);
