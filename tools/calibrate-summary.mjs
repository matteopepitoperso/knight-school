// Turns the game lines written by calibrate-bots.mjs into rating estimates.
//   node tools/calibrate-summary.mjs out/*.jsonl
// For each bot level and each Stockfish opponent: score, games and the rating the result implies.
// Rating from a score s against an opponent of rating R:  R + 400 * log10(s / (1 - s)).
import fs from "node:fs";

const rows = [];
for (const file of process.argv.slice(2)) {
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    if (line.trim().startsWith("{")) rows.push(JSON.parse(line));
  }
}

const groups = new Map();
for (const row of rows) {
  const key = `${row.level}|${row.opponent}`;
  const group = groups.get(key) || { level: row.level, opponent: row.opponent, win: 0, draw: 0, loss: 0 };
  group[row.result] += 1;
  groups.set(key, group);
}

const implied = (score, games, opponentElo) => {
  // Half a game of slack so that 0% and 100% do not give infinity.
  const s = Math.min(1 - 0.5 / games, Math.max(0.5 / games, score));
  return Math.round(opponentElo + 400 * Math.log10(s / (1 - s)));
};

const byLevel = new Map();
for (const group of [...groups.values()].sort((a, b) => a.level - b.level || a.opponent.localeCompare(b.opponent))) {
  const games = group.win + group.draw + group.loss;
  const score = (group.win + group.draw / 2) / games;
  // Opponents: "sf1500" is Stockfish at 1500. "bot4" is built-in level 4, usable once you give its measured rating,
  // for example ANCHORS=bot4=1300,bot5=1500 node tools/calibrate-summary.mjs ...
  const anchors = Object.fromEntries((process.env.ANCHORS || "").split(",").filter(Boolean).map((pair) => pair.split("=")));
  const match = /^sf(\d+)$/.exec(group.opponent);
  const opponentElo = match ? Number(match[1]) : anchors[group.opponent] ? Number(anchors[group.opponent]) : null;
  const rating = opponentElo ? implied(score, games, opponentElo) : null;
  console.log(
    `level ${group.level} vs ${group.opponent.padEnd(7)} ${String(group.win).padStart(3)}W ${String(group.draw).padStart(3)}D ${String(group.loss).padStart(3)}L  score ${(score * 100).toFixed(0).padStart(3)}%` +
      (rating ? `  implies ${rating}` : ""),
  );
  // Only results that are not lopsided carry information.
  if (rating && score > 0.08 && score < 0.92) {
    const entry = byLevel.get(group.level) || [];
    entry.push({ rating, weight: games });
    byLevel.set(group.level, entry);
  }
}

console.log("\nEstimated rating per level (average of the informative matches):");
for (const [level, entries] of [...byLevel.entries()].sort((a, b) => a[0] - b[0])) {
  const total = entries.reduce((sum, e) => sum + e.weight, 0);
  const mean = entries.reduce((sum, e) => sum + e.rating * e.weight, 0) / total;
  console.log(`  level ${level}: ${Math.round(mean)}  (${entries.length} matches, ${total} games)`);
}
