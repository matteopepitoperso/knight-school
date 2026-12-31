// The lesson player: one step at a time, full screen, gameplay only. A master speaks in a bubble at the top
// (step.say before the answer, step.done after it), the board never changes size, and the bottom bar keeps one
// height so feedback replaces the buttons instead of pushing anything around. No energy, no lives: a wrong
// answer gives a hint and you try again. Stars come from how few mistakes you made.

import { Chess } from "../../vendor/chess.js";
import { askPromotion, bindBoard, drawBoard, legalTargets } from "../board.js";
import { analyzeFen } from "../analysis.js";
import { confetti } from "../fx.js";
import { moveSound, sound, haptic } from "../sound.js";
import { THEMES } from "../puzzles.js";
import { puzzlesBetween } from "../puzzle-data.js";
import { getState, markPlayedToday, saveState } from "../store.js";
import { awardXp } from "./levels.js";
import { maybeAskForRating } from "../rate.js";

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const uciMove = (uci) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
const PRAISE = ["Correct!", "Nice!", "Exactly!", "Well spotted!", "Great!", "Yes!"];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
const KIND = { move: "Find the move", squares: "Tap the squares", play: "Play it out", read: "Theory", quiz: "Quick check" };
const escapeHtml = (text) => String(text ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// Theory text: blank line = new paragraph, lines starting with "- " = a list, **bold** = bold.
export function theoryHtml(text) {
  return String(text ?? "").split(/\n\s*\n/).map((block) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const inline = (t) => escapeHtml(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    if (lines.length && lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
    return `<p>${inline(lines.join(" "))}</p>`;
  }).join("");
}
// What the master says after a right answer: his short line, or the old explanation as a fallback.
const doneLine = (step) => step.done || step.explain;


// A puzzles step becomes a few move steps taken from the real puzzle set.
async function expandSteps(steps) {
  const out = [];
  for (const step of steps) {
    if (step.type !== "puzzles") {
      out.push(step);
      continue;
    }
    const academy = getState().academy;
    const seen = new Set(academy.seen || []);
    let pool = [];
    try {
      pool = (await puzzlesBetween(step.minRating ?? 0, step.maxRating ?? 9999)).filter((p) => p.themes.includes(step.theme));
    } catch {
      pool = [];
    }
    let fresh = pool.filter((p) => !seen.has(p.id));
    if (fresh.length < (step.count ?? 3)) fresh = pool;
    const picked = [];
    while (picked.length < (step.count ?? 3) && fresh.length) {
      picked.push(fresh.splice(Math.floor(Math.random() * fresh.length), 1)[0]);
    }
    picked.forEach((puzzle, index) => {
      academy.seen = [...(academy.seen || []), puzzle.id].slice(-300);
      const game = new Chess(puzzle.fen);
      const moves = puzzle.moves.split(" ");
      game.move(uciMove(moves[0]));
      let line = moves.slice(1);
      if (line.length % 2 === 0) line = line.slice(0, -1);
      const theme = THEMES[step.theme];
      out.push({
        type: "move",
        puzzle: true,
        prompt: `Puzzle ${index + 1} of ${picked.length}: ${theme ? theme.title : "tactic"}. Find the best move for ${game.turn() === "w" ? "White" : "Black"}.`,
        say: `${game.turn() === "w" ? "White" : "Black"} to play. ${theme ? `Look for ${theme.title.toLowerCase()}.` : "Find the best move."}`,
        done: "That's the move. Real puzzles come from real games, so this idea will come back.",
        fen: game.fen(),
        line,
        hint: theme ? theme.text : "Look for a check, a capture or a threat.",
        explain: "That is the move. Real puzzles come from real games, so the idea you just used will come back.",
      });
    });
  }
  return out;
}

export function createLessonRunner(hooks) {
  const board = $("lessonBoard");
  const wrap = $("lessonWrap");
  const action = $("lessonAction");
  const second = $("lessonSecond");
  const stage = $("lessonBody");
  const coach = $("coach");
  const sayEl = $("lessonSay");
  const verdict = $("lessonVerdict");
  const masterFace = $("masterFace");
  const readEl = $("lessonRead");

  for (const mood of ["ask", "good", "bad"]) new Image().src = `assets/master/aurelius-${mood}.svg`; // no flicker on the swap

  let run = null; // the lesson being played
  let game = null; // the position on the board
  let ctrl = null; // state of the current step
  let orientation = "w";
  let marks = null;
  let busy = false;

  bindBoard(board, (square) => onSquare(square));
  $("lessonClose").addEventListener("click", () => {
    if (!run) return;
    if (run.index > 0 && !run.finished && !window.confirm("Leave this lesson? You will lose your progress in it.")) return;
    close();
  });
  $("doneBack").addEventListener("click", close);
  $("doneNext").addEventListener("click", () => {
    const next = hooks.nextLesson && run ? hooks.nextLesson(run.lesson) : null;
    close();
    if (next) setTimeout(() => open(next.lesson, next.chapter), 60);
  });
  $("doneAgain").addEventListener("click", () => {
    if (!run) return;
    const { lesson, chapter } = run;
    close();
    setTimeout(() => open(lesson, chapter), 60);
  });

  function close() {
    const chapter = run ? run.chapter : null;
    run = null;
    game = null;
    ctrl = null;
    $("lessonView").classList.add("hidden");
    document.body.classList.remove("in-lesson");
    hooks.onClose?.(chapter);
  }

  async function open(lesson, chapter) {
    $("lessonView").classList.remove("hidden");
    document.body.classList.add("in-lesson");
    $("lessonDone").classList.add("hidden");
    $("lessonBody").classList.remove("hidden");
    $("lessonFoot").classList.remove("hidden");
    $("lessonKind").textContent = "";
    speak("Setting up the board...");
    wrap.classList.add("hidden");
    clearBanner();
    action.classList.add("hidden");
    second.classList.add("hidden");
    $("lessonFill").style.width = "0%";
    $("lessonView").style.setProperty("--accent", `var(--ch${chapter.number})`);
    const steps = await expandSteps(lesson.steps);
    run = { lesson, chapter, steps, index: 0, mistakes: 0, finished: false };
    showStep();
  }

  /* ---------- a step ---------- */

  function setAction(label, handler) {
    if (!label) {
      action.classList.add("hidden");
      action.onclick = null;
      return;
    }
    action.textContent = label;
    action.classList.remove("hidden");
    action.disabled = false;
    action.onclick = handler;
  }

  function setSecond(label, handler) {
    if (!label) {
      second.classList.add("hidden");
      second.onclick = null;
      return;
    }
    second.textContent = label;
    second.classList.remove("hidden");
    second.onclick = handler;
  }

  // The master's speech bubble. mood: "" (asking), "good", "bad" or "hint" (changes the face and the colour).
  function speak(text, mood = "") {
    sayEl.textContent = text || "";
    coach.className = `coach-row ${mood}`.trim();
    // Professor Aurelius looks happy after a right answer, unhappy after a miss, and thoughtful otherwise.
    masterFace.src = `assets/master/aurelius-${mood === "good" ? "good" : mood === "bad" ? "bad" : "ask"}.svg`;
    void coach.offsetWidth; // restart the little bounce
    coach.classList.add("talk");
  }

  // good and bad also colour the bottom bar and name the verdict ("Great!", "Not quite") there.
  function showBanner(kind, title, text) {
    speak(text, kind);
    verdict.textContent = kind === "good" || kind === "bad" ? title : "";
    $("lessonFoot").classList.toggle("good", kind === "good");
    $("lessonFoot").classList.toggle("bad", kind === "bad");
  }

  function clearBanner() {
    verdict.textContent = "";
    $("lessonFoot").classList.remove("good", "bad");
  }

  // The board gets the room left under the master. The master row and the bottom bar both have a fixed height,
  // so the board is sized once per step and never jumps when feedback appears. A multiple of 8 pixels keeps the
  // squares whole.
  function fitLessonBoard() {
    if (wrap.classList.contains("hidden")) return;
    const body = stage;
    if (body.classList.contains("hidden")) return;
    const style = getComputedStyle(wrap);
    const bar = wrap.querySelector(".eval-bar:not(.hidden)") ? 30 : 0;
    const width = wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - bar;
    const top = wrap.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop;
    const room = body.clientHeight - top - 12;
    // A theory page keeps the board to under half the screen, so the text under it has room to read.
    const cap = readEl.classList.contains("hidden") ? Infinity : Math.floor(body.clientHeight * 0.4);
    const size = Math.max(160, Math.min(width, room, cap));
    if (width > 0) board.style.width = `${Math.floor(size / 8) * 8}px`;
  }
  window.addEventListener("resize", fitLessonBoard);

  function progress(done = false) {
    const total = run.steps.length;
    $("lessonFill").style.width = `${Math.round(((run.index + (done ? 1 : 0)) / total) * 100)}%`;
    $("lessonCount").textContent = `${run.index + 1} / ${total}`;
  }

  function stepFinished() {
    progress(true);
    sound.correct();
    setSecond(null);
    setAction(run.index === run.steps.length - 1 ? "Finish" : "Continue", next);
  }

  function next() {
    if (!run) return;
    if (run.index >= run.steps.length - 1) return complete();
    run.index += 1;
    showStep();
  }

  function drawStepBoard(extra = {}) {
    if (!game) return;
    const history = game.history({ verbose: true });
    const last = history[history.length - 1];
    drawBoard(board, {
      game,
      orientation,
      selected: ctrl && ctrl.selected,
      targets: ctrl && ctrl.selected ? legalTargets(game, ctrl.selected) : new Map(),
      lastMove: ctrl && ctrl.showLast && last ? { from: last.from, to: last.to } : null,
      hint: ctrl ? ctrl.hint : null,
      marks,
      locked: !ctrl || ctrl.locked,
      ...extra,
    });
  }

  function showStep() {
    const step = run.steps[run.index];
    progress();
    clearBanner();
    setSecond(null);
    setAction(null);
    busy = false;
    $("lessonKind").textContent = step.puzzle ? "Solve the puzzle" : KIND[step.type] || "";
    speak(step.say || step.prompt || "");
    stage.classList.remove("enter");
    void stage.offsetWidth;
    stage.classList.add("enter");
    marks = step.marks || null;
    game = null;
    ctrl = null;
    const theory = step.type === "read" || step.type === "quiz";
    readEl.classList.toggle("hidden", !theory);
    readEl.innerHTML = "";
    coach.classList.toggle("hidden", step.type === "read");
    stage.classList.toggle("theory", theory);
    const hasBoard = !!step.fen;
    wrap.classList.toggle("hidden", !hasBoard);
    if (hasBoard) {
      game = new Chess(step.fen);
      orientation = step.orientation || game.turn();
    }
    $("lessonBody").scrollTop = 0;

    if (step.type === "squares") startSquares(step);
    else if (step.type === "move") startMove(step);
    else if (step.type === "play") startPlay(step);
    else if (step.type === "read") startRead(step);
    else if (step.type === "quiz") startQuiz(step);
    if (hasBoard) {
      drawStepBoard();
      window.dispatchEvent(new Event("resize"));
      fitLessonBoard();
    }
  }

  function mistake() {
    run.mistakes += 1;
    sound.wrong();
    haptic("error");
    board.classList.remove("shake");
    void board.offsetWidth;
    board.classList.add("shake");
    setTimeout(() => board.classList.remove("shake"), 400);
  }

  /* ---------- theory: a page to read, and a quick check ---------- */

  function startRead(step) {
    ctrl = { locked: true, done: true, selected: null };
    readEl.innerHTML = `${step.say ? `<p class="read-cap">${escapeHtml(step.say)}</p>` : ""}${step.title ? `<h3>${escapeHtml(step.title)}</h3>` : ""}${theoryHtml(step.text)}`;
    readEl.scrollTop = 0;
    progress(true);
    setAction(run.index === run.steps.length - 1 ? "Finish" : "Continue", next);
  }

  function startQuiz(step) {
    ctrl = { locked: true, done: false, wrong: 0, selected: null };
    readEl.innerHTML = `<div class="quiz-opts">${step.options.map((o, i) => `<button type="button" class="quiz-opt" data-i="${i}">${escapeHtml(o)}</button>`).join("")}</div>`;
    readEl.querySelector(".quiz-opts").onclick = (event) => {
      const button = event.target.closest(".quiz-opt");
      if (!button || ctrl.done || button.disabled) return;
      const picked = Number(button.dataset.i);
      if (picked === step.answer) {
        ctrl.done = true;
        button.classList.add("right");
        showBanner("good", praise(), doneLine(step));
        return stepFinished();
      }
      ctrl.wrong += 1;
      mistake();
      button.disabled = true;
      button.classList.add("wrong");
      if (ctrl.wrong >= 2) {
        ctrl.done = true;
        readEl.querySelector(`[data-i="${step.answer}"]`).classList.add("right");
        showBanner("bad", "Here it is", doneLine(step));
        return stepFinished();
      }
      showBanner("bad", "Not quite", step.hint || "Have another look at the page before it.");
    };
  }

  /* ---------- squares ---------- */

  function startSquares(step) {
    ctrl = { locked: false, picked: new Set(), wrong: 0, done: false, selected: null };
    marks = step.marks || null;
    setAction("Check", () => checkSquares(step));
    action.disabled = true;
  }

  function squareMarks(step, extra = []) {
    const base = (step.marks && step.marks.squares) || [];
    return { arrows: (step.marks && step.marks.arrows) || [], squares: [...base, ...extra] };
  }

  function checkSquares(step) {
    if (ctrl.done) return;
    const want = new Set(step.targets);
    const got = ctrl.picked;
    const missing = [...want].filter((sq) => !got.has(sq));
    const extra = [...got].filter((sq) => !want.has(sq));
    if (!missing.length && !extra.length) {
      ctrl.done = true;
      ctrl.locked = true;
      marks = squareMarks(step, step.targets.map((sq) => ({ sq, color: "green" })));
      showBanner("good", praise(), doneLine(step));
      drawStepBoard();
      return stepFinished();
    }
    ctrl.wrong += 1;
    mistake();
    if (ctrl.wrong >= 3) {
      ctrl.done = true;
      ctrl.locked = true;
      marks = squareMarks(step, step.targets.map((sq) => ({ sq, color: "green" })));
      showBanner("bad", "Here they are", doneLine(step));
      drawStepBoard();
      return stepFinished();
    }
    const parts = [];
    if (missing.length) parts.push(`${missing.length} missing`);
    if (extra.length) parts.push(`${extra.length} too many`);
    showBanner("bad", "Not quite", `Not quite: ${parts.join(", ")}. I cleared the wrong ones, try again.`);
    for (const sq of extra) got.delete(sq);
    renderPicked(step);
  }

  function renderPicked(step) {
    marks = squareMarks(step, [...ctrl.picked].map((sq) => ({ sq, color: "blue" })));
    action.disabled = ctrl.picked.size === 0;
    drawStepBoard();
  }

  /* ---------- move ---------- */

  function startMove(step) {
    ctrl = { locked: false, idx: 0, wrong: 0, done: false, selected: null, hint: null, showLast: false };
    marks = null;
    setSecond("Hint", () => hintMove(step));
  }

  function hintMove(step) {
    if (!ctrl || ctrl.done || busy) return;
    ctrl.hintLevel = (ctrl.hintLevel || 0) + 1;
    const target = uciMove(step.line[ctrl.idx]);
    if (ctrl.hintLevel === 1) {
      showBanner("hint", "Hint", step.hint);
    } else if (ctrl.hintLevel === 2) {
      ctrl.hint = { from: target.from };
      showBanner("hint", "Hint", `${step.hint} The glowing piece is the one to move.`);
      setSecond("Show me", () => revealMove(step));
    }
    drawStepBoard();
  }

  async function revealMove(step) {
    if (!ctrl || ctrl.done || busy) return;
    run.mistakes += 1;
    ctrl.hint = null;
    ctrl.selected = null;
    await playLine(step, step.line[ctrl.idx], true);
  }

  async function onMoveSquare(step, square) {
    if (ctrl.done || busy) return;
    const piece = game.get(square);
    if (ctrl.selected) {
      const targets = legalTargets(game, ctrl.selected);
      if (targets.has(square)) {
        const from = ctrl.selected;
        ctrl.selected = null;
        return attemptMove(step, from, square);
      }
    }
    ctrl.selected = piece && piece.color === game.turn() ? (ctrl.selected === square ? null : square) : null;
    drawStepBoard();
  }

  async function attemptMove(step, from, to) {
    let promotion = "";
    const piece = game.get(from);
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
      promotion = await askPromotion($("lessonPromo"), board, piece.color);
      if (!promotion) return drawStepBoard();
    }
    const uci = from + to + promotion;
    const expected = step.line[ctrl.idx];
    const alternative = ctrl.idx === 0 && (step.alt || []).includes(uci);
    if (uci === expected || alternative) {
      ctrl.hint = null;
      clearBanner();
      // a miss or a hint coloured the bubble: he goes back to his normal voice once the move is right
      if (coach.classList.contains("bad") || coach.classList.contains("hint")) speak(step.say || step.prompt || "");
      await playLine(step, uci, false, alternative);
    } else {
      ctrl.wrong += 1;
      mistake();
      drawStepBoard();
      if (ctrl.wrong === 1) showBanner("bad", "Not that move", step.hint);
      else if (ctrl.wrong === 2) {
        const target = uciMove(expected);
        ctrl.hint = { from: target.from };
        showBanner("bad", "Still not it", "The glowing piece is the one to move.");
        drawStepBoard();
      } else showBanner("bad", "Keep trying", "Tap Show me if you want to see it.");
      if (ctrl.wrong >= 2) setSecond("Show me", () => revealMove(step));
    }
  }

  // Plays the player's move, then the opponent's forced reply, until the line is over.
  async function playLine(step, uci, shown, alternative = false) {
    busy = true;
    ctrl.showLast = true;
    const played = game.move(uciMove(uci));
    if (!played) {
      busy = false;
      return;
    }
    ctrl.idx += 1;
    drawStepBoard();
    moveSound(played, game.inCheck());
    if (alternative || ctrl.idx >= step.line.length) {
      return finishMove(step, shown);
    }
    await sleep(520);
    if (!run) return;
    const reply = game.move(uciMove(step.line[ctrl.idx]));
    ctrl.idx += 1;
    drawStepBoard();
    if (reply) moveSound(reply, game.inCheck());
    busy = false;
    if (ctrl.idx >= step.line.length) return finishMove(step, shown);
    if (shown) {
      await sleep(350);
      busy = true;
      return playLine(step, step.line[ctrl.idx], true);
    }
  }

  function finishMove(step, shown) {
    busy = false;
    ctrl.done = true;
    ctrl.locked = true;
    ctrl.selected = null;
    showBanner(shown ? "bad" : "good", shown ? "Here is the move" : praise(), doneLine(step));
    drawStepBoard();
    stepFinished();
  }

  /* ---------- play (against the engine) ---------- */

  function startPlay(step) {
    ctrl = { locked: false, selected: null, moves: 0, done: false, hint: null, showLast: true, fails: 0 };
    marks = null;
    setSecond("Hint", () => {
      if (!ctrl || ctrl.done || busy) return;
      showBanner("hint", "Hint", step.hint);
    });
  }

  async function onPlaySquare(step, square) {
    if (ctrl.done || busy) return;
    const piece = game.get(square);
    if (ctrl.selected) {
      const targets = legalTargets(game, ctrl.selected);
      if (targets.has(square)) {
        const from = ctrl.selected;
        ctrl.selected = null;
        return playerMove(step, from, square);
      }
    }
    ctrl.selected = piece && piece.color === game.turn() ? (ctrl.selected === square ? null : square) : null;
    drawStepBoard();
  }

  async function playerMove(step, from, to) {
    let promotion;
    const piece = game.get(from);
    if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
      promotion = await askPromotion($("lessonPromo"), board, piece.color);
      if (!promotion) return drawStepBoard();
    }
    const me = game.turn();
    const move = game.move({ from, to, promotion });
    if (!move) return;
    ctrl.moves += 1;
    clearBanner();
    drawStepBoard();
    moveSound(move, game.inCheck());
    if (game.isCheckmate()) return playDone(step, step.goal === "mate");
    if (step.goal === "promote" && move.promotion) return playDone(step, true);
    if (game.isStalemate()) return playFail(step, "Stalemate. The game is a draw, so it does not count. Leave the other king a move.");
    if (game.isDraw() || game.isInsufficientMaterial()) return playFail(step, "That is a draw. Try again and keep winning chances.");
    if (ctrl.moves >= step.maxMoves + 3) return playFail(step, "That took too long. Look for a faster plan.");
    busy = true;
    await sleep(380);
    if (!run) return;
    const analysis = await analyzeFen(game.fen(), { sfDepth: 10, sfTime: 120, depth: 3, budget: 200 });
    if (!run) return;
    if (analysis && analysis.best) {
      const reply = game.move({ from: analysis.best.from, to: analysis.best.to, promotion: analysis.best.promotion });
      if (reply) moveSound(reply, game.inCheck());
    }
    busy = false;
    drawStepBoard();
    if (game.isCheckmate()) return playFail(step, "Oh no, you got checkmated. Try again.");
    const pawnLost = step.goal === "promote" && !game.board().some((row) => row.some((p) => p && p.type === "p" && p.color === me));
    if (pawnLost) return playFail(step, "You lost the pawn. Try again.");
    if (game.isStalemate()) return playFail(step, "Stalemate. The game is a draw, so it does not count.");
    if (game.isDraw()) return playFail(step, "That is a draw. Try again.");
  }

  function playFail(step, text) {
    busy = false;
    ctrl.fails += 1;
    mistake();
    ctrl.locked = true;
    showBanner("bad", "Not this time", text);
    drawStepBoard();
    setSecond(null);
    setAction("Try again", () => {
      game = new Chess(step.fen);
      ctrl = { locked: false, selected: null, moves: 0, done: false, hint: null, showLast: true, fails: ctrl.fails };
      clearBanner();
      setAction(null);
      setSecond("Hint", () => showBanner("hint", "Hint", step.hint));
      drawStepBoard();
    });
  }

  function playDone(step, ok) {
    busy = false;
    if (!ok) return playFail(step, "That ends the game without the result you need.");
    ctrl.done = true;
    ctrl.locked = true;
    showBanner("good", step.goal === "mate" ? "Checkmate!" : praise(), doneLine(step));
    drawStepBoard();
    stepFinished();
  }

  /* ---------- board taps ---------- */

  function onSquare(square) {
    if (!run || !ctrl) return;
    const step = run.steps[run.index];
    if (step.type === "move") return onMoveSquare(step, square);
    if (step.type === "play") return onPlaySquare(step, square);
    if (step.type === "squares" && !ctrl.done && !ctrl.locked) {
      if (ctrl.picked.has(square)) ctrl.picked.delete(square);
      else ctrl.picked.add(square);
      clearBanner();
      renderPicked(step);
    }
  }

  /* ---------- the end ---------- */

  function complete() {
    const { lesson, chapter, steps, mistakes } = run;
    run.finished = true;
    const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
    const academy = getState().academy;
    const before = academy.lessons[lesson.id] || { stars: 0, plays: 0 };
    const first = !before.stars;
    const xp = first ? 20 + stars * 10 : 5 + stars * 2;
    const { levelUp } = awardXp(xp, { toastLevelUp: false }); // the result screen announces a level up itself
    academy.lessons[lesson.id] = { stars: Math.max(before.stars, stars), plays: (before.plays || 0) + 1, at: Date.now() };
    markPlayedToday();
    saveState();

    $("lessonBody").classList.add("hidden");
    $("lessonFoot").classList.add("hidden");
    $("lessonDone").classList.remove("hidden");
    $("lessonFill").style.width = "100%";
    $("doneTitle").textContent = stars === 3 ? "Perfect lesson!" : "Lesson complete";
    $("doneLesson").textContent = `${chapter.title} - ${lesson.title}`;
    $("doneMistakes").textContent = String(mistakes);
    $("doneSteps").textContent = String(steps.length);
    $("doneStars").innerHTML = [1, 2, 3].map((n) => `<i class="star${n <= stars ? " on" : ""}" style="--d:${n * 0.18}s"></i>`).join("");
    const milestone = hooks.celebrate ? hooks.celebrate(lesson, chapter, first) : null;
    const more = levelUp || (milestone ? milestone.text : "");
    const note = $("doneMore");
    note.innerHTML = milestone && !levelUp ? `<strong>${milestone.title}</strong>${milestone.text}` : "";
    if (!(milestone && !levelUp)) note.textContent = more || "";
    note.classList.toggle("milestone", !!milestone);
    note.classList.toggle("hidden", !more);
    $("doneNext").classList.toggle("hidden", !(hooks.nextLesson && hooks.nextLesson(lesson)));
    sound.win?.();
    confetti({ count: milestone ? (milestone.big ? 220 : 150) : levelUp ? 120 : stars === 3 ? 90 : 50, duration: milestone ? 2400 : 1600 });
    if (levelUp || milestone) setTimeout(() => sound.streak?.(), 500);
    if (milestone?.big) setTimeout(() => confetti({ count: 120, duration: 2000 }), 900);
    // The stars land one by one, each with a tap, then the finish.
    for (let n = 1; n <= stars; n += 1) setTimeout(() => haptic("medium"), 180 * n);
    setTimeout(() => haptic(stars === 3 ? "heavy" : "success"), 180 * stars + 200);
    $("doneProf").src = stars === 3 ? "assets/master/aurelius-good.svg" : "assets/master/aurelius-ask.svg";
    if (stars === 3) maybeAskForRating();
    hooks.onComplete?.(lesson, chapter);
  }

  return { open, close, get active() { return !!run; } };
}
