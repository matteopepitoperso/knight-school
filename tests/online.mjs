// Online play end to end: the REAL server (server/, in memory) and two or three browser players.
// Covers sign-up through the UI, a friend challenge, a full game to checkmate, a share code with a draw, an open seek
// with an abort, a resign, rating and history counted exactly once, the Apple and push bridge (mocked), and an
// unreachable server (calm message, bots still work).
import assert from "node:assert/strict";
import http from "node:http";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { main, suite, PHONE_SMALL } from "./lib.mjs";

const require = createRequire(import.meta.url);
const { openDb } = require("../server/src/db.js");
const { createApp } = require("../server/src/app.js");

const db = openDb(":memory:");
const pushes = [];
const { app, attach } = createApp({
  db,
  push: async (uid, text, data) => pushes.push({ uid, text, data }),
  appleVerify: async (token) => {
    if (!token.startsWith("ok:")) throw new Error("bad token");
    return { sub: token.slice(3), email: `${token.slice(3)}@privaterelay.appleid.com` };
  },
  authLimit: 1000,
});
const api = http.createServer(app);
attach(api);
await new Promise((ok) => api.listen(0, "127.0.0.1", ok));
const SERVER = `http://127.0.0.1:${api.address().port}`;
const deadPort = await new Promise((ok) => {
  const s = createServer();
  s.listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => ok(port));
  });
});

const point = (url) => `localStorage.setItem("ks-online-url", ${JSON.stringify(url)});`;
const NATIVE = `${point(SERVER)}
  window.__sent = [];
  window.webkit = { messageHandlers: { apple: { postMessage: (m) => window.__sent.push(["apple", m]) }, push: { postMessage: (m) => window.__sent.push(["push", m]) }, notify: { postMessage() {} }, haptic: { postMessage() {} }, cloud: { postMessage: async () => null } } };`;

const shots = process.env.ONLINE_SHOTS; // a folder: saves 375x667 screenshots for a visual check
const shot = (page, name) => (shots ? page.screenshot({ path: `${shots}/online-${name}.png` }) : null);
const wait = (page, fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout });
const state = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")));
const onlineGames = async (page) => (await state(page)).history.filter((h) => h.kind === "online");

main(suite("online", async (t) => {
  const tap = (page, sel) => t.tap(page, sel);
  const text = (page, sel) => page.$eval(sel, (el) => el.textContent);

  async function player(name, init = point(SERVER)) {
    const page = await t.newPage({ viewport: PHONE_SMALL, init });
    await t.onboard(page, "casual");
    await tap(page, '[data-view="play"]');
    await tap(page, "#onlineCard");
    return page;
  }
  async function register(page, name) {
    await page.waitForSelector("#olEmail");
    await page.fill("#olEmail", `${name}@example.com`);
    await page.fill("#olPassword", "password123");
    await page.fill("#olName", name);
    await tap(page, "#olAuthGo");
    await page.waitForSelector('#olList [data-act="new"]');
  }
  async function newGame(page, tab, color = "white") {
    await tap(page, '#olList [data-act="new"]');
    await page.waitForSelector("#olSheetPanel");
    await tap(page, `#olSheetPanel [data-act="tab"][data-value="${tab}"]`);
    await tap(page, `#olSheetPanel [data-act="color"][data-value="${color}"]`);
  }
  const openRow = async (page) => {
    await page.waitForSelector('#olList .ol-row[data-act="open"]');
    await page.$eval('#olList .ol-row[data-act="open"]', (el) => el.click());
    await page.waitForSelector("#ogBoard .sq");
  };
  // Back to the games list from wherever the player is (game screen, closed panel, or already there).
  const backToList = async (page) => {
    await page.evaluate(() => {
      const view = document.getElementById("onlineView");
      if (view.classList.contains("hidden")) document.getElementById("onlineCard").click();
      else if (!document.getElementById("olGame").classList.contains("hidden")) document.getElementById("olClose").click();
    });
    await page.waitForSelector("#olList:not(.hidden)");
  };
  async function move(page, from, to, count) {
    await wait(page, () => !document.getElementById("ogBoard").classList.contains("locked"));
    await tap(page, `#ogBoard [data-square="${from}"]`);
    await tap(page, `#ogBoard [data-square="${to}"]`);
    await wait(page, (n) => document.querySelectorAll("#ogMoves .mv-chip").length === n, count);
  }
  const chips = (page, n) => wait(page, (c) => document.querySelectorAll("#ogMoves .mv-chip").length === c, n);

  /* ---- sign up ---- */
  const a = await player("alice");
  assert.ok(await page_visible(a, "#olAuth"), "sign-in screen first");
  const privacy = await text(a, ".ol-privacy");
  assert.match(privacy, /email/i);
  assert.match(privacy, /username/i);
  assert.match(privacy, /moves/i);
  assert.match(privacy, /offline needs no account/i);
  await register(a, "alice");
  const b = await player("bobby");
  await register(b, "bobby");
  assert.equal((await a.evaluate(() => localStorage.getItem("ks-online-session"))).length, 64);

  /* ---- friend challenge, Scholar's mate ---- */
  await newGame(a, "friend", "white");
  await a.fill("#olSearch", "bob");
  await a.waitForSelector('#olResults [data-act="challenge"]');
  await tap(a, '#olResults [data-act="challenge"]');
  await b.waitForSelector('#olList [data-act="accept"]'); // arrives live over the WebSocket
  assert.equal(await b.$eval("#onlineBadge", (el) => el.textContent), "1", "badge counts the waiting challenge");
  await tap(b, '#olList [data-act="accept"]');
  await openRow(b);
  await openRow(a);
  assert.equal(await text(a, "#ogTurn"), "Your move");
  const play = [["e2", "e4"], ["e7", "e5"], ["f1", "c4"], ["b8", "c6"], ["d1", "h5"], ["g8", "f6"], ["h5", "f7"]];
  for (let i = 0; i < play.length; i++) await move(i % 2 ? b : a, play[i][0], play[i][1], i + 1);
  for (const p of [a, b]) await wait(p, () => document.getElementById("ogResult") && !document.getElementById("ogResult").classList.contains("hidden"));
  assert.match(await a.$eval("#ogResult", (el) => el.className), /win/);
  assert.match(await b.$eval("#ogResult", (el) => el.className), /loss/);
  let ea = await onlineGames(a);
  let eb = await onlineGames(b);
  assert.equal(ea.length, 1);
  assert.equal(eb.length, 1);
  assert.equal(ea[0].result, "win");
  assert.equal(ea[0].ratingAfter - ea[0].ratingBefore, 20, "equal ratings: K 40 gives +20");
  assert.equal(eb[0].ratingAfter - eb[0].ratingBefore, -20);
  assert.equal(ea[0].plies, 7);
  await shot(a, "game-won");
  await shot(b, "game-lost");
  assert.equal((await state(a)).play.rating, 1020);
  assert.ok(await page_visible(a, "#ogReview"), "review is offered");
  await a.reload();
  await a.waitForSelector(".tabbar");
  await tap(a, '[data-view="play"]');
  await tap(a, "#onlineCard");
  await a.waitForSelector('#olList .ol-row[data-act="open"]');
  assert.equal((await onlineGames(a)).length, 1, "reloading never counts the game again");
  assert.equal((await state(a)).play.games, 1);

  /* ---- share code, draw offer ---- */
  await newGame(a, "code", "black");
  await tap(a, '#olSheetPanel [data-act="mkcode"]');
  await a.waitForSelector("#olCodeOut .ol-code");
  const code = await text(a, "#olCodeOut .ol-code");
  await shot(a, "sheet-code");
  assert.match(code, /^[A-HJ-NP-Z2-9]{8}$/);
  await tap(a, '#olSheetPanel [data-act="sheet-close"]');
  await backToList(b);
  await tap(b, '#olList [data-act="new"]');
  await tap(b, '#olSheetPanel [data-act="tab"][data-value="seek"]');
  await b.fill("#olJoin", code.toLowerCase());
  await tap(b, '#olSheetPanel [data-act="preview"]');
  await b.waitForSelector('#olPreview [data-act="joinaccept"]');
  await tap(b, '#olPreview [data-act="joinaccept"]');
  await b.waitForSelector("#ogBoard .sq");
  assert.equal(await text(b, "#ogTurn"), "Your move", "A chose black, so B is White");
  await tap(b, "#ogDrawBtn");
  await backToList(a);
  await a.waitForSelector('#olList .ol-row[data-act="open"].turn, #olList [data-act="open"]');
  await a.$$eval('#olList [data-act="open"]', (rows) => rows.find((r) => r.textContent.includes("bobby") && !r.textContent.includes("Won")).click());
  await a.waitForSelector("#ogDraw:not(.hidden)");
  await tap(a, '#ogDraw [data-act="draw-accept"]');
  for (const p of [a, b]) await wait(p, () => document.getElementById("ogResult").className.includes("draw"));
  ea = await onlineGames(a);
  assert.equal(ea.length, 2);
  assert.equal(ea[0].result, "draw");
  assert.equal(ea[0].reason, "Draw agreed");
  assert.equal((await onlineGames(b)).length, 2);

  /* ---- open seek, abort (no rating change) ---- */
  await backToList(a);
  await newGame(a, "seek", "white");
  await tap(a, '#olSheetPanel [data-act="mkseek"]');
  await backToList(b);
  await tap(b, '#olList [data-act="new"]');
  await tap(b, '#olSheetPanel [data-act="tab"][data-value="seek"]');
  await b.waitForSelector('#olSeeks [data-act="seekaccept"]');
  await tap(b, '#olSeeks [data-act="seekaccept"]');
  await b.waitForSelector("#ogBoard .sq");
  const ratingBefore = (await state(b)).play.rating;
  await tap(b, "#ogAbort");
  await wait(b, () => document.getElementById("ogResult").textContent.includes("cancelled"));
  assert.equal((await onlineGames(b)).length, 2, "an aborted game is not counted");
  assert.equal((await state(b)).play.rating, ratingBefore);

  /* ---- resign ---- */
  await backToList(b);
  await newGame(b, "seek", "black");
  await tap(b, '#olSheetPanel [data-act="mkseek"]');
  await backToList(a);
  await tap(a, '#olList [data-act="new"]');
  await tap(a, '#olSheetPanel [data-act="tab"][data-value="seek"]');
  await a.waitForSelector('#olSeeks [data-act="seekaccept"]');
  await tap(a, '#olSeeks [data-act="seekaccept"]');
  await a.waitForSelector("#ogBoard .sq");
  await move(a, "e2", "e4", 1);
  await tap(a, "#ogResign");
  await wait(a, () => /(win|loss)/.test(document.getElementById("ogResult").className));
  ea = await onlineGames(a);
  assert.equal(ea.length, 3);
  assert.equal(ea[0].result, "loss");
  assert.equal(ea[0].reason, "You resigned");
  await wait(b, () => JSON.parse(localStorage.getItem("knight-school-v2")).history.filter((h) => h.kind === "online").length === 3);
  eb = await onlineGames(b);
  assert.equal(eb[0].result, "win");
  assert.equal(eb[0].reason, "Opponent resigned");

  /* ---- the iOS shell: Apple token, push hooks (mocked) ---- */
  const c = await player("carol", NATIVE);
  await c.waitForSelector('#olAuth [data-act="apple"]:not(.hidden)');
  await tap(c, '#olAuth [data-act="apple"]');
  assert.ok((await c.evaluate(() => window.__sent)).some(([h, m]) => h === "apple" && m === "signIn"));
  await c.evaluate(() => window.onAppleToken("ok:carolapple"));
  await c.waitForSelector("#olPick");
  await c.fill("#olPick", "carol_c");
  await tap(c, '#olNameForm button[type="submit"]');
  await c.waitForSelector('#olList [data-act="new"]');
  await c.evaluate(() => window.onPushToken("ab".repeat(32), "sandbox"));
  for (let i = 0; i < 50 && !db.prepare("SELECT 1 FROM devices").get(); i++) await new Promise((r) => setTimeout(r, 100));
  assert.equal(db.prepare("SELECT env FROM devices").get().env, "sandbox", "device token reaches the server");
  await backToList(a);
  await newGame(a, "friend", "white");
  await a.fill("#olSearch", "carol");
  await a.waitForSelector('#olResults [data-act="challenge"]');
  await shot(a, "sheet-friend");
  await tap(a, '#olResults [data-act="challenge"]');
  await c.waitForSelector('#olList [data-act="accept"]');
  await wait(c, () => window.__sent.some(([h, m]) => h === "push" && m.badge === 1));
  await tap(c, '#olList [data-act="accept"]');
  await wait(c, () => window.__sent.some(([h, m]) => h === "push" && m === "register"));
  const gameId = await c.evaluate(() => document.querySelector('#olList [data-act="open"]')?.dataset.id);
  assert.ok(gameId);
  await tap(c, "#olClose");
  await c.evaluate((id) => window.onOpenGame(id), gameId);
  await c.waitForSelector("#olGame:not(.hidden)");
  await shot(c, "game-start");
  assert.ok((await c.evaluate(() => window.__sent)).some(([h, m]) => h === "push" && m.openGame === gameId), "shell is told which game is open");

  /* ---- unreachable server: calm message, offline play intact ---- */
  const d = await player("offline", point(`http://127.0.0.1:${deadPort}`));
  await d.waitForSelector("#olEmail");
  await d.fill("#olEmail", "x@example.com");
  await d.fill("#olPassword", "password123");
  await tap(d, "#olAuthGo");
  await d.waitForSelector("#olAuthError:not(.hidden)");
  await shot(d, "offline");
  assert.match(await text(d, "#olAuthError"), /Playing against bots still works/);
  await tap(d, "#olClose");
  await d.waitForSelector("#onlineView.hidden", { state: "attached" });
  await d.waitForSelector(".bot-card", { state: "attached" });
  await d.$$eval(".bot-card", (n) => n[1].click());
  await tap(d, '#segColor [data-value="w"]');
  await tap(d, "#sheetStart");
  await wait(d, () => !document.getElementById("playResign").disabled);
  await tap(d, "#playResign");
  await wait(d, () => document.getElementById("playResult").textContent.trim().length > 0);
  assert.equal((await onlineGames(d)).length, 0);

  /* ---- layout at 375x667: no sideways scroll, tap targets of 44 ---- */
  await backToList(a);
  await shot(a, "list");
  for (const [name, page] of [["list", a]]) {
    await page.$eval("#onlineView", (el) => el.classList.remove("hidden"));
    const overflow = await page.evaluate(() => document.getElementById("onlineView").scrollWidth > window.innerWidth);
    assert.equal(overflow, false, `${name}: no horizontal overflow`);
  }
  const small = await a.$$eval("#onlineView button:not(.hidden)", (bs) => bs.filter((b) => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5)).map((b) => b.textContent.trim().slice(0, 20) + ":" + Math.round(b.getBoundingClientRect().width) + "x" + Math.round(b.getBoundingClientRect().height)));
  assert.deepEqual(small.filter((s) => !s.startsWith("Sign out") && !s.startsWith("Delete my")), [], "tap targets are at least 44 points");
}));

async function page_visible(page, sel) {
  return page.$eval(sel, (el) => !!el.offsetParent);
}
