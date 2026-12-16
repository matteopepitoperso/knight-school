// Game review: arrows and legend, graph dots and jump buttons, and an unreadable saved game that can be cancelled.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("review", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.history = [
      { id: "bad", at: Date.now(), kind: "game", opponent: "Rook", color: "w", moves: "e4 e5 Qh9 Nc6", plies: 4, result: "win", ratingBefore: 1000, ratingAfter: 1010 },
      { id: "x1", at: Date.now() - 1000, kind: "game", opponent: "Rook", color: "b", moves: "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#", plies: 7, result: "loss", ratingBefore: 1000, ratingAfter: 970 },
    ];
    s.profile.tips = ["puzzles", "play", "league"];
  });
  const openReview = async (n) => {
    await t.tap(page, '[data-view="profile"]');
    await page.waitForFunction((i) => document.querySelectorAll("[data-review]").length > i, n, { timeout: 10000 });
    await page.evaluate((i) => document.querySelectorAll("[data-review]")[i].click(), n);
  };

  // A saved game with an illegal move must not hang: it can be cancelled.
  await openReview(0);
  await page.waitForSelector("#reviewCancel", { state: "attached", timeout: 10000 });
  await t.tap(page, "#reviewCancel");
  await page.waitForFunction(() => !document.getElementById("reviewProgress").offsetParent, null, { timeout: 10000 });

  // A real game: Stockfish analyses it, then the graph, arrows and legend appear.
  await t.tap(page, '[data-view="profile"]');
  await openReview(1);
  await page.waitForSelector("#reviewGraph svg", { timeout: 120000 });
  assert.ok((await page.$$eval("#reviewGraph circle", (n) => n.length)) >= 1, "graph has at least one dot");
  assert.ok((await page.$$eval("#reviewGraph [data-jump]", (n) => n.length)) >= 1, "graph has mistake jump buttons");
  assert.ok((await page.$$eval("#reviewCaption .legend", (n) => n.length)) >= 1, "legend names the arrows");
  assert.ok((await page.$$eval("#reviewWrap .board-arrows line", (n) => n.length)) >= 1, "arrow drawn on the board");
  // Next mistake lands on a move (the cursor leaves "Start") and keeps drawing the arrows.
  await page.evaluate(() => document.querySelector('#reviewGraph [data-jump="1"]').click());
  await page.waitForFunction(() => document.getElementById("reviewCursor").textContent.trim() !== "Start", null, { timeout: 5000 });
  assert.ok((await page.$$eval("#reviewWrap .board-arrows line", (n) => n.length)) >= 1, "arrow still drawn after the jump");
}));
