// Ask for an App Store rating at a happy moment (a win, a 3-star lesson), never during a game or a lesson,
// only for someone who is clearly using the app, and at most once every 120 days. The system decides whether
// the sheet really appears.
import { currentStreak, getState, saveState } from "./store.js";

const FOUR_MONTHS = 120 * 24 * 3600 * 1000;

export function maybeAskForRating() {
  const bridge = window.webkit?.messageHandlers?.rate;
  if (!bridge) return;
  const state = getState();
  if (Date.now() - (state.profile.rateAskedAt || 0) < FOUR_MONTHS) return;
  const lessons = Object.values((state.academy && state.academy.lessons) || {}).filter((l) => l.stars > 0).length;
  if (currentStreak(state) < 3 && lessons < 5) return;
  state.profile.rateAskedAt = Date.now();
  saveState({ silent: true });
  setTimeout(() => bridge.postMessage("ask"), 1800);
}
