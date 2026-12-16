// Puzzle flow: a wrong move is played, answered, taken back, and the hint square shows. Profile name persists.
import assert from "node:assert/strict";
import { main, suite } from "./lib.mjs";

main(suite("puzzles", async (t) => {
  const page = await t.newPage();
  await t.onboard(page, "casual");
  await t.tap(page, '[data-view="puzzles"]');
  await page.$eval(`.intro[data-tip="puzzles"] .intro-close`, (e) => e.click()).catch(() => {});
  await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64 && document.getElementById("puzzleRating").textContent.includes("puzzle"), null, { timeout: 90000 });

  const fen = () => page.evaluate(() => [...document.querySelectorAll("#board .sq")].map((s) => s.dataset.square + (s.querySelector("img")?.className || "")).join(","));
  // Play the last target of the last piece with moves. Most such moves are wrong; if one happens to be the
  // solution, reload for a new puzzle and try again.
  let sawWrong = false;
  for (let attempt = 0; attempt < 3 && !sawWrong; attempt++) {
    const side = (await page.textContent("#turnText")).includes("White") ? "pw" : "pb";
    const squares = await page.$$eval(`#board .sq img.${side}`, (imgs) => imgs.map((i) => i.parentElement.dataset.square));
    assert.ok(squares.length > 0, "side to move has pieces on the board");
    for (const sq of squares.reverse()) {
      await t.tap(page, `#board [data-square="${sq}"]`);
      const targets = await page.$$eval("#board .dot, #board .cap", (n) => n.map((x) => x.dataset.square));
      if (!targets.length) continue;
      const base = await fen();
      await t.tap(page, `#board [data-square="${targets[targets.length - 1]}"]`);
      await page.waitForFunction((b) => [...document.querySelectorAll("#board .sq")].map((s) => s.dataset.square + (s.querySelector("img")?.className || "")).join(",") !== b, base, { timeout: 5000 });
      assert.equal(await page.$eval("#board", (b) => b.classList.contains("locked")), true, "board is locked while the reply plays");
      const outcome = await Promise.race([
        page.waitForSelector("#board .hint-from", { state: "attached", timeout: 12000 }).then(() => "hint"),
        page.waitForFunction(() => /solved|correct|nice|right/i.test(document.getElementById("feedback").textContent), null, { timeout: 12000 }).then(() => "solved"),
      ]).catch(() => "none");
      if (outcome === "none") throw new Error("neither a hint nor a solved message appeared after the move");
      if (outcome === "hint") {
        await page.waitForFunction((b) => [...document.querySelectorAll("#board .sq")].map((s) => s.dataset.square + (s.querySelector("img")?.className || "")).join(",") === b, base, { timeout: 8000 }).catch(() => { throw new Error("position not restored after a wrong move"); });
        assert.ok((await page.textContent("#feedback")).trim().length > 0, "feedback text present");
        sawWrong = true;
      } else {
        await page.reload();
        await page.waitForFunction(() => document.querySelectorAll("#board .sq").length === 64, null, { timeout: 60000 });
        await t.tap(page, '[data-view="puzzles"]');
      }
      break;
    }
  }
  assert.ok(sawWrong, "played at least one wrong move and saw the take-back");

  // Profile name edit survives a reload.
  await t.tap(page, '[data-view="profile"]');
  await t.tap(page, "#profileName");
  await page.fill(".name-input", "Matteo");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.getElementById("profileName").textContent.includes("Matteo"), null, { timeout: 5000 });
  await page.reload();
  await page.waitForSelector(".tabbar");
  await t.tap(page, '[data-view="profile"]');
  await page.waitForFunction(() => document.getElementById("profileName").textContent.includes("Matteo"), null, { timeout: 10000 });
}));
