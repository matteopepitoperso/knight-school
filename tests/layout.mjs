// Layout checks on the tightest phone (375x667): no overlaps, nothing clipped, tap targets, text scaling.
import assert from "node:assert/strict";
import { PHONE_SMALL, main, suite } from "./lib.mjs";

main(suite("layout", async (t) => {
  // Welcome screen (native shell only) and onboarding
  let page = await t.newPage({ viewport: PHONE_SMALL, native: true });
  await page.goto(t.url);
  await page.waitForSelector("#welcome .welcome-inner", { timeout: 60000 });
  const welcome = await page.evaluate(() => {
    const w = document.getElementById("welcome");
    const box = w.querySelector(".welcome-inner").getBoundingClientRect();
    return { top: box.top, scrolls: w.scrollHeight > w.clientHeight };
  });
  assert.ok(welcome.top >= 0, `welcome content starts inside the screen (top ${welcome.top})`);
  await t.tap(page, "#welcomeSkip");
  await page.waitForSelector(".choice", { state: "visible", timeout: 10000 });
  const onboard = await page.evaluate(() => {
    const rows = [...document.querySelectorAll(".choice")];
    const last = rows[rows.length - 1].getBoundingClientRect();
    const go = document.getElementById("onboardGo").getBoundingClientRect();
    return { overlap: go.top < last.bottom - 1 };
  });
  assert.equal(onboard.overlap, false, "Continue does not overlap the last level choice");
  await page.context().close();

  // The rest runs in browser mode
  page = await t.newPage({ viewport: PHONE_SMALL });
  await t.onboard(page, "advanced");
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });

  // Lesson footer never covers the board, also with a banner showing
  await t.tap(page, "#learnContinue");
  await page.waitForSelector("#lessonBoard .sq", { state: "attached", timeout: 15000 });
  const geo = () => page.evaluate(() => {
    const b = document.getElementById("lessonBoard").getBoundingClientRect();
    const f = document.getElementById("lessonFoot").getBoundingClientRect();
    return { bottom: b.bottom, footTop: f.top, top: b.top, width: b.width, footHeight: f.height };
  });
  await page.waitForFunction(() => document.getElementById("lessonBoard").getBoundingClientRect().width > 100);
  await page.waitForTimeout(600); // let the step-in animation finish
  let g = await geo();
  const before = g;
  assert.ok(g.bottom <= g.footTop + 1, `board above footer before a banner (${g.bottom} vs ${g.footTop})`);
  // a wrong move makes the footer show a banner
  const sq = (s) => t.tap(page, `#lessonBoard [data-square="${s}"]`);
  await sq("e1"); await sq("e2"); await sq("e4"); await sq("e5");
  await page.waitForSelector("#lessonFoot.bad, #lessonFoot.good", { timeout: 5000 });
  g = await geo();
  assert.ok(g.bottom <= g.footTop + 1, `board above footer with a banner (${g.bottom} vs ${g.footTop})`);
  // A banner must not move or resize the board or the footer
  assert.equal(g.width, before.width, "board keeps its size when a banner shows");
  assert.equal(g.top, before.top, "board keeps its place when a banner shows");
  assert.equal(g.footHeight, before.footHeight, "footer keeps its height when a banner shows");
  await t.tap(page, "#lessonClose");

  // The "my lesson" jump button does not follow you to other tabs
  await page.evaluate(() => window.scrollTo(0, 1200));
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64);
  assert.equal(await page.isVisible("#jumpNext"), false, "jump button hidden on Puzzles");

  // Tap targets of the header controls are at least 44 points
  const small = await page.evaluate(() => [".rank", ".stat-chip.flame", ".ring"].map((s) => {
    const b = document.querySelector(s).getBoundingClientRect();
    return { s, w: Math.round(b.width), h: Math.round(b.height) };
  }).filter((x) => x.w < 44 || x.h < 44));
  assert.deepEqual(small, [], "header tap targets are 44x44 or more");

  // The board does not block page scrolling on an empty square
  const touch = await page.evaluate(() => getComputedStyle([...document.querySelectorAll("#board .sq")].find((s) => !s.querySelector("img"))).touchAction);
  assert.notEqual(touch, "none", "empty board squares allow page scroll");

  // Larger text (Dynamic Type): nothing overflows sideways on any tab
  await page.evaluate(() => document.documentElement.style.setProperty("--ts", "1.3"));
  for (const v of ["learn", "puzzles", "play", "league", "profile"]) {
    await t.tap(page, `[data-view="${v}"]`);
    const over = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    assert.equal(over, false, `no horizontal overflow on ${v} at text scale 1.3`);
  }
}));
