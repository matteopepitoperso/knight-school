// Knight School: puzzles, full games against bots, a league, and a saved profile.

import { createPuzzlesView } from "./js/puzzles.js";
import { createPlayView } from "./js/play.js";
import { createOtbView } from "./js/otb.js";
import { createClassicsView, gamesDone } from "./js/classics.js";
import { createAcademyView } from "./js/academy/academy.js";
import { createReview } from "./js/review.js";
import { createLeagueView, DIVISIONS } from "./js/league.js";
import { createProfileView, fetchSession, pullCloud, pushCloud } from "./js/profile.js";
import { currentStreak, defaultState, getState, loadState, mergeStates, replaceState, saveState, setCloudPush, subscribe, todayKey } from "./js/store.js";
import { applyBoardTheme, DEFAULT_BOARD } from "./js/themes.js";
import { audioReady, audioState, setHaptics, setMusic, setSfx, sound, unlockAudio } from "./js/sound.js";
import { awardXp, levelFor, pieceSrc } from "./js/academy/levels.js";
import { toast } from "./js/fx.js";
import { moment } from "./js/moments.js";
import { createOpenings } from "./js/openings.js";
import { applyPalette } from "./js/palettes.js";
import { haptic } from "./js/sound.js";
import { deleteOnlineIfAny, initOnline } from "./js/online/online.js";

const $ = (id) => document.getElementById(id);

const puzzleView = createPuzzlesView({
  board: $("board"),
  promo: $("promo"),
  turn: $("turnText"),
  flip: $("flipBtn"),
  reveal: $("revealBtn"),
  retry: $("retryBtn"),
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
  rating: $("ratingStat"),
  streak: document.createElement("b"), // the header shows the daily streak, not the puzzle streak
});

const review = createReview({
  onClose: () => fitBoards(),
  onShow: () => fitBoards(),
  // The worst moments of a reviewed game are kept, so "practise what you are bad at" can use them.
  onMistakes: (list) => {
    const state = getState();
    const have = new Set([...state.gameMistakes.map((m) => m.id), ...state.fixedMistakes]);
    state.gameMistakes = [...list.filter((m) => !have.has(m.id)), ...state.gameMistakes].slice(0, 60);
    saveState();
    updateAll();
  },
  // Finding the better move in a review earns a little XP and takes the mistake off the practice list.
  practiceCount: () => getState().gameMistakes.length,
  onPractice: () => practiseMistakes(),
  onPracticeDone: (count) => {
    updateAll();
    toast(count ? `Nice. ${count} mistake${count === 1 ? "" : "s"} fixed.` : "Come back to these any time.");
  },
  onFixed: ({ id }) => {
    const state = getState();
    state.gameMistakes = state.gameMistakes.filter((m) => m.id !== id);
    if (!state.fixedMistakes.includes(id)) {
      state.fixedMistakes = [...state.fixedMistakes, id].slice(-200);
      awardXp(5); // only the first time this position is fixed
    }
    saveState();
    updateAll();
  },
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
  leave: $("playLeave"),
  menu: $("gameMenu"),
  menuBtn: $("gameMenuBtn"),
  again: $("playAgain"),
  setup: $("playSetup"),
  setupBack: $("playSetupBack"),
  panel: $("playPanel"),
  botList: $("botList"),
  status: $("playStatus"),
  moves: $("playMoves"),
  navFirst: $("mvFirst"),
  navPrev: $("mvPrev"),
  navNext: $("mvNext"),
  navLast: $("mvLast"),
  navLive: $("mvLive"),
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
  sheet: $("gameOver"),
  lastGame: $("lastGame"),
  onPractice: () => practiseMistakes(),
  evalBar: $("evalBar"),
  evalFill: $("evalFill"),
  evalNum: $("evalNum"),
  evalText: $("evalText"),
  reviewBtn: $("playReviewBtn"),
  ongoingBox: $("ongoingBox"),
  ongoingList: $("ongoingList"),
  onResumeLeague: (entry) => leagueView.resume(entry),
  onReview: (game) => review.open(game),
});

createOtbView();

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

// Your worst moments from reviewed games, replayed as puzzles that continue.
function practiseMistakes() {
  review.practice(getState().gameMistakes);
}

const openings = createOpenings({ practice: (items) => review.practice(items) });

// Your game mistakes, by kind: blunders, mistakes, slips, or all of them.
const mistakesSheet = $("mistakesSheet");
function openMistakes() {
  const list = getState().gameMistakes;
  const by = (grade) => list.filter((m) => m.grade === grade);
  const rows = [["all", "All of them", list], ["blunder", "Blunders", by("blunder")], ["mistake", "Mistakes", by("mistake")], ["inaccuracy", "Slips", by("inaccuracy")]];
  $("mistakesList").innerHTML = rows.map(([id, name, items]) => `<button type="button" class="drill-row" data-kind="${id}" ${items.length ? "" : "disabled"}><span><b>${name}</b><small>${items.length ? `${items.length} position${items.length === 1 ? "" : "s"} from your games` : "None right now"}</small></span><i aria-hidden="true">&rsaquo;</i></button>`).join("");
  mistakesSheet.classList.remove("hidden");
}
$("mistakesList").addEventListener("click", (event) => {
  const row = event.target.closest("[data-kind]");
  if (!row || row.disabled) return;
  const all = getState().gameMistakes;
  const order = { blunder: 0, mistake: 1, inaccuracy: 2 };
  const picked = row.dataset.kind === "all" ? [...all].sort((a, b) => (order[a.grade] ?? 3) - (order[b.grade] ?? 3)) : all.filter((m) => m.grade === row.dataset.kind);
  mistakesSheet.classList.add("hidden");
  review.practice(picked);
});
$("mistakesClose").addEventListener("click", () => mistakesSheet.classList.add("hidden"));
$("mistakesBackdrop").addEventListener("click", () => mistakesSheet.classList.add("hidden"));
$("gameMistakesBtn").addEventListener("click", () => { showTrain(false); openMistakes(); });

const classics = createClassicsView();
window.addEventListener("games-closed", () => updateAll());

const academyView = createAcademyView({
  onOpenGames: () => classics.open(),
  gamesDone,
  onOpenMistakes: openMistakes,
  onPracticeMistakes: practiseMistakes,
  onOpenings: () => openings.open(),
  openingsCount: () => openings.count(),
  onDaily: () => {
    setView("puzzles");
    $("dailyGo").click();
  },
  refresh: () => updateAll(),
});

const profileView = createProfileView({
  onOpenAcademy: () => setView("learn"),
  onReview: (game) => review.open(game),
  onPractice: () => practiseMistakes(),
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

/* ---------- text size: follow the system setting (Dynamic Type) ---------- */

// An element styled with `font: -apple-system-body` reports the size the person chose in Settings. 17 px is the default.
function applyTextScale() {
  const probe = document.createElement("span");
  probe.style.cssText = "font:-apple-system-body;position:absolute;visibility:hidden;white-space:nowrap";
  probe.textContent = "x";
  document.body.appendChild(probe);
  const size = parseFloat(getComputedStyle(probe).fontSize) || 17;
  probe.remove();
  const scale = Math.max(1, Math.min(1.35, size / 17)); // never smaller than designed, never so large that screens break
  document.documentElement.style.setProperty("--ts", String(Math.round(scale * 100) / 100));
}
applyTextScale();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) applyTextScale();
});

/* ---------- tabs ---------- */

const VIEWS = ["learn", "puzzles", "play", "league", "profile"];
let activeView = "learn";

function setView(name) {
  if (!VIEWS.includes(name)) name = "puzzles";
  activeView = name;
  if (name !== "play") document.body.classList.remove("in-game");
  for (const view of VIEWS) {
    $(`view-${view}`).classList.toggle("hidden", view !== name);
  }
  for (const tab of document.querySelectorAll(".tab")) {
    tab.setAttribute("aria-current", tab.dataset.view === name ? "page" : "false");
  }
  if (location.hash !== `#${name}`) history.replaceState(null, "", `#${name}`);
  updateAll();
  if (name === "learn") academyView.render();
  if (name === "puzzles") puzzleView.refresh();
  fitBoards();
  window.scrollTo(0, 0);
}

// Give each board a width that is a multiple of 8 pixels, so every square is a whole number of pixels.
function fitBoards() {
  // The sizes depend on text that settles a moment later (the coach line, web fonts): measure once more next frame.
  if (!fitBoards.again && !$("view-puzzles").classList.contains("hidden")) {
    fitBoards.again = true;
    requestAnimationFrame(() => {
      fitBoards.again = false;
      fitBoards();
    });
  }
  for (const wrap of document.querySelectorAll(".board-wrap")) {
    if (wrap.id === "lessonWrap") continue; // the lesson sizes its own board (it must leave room for the footer)
    const board = wrap.querySelector(".board");
    const style = getComputedStyle(wrap);
    const bar = 0; // the evaluation bar sits in the screen margin, so the board keeps the full width
    const inner = wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - bar;
    let size = inner;
    if (board.id === "playBoard" && document.body.classList.contains("in-game")) {
      // Focus mode is one screen: the board gets what is left after the strips, the buttons and the move row.
      const last = document.querySelector("#playPanel");
      const wrapTop = wrap.getBoundingClientRect().top;
      const nonBoard = last.getBoundingClientRect().bottom - wrapTop - wrap.offsetHeight;
      const safeBottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-bottom")) || 0;
      size = Math.min(inner, window.innerHeight - safeBottom - 14 - (wrapTop + window.scrollY) - nonBoard);
    }
    if (board.id === "board" && !$("view-puzzles").classList.contains("hidden")) {
      // The puzzle screen is one screen: the board gets what is left after the buttons, the feedback and the tab bar.
      const top = wrap.getBoundingClientRect().top + window.scrollY;
      const below = ["#view-puzzles .dock", "#coachCard"].reduce((total, selector) => total + (document.querySelector(selector)?.offsetHeight || 0), 0) + 44;
      size = Math.min(inner, window.innerHeight - (document.querySelector(".tabbar")?.offsetHeight || 0) - top - below);
    }
    if (inner > 0) board.style.width = `${Math.floor(Math.max(160, size) / 8) * 8}px`;
    // The puzzle screen: use every spare pixel. The estimate above is cautious, so grow the board a square-width at a
    // time while the page still fits (no scrolling), up to the full width.
    if (inner > 0 && board.id === "board" && !$("view-puzzles").classList.contains("hidden")) {
      let width = board.offsetWidth;
      for (let i = 0; i < 12 && width + 8 <= inner; i += 1) {
        board.style.width = `${width + 8}px`;
        if (document.documentElement.scrollHeight - window.innerHeight > 0) {
          board.style.width = `${width}px`;
          break;
        }
        width += 8;
      }
    }
    // These two screens are one screen: if the page still scrolls, give the overflow back to the board.
    if (inner > 0 && (board.id === "playBoard" ? document.body.classList.contains("in-game") : board.id === "board" && !$("view-puzzles").classList.contains("hidden"))) {
      const over = document.documentElement.scrollHeight - window.innerHeight;
      if (over > 0) board.style.width = `${Math.floor(Math.max(160, board.offsetWidth - over) / 8) * 8}px`;
    }
  }
}

// Train: the daily puzzle, homework, themes and stats live in a sheet, so solving a puzzle is one screen.
const trainSheet = $("trainSheet");
const showTrain = (on) => trainSheet.classList.toggle("hidden", !on);
$("trainBtn").addEventListener("click", () => showTrain(true));
$("trainClose").addEventListener("click", () => showTrain(false));
$("trainBackdrop").addEventListener("click", () => showTrain(false));
trainSheet.addEventListener("click", (event) => {
  if (event.target.closest("#dailyGo, #homeworkGo, #reviewBtn, #themes .chip, #themes button")) setTimeout(() => showTrain(false), 0);
});

window.addEventListener("resize", fitBoards);
new ResizeObserver(fitBoards).observe(document.body);

for (const tab of document.querySelectorAll(".tab")) {
  tab.addEventListener("click", () => {
    sound.tap();
    setView(tab.dataset.view);
  });
}

$("accountBtn").addEventListener("click", () => setView("profile"));

// The shield, rating, streak and daily ring all open your profile, where the rating graph and streak live.
for (const item of document.querySelectorAll(".go-profile")) {
  item.addEventListener("click", () => {
    sound.tap();
    setView("profile");
  });
}

// An app does not zoom or select on a double tap.
document.addEventListener("dblclick", (event) => event.preventDefault());
document.addEventListener("gesturestart", (event) => event.preventDefault());

window.addEventListener("hashchange", () => {
  const name = location.hash.replace("#", "");
  if (name && name !== activeView) setView(name);
});

/* ---------- numbers ---------- */

function updateMeters() {
  const state = getState();
  $("playRatingValue").textContent = state.play.rating;
  const streak = currentStreak(state);
  $("streakValue").textContent = streak;
  document.querySelector(".stat-chip.flame").classList.toggle("cold", streak === 0);

  // Your level (the piece), and your rating in the ring.
  const info = levelFor((state.academy && state.academy.xp) || 0);
  $("hdrBadge").innerHTML = `<img src="${pieceSrc(info.level)}" alt="" draggable="false">`;
  $("hdrBadge").classList.toggle("gold", !!info.level.gold);
  // One identity chip: your name, your level, and the way to the next level as a ring around the piece.
  $("hdrLevel").textContent = state.profile.name || info.level.name;
  $("hdrXp").textContent = info.level.name;
  $("hdrBadge").style.setProperty("--p", String(info.next ? Math.round((info.into / info.span) * 100) : 100));
  // The ring in the header is your game rating (Elo), the one bots and the league move.
  $("ringCount").textContent = String(state.play.rating);
  $("dailyRing").setAttribute("aria-label", `Your rating: ${state.play.rating}`);
  const user = profileView.getUser();
  $("accountBtn").textContent = user ? user.name || "Account" : "Sign in";
}

function updateAll() {
  updateMeters();
  if (activeView === "learn") academyView.render();
  leagueView.render();
  playView.refresh();
  profileView.render();
}

subscribe(updateAll);

/* ---------- boot ---------- */

async function boot() {
  loadState();
  applyBoardTheme(getState().profile.board || DEFAULT_BOARD);
  applyPalette(getState().profile.theme || "sober");
  applyCoords();
  if (window.__isMac) document.body.classList.add("mac"); // the Mac app: no reminders
  applySound();
  renderTips();
  celebrateStreak(); // sets the baseline before anything is played
  updateAll();
  setView(location.hash.replace("#", "") || "learn");
  // The page is ready: let the splash screen go.
  const splash = document.getElementById("splash");
  if (splash) {
    splash.classList.add("gone");
    setTimeout(() => splash.remove(), 400);
  }

  try {
    await puzzleView.init();
  } catch {
    $("prompt").textContent = "Puzzles did not load.";
    $("feedback").className = "feedback bad";
    $("feedback").textContent = "Open the page from the app server, not as a file, so the puzzle data can load.";
  }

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
  if (cloud && cloud.state) {
    // Two devices never overwrite each other: merge, then share the merged result.
    replaceState(mergeStates(getState(), cloud.state), { push: false });
  }
  await pushCloud(getState());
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
  $("deleteAccount").addEventListener("click", async () => {
    if (!window.confirm("Delete your account? Your progress is removed from this device and from iCloud. This cannot be undone.")) return;
    // An online play account lives on our game server: it must go too, or nothing is deleted.
    if (!(await deleteOnlineIfAny())) return window.alert("Your online play account could not be deleted because the game server cannot be reached. Try again when you are online.");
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
    if (cloud?.state) {
      replaceState(mergeStates(getState(), cloud.state), { push: false });
      updateAll();
    }
  };
  window.onAppleError = () => {
    $("appleError").classList.remove("hidden");
    $("welcomeError").classList.remove("hidden");
  };
}

/* ---------- tips: a short explanation the first time you open a tab ---------- */

function renderTips() {
  const seen = getState().profile.tips || [];
  for (const card of document.querySelectorAll(".intro[data-tip]")) {
    card.classList.toggle("hidden", seen.includes(card.dataset.tip));
  }
}

for (const button of document.querySelectorAll(".intro-close")) {
  button.addEventListener("click", () => {
    const profile = getState().profile;
    profile.tips = [...new Set([...(profile.tips || []), button.closest(".intro").dataset.tip])];
    saveState();
    renderTips();
    fitBoards();
  });
}

$("resetTips").addEventListener("click", () => {
  getState().profile.tips = [];
  saveState();
  renderTips();
  toast("Tips are back on each tab");
});

subscribe(renderTips);

/* ---------- sound and celebrations ---------- */

function applySound() {
  const profile = getState().profile;
  setSfx(profile.sfx !== false);
  setMusic(profile.music !== false);
  setHaptics(profile.haptics !== false);
}

// Browsers only start audio after a tap, and iOS can need more than the first one (a pointerdown does not count,
// a finished touch does). So every gesture tries until the audio is really running.
const UNLOCK_EVENTS = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
function tryUnlock() {
  if (!audioReady()) unlockAudio();
}
for (const name of UNLOCK_EVENTS) window.addEventListener(name, tryUnlock, true);
// Coming back to the app (after a call, another app, the lock screen): wake the audio on the next touch.
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") tryUnlock(); });

// Settings: a button that plays a note and says what the audio is doing, so a silent phone can be diagnosed.
$("soundTest").addEventListener("click", () => {
  unlockAudio();
  setTimeout(() => {
    sound.win();
    $("soundTestMsg").textContent = `Audio is ${audioState()}. Sound effects are ${getState().profile.sfx === false ? "off in Settings" : "on"}. If you heard nothing, check the ringer switch and the volume, then tell me this line.`;
  }, 120);
});

// A tap you can feel: tabs, buttons and rows answer with a light haptic (board moves have their own).
document.addEventListener("click", (event) => {
  const target = event.target.closest(".tab");
  if (target) return haptic("selection");
  if (event.target.closest(".primary, .choice, .today-row, .bot-card, .chapter-row2, .course-toggle, .dock-btn, .grade-chip, .round, .ghost")) haptic("light");
}, true);

const applyCoords = () => document.body.classList.toggle("show-coords", getState().profile.coords === true);
$("coordsToggle").addEventListener("change", (event) => {
  getState().profile.coords = event.target.checked;
  saveState();
  applyCoords();
});
for (const [id, key] of [["sfxToggle", "sfx"], ["musicToggle", "music"], ["hapticsToggle", "haptics"]]) {
  $(id).addEventListener("change", (event) => {
    getState().profile[key] = event.target.checked;
    saveState();
    unlockAudio();
    applySound();
    if (key === "sfx" && event.target.checked) sound.tap();
  });
}

// The day's first activity raises the streak: a short fanfare after the game or puzzle sound.
const FLAME_PATH = "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z";
let seenStreak = null;
let seenActivity = null;

function celebrateStreak() {
  const state = getState();
  const streak = currentStreak(state);
  const activity = state.history[0]?.id || null;
  if (seenStreak === null) {
    seenStreak = streak;
    seenActivity = activity;
    return;
  }
  const justPlayed = activity !== seenActivity;
  const raised = state.daily.last === todayKey() && streak > seenStreak;
  seenStreak = streak;
  seenActivity = activity;
  if (!justPlayed || !raised) return;
  setTimeout(() => {
    moment({ art: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLAME_PATH}"/></svg>`, title: `${streak}-day streak`, text: streak === 1 ? "The flame is lit. Come back tomorrow." : "You showed up again. Keep it burning.", beats: ["medium", "success"] });
  }, 1400);
}

subscribe(celebrateStreak);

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

// Online play (optional): the card on the Play tab opens the full-screen panel. Needs no account until it is used.
initOnline({ onReview: (game) => review.open(game), fitBoards });

// Low Power Mode (told by the iOS shell): the evaluation bar rests to save the battery.
window.onPowerState = () => playView.refresh();
