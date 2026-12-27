// All saved data: puzzle progress, play rating, league season and history.
// One object, kept in localStorage, and synced to the server when signed in.

const STORE_KEY = "knight-school-v2";
const LEGACY_KEY = "knight-school-v1";
const MAX_PUZZLE_HISTORY = 60; // puzzle results are small news; games are kept for good on the device
const MAX_SYNCED_GAMES = 200; // iCloud and the server get the newest games plus the puzzle log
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
      haptics: true,
      rateAskedAt: 0,
      avatar: null, // { face: "bella" } or { photo: "data:image/jpeg..." }; null is the default face
    },
    // The Academy: your chosen level, XP, and the stars you earned on each lesson.
    academy: { level: null, xp: 0, lessons: {}, seen: [] },
    // XP earned today, from lessons, puzzles and games (not shown any more; levels still use the total).
    xpToday: { date: "", xp: 0 },
    // Games you have started and not finished, so you can leave and come back to them.
    ongoing: [],
    // Your worst moments from reviewed games: { id, fen, best (uci), bestSan, played, why, idea, ... }. Practised in Learn.
    gameMistakes: [],
    // Ids of mistakes you already fixed, so reviewing the same game again does not bring them back (or pay XP twice).
    fixedMistakes: [],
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
      dailyPuzzle: { date: "", result: "" },
    },
    play: { rating: RATING_START_PLAY, wins: 0, draws: 0, losses: 0, games: 0 },
    league: { division: 0, season: 1, round: 0, yourResults: [] },
    history: [],
    // Ids of online games already counted in your rating, so none is counted twice.
    onlineDone: [],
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
    if (!Array.isArray(state.gameMistakes)) state.gameMistakes = [];
    if (!Array.isArray(state.fixedMistakes)) state.fixedMistakes = [];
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
    gameMistakes: Array.isArray(next.gameMistakes) ? next.gameMistakes : [],
    fixedMistakes: Array.isArray(next.fixedMistakes) ? next.fixedMistakes : [],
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

/** Newest first. Every game stays; only the puzzle log is capped. `games` caps games too (used for syncing). */
export function trimHistory(list, games = Infinity) {
  let puzzles = 0;
  let kept = 0;
  return list.filter((item) => {
    if (item.kind === "puzzle") return ++puzzles <= MAX_PUZZLE_HISTORY;
    return ++kept <= games;
  });
}

/** What leaves the device: the newest 200 games and the puzzle log. */
export function forSync(state) {
  return { ...state, history: trimHistory(state.history || [], MAX_SYNCED_GAMES) };
}

export function addHistory(entry) {
  state.history.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: Date.now(), ...entry });
  state.history = trimHistory(state.history);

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

/* ---------- merging two saves (two devices) ---------- */

const byNewest = (list, key, stamp, limit) => {
  const map = new Map();
  for (const item of list) {
    const k = key(item);
    const seen = map.get(k);
    if (!seen || (stamp(item) || 0) >= (stamp(seen) || 0)) map.set(k, item);
  }
  const out = [...map.values()].sort((a, b) => (stamp(b) || 0) - (stamp(a) || 0));
  return limit ? out.slice(0, limit) : out;
};

/**
 * Merge a local and a remote save without losing either side's progress: lessons keep their best stars, XP and
 * counters take the larger value, histories are united by id, and the rest follows whichever save is newer.
 * Pure: returns a new state.
 */
export function mergeStates(local, remote) {
  const fresh = defaultState();
  if (!remote) return local;
  if (!local) return remote;
  const newer = (local.updatedAt || 0) >= (remote.updatedAt || 0) ? local : remote;
  const older = newer === local ? remote : local;
  const out = { ...fresh, ...older, ...newer };
  out.version = Math.max(local.version || 2, remote.version || 2);
  out.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  out.profile = { ...fresh.profile, ...older.profile, ...newer.profile };

  // Academy: XP and level never go down, every lesson keeps its best result.
  const la = { ...fresh.academy, ...(local.academy || {}) };
  const lb = { ...fresh.academy, ...(remote.academy || {}) };
  const lessons = {};
  for (const id of new Set([...Object.keys(la.lessons || {}), ...Object.keys(lb.lessons || {})])) {
    const x = (la.lessons || {})[id];
    const y = (lb.lessons || {})[id];
    lessons[id] = {
      stars: Math.max(x ? x.stars || 0 : 0, y ? y.stars || 0 : 0),
      plays: Math.max(x ? x.plays || 0 : 0, y ? y.plays || 0 : 0),
      at: Math.max(x ? x.at || 0 : 0, y ? y.at || 0 : 0),
    };
  }
  out.academy = {
    level: newer.academy && newer.academy.level ? newer.academy.level : la.level || lb.level,
    xp: Math.max(la.xp || 0, lb.xp || 0),
    lessons,
    seen: [...new Set([...(la.seen || []), ...(lb.seen || [])])].slice(-300),
  };

  // Puzzles: the save that has done more puzzles leads; seen puzzles are united, the review list keeps the worse record.
  const pa = { ...fresh.puzzles, ...(local.puzzles || {}) };
  const pb = { ...fresh.puzzles, ...(remote.puzzles || {}) };
  const lead = (pa.attempts || 0) >= (pb.attempts || 0) ? pa : pb;
  const review = new Map();
  for (const item of [...(pa.review || []), ...(pb.review || [])]) {
    const seen = review.get(item.id);
    if (!seen || (item.misses || 0) > (seen.misses || 0)) review.set(item.id, item);
  }
  out.puzzles = {
    ...lead,
    bestStreak: Math.max(pa.bestStreak || 0, pb.bestStreak || 0),
    seen: [...new Set([...(pa.seen || []), ...(pb.seen || [])])].slice(-400),
    review: [...review.values()].slice(0, 80),
    filter: newer.puzzles && newer.puzzles.filter ? newer.puzzles.filter : lead.filter,
    today: (pa.today && pa.today.date) === (pb.today && pb.today.date) ? { ...pa.today, count: Math.max(pa.today.count, pb.today.count) } : [pa.today, pb.today].sort((x, y) => String(y.date).localeCompare(String(x.date)))[0],
  };

  // Games: the save with more games leads; histories and rating logs are united.
  const ga = { ...fresh.play, ...(local.play || {}) };
  const gb = { ...fresh.play, ...(remote.play || {}) };
  out.play = (ga.games || 0) >= (gb.games || 0) ? ga : gb;
  out.history = trimHistory(byNewest([...(local.history || []), ...(remote.history || [])], (h) => h.id || `${h.at}`, (h) => h.at));
  out.ratingLog = byNewest([...(local.ratingLog || []), ...(remote.ratingLog || [])], (p) => `${p.kind}:${p.at}`, (p) => p.at, MAX_RATING_LOG).reverse();
  out.onlineDone = [...new Set([...(local.onlineDone || []), ...(remote.onlineDone || [])])].slice(-300);
  out.fixedMistakes = [...new Set([...(local.fixedMistakes || []), ...(remote.fixedMistakes || [])])].slice(-200);
  out.gameMistakes = byNewest([...(local.gameMistakes || []), ...(remote.gameMistakes || [])], (m) => m.id, (m) => m.at, 40).filter((m) => !out.fixedMistakes.includes(m.id));
  out.ongoing = byNewest([...(local.ongoing || []), ...(remote.ongoing || [])], (g) => g.id, (g) => g.at, 12);

  // League: the furthest season and round.
  const ea = { ...fresh.league, ...(local.league || {}) };
  const eb = { ...fresh.league, ...(remote.league || {}) };
  const rank = (e) => (e.season || 1) * 100 + (e.round || 0);
  out.league = rank(ea) >= rank(eb) ? ea : eb;

  // Daily streak: the days are united, the streak follows the save with the later last day.
  const da = { ...fresh.daily, ...(local.daily || {}) };
  const db = { ...fresh.daily, ...(remote.daily || {}) };
  const later = (da.last || "") >= (db.last || "") ? da : db;
  out.daily = {
    ...later,
    best: Math.max(da.best || 0, db.best || 0),
    days: [...new Set([...(da.days || []), ...(db.days || [])])].sort().slice(-60),
  };

  // XP today: the same day takes the larger count, otherwise the later day.
  const xa = local.xpToday || fresh.xpToday;
  const xb = remote.xpToday || fresh.xpToday;
  out.xpToday = xa.date === xb.date ? { date: xa.date, xp: Math.max(xa.xp || 0, xb.xp || 0) } : (xa.date || "") >= (xb.date || "") ? xa : xb;
  return out;
}

/* ---------- helpers ---------- */

export function eloDelta(rating, opponentRating, score, k = 24) {
  const expected = 1 / (1 + Math.pow(10, (opponentRating - rating) / 400));
  const delta = Math.round(k * (score - expected));
  return { delta, rating: Math.max(400, Math.min(2600, rating + delta)) };
}
