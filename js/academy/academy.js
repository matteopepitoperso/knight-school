// The Learn tab: a path of chapters, sections and lessons. Everything is open; the app only suggests
// what to do next. XP and stars are rewards, never gates.

import { CHAPTERS } from "./content/index.js";
import { createLessonRunner } from "./lesson.js";
import { getState, saveState } from "../store.js";
import { sound } from "../sound.js";

const $ = (id) => document.getElementById(id);

const LEVELS = [
  { name: "Pawn", xp: 0 },
  { name: "Knight", xp: 150 },
  { name: "Bishop", xp: 450 },
  { name: "Rook", xp: 1000 },
  { name: "Queen", xp: 2000 },
  { name: "King", xp: 3500 },
  { name: "Grandmaster", xp: 6000 },
];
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

  const academy = () => getState().academy;
  const lessonList = () => CHAPTERS.flatMap((chapter) => chapter.sections.flatMap((section) => section.lessons.map((lesson) => ({ lesson, chapter, section }))));
  const stars = (id) => (academy().lessons[id] ? academy().lessons[id].stars : 0);

  const runner = createLessonRunner({
    nextLesson: (lesson) => {
      const all = lessonList();
      const index = all.findIndex((entry) => entry.lesson.id === lesson.id);
      return index >= 0 && index < all.length - 1 ? all[index + 1] : null;
    },
    celebrate: (lesson, chapter) => {
      const sectionDone = chapter.sections.some((section) => section.lessons.some((l) => l.id === lesson.id) && section.lessons.every((l) => stars(l.id) > 0));
      const chapterDone = chapter.sections.every((section) => section.lessons.every((l) => stars(l.id) > 0));
      if (chapterDone) return `Chapter complete: ${chapter.title}. Well done, that is a real milestone.`;
      return sectionDone ? "Section complete. On to the next one." : "";
    },
    onComplete: () => render(),
    onClose: () => {
      render();
      hooks.refresh?.();
    },
  });

  function levelFor(xp) {
    let index = 0;
    LEVELS.forEach((level, i) => {
      if (xp >= level.xp) index = i;
    });
    const current = LEVELS[index];
    const nextLevel = LEVELS[index + 1];
    return { index, name: current.name, nextName: nextLevel ? nextLevel.name : null, into: xp - current.xp, span: nextLevel ? nextLevel.xp - current.xp : 1 };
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
    $("learnLevel").textContent = info.name;
    $("learnLetter").textContent = info.name[0];
    $("learnXp").textContent = info.nextName ? `${state.xp || 0} XP - ${info.span - info.into} to ${info.nextName}` : `${state.xp || 0} XP - top level`;
    $("learnMeter").style.width = `${info.nextName ? Math.round((info.into / info.span) * 100) : 100}%`;

    const next = recommended();
    const button = $("learnContinue");
    button.classList.toggle("hidden", !next);
    if (next) button.textContent = `${academy().lessons[next.lesson.id] ? "Continue" : "Start"}: ${next.lesson.title}`;
    if (next) open.add(next.chapter.id);

    const path = $("learnPath");
    path.innerHTML = "";
    for (const chapter of CHAPTERS) path.appendChild(chapterBlock(chapter, next));
  }

  function chapterBlock(chapter, next) {
    const lessons = chapter.sections.flatMap((section) => section.lessons);
    const done = lessons.filter((lesson) => stars(lesson.id) > 0).length;
    const total = lessons.length;
    const expanded = open.has(chapter.id);
    const block = document.createElement("section");
    block.className = "chapter" + (expanded ? " open" : "");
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
      title.innerHTML = `<b>${section.title}</b><small>${section.blurb}</small>`;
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
        node.className = "node" + (earned ? " done" : "") + (isNext ? " next" : "");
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

  /* ---------- your level ---------- */

  for (const card of document.querySelectorAll(".level-card")) {
    card.addEventListener("click", () => {
      sound.tap();
      const level = card.dataset.level;
      academy().level = level;
      open.clear();
      const start = CHAPTERS[Math.min(START_CHAPTER[level] || 0, CHAPTERS.length - 1)];
      open.add(start.id);
      saveState();
      render();
      hooks.refresh?.();
    });
  }
  $("learnLevelBtn").addEventListener("click", () => {
    academy().level = null;
    saveState();
    render();
  });

  return { render, runner };
}
