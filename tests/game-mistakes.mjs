// Mistakes from reviewed games come back as a short lesson in the Learn tab, and leave the list once practised.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("game-mistakes", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    s.gameMistakes = [
      // Black to move after 1.e4 e5 2.Qh5 Nc6 3.Bc4: Nf6?? loses to Qxf7#. g6 is the best answer.
      { id: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b", fen: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", best: "g7g6", bestSan: "g6", played: "Nf6", grade: "blunder", loss: 900, why: "After Nf6, Qxf7# is checkmate.", better: "g6: it deals with the threat to your pawn on f7.", idea: "Your king is in danger after your move.", color: "b", opponent: "Rook", at: Date.now() },
    ];
    s.profile.tips = ["puzzles", "play", "league"];
  });
  await t.tap(page, '[data-view="learn"]');
  await page.waitForSelector("#learnMistakes:not(.hidden)", { timeout: 10000 });
  assert.match(await page.textContent("#learnMistakes"), /1 mistake from your games/);
  await t.tap(page, "#learnMistakes");
  await page.waitForSelector("#lessonBoard .sq", { state: "attached", timeout: 10000 });
  await page.waitForFunction(() => /better move/i.test(document.getElementById("lessonSay").textContent));
  await t.tap(page, '#lessonBoard [data-square="g7"]');
  await t.tap(page, '#lessonBoard [data-square="g6"]');
  await page.waitForSelector("#lessonFoot.good", { timeout: 10000 });
  await t.tap(page, "#lessonAction");
  await page.waitForSelector("#lessonDone:not(.hidden)", { timeout: 5000 });
  await t.tap(page, "#doneBack");
  const left = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).gameMistakes.length);
  assert.equal(left, 0, "a practised mistake leaves the list");
  assert.equal(await page.evaluate(() => document.getElementById("learnMistakes").classList.contains("hidden")), true, "the practice row disappears when the list is empty");
}));
