// Shared helpers for the browser tests: dev server, headless Chromium, onboarding, tap.
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { createServer } from "node:net";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const KEY = "knight-school-v2";
export const PHONE_SMALL = { width: 375, height: 667 };
export const PHONE_LARGE = { width: 440, height: 956 };

// PLAYWRIGHT_CHROMIUM wins; otherwise the newest cached headless shell.
function chromiumPath() {
  if (process.env.PLAYWRIGHT_CHROMIUM) return process.env.PLAYWRIGHT_CHROMIUM;
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || join(homedir(), "Library/Caches/ms-playwright");
  if (!existsSync(cache)) return null;
  const dirs = readdirSync(cache)
    .filter((d) => /^chromium_headless_shell-\d+$/.test(d))
    .sort((a, b) => Number(b.split("-").pop()) - Number(a.split("-").pop()));
  for (const dir of dirs) {
    for (const inner of readdirSync(join(cache, dir))) {
      for (const bin of ["headless_shell", "chrome-headless-shell"]) {
        const exe = join(cache, dir, inner, bin);
        if (existsSync(exe)) return exe;
      }
    }
  }
  return null;
}

function freePort() {
  return new Promise((ok, fail) => {
    const server = createServer();
    server.on("error", fail);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => ok(port));
    });
  });
}

async function startServer(root) {
  const port = await freePort();
  const child = spawn("nice", ["-n", "10", process.execPath, join(ROOT, "tools/serve.mjs")], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  const url = `http://localhost:${port}/`;
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(url)).ok) return { url, stop: () => child.kill() };
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  child.kill();
  throw new Error("dev server did not start");
}

/**
 * Runs one test file: starts the server and a browser, runs body(t), prints PASS or FAIL, returns 0 or 1.
 * t = { url, browser, newPage(opts), onboard(page, level), tap(page, sel), seed(page, patch) }
 * An uncaught page error in a page made with t.newPage fails the test.
 */
export async function suite(name, body, { root = ROOT } = {}) {
  const t0 = Date.now();
  let server;
  let browser;
  const pageErrors = [];
  try {
    server = await startServer(root);
    const executablePath = chromiumPath();
    if (!executablePath) throw new Error("no Chromium found: run `npx playwright-core install chromium-headless-shell` or set PLAYWRIGHT_CHROMIUM=/path/to/headless_shell");
    browser = await chromium.launch({ executablePath });
    const t = {
      url: server.url,
      browser,
      async newPage({ viewport = PHONE_LARGE, native = false, init } = {}) {
        const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
        if (native) await ctx.addInitScript(() => { const h = () => ({ postMessage: () => {} }); window.webkit = { messageHandlers: { apple: h(), notify: h(), haptic: h(), cloud: { postMessage: async () => null } } }; });
        if (init) await ctx.addInitScript(init);
        const page = await ctx.newPage();
        page.on("pageerror", (e) => pageErrors.push(e.message.slice(0, 200)));
        page.on("dialog", (d) => d.accept());
        return page;
      },
      // Playwright's click often says "not visible" on this layout, so click through the DOM.
      tap: (page, sel) => page.$eval(sel, (el) => el.click()),
      // Opens the app and answers the level question. Resolves when the tab bar is usable.
      async onboard(page, level = "casual") {
        await page.goto(server.url);
        await page.waitForSelector(`.choice[data-level="${level}"]`, { state: "attached", timeout: 60000 });
        await t.tap(page, `.choice[data-level="${level}"]`);
        await t.tap(page, "#onboardGo");
        await page.waitForFunction(() => !document.getElementById("learnHome").classList.contains("hidden"), null, { timeout: 30000 });
      },
      // Edits the saved state in the page (patch is a function of the state, no outer variables) and reloads.
      async seed(page, patch) {
        await page.evaluate(`(() => { const k = ${JSON.stringify(KEY)}; const s = JSON.parse(localStorage.getItem(k)); (${patch})(s); localStorage.setItem(k, JSON.stringify(s)); })()`);
        await page.reload();
        await page.waitForSelector(".tabbar", { timeout: 60000 });
      },
    };
    await body(t);
    if (pageErrors.length) throw new Error(`page errors: ${pageErrors.join(" | ")}`);
    console.log(`PASS ${name} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
    return 0;
  } catch (error) {
    if (process.env.DEBUG) console.log(error.stack);
    console.log(`FAIL ${name}: ${String(error.message || error).split("\n").slice(0, 6).join("\n  ")}`);
    return 1;
  } finally {
    await browser?.close().catch(() => {});
    server?.stop();
  }
}

/** Entry point of a test file: exits the process with the suite result. */
export async function main(promise) {
  process.exit(await promise);
}
