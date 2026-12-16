// Puzzle theme picker: the Focus button opens a sheet with grouped themes; picking one closes it and updates the button.
import assert from "node:assert/strict";
import { PHONE_SMALL, main, suite } from "./lib.mjs";

main(suite("theme-picker", async (t) => {
  const page = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.academy.lessons = { c3s1l1: { stars: 3, plays: 1, at: Date.now() } };
    s.profile.tips = ["puzzles", "play", "league"];
  });
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64 && document.getElementById("focusBtn"), null, { timeout: 60000 });
  const label = () => page.$eval("#focusBtn", (b) => b.textContent.replace(/\s+/g, " ").trim());
  const before = await label();

  await t.tap(page, "#focusBtn");
  await page.waitForSelector("#themeSheet:not(.hidden)", { timeout: 5000 });
  assert.ok((await page.$$eval("#themeGroups h3", (n) => n.length)) >= 2, "themes are grouped");
  assert.ok((await page.$$eval("#themeGroups .theme-opt", (n) => n.length)) >= 10, "the sheet lists many themes");
  assert.equal(await page.$$eval('#themeGroups [data-theme="homework"]', (n) => n.length), 1, "homework option present after a lesson");

  await page.$eval('#themeGroups [data-theme="mateIn2"]', (e) => e.click());
  await page.waitForSelector("#themeSheet.hidden", { state: "attached", timeout: 5000 });
  await page.waitForFunction((b) => document.getElementById("focusBtn").textContent.replace(/\s+/g, " ").trim() !== b, before, { timeout: 5000 });

  await t.tap(page, "#focusBtn");
  await page.$eval('#themeGroups [data-theme="homework"]', (e) => e.click());
  await page.waitForSelector("#themeSheet.hidden", { state: "attached", timeout: 5000 });
}));
