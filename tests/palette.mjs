// Colours: Mono Ink with a slate action colour by default; tapping a palette or an action colour changes the app and is remembered.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("palette", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  const gold = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--gold").trim().toLowerCase());
  assert.equal(await gold(), "#2f4254", "Mono Ink with the slate action colour by default");
  await page.evaluate(() => document.querySelector('[data-view="profile"]').click());
  await page.evaluate(() => document.querySelector('[data-seg="settings"]').click());
  await page.evaluate(() => document.querySelector('[data-pal="1"]').click());
  assert.equal(await gold(), "#5a1a22", "the oxblood palette applies at once");
  await page.evaluate(() => document.querySelector('[data-act="#1f2a44"]').click());
  assert.equal(await gold(), "#1f2a44", "an action colour overrides the palette");
  await page.reload();
  await page.waitForTimeout(500);
  assert.equal(await gold(), "#1f2a44", "the choice is remembered");
}));
