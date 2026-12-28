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
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
};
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
    onClose: () => {
      render();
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
    const weak = weakLessons();
    const practise = $("learnPractice");
    practise.classList.toggle("hidden", weak.length === 0);
    practise.innerHTML = `<small>Practise</small><b>${weak.length} weak spot${weak.length === 1 ? "" : "s"}</b>`;
    practise.onclick = () => {
      const target = weakLessons()[0];
      if (target) runner.open(target.lesson, target.chapter);
    };
    const mistakes = getState().gameMistakes.length;
    const fromGames = $("learnMistakes");
    fromGames.classList.toggle("hidden", mistakes === 0);
    fromGames.innerHTML = `<small>Practise</small><b>${mistakes} game mistake${mistakes === 1 ? "" : "s"}</b>`;
    fromGames.onclick = () => hooks.onPracticeMistakes?.();

    renderToday();
    $("courseCount").textContent = `${CHAPTERS.length} chapters`;
    $("courseToggle").onclick = () => {
      const open = $("learnPath").classList.toggle("hidden") === false;
      $("courseToggle").setAttribute("aria-expanded", String(open));
      $("courseToggle").classList.toggle("open", open);
    };

    // The course is a short list of chapters; a chapter opens as its own full-screen list of lessons.
    const path = $("learnPath");
    path.innerHTML = "";
    for (const chapter of CHAPTERS) path.appendChild(chapterRow(chapter));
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
    const html = [
      `<div class="today-week" aria-label="This week"><span class="tw-days">${week}</span><b>${streak ? `${streak} day${streak === 1 ? "" : "s"} in a row` : "Play today to start a streak"}</b></div>`,
      ...rows.map((r) => `<button type="button" class="today-row ${r.tone}" data-today="${r.id}">${tile("bolt", "t-daily")}<span><b>${r.title}</b><small>${r.text}</small></span><em class="cta">${r.tone === "done" ? "Done" : "Play"}</em></button>`),
      fix ? `<button type="button" class="today-row go" data-today="fix">${tile("flag", "t-fix")}<span><b>Fix this from your game</b><small>${esc(fix.played)}: ${esc(String(fix.why || "a better move was there").replace(/\.$/, ""))}</small></span><em class="cta">Fix</em></button>` : "",
      hooks.openingsCount && hooks.openingsCount() ? `<button type="button" class="today-row go" data-today="openings">${tile("book", "t-open")}<span><b>Your openings</b><small>What the engine thinks of the lines you play</small></span><em class="cta">Open</em></button>` : "",
      tip ? `<div class="today-habit"><small>Habit to fix</small><b>${esc(tip)}</b></div>` : "",
    ].join("");
    $("todayRows").innerHTML = html;
    $("todayRows").onclick = (event) => {
      const row = event.target.closest("[data-today]");
      if (!row) return;
      if (row.dataset.today === "daily") hooks.onDaily?.();
      if (row.dataset.today === "fix") hooks.onPracticeMistakes?.();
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
      <span class="chapter-icon">${icon(chapter.icon)}</span>
      <span class="chapter-text"><small>Chapter ${chapter.number}</small><b>${chapter.title}</b></span>
      <span class="chapter-count">${done}/${lessons.length}</span>
      <span class="chapter-meter"><i style="width:${lessons.length ? Math.round((done / lessons.length) * 100) : 0}%"></i></span>`;
    row.addEventListener("click", () => openChapter(chapter));
    return row;
  }

  /* ---------- a chapter: sections and lessons, in their own full-screen list ---------- */

  let currentChapter = null;

  function openChapter(chapter) {
    sound.tap();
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
    $("chapterSub").textContent = `${done} of ${lessons.length} lessons done · ${chapter.subtitle}`;
    const body = $("chapterBody");
    body.style.setProperty("--accent", `var(--ch${chapter.number})`);
    const keep = body.scrollTop;
    body.innerHTML = "";
    const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
    const banner = document.createElement("div");
    banner.className = "chapter-banner";
    banner.innerHTML = `<span class="cb-icon">${icon(chapter.icon)}</span><span class="cb-text"><small>Chapter ${chapter.number}</small><b>${chapter.title}</b></span><span class="cb-pct">${pct}%</span><span class="cb-bar"><i style="width:${pct}%"></i></span>`;
    body.appendChild(banner);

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
    $("startIcon").innerHTML = icon(chapter.icon);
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
  $("learnLevelBtn").addEventListener("click", () => {
    academy().level = null;
    picked = null;
    $("onboardGo").disabled = true;
    for (const other of document.querySelectorAll(".choice")) other.setAttribute("aria-checked", "false");
    saveState();
    render();
  });
  return { render, runner };
}
