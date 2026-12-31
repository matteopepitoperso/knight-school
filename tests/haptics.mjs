// A magnetic-board feel: soft tick on pick-up, a tick over each square the piece can go to, a crisp click on landing, a clack on a capture.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("haptics", async (t) => {
  const page = await t.newPage({ viewport: { width: 820, height: 1180 } });
  await page.addInitScript(() => { window.__h = []; window.webkit = { messageHandlers: { haptic: { postMessage: (k) => window.__h.push(k) }, theme: { postMessage() {} } } }; });
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.tips = ["puzzles", "play", "league"]; });
  const click = (sel) => page.evaluate((q) => document.querySelector(q).click(), sel);
  const center = (sq) => page.$eval(`#otbBoard [data-square="${sq}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await click('[data-view="play"]'); await click("#otbCard"); await click('#otbMode [data-value="board"]'); await click("#otbStart");
  await page.evaluate(() => { window.__h.length = 0; });
  // tap a piece: soft tick
  await click('#otbBoard [data-square="e2"]');
  assert.deepEqual(await page.evaluate(() => window.__h), ["soft"], "picking up a piece gives a soft tick");
  // tap the target: a crisp click on landing
  await page.evaluate(() => { window.__h.length = 0; });
  await click('#otbBoard [data-square="e4"]');
  assert.ok((await page.evaluate(() => window.__h)).includes("rigid"), "landing is a crisp click");
  // drag a black pawn e7 over e6 and e5 (both legal) and drop it on e5: soft, selection, selection, rigid
  await page.evaluate(() => { window.__h.length = 0; });
  const [x0, y0] = await center("e7"); const [x1, y1] = await center("e6"); const [x2, y2] = await center("e5"); const [xs, ys] = await center("a4");
  await page.mouse.move(x0, y0); await page.mouse.down();
  await page.mouse.move(xs, ys, { steps: 4 });   // an illegal square: no tick
  await page.mouse.move(x1, y1, { steps: 4 });
  await page.mouse.move(x2, y2, { steps: 4 });
  await page.mouse.up();
  await page.waitForTimeout(600); // clicks right after a drag are ignored on purpose
  await page.waitForTimeout(200);
  const got = await page.evaluate(() => window.__h);
  assert.equal(got[0], "soft", "pick-up");
  assert.equal(got.filter((k) => k === "selection").length, 2, "a tick over each of the two squares it can reach, none over a4: " + got);
  assert.ok(got.includes("rigid"), "and a click when it lands");
  // a capture is a heavier clack
  await click('#otbBoard [data-square="d1"]'); await click('#otbBoard [data-square="h5"]');
  await click('#otbBoard [data-square="g8"]'); await click('#otbBoard [data-square="f6"]');
  await page.evaluate(() => { window.__h.length = 0; });
  await click('#otbBoard [data-square="h5"]'); await click('#otbBoard [data-square="f7"]');
  assert.ok((await page.evaluate(() => window.__h)).includes("heavy"), "a capture is a clack: " + await page.evaluate(() => window.__h));
}));
