// Captures the raw app screenshots (1320x2868) into build/store/raw. Needs `npm i playwright-core`, a headless
// chromium, and the web app served on http://localhost:8099 (PORT=8099 node tools/serve.mjs). Run from the repo root.
import { chromium } from "playwright-core";
import { globSync, mkdirSync, rmSync } from "node:fs";
const ROOT = process.cwd();
const IPAD = process.env.IPAD === "1"; // iPad shots: 2048x2732, written to raw-ipad
const MAC = process.env.MAC === "1"; // Mac shots: 2880x1800, written to raw-mac
const DIR = `${ROOT}/build/store/${MAC ? "raw-mac" : IPAD ? "raw-ipad" : "raw"}`;
rmSync(DIR, { recursive: true, force: true });
mkdirSync(DIR, { recursive: true });
const exe = globSync(`${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-*/*/headless_shell`)[0];
const browser = await chromium.launch({ executablePath: exe });
const ctx = await browser.newContext(MAC ? { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } : IPAD ? { viewport: { width: 1024, height: 1366 }, deviceScaleFactor: 2, hasTouch: true } : { viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const wait = (ms) => page.waitForTimeout(ms);
page.on("dialog", (d) => d.accept()); // Resign asks to confirm
const shot = (name) => page.screenshot({ path: `${DIR}/${name}.png` });
const instant = () => page.addStyleTag({ content: "html{scroll-behavior:auto!important} .view{animation:none!important} #freebuffSignIn{display:none!important}" });

await page.goto("http://localhost:8099/");
await wait(3500);
await page.$eval('.choice[data-level="advanced"]', (e) => e.click());
await page.$eval('#onboardGo', (e) => e.click());
await wait(400);
// a lived-in profile: a streak, a rating history, some finished lessons
await page.evaluate(() => {
  const key = "knight-school-v2";
  const s = JSON.parse(localStorage.getItem(key));
  const day = (n) => { const d = new Date(Date.now() - n * 86400000); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  s.academy.xp = 520; s.xpToday = { date: day(0), xp: 35 };
  s.academy.lessons = {};
  for (const id of ["c3s1l1", "c3s1l2", "c3s1l3", "c3s2l1", "c3s2l2"]) s.academy.lessons[id] = { stars: 3, plays: 1 };
  s.academy.lessons.c3s1l3 = { stars: 2, plays: 1 };
  s.daily = { streak: 6, best: 6, last: day(0), days: [5, 4, 3, 2, 1, 0].map(day) };
  s.puzzles.rating = 1286;
  s.play.rating = 1074; s.play.games = 9; s.play.wins = 5; s.play.draws = 1; s.play.losses = 3;
  const now = Date.now();
  s.ratingLog = [];
  [1200, 1214, 1203, 1229, 1241, 1236, 1258, 1271, 1264, 1286].forEach((r, i) => s.ratingLog.push({ at: now - (10 - i) * 3600000 * 20, kind: "puzzle", rating: r }));
  [1000, 1018, 1005, 1031, 1052, 1040, 1063, 1074].forEach((r, i) => s.ratingLog.push({ at: now - (8 - i) * 3600000 * 24, kind: "play", rating: r }));
  s.profile.tips = ["puzzles", "play", "league"];
  localStorage.setItem(key, JSON.stringify(s));
});
await page.reload();
await wait(3000);
await instant();

// 1. the path
await page.evaluate(() => { window.scrollTo(0, 0); });
await wait(500);
await shot("1-path");

// 2. a lesson, answered
await page.$$eval(".chapter-row2", (n) => n[2].click()); // chapter 3 holds the fork lessons
await wait(400);
await page.evaluate(() => { const n = [...document.querySelectorAll("#chapterBody .node")].find((x) => x.querySelector(".node-name").textContent === "Knight forks"); n.click(); });
await wait(400);
await page.$eval("#startGo", (e) => e.click());
await wait(900);
const sq = (s) => page.click(`#lessonBoard [data-square="${s}"]`);
await sq("e4"); await sq("d6");
await wait(1700);
await sq("d6"); await sq("c8");
await wait(900);
await shot("2-lesson");
await page.click("#lessonClose");
await wait(300);
await page.$eval("#chapterClose", (e) => e.click());
await wait(300);

// 3. puzzles with homework
await page.click('[data-view="puzzles"]');
await wait(800);
await page.evaluate(() => window.scrollTo(0, 300));
await wait(500);
await shot("3-homework");
await page.evaluate(() => window.scrollTo(0, 0));

// 4. play list
await page.click('[data-view="play"]');
await wait(700);
await page.evaluate(() => window.scrollTo(0, 0));
await shot("4-opponents");

// 5. setup sheet
await page.$eval(".more-bots", (e) => e.click()); // the other opponents are behind a button
await page.evaluate(() => { const c = [...document.querySelectorAll(".bot-card")].find((x) => x.textContent.includes("Noor")); c.scrollIntoView({ block: "center" }); c.click(); });
await wait(700);
await page.click('#segColor [data-value="w"]');
await page.click('#timeGrid [data-value="3+2"]');
await wait(500);
await shot("5-setup");
await page.click("#sheetStart");
await wait(800);
await page.$eval("#playResign", (e) => e.click());
await wait(500);
await page.$eval("#playNew", (e) => e.click());
await wait(500);
await page.evaluate(() => { const c = [...document.querySelectorAll(".bot-card")].find((x) => x.textContent.includes("Nib")); c.scrollIntoView({ block: "center" }); c.click(); });
await wait(600);
await page.click('#segColor [data-value="w"]');
await page.click('#timeGrid [data-value="3+2"]');
await page.click("#sheetStart");
await wait(1200);

// 6. a game
const mv = async (a, b) => { await sq(a); await wait(450); await sq(b); await wait(2600); };
await page.evaluate(() => { const o = document.getElementById("lessonBoard"); });
const psq = (s) => page.click(`#playBoard [data-square="${s}"]`);
for (const [a, b] of [["e2", "e4"], ["g1", "f3"], ["f1", "c4"]]) { await psq(a); await wait(450); await psq(b); await wait(2800); }
await wait(600);
await page.evaluate(() => window.scrollTo(0, 0));
await wait(400);
await shot("6-game");
await page.$eval("#playLeave", (e) => e.click()); // leave the game (it is saved): the tab bar comes back
await wait(600);

// 7. league
await page.click('[data-view="league"]');
await wait(900);
await page.evaluate(() => window.scrollTo(0, 0));
await shot("7-league");

// 8. profile
await page.click('[data-view="profile"]');
await wait(900);
await page.evaluate(() => window.scrollTo(0, 280));
await wait(500);
await shot("8-profile");
await browser.close();
