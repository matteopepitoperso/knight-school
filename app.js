// Knight School: puzzles, full games against bots, a league, and a saved profile.

import { createPuzzlesView } from "./js/puzzles.js";
import { createPlayView } from "./js/play.js";
import { createLeagueView, DIVISIONS } from "./js/league.js";
import { createProfileView, fetchSession, pullCloud, pushCloud } from "./js/profile.js";
import { currentStreak, defaultState, getState, loadState, replaceState, saveState, setCloudPush, subscribe, todayKey } from "./js/store.js";
import { applyBoardTheme, DEFAULT_BOARD } from "./js/themes.js";

const $ = (id) => document.getElementById(id);

const puzzleView = createPuzzlesView({
  board: $("board"),
  promo: $("promo"),
  turn: $("turnText"),
  flip: $("flipBtn"),
  reveal: $("revealBtn"),
  puzzleRating: $("puzzleRating"),
  puzzleTheme: $("puzzleTheme"),
  reviewBadge: $("reviewBadge"),
  prompt: $("prompt"),
  feedback: $("feedback"),
  next: $("nextBtn"),
  themes: $("themes"),
  todayLine: $("todayLine"),
  todayBar: $("todayBar"),
  statSolved: $("statSolved"),
  statClean: $("statClean"),
  statBest: $("statBest"),
  statReview: $("statReview"),
  reviewBtn: $("reviewBtn"),
  reset: $("resetBtn"),
  rating: $("ratingValue"),
  streak: $("streakValue"),
  today: $("todayValue"),
});

const playView = createPlayView({
  board: $("playBoard"),
  promo: $("playPromo"),
  turn: $("playTurn"),
  flip: $("playFlip"),
  newBtn: $("playNew"),
  hint: $("playHint"),
  undo: $("playUndo"),
  resign: $("playResign"),
  again: $("playAgain"),
  setup: $("playSetup"),
  setupBack: $("playSetupBack"),
  panel: $("playPanel"),
  botList: $("botList"),
  status: $("playStatus"),
  moves: $("playMoves"),
  botAvatar: $("botAvatar"),
  botName: $("botName"),
  botSub: $("botSub"),
  botClock: $("botClock"),
  botMaterial: $("botMaterial"),
  meAvatar: $("meAvatar"),
  meName: $("meName"),
  meSub: $("meSub"),
  meClock: $("meClock"),
  meMaterial: $("meMaterial"),
  result: $("playResult"),
});

const leagueView = createLeagueView(
  {
    division: $("leagueDivision"),
    blurb: $("leagueBlurb"),
    seasonLine: $("leagueSeason"),
    table: $("leagueTable"),
    status: $("leagueStatus"),
    playBtn: $("leaguePlay"),
    nextSeasonBtn: $("leagueNext"),
  },
  {
    play: (setup) => {
      setView("play");
      playView.startGame({ ...setup, onExit: () => setView("league") });
    },
    refresh: updateAll,
  }
);

const profileView = createProfileView({
  avatar: $("profileAvatar"),
  name: $("profileName"),
  email: $("profileEmail"),
  signInBox: $("signInBox"),
  accountBox: $("accountBox"),
  syncNote: $("syncNote"),
  statPuzzle: $("profPuzzle"),
  statPlay: $("profPlay"),
  statGames: $("profGames"),
  statLeague: $("profLeague"),
  historyList: $("historyList"),
  clearHistory: $("clearHistory"),
});

/* ---------- tabs ---------- */

const VIEWS = ["puzzles", "play", "league", "profile"];
let activeView = "puzzles";

function setView(name) {
  if (!VIEWS.includes(name)) name = "puzzles";
  activeView = name;
  for (const view of VIEWS) {
    $(`view-${view}`).classList.toggle("hidden", view !== name);
  }
  for (const tab of document.querySelectorAll(".tab")) {
    tab.setAttribute("aria-current", tab.dataset.view === name ? "page" : "false");
  }
  if (location.hash !== `#${name}`) history.replaceState(null, "", `#${name}`);
  updateAll();
  fitBoards();
  window.scrollTo(0, 0);
}

// Give each board a width that is a multiple of 8 pixels, so every square is a whole number of pixels.
function fitBoards() {
  for (const wrap of document.querySelectorAll(".board-wrap")) {
    const board = wrap.querySelector(".board");
    const style = getComputedStyle(wrap);
    const inner = wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (inner > 0) board.style.width = `${Math.floor(inner / 8) * 8}px`;
  }
}

window.addEventListener("resize", fitBoards);
new ResizeObserver(fitBoards).observe(document.body);

for (const tab of document.querySelectorAll(".tab")) {
  tab.addEventListener("click", () => setView(tab.dataset.view));
}

$("accountBtn").addEventListener("click", () => setView("profile"));

window.addEventListener("hashchange", () => {
  const name = location.hash.replace("#", "");
  if (name && name !== activeView) setView(name);
});

/* ---------- numbers ---------- */

function updateMeters() {
  const state = getState();
  $("ratingValue").textContent = state.puzzles.rating;
  $("playRatingValue").textContent = state.play.rating;
  $("todayValue").textContent = `${state.puzzles.today.count} / 5`;
  const streak = currentStreak(state);
  $("streakValue").textContent = streak;
  document.querySelector(".stat-chip.flame").classList.toggle("cold", streak === 0);
  const user = profileView.getUser();
  $("accountBtn").textContent = user ? user.name || "Account" : "Sign in";
}

function updatePlayRecord() {
  const play = getState().play;
  $("playStatRating").textContent = play.rating;
  $("playStatGames").textContent = play.games;
  $("playStatWins").textContent = play.wins;
  $("playStatDraws").textContent = play.draws;
  $("playStatLosses").textContent = play.losses;
}

function updateAll() {
  updateMeters();
  updatePlayRecord();
  leagueView.render();
  profileView.render();
}

subscribe(updateAll);

/* ---------- boot ---------- */

async function boot() {
  loadState();
  applyBoardTheme(getState().profile.board || DEFAULT_BOARD);
  updateAll();
  setView(location.hash.replace("#", "") || "puzzles");

  let puzzles = [];
  try {
    puzzles = await fetch("data/puzzles.json").then((response) => response.json());
  } catch {
    $("prompt").textContent = "Puzzles did not load.";
    $("feedback").className = "feedback bad";
    $("feedback").textContent = "Open the page from the app server, not as a file, so the puzzle data can load.";
  }
  if (puzzles.length) puzzleView.setPuzzles(puzzles);

  // Sign in and sync: Freebuff when the site has a server, iCloud inside the iOS app.
  const user = await fetchSession();
  if (user || window.__appleUser) await startSync();
  profileView.setUser(user || appleUser(window.__appleUser));
  updateAll();
  syncReminder();
}

// Pull the saved progress (newest wins), push ours, and keep pushing from now on.
async function startSync() {
  const cloud = await pullCloud();
  if (cloud && cloud.state && (cloud.updatedAt || 0) > (getState().updatedAt || 0)) {
    replaceState(cloud.state, { push: false });
  } else {
    await pushCloud(getState());
  }
  setCloudPush(pushCloud);
}

// Sign in with Apple. Only the iOS app offers it: the shell exposes the "apple" message handler.
const appleBridge = window.webkit?.messageHandlers?.apple;
const appleUser = (account) => (account ? { ...account, apple: true } : null);

if (appleBridge) {
  $("freebuffSignIn").classList.add("hidden");
  $("appleSignIn").classList.remove("hidden");
  $("appleSignIn").addEventListener("click", () => {
    $("appleError").classList.add("hidden");
    appleBridge.postMessage("signIn");
  });
  $("signOutForm").addEventListener("submit", (event) => {
    if (!profileView.getUser()?.apple) return;
    event.preventDefault();
    appleBridge.postMessage("signOut");
  });
  $("deleteAccount").classList.toggle("hidden", !window.__appleUser);
  $("deleteAccount").addEventListener("click", () => {
    if (!window.confirm("Delete your account? Your progress is removed from this device and from iCloud. This cannot be undone.")) return;
    setCloudPush(null);
    replaceState(defaultState(), { push: false });
    appleBridge.postMessage("deleteAccount");
  });
  // First screen: sign in with Apple, or continue without an account. Shown again after sign out or delete.
  const WELCOME_KEY = "ks-welcome-done";
  const welcomeDone = () => {
    try { return localStorage.getItem(WELCOME_KEY) === "1"; } catch { return false; }
  };
  const setWelcomeDone = (done) => {
    try { done ? localStorage.setItem(WELCOME_KEY, "1") : localStorage.removeItem(WELCOME_KEY); } catch { /* private mode */ }
  };
  const showWelcome = (show) => {
    $("welcome").classList.toggle("hidden", !show);
    document.body.style.overflow = show ? "hidden" : "";
  };
  if (!window.__appleUser && !welcomeDone()) showWelcome(true);
  $("welcomeApple").addEventListener("click", () => {
    $("welcomeError").classList.add("hidden");
    appleBridge.postMessage("signIn");
  });
  $("welcomeSkip").addEventListener("click", () => {
    setWelcomeDone(true);
    showWelcome(false);
  });

  window.onAppleUser = async (account) => {
    if (account) await startSync();
    else setCloudPush(null);
    profileView.setUser(appleUser(account));
    $("deleteAccount").classList.toggle("hidden", !account);
    setWelcomeDone(!!account);
    showWelcome(!account);
    updateAll();
  };
  // Another device changed the progress in iCloud.
  window.onCloudChange = async () => {
    if (!profileView.getUser()?.apple) return;
    const cloud = await pullCloud();
    if (cloud?.state && (cloud.updatedAt || 0) > (getState().updatedAt || 0)) {
      replaceState(cloud.state, { push: false });
      updateAll();
    }
  };
  window.onAppleError = () => {
    $("appleError").classList.remove("hidden");
    $("welcomeError").classList.remove("hidden");
  };
}

// Daily reminder. The iOS app schedules a local notification (no server). The permission prompt appears
// after your first puzzle or game, or when you switch the reminder on, never at launch.
const notifyBridge = window.webkit?.messageHandlers?.notify;
let reminderKey = "";

function syncReminder(force = false) {
  if (!notifyBridge) return;
  const state = getState();
  const on = state.profile.remind !== false;
  const key = `${on}|${state.daily.last}|${currentStreak(state)}`;
  if (!force && key === reminderKey) return;
  reminderKey = key;
  notifyBridge.postMessage({
    action: "schedule",
    enabled: on && (force || !!state.daily.last),
    playedToday: state.daily.last === todayKey(),
    streak: currentStreak(state),
  });
}

subscribe(() => syncReminder());

$("remindToggle").addEventListener("change", (event) => {
  getState().profile.remind = event.target.checked;
  saveState();
  syncReminder(event.target.checked);
});

// Read-only view of the app state, handy in the browser console.
window.knightSchool = {
  get state() {
    return getState();
  },
  get played() {
    return playView.meta;
  },
  get current() {
    return puzzleView.current;
  },
  divisions: DIVISIONS,
};

boot();
