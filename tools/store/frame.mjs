// Frames build/store/raw/*.png with a caption on a gradient into build/store/framed (the App Store images).
// Upload them with: node tools/asc_screenshots.mjs 1.0 build/store/framed. Run from the repo root.
import { chromium } from "playwright-core";
import { globSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
const ROOT = process.cwd();
const RAW = `${ROOT}/build/store/raw`;
const OUT = `${ROOT}/build/store/framed`;
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const exe = globSync(`${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-*/*/headless_shell`)[0];

const SHOTS = [
  ["1-path", "Learn chess,<br>completely free", "193 lessons from the first move to strategy", "#5b8cff"],
  ["2-lesson", "Learn by doing,<br>not by reading", "Every lesson is moves to find. No limits, ever", "#35d3b0"],
  ["3-homework", "Puzzles that match<br>your lessons", "Homework on what you just studied", "#ff8a4c"],
  ["4-opponents", "12 opponents,<br>up to Stockfish", "From a gentle first game to a real challenge", "#b07cff"],
  ["5-setup", "Your colour.<br>Your clock.", "Bullet, blitz, rapid or no clock at all", "#f2b441"],
  ["6-game", "See who is<br>ahead", "An evaluation bar and a review of every game", "#6fd4ff"],
  ["7-league", "Climb the<br>league", "Four divisions, five rounds a season", "#f2b441"],
  ["8-profile", "Build your streak,<br>watch your rating", "Works offline. Syncs through your own iCloud", "#ff5d6c"],
];

const html = ([name, title, sub, accent]) => `<!doctype html><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1320px; height: 2868px; overflow: hidden; }
  body { position: relative; font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; color: #fff;
    background: radial-gradient(1200px 900px at 85% 0%, ${accent}55, transparent 60%), radial-gradient(900px 700px at 0% 100%, ${accent}33, transparent 60%), linear-gradient(180deg, #121c33 0%, #0b1220 100%); }
  .cap { position: absolute; left: 0; right: 0; top: 150px; text-align: center; padding: 0 70px; }
  h1 { font-size: 132px; line-height: 1.04; font-weight: 800; letter-spacing: -2px; }
  p { margin-top: 34px; font-size: 52px; line-height: 1.25; color: #aab6d0; font-weight: 500; }
  .phone { position: absolute; left: 190px; top: 660px; width: 940px; border-radius: 86px; overflow: hidden; border: 10px solid #27365a; box-shadow: 0 60px 140px rgba(0,0,0,0.55), 0 0 0 2px #3a4c78; }
  .phone img { display: block; width: 100%; }
</style>
<div class="cap"><h1>${title}</h1><p>${sub}</p></div>
<div class="phone"><img src="file://${RAW}/${name}.png"></div>`;

const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1320, height: 2868 }, deviceScaleFactor: 1 });
for (const shot of SHOTS) {
  const file = `${OUT}/${shot[0]}.html`;
  writeFileSync(file, html(shot));
  await page.goto(`file://${file}`);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${shot[0]}.png` });
  rmSync(file);
}
await browser.close();
