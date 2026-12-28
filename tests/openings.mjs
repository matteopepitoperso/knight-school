// Opening trainer: lines from your games, the engine's verdict, and practice on the moves it did not like.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";


main(suite("openings", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => {
    const ITALIAN = "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4";
    const BAD = "e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bc5"; // the early queen costs ground
    s.profile.tips = ["puzzles", "play", "league"];
    const g = (id, moves, result) => ({ id, at: Date.now() - Number(id.slice(1)) * 1e6, kind: "game", opponent: "Rook", color: "w", moves, plies: moves.split(" ").length, result, ratingBefore: 1000, ratingAfter: 1000 });
    s.history = [g("g1", ITALIAN, "win"), g("g2", ITALIAN, "win"), g("g3", ITALIAN + " cxd4", "loss"), g("g4", BAD, "loss")];
  });
  const lines = await page.evaluate(async () => { const { topLines } = await import("/js/openings.js"); return topLines(JSON.parse(localStorage.getItem("knight-school-v2")).history).map((l) => ({ name: l.name, games: l.games, wins: l.wins })); });
  assert.equal(lines[0].name, "Italian Game");
  assert.equal(lines[0].games, 3, "three games share the Italian line");
  assert.equal(lines[0].wins, 2);

  await page.evaluate(() => document.querySelector('[data-view="learn"]').click());
  await page.waitForSelector('[data-today="openings"]', { timeout: 5000 });
  await page.evaluate(() => document.querySelector('[data-today="openings"]').click());
  await page.waitForSelector("#openList [data-line]", { timeout: 5000 });
  assert.ok((await page.$$eval("#openList [data-line]", (n) => n.length)) >= 2, "your lines are listed");

  // The early-queen line: the engine flags a move and offers practice.
  const index = await page.$$eval("#openList [data-line]", (rows) => rows.findIndex((r) => /Open Game|King's Pawn/.test(r.textContent)));
  await page.evaluate((i) => document.querySelectorAll("#openList [data-line]")[i >= 0 ? i : 1].click(), index);
  await page.waitForFunction(() => !!document.querySelector("#openDetail .rc-text"), null, { timeout: 90000 });
  const text = await page.textContent("#openDetail");
  assert.match(text, /engine/i);
}));
