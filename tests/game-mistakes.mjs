// Mistakes from reviewed games come back as puzzles that continue: find the move, play on, next one. Fixed ones leave the list.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("game-mistakes", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.history = [{ id: "g1", at: Date.now(), kind: "game", opponent: "Rook", color: "b", moves: "e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#", plies: 7, result: "loss", ratingBefore: 1000, ratingAfter: 970 }];
    s.gameMistakes = [
      // Black to move after 1.e4 e5 2.Qh5 Nc6 3.Bc4: Nf6?? loses to Qxf7#. g6 is a good answer.
      { id: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq -", fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", best: "g7g6", bestSan: "g6", score: 80, played: "Nf6", playedFrom: "g8", playedTo: "f6", grade: "blunder", loss: 900, why: "After Nf6, Qxf7# is checkmate.", better: "g6: it deals with the threat to your pawn on f7.", idea: "Your king is in danger after your move.", color: "b", opponent: "Rook", at: Date.now() },
    ];
    s.profile.tips = ["puzzles", "play", "league"];
  });

  // Where to find it: the Learn tab, the Play screen next to your last game, and your Profile numbers.
  await t.tap(page, '[data-view="play"]');
  await page.waitForSelector("#lastGame .lg-practise", { timeout: 10000 });
  await t.tap(page, '[data-view="profile"]');
  await page.waitForSelector("#gsPractise", { timeout: 10000 });
  await t.tap(page, '[data-view="learn"]');
  await page.waitForSelector("#learnMistakes:not(.hidden)", { timeout: 10000 });
  assert.match(await page.textContent("#learnMistakes"), /1 mistake from your games/);

  await t.tap(page, "#learnMistakes");
  await page.waitForSelector("#reviewView:not(.hidden)", { timeout: 10000 });
  assert.match(await page.textContent("#reviewTitleText"), /Practise your mistakes/);
  await page.waitForFunction(() => /Find a better move than Nf6/i.test(document.getElementById("reviewCard").textContent));
  const sq = (s) => t.tap(page, `#reviewBoard [data-square="${s}"]`);
  await sq("g7"); await sq("g6");
  await page.waitForFunction(() => /Yes!/.test(document.getElementById("reviewCard").textContent), null, { timeout: 20000 });

  // The puzzle continues: play on from the better move against the engine.
  await t.tap(page, '#reviewCard [data-act="playon"]');
  await page.waitForFunction(() => /Playing on with g6 instead of Nf6/i.test(document.getElementById("reviewCard").textContent), null, { timeout: 10000 });
  await page.waitForFunction(() => !document.getElementById("reviewCard").textContent.includes("Thinking"), null, { timeout: 20000 });
  assert.match(await page.textContent('#reviewCard [data-act="back"]'), /Finish/);
  await t.tap(page, '#reviewCard [data-act="back"]');
  await page.waitForFunction(() => document.getElementById("reviewView").classList.contains("hidden"), null, { timeout: 5000 });

  const left = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).gameMistakes.length);
  assert.equal(left, 0, "a fixed mistake leaves the list");
  const remembered = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).fixedMistakes.length);
  assert.equal(remembered, 1, "a fixed mistake is remembered, so reviewing the game again cannot bring it back or pay twice");
  assert.equal(await page.evaluate(() => document.getElementById("learnMistakes").classList.contains("hidden")), true, "the practice row disappears when the list is empty");
}));
