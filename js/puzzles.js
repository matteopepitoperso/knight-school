// The tactics trainer: puzzles, hints on the idea, and spaced review.

import { Chess } from "../vendor/chess.js";
import { bindBoard, drawBoard, legalTargets, askPromotion, colorName, findKing } from "./board.js";
import { addHistory, defaultState, getState, saveState, todayKey } from "./store.js";
import { awardXp } from "./academy/levels.js";
import { puzzleWhy } from "./review-explain.js";
import { moveSound, sound, haptic } from "./sound.js";
import { confetti } from "./fx.js";
import { moment } from "./moments.js";
import { analyzeFen } from "./analysis.js";
import { puzzlesBetween, themeCounts, totalPuzzles } from "./puzzle-data.js";
import { homeworkThemes } from "./academy/homework.js";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const REVIEW_STEPS = [30 * MINUTE, DAY, 3 * DAY, 7 * DAY, 14 * DAY];

export const THEMES = {
  mateIn2: { chip: "Mate in 2", title: "Mate in 2", text: "Give a check the king must answer, then deliver mate." },
  fork: { chip: "Forks", title: "Fork", text: "One piece attacks two targets at once. Knights are the best at this." },
  pin: { chip: "Pins", title: "Pin", text: "A piece cannot move, because something more valuable stands behind it." },
  skewer: { chip: "Skewers", title: "Skewer", text: "Attack a valuable piece. When it moves, take the piece behind it." },
  sacrifice: { chip: "Sacrifices", title: "Sacrifice", text: "Give up material now to win something bigger after the reply." },
  discoveredAttack: { chip: "Discovered", title: "Discovered attack", text: "Move one piece to open the line of a second piece behind it." },
  deflection: { chip: "Deflection", title: "Deflection", text: "Force a defender to leave its post, then take what it was guarding." },
  hangingPiece: { chip: "Hanging pieces", title: "Hanging piece", text: "A piece has no defender. Take it, or take the bigger one." },
  trappedPiece: { chip: "Trapped pieces", title: "Trapped piece", text: "Attack a piece that has no safe square to run to." },
  doubleCheck: { chip: "Double check", title: "Double check", text: "Two pieces check the king at once. The king must move." },
  attraction: { chip: "Attraction", title: "Attraction", text: "Pull an enemy piece to a bad square, then attack it there." },
  discoveredCheck: { chip: "Discovered check", title: "Discovered check", text: "Move a piece and let the one behind it give check." },
  backRankMate: { chip: "Back rank", title: "Back-rank mate", text: "The king is trapped by its own pawns on the back rank." },
};

// More themes from the big library. Specific tactics come first, so a puzzle with several themes is named by the
// most useful one; the general ones (how winning it is, how long) come last and have no chip of their own.
Object.assign(THEMES, {
  mateIn1: { chip: "Mate in 1", title: "Mate in 1", text: "One move gives checkmate. Look at every check." },
  mateIn3: { chip: "Mate in 3", title: "Mate in 3", text: "Three moves to mate. Keep the king boxed in." },
  smotheredMate: { chip: "Smothered mate", title: "Smothered mate", text: "A knight checks a king that its own pieces have boxed in." },
  quietMove: { chip: "Quiet moves", title: "Quiet move", text: "A calm move, not a check or a capture, that sets up the win." },
  intermezzo: { chip: "In-between moves", title: "In-between move", text: "Before you recapture, play a surprising move that changes everything." },
  xRayAttack: { chip: "X-ray", title: "X-ray", text: "A piece attacks through another piece." },
  clearance: { chip: "Clearance", title: "Clearance", text: "Move a piece out of the way to open a line for another." },
  interference: { chip: "Interference", title: "Interference", text: "Put a piece between two enemy pieces to cut the link." },
  capturingDefender: { chip: "Remove the defender", title: "Remove the defender", text: "Take the piece that guards your target." },
  advancedPawn: { chip: "Advanced pawn", title: "Advanced pawn", text: "A pawn close to promotion changes the whole position." },
  promotion: { chip: "Promotion", title: "Promotion", text: "Turn a pawn into a queen, or into whatever piece wins." },
  exposedKing: { chip: "Exposed king", title: "Exposed king", text: "A king without cover is a target." },
  kingsideAttack: { chip: "Kingside attack", title: "Kingside attack", text: "Bring your pieces to the king's side of the board." },
  queensideAttack: { chip: "Queenside attack", title: "Queenside attack", text: "Bring your pieces to the queen's side of the board." },
  defensiveMove: { chip: "Defence", title: "Defence", text: "Find the only move that holds the position." },
  zugzwang: { chip: "Zugzwang", title: "Zugzwang", text: "Any move the opponent makes makes things worse." },
  endgame: { chip: "Endgames", title: "Endgame", text: "Few pieces left. Precise moves decide it." },
  opening: { chip: "Openings", title: "Opening", text: "An early tactic. Develop, then look for what the opponent allowed." },
  middlegame: { chip: "Middlegame", title: "Middlegame", text: "Pieces are in play. Look for the tactic." },
  crushing: { chip: "Crushing", title: "Winning position", text: "You are much better. Find the way to cash in." },
  advantage: { chip: "Advantage", title: "Better position", text: "You have an edge. Find the move that keeps it." },
  equality: { chip: "Equality", title: "Hold the balance", text: "Find the move that stops the opponent from winning." },
  short: { chip: "Short", title: "Short puzzle", text: "Only a couple of moves, but they must be exact." },
  long: { chip: "Long", title: "Long puzzle", text: "A longer line. Calculate it to the end." },
});

const THEME_ORDER = Object.keys(THEMES);
// The themes in the picker, in groups. A theme appears only if the library has at least 20 puzzles for it.
const THEME_GROUPS = [
  ["Checkmates", ["mateIn1", "mateIn2", "mateIn3", "backRankMate", "smotheredMate"]],
  ["Win material", ["fork", "pin", "skewer", "discoveredAttack", "doubleCheck", "hangingPiece", "trappedPiece", "capturingDefender", "xRayAttack", "clearance", "interference"]],
  ["Clever ideas", ["sacrifice", "deflection", "attraction", "quietMove", "intermezzo"]],
  ["Endgames and pawns", ["endgame", "advancedPawn"]],
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function uciToMove(uci) {
  const move = { from: uci.slice(0, 2), to: uci.slice(2, 4) };
  if (uci.length > 4) move.promotion = uci[4];
  return move;
}

function primaryTheme(themes) {
  return THEME_ORDER.find((theme) => themes.includes(theme) && THEMES[theme]) || themes[0] || "";
}

function themeInfo(puzzle) {
  return THEMES[primaryTheme(puzzle.themes)] || null;
}

export function createPuzzlesView(ui) {
  let puzzles = [];
  let current = null;
  let game = null;
  let selected = null;
  let orientation = "w";
  let busy = false;

  bindBoard(ui.board, onSquare);

  ui.next.addEventListener("click", () => startPuzzle());
  ui.reveal.addEventListener("click", () => revealSolution());
  // Start the same puzzle again from the beginning. It never changes your rating or your stats.
  ui.retry.addEventListener("click", () => {
    if (!current) return;
    const { puzzle, review } = current;
    showPuzzle({ puzzle, review });
    current.retry = true;
    feedback("<strong>Again, from the start.</strong> This try does not change your rating.", "");
  });
  ui.reviewBtn.addEventListener("click", () => startReview());
  ui.flip.addEventListener("click", () => {
    orientation = orientation === "w" ? "b" : "w";
    render();
  });
  ui.reset.addEventListener("click", () => {
    if (!window.confirm("Reset your puzzle rating, streak and review list?")) return;
    const state = getState();
    const fresh = defaultState().puzzles;
    state.puzzles = fresh;
    saveState();
    buildChips();
    startPuzzle(true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "n" && !event.metaKey && !event.ctrlKey && current?.done) startPuzzle();
  });

  function feedback(html, kind = "") {
    ui.feedback.className = "feedback" + (kind ? " " + kind : "");
    ui.feedback.innerHTML = html;
  }

  function state() {
    return getState().puzzles;
  }

  function dueReview() {
    const now = Date.now();
    const due = state().review.filter((item) => item.due <= now);
    due.sort((a, b) => a.due - b.due);
    return due[0] || null;
  }

  // The library is big, so only the rating bands near the player are in memory (see js/puzzle-data.js).
  const loaded = new Set();
  let counts = {};
  async function ensureAround(rating, span) {
    const min = Math.max(0, Math.round(rating - span));
    const max = Math.round(rating + span);
    const key = `${min}-${max}`;
    if (loaded.has(key)) return;
    loaded.add(key);
    const have = new Set(puzzles.map((puzzle) => puzzle.id));
    for (const puzzle of await puzzlesBetween(min, max)) if (!have.has(puzzle.id)) puzzles.push(puzzle);
  }

  function filterPool() {
    const s = state();
    const homework = s.filter === "homework" ? homeworkThemes(getState(), THEME_ORDER) : null;
    return puzzles.filter((puzzle) =>
      homework ? (homework.length ? puzzle.themes.some((theme) => homework.includes(theme)) : true) : s.filter === "all" || puzzle.themes.includes(s.filter));
  }

  function pickFresh() {
    const s = state();
    let pool = filterPool();
    if (!pool.length) pool = puzzles;

    const seen = new Set(s.seen);
    let fresh = pool.filter((puzzle) => !seen.has(puzzle.id));
    if (!fresh.length) {
      s.seen = s.seen.slice(-Math.floor(puzzles.length / 2));
      const seen2 = new Set(s.seen);
      fresh = pool.filter((puzzle) => !seen2.has(puzzle.id));
    }
    if (!fresh.length) fresh = pool;

    const near = fresh.filter((puzzle) => Math.abs(puzzle.rating - s.rating) <= 200);
    const list = near.length >= 5 ? near : fresh;
    return list[Math.floor(Math.random() * list.length)];
  }

  function choosePuzzle(forceFresh = false) {
    // Review puzzles are a seasoning, not the meal: at most one in four, so the rest are always new.
    const s = state();
    if (!forceFresh && (s.sinceReview ?? 3) >= 3) {
      const due = dueReview();
      if (due) {
        s.sinceReview = 0;
        return { puzzle: due, review: true };
      }
    }
    s.sinceReview = (s.sinceReview ?? 3) + 1;
    return { puzzle: pickFresh(), review: false };
  }

  async function startPuzzle(forceFresh = false) {
    const rating = state().rating;
    await ensureAround(rating, 400);
    // A rare theme may have too few puzzles near you: widen the search until there are some.
    for (const span of [900, 1600]) {
      const near = filterPool().filter((puzzle) => Math.abs(puzzle.rating - rating) <= 300);
      if (near.length >= 8) break;
      await ensureAround(rating, span);
    }
    if (!puzzles.length) return;
    showPuzzle(choosePuzzle(forceFresh));
  }

  function startReview() {
    const next = [...state().review].sort((a, b) => a.due - b.due)[0];
    if (next) showPuzzle({ puzzle: next, review: true });
  }

  function showPuzzle({ puzzle, review }) {
    game = new Chess(puzzle.fen);
    const moves = puzzle.moves.split(" ");
    game.move(uciToMove(moves[0]));

    current = { puzzle, review, moves, cursor: 1, solver: game.turn(), wrong: 0, done: false };
    orientation = current.solver;
    selected = null;
    busy = false;

    const s = state();
    if (!s.seen.includes(puzzle.id)) {
      s.seen.push(puzzle.id);
      if (s.seen.length > 600) s.seen = s.seen.slice(-400);
    }
    saveState();

    const info = themeInfo(puzzle);
    ui.puzzleRating.textContent = `puzzle ${puzzle.rating}`;
    ui.puzzleTheme.textContent = `${info ? info.title : "tactics"} · ${puzzle.rating}`;
    ui.reviewBadge.classList.toggle("hidden", !review);
    ui.prompt.textContent = `Find the best move for ${colorName(current.solver)}.`;
    feedback(
      review
        ? "This one came back from your review list. You missed it before - take your time."
        : (state().attempts || 0) < 3
          ? "Tap or drag a piece, then pick the square you want." // the how-to shows for the first few puzzles only
          : ""
    );
    ui.next.className = "ghost";
    ui.next.textContent = "Skip puzzle";
    render();
    updateStats();
  }

  function render() {
    if (!game) return;
    const history = game.history({ verbose: true });
    const last = history[history.length - 1];
    drawBoard(ui.board, {
      game,
      orientation,
      selected,
      targets: selected ? legalTargets(game, selected) : new Map(),
      lastMove: last ? { from: last.from, to: last.to } : null,
      checkSquare: game.inCheck() ? findKing(game, game.turn()) : null,
      hint: current && !current.done ? current.hint : null,
      locked: !current || current.done || busy,
    });
    ui.turn.innerHTML = current && !current.done
      ? `<i class="side-dot ${current.solver}"></i>${colorName(current.solver)} to move`
      : "Puzzle finished";
  }

  // A wrong move is played out so you can see why it fails: the move goes on the board, the opponent
  // answers, then both are taken back and the puzzle is as before. After a miss, the piece to move glows.
  async function wrongMove(from, to, promotion) {
    current.wrong += 1;
    if (!current.retry) markMiss(current.puzzle);
    const puzzle = current;
    selected = null;
    busy = true;

    const tried = game.move({ from, to, promotion: promotion || undefined });
    let answered = false;
    if (tried) {
      render();
      moveSound(tried, game.inCheck());
      await sleep(520);
      if (current === puzzle && !game.isGameOver()) {
        const analysis = await analyzeFen(game.fen(), { sfDepth: 12, sfTime: 220, depth: 3, budget: 220 });
        if (current === puzzle && analysis && analysis.best) {
          const reply = game.move({ from: analysis.best.from, to: analysis.best.to, promotion: analysis.best.promotion });
          if (reply) {
            answered = true;
            render();
            moveSound(reply, game.inCheck());
          }
        }
      }
      await sleep(answered ? 1100 : 500);
      if (current !== puzzle) return;
      if (answered) game.undo();
      game.undo();
    }

    busy = false;
    const target = uciToMove(current.moves[current.cursor]);
    current.hint = current.wrong === 1 ? { from: target.from } : { from: target.from, to: target.to };
    ui.board.classList.remove("shake");
    void ui.board.offsetWidth;
    ui.board.classList.add("shake");
    setTimeout(() => ui.board.classList.remove("shake"), 400);
    sound.wrong();
    haptic("error");
    feedback(
      current.wrong === 1
        ? "<strong>Not that move.</strong> You saw how they answer. Hint: the glowing piece is the one to move. This puzzle is now in your review list."
        : "<strong>Still not it.</strong> The glowing squares show the move. You can try again, skip, or show the solution.",
      "bad"
    );
    render();
  }

  async function playUserMove(from, to) {
    if (!current || current.done || busy) return;
    const piece = game.get(from);
    let promotion;
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
      promotion = await askPromotion(ui.promo, ui.board, piece.color);
      if (!promotion) return;
    }
    if (current.done) return;

    const uci = from + to + (promotion || "");
    if (uci !== current.moves[current.cursor]) return wrongMove(from, to, promotion);

    selected = null;
    current.hint = null;
    const played = game.move(uciToMove(uci));
    current.cursor += 1;
    render();
    moveSound(played, game.inCheck());

    if (current.cursor >= current.moves.length) return finish(true);

    busy = true;
    render();
    await sleep(340);
    const reply = game.move(uciToMove(current.moves[current.cursor]));
    current.cursor += 1;
    busy = false;
    render();
    moveSound(reply, game.inCheck());

    if (current.cursor >= current.moves.length) return finish(true);
    if (game.isCheckmate()) return finish(true);
  }

  function ratePuzzle(clean) {
    const s = state();
    const expected = 1 / (1 + Math.pow(10, (current.puzzle.rating - s.rating) / 400));
    s.rating = Math.round(s.rating + 32 * ((clean ? 1 : 0) - expected));
    s.rating = Math.max(600, Math.min(2600, s.rating));
  }

  function finish(solved, revealed = false) {
    if (!current || current.done) return;
    current.done = true;
    selected = null;
    if (current.retry) {
      ui.next.className = "primary";
      ui.next.textContent = "Next puzzle";
      feedback(solved && !revealed ? "<strong>Solved again.</strong> Nothing changes in your rating." : "<strong>That is the solution.</strong> Nothing changes in your rating.", solved && !revealed ? "good" : "warn");
      render();
      return;
    }

    const puzzle = current.puzzle;
    const s = state();
    const clean = current.wrong === 0 && !revealed;
    // A bell for every solved puzzle; confetti when it was solved on the first try.
    if (solved && !revealed) {
      setTimeout(() => sound.correct(), 220);
      if (clean) {
        confetti({ count: 36, duration: 1300 });
        haptic("success");
      }
    }
    if (clean) {
      s.clean += 1;
      s.streak += 1;
      s.bestStreak = Math.max(s.bestStreak, s.streak);
      markReviewSuccess(puzzle);
    } else {
      s.streak = 0;
      markMiss(puzzle);
    }
    s.solved += 1;
    s.attempts += 1;
    s.today.count += 1;
    if (s.today.count % 10 === 0) setTimeout(() => moment({ art: "<span>10</span>", title: "Ten puzzles done", text: `${s.clean} first-try solves so far. Nice session.`, beats: ["medium", "success", "heavy"] }), 1200);
    const before = s.rating;
    ratePuzzle(clean);

    // XP: 5 for a first-try solve, 2 after a slip, 1 if you needed the solution. The daily puzzle pays a bonus once a day.
    let xp = clean ? 5 : revealed ? 1 : 2;
    let dailyNote = "";
    if (current.daily && (s.dailyPuzzle || {}).date !== todayKey()) {
      s.dailyPuzzle = { date: todayKey(), result: clean ? "solved" : "missed" };
      xp += clean ? 10 : 5;
      dailyNote = " Daily puzzle bonus earned.";
    }
    awardXp(xp);

    addHistory({
      kind: "puzzle",
      result: clean ? "solved" : "missed",
      opponent: `Puzzle ${puzzle.rating}`,
      level: primaryTheme(puzzle.themes) || "tactics",
      ratingBefore: before,
      ratingAfter: s.rating,
      reason: themeInfo(puzzle)?.title || "",
    });

    const info = themeInfo(puzzle);
    // Why the solution works (the real mechanism), then the general idea of the theme.
    const why = puzzleWhy(puzzle);
    const idea = `${why ? `<strong>${why.san}:</strong> ${why.text} ` : ""}${info ? `<strong>${info.title}.</strong> ${info.text}` : ""}`.trim();
    if (clean) {
      feedback(`<strong>Solved.</strong>${dailyNote} ${idea}`, "good");
    } else if (revealed) {
      feedback(`<strong>Here is the idea.</strong>${dailyNote} ${idea}`, "warn");
    } else {
      feedback(`<strong>Solved after a slip.</strong>${dailyNote} This one will come back later. ${idea}`, "warn");
    }

    ui.next.className = "primary";
    ui.next.textContent = "Next puzzle";
    ui.prompt.textContent = `Puzzle ${puzzle.rating} - solved.`;
    saveState();
    render();
    updateStats();
    ui.next.focus({ preventScroll: true });
  }

  async function revealSolution() {
    if (!current || current.done || busy) return;
    busy = true;
    selected = null;
    const mine = current; // a restart or a new puzzle in the middle of the replay stops it
    if (current.wrong === 0) {
      current.wrong = 1;
      if (!current.retry) markMiss(current.puzzle);
    }
    while (mine === current && current.cursor < current.moves.length) {
      game.move(uciToMove(current.moves[current.cursor]));
      current.cursor += 1;
      render();
      await sleep(560);
    }
    if (mine !== current) return;
    busy = false;
    finish(true, true);
  }

  function onSquare(square) {
    if (!game || !current || current.done || busy) return;
    const piece = game.get(square);

    if (selected) {
      const targets = legalTargets(game, selected);
      if (targets.has(square)) {
        playUserMove(selected, square);
        return;
      }
    }

    if (piece && piece.color === current.solver) {
      selected = selected === square ? null : square;
    } else {
      selected = null;
    }
    render();
  }

  function markMiss(puzzle) {
    const s = state();
    const existing = s.review.find((item) => item.id === puzzle.id);
    if (existing) {
      existing.due = Date.now() + REVIEW_STEPS[0];
      existing.misses = (existing.misses || 0) + 1;
    } else {
      s.review.push({ ...puzzle, box: 0, due: Date.now() + REVIEW_STEPS[0], misses: 1 });
      if (s.review.length > 80) {
        s.review.sort((a, b) => b.due - a.due);
        s.review.length = 80;
      }
    }
    saveState();
    updateStats();
  }

  function markReviewSuccess(puzzle) {
    const s = state();
    const index = s.review.findIndex((item) => item.id === puzzle.id);
    if (index === -1) return;
    const item = s.review[index];
    item.box = (item.box || 0) + 1;
    if (item.box >= REVIEW_STEPS.length - 1) s.review.splice(index, 1);
    else item.due = Date.now() + REVIEW_STEPS[item.box];
    saveState();
  }

  function updateStats() {
    const s = state();
    const pending = s.review.length;
    ui.rating.textContent = `You ${s.rating}`;
    document.getElementById("pzYou").textContent = `You ${s.rating}`;
    renderDaily();
    // A session is ten puzzles: the bar fills, and the tenth is a small celebration.
    const inSession = (getState().puzzles.today.count || 0) % 10;
    document.getElementById("pzFill").style.width = `${inSession * 10}%`;
    document.getElementById("pzCount").textContent = `${inSession} of 10`;
    const today = getState().puzzles.today.count || 0;
    ui.todayLine.textContent = `${today} puzzle${today === 1 ? "" : "s"} solved today`;
    ui.todayBar.style.width = `${Math.min(100, (today / 5) * 100)}%`;
    ui.statSolved.textContent = s.solved;
    ui.statClean.textContent = s.attempts ? `${Math.round((s.clean / s.attempts) * 100)}%` : "-";
    ui.statBest.textContent = s.bestStreak;
    ui.statReview.textContent = pending;
    const gm = getState().gameMistakes.length;
    document.getElementById("gameMistakesRow").classList.toggle("hidden", gm === 0);
    document.getElementById("gmText").textContent = `${gm} position${gm === 1 ? "" : "s"} from your own games, by kind`;
    ui.reviewBtn.disabled = pending === 0;
    document.getElementById("reviewText").textContent = pending ? `${pending} puzzle${pending === 1 ? "" : "s"} you missed, to get right this time` : "Nothing to review yet";
  }

  // One "Focus" button shows what you are practising; it opens a sheet with the themes in groups.
  function focusLabel() {
    const key = state().filter;
    if (key === "all") return { name: "All tactics", sub: `${(counts.__total || puzzles.length).toLocaleString("en")} puzzles` };
    if (key === "homework") return { name: "Homework", sub: "What you studied, and what you miss" };
    const info = THEMES[key];
    return { name: info ? info.chip : key, sub: `${(counts[key] || 0).toLocaleString("en")} puzzles` };
  }

  function buildChips() {
    const homework = homeworkThemes(getState(), THEME_ORDER);
    renderHomework(homework);
    renderDaily();
    const focus = focusLabel();
    ui.themes.innerHTML = `
      <button id="focusBtn" class="focus-btn" type="button">
        <span class="focus-text"><small>Focus</small><b>${focus.name}</b><em>${focus.sub}</em></span>
        <span class="focus-change">Change</span>
      </button>`;
    document.getElementById("focusBtn").addEventListener("click", openThemeSheet);
  }

  function chooseFilter(key) {
    state().filter = key;
    saveState();
    document.getElementById("themeSheet").classList.add("hidden");
    buildChips();
    startPuzzle(true);
  }

  function openThemeSheet() {
    const homework = homeworkThemes(getState(), THEME_ORDER);
    const current = state().filter;
    const option = (key, label, count) =>
      `<button type="button" class="theme-opt${current === key ? " on" : ""}" data-theme="${key}"><b>${label}</b><small>${count}</small></button>`;
    let html = `<div class="theme-grid wide">${option("all", "All tactics", `${(counts.__total || puzzles.length).toLocaleString("en")} puzzles`)}`;
    if (homework.length) html += option("homework", "Homework", "From your lessons");
    html += "</div>";
    for (const [title, keys] of THEME_GROUPS) {
      const shown = keys.filter((key) => (counts[key] || 0) >= 20 && THEMES[key]);
      if (!shown.length) continue;
      html += `<h3 class="label spaced">${title}</h3><div class="theme-grid">${shown.map((key) => option(key, THEMES[key].chip, (counts[key] || 0).toLocaleString("en"))).join("")}</div>`;
    }
    document.getElementById("themeGroups").innerHTML = html;
    document.getElementById("themeSheet").classList.remove("hidden");
  }

  document.getElementById("themeGroups").addEventListener("click", (event) => {
    const button = event.target.closest("[data-theme]");
    if (button) chooseFilter(button.dataset.theme);
  });
  for (const id of ["themeBackdrop", "themeClose"]) document.getElementById(id).addEventListener("click", () => document.getElementById("themeSheet").classList.add("hidden"));

  // The daily puzzle: the same one for everyone on a given day, picked from the date. Works offline.
  const GENERIC = new Set(["short", "long", "crushing", "advantage", "equality", "middlegame", "opening"]);
  async function dailyPuzzle() {
    await ensureAround(1300, 400);
    const pool = puzzles
      .filter((p) => p.rating >= 1000 && p.rating <= 1600 && p.moves.split(" ").length <= 6 && p.themes.some((t) => !GENERIC.has(t)))
      .sort((a, b) => (a.id < b.id ? -1 : 1));
    if (!pool.length) return null;
    let hash = 0;
    for (const ch of todayKey()) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    return pool[hash % pool.length];
  }

  function renderDaily() {
    const card = document.getElementById("dailyCard");
    if (!card) return;
    const done = (state().dailyPuzzle || {}).date === todayKey();
    card.classList.toggle("done", done);
    document.getElementById("dailyText").textContent = done
      ? `Done today (${state().dailyPuzzle.result}). A new one tomorrow.`
      : "The same puzzle for everyone today. A bonus for solving it.";
    document.getElementById("dailyGo").onclick = async () => {
      const puzzle = await dailyPuzzle();
      if (!puzzle) return;
      showPuzzle({ puzzle, review: false });
      current.daily = true;
      ui.prompt.textContent = `Daily puzzle - find the best move for ${colorName(current.solver)}.`;
      document.getElementById("board").scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }

  // The homework card: what you studied in the Academy, with one tap to practise it.
  function renderHomework(themes) {
    const card = document.getElementById("homeworkCard");
    if (!card) return;
    card.classList.toggle("hidden", themes.length === 0);
    if (!themes.length) return;
    const names = themes.map((theme) => THEMES[theme].chip);
    const shown = names.slice(0, 3).join(", ") + (names.length > 3 ? ` and ${names.length - 3} more` : "");
    document.getElementById("homeworkText").textContent = `From your lessons and your misses: ${shown}.`;
    const button = document.getElementById("homeworkGo");
    button.onclick = () => {
      state().filter = "homework";
      saveState();
      buildChips();
      startPuzzle(true);
      document.getElementById("board").scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }

  return {
    async init() {
      counts = await themeCounts();
      counts.__total = await totalPuzzles();
      await ensureAround(state().rating, 400);
      buildChips();
      updateStats();
      if (!current) startPuzzle();
    },
    start: startPuzzle,
    get current() {
      return current;
    },
    refresh() {
      if (puzzles.length) buildChips();
      updateStats();
      render();
    },
  };
}
