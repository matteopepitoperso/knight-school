// Profile, sign-in state and history. Works offline; syncs when signed in.

import { currentStreak, forSync, getState, saveState, setCloudPush, todayKey } from "./store.js";
import { DIVISIONS } from "./league.js";
import { faceImg, myFaceImg, PRESET_FACES } from "./faces.js";
import { applyBoardTheme, boardTheme, DEFAULT_BOARD, renderBoardPicker } from "./themes.js";
import { BOARD_LEVEL, isBoardUnlocked, LEVELS, levelFor, pieceSrc, unlockText } from "./academy/levels.js";
import { toast } from "./fx.js";
import { PALETTES, applyPalette } from "./palettes.js";
import { gamesToPgn, outcomeFor, parsePgn, sharePgn, sideFor } from "./pgn.js";

/* ---------- server ---------- */

export async function fetchSession() {
  try {
    const response = await fetch("/auth/freebuff/session", {
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data && data.user ? data.user : null;
  } catch {
    return null;
  }
}

// In the iOS app, progress syncs through iCloud (the "cloud" message handler of the shell).
const iCloud = () => window.webkit?.messageHandlers?.cloud;

export async function pullCloud() {
  if (iCloud()) {
    try {
      const raw = await iCloud().postMessage({ action: "pull" });
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  try {
    const response = await fetch("/api/state", {
      credentials: "same-origin",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function pushCloud(full) {
  const state = forSync(full);
  if (iCloud()) {
    try {
      await iCloud().postMessage({ action: "push", payload: JSON.stringify({ state, updatedAt: state.updatedAt || 0 }) });
      return true;
    } catch {
      return false;
    }
  }
  try {
    const response = await fetch("/api/state", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

/* ---------- view ---------- */

const KIND_LABEL = {
  play: "Game",
  league: "League",
  puzzle: "Puzzle",
  online: "Online",
};

const RESULT_LABEL = {
  win: "Won",
  loss: "Lost",
  draw: "Draw",
  solved: "Solved",
  missed: "Missed",
};

const MILESTONES = [3, 7, 14, 30, 60, 100, 365];
const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
const FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';

const $ = (id) => document.getElementById(id);

function timeAgo(timestamp) {
  const seconds = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

/* ---------- streak ---------- */

function streakMessage(streak, playedToday) {
  if (streak === 0) return "Solve a puzzle or play a game today to light the flame.";
  if (!playedToday) return `Play today to keep your ${streak}-day flame alive!`;
  if (streak === 1) return "Day one. The first step is the hardest.";
  if (streak < 7) return "You are on a roll. Come back tomorrow!";
  if (streak < 30) return "A full week and more. The flame is burning bright.";
  return "Unstoppable. Chess is part of your life now.";
}

function renderStreak(state) {
  const streak = currentStreak(state);
  const today = todayKey();
  const playedToday = state.daily.last === today;
  const card = $("streakCard");
  card.classList.toggle("cold", streak === 0);
  card.classList.toggle("hot", streak >= 7 && streak < 30);
  card.classList.toggle("blaze", streak >= 30);
  $("streakBig").textContent = streak;
  $("streakUnit").textContent = streak === 1 ? "day" : "days";
  $("streakMsg").textContent = streakMessage(streak, playedToday);

  // Monday to Sunday of this week.
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const played = new Set(state.daily.days);
  let week = "";
  for (let i = 0; i < 7; i += 1) {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const key = todayKey(day);
    const classes = ["day", played.has(key) ? "on" : "", key === today ? "today" : ""].join(" ").trim();
    week += `<span class="${classes}"><i>${played.has(key) ? FLAME : ""}</i>${DAY_LETTERS[i]}</span>`;
  }
  $("streakWeek").innerHTML = week;

  const next = MILESTONES.find((m) => m > streak) || streak + 1;
  const previous = MILESTONES.filter((m) => m <= streak).pop() || 0;
  $("streakBar").style.width = `${Math.round(((streak - previous) / (next - previous)) * 100)}%`;
  const left = next - streak;
  $("streakNext").textContent = `${left} ${left === 1 ? "day" : "days"} to a ${next}-day streak · best ${Math.max(state.daily.best, streak)}`;
}

/* ---------- rating chart ---------- */

const SERIES = { puzzle: { color: "var(--teal)", label: "Puzzle" }, play: { color: "var(--blue)", label: "Play" } };
const shown = { puzzle: true, play: true };

function renderChart(state) {
  const box = $("ratingChart");
  const points = state.ratingLog.map((point, index) => ({ ...point, index }));
  if (points.length < 2) {
    box.innerHTML = `<div class="empty">Solve puzzles or play games and your rating line appears here.<br>Now: puzzle ${state.puzzles.rating}, play ${state.play.rating}.</div>`;
    return;
  }
  const visible = points.filter((point) => shown[point.kind]);
  if (!visible.length) {
    box.innerHTML = `<div class="empty">Switch a line on above.</div>`;
    return;
  }

  const W = 360, H = 190, L = 38, R = 14, T = 14, B = 26;
  const ratings = visible.map((point) => point.rating);
  const min = Math.floor((Math.min(...ratings) - 25) / 50) * 50;
  let max = Math.ceil((Math.max(...ratings) + 25) / 50) * 50;
  if (max - min < 100) max = min + 100;
  const last = points.length - 1;
  const x = (index) => L + (index / last) * (W - L - R);
  const y = (rating) => T + (1 - (rating - min) / (max - min)) * (H - T - B);

  let grid = "";
  for (let i = 0; i <= 3; i += 1) {
    const value = Math.round(min + ((max - min) * i) / 3);
    grid += `<line x1="${L}" x2="${W - R}" y1="${y(value)}" y2="${y(value)}" style="stroke:var(--line)" stroke-dasharray="3 5"/>`;
    grid += `<text x="${L - 6}" y="${y(value) + 4}" text-anchor="end" font-size="10" style="fill:var(--muted)">${value}</text>`;
  }

  let lines = "";
  for (const [kind, series] of Object.entries(SERIES)) {
    if (!shown[kind]) continue;
    const own = points.filter((point) => point.kind === kind);
    if (!own.length) continue;
    const path = own.map((point, i) => `${i ? "L" : "M"}${x(point.index).toFixed(1)} ${y(point.rating).toFixed(1)}`).join(" ");
    if (own.length > 1) {
      lines += `<path d="${path}" fill="none" style="stroke:${series.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    const end = own[own.length - 1];
    lines += `<circle class="end-dot" data-kind="${kind}" cx="${x(end.index)}" cy="${y(end.rating)}" r="5" style="fill:${series.color};stroke:var(--surface)" stroke-width="2.5"/>`;
    const anchor = x(end.index) > W - 50 ? "end" : "start";
    const dx = anchor === "end" ? -8 : 8;
    lines += `<text x="${x(end.index) + dx}" y="${y(end.rating) - 9}" text-anchor="${anchor}" font-size="11" font-weight="700" style="fill:${series.color}">${end.rating}</text>`;
  }

  const dateText = (at) => new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  // Same day at both ends: say "Start" and "Now" instead of the same date twice.
  const sameDay = dateText(points[0].at) === dateText(points[last].at);
  const axis = `<text x="${L}" y="${H - 6}" font-size="10" style="fill:var(--muted)">${sameDay ? "Start" : dateText(points[0].at)}</text>` +
    `<text x="${W - R}" y="${H - 6}" text-anchor="end" font-size="10" style="fill:var(--muted)">${sameDay ? "Now" : dateText(points[last].at)}</text>`;

  box.innerHTML = `<div class="chart-readout" id="chartReadout" aria-live="polite">Drag a finger across the chart to see your rating on any day.</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Your rating over time" class="chart-svg">${grid}${axis}${lines}<g id="chartScrub" class="hidden"><line id="scrubLine" y1="${T}" y2="${H - B}" style="stroke:var(--text)" stroke-width="1" opacity="0.5"/><circle id="scrubPuzzle" r="5" style="fill:var(--teal);stroke:var(--surface)" stroke-width="2.5"/><circle id="scrubPlay" r="5" style="fill:var(--blue);stroke:var(--surface)" stroke-width="2.5"/></g></svg>`;

  // Scrub: put a finger on the chart and slide it. The line follows, and the readout gives the date and each rating then.
  const svg = box.querySelector("svg");
  const readout = box.querySelector("#chartReadout");
  const scrub = box.querySelector("#chartScrub");
  const fullDate = (at) => new Date(at).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const at = (kind, index) => {
    const own = points.filter((point) => point.kind === kind);
    if (!own.length) return null;
    let found = own[0];
    for (const point of own) if (point.index <= index) found = point;
    return found;
  };
  const show = (event) => {
    const rect = svg.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * W;
    const index = Math.max(0, Math.min(last, Math.round(((px - L) / (W - L - R)) * last)));
    scrub.classList.remove("hidden");
    const line = scrub.querySelector("#scrubLine");
    line.setAttribute("x1", x(index));
    line.setAttribute("x2", x(index));
    const parts = [];
    for (const kind of ["puzzle", "play"]) {
      const dot = scrub.querySelector(kind === "puzzle" ? "#scrubPuzzle" : "#scrubPlay");
      const point = shown[kind] ? at(kind, index) : null;
      dot.classList.toggle("hidden", !point);
      if (point) {
        dot.setAttribute("cx", x(index));
        dot.setAttribute("cy", y(point.rating));
        parts.push(`<b style="color:${SERIES[kind].color}">${SERIES[kind].label} ${point.rating}</b>`);
      }
    }
    readout.innerHTML = `${fullDate(points[index].at)} · ${parts.join(" · ")}`;
  };
  svg.addEventListener("pointerdown", (event) => { svg.setPointerCapture(event.pointerId); show(event); });
  svg.addEventListener("pointermove", (event) => { if (event.buttons || event.pointerType === "touch") show(event); });
  svg.addEventListener("pointerleave", () => {});
}

for (const button of document.querySelectorAll(".legend-btn")) {
  button.addEventListener("click", () => {
    const kind = button.dataset.series;
    shown[kind] = !shown[kind];
    button.classList.toggle("on", shown[kind]);
    renderChart(getState());
  });
}

/* ---------- profile view ---------- */

export function createProfileView(ui) {
  let user = null;
  let pickerBoard = null;
  let historyShown = 20;
  let historyKind = "all"; // all | game | puzzle

  document.getElementById("historyMore").addEventListener("click", () => {
    historyShown += 20;
    render();
  });

  /* ---------- colours: three themes, tap one and the whole app changes ---------- */

  function renderColours(state) {
    const id = PALETTES.some((p) => p.id === state.profile.theme) ? state.profile.theme : "sober";
    $("paletteList").innerHTML = PALETTES.map((p) => `<button type="button" role="radio" aria-checked="${p.id === id}" class="pal-opt${p.id === id ? " on" : ""}" data-pal="${p.id}"><span class="pal-dots">${[p.bg, p.primary, p.pos, p.warn, p.neg].map((c) => `<i style="background:${c}"></i>`).join("")}</span><span class="pal-text"><b>${p.name}</b><small>${p.note}</small></span></button>`).join("");
  }
  $("paletteList").addEventListener("click", (event) => {
    const opt = event.target.closest("[data-pal]");
    if (!opt) return;
    const state = getState();
    state.profile.theme = opt.dataset.pal;
    saveState();
    applyPalette(state.profile.theme);
    renderColours(state);
  });

  /* ---------- import a game from another app (PGN) ---------- */

  const pgnSheet = $("pgnSheet");
  const pgnText = $("pgnText");
  const pgnSide = $("pgnSide");
  const pgnMsg = $("pgnMsg");
  let pgnColor = "";
  const showPgn = (on) => {
    pgnSheet.classList.toggle("hidden", !on);
    if (on) {
      pgnMsg.textContent = "";
      pgnSide.classList.add("hidden");
      pgnColor = "";
    }
  };
  $("pgnImportOpen").addEventListener("click", () => showPgn(true));
  $("pgnClose").addEventListener("click", () => showPgn(false));
  $("pgnBackdrop").addEventListener("click", () => showPgn(false));
  $("pgnPaste").addEventListener("click", async () => {
    try {
      pgnText.value = await navigator.clipboard.readText();
      pgnMsg.textContent = pgnText.value ? "" : "The clipboard is empty.";
    } catch {
      pgnMsg.textContent = "Paste is blocked here. Press and hold in the box below, then choose Paste.";
      pgnText.focus();
    }
  });
  pgnSide.addEventListener("click", (event) => {
    const side = event.target.closest("[data-side]");
    if (!side) return;
    pgnColor = side.dataset.side;
    pgnSide.querySelectorAll("[data-side]").forEach((b) => b.classList.toggle("on", b === side));
    pgnMsg.textContent = "";
  });
  $("pgnGo").addEventListener("click", () => {
    const parsed = parsePgn(pgnText.value);
    if (parsed.error) {
      pgnMsg.textContent = parsed.error;
      return;
    }
    const state = getState();
    const color = pgnColor || sideFor(parsed, state.profile.name);
    if (!color) {
      pgnSide.classList.remove("hidden");
      pgnMsg.textContent = `${parsed.white || "White"} against ${parsed.black || "Black"}. Tap the side you played, then Review again.`;
      return;
    }
    const opponent = (color === "w" ? parsed.black : parsed.white) || "Opponent";
    state.history.unshift({
      id: `pgn-${Date.now()}`, at: Date.now(), kind: "game", opponent, color, moves: parsed.moves.join(" "), plies: parsed.moves.length,
      result: outcomeFor(parsed, color), ratingBefore: 0, ratingAfter: 0, imported: true, reason: "Imported",
    });
    saveState();
    showPgn(false);
    pgnText.value = "";
    render();
    if (ui.onReview) ui.onReview({ moves: parsed.moves, color, opponent, result: outcomeFor(parsed, color) });
  });

  /* ---------- export games as PGN, with a filter ---------- */

  const outSheet = $("pgnOutSheet");
  let outFilter = "all";
  const outGames = () => {
    const games = getState().history.filter((item) => item.kind !== "puzzle" && item.moves && item.color);
    const by = {
      all: () => games,
      win: () => games.filter((g) => g.result === "win"),
      loss: () => games.filter((g) => g.result === "loss"),
      draw: () => games.filter((g) => g.result === "draw"),
      w: () => games.filter((g) => g.color === "w"),
      b: () => games.filter((g) => g.color === "b"),
      last10: () => games.slice(0, 10),
      mine: () => games.filter((g) => !g.imported),
    };
    return (by[outFilter] || by.all)();
  };
  const showOut = (on) => {
    outSheet.classList.toggle("hidden", !on);
    if (!on) return;
    $("pgnFilters").querySelectorAll("[data-f]").forEach((c) => c.classList.toggle("on", c.dataset.f === outFilter));
    const n = outGames().length;
    $("pgnOutCount").textContent = n ? `${n} game${n === 1 ? "" : "s"} selected.` : "No games match this filter.";
    $("pgnOutShare").disabled = !n;
  };
  $("pgnExportOpen").addEventListener("click", () => showOut(true));
  $("pgnOutClose").addEventListener("click", () => showOut(false));
  $("pgnOutBackdrop").addEventListener("click", () => showOut(false));
  $("pgnFilters").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-f]");
    if (!chip) return;
    outFilter = chip.dataset.f;
    showOut(true);
  });
  $("pgnOutShare").addEventListener("click", async () => {
    const list = outGames();
    if (!list.length) return;
    const how = await sharePgn(gamesToPgn(list, getState().profile.name), "My chess games");
    if (how === "copied") toast(`${list.length} game${list.length === 1 ? "" : "s"} copied as PGN`);
    else if (how === "failed") toast("Could not copy the games");
    showOut(false);
  });

  $("historyFilter").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-k]");
    if (!chip) return;
    historyKind = chip.dataset.k;
    historyShown = 20;
    render();
  });

  ui.clearHistory.addEventListener("click", () => {
    if (!window.confirm("Clear your game history? Your ratings stay.")) return;
    getState().history = [];
    saveState();
    render();
  });

  ui.historyList.addEventListener("click", (event) => {
    const row = event.target.closest("[data-review]");
    const item = row ? getState().history[Number(row.dataset.review)] : null;
    if (!item || !ui.onReview) return;
    ui.onReview({ moves: item.moves.split(" "), color: item.color, opponent: item.opponent || "Opponent", result: item.result, opponentRating: item.opponentRating, ratingBefore: item.ratingBefore, at: item.at });
  });

  /* ---------- your name: tap it to change ---------- */

  ui.name.classList.add("editable-name");
  ui.name.addEventListener("click", () => {
    if (ui.name.querySelector("input")) return;
    const input = document.createElement("input");
    input.className = "name-input";
    input.type = "text";
    input.maxLength = 20;
    input.placeholder = "Your name";
    input.value = getState().profile.name || "";
    ui.name.textContent = "";
    ui.name.appendChild(input);
    input.focus();
    input.select();
    let done = false;
    const finish = (save) => {
      if (done) return;
      done = true;
      if (save) {
        getState().profile.name = input.value.trim().slice(0, 20);
        saveState();
      }
      render();
    };
    input.addEventListener("blur", () => finish(true));
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") input.blur();
      if (event.key === "Escape") finish(false);
    });
  });

  /* ---------- your picture: a preset face or a photo ---------- */

  const avatarSheet = document.getElementById("avatarSheet");
  const avatarGrid = document.getElementById("avatarGrid");

  function renderAvatarSheet() {
    const avatar = getState().profile.avatar;
    document.getElementById("avatarPreview").innerHTML = myFaceImg();
    avatarGrid.innerHTML = PRESET_FACES.map((face) => {
      const on = avatar && !avatar.photo ? avatar.face === face : !avatar && face === "you";
      return `<button class="avatar-opt" type="button" data-face="${face}" aria-pressed="${on}" aria-label="${face}">${faceImg(face)}</button>`;
    }).join("");
  }

  function setAvatar(avatar) {
    getState().profile.avatar = avatar;
    saveState();
    renderAvatarSheet();
    render();
  }

  // A photo is cropped to a square and shrunk, so it stays small enough to sync.
  function photoToAvatar(file) {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const size = 160;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const side = Math.min(image.width, image.height);
      canvas.getContext("2d").drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      setAvatar({ photo: canvas.toDataURL("image/jpeg", 0.82) });
    };
    image.onerror = () => URL.revokeObjectURL(url);
    image.src = url;
  }

  ui.avatar.addEventListener("click", () => {
    renderAvatarSheet();
    avatarSheet.classList.remove("hidden");
  });
  const closeAvatarSheet = () => avatarSheet.classList.add("hidden");
  document.getElementById("avatarClose").addEventListener("click", closeAvatarSheet);
  document.getElementById("avatarBackdrop").addEventListener("click", closeAvatarSheet);
  avatarGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-face]");
    if (button) setAvatar({ face: button.dataset.face });
  });
  document.getElementById("avatarPhoto").addEventListener("click", () => document.getElementById("avatarFile").click());
  document.getElementById("avatarFile").addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) photoToAvatar(file);
    event.target.value = "";
  });
  document.getElementById("avatarReset").addEventListener("click", () => {
    setAvatar(null);
    closeAvatarSheet();
  });

  /* ---------- Academy level: where you are and what is coming ---------- */

  function renderLevel(xp) {
    const info = levelFor(xp);
    $("profLevelBadge").innerHTML = `<img src="${pieceSrc(info.level)}" alt="" draggable="false">`;
    $("profLevelBadge").classList.toggle("gold", !!info.level.gold);
    $("profLevelName").textContent = info.level.name;
    const fmt = (n) => Number(n).toLocaleString("en-GB");
    $("profXp").textContent = fmt(xp);
    $("profXpFrom").textContent = `${fmt(info.level.xp)} XP`;
    $("profXpTo").textContent = info.next ? `${fmt(info.next.xp)} XP for ${info.next.name}` : "Top level";
    $("profLevelMeter").style.width = `${info.next ? Math.round((info.into / info.span) * 100) : 100}%`;
    $("profLevelNext").innerHTML = info.next
      ? `Keep going to become a <b>${info.next.name}</b>${unlockText(info.index + 1) ? ` and unlock the ${unlockText(info.index + 1)}` : ""}. ${fmt(info.toNext)} XP to go.`
      : "You reached the top. Every board is yours.";
    $("levelLadder").innerHTML = LEVELS.map((level, i) => {
      const state = i < info.index ? "reached" : i === info.index ? "current" : "ahead";
      const reward = unlockText(i);
      return `<li class="rung ${state}${level.gold ? " gold" : ""}">
        <span class="rung-piece"><img src="${pieceSrc(level)}" alt="" draggable="false"></span>
        <span class="rung-text"><b>${level.name}</b><small>${reward ? `Unlocks ${reward}` : level.tagline}</small></span>
        <span class="rung-state">${state === "reached" ? "<em>Done</em>" : state === "current" ? "<em>You</em>" : ""}<small>${fmt(level.xp)} XP</small></span>
      </li>`;
    }).join("");
  }

  // Stats, History and Settings: one segment at a time, so no page is a long scroll.
  const profileView = document.getElementById("view-profile");
  document.getElementById("profileSeg").addEventListener("click", (event) => {
    const button = event.target.closest("[data-seg-btn]");
    if (!button) return;
    profileView.dataset.seg = button.dataset.segBtn;
    for (const other of document.querySelectorAll("#profileSeg [data-seg-btn]")) other.setAttribute("aria-selected", String(other === button));
    window.scrollTo(0, 0);
  });

  $("profOpenAcademy").addEventListener("click", () => ui.onOpenAcademy && ui.onOpenAcademy());

  function setUser(next) {
    user = next;
    render();
  }

  // Your record, worked out from the games you have played.
  function renderGameStats(state) {
    const box = document.getElementById("gameStats");
    if (!box) return;
    const games = state.history.filter((item) => item.kind !== "puzzle" && item.result && !item.imported); // imported games never count in your record
    if (!games.length) {
      box.innerHTML = `<p class="gstats-empty">Play a game and your record shows up here.</p>`;
      return;
    }
    const count = (list, result) => list.filter((item) => item.result === result).length;
    const rate = (list) => (list.length ? `${Math.round((count(list, "win") / list.length) * 100)}%` : "-");
    const white = games.filter((item) => item.color === "w");
    const black = games.filter((item) => item.color === "b");
    const oldestFirst = [...games].reverse();
    let streak = 0;
    let best = 0;
    for (const item of oldestFirst) {
      streak = item.result === "win" ? streak + 1 : 0;
      best = Math.max(best, streak);
    }
    const peak = Math.max(state.play.rating, ...games.map((item) => item.ratingAfter || 0));
    const lengths = games.filter((item) => item.plies).map((item) => Math.ceil(item.plies / 2));
    const average = lengths.length ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length) : 0;
    const wins = games.filter((item) => item.result === "win" && item.opponentRating);
    const top = wins.sort((a, b) => b.opponentRating - a.opponentRating)[0];
    const tile = (value, label) => `<div class="gstat"><b>${value}</b><small>${label}</small></div>`;
    const waiting = state.gameMistakes.length;
    box.innerHTML = [
      tile(games.length, "Played"),
      tile(`${count(games, "win")}-${count(games, "draw")}-${count(games, "loss")}`, "Won-drawn-lost"),
      tile(rate(games), "Win rate"),
      tile(white.length ? rate(white) : "-", "As White"),
      tile(black.length ? rate(black) : "-", "As Black"),
      tile(peak, "Peak rating"),
      tile(best, "Best win streak"),
      tile(average || "-", "Avg moves"),
      tile(top ? top.opponentRating : "-", "Best win beat"),
      waiting ? `<button id="gsPractise" class="gstat wide" type="button"><small>Mistakes from your games</small><b>Practise ${waiting}</b></button>` : "",
    ].join("");
    const practise = document.getElementById("gsPractise");
    if (practise) practise.onclick = () => ui.onPractice && ui.onPractice();
  }

  function render() {
    const state = getState();
    const displayName = state.profile.name || user?.name || user?.email || "Guest";

    ui.name.textContent = displayName;
    ui.email.textContent = user
      ? user.email || (user.apple ? "Signed in with Apple" : "Signed in with Freebuff")
      : "Your progress is saved on this device only.";

    const division = DIVISIONS[Math.min(DIVISIONS.length - 1, state.league.division || 0)].name;
    if (user) {
      ui.avatar.innerHTML = "";
      if (user.picture && !state.profile.avatar) {
        const img = document.createElement("img");
        img.src = user.picture;
        img.alt = "";
        ui.avatar.appendChild(img);
      } else {
        ui.avatar.innerHTML = myFaceImg();
      }
      ui.signInBox.classList.add("hidden");
      ui.accountBox.classList.remove("hidden");
      $("accountActions").classList.remove("hidden");
      const tags = user.apple ? ["Apple ID", "iCloud sync", `${division} league`] : ["Signed in", "Saved online", `${division} league`];
      ui.syncNote.innerHTML = tags.map((tag) => `<span class="mini-chip">${tag}</span>`).join("");
    } else {
      ui.avatar.innerHTML = myFaceImg();
      ui.signInBox.classList.remove("hidden");
      ui.accountBox.classList.add("hidden");
      $("accountActions").classList.add("hidden");
    }

    ui.statPuzzle.textContent = state.puzzles.rating;
    ui.statPlay.textContent = state.play.rating;
    ui.statGames.textContent = state.play.games;
    ui.statLeague.textContent = division;

    renderStreak(state);
    renderChart(state);

    const board = state.profile.board || DEFAULT_BOARD;
    const xp = (state.academy && state.academy.xp) || 0;
    const pickerKey = `${board}:${levelFor(xp).index}`;
    if (pickerKey !== pickerBoard) {
      pickerBoard = pickerKey;
      renderBoardPicker(
        $("boardThemes"),
        board,
        (id, locked) => {
          if (locked) {
            toast(`Reach <b>${locked}</b> in the Academy to unlock the ${boardTheme(id).name} board`);
            return;
          }
          getState().profile.board = id;
          applyBoardTheme(id);
          saveState();
        },
        // A style you already chose stays yours, even if it needs a level you have not reached.
        (id) => (isBoardUnlocked(id, xp) || id === board ? "" : LEVELS[BOARD_LEVEL[id] ?? 0].name),
        (id) => BOARD_LEVEL[id] ?? 0,
      );
    }
    renderLevel(xp);
    $("remindToggle").checked = state.profile.remind !== false;
    $("sfxToggle").checked = state.profile.sfx !== false;
    $("musicToggle").checked = state.profile.music !== false;
    $("hapticsToggle").checked = state.profile.haptics !== false;
    $("coordsToggle").checked = state.profile.coords === true;
    renderColours(state);

    renderGameStats(state);

    ui.historyList.innerHTML = "";
    if (!state.history.length) {
      const empty = document.createElement("li");
      empty.className = "history-empty";
      empty.textContent = "No games yet. Solve a puzzle or play a bot.";
      ui.historyList.appendChild(empty);
      return;
    }

    const kindOk = (item) => historyKind === "all" || (historyKind === "puzzle" ? item.kind === "puzzle" : item.kind !== "puzzle");
    const filtered = state.history.filter(kindOk);
    $("historyFilter").querySelectorAll("[data-k]").forEach((c) => c.classList.toggle("on", c.dataset.k === historyKind));
    if (!filtered.length) {
      const none = document.createElement("li");
      none.className = "history-empty";
      none.textContent = historyKind === "puzzle" ? "No puzzles yet." : "No games yet.";
      ui.historyList.appendChild(none);
    }
    const shown = filtered.slice(0, historyShown);
    for (const item of shown) {
      const row = document.createElement("li");
      row.className = "history-item";
      const delta = (item.ratingAfter ?? 0) - (item.ratingBefore ?? 0);
      // Games played from now on keep their moves and your colour, so they can be reviewed.
      const reviewable = item.kind !== "puzzle" && item.color && item.moves && item.plies >= 4;
      if (reviewable) row.dataset.review = String(state.history.indexOf(item));
      row.innerHTML = `
        <span class="pill ${item.result}">${RESULT_LABEL[item.result] || item.result || "Game"}</span>
        <span class="history-text">
          <b>${KIND_LABEL[item.kind] || "Game"} · ${item.opponent || "bot"}${item.kind !== "puzzle" && item.opponentRating ? ` <i class="opp-elo">${item.level === "adaptive" ? "~" : ""}${item.opponentRating}</i>` : ""}</b>
          <small>${timeAgo(item.at)}${item.reason ? " · " + item.reason : ""}${item.kind !== "puzzle" && item.ratingBefore && !item.imported ? ` · you ${item.ratingBefore}` : ""}</small>
        </span>
        <span class="history-delta ${delta >= 0 ? "up" : "down"}">${delta >= 0 ? "+" : ""}${delta || 0}</span>
      `;
      ui.historyList.appendChild(row);
    }
    const more = document.getElementById("historyMore");
    const left = filtered.length - shown.length;
    more.classList.toggle("hidden", left <= 0);
    more.textContent = `Show ${Math.min(left, 20)} more (${left} older)`;
  }

  return { setUser, render, getUser: () => user };
}

export { setCloudPush };
