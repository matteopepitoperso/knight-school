// Checks mergeStates: two devices must never lose each other's progress. Run: node tools/test-merge.mjs
import assert from "node:assert/strict";
import { defaultState, mergeStates } from "../js/store.js";

const make = (patch) => ({ ...defaultState(), ...patch });
const phone = make({
  updatedAt: 2000,
  academy: { level: "casual", xp: 120, lessons: { a: { stars: 3, plays: 1, at: 10 }, b: { stars: 1, plays: 2, at: 50 } }, seen: ["p1"] },
  puzzles: { ...defaultState().puzzles, attempts: 30, solved: 20, rating: 1300, bestStreak: 4, seen: ["p1", "p2"], review: [{ id: "r1", misses: 1 }] },
  play: { rating: 1040, games: 5, wins: 3, draws: 0, losses: 2 },
  history: [{ id: "h1", at: 100 }, { id: "h2", at: 300 }],
  ratingLog: [{ at: 1, kind: "play", rating: 1000 }, { at: 3, kind: "play", rating: 1040 }],
  daily: { streak: 3, best: 5, last: "2026-12-14", days: ["2026-12-12", "2026-12-13", "2026-12-14"] },
  league: { division: 0, season: 1, round: 2, yourResults: ["w", "d"] },
  ongoing: [{ id: "g1", at: 5 }],
});
const ipad = make({
  updatedAt: 1000,
  academy: { level: "advanced", xp: 200, lessons: { a: { stars: 2, plays: 4, at: 20 }, c: { stars: 3, plays: 1, at: 60 } }, seen: ["p3"] },
  puzzles: { ...defaultState().puzzles, attempts: 10, solved: 9, rating: 1250, bestStreak: 6, seen: ["p3"], review: [{ id: "r1", misses: 3 }, { id: "r2", misses: 1 }] },
  play: { rating: 1000, games: 2, wins: 1, draws: 0, losses: 1 },
  history: [{ id: "h2", at: 300 }, { id: "h3", at: 200 }],
  ratingLog: [{ at: 2, kind: "puzzle", rating: 1210 }],
  daily: { streak: 2, best: 2, last: "2026-12-15", days: ["2026-12-14", "2026-12-15"] },
  league: { division: 0, season: 1, round: 1, yourResults: ["w"] },
  ongoing: [{ id: "g2", at: 9 }],
});

const m = mergeStates(phone, ipad);
assert.equal(m.academy.xp, 200, "xp is the larger");
assert.deepEqual(Object.keys(m.academy.lessons).sort(), ["a", "b", "c"], "every lesson survives");
assert.equal(m.academy.lessons.a.stars, 3, "best stars");
assert.equal(m.academy.lessons.a.plays, 4, "larger play count");
assert.equal(m.academy.level, "casual", "the newer save decides the level choice");
assert.equal(m.puzzles.attempts, 30, "the save with more puzzles leads");
assert.equal(m.puzzles.bestStreak, 6, "best streak is the max");
assert.deepEqual([...m.puzzles.seen].sort(), ["p1", "p2", "p3"], "seen puzzles are united");
assert.equal(m.puzzles.review.find((r) => r.id === "r1").misses, 3, "the worse record is kept");
assert.equal(m.puzzles.review.length, 2);
assert.equal(m.play.games, 5, "the save with more games leads");
assert.deepEqual(m.history.map((h) => h.id), ["h2", "h3", "h1"], "history united by id, newest first");
assert.equal(m.ratingLog.length, 3, "rating logs united");
assert.deepEqual(m.ratingLog.map((p) => p.at), [1, 2, 3], "rating log in time order");
assert.equal(m.daily.last, "2026-12-15", "the later day");
assert.equal(m.daily.streak, 2, "the streak follows the save with the later last day");
assert.equal(m.daily.best, 5, "best streak is the max");
assert.equal(m.daily.days.length, 4, "days united");
assert.equal(m.league.round, 2, "the furthest league round");
assert.equal(m.ongoing.length, 2, "ongoing games united");
assert.equal(m.updatedAt, 2000);
assert.deepEqual(mergeStates(phone, null), phone);
assert.deepEqual(mergeStates(null, ipad), ipad);
// merging is symmetric for the numbers that matter
const n = mergeStates(ipad, phone);
assert.equal(n.academy.xp, m.academy.xp);
assert.equal(n.puzzles.attempts, m.puzzles.attempts);
assert.equal(n.history.length, m.history.length);

// Games are kept for good; only the puzzle log is capped, and sync sends the newest 200 games.
import { forSync, trimHistory } from "../js/store.js";
const many = [];
for (let i = 0; i < 250; i++) many.push({ id: `g${i}`, at: 10000 - i, kind: "play" });
for (let i = 0; i < 90; i++) many.push({ id: `p${i}`, at: 9000 - i, kind: "puzzle" });
many.sort((a, b) => b.at - a.at);
const kept = trimHistory(many);
assert.equal(kept.filter((h) => h.kind === "play").length, 250, "every game kept");
assert.equal(kept.filter((h) => h.kind === "puzzle").length, 60, "puzzle log capped at 60");
const synced = forSync({ history: many }).history;
assert.equal(synced.filter((h) => h.kind === "play").length, 200, "sync sends the newest 200 games");
assert.equal(synced.find((h) => h.kind === "play" && h.id === "g199") !== undefined, true);
assert.equal(synced.find((h) => h.id === "g200"), undefined);
console.log("mergeStates: all checks passed");
