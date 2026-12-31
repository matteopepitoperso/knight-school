// Runs the regression suite one file at a time (one browser at a time keeps the machine responsive).
// Usage: node tests/run.mjs [--full] [name ...]   (names: puzzles, lessons, review, ... ; none = everything)
// Fast run: node tests, layout and browser flows. --full adds the Academy validators for all seven chapters,
// the lesson robot over every chapter, and the bundled build smoke test.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const full = args.includes("--full");
const only = args.filter((a) => !a.startsWith("--"));

const jobs = [
  { name: "merge", cmd: ["tools/test-merge.mjs"] },
  { name: "puzzles", cmd: ["tests/puzzles.mjs"] },
  { name: "lessons", cmd: full ? ["tests/lessons.mjs", "--all"] : ["tests/lessons.mjs"] },
  { name: "explain", cmd: ["tools/test-explain.mjs"] },
  { name: "pgn", cmd: ["tests/pgn.mjs"] },
  { name: "drills", cmd: ["tests/drills.mjs"] },
  { name: "openings", cmd: ["tests/openings.mjs"] },
  { name: "palette", cmd: ["tests/palette.mjs"] },
  { name: "polish", cmd: ["tests/polish.mjs"] },
  { name: "otb", cmd: ["tests/otb.mjs"] },
  { name: "haptics", cmd: ["tests/haptics.mjs"] },
  { name: "classics", cmd: ["tests/classics.mjs"] },
  { name: "review", cmd: ["tests/review.mjs"] },
  { name: "game-mistakes", cmd: ["tests/game-mistakes.mjs"] },
  { name: "layout", cmd: ["tests/layout.mjs"] },
  { name: "screens", cmd: ["tests/screens.mjs"] },
  { name: "xp-and-daily", cmd: ["tests/xp-and-daily.mjs"] },
  { name: "weak-spots", cmd: ["tests/weak-spots.mjs"] },
  { name: "low-power", cmd: ["tests/low-power.mjs"] },
  { name: "theme-picker", cmd: ["tests/theme-picker.mjs"] },
  { name: "online", cmd: ["tests/online.mjs"] },
  ...(full ? [{ name: "server", cmd: ["--test", "server/test/api.test.js"] }] : []),
  ...(full ? [{ name: "bundle", cmd: ["tests/bundle.mjs"] }] : []),
  ...(full ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ name: `validate c${n}`, cmd: ["tools/academy-validate.mjs", `js/academy/content/c${n}.js`, "--quiet"] })) : []),
].filter((job) => !only.length || only.some((o) => job.name === o || job.name.startsWith(o)));

if (!jobs.length) {
  console.log(`no test matches: ${only.join(", ")}`);
  process.exit(2);
}

const started = Date.now();
const failed = [];
for (const job of jobs) {
  const t0 = Date.now();
  const run = spawnSync("nice", ["-n", "10", process.execPath, ...job.cmd], { cwd: root, encoding: "utf8" });
  const seconds = ((Date.now() - t0) / 1000).toFixed(1);
  if (run.status === 0) {
    console.log(`PASS ${job.name} (${seconds}s)`);
  } else {
    failed.push(job.name);
    console.log(`FAIL ${job.name} (${seconds}s)`);
    console.log(((run.stdout || "") + (run.stderr || "")).trim().split("\n").slice(-12).map((l) => "  " + l).join("\n"));
  }
}
console.log(`\n${jobs.length - failed.length}/${jobs.length} passed in ${((Date.now() - started) / 1000).toFixed(0)}s${failed.length ? `, failed: ${failed.join(", ")}` : ""}`);
process.exit(failed.length ? 1 : 0);
