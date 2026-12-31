// Over the board: two players on one screen, with a clock for each; or just the clock.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("otb", async (t) => {
  const page = await t.newPage({ viewport: { width: 820, height: 1180 } });
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.tips = ["puzzles", "play", "league"]; });
  const click = (sel) => page.evaluate((q) => document.querySelector(q).click(), sel);
  const text = (sel) => page.$eval(sel, (e) => e.textContent.trim());
  await click('[data-view="play"]');
  await click("#otbCard");
  await click('#otbTimeGrid [data-value="3+2"]');
  await click("#otbStart");
  assert.equal(await text("#otbBottomClock"), "3:00");
  // Fool's mate, both sides moving on the same board.
  const move = async (a, b) => { await click(`#otbBoard [data-square="${a}"]`); await click(`#otbBoard [data-square="${b}"]`); };
  await move("e2", "e4");
  await page.waitForTimeout(1300);
  assert.notEqual(await text("#otbTopClock"), "3:00", "black's clock runs after white's first move");
  assert.equal(await text("#otbBottomClock"), "3:00", "white's clock did not move");
  await move("e7", "e5");
  assert.ok((await text("#otbTopClock")).startsWith("3:0"), "black earns the increment");
  await page.screenshot({ path: `${process.env.CLAUDE_JOB_DIR}/tmp/otb-board.png` });
  await click("#otbClose");
  await click("#otbCard");
  await click("#otbStart");
  await move("f2", "f3"); await move("e7", "e5"); await move("g2", "g4"); await move("d8", "h4");
  assert.equal(await text("#otbResultTitle"), "Black wins");
  assert.equal(await text("#otbResultReason"), "Checkmate");
  await click("#otbClose");
  // Resign needs the two-step confirm.
  await click("#otbCard"); await click("#otbStart");
  await click("#otbBottomResign");
  assert.equal(await page.$eval("#otbAsk", (e) => e.classList.contains("hidden")), false);
  await click("#otbAskYes");
  assert.equal(await text("#otbResultTitle"), "Black wins");
  await click("#otbClose");
  // Clock only: White taps to start, then the sides alternate.
  await click("#otbCard"); await click('#otbMode [data-value="clock"]'); await click('#otbTimeGrid [data-value="3+2"]'); await click("#otbStart");
  assert.equal(await page.$eval("#otbSlot", (e) => getComputedStyle(e).display), "none");
  await click("#otbTopTap");
  assert.equal(await text("#otbHint"), "White taps to start", "Black cannot start the clock");
  await click("#otbBottomTap");
  assert.equal(await text("#otbHint"), "");
  await page.waitForTimeout(1300);
  assert.notEqual(await text("#otbTopClock"), "3:00", "black's clock runs after white taps");
  await click("#otbTopTap");
  assert.ok((await text("#otbTopClock")).startsWith("3:0"), "black's increment");
  await page.screenshot({ path: `${process.env.CLAUDE_JOB_DIR}/tmp/otb-clock.png` });
  await click("#otbClose");
  // A phone only gets the clock: no board mode.
  await page.setViewportSize({ width: 390, height: 844 });
  await click("#otbCard");
  assert.equal(await page.$eval("#otbMode", (e) => e.classList.contains("hidden")), true, "phones have no board mode");
  await click("#otbStart");
  assert.equal(await page.$eval("#otbSlot", (e) => getComputedStyle(e).display), "none");
  await click("#otbClose");
  // iPad size again, with the pieces facing each other
  await page.setViewportSize({ width: 820, height: 1180 });
  await click("#otbCard"); await click('#otbMode [data-value="board"]'); await click('#otbFace'); await click("#otbStart");
  await page.screenshot({ path: `${process.env.CLAUDE_JOB_DIR}/tmp/otb-ipad.png` });
}));
