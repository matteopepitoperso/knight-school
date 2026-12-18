// Checks an Academy chapter: structure, legal positions and moves, and (without --fast) Stockfish.
// Usage: node tools/academy-validate.mjs <chapter-file.js> [--fast] [--quiet]
// Exit code 1 when there is at least one error. Warnings never fail the run.
import { spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Chess } from "../vendor/chess.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const file = args.find((arg) => !arg.startsWith("--"));
const FAST = args.includes("--fast");
const QUIET = args.includes("--quiet");
// Fixed depth, not a time limit: a run must give the same answer on every machine.
const SEARCH_DEPTH = 16;
if (!file) {
  console.error("usage: node tools/academy-validate.mjs <chapter-file.js> [--fast]");
  process.exit(2);
}

const THEMES = new Set(["mateIn1", "mateIn2", "mateIn3", "sacrifice", "discoveredAttack", "fork", "pin", "deflection", "discoveredCheck", "attraction", "skewer", "hangingPiece", "trappedPiece", "doubleCheck", "backRankMate", "smotheredMate", "quietMove", "intermezzo", "xRayAttack", "clearance", "interference", "capturingDefender", "advancedPawn", "promotion", "exposedKing", "kingsideAttack", "queensideAttack", "defensiveMove", "zugzwang", "endgame", "opening", "middlegame"]);
const PHASE_THEMES = new Set(["opening", "middlegame", "endgame"]);
const STEP_TYPES = new Set(["learn", "move", "choose", "squares", "puzzles", "play"]);
const COLORS = new Set(["gold", "green", "red", "blue"]);
const ICONS = new Set(["board", "crown", "bolt", "flag", "book", "compass"]);
const errors = [];
const warns = [];
const err = (where, message) => errors.push(`${where}: ${message}`);
const warn = (where, message) => warns.push(`${where}: ${message}`);

// The puzzle library is sharded by rating band (data/puzzles/); fall back to the old single file.
let puzzleList = [];
const indexFile = join(ROOT, "data/puzzles/index.json");
if (existsSync(indexFile)) {
  for (const band of JSON.parse(readFileSync(indexFile, "utf8")).bands) puzzleList.push(...JSON.parse(readFileSync(join(ROOT, "data/puzzles", band.file), "utf8")));
} else {
  const legacy = JSON.parse(readFileSync(join(ROOT, "data/puzzles.json"), "utf8"));
  puzzleList = Array.isArray(legacy) ? legacy : legacy.puzzles;
}

/* ---------- helpers ---------- */

const uciMove = (uci) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
const isSquare = (value) => typeof value === "string" && /^[a-h][1-8]$/.test(value);
const isUci = (value) => typeof value === "string" && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(value);
const LONG_DASH = /[–—]/;
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function checkText(where, label, value, max) {
  if (typeof value !== "string" || !value.trim()) return err(where, `${label} is missing`);
  if (value.length > max) warn(where, `${label} is ${value.length} chars (aim for under ${max})`);
  if (LONG_DASH.test(value)) err(where, `${label} contains a long dash`);
  if (EMOJI.test(value)) err(where, `${label} contains an emoji`);
}

function loadFen(where, fen) {
  try {
    const game = new Chess(fen);
    // chess.js accepts a position where the side NOT to move is in check; the engine rejects it.
    const other = game.turn() === "w" ? "b" : "w";
    let kingSquare = null;
    for (const row of game.board()) for (const piece of row) if (piece && piece.type === "k" && piece.color === other) kingSquare = piece.square;
    if (!kingSquare) throw new Error("a king is missing");
    if (game.isAttacked(kingSquare, game.turn())) throw new Error("the side not to move is in check (illegal position)");
    return game;
  } catch (error) {
    err(where, `bad fen "${fen}": ${String(error.message).split("\n")[0]}`);
    return null;
  }
}

function checkMarks(where, marks) {
  if (!marks) return;
  for (const entry of marks.squares || []) {
    if (!isSquare(entry.sq)) err(where, `mark square ${entry.sq}`);
    if (entry.color && !COLORS.has(entry.color)) err(where, `mark colour ${entry.color}`);
  }
  for (const arrow of marks.arrows || []) {
    if (!isSquare(arrow.from) || !isSquare(arrow.to)) err(where, `arrow ${arrow.from}-${arrow.to}`);
    if (arrow.color && !COLORS.has(arrow.color)) err(where, `arrow colour ${arrow.color}`);
  }
}

// Squares a piece attacks, ignoring pins and whose turn it is.
function attackedSquares(game, square) {
  const piece = game.get(square);
  if (!piece) return [];
  const file = "abcdefgh".indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const out = [];
  const add = (f, r) => {
    if (f >= 0 && f < 8 && r >= 0 && r < 8) out.push("abcdefgh"[f] + (r + 1));
  };
  const slide = (dirs) => {
    for (const [df, dr] of dirs) {
      let f = file + df;
      let r = rank + dr;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) {
        add(f, r);
        if (game.get("abcdefgh"[f] + (r + 1))) break;
        f += df;
        r += dr;
      }
    }
  };
  const diag = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const orth = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if (piece.type === "n") for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) add(file + df, rank + dr);
  else if (piece.type === "k") for (const [df, dr] of [...diag, ...orth]) add(file + df, rank + dr);
  else if (piece.type === "b") slide(diag);
  else if (piece.type === "r") slide(orth);
  else if (piece.type === "q") slide([...diag, ...orth]);
  else if (piece.type === "p") {
    const dr = piece.color === "w" ? 1 : -1;
    add(file - 1, rank + dr);
    add(file + 1, rank + dr);
  }
  return out;
}

function legalDestinations(fen, square) {
  const game = new Chess(fen);
  const piece = game.get(square);
  if (!piece) return null;
  let probe = game;
  if (piece.color !== game.turn()) {
    const parts = fen.split(" ");
    parts[1] = piece.color;
    parts[3] = "-";
    probe = new Chess(parts.join(" "));
  }
  return [...new Set(probe.moves({ square, verbose: true }).map((move) => move.to))];
}

/* ---------- Stockfish ---------- */

let engine = null;
async function startEngine() {
  const dir = join(tmpdir(), "ks-academy-sf");
  mkdirSync(dir, { recursive: true });
  for (const name of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) {
    if (!existsSync(join(dir, name))) copyFileSync(join(ROOT, "assets/engine", name), join(dir, name));
  }
  writeFileSync(join(dir, "package.json"), '{"type":"commonjs"}');
  const child = spawn(process.execPath, [join(dir, "stockfish-19-lite-single.js")], { stdio: ["pipe", "pipe", "ignore"] });
  let buffer = "";
  let listener = null;
  child.stdout.on("data", (chunk) => {
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) if (listener) listener(line);
  });
  const send = (command) => child.stdin.write(`${command}\n`);
  const wait = (test) => new Promise((resolvePromise) => {
    const lines = [];
    listener = (line) => {
      lines.push(line);
      if (test(line)) {
        listener = null;
        resolvePromise(lines);
      }
    };
  });
  send("uci");
  await wait((line) => line === "uciok");
  send("isready");
  await wait((line) => line === "readyok");
  return {
    async search(fen, { movetime = 250, searchmoves = null, depth = null } = {}) {
      send("ucinewgame");
      send(`position fen ${fen}`);
      send("isready");
      await wait((line) => line === "readyok");
      send(`go ${depth ? `depth ${depth}` : `movetime ${movetime}`}${searchmoves ? ` searchmoves ${searchmoves}` : ""}`);
      const lines = await wait((line) => line.startsWith("bestmove"));
      const best = lines[lines.length - 1].split(" ")[1];
      let score = null;
      for (let i = lines.length - 1; i >= 0; i--) {
        const match = lines[i].match(/score (cp|mate) (-?\d+)/);
        if (match) {
          score = match[1] === "mate" ? { mate: Number(match[2]) } : { cp: Number(match[2]) };
          break;
        }
      }
      return { best, score };
    },
    stop: () => child.kill(),
  };
}

// A single number for comparing: centipawns from the mover's view, mate as +/-100000 minus distance.
const value = (score) => (!score ? 0 : score.mate !== undefined ? (score.mate > 0 ? 100000 - score.mate : -100000 - score.mate) : score.cp);

async function judgeMove(where, fen, uci, label) {
  const top = await engine.search(fen, { depth: SEARCH_DEPTH });
  const mine = await engine.search(fen, { depth: SEARCH_DEPTH, searchmoves: uci });
  const best = value(top.score);
  const got = value(mine.score);
  if (top.best === uci) return;
  const loss = best - got;
  const detail = `${label} ${uci}: engine prefers ${top.best} (${best >= 90000 ? `mate in ${100000 - best}` : `${best}cp`}), this is ${got >= 90000 ? `mate in ${100000 - got}` : `${got}cp`}`;
  if (best >= 90000 && got < 90000) err(where, `${detail}; it misses a forced mate`);
  else if (loss > 60) err(where, `${detail}; loses ${loss}cp`);
  else if (loss > 30) warn(where, `${detail}; loses ${loss}cp`);
}

/* ---------- structure ---------- */

const chapter = (await import(pathToFileURL(resolve(file)).href)).default;
if (!chapter) {
  console.error("no default export");
  process.exit(2);
}
const defaultCheck = chapter.id === "c1" ? "legal" : "best";

const ids = new Set();
const stats = { sections: 0, lessons: 0, steps: 0, types: {} };
const jobs = [];

if (!/^c[1-6]$/.test(chapter.id || "")) err("chapter", `id "${chapter.id}" must be c1..c6`);
checkText("chapter", "title", chapter.title, 40);
checkText("chapter", "subtitle", chapter.subtitle, 70);
if (!/^#[0-9a-fA-F]{6}$/.test(chapter.color || "")) err("chapter", "color must be #rrggbb");
if (!ICONS.has(chapter.icon)) err("chapter", `icon must be one of ${[...ICONS].join(", ")}`);
if (!Array.isArray(chapter.sections) || !chapter.sections.length) err("chapter", "no sections");
if ((chapter.sections || []).length < 5) warn("chapter", `only ${(chapter.sections || []).length} sections (target 5 to 6)`);

for (const [si, section] of (chapter.sections || []).entries()) {
  const sWhere = `${section.id || `section ${si + 1}`}`;
  stats.sections++;
  if (section.id !== `${chapter.id}s${si + 1}`) err(sWhere, `id should be ${chapter.id}s${si + 1}`);
  checkText(sWhere, "title", section.title, 40);
  checkText(sWhere, "blurb", section.blurb, 80);
  if ((section.lessons || []).length < 4) warn(sWhere, `only ${(section.lessons || []).length} lessons (target 4 to 6)`);
  for (const [li, lesson] of (section.lessons || []).entries()) {
    const lWhere = `${lesson.id || `${sWhere} lesson ${li + 1}`}`;
    stats.lessons++;
    if (lesson.id !== `${section.id}l${li + 1}`) err(lWhere, `id should be ${section.id}l${li + 1}`);
    if (ids.has(lesson.id)) err(lWhere, "duplicate id");
    ids.add(lesson.id);
    checkText(lWhere, "title", lesson.title, 40);
    checkText(lWhere, "goal", lesson.goal, 70);
    const steps = lesson.steps || [];
    if (steps.length < 6) warn(lWhere, `only ${steps.length} steps (target 6 to 10)`);
    if (steps.length > 12) warn(lWhere, `${steps.length} steps is long (target 6 to 10)`);
    const interactive = steps.filter((step) => step.type !== "learn").length;
    if (interactive < steps.length * 0.8) warn(lWhere, `only ${interactive}/${steps.length} steps are interactive (learning by doing: at least 80%)`);
    const learns = steps.filter((step) => step.type === "learn").length;
    if (learns > 1) warn(lWhere, `${learns} learn cards (at most 1 per lesson; put teaching text on the step you ask them to do, in "text")`);
    const chooses = steps.filter((step) => step.type === "choose").length;
    if (chooses > 1) warn(lWhere, `${chooses} choose steps (at most 1 per lesson; prefer move, squares or play)`);
    const moveish = steps.filter((step) => ["move", "play", "squares", "puzzles"].includes(step.type)).length;
    if (moveish < steps.length * 0.6) warn(lWhere, `only ${moveish}/${steps.length} steps are move, squares, play or puzzles steps (at least 60%)`);
    if (lesson.themes !== undefined) {
      if (!Array.isArray(lesson.themes) || !lesson.themes.length || !lesson.themes.every((theme) => THEMES.has(theme))) err(lWhere, "themes must be a non-empty list of puzzle themes");
      else if (lesson.themes.some((theme) => PHASE_THEMES.has(theme))) err(lWhere, 'lesson themes must be patterns (fork, pin, mateIn1...), not phase labels (opening, middlegame, endgame)');
    }
    let learnRun = 0;
    for (const [i, step] of steps.entries()) {
      const where = `${lWhere} step ${i + 1} (${step.type})`;
      stats.steps++;
      stats.types[step.type] = (stats.types[step.type] || 0) + 1;
      if (!STEP_TYPES.has(step.type)) {
        err(where, "unknown type");
        continue;
      }
      learnRun = step.type === "learn" ? learnRun + 1 : 0;
      if (learnRun > 2) warn(where, "more than two learn steps in a row");
      checkMarks(where, step.marks);
      if (step.text !== undefined && step.type !== "learn") checkText(where, "text", step.text, 260);
      if (step.orientation && !["w", "b"].includes(step.orientation)) err(where, "orientation must be w or b");

      if (step.type === "learn") {
        checkText(where, "title", step.title, 60);
        checkText(where, "text", step.text, 320);
        if (step.fen) loadFen(where, step.fen);
      } else if (step.type === "choose") {
        checkText(where, "prompt", step.prompt, 100);
        checkText(where, "explain", step.explain, 320);
        if (!Array.isArray(step.options) || step.options.length < 2 || step.options.length > 4) err(where, "needs 2 to 4 options");
        else {
          step.options.forEach((option, k) => checkText(where, `option ${k + 1}`, option, 60));
          if (new Set(step.options).size !== step.options.length) err(where, "duplicate options");
          if (!Number.isInteger(step.answer) || step.answer < 0 || step.answer >= step.options.length) err(where, "answer out of range");
        }
        if (step.fen) loadFen(where, step.fen);
      } else if (step.type === "squares") {
        checkText(where, "prompt", step.prompt, 100);
        checkText(where, "explain", step.explain, 320);
        const game = step.fen ? loadFen(where, step.fen) : null;
        if (!game) err(where, "squares needs a fen");
        if (!Array.isArray(step.targets) || !step.targets.length || !step.targets.every(isSquare)) err(where, "targets must be a list of squares");
        else if (game && step.rule) {
          const [kind, square] = step.rule.split(":");
          const computed = kind === "moves" ? legalDestinations(step.fen, square) : kind === "attacks" ? attackedSquares(game, square) : null;
          if (!computed) err(where, `bad rule "${step.rule}"`);
          else {
            const a = [...computed].sort().join(",");
            const b = [...step.targets].sort().join(",");
            if (a !== b) err(where, `targets ${b} do not match ${step.rule} = ${a}`);
          }
        }
      } else if (step.type === "puzzles") {
        if (!THEMES.has(step.theme)) err(where, `theme "${step.theme}" is not in the dataset`);
        const count = step.count ?? 3;
        if (!Number.isInteger(count) || count < 2 || count > 4) err(where, "count must be 2 to 4");
        const pool = puzzleList.filter((p) => p.themes.includes(step.theme) && p.rating >= (step.minRating ?? 0) && p.rating <= (step.maxRating ?? 9999));
        if (pool.length < count * 4) err(where, `only ${pool.length} ${step.theme} puzzles in that rating range, need at least ${count * 4}`);
      } else if (step.type === "move") {
        checkText(where, "prompt", step.prompt, 100);
        checkText(where, "hint", step.hint, 140);
        checkText(where, "explain", step.explain, 320);
        const game = loadFen(where, step.fen);
        if (!game) continue;
        if (!Array.isArray(step.line) || !step.line.length || step.line.length % 2 === 0 || !step.line.every(isUci)) {
          err(where, "line must be an odd number of UCI moves (player, reply, player ...)");
          continue;
        }
        const mode = step.check || defaultCheck;
        if (step.check !== undefined && !["best", "legal", "trap"].includes(step.check)) err(where, 'check must be "best", "legal" or "trap"');
        else if (step.check === "legal" && defaultCheck === "best") err(where, 'check "legal" is not allowed here: fix the move or add alt moves');
        else if (step.check === "trap" && !(chapter.id === "c5" && lesson.id.startsWith("c5s6"))) err(where, 'check "trap" is only for the c5s6 trap lessons');
        const probe = new Chess(step.fen);
        let ok = true;
        const fens = [];
        const replies = [];
        for (const [k, uci] of step.line.entries()) {
          const before = probe.fen();
          let moved = null;
          try {
            moved = probe.move(uciMove(uci));
          } catch {
            err(where, `line move ${k + 1} (${uci}) is illegal`);
            ok = false;
            break;
          }
          if (k % 2 === 0) fens.push({ fen: before, uci, index: k });
          else replies.push({ fen: before, uci, index: k, san: moved.san });
        }
        for (const alt of step.alt || []) {
          try {
            new Chess(step.fen).move(uciMove(alt));
          } catch {
            err(where, `alt ${alt} is illegal`);
            ok = false;
          }
        }
        if (step.blunder !== undefined && mode !== "trap") err(where, 'blunder is only for check "trap"');
        let skipReply = null;
        if (ok && mode === "trap") {
          if (typeof step.blunder !== "string" || !step.blunder.trim()) {
            err(where, 'check "trap" needs "blunder": the SAN of the deliberate opponent blunder');
          } else {
            const bare = (san) => san.replace(/[+#]/g, "");
            const hits = replies.filter((entry) => bare(entry.san) === bare(step.blunder));
            if (hits.length !== 1) err(where, `blunder "${step.blunder}" must name exactly one opponent reply (replies: ${replies.map((entry) => entry.san).join(", ")})`);
            else skipReply = hits[0].index;
          }
        }
        if (ok && (mode === "best" || mode === "trap") && !FAST) {
          for (const entry of fens) jobs.push(() => judgeMove(where, entry.fen, entry.uci, `move ${entry.index + 1}`));
          for (const entry of replies) if (entry.index !== skipReply) jobs.push(() => judgeMove(where, entry.fen, entry.uci, `reply ${entry.index + 1}`));
          for (const alt of step.alt || []) jobs.push(() => judgeMove(where, step.fen, alt, "alt"));
        }
      } else if (step.type === "play") {
        checkText(where, "prompt", step.prompt, 100);
        checkText(where, "hint", step.hint, 140);
        checkText(where, "explain", step.explain, 320);
        const game = loadFen(where, step.fen);
        if (!game) continue;
        if (!["mate", "promote"].includes(step.goal)) err(where, 'goal must be "mate" or "promote"');
        if (!Number.isInteger(step.maxMoves) || step.maxMoves < 1 || step.maxMoves > 40) err(where, "maxMoves must be 1 to 40");
        if (step.goal === "mate" && !FAST) {
          jobs.push(async () => {
            const result = await engine.search(step.fen, { depth: SEARCH_DEPTH });
            const score = result.score;
            if (!score || score.mate === undefined || score.mate <= 0) err(where, "the engine does not find a forced mate from this position");
            else if (score.mate > step.maxMoves) err(where, `forced mate takes ${score.mate} moves, maxMoves is ${step.maxMoves}`);
            else if (step.maxMoves - score.mate < 2) warn(where, `maxMoves ${step.maxMoves} is tight (mate in ${score.mate}); give the player slack`);
          });
        }
        if (step.goal === "promote" && !FAST) {
          jobs.push(async () => {
            const probe = new Chess(step.fen);
            const player = probe.turn();
            const pawns = [];
            for (const row of probe.board()) for (const piece of row) if (piece && piece.type === "p" && piece.color === player) pawns.push(piece.square);
            if (!pawns.length) {
              err(where, "promote goal needs a pawn for the player");
              return;
            }
            const steps = Math.min(...pawns.map((sq) => (player === "w" ? 8 - Number(sq[1]) : Number(sq[1]) - 1)));
            if (steps > step.maxMoves) err(where, `the pawn needs at least ${steps} moves to promote, maxMoves is ${step.maxMoves}`);
            const result = await engine.search(step.fen, { depth: SEARCH_DEPTH });
            const score = result.score;
            const winning = score && (score.mate > 0 || (score.cp !== undefined && score.cp >= 100));
            if (!winning) err(where, `the engine does not see a winning position for the player (score ${score ? (score.mate !== undefined ? `mate ${score.mate}` : `${score.cp}cp`) : "none"})`);
          });
        }
      }
    }
  }
}

if (jobs.length) {
  engine = await startEngine();
  let done = 0;
  for (const job of jobs) {
    await job();
    done++;
    if (!QUIET && done % 25 === 0) process.stderr.write(`  engine checks ${done}/${jobs.length}\n`);
  }
  engine.stop();
}

const summary = `${chapter.id} "${chapter.title}": ${stats.sections} sections, ${stats.lessons} lessons, ${stats.steps} steps ${JSON.stringify(stats.types)}`;
console.log(summary);
if (warns.length && !QUIET) console.log(`\n${warns.length} warning(s):\n` + warns.map((line) => `  warn  ${line}`).join("\n"));
if (errors.length) {
  console.log(`\n${errors.length} error(s):\n` + errors.map((line) => `  ERROR ${line}`).join("\n"));
  process.exit(1);
}
console.log(`\nOK${FAST ? " (fast: no engine checks)" : ""}`);
