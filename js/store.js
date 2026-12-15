// All saved data: puzzle progress, play rating, league season and history.
// One object, kept in localStorage, and synced to the server when signed in.

const STORE_KEY = "knight-school-v2";
const LEGACY_KEY = "knight-school-v1";
const MAX_HISTORY = 60;
const MAX_RATING_LOG = 300;
export const RATING_START_PLAY = 1000;

export function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function defaultState() {
  return {
    version: 2,
    updatedAt: 0,
    profile: {
      name: "", board: "classic", remind: true, sfx: true, music: true,
      // Last choices in the new game sheet, and which tip cards you have dismissed.
      game: { color: "r", time: "none", help: true, evalBar: true },
      tips: [],
      avatar: null, // { face: "bella" } or { photo: "data:image/jpeg..." }; null is the default face
    },
    // The Academy: your chosen level, XP, and the stars you earned on each lesson.
    academy: { level: null, xp: 0, lessons: {}, seen: [] },
    // Games you have started and not finished, so you can leave and come back to them.
    ongoing: [],
    // Days you played in a row. `days` keeps the last 60 played dates (YYYY-MM-DD).
    daily: { streak: 0, best: 0, last: "", days: [] },
    // Rating over time: { at, kind: "puzzle" | "play", rating }.
    ratingLog: [],
    puzzles: {
      rating: 1200,
      solved: 0,
      attempts: 0,
      clean: 0,
      streak: 0,
      bestStreak: 0,
      today: { date: todayKey(), count: 0 },
      seen: [],
      review: [],
      filter: "all",
    },
    play: { rating: RATING_START_PLAY, wins: 0, draws: 0, losses: 0, games: 0 },
    league: { division: 0, season: 1, round: 0, yourResults: [] },
    history: [],
  };
}

let state = defaultState();
const listeners = new Set();
let cloudPush = null;
let pushTimer = null;

function migrate(old) {
  const fresh = defaultState();
  if (!old || typeof old !== "object") return fresh;
  fresh.puzzles = { ...fresh.puzzles, ...old };
  if (!Array.isArray(fresh.puzzles.seen)) fresh.puzzles.seen = [];
  if (!Array.isArray(fresh.puzzles.review)) fresh.puzzles.review = [];
  return fresh;
}

export function getState() {
  return state;
}

export function loadState() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
  } catch {
    saved = null;
  }
  if (!saved) {
    let legacy = null;
    try {
      legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
    } catch {
      legacy = null;
    }
    state = legacy ? migrate(legacy) : defaultState();
  } else {
    const fresh = defaultState();
    state = {
      ...fresh,
      ...saved,
      puzzles: { ...fresh.puzzles, ...(saved.puzzles || {}) },
      play: { ...fresh.play, ...(saved.play || {}) },
      league: { ...fresh.league, ...(saved.league || {}) },
      profile: { ...fresh.profile, ...(saved.profile || {}) },
      daily: { ...fresh.daily, ...(saved.daily || {}) },
      academy: { ...fresh.academy, ...(saved.academy || {}) },
    };
    if (!Array.isArray(state.history)) state.history = [];
    if (!Array.isArray(state.ratingLog)) state.ratingLog = [];
    if (!Array.isArray(state.ongoing)) state.ongoing = [];
    if (!Array.isArray(state.daily.days)) state.daily.days = [];
    if (!Array.isArray(state.league.yourResults)) state.league.yourResults = [];
  }
  if (state.puzzles.today.date !== todayKey()) {
    state.puzzles.today = { date: todayKey(), count: 0 };
  }
  return state;
}

export function replaceState(next, { push = true, silent = false } = {}) {
  const fresh = defaultState();
  state = {
    ...fresh,
    ...next,
    puzzles: { ...fresh.puzzles, ...(next.puzzles || {}) },
    play: { ...fresh.play, ...(next.play || {}) },
    league: { ...fresh.league, ...(next.league || {}) },
    profile: { ...fresh.profile, ...(next.profile || {}) },
    daily: { ...fresh.daily, ...(next.daily || {}) },
    academy: { ...fresh.academy, ...(next.academy || {}) },
    history: Array.isArray(next.history) ? next.history : [],
    ratingLog: Array.isArray(next.ratingLog) ? next.ratingLog : [],
    ongoing: Array.isArray(next.ongoing) ? next.ongoing : [],
  };
  if (!Array.isArray(state.daily.days)) state.daily.days = [];
  if (state.puzzles.today.date !== todayKey()) state.puzzles.today = { date: todayKey(), count: 0 };
  persist();
  if (push) pushCloud();
  if (!silent) notify();
}

export function saveState({ push = true, silent = false } = {}) {
  persist();
  if (push) pushCloud();
  if (!silent) notify();
}

function persist() {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* storage full: keep the game going anyway */
  }
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  for (const fn of listeners) fn(state);
}

/* ---------- history ---------- */

export function addHistory(entry) {
  state.history.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: Date.now(), ...entry });
  if (state.history.length > MAX_HISTORY) state.history.length = MAX_HISTORY;

  // Rating over time, one line per kind. The first point is where the rating started.
  if (typeof entry.ratingAfter === "number") {
    const kind = entry.kind === "puzzle" ? "puzzle" : "play";
    const now = Date.now();
    if (!state.ratingLog.some((point) => point.kind === kind) && typeof entry.ratingBefore === "number") {
      state.ratingLog.push({ at: now - 1, kind, rating: entry.ratingBefore });
    }
    state.ratingLog.push({ at: now, kind, rating: entry.ratingAfter });
    if (state.ratingLog.length > MAX_RATING_LOG) state.ratingLog.splice(0, state.ratingLog.length - MAX_RATING_LOG);
  }

  markPlayedToday();
}

/* ---------- daily streak ---------- */

function dayBefore(key) {
  const [y, m, d] = key.split("-").map(Number);
  return todayKey(new Date(y, m - 1, d - 1));
}

export function markPlayedToday() {
  const daily = state.daily;
  const today = todayKey();
  if (daily.last === today) return;
  daily.streak = daily.last === dayBefore(today) ? daily.streak + 1 : 1;
  daily.best = Math.max(daily.best, daily.streak);
  daily.last = today;
  daily.days.push(today);
  if (daily.days.length > 60) daily.days.splice(0, daily.days.length - 60);
}

/** Days in a row you played, counting today only if you already played. A missed day resets it to 0. */
export function currentStreak(s = state) {
  const today = todayKey();
  if (s.daily.last === today || s.daily.last === dayBefore(today)) return s.daily.streak;
  return 0;
}

export function clearHistory() {
  state.history = [];
  saveState();
}

/* ---------- cloud ---------- */

export function setCloudPush(fn) {
  cloudPush = fn;
}

export function pushCloud() {
  if (!cloudPush) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    cloudPush(state);
  }, 1500);
}

/* ---------- helpers ---------- */

export function eloDelta(rating, opponentRating, score, k = 24) {
  const expected = 1 / (1 + Math.pow(10, (opponentRating - rating) / 400));
  const delta = Math.round(k * (score - expected));
  return { delta, rating: Math.max(400, Math.min(2600, rating + delta)) };
}
