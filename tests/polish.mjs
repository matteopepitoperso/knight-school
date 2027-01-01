// History shows the opponent's level and filters by games or puzzles; a puzzle can be restarted without touching the rating;
// game mistakes can be practised by kind.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("polish", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.profile.tips = ["puzzles", "play", "league"];
    const g = (id, kind, extra) => ({ id, at: Date.now() - Number(id.slice(1)) * 1e6, kind, opponent: kind === "puzzle" ? "Puzzle 1130" : "Rook", color: "w", moves: "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6", plies: 8, result: kind === "puzzle" ? "solved" : "win", ratingBefore: 962, ratingAfter: 970, ...extra });
    s.history = [g("g1", "league", { opponentRating: 950, level: 4 }), g("g2", "puzzle", {}), g("g3", "play", { opponentRating: 1020, level: "adaptive" })];
    s.gameMistakes = [
      { id: "b1", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", best: "g1f3", bestSan: "Nf3", score: 20, played: "Qh5", playedFrom: "d1", playedTo: "h5", grade: "blunder", loss: 400, why: "x", color: "w", at: Date.now() },
      { id: "s1", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", best: "g1f3", bestSan: "Nf3", score: 20, played: "d3", playedFrom: "d2", playedTo: "d3", grade: "inaccuracy", loss: 70, why: "y", color: "w", at: Date.now() - 5 },
    ];
  });
  // History: opponent level, then the filter.
  await page.evaluate(() => document.querySelector('[data-view="profile"]').click());
  await page.evaluate(() => document.querySelector('[data-seg="history"]').click());
  const rows = () => page.$$eval("#historyList .history-item", (n) => n.map((r) => r.textContent.replace(/\s+/g, " ").trim()));
  let all = await rows();
  assert.equal(all.length, 3);
  assert.match(all[0], /Rook 950/, "the opponent's level at the time shows");
  assert.match(all[2], /~1020/, "an adaptive opponent shows with a tilde");
  assert.match(all[0], /you 962/, "and yours");
  await page.evaluate(() => document.querySelector('#historyFilter [data-k="puzzle"]').click());
  assert.equal((await rows()).length, 1, "puzzles only");
  await page.evaluate(() => document.querySelector('#historyFilter [data-k="game"]').click());
  assert.equal((await rows()).length, 2, "games only");

  // Mistakes by kind.
  await page.evaluate(() => document.querySelector('[data-view="learn"]').click());
  await page.evaluate(() => document.getElementById("courseToggle").click());
  await page.evaluate(() => document.querySelector(".own-games").click());
  assert.equal(await page.$$eval("#mistakesList [data-kind]", (n) => n.length), 4);
  assert.equal(await page.$eval('#mistakesList [data-kind="mistake"]', (b) => b.disabled), true, "a kind with nothing in it is greyed out");
  await page.evaluate(() => document.querySelector('#mistakesList [data-kind="blunder"]').click());
  await page.waitForFunction(() => !document.getElementById("reviewView").classList.contains("hidden"), null, { timeout: 8000 });
  await page.evaluate(() => document.getElementById("reviewClose").click());

  // Restart a puzzle: same puzzle, same rating.
  await page.evaluate(() => document.querySelector('[data-view="puzzles"]').click());
  await page.waitForTimeout(600);
  const rating = () => page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).puzzles.rating);
  const fen = () => page.$$eval("#board .sq", (s) => s.map((q) => q.dataset.square + (q.querySelector("img")?.className || "")).join(","));
  const start = await fen();
  await page.evaluate(() => document.getElementById("revealBtn").click());
  await page.waitForTimeout(3000); // showing the solution is a miss and costs rating; only the restart must not
  const before = await rating();
  await page.evaluate(() => document.getElementById("retryBtn").click());
  await page.waitForTimeout(500);
  assert.equal(await fen(), start, "the puzzle is back at its start");
  assert.equal(await rating(), before, "restarting never moves your rating");

  // Leaving a lesson that was started from "Up next" lands on that chapter's list of lessons, not the Learn home.
  await page.evaluate(() => document.querySelector('[data-view="learn"]').click());
  await page.waitForTimeout(500);
  await page.evaluate(() => document.getElementById("learnContinue").click());
  await page.waitForSelector("#lessonView:not(.hidden)");
  await page.evaluate(() => document.getElementById("lessonClose").click());
  await page.waitForTimeout(500);
  assert.equal(await page.$eval("#chapterView", (e) => !e.classList.contains("hidden")), true, "back on the chapter's lesson list");

  // Profile: the XP you have and what each level needs.
  await page.evaluate(() => document.querySelector('[data-view="profile"]').click());
  await page.waitForTimeout(400);
  const xpText = await page.evaluate(() => document.getElementById("levelCard").textContent.replace(/\s+/g, " "));
  assert.match(xpText, /\d[\d,]* XP to go|Top level|Every board is yours/, "XP still to go is shown");
  assert.match(xpText, /150 XP/, "each level shows its XP");
  assert.match(xpText, /6,000 XP/, "and the top level too");
}));
