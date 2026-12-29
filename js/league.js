// A league season: you plus five bots. Five rounds, a table, promotion and relegation.

import { levelForRating } from "./engine.js";
import { getState, saveState } from "./store.js";
import { faceImg, myFaceImg } from "./faces.js";

export const DIVISIONS = [
  {
    name: "Bronze",
    blurb: "You just started. Win here to move up.",
    bots: [
      { name: "Pip", face: "🐣", rating: 650 },
      { name: "Nib", face: "🐭", rating: 780 },
      { name: "Rook", face: "🛡️", rating: 900 },
      { name: "Tam", face: "🦊", rating: 1000 },
      { name: "Bella", face: "🐰", rating: 1080 },
    ],
  },
  {
    name: "Silver",
    blurb: "Bots that see one move ahead.",
    bots: [
      { name: "Knight", face: "♞", rating: 1120 },
      { name: "Otto", face: "🦉", rating: 1180 },
      { name: "Vera", face: "🦅", rating: 1240 },
      { name: "Sol", face: "🐺", rating: 1300 },
      { name: "Mira", face: "🐈", rating: 1360 },
    ],
  },
  {
    name: "Gold",
    blurb: "Sharp tactics. Watch your loose pieces.",
    bots: [
      { name: "Bishop", face: "⛪", rating: 1380 },
      { name: "Ilya", face: "🐯", rating: 1440 },
      { name: "Noor", face: "🦁", rating: 1500 },
      { name: "Pax", face: "🦌", rating: 1560 },
      { name: "Zeta", face: "🐉", rating: 1620 },
    ],
  },
  {
    name: "Diamond",
    blurb: "The top table. Every mistake costs a game.",
    bots: [
      { name: "Queen", face: "♛", rating: 1650 },
      { name: "Ada", face: "🎓", rating: 1700 },
      { name: "Rex", face: "🦂", rating: 1760 },
      { name: "Kai", face: "🐲", rating: 1820 },
      { name: "Nyx", face: "🌙", rating: 1900 },
    ],
  },
];

// Round robin for six players: five rounds, each with three pairings.
function schedule(count = 6) {
  const players = [...Array(count).keys()];
  const rounds = [];
  for (let r = 0; r < count - 1; r++) {
    const pairs = [];
    for (let i = 0; i < count / 2; i++) pairs.push([players[i], players[count - 1 - i]]);
    rounds.push(pairs);
    players.splice(1, 0, players.pop());
  }
  return rounds;
}

const ROUNDS = schedule(6);

function random01(seed) {
  let h = 2166136261;
  let value = seed;
  for (let i = 0; i < 4; i++) {
    value = Math.imul(value ^ (value >>> 13), 1274126177);
    h ^= value;
  }
  return (h >>> 0) / 4294967296;
}

function simulatedPoints(ratingA, ratingB, seed) {
  const chance = 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
  const roll = random01(seed);
  if (roll < 0.28) return 0.5;
  return roll < 0.28 + 0.72 * chance ? 1 : 0;
}

function divisionOf(league) {
  const index = Math.max(0, Math.min(DIVISIONS.length - 1, league.division || 0));
  return { index, division: DIVISIONS[index] };
}

// What a league bot really plays at: Stockfish at exactly its rating from 1320 up, the nearest measured
// built-in level below that. The table shows this number, so a bot is never rated higher than it plays.
const trueRating = (bot) => levelForRating(bot.rating).rating;

function standings(league, playRating) {
  const { index, division } = divisionOf(league);
  const rows = [{ id: 0, name: "You", face: "🧑", rating: playRating, points: 0, played: 0 }];
  division.bots.forEach((bot, i) => {
    rows.push({ id: i + 1, name: bot.name, face: bot.face, rating: trueRating(bot), points: 0, played: 0 });
  });

  const done = Math.min(league.round || 0, ROUNDS.length);
  for (let r = 0; r < done; r++) {
    for (const [a, b] of ROUNDS[r]) {
      const seedSource = index * 977 + (league.season || 1) * 131 + r * 17 + a * 3 + b;
      let pointsForA;
      if (a === 0 || b === 0) {
        const you = league.yourResults[r] || "d";
        const yourPoints = you === "w" ? 1 : you === "d" ? 0.5 : 0;
        pointsForA = a === 0 ? yourPoints : 1 - yourPoints;
      } else {
        pointsForA = simulatedPoints(division.bots[a - 1].rating, division.bots[b - 1].rating, seedSource);
      }
      rows[a].points += pointsForA;
      rows[b].points += 1 - pointsForA;
      rows[a].played += 1;
      rows[b].played += 1;
    }
  }

  rows.sort((x, y) => y.points - x.points || y.rating - x.rating || x.name.localeCompare(y.name));
  return { rows, division, index };
}

export function createLeagueView(ui, hooks) {
  buildStaticText();

  function buildStaticText() {
    ui.playBtn.addEventListener("click", () => {
      const league = getState().league;
      if (league.round >= ROUNDS.length) return;
      const saved = currentGame();
      if (saved) resume(saved);
      else hooks.play(roundSetup());
    });

    ui.nextSeasonBtn.addEventListener("click", () => {
      const state = getState();
      const { rows } = standings(state.league, state.play.rating);
      const position = rows.findIndex((row) => row.id === 0) + 1;
      const league = state.league;
      if (position <= 2) league.division = Math.min(DIVISIONS.length - 1, (league.division || 0) + 1);
      else if (position >= 5) league.division = Math.max(0, (league.division || 0) - 1);
      league.season = (league.season || 1) + 1;
      league.round = 0;
      league.yourResults = [];
      saveState();
      render();
      hooks.refresh?.();
    });
  }

  // The opponent of your current round, ready to hand to the play view.
  function roundSetup() {
    const state = getState();
    const { division } = standings(state.league, state.play.rating);
    const league = state.league;
    const pair = ROUNDS[league.round].find((p) => p[0] === 0 || p[1] === 0);
    const opponentId = pair[0] === 0 ? pair[1] : pair[0];
    const bot = division.bots[opponentId - 1];
    return {
      key: levelForRating(bot.rating).id,
      level: levelForRating(bot.rating),
      botRating: trueRating(bot),
      botName: bot.name,
      face: bot.face,
      mode: "league",
      round: league.round,
      season: league.season || 1,
      onEnd: ({ result }) => recordResult(result),
    };
  }

  // The unfinished game of this round, if you left it.
  function currentGame() {
    const league = getState().league;
    return getState().ongoing.find(
      (item) => item.mode === "league" && item.round === league.round && (item.season || 1) === (league.season || 1),
    );
  }

  function resume(entry) {
    hooks.play({ ...roundSetup(), resume: entry });
  }

  function recordResult(result) {
    const state = getState();
    const league = state.league;
    if (league.round >= ROUNDS.length) return;
    league.yourResults[league.round] = result === "win" ? "w" : result === "draw" ? "d" : "l";
    league.round += 1;
    // The play view already saved the state; save again with the league result.
    saveState();
    render();
  }

  function render() {
    const state = getState();
    const league = state.league;
    const { rows, division } = standings(league, state.play.rating);
    const seasonOver = league.round >= ROUNDS.length;
    const position = rows.findIndex((row) => row.id === 0) + 1;

    ui.division.textContent = `${division.name} League`;
    document.getElementById("leagueCrest").className = `crest big tier-${division.name.toLowerCase()}`;
    document.getElementById("leagueLetter").textContent = division.name[0];
    ui.blurb.textContent = division.blurb;
    ui.seasonLine.textContent = `Season ${league.season || 1} · Round ${seasonOver ? ROUNDS.length : league.round + 1} of ${ROUNDS.length}`; // the round you are about to play, like the card below

    // Before the first round the table is six rows of zeros: show the ladder you are about to climb instead.
    const fresh = league.round === 0 && !seasonOver;
    document.getElementById("leagueTableCard").classList.toggle("hidden", fresh);
    const ladder = document.getElementById("leagueLadder");
    ladder.classList.toggle("hidden", !fresh);
    if (fresh) {
      document.getElementById("ladderList").innerHTML = DIVISIONS.map((d, i) => `<li class="${i === (league.division || 0) ? "here" : i < (league.division || 0) ? "past" : ""}"><span class="crest tier-${d.name.toLowerCase()}"><b>${d.name[0]}</b></span><span><b>${d.name}</b><small>${i === (league.division || 0) ? "You are here" : i < (league.division || 0) ? "Done" : "Ahead"}</small></span></li>`).join("");
    }
    ui.table.innerHTML = "";
    rows.forEach((row, index) => {
      const tr = document.createElement("tr");
      if (row.id === 0) tr.className = "you";
      const pos = document.createElement("td");
      pos.textContent = String(index + 1);
      const name = document.createElement("td");
      name.innerHTML = `<span class="table-face">${row.id === 0 ? myFaceImg() : faceImg(row.name)}</span> ${row.name}`;
      const played = document.createElement("td");
      played.textContent = String(row.played);
      const points = document.createElement("td");
      points.className = "points";
      points.textContent = row.points.toFixed(1).replace(".0", "");
      tr.append(pos, name, played, points);
      ui.table.appendChild(tr);
    });

    if (seasonOver) {
      const top = position <= 2;
      const down = position >= 5;
      ui.status.className = "versus done " + (top ? "good" : down ? "bad" : "warn");
      ui.status.innerHTML = top
        ? `<b>Season over. You finished ${position}${position === 1 ? "st" : position === 2 ? "nd" : "th"}.</b><span>You move up to ${DIVISIONS[Math.min(DIVISIONS.length - 1, (league.division || 0) + 1)].name}.</span>`
        : down
          ? `<b>Season over. You finished ${position}th.</b><span>You drop to ${DIVISIONS[Math.max(0, (league.division || 0) - 1)].name}.</span>`
          : `<b>Season over. You finished ${position}th.</b><span>You stay in ${division.name}.</span>`;
      ui.playBtn.classList.add("hidden");
      ui.nextSeasonBtn.classList.remove("hidden");
      return;
    }

    const pair = ROUNDS[league.round].find((p) => p[0] === 0 || p[1] === 0);
    const opponentId = pair[0] === 0 ? pair[1] : pair[0];
    const bot = division.bots[opponentId - 1];
    const botLevel = levelForRating(bot.rating);

    // Face to face: you on the left, the next opponent on the right.
    const mine = state.play.rating;
    const theirs = trueRating(bot);
    ui.status.className = "versus";
    ui.status.innerHTML = `
      <div class="side"><span class="avatar big">${myFaceImg()}</span><b>You</b><small>${mine}</small></div>
      <div class="vs"><b>VS</b><small>Round ${league.round + 1} of ${ROUNDS.length}</small></div>
      <div class="side"><span class="avatar big">${faceImg(bot.name)}</span><b>${bot.name}</b><small>${botLevel.engine === "stockfish" ? theirs : `~${theirs}`}</small></div>`;
    ui.playBtn.classList.remove("hidden");
    ui.playBtn.textContent = currentGame() ? `Resume round ${league.round + 1}` : `Play round ${league.round + 1}`;
    ui.nextSeasonBtn.classList.add("hidden");
  }

  return { render, resume };
}
