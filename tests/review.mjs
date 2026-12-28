// Game review: full screen with nothing to scroll, slips at the top, a navigation row that never moves,
// real explanations, "try a better move", play on from there, and a clear way out. Also: an unreadable saved game.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("review", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.history = [
      { id: "bad", at: Date.now(), kind: "game", opponent: "Rook", color: "w", moves: "Qh9 e5 Nc6 d4", plies: 4, result: "win", ratingBefore: 1000, ratingAfter: 1010 },
      { id: "x1", at: Date.now() - 1000, kind: "game", opponent: "Rook", color: "b", moves: "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#", plies: 7, result: "loss", ratingBefore: 1000, ratingAfter: 970 },
    ];
    s.profile.tips = ["puzzles", "play", "league"];
  });
  const openReview = async (n) => {
    await t.tap(page, '[data-view="profile"]');
    await page.waitForFunction((i) => document.querySelectorAll("[data-review]").length > i, n, { timeout: 10000 });
    await page.evaluate((i) => document.querySelectorAll("[data-review]")[i].click(), n);
  };
  const visible = (sel) => page.evaluate((s) => { const e = document.querySelector(s); return !!e && !e.classList.contains("hidden") && e.getBoundingClientRect().width > 0; }, sel);

  // A saved game with an illegal move must not hang: it says so and can be closed.
  await openReview(0);
  await page.waitForFunction(() => /could not be read/i.test(document.getElementById("reviewProgressText").textContent), null, { timeout: 10000 });
  await t.tap(page, "#reviewClose");
  await page.waitForFunction(() => document.getElementById("reviewView").classList.contains("hidden"), null, { timeout: 5000 });

  // A real game: Stockfish analyses it, then the slips, the timeline and an explanation appear.
  await openReview(1);
  await page.waitForSelector("#reviewChips:not(.hidden)", { timeout: 120000 });
  await page.waitForSelector("#reviewGraph svg", { timeout: 5000 });
  assert.ok((await page.$$eval("#reviewChips [data-jump]:not([disabled])", (n) => n.length)) >= 1, "at least one kind of slip is counted");
  const text = await page.textContent("#reviewCard");
  assert.match(text, /checkmate/i, `the blunder is explained in words, not just pawns: ${text}`);
  assert.doesNotMatch(text, /pawns of advantage|lost about/i, "no bare pawn counts");

  // The blunder is kept for practice in the Learn tab.
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).gameMistakes.map((m) => ({ played: m.played, best: m.bestSan })));
  assert.ok(kept.some((m) => m.played === "Nf6"), `the blunder is kept for practice: ${JSON.stringify(kept)}`);

  // Nothing scrolls, and the board is fully above the explanation and the buttons.
  const fits = () => page.evaluate(() => {
    const b = document.getElementById("reviewBoard").getBoundingClientRect();
    const c = document.getElementById("reviewCard").getBoundingClientRect();
    const n = document.getElementById("reviewNext").getBoundingClientRect();
    return { noScroll: document.getElementById("reviewView").scrollHeight <= document.getElementById("reviewView").clientHeight + 1 && getComputedStyle(document.body).overflow === "hidden", boardAboveCard: b.bottom <= c.top + 1, navInside: n.bottom <= window.innerHeight + 1, boardW: Math.round(b.width) };
  });
  let f = await fits();
  assert.ok(f.noScroll && f.boardAboveCard && f.navInside, `review fits the screen: ${JSON.stringify(f)}`);

  // Stepping through the game never moves the buttons or the card, whatever the text says.
  const geo = () => page.evaluate(() => ["reviewPrev", "reviewNext", "reviewCursor", "reviewCard", "reviewBoard"].map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return [id, Math.round(r.top * 10) / 10, Math.round(r.height * 10) / 10]; }));
  await page.evaluate(() => document.getElementById("reviewPrev").click());
  await page.evaluate(() => { for (let i = 0; i < 8; i += 1) document.getElementById("reviewPrev").click(); });
  const base = await geo();
  for (let i = 0; i < 8; i += 1) {
    await page.evaluate(() => document.getElementById("reviewNext").click());
    assert.deepEqual(await geo(), base, `layout is the same after step ${i + 1}`);
  }

  // The better move is shown at once, with its reason, and there are no buttons: the board is the way in.
  await page.evaluate(() => document.querySelector('#reviewChips [data-jump="blunder"]').click());
  assert.match(await page.textContent("#reviewCard"), /Better:/, "the better move is named on the slip");
  assert.ok((await page.$$eval("#reviewBoard .board-arrows line, #reviewBoard .board-arrows path", (n) => n.length)) >= 2, "both arrows are drawn: your move and the better one");
  assert.deepEqual(await page.$$eval("#reviewCard button", (n) => n.map((b) => b.dataset.act)), ["deeper"], "a mistake card has only Go deeper: the board is the way to fix it");
  assert.match(await page.textContent("#reviewCard .rc-status"), /ahead|behind|even|mat/i, "one status word says who is ahead");
  assert.equal(await page.$eval("#reviewCard", (c) => ["warn", "bad"].includes(c.dataset.tone)), true, "the panel is tinted by how bad the slip was");

  // Go deeper: the numbers and the engine line, and back.
  await page.evaluate(() => document.querySelector('#reviewCard [data-act="deeper"]').click());
  const deep = await page.textContent("#reviewCard");
  assert.match(deep, /Evaluation/); assert.match(deep, /Best/); assert.match(deep, /Engine line/);
  await page.evaluate(() => document.querySelector('#reviewCard [data-act="deeper"]').click());
  assert.match(await page.textContent("#reviewCard"), /Better:/, "Back returns to the explanation");

  // The big button walks the highlights, then ends the game, then closes.
  const label = () => page.textContent("#reviewCursor");
  assert.match(await label(), /Next highlight|Finish/);
  for (let i = 0; i < 12 && /Next highlight/.test(await label()); i += 1) await page.evaluate(() => document.getElementById("reviewCursor").click());
  assert.match(await label(), /Finish/);
  await page.evaluate(() => document.getElementById("reviewCursor").click());
  assert.match(await page.textContent("#reviewCard"), /That one got away|Nice win|Game over/);
  assert.match(await label(), /Done/);
  await page.evaluate(() => document.querySelector('#reviewChips [data-jump="blunder"]').click());

  // Move a piece on the board: the game carries on from there against the engine.
  const sq = (q) => t.tap(page, `#reviewBoard [data-square="${q}"]`);
  await sq("g7"); await sq("g6"); // stops the mate
  await page.waitForFunction(() => /Playing on/i.test(document.getElementById("reviewCard").textContent), null, { timeout: 20000 });
  await page.waitForFunction(() => !document.getElementById("reviewCard").textContent.includes("Thinking"), null, { timeout: 20000 });
  // After the engine's reply an arrow shows what you should play next (it is never played for you).
  await page.waitForFunction(() => document.querySelectorAll("#reviewBoard .board-arrows line, #reviewBoard .board-arrows path").length >= 1, null, { timeout: 10000 });
  // Keep playing: the eval bar follows this position and the game goes on.
  const barBefore = await page.$eval("#reviewEvalFill", (e) => e.style.height);
  await sq("a7"); await sq("a6");
  await page.waitForFunction(() => !document.getElementById("reviewCard").textContent.includes("Thinking") && document.querySelectorAll("#reviewBoard .board-arrows line, #reviewBoard .board-arrows path").length >= 1, null, { timeout: 20000 });
  assert.ok(typeof barBefore === "string" && barBefore.endsWith("%"), "the eval bar shows a value");
  f = await fits();
  assert.ok(f.noScroll && f.boardAboveCard, "still fits after playing on");
  await t.tap(page, '#reviewCard [data-act="back"]');
  await page.waitForFunction(() => /Better:/i.test(document.getElementById("reviewCard").textContent));

  // A clear way out.
  await t.tap(page, "#reviewClose");
  await page.waitForFunction(() => document.getElementById("reviewView").classList.contains("hidden"));
  assert.equal(await visible("#view-profile"), true, "closing the review returns to where it was opened from");
}));
