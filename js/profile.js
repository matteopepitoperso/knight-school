// Profile, sign-in state and history. Works offline; syncs when signed in.

import { getState, saveState, setCloudPush } from "./store.js";
import { DIVISIONS } from "./league.js";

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

export async function pushCloud(state) {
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
};

const RESULT_LABEL = {
  win: "Won",
  loss: "Lost",
  draw: "Draw",
  solved: "Solved",
  missed: "Missed",
};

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

export function createProfileView(ui) {
  let user = null;

  ui.clearHistory.addEventListener("click", () => {
    if (!window.confirm("Clear your game history? Your ratings stay.")) return;
    getState().history = [];
    saveState();
    render();
  });

  function setUser(next) {
    user = next;
    render();
  }

  function render() {
    const state = getState();
    const displayName = user?.name || user?.email || state.profile.name || "Guest";

    ui.name.textContent = displayName;
    ui.email.textContent = user
      ? user.email || (user.apple ? "Signed in with Apple" : "Signed in with Freebuff")
      : "Your progress is saved in this browser only.";

    if (user) {
      ui.avatar.innerHTML = "";
      if (user.picture) {
        const img = document.createElement("img");
        img.src = user.picture;
        img.alt = "";
        ui.avatar.appendChild(img);
      } else {
        ui.avatar.textContent = "🧑";
      }
      ui.signInBox.classList.add("hidden");
      ui.accountBox.classList.remove("hidden");
      ui.syncNote.textContent = user.apple
        ? `Signed in with Apple · progress syncs through iCloud · league ${DIVISIONS[Math.min(DIVISIONS.length - 1, state.league.division || 0)].name}`
        : `Signed in · profile and history saved to your account · league ${DIVISIONS[Math.min(DIVISIONS.length - 1, state.league.division || 0)].name}`;
    } else {
      ui.avatar.textContent = "🧑";
      ui.signInBox.classList.remove("hidden");
      ui.accountBox.classList.add("hidden");
    }

    ui.statPuzzle.textContent = state.puzzles.rating;
    ui.statPlay.textContent = state.play.rating;
    ui.statGames.textContent = state.play.games;
    ui.statLeague.textContent = DIVISIONS[Math.min(DIVISIONS.length - 1, state.league.division || 0)].name;

    ui.historyList.innerHTML = "";
    if (!state.history.length) {
      const empty = document.createElement("li");
      empty.className = "history-empty";
      empty.textContent = "No games yet. Solve a puzzle or play a bot.";
      ui.historyList.appendChild(empty);
      return;
    }

    for (const item of state.history.slice(0, 20)) {
      const row = document.createElement("li");
      row.className = "history-item";
      const delta = (item.ratingAfter ?? 0) - (item.ratingBefore ?? 0);
      row.innerHTML = `
        <span class="pill ${item.result}">${RESULT_LABEL[item.result] || item.result}</span>
        <span class="history-text">
          <b>${KIND_LABEL[item.kind] || "Game"} · ${item.opponent || "bot"}</b>
          <small>${timeAgo(item.at)}${item.reason ? " · " + item.reason : ""}</small>
        </span>
        <span class="history-delta ${delta >= 0 ? "up" : "down"}">${delta >= 0 ? "+" : ""}${delta || 0}</span>
      `;
      ui.historyList.appendChild(row);
    }
  }

  return { setUser, render, getUser: () => user };
}

export { setCloudPush };
