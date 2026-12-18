# Regression suite

Headless-browser robots plus the node checks. Run from the repo root after `npm install`.

```
npm test              # fast, about 20 seconds
npm run test:full     # adds validators, every lesson chapter and the bundled build (a few minutes)
node tests/run.mjs review layout   # only some tests (names below)
node tests/puzzles.mjs             # one file on its own
```

Each file prints `PASS name` or `FAIL name: reason` and exits 0 or 1. Each starts its own dev server
(`PORT=<free port> node tools/serve.mjs`) and one headless Chromium, so nothing needs to be running.

## Browser

Only `playwright-core` is installed (no browser download). The runner looks for Playwright's cached headless shell in
`~/Library/Caches/ms-playwright` (or `PLAYWRIGHT_BROWSERS_PATH`). To use another one:
`PLAYWRIGHT_CHROMIUM=/path/to/headless_shell npm test`. If none is found the message tells you how to install it:
`npx playwright-core install chromium-headless-shell`.

## What each test covers

| Test | Covers |
|---|---|
| `merge` (`tools/test-merge.mjs`) | Cross-device save merge never loses progress |
| `puzzles` | Wrong move is answered and taken back, hint square shows, profile name persists |
| `lessons` | Plays real lessons through the UI (first lesson of c1 and c3; `--all`: first, middle, last of each chapter) |
| `review` | Game review: arrows, legend, graph dots, mistake jump, an unreadable game can be cancelled |
| `layout` | 375x667: welcome, onboarding, lesson footer vs board, jump button, tap targets, text scale 1.3 |
| `xp-and-daily` | Header, daily puzzle identical across sessions and marked done, resign and rematch, goal and haptics |
| `weak-spots` | 1 and 2 star lessons: practice button and weak markers |
| `low-power` | No evaluation bar when `window.__lowPower` is set |
| `theme-picker` | Focus button, grouped sheet, picking a theme, homework option |
| `online` | Real server in memory, 3 players through the UI: sign-up, challenge, mate, share code, draw, open seek, abort, resign, rating once, Apple and push mock, offline message |
| `server` (full) | `server/test/api.test.js`, the API tests |
| `bundle` (full) | `scripts/sync-web.sh` build in `App/Web`: splash, one bundle, Stockfish answers, a lesson opens |
| `validate c1..c6` (full) | `tools/academy-validate.mjs` on every chapter |

## Adding a test

Create `tests/<area>.mjs`, add one line to `jobs` in `tests/run.mjs`:

```js
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("my-area", async (t) => {
  const page = await t.newPage();          // 440x956 phone; { viewport: PHONE_SMALL } for 375x667
  await t.onboard(page, "casual");         // answers the level question
  await t.tap(page, '[data-view="puzzles"]');
  await page.waitForSelector("#board .sq");
  assert.ok(await page.isVisible("#prompt"));
}));
```

Rules that keep it stable: wait for a specific element or state (`waitForFunction`, `waitForSelector`), never a fixed
sleep; use `t.tap(page, sel)` instead of `page.click` (Playwright often reports "not visible"); seed state with
`t.seed(page, (s) => { s.academy.xp = 80; })` (the saved state lives in `localStorage` key `knight-school-v2`); assert
classes, counts, geometry and saved state, not sentences. An uncaught page error fails the test automatically.
