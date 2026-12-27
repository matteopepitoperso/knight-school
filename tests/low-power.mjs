// Low Power Mode (window.__lowPower, set by the iOS shell): the evaluation bar stays, with a lighter search.
import assert from "node:assert/strict";
import { PHONE_SMALL, main, suite } from "./lib.mjs";

main(suite("low-power", async (t) => {
  async function startGame(page) {
    await t.tap(page, '[data-view="play"]');
    await page.waitForSelector(".bot-card", { state: "attached" });
    await page.$$eval(".bot-card", (n) => n[1].click());
    await t.tap(page, "#sheetStart");
    await page.waitForFunction(() => !document.getElementById("playResign").disabled, null, { timeout: 10000 });
  }

  const low = await t.newPage({ viewport: PHONE_SMALL, init: () => { window.__lowPower = true; } });
  await t.onboard(low, "casual");
  await startGame(low);
  assert.equal(await low.$eval("#evalBar", (b) => b.classList.contains("hidden")), false, "evaluation bar still shown in Low Power Mode (lighter search)");

  const normal = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(normal, "casual");
  await startGame(normal);
  assert.equal(await normal.$eval("#evalBar", (b) => b.classList.contains("hidden")), false, "evaluation bar shown in normal mode");
}));
