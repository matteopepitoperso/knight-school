// Online play: the full-screen panel (game list, new game sheet, game screen) and the hooks the iOS shell calls.
import { Chess } from "../../vendor/chess.js";
import { askPromotion, bindBoard, drawBoard, findKing, legalTargets } from "../board.js";
import { addHistory, getState, saveState } from "../store.js";
import { awardXp } from "../academy/levels.js";
import { ratingChange } from "../play.js";
import { maybeAskForRating } from "../rate.js";
import { confetti, toast } from "../fx.js";
import { haptic, moveSound, sound } from "../sound.js";
import { connectSocket, disconnectSocket, request, whenSignedOut } from "./api.js";
import { currentUser, deleteOnlineAccount, esc, forget, gameRating, hasSession, loadMe, needsUsername, onSignedIn, renderSignIn, renderUsername } from "./auth.js";

const $ = (id) => document.getElementById(id);
const DAYS = [1, 3, 7];
const MAX_DONE = 300;

let hooks = {};
const games = new Map(); // id -> game DTO from the server
let screen = "list"; // auth | username | list | game
let openId = null;
let viewPly = null; // looking back at an earlier position
let selected = null;
let busy = false;
let live = null; // chess.js position of the open game
let soundPly = 0;
let note = ""; // a calm message when the server cannot be reached
let sheet = { tab: "friend", color: "random", days: 3, results: [], seeks: [], code: null, preview: null };

/* ---------- native shell (all no-ops in a browser) ---------- */

const pushBridge = () => window.webkit?.messageHandlers?.push;
function tell(message) {
  try {
    pushBridge()?.postMessage(message);
  } catch {
    /* no shell */
  }
}
let pushToken = null;
let pushRegistered = false;
let tokenSent = "";

async function sendPushToken() {
  if (!pushToken || !hasSession() || tokenSent === pushToken.hex) return;
  try {
    await request("POST", "/devices", { token: pushToken.hex, env: pushToken.env });
    tokenSent = pushToken.hex;
  } catch {
    /* try again after the next sign-in or launch */
  }
}
// Asked for once a game really starts, never at launch.
function ensurePush() {
  if (pushRegistered || !pushBridge()) return;
  pushRegistered = true;
  tell("register");
}

window.onPushToken = (hex, env) => {
  pushToken = { hex: String(hex), env: env === "sandbox" ? "sandbox" : "production" };
  sendPushToken();
};
window.onOpenGame = (id) => openGameById(String(id));
window.onJoinCode = (code) => openSheet("seek", String(code));

/* ---------- small helpers ---------- */

const gameList = () => [...games.values()];
const waitingCount = () => gameList().filter((g) => g.yourTurn).length;

function leftText(deadline) {
  if (!deadline) return "";
  const ms = deadline - Date.now();
  if (ms <= 0) return "time is up";
  const hours = ms / 3600e3;
  if (hours < 1) return "under 1 h left";
  if (hours < 24) return `${Math.floor(hours)} h left`;
  return `${Math.ceil(hours / 24)} d left`;
}

function lastMoveText(g) {
  const moves = g.moves ? g.moves.split(" ") : [];
  if (!moves.length) return "no moves yet";
  const index = moves.length - 1;
  return `${Math.floor(index / 2) + 1}${index % 2 ? "..." : "."} ${moves[index]}`;
}

const sideText = (g) => (g.mySide === "w" ? "White" : g.mySide === "b" ? "Black" : "");
// The house bot is always labelled, so nobody mistakes it for a person.
const tagged = (u) => `${u.username}${u.bot ? " (bot)" : ""}`;
const nameOf = (g) => (g.opponent ? (g.opponent.username ? tagged(g.opponent) : "Player") : "Waiting");
const ratingOf = (g) => (g.opponent && g.status !== "invited" ? ` (${g.opponent.rating})` : "");

async function guard(fn) {
  try {
    await fn();
    note = "";
  } catch (error) {
    if (error.offline) note = error.message;
    else toast(esc(error.message));
    renderAll();
  }
}

/* ---------- state from the server ---------- */

function upsert(g) {
  const before = games.get(g.id);
  games.set(g.id, g);
  if (g.status === "playing") ensurePush();
  if (g.status === "finished") settle(g);
  if (before && before.status === "invited" && g.status === "playing" && g.createdByMe) {
    toast(`${esc(nameOf(g))} accepted your game`);
  }
  updateBadge();
  renderAll();
}

function updateBadge() {
  const n = waitingCount();
  const badge = $("onlineBadge");
  if (badge) {
    badge.textContent = String(n);
    badge.classList.toggle("hidden", n === 0);
  }
  tell({ badge: n });
}

async function refresh() {
  await guard(async () => {
    const list = await request("GET", "/games");
    games.clear();
    for (const g of list) games.set(g.id, g);
    for (const g of list) if (g.status === "finished") settle(g);
    if (list.some((g) => g.status === "playing")) ensurePush();
    updateBadge();
    renderAll();
  });
}

function startLive() {
  connectSocket({ onGame: upsert, onOpen: refresh });
}

/* ---------- finishing a game: the same rating code as a game against a bot ---------- */

function settle(g) {
  if (!g.mySide) return;
  const state = getState();
  state.onlineDone = state.onlineDone || [];
  if (state.onlineDone.includes(g.id) || state.history.some((h) => h.gameId === g.id)) return;
  const score = g.result === "1/2-1/2" ? 0.5 : (g.result === "1-0") === (g.mySide === "w") ? 1 : 0;
  const result = score === 1 ? "win" : score === 0.5 ? "draw" : "loss";
  const play = state.play;
  const before = play.rating;
  const opponentRating = g.opponent && g.opponent.rating ? g.opponent.rating : 1000;
  const { rating } = ratingChange(before, opponentRating, score, play.games, false);
  play.rating = rating;
  play.games += 1;
  if (result === "win") play.wins += 1;
  else if (result === "draw") play.draws += 1;
  else play.losses += 1;
  awardXp(result === "win" ? 10 : result === "draw" ? 6 : 4);
  const moves = g.moves ? g.moves.split(" ") : [];
  addHistory({
    kind: "online",
    gameId: g.id,
    result,
    opponent: nameOf(g),
    opponentRating,
    reason: reasonText(g, result),
    ratingBefore: before,
    ratingAfter: rating,
    moves: moves.join(" "),
    plies: moves.length,
    color: g.mySide,
  });
  state.onlineDone.push(g.id);
  if (state.onlineDone.length > MAX_DONE) state.onlineDone.splice(0, state.onlineDone.length - MAX_DONE);
  saveState();
  if (openId === g.id && !root().classList.contains("hidden")) {
    setTimeout(() => {
      if (result === "win") {
        maybeAskForRating();
        sound.win();
        confetti();
        haptic("success");
      } else if (result === "loss") {
        sound.loss();
        haptic("error");
      } else sound.draw();
    }, 350);
  } else toast(`${result === "win" ? "You won" : result === "draw" ? "Draw" : "You lost"} against ${esc(nameOf(g))}`);
}

function reasonText(g, result) {
  const r = g.reason || "";
  if (r === "resignation") return result === "win" ? "Opponent resigned" : "You resigned";
  if (r === "timeout") return result === "win" ? "Opponent ran out of time" : "You ran out of time";
  if (r === "agreement") return "Draw agreed";
  return r ? r[0].toUpperCase() + r.slice(1) : "";
}

/* ---------- the overlay ---------- */

const root = () => $("onlineView");

function build() {
  const view = document.createElement("div");
  view.id = "onlineView";
  view.className = "lesson online hidden";
  view.setAttribute("role", "dialog");
  view.setAttribute("aria-label", "Play a friend online");
  view.innerHTML = `
    <header class="lesson-top online-top">
      <button id="olClose" class="round" type="button" aria-label="Close">&times;</button>
      <h2 id="olTitle">Play online</h2>
    </header>
    <div id="olBody" class="lesson-body online-body">
      <p id="olNote" class="ol-note hidden" role="status"></p>
      <div id="olAuth" class="hidden"></div>
      <div id="olList" class="hidden"></div>
      <div id="olGame" class="ol-game hidden">
        <div class="player-strip">
          <span id="ogAvatar" class="avatar small" aria-hidden="true"></span>
          <div class="who"><b id="ogName"></b><small id="ogSub"></small></div>
        </div>
        <div id="ogWrap" class="board-wrap">
          <div class="board-row"><div id="ogBoard" class="board" role="grid" aria-label="Online game"></div></div>
          <div id="ogPromo" class="promo hidden" role="dialog" aria-label="Choose a piece to promote to"></div>
        </div>
        <div class="status-row"><span id="ogTurn" class="turn"></span><span id="ogLeft" class="muted"></span></div>
        <div id="ogResult" class="result hidden"></div>
        <button id="ogReview" class="primary wide hidden" type="button" data-act="review">Review this game</button>
        <div id="ogDraw" class="ol-draw hidden"><b>Your opponent offers a draw.</b><div class="row"><button class="primary" type="button" data-act="draw-accept">Accept</button><button class="ghost" type="button" data-act="draw-decline">Decline</button></div></div>
        <div id="ogActions" class="row ol-actions">
          <button id="ogDrawBtn" class="ghost" type="button" data-act="draw-offer">Offer draw</button>
          <button id="ogResign" class="ghost danger" type="button" data-act="resign">Resign</button>
          <button id="ogAbort" class="ghost" type="button" data-act="abort">Abort</button>
        </div>
        <div class="moves-panel">
          <div class="moves-head">
            <b>Moves</b>
            <div class="moves-nav" role="group" aria-label="Look back at the game">
              <button class="nav-btn" type="button" data-act="nav-first" aria-label="First move"><svg viewBox="0 0 24 24"><path d="M6 5v14"/><path d="m18 6-8 6 8 6Z"/></svg></button>
              <button class="nav-btn" type="button" data-act="nav-prev" aria-label="Previous move"><svg viewBox="0 0 24 24"><path d="m15 6-7 6 7 6Z"/></svg></button>
              <button class="nav-btn" type="button" data-act="nav-next" aria-label="Next move"><svg viewBox="0 0 24 24"><path d="m9 6 7 6-7 6Z"/></svg></button>
              <button class="nav-btn" type="button" data-act="nav-last" aria-label="Latest move"><svg viewBox="0 0 24 24"><path d="M18 5v14"/><path d="m6 6 8 6-8 6Z"/></svg></button>
            </div>
          </div>
          <div id="ogMoves" class="move-strip" aria-label="Moves"></div>
          <button id="ogLive" class="live-pill hidden" type="button" data-act="nav-last">Back to the game</button>
        </div>
      </div>
    </div>
    <div id="olSheet" class="sheet hidden" role="dialog" aria-label="New game">
      <div class="sheet-backdrop" data-act="sheet-close"></div>
      <div id="olSheetPanel" class="sheet-panel"></div>
    </div>`;
  document.body.appendChild(view);
  view.addEventListener("click", onClick);
  view.addEventListener("input", onInput);
  $("olClose").addEventListener("click", () => (screen === "game" ? showList() : closePanel()));
  bindBoard($("ogBoard"), onSquare);
}

function show(next) {
  screen = next;
  $("olAuth").classList.toggle("hidden", next !== "auth" && next !== "username");
  $("olList").classList.toggle("hidden", next !== "list");
  $("olGame").classList.toggle("hidden", next !== "game");
  const closeBtn = $("olClose");
  closeBtn.innerHTML = next === "game" ? "&lsaquo;" : "&times;";
  closeBtn.setAttribute("aria-label", next === "game" ? "Back to your games" : "Close");
  $("olTitle").textContent = next === "game" ? "Game" : "Play online";
  if (next === "auth") renderSignIn($("olAuth"));
  if (next === "username") renderUsername($("olAuth"));
  renderAll();
  if (next === "game") hooks.fitBoards && hooks.fitBoards();
}

export function openPanel() {
  if (!root()) build();
  root().classList.remove("hidden");
  document.body.classList.add("in-lesson");
  startFlow();
}

function closePanel() {
  root().classList.add("hidden");
  document.body.classList.remove("in-lesson");
  openId = null;
  tell({ openGame: null });
}

async function startFlow() {
  if (!hasSession()) return show("auth");
  if (!currentUser()) {
    show("list");
    try {
      await loadMe();
    } catch (error) {
      if (error.status === 401) return show("auth");
      note = error.message;
    }
  }
  if (hasSession() && currentUser() && needsUsername()) return show("username");
  show("list");
  if (hasSession()) {
    startLive();
    sendPushToken();
    refresh();
  }
}

function showList() {
  openId = null;
  tell({ openGame: null });
  show("list");
  refresh();
}

async function openGameById(id) {
  openPanel();
  if (!hasSession()) return;
  await guard(async () => {
    if (!currentUser()) await loadMe();
    const g = await request("GET", `/games/${id}`);
    upsert(g);
    if (g.status !== "invited") openGame(g.id);
  });
}

function openGame(id) {
  openId = id;
  viewPly = null;
  selected = null;
  const g = games.get(id);
  soundPly = g && g.moves ? g.moves.split(" ").length : 0;
  tell({ openGame: id });
  show("game");
}

/* ---------- rendering ---------- */

function renderAll() {
  if (!root()) return;
  const noteBox = $("olNote");
  noteBox.textContent = note;
  noteBox.classList.toggle("hidden", !note);
  if (screen === "list") renderList();
  if (screen === "game") renderGame();
}

function row(g, tag) {
  const turn = g.yourTurn && g.status === "playing";
  return `<button class="ol-row${turn ? " turn" : ""}" type="button" data-act="open" data-id="${esc(g.id)}">
    <span class="avatar small">${esc(nameOf(g)[0].toUpperCase())}</span>
    <span class="ol-text"><b>${esc(nameOf(g))}${esc(ratingOf(g))}</b>
    <small>${g.mySide ? `<i class="side-dot ${g.mySide}"></i> ${sideText(g)} · ` : ""}${esc(lastMoveText(g))}${g.status === "playing" ? ` · ${esc(leftText(g.deadline))}` : ""}</small></span>
    <span class="tag">${esc(tag)}</span>
  </button>`;
}

function invitation(g) {
  if (!g.createdByMe) {
    return `<div class="ol-row invite"><span class="avatar small">${esc(nameOf(g)[0].toUpperCase())}</span>
      <span class="ol-text"><b>${esc(nameOf(g))} challenges you</b><small>${g.days} day${g.days > 1 ? "s" : ""} per move</small></span>
      <span class="ol-btns"><button class="primary" type="button" data-act="accept" data-id="${esc(g.id)}">Accept</button><button class="ghost" type="button" data-act="decline" data-id="${esc(g.id)}">Decline</button></span></div>`;
  }
  const what = g.code ? `Code <b class="ol-code">${esc(g.code)}</b>` : g.open ? "Open game, waiting for a player" : `Waiting for ${esc(nameOf(g))}`;
  return `<div class="ol-row invite"><span class="ol-text"><b>${what}</b><small>${g.days} day${g.days > 1 ? "s" : ""} per move · you play ${g.creatorColor}</small></span>
    <span class="ol-btns">${g.code ? `<button class="ghost" type="button" data-act="share" data-code="${esc(g.code)}">Share</button>` : ""}<button class="ghost" type="button" data-act="abort-invite" data-id="${esc(g.id)}">Cancel</button></span></div>`;
}

function renderList() {
  const list = gameList().sort((a, b) => (a.deadline || a.updatedAt) - (b.deadline || b.updatedAt));
  const mine = list.filter((g) => g.status === "playing" && g.yourTurn);
  const theirs = list.filter((g) => g.status === "playing" && !g.yourTurn);
  const invites = list.filter((g) => g.status === "invited").sort((a, b) => Number(a.createdByMe) - Number(b.createdByMe));
  const done = list.filter((g) => g.status === "finished").sort((a, b) => b.updatedAt - a.updatedAt);
  const section = (title, items) => (items.length ? `<h3 class="label">${title}</h3><div class="ol-rows">${items.join("")}</div>` : "");
  const user = currentUser();
  $("olList").innerHTML = `
    <button class="primary big" type="button" data-act="new">New game</button>
    ${section("Your move", mine.map((g) => row(g, "Your move")))}
    ${section("Their move", theirs.map((g) => row(g, "Waiting")))}
    ${section("Invitations", invites.map(invitation))}
    ${section("Finished", done.map((g) => row(g, g.result === "1/2-1/2" ? "Draw" : (g.result === "1-0") === (g.mySide === "w") ? "Won" : "Lost")))}
    ${list.length ? "" : '<p class="muted center ol-empty">No online games yet. Challenge a friend, share a code or post an open game.</p>'}
    <div class="ol-account">
      <p class="muted center">${user ? `Signed in as <b>${esc(user.username || "(no username)")}</b> · play rating ${gameRating()}` : ""}</p>
      <button class="link center-link" type="button" data-act="signout">Sign out of online play</button>
      <button class="link center-link" type="button" data-act="delete-online">Delete my online account</button>
    </div>`;
}

function gameCtx() {
  const g = games.get(openId);
  if (!g) return null;
  const chess = new Chess();
  for (const san of g.moves ? g.moves.split(" ") : []) {
    try {
      chess.move(san);
    } catch {
      break;
    }
  }
  return { g, chess };
}

function renderGame() {
  const ctx = gameCtx();
  if (!ctx) return show("list");
  const { g, chess } = ctx;
  live = chess;
  const total = chess.history().length;
  const atLive = viewPly == null || viewPly >= total;
  let shown = chess;
  if (!atLive) {
    shown = new Chess();
    for (const move of chess.history({ verbose: true }).slice(0, viewPly)) shown.move(move);
  }
  const verbose = shown.history({ verbose: true });
  const last = verbose[verbose.length - 1];
  const playing = g.status === "playing";
  const myTurn = playing && g.yourTurn && atLive && !busy;
  const target = atLive && selected ? legalTargets(chess, selected) : new Map();
  drawBoard($("ogBoard"), {
    game: shown,
    orientation: g.mySide === "b" ? "b" : "w",
    selected: atLive ? selected : null,
    targets: target,
    lastMove: last ? { from: last.from, to: last.to } : null,
    checkSquare: shown.inCheck() ? findKing(shown, shown.turn()) : null,
    locked: !myTurn,
  });
  if (atLive && total > soundPly && last) moveSound(last, chess.inCheck());
  if (atLive) soundPly = total;

  const name = nameOf(g);
  $("ogAvatar").textContent = name[0].toUpperCase();
  $("ogName").textContent = name;
  $("ogSub").textContent = `${g.opponent ? g.opponent.rating : ""} rating · you play ${sideText(g)} · ${g.days} day${g.days > 1 ? "s" : ""} per move`;
  $("ogTurn").textContent = playing ? (g.yourTurn ? "Your move" : `${name} to move`) : g.status === "finished" ? "Game over" : "Not played";
  $("ogLeft").textContent = playing ? leftText(g.deadline) : "";

  const result = $("ogResult");
  const review = $("ogReview");
  result.classList.add("hidden");
  review.classList.add("hidden");
  if (g.status === "finished") {
    const entry = getState().history.find((h) => h.gameId === g.id);
    const verb = !entry ? "Game over" : entry.result === "win" ? "You won" : entry.result === "draw" ? "Draw" : "You lost";
    const delta = entry ? entry.ratingAfter - entry.ratingBefore : 0;
    result.className = `result ${entry ? entry.result : "draw"}`;
    result.innerHTML = `<b>${verb}</b><span>${esc(entry ? entry.reason : g.reason || "")} · rating ${delta >= 0 ? "+" : ""}${delta}</span>`;
    review.textContent = entry && entry.result === "loss" ? "See where it went wrong" : "Review this game";
    review.classList.toggle("hidden", total < 4);
  } else if (g.status === "cancelled" || g.status === "declined") {
    result.className = "result draw";
    result.innerHTML = `<b>Game ${g.status === "declined" ? "declined" : "cancelled"}</b><span>No rating change</span>`;
  }

  $("ogDraw").classList.toggle("hidden", !(playing && g.drawOffer === "them"));
  $("ogActions").classList.toggle("hidden", !playing);
  $("ogDrawBtn").disabled = g.drawOffer === "me" || g.drawOffer === "them";
  $("ogDrawBtn").textContent = g.drawOffer === "me" ? "Draw offered" : "Offer draw";
  $("ogAbort").classList.toggle("hidden", g.ply >= 2);
  renderMoves(chess, atLive);
}

function renderMoves(chess, atLive) {
  const history = chess.history();
  const strip = $("ogMoves");
  const current = atLive ? history.length : viewPly;
  strip.innerHTML = history.length ? "" : '<span class="move-empty">Moves will show up here. Tap one to look back at it.</span>';
  history.forEach((san, index) => {
    if (index % 2 === 0) strip.insertAdjacentHTML("beforeend", `<span class="mv-no">${index / 2 + 1}.</span>`);
    strip.insertAdjacentHTML("beforeend", `<button type="button" class="mv-chip${index + 1 === current ? " current" : ""}" data-act="ply" data-ply="${index + 1}">${esc(san)}</button>`);
  });
  const active = strip.querySelector(".mv-chip.current");
  if (active) strip.scrollLeft = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
  const buttons = [...$("olGame").querySelectorAll(".nav-btn")];
  buttons[0].disabled = buttons[1].disabled = current === 0;
  buttons[2].disabled = buttons[3].disabled = atLive;
  $("ogLive").classList.toggle("hidden", atLive);
}

/* ---------- moving ---------- */

function onSquare(square) {
  const g = games.get(openId);
  if (!g || !live || g.status !== "playing" || !g.yourTurn || busy || (viewPly != null && viewPly < live.history().length)) return;
  const piece = live.get(square);
  if (selected && legalTargets(live, selected).has(square)) return playMove(selected, square);
  selected = piece && piece.color === g.mySide ? (selected === square ? null : square) : null;
  renderGame();
}

async function playMove(from, to) {
  const g = games.get(openId);
  const piece = live.get(from);
  let promotion;
  if (piece && piece.type === "p" && (to[1] === "8" || to[1] === "1")) {
    promotion = await askPromotion($("ogPromo"), $("ogBoard"), piece.color);
    if (!promotion) return;
  }
  selected = null;
  busy = true;
  renderGame();
  try {
    upsert(await request("POST", `/games/${g.id}/move`, { from, to, promotion, ply: g.ply }));
    note = "";
  } catch (error) {
    if (error.status === 409) {
      toast("The board changed, so it was refreshed");
      await refreshOne(g.id);
    } else if (error.offline) note = error.message;
    else toast(esc(error.message));
  } finally {
    busy = false;
    renderAll();
  }
}

async function refreshOne(id) {
  try {
    upsert(await request("GET", `/games/${id}`));
  } catch {
    /* the live connection will catch up */
  }
}

/* ---------- taps ---------- */

async function act(path, body) {
  await guard(async () => {
    const g = await request("POST", path, body);
    if (g) upsert(g);
  });
}

async function onClick(event) {
  const el = event.target.closest("[data-act]");
  if (!el) return;
  const id = el.dataset.id;
  switch (el.dataset.act) {
    case "new": return openSheet("friend");
    case "open": return openGame(id);
    case "accept": return act(`/games/${id}/accept`, { rating: gameRating() });
    case "decline": return act(`/games/${id}/decline`, {});
    case "abort-invite":
      return act(`/games/${id}/abort`, {});
    case "share": return share(el.dataset.code);
    case "signout": return signOut();
    case "delete-online": return deleteMine();
    case "review": return reviewGame();
    case "resign":
      if (window.confirm("Resign this game? It counts as a loss.")) act(`/games/${openId}/resign`, {});
      return;
    case "abort":
      if (window.confirm("Abort this game? Nobody's rating changes.")) act(`/games/${openId}/abort`, {});
      return;
    case "draw-offer": return act(`/games/${openId}/draw`, { action: "offer" });
    case "draw-accept": return act(`/games/${openId}/draw`, { action: "accept" });
    case "draw-decline": return act(`/games/${openId}/draw`, { action: "decline" });
    case "ply": viewPly = Number(el.dataset.ply); return renderGame();
    case "nav-first": viewPly = 0; return renderGame();
    case "nav-prev": viewPly = Math.max(0, (viewPly == null ? live.history().length : viewPly) - 1); return renderGame();
    case "nav-next": viewPly = (viewPly == null ? live.history().length : viewPly) + 1; return renderGame();
    case "nav-last": viewPly = null; return renderGame();
    default: return sheetClick(el);
  }
}

function reviewGame() {
  const ctx = gameCtx();
  if (!ctx || !hooks.onReview) return;
  const { g, chess } = ctx;
  closePanel();
  hooks.onReview({ moves: chess.history(), color: g.mySide, opponent: nameOf(g), result: g.result });
}

async function signOut() {
  forget();
  disconnectSocket();
  games.clear();
  note = "";
  updateBadge();
  show("auth");
}

async function deleteMine() {
  if (!window.confirm("Delete your online account? Your online games end (you resign the ones in progress) and your username is released. Your progress in the app stays.")) return;
  await guard(async () => {
    await deleteOnlineAccount();
    disconnectSocket();
    games.clear();
    updateBadge();
    toast("Online account deleted");
    show("auth");
  });
}

/** For the in-app "Delete account and data": remove the server account too. False means it could not be reached. */
export async function deleteOnlineIfAny() {
  if (!hasSession()) return true;
  try {
    await deleteOnlineAccount();
    disconnectSocket();
    games.clear();
    updateBadge();
    return true;
  } catch (error) {
    if (error.status === 401) {
      forget();
      return true;
    }
    return false;
  }
}

async function share(code) {
  const text = `Play me at chess in Knight School. Code: ${code}`;
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied. Paste it in a message");
  } catch {
    toast(esc(text));
  }
}

/* ---------- new game sheet ---------- */

const segs = (kind, values, current, label) =>
  `<div class="seg" role="radiogroup" aria-label="${label}">${values
    .map(([v, text]) => `<button type="button" role="radio" data-act="${kind}" data-value="${v}" aria-checked="${String(v) === String(current)}">${text}</button>`)
    .join("")}</div>`;

export function openSheet(tab = "friend", code = null) {
  if (!root()) build();
  if (root().classList.contains("hidden")) openPanel();
  if (!hasSession()) return;
  sheet = { ...sheet, tab, results: [], code: null, preview: null };
  $("olSheet").classList.remove("hidden");
  renderSheet();
  if (tab === "seek") {
    loadSeeks();
    if (code) {
      $("olJoin").value = code.toUpperCase();
      previewCode();
    }
  }
}

function renderSheet() {
  const tabs = [["friend", "Friend"], ["code", "Share a code"], ["seek", "Open seek"]];
  $("olSheetPanel").innerHTML = `
    <div class="sheet-grab" aria-hidden="true"></div>
    <div class="sheet-head"><div class="who"><b>New online game</b><small>Correspondence: a few days per move</small></div>
      <button class="round" type="button" data-act="sheet-close" aria-label="Close">&times;</button></div>
    ${segs("tab", tabs, sheet.tab, "How to find an opponent")}
    <h3 class="label">You play</h3>
    ${segs("color", [["white", "White"], ["random", "Random"], ["black", "Black"]], sheet.color, "Your colour")}
    <h3 class="label">Time per move</h3>
    ${segs("days", DAYS.map((d) => [d, `${d} day${d > 1 ? "s" : ""}`]), sheet.days, "Days per move")}
    <div id="olTab">${tabBody()}</div>`;
}

function tabBody() {
  if (sheet.tab === "friend") {
    return `<h3 class="label">Find a friend</h3>
      <input id="olSearch" class="ol-input" type="search" placeholder="Username" autocapitalize="none" autocomplete="off" maxlength="16" aria-label="Search usernames">
      <div id="olResults" class="ol-rows"></div>`;
  }
  if (sheet.tab === "code") {
    return `<p class="muted pad">Get a code, send it to a friend, and the first game starts when they enter it.</p>
      <button class="primary big" type="button" data-act="mkcode">Create a code</button><div id="olCodeOut"></div>`;
  }
  return `<button class="primary big" type="button" data-act="mkseek">Post an open game</button>
    <h3 class="label">Join with a code</h3>
    <div class="ol-join"><input id="olJoin" class="ol-input" type="text" placeholder="ABCD2345" autocapitalize="characters" autocomplete="off" maxlength="8" aria-label="Invitation code"><button class="ghost" type="button" data-act="preview">Find</button></div>
    <div id="olPreview"></div>
    <h3 class="label">Open games from other players</h3>
    <div id="olSeeks" class="ol-rows"><p class="muted">Looking...</p></div>`;
}

async function sheetClick(el) {
  const v = el.dataset.value;
  switch (el.dataset.act) {
    case "sheet-close": $("olSheet").classList.add("hidden"); return;
    case "tab": sheet = { ...sheet, tab: v, results: [], code: null, preview: null }; renderSheet(); if (v === "seek") loadSeeks(); return;
    case "color": sheet.color = v; return renderSheet();
    case "days": sheet.days = Number(v); return renderSheet();
    case "challenge": return create({ opponent: el.dataset.name }, `Challenge sent to ${el.dataset.name}`);
    case "mkcode": return create({}, null, true);
    case "mkseek": return create({ open: true }, "Your open game is listed");
    case "preview": return previewCode();
    case "joinaccept": return guard(async () => { const g = await request("POST", `/invites/${el.dataset.code}/accept`, { rating: gameRating() }); upsert(g); $("olSheet").classList.add("hidden"); openGame(g.id); });
    case "seekaccept": return guard(async () => { const g = await request("POST", `/games/${el.dataset.id}/accept`, { rating: gameRating() }); upsert(g); $("olSheet").classList.add("hidden"); openGame(g.id); });
    default:
  }
}

async function create(extra, message, showCode = false) {
  await guard(async () => {
    const g = await request("POST", "/games", { color: sheet.color, days: sheet.days, rating: gameRating(), ...extra });
    upsert(g);
    ensurePush();
    if (showCode) {
      $("olCodeOut").innerHTML = `<div class="ol-codebox"><b class="ol-code big">${esc(g.code)}</b><button class="primary" type="button" data-act="share" data-code="${esc(g.code)}">Share</button></div>
        <p class="muted center">Text: "Play me at chess in Knight School. Code: ${esc(g.code)}"</p>`;
      $("olCodeOut").scrollIntoView({ block: "nearest" });
    } else {
      $("olSheet").classList.add("hidden");
      if (message) toast(esc(message));
    }
  });
}

let searchTimer = null;
function onInput(event) {
  if (event.target.id === "olSearch") {
    clearTimeout(searchTimer);
    const q = event.target.value.trim();
    searchTimer = setTimeout(() => search(q), 250);
  }
  if (event.target.id === "olJoin") event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

async function search(q) {
  const box = $("olResults");
  if (!box) return;
  if (q.length < 2) {
    box.innerHTML = "";
    return;
  }
  await guard(async () => {
    const found = await request("GET", `/users/search?q=${encodeURIComponent(q)}`);
    const me = currentUser();
    const list = found.filter((u) => !me || u.id !== me.id);
    box.innerHTML = list.length
      ? list.map((u) => `<button class="ol-row" type="button" data-act="challenge" data-name="${esc(u.username)}"><span class="avatar small">${esc(u.username[0].toUpperCase())}</span><span class="ol-text"><b>${esc(tagged(u))}</b><small>rating ${u.rating} · ${u.wins}W ${u.draws}D ${u.losses}L</small></span><span class="tag">Challenge</span></button>`).join("")
      : '<p class="muted">Nobody found with that name.</p>';
  });
}

async function loadSeeks() {
  await guard(async () => {
    const seeks = await request("GET", "/seeks");
    const box = $("olSeeks");
    if (!box) return;
    box.innerHTML = seeks.length
      ? seeks.map((s) => `<button class="ol-row" type="button" data-act="seekaccept" data-id="${esc(s.id)}"><span class="avatar small">${esc(s.creator.username[0].toUpperCase())}</span><span class="ol-text"><b>${esc(tagged(s.creator))} (${s.creator.rating})</b><small>plays ${s.color} · ${s.days} day${s.days > 1 ? "s" : ""} per move</small></span><span class="tag">Accept</span></button>`).join("")
      : '<p class="muted">No open games right now. Post one above.</p>';
  });
}

async function previewCode() {
  const code = ($("olJoin").value || "").trim().toUpperCase();
  if (code.length < 4) return;
  await guard(async () => {
    const p = await request("GET", `/invites/${encodeURIComponent(code)}`);
    $("olPreview").innerHTML = p.mine
      ? '<p class="muted">This is your own code. Send it to a friend.</p>'
      : `<div class="ol-row invite"><span class="ol-text"><b>${esc(tagged(p.creator))} (${p.creator.rating})</b><small>plays ${esc(p.color)} · ${p.days} day${p.days > 1 ? "s" : ""} per move</small></span><span class="ol-btns"><button class="primary" type="button" data-act="joinaccept" data-code="${esc(code)}">Accept</button></span></div>`;
  });
}

/* ---------- boot ---------- */

export function initOnline(options = {}) {
  hooks = options;
  build();
  const card = $("onlineCard");
  if (card) card.addEventListener("click", openPanel);
  whenSignedOut(() => {
    games.clear();
    disconnectSocket();
    updateBadge();
    if (!root().classList.contains("hidden")) show("auth");
  });
  onSignedIn(() => {
    note = "";
    startFlow();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && hasSession() && currentUser()) refresh();
  });
  setInterval(() => {
    if (screen === "list" || screen === "game") renderAll();
  }, 60000);

  if (window.__pushToken && !pushToken) window.onPushToken(window.__pushToken, "production");
  if (hasSession()) {
    loadMe()
      .then(() => {
        startLive();
        sendPushToken();
        return refresh();
      })
      .catch(() => {});
  }
  if (window.__pendingGame) {
    const id = window.__pendingGame;
    window.__pendingGame = null;
    openGameById(id);
  }
  if (window.__pendingJoinCode) {
    const code = window.__pendingJoinCode;
    window.__pendingJoinCode = null;
    openSheet("seek", code);
  }
}
