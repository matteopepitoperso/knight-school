// Header, daily puzzle (same for every session, marked done after use), daily goal and haptics setting.
import assert from "node:assert/strict";
import { PHONE_SMALL, main, suite } from "./lib.mjs";

main(suite("xp-and-daily", async (t) => {
  const boardLayout = (page) => page.$$eval("#board .sq", (n) => n.map((c) => c.dataset.square + (c.querySelector("img")?.getAttribute("src") || "")).join(""));
  const page = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(page, "casual");

  const header = await page.evaluate(() => ({ level: document.getElementById("hdrLevel").textContent.trim(), xp: document.getElementById("hdrXp").textContent.trim(), ring: document.getElementById("ringCount").textContent.trim(), badge: !!document.querySelector("#hdrBadge img") }));
  assert.ok(header.level && header.xp && header.ring !== "", "header shows level, XP and the daily ring");
  assert.equal(header.badge, true, "header shows the level piece");

  // Daily puzzle: the same position in an independent session
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64 && document.getElementById("dailyGo"));
  assert.equal(await page.$eval("#dailyCard", (c) => c.classList.contains("done")), false, "daily puzzle is not done at first");
  await t.tap(page, "#dailyGo");
  await page.waitForFunction(() => /daily/i.test(document.getElementById("prompt").textContent), null, { timeout: 10000 });
  const first = await boardLayout(page);
  const other = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(other, "casual");
  await t.tap(other, '[data-view="puzzles"]');
  await other.waitForFunction(() => document.getElementById("dailyGo"));
  await t.tap(other, "#dailyGo");
  await other.waitForFunction(() => /daily/i.test(document.getElementById("prompt").textContent), null, { timeout: 10000 });
  assert.equal(await boardLayout(other), first, "the daily puzzle is identical in a second session");
  await other.context().close();

  // Showing the solution uses it up for today
  await t.tap(page, "#revealBtn");
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("knight-school-v2")).puzzles.dailyPuzzle, null, { timeout: 15000 });
  await t.tap(page, '[data-view="learn"]');
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForFunction(() => document.getElementById("dailyCard").classList.contains("done"), null, { timeout: 10000 });

  // A game: resign shows a result, and the rematch swaps colours
  await t.tap(page, '[data-view="play"]');
  await page.waitForSelector(".bot-card", { state: "attached" });
  await page.$$eval(".bot-card", (n) => n[1].click());
  await t.tap(page, '#segColor [data-value="w"]');
  await t.tap(page, "#sheetStart");
  await page.waitForFunction(() => !document.getElementById("playResign").disabled, null, { timeout: 10000 });
  await t.tap(page, "#playResign");
  await page.waitForFunction(() => document.getElementById("playResult").textContent.trim().length > 0 && !document.getElementById("playAgain").classList.contains("hidden"), null, { timeout: 10000 });
  const colour = () => page.evaluate(() => document.getElementById("meSub").textContent.split("·")[0].trim());
  const before = await colour();
  await t.tap(page, "#playAgain");
  await page.waitForFunction((c) => document.getElementById("meSub").textContent.split("·")[0].trim() !== c, before, { timeout: 10000 });

  // Daily goal and haptics settings persist
  await t.tap(page, '[data-view="profile"]');
  await t.tap(page, '#goalSeg [data-goal="20"]');
  await page.waitForFunction(() => document.getElementById("todayValue").textContent.trim().endsWith("/ 20"), null, { timeout: 5000 });
  assert.equal(await page.$eval('#goalSeg [data-goal="20"]', (b) => b.getAttribute("aria-checked")), "true", "goal option checked");
  await t.tap(page, "#hapticsToggle");
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("knight-school-v2")).profile.haptics === false, null, { timeout: 5000 });
}));
