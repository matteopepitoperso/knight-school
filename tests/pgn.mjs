// PGN: paste a game from another app and review it; export round-trips; bad text is explained.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

const PGN = `[Event "Casual"]
[White "Rival99"]
[Black "Matteo"]
[Result "0-1"]

1. e4 e5 2. Nf3 {a comment} Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7 7. Qf3+ Ke6 0-1`;

main(suite("pgn", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.seed(page, (s) => { s.profile.name = "Matteo"; s.profile.tips = ["puzzles", "play", "league"]; });
  await t.tap(page, '[data-view="profile"]');
  await page.evaluate(() => document.querySelector('[data-seg="history"]').click());
  await t.tap(page, "#pgnImportOpen");

  // Nonsense is explained, not swallowed.
  await page.fill("#pgnText", "hello there");
  await t.tap(page, "#pgnGo");
  assert.match(await page.textContent("#pgnMsg"), /does not look like a chess game/i);

  // A real game with comments: the side comes from the player name, it opens in the review and is saved as imported.
  await page.fill("#pgnText", PGN);
  await t.tap(page, "#pgnGo");
  await page.waitForFunction(() => !document.getElementById("reviewView").classList.contains("hidden"), null, { timeout: 10000 });
  assert.match(await page.textContent("#reviewSub"), /Rival99/);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("knight-school-v2")).history[0]);
  assert.equal(saved.imported, true);
  assert.equal(saved.color, "b");
  assert.equal(saved.result, "win");
  assert.equal(saved.plies, 14);
  await t.tap(page, "#reviewClose");

  // Imported games stay out of your record.
  const stats = await page.textContent("#gameStats");
  assert.doesNotMatch(stats, /Played\s*1\b/);

  // Names that do not match ask which side you were.
  await t.tap(page, "#pgnImportOpen");
  await page.fill("#pgnText", PGN.replace("Matteo", "Someone Else"));
  await t.tap(page, "#pgnGo");
  assert.equal(await page.$eval("#pgnSide", (e) => e.classList.contains("hidden")), false, "asks which side you played");
  await t.tap(page, '#pgnSide [data-side="w"]');
  await t.tap(page, "#pgnGo");
  await page.waitForFunction(() => !document.getElementById("reviewView").classList.contains("hidden"), null, { timeout: 10000 });
  assert.match(await page.textContent("#reviewSub"), /Someone Else/);

  // Export with a filter: wins only.
  await page.evaluate(() => document.querySelector('[data-seg="history"]').click());
  await t.tap(page, "#pgnExportOpen");
  await page.evaluate(() => document.querySelector('#pgnFilters [data-f="win"]').click());
  assert.match(await page.textContent("#pgnOutCount"), /\d+ games? selected|No games/);
  await page.evaluate(() => document.getElementById("pgnOutClose").click());

  // Export and import agree.
  const round = await page.evaluate(async () => {
    const { toPgn, parsePgn } = await import("/js/pgn.js");
    const text = toPgn({ moves: ["e4", "e5", "Nf3"], color: "w", opponent: "Rook", result: "win", player: "Matteo" });
    return { text, parsed: parsePgn(text) };
  });
  assert.match(round.text, /\[White "Matteo"\]/);
  assert.deepEqual(round.parsed.moves, ["e4", "e5", "Nf3"]);

  // Both ratings travel with the game, on the right side.
  const rated = await page.evaluate(async () => {
    const { toPgn } = await import("/js/pgn.js");
    return {
      asWhite: toPgn({ moves: ["d4", "d5"], color: "w", opponent: "Mira", result: "win", player: "Matteo", opponentRating: 1180, ratingBefore: 1012 }),
      asBlack: toPgn({ moves: ["d4", "d5"], color: "b", opponent: "Mira", result: "loss", player: "Matteo", opponentRating: 1180, ratingBefore: 1012 }),
      unknown: toPgn({ moves: ["d4", "d5"], color: "w", opponent: "Mira", result: "win", player: "Matteo" }),
    };
  });
  assert.match(rated.asWhite, /\[WhiteElo "1012"\]/);
  assert.match(rated.asWhite, /\[BlackElo "1180"\]/);
  assert.match(rated.asBlack, /\[WhiteElo "1180"\]/);
  assert.match(rated.asBlack, /\[BlackElo "1012"\]/);
  assert.doesNotMatch(rated.unknown, /Elo/, "no rating tags when the ratings are not known");
}));
