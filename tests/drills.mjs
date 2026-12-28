// Endgame practice: pick a drill, the position is the drill's, leaving saves nothing and changes no rating.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("drills", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.tips = ["puzzles", "play", "league"]; });
  await t.tap(page, '[data-view="play"]');
  await t.tap(page, "#drillCard");
  assert.equal(await page.$$eval("#drillList [data-drill]", (n) => n.length), 5, "five drills");
  await page.evaluate(() => document.querySelector('#drillList [data-drill="kq"]').click());
  await page.waitForFunction(() => document.body.classList.contains("in-game"), null, { timeout: 10000 });
  const pieces = await page.$$eval("#playBoard .sq img", (n) => n.length);
  assert.equal(pieces, 3, "king and queen against king: three pieces");
  assert.equal(await page.$eval("#playBoard", (b) => b.querySelector('[data-square="c2"] img') !== null), true, "the queen is on c2");
  const before = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).play.rating);
  await t.tap(page, "#playLeave");
  await page.waitForFunction(() => !document.body.classList.contains("in-game"), null, { timeout: 5000 });
  const after = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("knight-school-v2")); return { rating: s.play.rating, ongoing: s.ongoing.length, history: s.history.length }; });
  assert.equal(after.rating, before, "a drill never moves your rating");
  assert.equal(after.ongoing, 0, "a drill is not saved as an ongoing game");
  assert.equal(after.history, 0, "a drill is not a game in your history");
}));
