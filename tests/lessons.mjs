// Lesson robot: plays lessons through the UI, answering every step correctly, and checks the lesson finishes.
// Usage: node tests/lessons.mjs [--all] [c1 c2 ...]
//   default: the first lesson of chapters c1 and c3. --all: first, middle and last lesson of every chapter given
//   (all six when none given). Lessons with an engine "play" step are skipped.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { ROOT, main, suite } from "./lib.mjs";

const args = process.argv.slice(2);
const ALL = args.includes("--all");
const ids = args.filter((a) => /^c\d$/.test(a));
const chapterIds = ids.length ? ids : ALL ? ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"] : ["c1", "c3"];

main(suite("lessons " + chapterIds.join(","), async (t) => {
  const chapters = [];
  for (const id of chapterIds) chapters.push((await import(pathToFileURL(join(ROOT, `js/academy/content/${id}.js`)))).default);

  const page = await t.newPage();
  await t.onboard(page, "beginner");
  const sq = (s) => t.tap(page, `#lessonBoard [data-square="${s}"]`);
  const failures = [];

  async function playLesson(lesson) {
    for (const [index, step] of lesson.steps.entries()) {
      // the puzzle loop plays every puzzle in a row, so a puzzles step right after another is already done
      if (step.type === "puzzles" && lesson.steps[index - 1]?.type === "puzzles") continue;
      try {
        await playStep(step);
      } catch (error) {
        throw new Error(`step ${index + 1} (${step.type}): ${String(error.message).split("\n")[0]}`);
      }
    }
  }

  async function playStep(step) {
    // wait until the runner shows this step (the master's line is on screen) before touching the board
    const expected = step.say || step.prompt || "";
    if (step.type !== "puzzles" && expected) {
      await page.waitForFunction((text) => document.getElementById("lessonSay").textContent === text, expected, { timeout: 10000 });
    }
    if (step.type === "learn" || step.type === "choose") {
      throw new Error(`${step.type} steps are gone: lessons are gameplay only`);
    } else if (step.type === "read") {
      await t.tap(page, "#lessonAction");
      return;
    } else if (step.type === "quiz") {
      await t.tap(page, `#lessonRead .quiz-opt[data-i="${step.answer}"]`);
      await page.waitForSelector("#lessonFoot.good", { timeout: 5000 });
      await t.tap(page, "#lessonAction");
      return;
    } else if (step.type === "squares") {
      for (const s of step.targets) await sq(s);
      await t.tap(page, "#lessonAction");
      await t.tap(page, "#lessonAction");
    } else if (step.type === "move") {
      for (let i = 0; i < step.line.length; i += 2) {
        const m = step.line[i];
        await sq(m.slice(0, 2));
        await sq(m.slice(2, 4));
        if (m.length > 4) await page.$$eval("#lessonPromo button", (n, k) => n[k].click(), "qrbn".indexOf(m[4]));
        const reply = step.line[i + 1];
        if (reply) {
          // wait until the opponent's forced reply has been played on the board
          await page.waitForFunction(([from, to]) => !document.querySelector(`#lessonBoard [data-square="${from}"] img`) && document.querySelector(`#lessonBoard [data-square="${to}"] img`), [reply.slice(0, 2), reply.slice(2, 4)], { timeout: 5000 });
        }
      }
      await page.waitForSelector("#lessonFoot.good", { timeout: 5000 });
      await t.tap(page, "#lessonAction");
    } else if (step.type === "puzzles") {
      // The runner turns this into a few "Solve the puzzle" move steps (the count can be below step.count if the
      // library is thin). Hint, Hint, Show me: the runner plays the solution itself and ends on a "bad" verdict.
      for (;;) {
        await page.waitForFunction(() => document.getElementById("lessonKind").textContent === "Solve the puzzle", null, { timeout: 10000 });
        for (let h = 0; h < 3; h++) await t.tap(page, "#lessonSecond");
        try {
          await page.waitForSelector("#lessonFoot.bad", { timeout: 30000 });
        } catch (error) {
          const state = await page.evaluate(() => ({ say: document.getElementById("lessonSay").textContent, foot: document.getElementById("lessonFoot").className, second: document.getElementById("lessonSecond").textContent + (document.getElementById("lessonSecond").classList.contains("hidden") ? " (hidden)" : ""), action: document.getElementById("lessonAction").className }));
          throw new Error(`puzzle did not end on the solution: ${JSON.stringify(state)}`);
        }
        await page.waitForFunction(() => !document.getElementById("lessonAction").classList.contains("hidden"), null, { timeout: 30000 });
        await t.tap(page, "#lessonAction");
        // the next step starts with no Continue button: is it another puzzle?
        await page.waitForFunction(() => document.getElementById("lessonAction").classList.contains("hidden") || !document.getElementById("lessonDone").classList.contains("hidden"), null, { timeout: 5000 });
        const more = await page.evaluate(() => document.getElementById("lessonKind").textContent === "Solve the puzzle" && document.getElementById("lessonDone").classList.contains("hidden"));
        if (!more) break;
      }
    } else {
      throw new Error(`unsupported step type ${step.type}`);
    }
  }

  for (const chapter of chapters) {
    const lessons = chapter.sections.flatMap((s) => s.lessons).filter((l) => !l.steps.some((s) => s.type === "play"));
    const picks = ALL ? [lessons[0], lessons[Math.floor(lessons.length / 2)], lessons[lessons.length - 1]] : [lessons[0]];
    for (const lesson of picks) {
      try {
        await t.tap(page, '[data-view="learn"]');
        await page.evaluate(() => {
          const key = "knight-school-v2";
          const s = JSON.parse(localStorage.getItem(key));
          s.academy.lessons = {};
          localStorage.setItem(key, JSON.stringify(s));
        });
        const idx = Number(chapter.id.slice(1)) - 1;
        await page.$$eval(".chapter-row2", (n, i) => n[i].click(), idx);
        await page.waitForSelector("#chapterView:not(.hidden) .node", { timeout: 5000 });
        await page.click(`#chapterBody .node:has(.node-name:text-is("${lesson.title.replace(/"/g, '\\"')}"))`);
        await t.tap(page, "#startGo");
        await page.waitForSelector("#lessonBoard .sq, #lessonSay", { state: "attached", timeout: 10000 });
        await playLesson(lesson);
        await page.waitForSelector("#lessonDone:not(.hidden)", { timeout: 5000 });
        const stars = await page.$$eval("#doneStars .star.on", (n) => n.length);
        assert.ok(stars >= 1, "lesson finished with at least one star");
        await t.tap(page, "#doneBack");
        await t.tap(page, "#chapterClose");
      } catch (error) {
        failures.push(`${chapter.id} ${lesson.id} "${lesson.title}": ${String(error.message).split("\n")[0]}`);
        await page.evaluate(() => { document.getElementById("lessonView").classList.add("hidden"); document.body.classList.remove("in-lesson"); });
      }
    }
  }
  assert.equal(failures.length, 0, `lessons failed:\n  ${failures.join("\n  ")}`);
}));
