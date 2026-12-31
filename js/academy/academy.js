// The Learn tab: a path of chapters, sections and lessons. Everything is open; the app only suggests
// what to do next. XP and stars are rewards, never gates.

import { CHAPTERS } from "./content/index.js";
import { createLessonRunner } from "./lesson.js";
import { currentStreak, getState, saveState, todayKey } from "../store.js";
import { sound } from "../sound.js";

const $ = (id) => document.getElementById(id);

const START_CHAPTER = { beginner: 0, casual: 1, advanced: 2 };
const ICONS = {
  board: '<path d="M3 3h18v18H3z"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4Z"/><path d="M12 5v15"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  whiteflag: '<path d="M5 21V4"/><path d="M5 5c4-2 6 2 10 0 2-1 3-1 4 0v8c-1-1-2-1-4 0-4 2-6-2-10 0"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  wrench: '<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 7v10M18 11c0 4-6 3-12 6"/>',
  userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21c1-5 3-7 7-7s5 1 6 3"/><path d="M19 8v6M16 11h6"/>',
  finish: '<path d="M5 21V4"/><path d="M5 4h14v9H5"/><path d="M5 8.500h14M10 4v9M15 4v9"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4"/><path d="M7 17l-3 3"/><path d="M3 19l2 2"/>',
  pawn: '<circle cx="12" cy="7" r="3"/><path d="M9.500 20c0-4 1-6 2.500-7.500 1.500 1.500 2.500 3.500 2.500 7.500"/><path d="M7 20h10"/>',
  rook: '<path d="M6 20h12"/><path d="M8 20v-9M16 20v-9"/><path d="M7 11V5h3v2h4V5h3v6z"/>',
  bishop: '<path d="M12 2.500v2"/><path d="M12 4.500c3 2 4 5 4 7 0 1.500-1.500 2.500-4 2.500s-4-1-4-2.500c0-2 1-5 4-7z"/><path d="M12 7v4M10 9h4"/><path d="M9.500 14c0 3-1 4.500-2.500 6h10c-1.500-1.500-2.500-3-2.500-6"/>',
  knight: '<path d="M7 20h11"/><path d="M9 20c0-4 1-6 3-8-3 .5-6-.5-6-3l4-5.500 1 1.500c4 0 8 3 8 9 0 2.500-.5 4-.5 6"/><circle cx="11.500" cy="8" r=".7"/>',
  queen: '<path d="M5 20h14"/><path d="M6 20 4 9l4 4 4-7 4 7 4-4-2 11"/><circle cx="4" cy="8" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="20" cy="8" r="1"/>',
  king: '<path d="M12 2v5M9.500 4.500h5"/><path d="M6 20h12"/><path d="M7 20 5 11c0-3 3-4 7-4s7 1 7 4l-2 9"/>',

};
// One piece (or crossed swords) for each chapter.
const CHAPTER_ICONS = ["pawn", "king", "knight", "rook", "bishop", "queen", "swords", "book"];
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.board}</svg>`;

export function createAcademyView(hooks = {}) {
  let sheetLesson = null;

  const academy = () => getState().academy;
  const lessonList = () => CHAPTERS.flatMap((chapter) => chapter.sections.flatMap((section) => section.lessons.map((lesson) => ({ lesson, chapter, section }))));
  const stars = (id) => (academy().lessons[id] ? academy().lessons[id].stars : 0);

  const runner = createLessonRunner({
    nextLesson: (lesson) => {
      const all = lessonList();
      const index = all.findIndex((entry) => entry.lesson.id === lesson.id);
      return index >= 0 && index < all.length - 1 ? all[index + 1] : null;
    },
    // A milestone only when this lesson was the last one left: finishing a section or a whole chapter.
    celebrate: (lesson, chapter, first) => {
      if (!first) return null;
      const section = chapter.sections.find((s) => s.lessons.some((l) => l.id === lesson.id));
      const count = (lessons) => `${lessons.length} lessons, ${lessons.reduce((n, l) => n + stars(l.id), 0)} of ${lessons.length * 3} stars`;
      const chapterLessons = chapter.sections.flatMap((s) => s.lessons);
      if (chapterLessons.every((l) => stars(l.id) > 0)) return { big: true, title: `Chapter ${chapter.number} complete`, text: `${chapter.title}: ${count(chapterLessons)}. A real milestone.` };
      if (section && section.lessons.every((l) => stars(l.id) > 0)) return { big: false, title: "Section complete", text: `${section.title}: ${count(section.lessons)}. On to the next one.` };
      return null;
    },
    onComplete: () => render(),
    onClose: (chapter) => {
      render();
      // Leaving a lesson returns to its chapter's list of lessons, however the lesson was started.
      if (chapter && (!currentChapter || currentChapter.id !== chapter.id || $("chapterView").classList.contains("hidden"))) openChapter(chapter, true);
      hooks.refresh?.();
    },
  });

  // Lessons finished with 1 or 2 stars come back for practice: a 1-star lesson after 12 hours, a 2-star one after a day.
  const COOL_DOWN = { 1: 12 * 3600 * 1000, 2: 24 * 3600 * 1000 };
  function weakLessons() {
    const now = Date.now();
    return lessonList()
      .filter(({ lesson }) => {
        const result = academy().lessons[lesson.id];
        return result && result.stars > 0 && result.stars < 3 && now - (result.at || 0) >= COOL_DOWN[result.stars];
      })
      .sort((a, b) => (academy().lessons[a.lesson.id].at || 0) - (academy().lessons[b.lesson.id].at || 0));
  }

  // The lesson to do next: the first one you have not finished, from your starting chapter on.
  function recommended() {
    const all = lessonList().filter((entry) => entry.lesson.steps.length);
    const start = START_CHAPTER[academy().level] || 0;
    const startId = CHAPTERS[Math.min(start, CHAPTERS.length - 1)].id;
    const from = all.findIndex((entry) => entry.chapter.id === startId);
    const ordered = [...all.slice(Math.max(0, from)), ...all.slice(0, Math.max(0, from))];
    return ordered.find((entry) => !stars(entry.lesson.id)) || null;
  }

  function render() {
    const state = academy();
    $("learnStart").classList.toggle("hidden", !!state.level);
    $("learnHome").classList.toggle("hidden", !state.level);
    if (!state.level) return;

    const next = recommended();
    const button = $("learnContinue");
    button.classList.toggle("hidden", !next);
    if (next) {
      const label = document.createElement("small");
      label.textContent = academy().lessons[next.lesson.id] ? "Continue" : "Up next";
      const title = document.createElement("b");
      title.textContent = next.lesson.title;
      button.replaceChildren(label, title);
    }
    renderToday();
    $("courseCount").textContent = `${CHAPTERS.length} chapters`;
    $("courseSub").textContent = `${CHAPTERS.length} chapters`;
    $("courseToggle").onclick = () => {
      sound.tap();
      $("courseSheet").classList.remove("hidden");
    };

    // The course is a short list of chapters; a chapter opens as its own full-screen list of lessons.
    const path = $("learnPath");
    path.innerHTML = "";
    // Your own games are part of the course: a row like a chapter, for the blunders, mistakes and slips you have made.
    const mine = getState().gameMistakes;
    if (mine.length) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "chapter-row2 own-games";
      row.style.setProperty("--accent", "var(--ch6)");
      const kinds = ["blunder", "mistake", "inaccuracy"].map((g) => [g, mine.filter((m) => m.grade === g).length]);
      row.innerHTML = `<span class="chapter-icon">${icon("flag")}</span><span class="chapter-text"><small>Your own games</small><b>Your game mistakes</b></span><span class="chapter-count">${mine.length}</span><span class="chapter-meter"><i style="width:100%"></i></span>`;
      row.title = kinds.map(([g, n]) => `${n} ${g === "inaccuracy" ? "slips" : g + "s"}`).join(", ");
      row.addEventListener("click", () => hooks.onOpenMistakes?.());
      path.appendChild(row);
    }
    for (const chapter of CHAPTERS) {
      if (chapter.theory) {
        const sep = document.createElement("p");
        sep.className = "chapter-sep";
        sep.textContent = "Go deeper: the theory";
        path.appendChild(sep);
      }
      path.appendChild(chapterRow(chapter));
    }
    // After the theory: the greatest games ever played.
    const sep = document.createElement("p");
    sep.className = "chapter-sep";
    sep.textContent = "The greatest games";
    path.appendChild(sep);
    const gamesRow = document.createElement("button");
    gamesRow.type = "button";
    gamesRow.className = "chapter-row2 games-row";
    gamesRow.style.setProperty("--accent", "var(--ch8)");
    gamesRow.innerHTML = `<span class="chapter-icon">${icon("crown")}</span><span class="chapter-text"><small>Watch, step through or play</small><b>Classic games</b></span><span class="chapter-count">${hooks.gamesDone ? hooks.gamesDone() : 0}/8</span><span class="chapter-meter"><i style="width:${hooks.gamesDone ? Math.round((hooks.gamesDone() / 8) * 100) : 0}%"></i></span>`;
    gamesRow.addEventListener("click", () => {
      sound.tap();
      $("courseSheet").classList.add("hidden");
      hooks.onOpenGames?.();
    });
    path.appendChild(gamesRow);
    if (currentChapter && !$("chapterView").classList.contains("hidden")) renderChapter(currentChapter, next);
  }

  /* ---------- today: the daily puzzle, this week, one thing to fix from your own games ---------- */

  const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
  const esc = (text) => String(text ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /** The one habit your saved mistakes point at most, in a sentence, or "" when there is not enough to say. */
  function habit(mistakes) {
    const kinds = { hang: 0, tactic: 0, threat: 0, mate: 0 };
    for (const m of mistakes) {
      const why = String(m.why || "");
      if (/checkmate/i.test(why)) kinds.mate += 1;
      else if (/passed up|missed|could have captured/i.test(why)) kinds.tactic += 1;
      else if (/was threatening/i.test(why)) kinds.threat += 1;
      else if (/can be taken|wins your|takes your|cost you/i.test(why)) kinds.hang += 1;
    }
    const [kind, count] = Object.entries(kinds).sort((a, b) => b[1] - a[1])[0];
    if (count < 2) return "";
    return { hang: "You leave pieces where they can be taken.", tactic: "You walk past winning tactics.", threat: "You miss what your opponent is threatening.", mate: "You allow checkmates you could see coming." }[kind];
  }

  function renderToday() {
    const st = getState();
    const rows = [];
    const dailyDone = ((st.puzzle || {}).dailyPuzzle || {}).date === todayKey();
    rows.push({ id: "daily", title: "Daily puzzle", text: dailyDone ? "Done today. A new one tomorrow." : "The same puzzle for everyone. A bonus for solving it.", tone: dailyDone ? "done" : "go" });

    // This week, Monday to Sunday.
    const now = new Date();
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    const played = new Set(st.daily.days);
    const today = todayKey();
    const week = DAY_LETTERS.map((letter, i) => {
      const key = todayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
      return `<i class="wd${played.has(key) ? " on" : ""}${key === today ? " today" : ""}">${letter}</i>`;
    }).join("");
    const streak = currentStreak(st);

    const fix = st.gameMistakes[0];
    const tip = habit(st.gameMistakes);
    const tile = (name, kind) => `<span class="td-icon ${kind}">${icon(name)}</span>`;
    const weak = weakLessons();
    // The top of the page: your streak, then the habit to fix.
    $("todayTop").innerHTML = [
      `<div class="today-week" aria-label="This week"><b>${streak ? `${streak} day streak` : "Play today to start a streak"}</b><span class="tw-days">${week}</span></div>`,
      tip ? `<div class="today-habit"><small>Habit to fix</small><b>${esc(tip)}</b></div>` : "",
    ].join("");
    const html = [
      ...rows.map((r) => `<button type="button" class="today-row ${r.tone}" data-today="${r.id}">${tile("calendar", "t-daily")}<span><b>${r.title}</b><small>${r.text}</small></span><em class="cta">${r.tone === "done" ? "Done" : "Play"}</em></button>`),
      fix ? `<button type="button" class="today-row go" data-today="fix">${tile("wrench", "t-fix")}<span><b>Fix this from your game</b><small>${esc(fix.played)}: ${esc(String(fix.why || "a better move was there").replace(/\.$/, ""))}</small></span><em class="cta">Fix</em></button>` : "",
      weak.length ? `<button type="button" class="today-row go" data-today="weak">${tile("layers", "t-weak")}<span><b>Weak spots</b><small>${weak.length} lesson${weak.length === 1 ? "" : "s"} to go over again</small></span><em class="cta">Review</em></button>` : "",
      hooks.openingsCount && hooks.openingsCount() ? `<button type="button" class="today-row go" data-today="openings">${tile("branch", "t-open")}<span><b>Your openings</b><small>What the engine thinks of the lines you play</small></span><em class="cta">Open</em></button>` : "",
    ].join("");
    $("todayRows").innerHTML = html;
    $("todayRows").onclick = (event) => {
      const row = event.target.closest("[data-today]");
      if (!row) return;
      if (row.dataset.today === "daily") hooks.onDaily?.();
      if (row.dataset.today === "fix") hooks.onPracticeMistakes?.();
      if (row.dataset.today === "weak") {
        const target = weakLessons()[0];
        if (target) runner.open(target.lesson, target.chapter);
      }
      if (row.dataset.today === "openings") hooks.onOpenings?.();
    };
  }

  function chapterRow(chapter) {
    const lessons = chapter.sections.flatMap((section) => section.lessons);
    const done = lessons.filter((lesson) => stars(lesson.id) > 0).length;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "chapter-row2";
    row.style.setProperty("--accent", `var(--ch${chapter.number})`);
    row.innerHTML = `
      <span class="chapter-icon">${icon(CHAPTER_ICONS[chapter.number - 1])}</span>
      <span class="chapter-text"><small>Chapter ${chapter.number}</small><b>${chapter.title}</b></span>
      <span class="chapter-count">${done}/${lessons.length}</span>
      <span class="chapter-meter"><i style="width:${lessons.length ? Math.round((done / lessons.length) * 100) : 0}%"></i></span>`;
    row.addEventListener("click", () => openChapter(chapter));
    return row;
  }

  /* ---------- a chapter: sections and lessons, in their own full-screen list ---------- */

  let currentChapter = null;

  function openChapter(chapter, quiet = false) {
    if (!quiet) sound.tap();
    $("courseSheet").classList.add("hidden");
    currentChapter = chapter;
    renderChapter(chapter, recommended());
    $("chapterView").classList.remove("hidden");
    document.body.classList.add("in-chapter");
    const body = $("chapterBody");
    body.scrollTop = 0;
    body.querySelector(".node.next")?.scrollIntoView({ block: "center" });
  }

  function closeChapter() {
    $("chapterView").classList.add("hidden");
    document.body.classList.remove("in-chapter");
    currentChapter = null;
  }
  $("chapterClose").addEventListener("click", closeChapter);

  function renderChapter(chapter, next) {
    const lessons = chapter.sections.flatMap((section) => section.lessons);
    const done = lessons.filter((lesson) => stars(lesson.id) > 0).length;
    $("chapterTitle").textContent = `Chapter ${chapter.number}: ${chapter.title}`;
    $("chapterSub").textContent = `${done} of ${lessons.length} lessons done`;
    const body = $("chapterBody");
    body.style.setProperty("--accent", `var(--ch${chapter.number})`);
    const keep = body.scrollTop;
    body.innerHTML = "";
    const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
    const banner = document.createElement("div");
    banner.className = "chapter-banner";
    banner.innerHTML = `<span class="cb-icon">${icon(CHAPTER_ICONS[chapter.number - 1])}</span><span class="cb-text"><small>Chapter ${chapter.number}</small><b>${chapter.title}</b></span><span class="cb-pct">${pct}%</span><span class="cb-bar"><i style="width:${pct}%"></i></span>`;
    body.appendChild(banner);
    const blurb = document.createElement("p");
    blurb.className = "chapter-blurb";
    blurb.textContent = chapter.subtitle;
    body.appendChild(blurb);

    // The middlegame chapter ends with positions from your own games.
    if (chapter.id === "c7") {
      const waiting = getState().gameMistakes.length;
      const card = document.createElement("section");
      card.className = "game-positions";
      card.innerHTML = `<div><b>Positions from your own games</b><small>${waiting ? `${waiting} mistake${waiting === 1 ? "" : "s"} waiting. Find the move you missed, then play on.` : "Review a game you played and your biggest mistakes appear here to replay."}</small></div>${waiting ? `<button type="button" class="primary">Practise</button>` : ""}`;
      card.querySelector("button")?.addEventListener("click", () => hooks.onPracticeMistakes?.());
      body.appendChild(card);
    }

    let nodeIndex = 0;
    for (const section of chapter.sections) {
      const title = document.createElement("div");
      title.className = "section-title";
      const sectionDone = section.lessons.filter((l) => stars(l.id) > 0).length;
      title.innerHTML = `<b>${section.title}<span class="section-count${sectionDone === section.lessons.length ? " full" : ""}">${sectionDone}/${section.lessons.length}</span></b><small>${section.blurb}</small>`;
      body.appendChild(title);
      const trail = document.createElement("div");
      trail.className = "trail";
      for (const lesson of section.lessons) {
        const earned = stars(lesson.id);
        const isNext = next && next.lesson.id === lesson.id;
        const offset = [0, 38, 58, 38, 0, -38, -58, -38][nodeIndex % 8];
        nodeIndex += 1;
        const node = document.createElement("button");
        node.type = "button";
        const due = weakLessons().some((entry) => entry.lesson.id === lesson.id);
        node.className = "node" + (earned ? " done" : "") + (isNext ? " next" : "") + (due ? " weak" : "");
        node.style.setProperty("--x", `${offset}px`);
        node.setAttribute("aria-label", `${lesson.title}, ${earned} of 3 stars`);
        node.innerHTML = `
          <span class="node-disc">${earned ? icon("check") : `<b>${nodeIndex}</b>`}</span>
          <span class="node-stars">${[1, 2, 3].map((n) => `<i class="star${n <= earned ? " on" : ""}"></i>`).join("")}</span>
          <span class="node-name">${lesson.title}</span>
          ${isNext ? `<span class="node-flag">${earned ? "Next" : "Start"}</span>` : ""}`;
        node.addEventListener("click", () => openSheet(lesson, chapter, section));
        trail.appendChild(node);
      }
      body.appendChild(trail);
    }
    body.scrollTop = keep;
  }

  /* ---------- the sheet before a lesson ---------- */

  function openSheet(lesson, chapter, section) {
    sheetLesson = { lesson, chapter };
    sound.tap();
    const earned = stars(lesson.id);
    $("startIcon").innerHTML = icon(CHAPTER_ICONS[chapter.number - 1]);
    $("startIcon").style.setProperty("--accent", `var(--ch${chapter.number})`);
    $("startTitle").textContent = lesson.title;
    $("startMeta").textContent = `${chapter.title} - ${section.title} - ${lesson.steps.length} steps`;
    $("startGoal").textContent = lesson.goal;
    $("startStars").innerHTML = [1, 2, 3].map((n) => `<i class="star big${n <= earned ? " on" : ""}"></i>`).join("");
    $("startGo").textContent = earned ? "Play again" : "Start lesson";
    $("startSheet").classList.remove("hidden");
  }

  function closeSheet() {
    $("startSheet").classList.add("hidden");
  }

  $("startBackdrop").addEventListener("click", closeSheet);
  $("startClose").addEventListener("click", closeSheet);
  $("startGo").addEventListener("click", () => {
    if (!sheetLesson) return;
    const { lesson, chapter } = sheetLesson;
    closeSheet();
    runner.open(lesson, chapter);
  });

  $("learnContinue").addEventListener("click", () => {
    const next = recommended();
    if (next) runner.open(next.lesson, next.chapter);
  });

  /* ---------- your level: pick, then Continue ---------- */

  let picked = null;
  for (const card of document.querySelectorAll(".choice")) {
    card.addEventListener("click", () => {
      sound.tap();
      picked = card.dataset.level;
      for (const other of document.querySelectorAll(".choice")) other.setAttribute("aria-checked", String(other === card));
      $("onboardGo").disabled = false;
    });
  }
  $("onboardGo").addEventListener("click", () => {
    if (!picked) return;
    sound.tap();
    academy().level = picked;
    saveState();
    render();
    hooks.refresh?.();
    window.scrollTo(0, 0);
  });
  const closeCourse = () => $("courseSheet").classList.add("hidden");
  $("courseClose").addEventListener("click", closeCourse);
  $("courseBackdrop").addEventListener("click", closeCourse);
  $("learnLevelBtn").addEventListener("click", () => {
    closeCourse();
    academy().level = null;
    picked = null;
    $("onboardGo").disabled = true;
    for (const other of document.querySelectorAll(".choice")) other.setAttribute("aria-checked", "false");
    saveState();
    render();
  });
  return { render, runner };
}
