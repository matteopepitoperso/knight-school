// Bundled build smoke test (what ships in the iOS app): builds App/Web with scripts/sync-web.sh, serves it,
// and checks the splash goes away, few script requests happen, a Stockfish opponent answers and a lesson opens.
// Slow (copies the web app and bundles it), so it only runs in `npm run test:full`.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { ROOT, main, suite } from "./lib.mjs";

const build = spawnSync("nice", ["-n", "10", "zsh", "scripts/sync-web.sh"], { cwd: ROOT, encoding: "utf8" });
if (build.status !== 0) {
  console.log(`FAIL bundle: scripts/sync-web.sh failed\n  ${(build.stderr || build.stdout).split("\n").slice(-4).join("\n  ")}`);
  process.exit(1);
}

main(suite("bundle", async (t) => {
  const page = await t.newPage({ viewport: { width: 375, height: 667 } });
  const requests = [];
  page.on("request", (q) => requests.push(q.url().replace(t.url, "")));
  await page.goto(t.url);
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64, null, { timeout: 60000 });
  await page.waitForFunction(() => !document.getElementById("splash"), null, { timeout: 10000 });
  const scripts = requests.filter((u) => u.endsWith(".js") && !u.includes("engine") && !u.includes("stockfish"));
  assert.ok(scripts.some((u) => u.includes("app.bundle.js")), "page loads the bundle");
  assert.ok(scripts.length <= 4, `few script requests (${scripts.length}): ${scripts.join(", ")}`);

  await t.onboard(page, "casual");
  // Stockfish plays White against us: the engine workers load from the bundle's folder
  await t.tap(page, '[data-view="play"]');
  await page.waitForSelector(".bot-card", { state: "attached" });
  await page.$$eval(".bot-card", (n) => [...n].find((c) => c.textContent.includes("Ilya")).click());
  await t.tap(page, '#segColor [data-value="b"]');
  await t.tap(page, "#sheetStart");
  await page.waitForFunction(() => document.querySelectorAll("#playMoves .mv-chip").length >= 1, null, { timeout: 30000 });

  // a lesson opens
  await t.tap(page, '[data-view="learn"]');
  await t.tap(page, "#learnContinue");
  await page.waitForSelector("#lessonBoard .sq, #lessonPrompt", { state: "attached", timeout: 15000 });
}, { root: join(ROOT, "App/Web") }));
