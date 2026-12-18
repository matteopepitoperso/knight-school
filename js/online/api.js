// Online play (correspondence chess): the HTTP and WebSocket client. Everything here tolerates being offline.

const DEFAULT_URL = "https://knightschool.matteomajnoni.com";
const URL_KEY = "ks-online-url";
const TOKEN_KEY = "ks-online-session";
export const OFFLINE_MESSAGE = "Can't reach the game server right now. Playing against bots still works offline.";

const queryServer = (() => {
  try {
    return new URLSearchParams(location.search).get("server");
  } catch {
    return null;
  }
})();

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* private mode: stay signed in for this visit only */
  }
}

let memoryToken = null;
export const baseUrl = () => (queryServer || read(URL_KEY) || DEFAULT_URL).replace(/\/+$/, "");
export const getToken = () => memoryToken || read(TOKEN_KEY);
export function setToken(token) {
  memoryToken = token || null;
  write(TOKEN_KEY, token || null);
}

let onSignedOut = () => {};
export const whenSignedOut = (fn) => {
  onSignedOut = fn;
};

/** Parsed JSON on success. Throws an Error with the server's `error` text; `offline` is true when nothing answered. */
export async function request(method, path, body) {
  const headers = { "content-type": "application/json" };
  const token = getToken();
  if (token) headers.authorization = `Bearer ${token}`;
  let res;
  try {
    res = await fetch(`${baseUrl()}/v1${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    const error = new Error(OFFLINE_MESSAGE);
    error.offline = true;
    throw error;
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const error = new Error((data && data.error) || "Something went wrong. Try again.");
    error.status = res.status;
    if (res.status === 401 && token && path !== "/auth/login") {
      setToken(null);
      onSignedOut();
    }
    throw error;
  }
  return data;
}

/* ---------- live updates ---------- */

let socket = null;
let wanted = false;
let retry = 0;
let retryTimer = null;
let onGame = () => {};
let onOpen = () => {};

export function connectSocket(handlers) {
  onGame = handlers.onGame || onGame;
  onOpen = handlers.onOpen || onOpen;
  wanted = true;
  if (socket || !getToken()) return;
  let ws;
  try {
    ws = new WebSocket(`${baseUrl().replace(/^http/, "ws")}/v1/ws?token=${encodeURIComponent(getToken())}`);
  } catch {
    return schedule();
  }
  socket = ws;
  ws.onopen = () => {
    retry = 0;
    onOpen();
  };
  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.type === "game" && msg.game) onGame(msg.game);
    } catch {
      /* ignore a damaged message */
    }
  };
  ws.onclose = () => {
    if (socket === ws) socket = null;
    if (wanted) schedule();
  };
  ws.onerror = () => ws.close();
}

function schedule() {
  clearTimeout(retryTimer);
  retry = Math.min(retry + 1, 6);
  retryTimer = setTimeout(() => connectSocket({}), Math.min(30000, 1000 * 2 ** retry));
}

export function disconnectSocket() {
  wanted = false;
  clearTimeout(retryTimer);
  const ws = socket;
  socket = null;
  if (ws) ws.close();
}
