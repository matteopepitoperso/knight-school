// Themes: Sober by default, Rust and Night one tap away in Settings, remembered after a reload.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("palette", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  const v = (name) => page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toLowerCase(), name);
  assert.equal(await v("--gold"), "#1c1a17", "Sober by default");
  await page.evaluate(() => document.querySelector('[data-view="profile"]').click());
  await page.evaluate(() => document.querySelector('[data-seg="settings"]').click());
  assert.equal(await page.$$eval("#paletteList [data-pal]", (n) => n.length), 3, "three themes");
  await page.evaluate(() => document.querySelector('[data-pal="rust"]').click());
  assert.equal(await v("--gold"), "#7a3416", "Rust applies at once");
  await page.evaluate(() => document.querySelector('[data-pal="night"]').click());
  assert.equal(await v("--bg"), "#0e1522", "Night is dark");
  assert.equal(await page.evaluate(() => document.documentElement.style.colorScheme), "dark");
  await page.reload();
  await page.waitForTimeout(500);
  assert.equal(await v("--bg"), "#0e1522", "the choice is remembered");
}));
