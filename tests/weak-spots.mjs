// Lessons scored 1 or 2 stars are offered for practice and marked on the course map.
import assert from "node:assert/strict";
import { PHONE_SMALL, main, suite } from "./lib.mjs";

main(suite("weak-spots", async (t) => {
  const page = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(page, "casual");
  assert.equal(await page.isVisible("#learnPractice"), false, "no practice button before any lesson is scored");
  await t.seed(page, (s) => {
    s.academy.lessons = {
      c2s1l1: { stars: 1, plays: 1, at: Date.now() - 2 * 86400000 },
      c2s1l2: { stars: 2, plays: 1, at: Date.now() - 3 * 86400000 },
      c2s1l3: { stars: 3, plays: 1, at: Date.now() - 3600000 },
    };
    s.academy.xp = 80;
  });
  await page.waitForFunction(() => document.getElementById("learnPractice") && !document.getElementById("learnPractice").classList.contains("hidden"), null, { timeout: 15000 });
  await page.$$eval(".chapter-row2", (n) => n[1].click()); // chapter 2 holds those lessons
  await page.waitForSelector("#chapterBody .node", { timeout: 5000 });
  const weak = await page.$$eval("#chapterBody .node.weak", (n) => n.length);
  assert.equal(weak, 2, "the 1-star and 2-star lessons are marked weak, the 3-star one is not");
}));
