// Content checks for the Academy: structure, answer balance, homework themes, duplicates and prompts.
// Fast, no browser and no engine. Run with: node tests/academy.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Chess } from "../vendor/chess.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const chapters = [];
for (const n of [1, 2, 3, 4, 5, 6]) chapters.push((await import(pathToFileURL(join(ROOT, `js/academy/content/c${n}.js`)).href)).default);

try {
  // 1. Structure and legality, fast validator.
  for (const n of [1, 2, 3, 4, 5, 6]) {
    const run = spawnSync(process.execPath, ["tools/academy-validate.mjs", `js/academy/content/c${n}.js`, "--fast", "--quiet"], { cwd: ROOT, encoding: "utf8" });
    assert.equal(run.status, 0, `validator --fast failed for c${n}:\n${(run.stdout || "") + (run.stderr || "")}`);
  }

  // 2. No engine-check bypass in chapters 2 to 6; trap mode is only for c5s6 trap lines
  //    and must name exactly one opponent reply as the deliberate blunder.
  for (const ch of chapters) {
    if (ch.id === "c1") continue;
    for (const sec of ch.sections) for (const lesson of sec.lessons) {
      for (const [i, step] of lesson.steps.entries()) {
        assert.notEqual(step.check, "legal", `${lesson.id} step ${i + 1}: check "legal" bypasses the engine in ${ch.id}`);
        if (step.check !== "trap") {
          assert.equal(step.blunder, undefined, `${lesson.id} step ${i + 1}: blunder is only for check "trap"`);
          continue;
        }
        assert.ok(lesson.id.startsWith("c5s6"), `${lesson.id} step ${i + 1}: check "trap" is only for c5s6 trap lessons`);
        assert.ok(typeof step.blunder === "string" && step.blunder.trim(), `${lesson.id} step ${i + 1}: check "trap" needs blunder`);
        const game = new Chess(step.fen);
        const replies = [];
        for (const [k, uci] of step.line.entries()) {
          const move = game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          assert.ok(move, `${lesson.id} step ${i + 1}: illegal line move ${uci}`);
          if (k % 2 === 1) replies.push(move.san.replace(/[+#]/g, ""));
        }
        const hits = replies.filter((san) => san === step.blunder.replace(/[+#]/g, ""));
        assert.equal(hits.length, 1, `${lesson.id} step ${i + 1}: blunder "${step.blunder}" must name one reply (${replies.join(", ")})`);
      }
    }
  }

  // 3. The right answer is spread over the option positions.
  const answerCounts = [0, 0, 0, 0];
  let choices = 0;
  for (const ch of chapters) for (const sec of ch.sections) for (const lesson of sec.lessons) {
    for (const step of lesson.steps) {
      if (step.type !== "choose") continue;
      assert.ok(step.options.length >= 2 && step.options.length <= 4, `${lesson.id}: choose needs 2 to 4 options`);
      assert.ok(step.answer >= 0 && step.answer < step.options.length, `${lesson.id}: answer out of range`);
      answerCounts[step.answer]++;
      choices++;
    }
  }
  assert.ok(answerCounts[0] > 0 && answerCounts[1] > 0 && answerCounts[2] > 0, `choose answers do not use all positions: ${answerCounts}`);
  const topShare = Math.max(...answerCounts) / choices;
  assert.ok(topShare <= 0.4, `choose answers are biased to one position: ${answerCounts} (${(topShare * 100).toFixed(0)}%)`);

  // 4. Homework themes: pattern themes only, with enough puzzles in the library.
  const index = JSON.parse(readFileSync(join(ROOT, "data/puzzles/index.json"), "utf8"));
  const themePuzzles = new Map();
  for (const band of index.bands) {
    const list = JSON.parse(readFileSync(join(ROOT, "data/puzzles", band.file), "utf8"));
    for (const puzzle of list) for (const theme of puzzle.themes) themePuzzles.set(theme, (themePuzzles.get(theme) || 0) + 1);
  }
  const PHASE = new Set(["opening", "middlegame", "endgame"]);
  let themed = 0;
  for (const ch of chapters) for (const sec of ch.sections) for (const lesson of sec.lessons) {
    if (lesson.themes === undefined) continue;
    assert.ok(Array.isArray(lesson.themes) && lesson.themes.length > 0, `${lesson.id} (${lesson.title}): themes must be a non-empty list or omitted`);
    for (const theme of lesson.themes) {
      assert.ok(!PHASE.has(theme), `${lesson.id}: theme "${theme}" is a phase label, not a pattern`);
      assert.ok((themePuzzles.get(theme) || 0) >= 20, `${lesson.id}: theme "${theme}" has fewer than 20 puzzles`);
    }
    themed++;
  }
  assert.ok(themed > 0, "no lesson has homework themes");

  // 5. No step repeats the same position and line inside one lesson.
  for (const ch of chapters) for (const sec of ch.sections) for (const lesson of sec.lessons) {
    const seen = new Map();
    for (const [i, step] of lesson.steps.entries()) {
      if (step.type !== "move") continue;
      const key = `${step.fen}|${step.line.join(" ")}`;
      assert.ok(!seen.has(key), `${lesson.id} step ${i + 1} duplicates step ${seen.get(key)}`);
      seen.set(key, i + 1);
    }
  }

  // 6. Chapter 5 multi-move prompts name every player move in the line, in order (openings teach by name).
  for (const ch of chapters) {
    if (ch.id !== "c5") continue;
    for (const sec of ch.sections) for (const lesson of sec.lessons) {
      for (const [i, step] of lesson.steps.entries()) {
        if (step.type !== "move" || step.line.length <= 1) continue;
        const game = new Chess(step.fen);
        const sans = [];
        for (const [k, uci] of step.line.entries()) {
          const move = game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
          assert.ok(move, `${lesson.id} step ${i + 1}: illegal line move ${uci}`);
          if (k % 2 === 0) sans.push(move.san.replace(/[+#]/g, ""));
        }
        for (const san of sans) assert.ok(step.prompt.includes(san), `${lesson.id} step ${i + 1}: prompt "${step.prompt}" does not name ${san}`);
      }
    }
  }
  console.log("PASS academy");
} catch (error) {
  console.log(`FAIL academy: ${error.message}`);
  process.exit(1);
}
