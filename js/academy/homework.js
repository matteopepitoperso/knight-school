// Homework: the Puzzles tab practises what the Academy taught you, plus what you keep missing.

import { CHAPTERS } from "./content/index.js";

// Puzzle themes taught by the lessons you finished (a lesson's `themes`, and the themes of its puzzle steps).
export function studiedThemes(state) {
  const done = state.academy && state.academy.lessons ? state.academy.lessons : {};
  const out = [];
  for (const chapter of CHAPTERS) {
    for (const section of chapter.sections) {
      for (const lesson of section.lessons) {
        if (!done[lesson.id] || !done[lesson.id].stars) continue;
        for (const theme of lesson.themes || []) out.push(theme);
        for (const step of lesson.steps) if (step.type === "puzzles") out.push(step.theme);
      }
    }
  }
  return [...new Set(out)];
}

// The two themes you missed most often, from your review list.
export function weakThemes(state, known) {
  const counts = {};
  for (const item of state.puzzles.review || []) {
    for (const theme of item.themes || []) if (known.includes(theme)) counts[theme] = (counts[theme] || 0) + (item.misses || 1);
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([theme]) => theme);
}

export function homeworkThemes(state, known) {
  const studied = studiedThemes(state).filter((theme) => known.includes(theme));
  return [...new Set([...studied, ...weakThemes(state, known)])];
}
