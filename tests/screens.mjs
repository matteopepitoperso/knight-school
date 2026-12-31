// The one-screen redesign: focus mode in a game, the game-over sheet, Profile segments, Learn chapters, the Elo ring.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("screens", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.tips = ["puzzles", "play", "league"]; });
  const shown = (sel) => page.evaluate((q) => { const e = document.querySelector(q); return !!e && getComputedStyle(e).display !== "none" && e.getBoundingClientRect().width > 0; }, sel);

  // Header: your Elo in the ring, no XP numbers anywhere in it.
  assert.match(await page.textContent("#dailyRing"), /1000/);
  assert.doesNotMatch(await page.textContent(".rank-text"), /\d+\s*XP/);

  // Learn: a short list of chapters (the middlegame is the seventh, then the theory track); a chapter opens as its own list.
  assert.equal(await page.$$eval(".chapter-row2", (n) => n.length), 9, "eight chapters and the classic games row");
  await page.$$eval(".chapter-row2", (n) => n[6].click());
  await page.waitForSelector("#chapterView:not(.hidden) .game-positions", { timeout: 5000 });
  assert.ok((await page.$$eval("#chapterBody .node", (n) => n.length)) >= 20, "the middlegame lessons are listed");
  await t.tap(page, "#chapterClose");
  assert.equal(await page.evaluate(() => document.body.classList.contains("in-chapter")), false, "the chapter view releases the page");

  // Puzzles: one screen, no leftover scroll, also with the Review tag showing.
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64);
  await page.evaluate(() => document.getElementById("reviewBadge").classList.remove("hidden"));
  await page.evaluate(() => window.dispatchEvent(new Event("resize")));
  await page.waitForTimeout(300);
  assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= window.innerHeight + 1), "the puzzle screen does not scroll");
  assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById("reviewBadge")).position), "static", "the Review tag is a small chip, not a screen");

  // Profile: three segments, one at a time.
  await t.tap(page, '[data-view="profile"]');
  assert.equal(await shown("#levelCard"), true, "Stats is the default segment");
  assert.equal(await shown("#historyList"), false);
  await t.tap(page, '[data-seg-btn="settings"]');
  assert.equal(await shown("#hapticsToggle"), true, "Settings shows the switches");
  assert.equal(await shown("#levelCard"), false);
  await t.tap(page, '[data-seg-btn="history"]');
  assert.equal(await shown("#historyList"), true);

  // A game is focus mode: no tab bar. Leaving saves it and brings the tab bar back.
  await t.tap(page, '[data-view="play"]');
  await page.$$eval(".bot-card", (n) => n[1].click());
  await t.tap(page, '#segColor [data-value="w"]');
  await t.tap(page, "#sheetStart");
  await page.waitForFunction(() => document.body.classList.contains("in-game"), null, { timeout: 10000 });
  assert.equal(await shown(".tabbar"), false, "no tab bar during a game");
  const sq = (s) => t.tap(page, `#playBoard [data-square="${s}"]`);
  await sq("e2"); await sq("e4");
  await page.waitForFunction(() => document.querySelectorAll("#playMoves .mv-chip").length >= 1, null, { timeout: 10000 });
  await t.tap(page, "#playLeave");
  await page.waitForFunction(() => !document.body.classList.contains("in-game"), null, { timeout: 5000 });
  assert.equal(await shown(".tabbar"), true, "the tab bar is back after leaving");
  await page.waitForSelector("#ongoingBox:not(.hidden) .ongoing-card, #ongoingList > *", { timeout: 5000 });

  // Resume it, resign through the menu, tuck the result sheet away, then go back to play.
  await page.evaluate(() => document.querySelector("#ongoingList > *").click());
  await page.waitForFunction(() => document.body.classList.contains("in-game"), null, { timeout: 10000 });
  await t.tap(page, "#gameMenuBtn");
  assert.equal(await shown("#playResign"), true, "Resign is inside the menu");
  await t.tap(page, "#playResign"); // the test browser accepts the confirmation
  await page.waitForFunction(() => !document.getElementById("gameOver").classList.contains("hidden"), null, { timeout: 10000 });
  await t.tap(page, "#goGrab");
  assert.equal(await page.evaluate(() => document.getElementById("gameOver").classList.contains("tucked")), true, "the result sheet tucks away");
  await t.tap(page, "#goGrab");
  await t.tap(page, "#playNew");
  await page.waitForFunction(() => document.getElementById("gameOver").classList.contains("hidden") && !document.body.classList.contains("in-game"));
  assert.equal(await shown(".tabbar"), true);
}));
