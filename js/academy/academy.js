// The Learn tab: a path of chapters, sections and lessons. Everything is open; the app only suggests
// what to do next. XP and stars are rewards, never gates.

import { CHAPTERS } from "./content/index.js";
import { createLessonRunner } from "./lesson.js";
import { getState, saveState } from "../store.js";
import { sound } from "../sound.js";
import { levelFor, pieceSrc } from "./levels.js";

const $ = (id) => document.getElementById(id);

const START_CHAPTER = { beginner: 0, casual: 1, advanced: 2 };
const ICONS = {
  board: '<path d="M3 3h18v18H3z"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4Z"/><path d="M12 5v15"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.board}</svg>`;

export function createAcademyView(hooks = {}) {
  const open = new Set(); // chapters currently expanded
  let sheetLesson = null;
  let autoOpened = false;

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
      if (!first || lesson.fromGames) return null;
      const section = chapter.sections.find((s) => s.lessons.some((l) => l.id === lesson.id));
      const count = (lessons) => `${lessons.length} lessons, ${lessons.reduce((n, l) => n + stars(l.id), 0)} of ${lessons.length * 3} stars`;
      const chapterLessons = chapter.sections.flatMap((s) => s.lessons);
      if (chapterLessons.every((l) => stars(l.id) > 0)) return { big: true, title: `Chapter ${chapter.number} complete`, text: `${chapter.title}: ${count(chapterLessons)}. A real milestone.` };
      if (section && section.lessons.every((l) => stars(l.id) > 0)) return { big: false, title: "Section complete", text: `${section.title}: ${count(section.lessons)}. On to the next one.` };
      return null;
    },
    onComplete: (lesson) => {
      // Practised mistakes come off the list.
      if (lesson.fromGames) {
        const state = getState();
        state.gameMistakes = state.gameMistakes.filter((m) => !lesson.fromGames.includes(m.id));
        saveState();
      }
      render();
    },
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

    const info = levelFor(state.xp || 0);
    $("learnLevel").textContent = info.level.name;
    $("learnBadge").innerHTML = `<img src="${pieceSrc(info.level)}" alt="" draggable="false">`;
    $("learnBadge").classList.toggle("gold", !!info.level.gold);
    $("learnXp").textContent = info.next ? `${state.xp || 0} XP \u00b7 ${info.toNext} to ${info.next.name}` : `${state.xp || 0} XP \u00b7 top level`;
    $("learnMeter").style.width = `${info.next ? Math.round((info.into / info.span) * 100) : 100}%`;

    renderProgress();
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
    practise.textContent = `Practise ${weak.length} weak spot${weak.length === 1 ? "" : "s"}`;
    practise.onclick = () => {
      const target = weakLessons()[0];
      if (target) runner.open(target.lesson, target.chapter);
    };

    const mistakes = getState().gameMistakes.length;
    const fromGames = $("learnMistakes");
    fromGames.classList.toggle("hidden", mistakes === 0);
    fromGames.textContent = `Practise ${mistakes} mistake${mistakes === 1 ? "" : "s"} from your games`;
    fromGames.onclick = practiseMistakes;

    // Open the chapter you are on the first time only; after that the toggles are yours.
    if (next && !autoOpened) {
      open.add(next.chapter.id);
      autoOpened = true;
    }

    const path = $("learnPath");
    path.innerHTML = "";
    for (const chapter of CHAPTERS) path.appendChild(chapterBlock(chapter, next));
    updateJump();
  }

  /* ---------- course progress: everything you have learned, by chapter and section ---------- */

  function tally(lessons) {
    const real = lessons.filter((l) => l.steps.length);
    return {
      total: real.length,
      done: real.filter((l) => stars(l.id) > 0).length,
      perfect: real.filter((l) => stars(l.id) === 3).length,
      stars: real.reduce((n, l) => n + stars(l.id), 0),
      maxStars: real.length * 3,
    };
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  function renderProgress() {
    const all = tally(lessonList().map((entry) => entry.lesson));
    const share = pct(all.done, all.total);
    $("progressPct").textContent = `${share}%`;
    $("progressRing").style.setProperty("--p", `${share}%`);
    $("progressLine").textContent = `${all.done} of ${all.total} lessons done`;
    $("progressSub").textContent = `${all.stars} of ${all.maxStars} stars`;
  }

  function openProgress() {
    sound.tap();
    const all = tally(lessonList().map((entry) => entry.lesson));
    $("progressSheetSub").textContent = `${all.done} of ${all.total} lessons, ${all.perfect} perfect, ${all.stars} of ${all.maxStars} stars`;
    const bar = (done, total) => `<span class="mini-bar"><i style="width:${pct(done, total)}%"></i></span>`;
    let html = `<div class="progress-big"><b>${pct(all.done, all.total)}%</b><span>of the course completed</span>${bar(all.done, all.total)}</div>`;
    for (const chapter of CHAPTERS) {
      const t = tally(chapter.sections.flatMap((s) => s.lessons));
      if (!t.total) continue;
      html += `<button type="button" class="chapter-row" data-chapter="${chapter.id}" style="--accent:${chapter.color}">
        <span class="chapter-row-head"><b>Chapter ${chapter.number}: ${chapter.title}</b><em>${t.done}/${t.total} · ${pct(t.done, t.total)}%</em></span>${bar(t.done, t.total)}</button>`;
      html += '<ul class="section-rows">';
      for (const section of chapter.sections) {
        const s = tally(section.lessons);
        html += `<li class="${s.done === s.total ? "full" : ""}"><span>${section.title}</span><em>${s.done}/${s.total}${s.perfect ? ` · ${s.perfect} perfect` : ""}</em></li>`;
      }
      html += "</ul>";
    }
    $("progressBody").innerHTML = html;
    $("progressSheet").classList.remove("hidden");
  }
  const closeProgress = () => $("progressSheet").classList.add("hidden");
  $("learnProgress").addEventListener("click", openProgress);
  $("progressBackdrop").addEventListener("click", closeProgress);
  $("progressClose").addEventListener("click", closeProgress);
  $("progressBody").addEventListener("click", (event) => {
    const row = event.target.closest(".chapter-row");
    if (!row) return;
    closeProgress();
    open.add(row.dataset.chapter);
    render();
    document.querySelector(`.chapter[data-chapter="${row.dataset.chapter}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function chapterBlock(chapter, next) {
    const lessons = chapter.sections.flatMap((section) => section.lessons);
    const done = lessons.filter((lesson) => stars(lesson.id) > 0).length;
    const total = lessons.length;
    const expanded = open.has(chapter.id);
    const block = document.createElement("section");
    block.className = "chapter" + (expanded ? " open" : "");
    block.dataset.chapter = chapter.id;
    block.style.setProperty("--accent", chapter.color);

    const head = document.createElement("button");
    head.type = "button";
    head.className = "chapter-head";
    head.innerHTML = `
      <span class="chapter-icon">${icon(chapter.icon)}</span>
      <span class="chapter-text"><small>Chapter ${chapter.number}</small><b>${chapter.title}</b><em>${chapter.subtitle}</em></span>
      <span class="chapter-count">${total ? `${done}/${total}` : "Soon"}</span>
      <span class="chapter-chevron" aria-hidden="true"></span>
      <span class="chapter-meter"><i style="width:${total ? Math.round((done / total) * 100) : 0}%"></i></span>`;
    head.addEventListener("click", () => {
      sound.tap();
      if (open.has(chapter.id)) open.delete(chapter.id);
      else open.add(chapter.id);
      render();
    });
    block.appendChild(head);
    if (!expanded) return block;

    if (!total) {
      const soon = document.createElement("p");
      soon.className = "chapter-soon muted";
      soon.textContent = "Lessons for this chapter are on their way.";
      block.appendChild(soon);
      return block;
    }

    let nodeIndex = 0;
    for (const section of chapter.sections) {
      const title = document.createElement("div");
      title.className = "section-title";
      const sectionDone = section.lessons.filter((l) => stars(l.id) > 0).length;
      title.innerHTML = `<b>${section.title}<span class="section-count${sectionDone === section.lessons.length ? " full" : ""}">${sectionDone}/${section.lessons.length}</span></b><small>${section.blurb}</small>`;
      block.appendChild(title);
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
          <span class="node-disc">${earned ? icon("bolt") : `<b>${nodeIndex}</b>`}</span>
          <span class="node-stars">${[1, 2, 3].map((n) => `<i class="star${n <= earned ? " on" : ""}"></i>`).join("")}</span>
          <span class="node-name">${lesson.title}</span>
          ${isNext ? '<span class="node-flag">Next</span>' : ""}`;
        node.addEventListener("click", () => openSheet(lesson, chapter, section));
        trail.appendChild(node);
      }
      block.appendChild(trail);
    }
    return block;
  }

  /* ---------- the sheet before a lesson ---------- */

  function openSheet(lesson, chapter, section) {
    sheetLesson = { lesson, chapter };
    sound.tap();
    const earned = stars(lesson.id);
    $("startIcon").innerHTML = icon(chapter.icon);
    $("startIcon").style.setProperty("--accent", chapter.color);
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
    open.clear();
    autoOpened = false;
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
  $("learnHero").addEventListener("click", () => {
    sound.tap();
    hooks.openLevel?.();
  });

  /* ---------- the "My lesson" arrow: jump back to where you are on a long path ---------- */

  const jump = $("jumpNext");
  function targetElement() {
    const next = recommended();
    if (!next) return null;
    return document.querySelector(`.node.next`) || document.querySelector(`.chapter[data-chapter="${next.chapter.id}"]`);
  }
  function updateJump() {
    const learnVisible = !$("view-learn").classList.contains("hidden") && !$("learnHome").classList.contains("hidden");
    const target = learnVisible && !document.body.classList.contains("in-lesson") ? targetElement() : null;
    if (!target) {
      jump.classList.add("hidden");
      return;
    }
    if (window.scrollY < 260) {
      jump.classList.add("hidden"); // the Continue button is right there
      return;
    }
    const box = target.getBoundingClientRect();
    const top = 110;
    const bottom = window.innerHeight - 110;
    const above = box.bottom < top;
    const below = box.top > bottom;
    jump.classList.toggle("hidden", !(above || below));
    jump.classList.toggle("down", below);
  }
  jump.addEventListener("click", () => {
    sound.tap();
    const next = recommended();
    if (next && !open.has(next.chapter.id)) {
      open.add(next.chapter.id);
      render();
    }
    const target = targetElement();
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  // Your own worst moments from reviewed games, as a short lesson: find the move you missed.
  function practiseMistakes() {
    const picked = getState().gameMistakes.slice(0, 6);
    if (!picked.length) return;
    const steps = picked.map((m) => ({
      type: "move",
      say: `You played ${m.played} here. Find a better move.`,
      done: m.better || `${m.bestSan} was the move.`,
      prompt: `Find a better move than ${m.played}.`,
      fen: m.fen,
      line: [m.best],
      hint: m.idea || "Look for checks, captures and threats first.",
      explain: m.why || "",
    }));
    const lesson = { id: "game-mistakes", title: "Your game mistakes", goal: "Fix the moves that cost you games", steps, fromGames: picked.map((m) => m.id) };
    const chapter = { id: "game", number: 0, title: "Practice", subtitle: "", color: "#ff8a4c", icon: "flag", sections: [{ id: "game-s", title: "Your games", lessons: [lesson] }] };
    runner.open(lesson, chapter);
  }

  window.addEventListener("scroll", updateJump, { passive: true });
  window.addEventListener("resize", updateJump);
  return { render, runner, updateJump, practiseMistakes };
}
