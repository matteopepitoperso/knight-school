// Academy levels: you earn XP from lessons and rise from Pawn to Grandmaster. Each level is a chess piece and
// unlocks board styles, so levelling up is something you can see and use.

import { BOARD_THEMES } from "../themes.js";
import { getState, todayKey } from "../store.js";
import { moment } from "../moments.js";

export const LEVELS = [
  { id: "pawn", name: "Pawn", piece: "P", xp: 0, tagline: "Every master started here." },
  { id: "knight", name: "Knight", piece: "N", xp: 150, tagline: "You are starting to jump." },
  { id: "bishop", name: "Bishop", piece: "B", xp: 450, tagline: "You see the long diagonals." },
  { id: "rook", name: "Rook", piece: "R", xp: 1000, tagline: "Solid and strong." },
  { id: "queen", name: "Queen", piece: "Q", xp: 2000, tagline: "Nothing escapes you." },
  { id: "king", name: "King", piece: "K", xp: 3500, tagline: "The whole board is yours." },
  { id: "grandmaster", name: "Grandmaster", piece: "K", xp: 6000, tagline: "The top of the school.", gold: true },
];

// The board styles each level unlocks (see BOARD_THEMES for the ids).
export const BOARD_LEVEL = {
  classic: 0, midnight: 0,
  forest: 1,
  medieval: 2, ocean: 2,
  candy: 3, castle: 3,
  fantasy: 4,
  royal: 5,
  obsidian: 6,
};

export function pieceSrc(level) {
  return `assets/pieces/w${level.piece}.svg`;
}

/** The level for an XP total, with progress towards the next. */
export function levelFor(xp = 0) {
  let index = 0;
  LEVELS.forEach((level, i) => {
    if (xp >= level.xp) index = i;
  });
  const level = LEVELS[index];
  const next = LEVELS[index + 1] || null;
  return { index, level, next, into: xp - level.xp, span: next ? next.xp - level.xp : 1, toNext: next ? next.xp - xp : 0 };
}

export function boardsAt(levelIndex) {
  return BOARD_THEMES.filter((theme) => BOARD_LEVEL[theme.id] === levelIndex);
}

export function isBoardUnlocked(id, xp) {
  const need = BOARD_LEVEL[id] ?? 0;
  return levelFor(xp).index >= need;
}

/** One line for a level's reward, e.g. "Unlocks the Forest board". */
export function unlockText(levelIndex) {
  const names = boardsAt(levelIndex).map((theme) => theme.name);
  if (!names.length) return "";
  return `${names.join(" and ")} ${names.length > 1 ? "boards" : "board"}`;
}

/** What to say when a lesson moved you up a level, or "" if it did not. */
export function levelUpMessage(xpBefore, xpAfter) {
  const before = levelFor(xpBefore).index;
  const after = levelFor(xpAfter).index;
  if (after <= before) return "";
  const level = LEVELS[after];
  const unlocked = unlockText(after);
  return `Level up! You are now a ${level.name}.${unlocked ? ` Unlocked: ${unlocked}.` : ""}`;
}

/** XP earned today (resets at midnight). */
export function xpTodayOf(state = getState()) {
  return state.xpToday && state.xpToday.date === todayKey() ? state.xpToday.xp : 0;
}

/**
 * Give XP for a lesson, a puzzle or a game. It counts towards the level.
 * The caller saves the state. Shows a toast on a level up, unless told not to.
 */
export function awardXp(amount, { toastLevelUp = true } = {}) {
  const state = getState();
  const academy = state.academy;
  const before = academy.xp || 0;
  const todayBefore = xpTodayOf(state);
  academy.xp = before + amount;
  state.xpToday = { date: todayKey(), xp: todayBefore + amount };
  const levelUp = levelUpMessage(before, academy.xp);
  if (levelUp && toastLevelUp) {
    const level = LEVELS[levelFor(academy.xp).index];
    const unlocked = unlockText(levelFor(academy.xp).index);
    moment({ art: `<img src="${pieceSrc(level)}" alt="" draggable="false">`, title: `You are now a ${level.name}`, text: unlocked ? `Unlocked: ${unlocked}.` : "Level up!", big: true, beats: ["medium", "success", "heavy"] });
  }
  return { amount, levelUp };
}
