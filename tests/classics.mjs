// The greatest games: every move is legal, and a game can be watched, stepped through and played yourself.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { ROOT, main, suite } from "./lib.mjs";

main(suite("classics", async (t) => {
  const { GAMES } = await import(pathToFileURL(join(ROOT, "js/classics-data.js")));
  const { parseGame } = await import(pathToFileURL(join(ROOT, "js/classics.js"))).catch(() => ({}));
  assert.ok(GAMES.length >= 8, "at least eight games");
  const page = await t.newPage({ viewport: { width: 390, height: 844 } });
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.tips = ["puzzles", "play", "league"]; });
  await page.waitForTimeout(2000);
  const click = (sel) => page.evaluate((q) => document.querySelector(q).click(), sel);
  const text = (sel) => page.$eval(sel, (e) => e.textContent.trim());
  // every game parses, and every note points at a real move
  const bad = await page.evaluate(async (ids) => {
    const { GAMES } = await import("./js/classics-data.js");
    const { parseGame } = await import("./js/classics.js");
    const problems = [];
    for (const g of GAMES) {
      try { const p = parseGame(g); for (const k of Object.keys(g.notes)) if (!p.labels.includes(k)) problems.push(`${g.id}: note ${k}`); } catch (e) { problems.push(String(e.message)); }
    }
    return problems;
  }, []);
  assert.deepEqual(bad, [], "games and notes check out");

  // open from the course sheet
  await click("#courseToggle");
  await page.evaluate(() => document.querySelector(".games-row").click());
  await page.waitForSelector("#gamesView:not(.hidden) .game-card");
  assert.equal(await page.$$eval(".game-card", (n) => n.length), GAMES.length);
  await click('.game-card[data-id="opera"]');
  await page.waitForSelector("#gameViewer:not(.hidden)");
  assert.equal(await text("#gvLabel"), "Start");

  // step by step
  await click('#gvModes [data-mode="step"]');
  await click("#gvNext"); await click("#gvNext");
  assert.equal(await text("#gvLabel"), "1...e5");
  await click("#gvPrev");
  assert.equal(await text("#gvLabel"), "1.e4");
  await click("#gvLast");
  assert.equal(await text("#gvLabel"), "17.Rd8#");
  assert.match(await text("#gvNote"), /Checkmate/);

  // watch, fast
  await click('#gvModes [data-mode="watch"]');
  await click('#gvSpeed [data-speed="fast"]');
  await click("#gvRestart");
  await click("#gvPlay");
  await page.waitForFunction(() => document.getElementById("gvLabel").textContent === "3.d4", null, { timeout: 8000 });
  await click("#gvPlay"); // pause
  const paused = await text("#gvLabel");
  await page.waitForTimeout(1500);
  assert.equal(await text("#gvLabel"), paused, "pausing stops the game");

  // play it yourself as White: a wrong move is refused, the right one is accepted, the answer comes by itself
  await click('#gvModes [data-mode="play"]');
  await page.waitForTimeout(300);
  const sq = (s) => click(`#gvBoard [data-square="${s}"]`);
  await sq("d2"); await sq("d4"); // not the game move (1.e4)
  assert.match(await text("#gvNote"), /not the move/i);
  assert.equal(await text("#gvLabel"), "Start");
  await sq("e2"); await sq("e4");
  await page.waitForFunction(() => document.getElementById("gvLabel").textContent === "1...e5", null, { timeout: 5000 });
  // the arrow shows the next move
  assert.equal(await page.$$eval("#gvBoard .arrow, #gvBoard svg line, #gvBoard svg path", (n) => n.length) > 0, true, "an arrow is drawn");
  // The viewer never scrolls, even on a small phone: the board takes the room that is left.
  for (const [w, h] of [[375, 667], [320, 568], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(150);
    for (const m of ["watch", "step", "play"]) {
      await click(`#gvModes [data-mode="${m}"]`);
      const fits = await page.evaluate(() => { const g = document.getElementById("gameViewer"); return g.scrollHeight <= g.clientHeight + 1; });
      assert.equal(fits, true, `no scrolling at ${w}x${h} in ${m} mode`);
    }
  }
}));
