// Online play account: sign-in screen (Apple, email and password), username step, sign out, delete.
import { getState, subscribe } from "../store.js";
import { getToken, request, setToken } from "./api.js";

let user = null; // { id, username, rating, ... } once /me has answered
let appleWanted = false; // the person tapped "Sign in with Apple" on the online sheet
let afterSignIn = () => {};
let lastRating = null;

export const currentUser = () => user;
export const hasSession = () => !!getToken();
export const needsUsername = () => !!user && !user.username;
export const onSignedIn = (fn) => {
  afterSignIn = fn;
};
export const gameRating = () => getState().play.rating;
const appleBridge = () => window.webkit?.messageHandlers?.apple;

export async function loadMe() {
  if (!getToken()) return null;
  user = await request("GET", "/me");
  lastRating = user.rating;
  return user;
}

function accept(session) {
  setToken(session.token);
  user = session.user;
  lastRating = gameRating();
  afterSignIn();
}

export function forget() {
  setToken(null);
  user = null;
  lastRating = null;
}

export async function deleteOnlineAccount() {
  if (!getToken()) return;
  await request("DELETE", "/me");
  forget();
}

/** The game rating changes in the app; the server only shows it to opponents. Keep it fresh. */
subscribe(() => {
  if (!user || lastRating === null || gameRating() === lastRating) return;
  const rating = gameRating();
  lastRating = rating;
  request("PUT", "/me/rating", { rating }).catch(() => {
    lastRating = null;
  });
});

// Called by the iOS shell with Apple's identity token. Only used when the person asked for online sign-in.
window.onAppleToken = async (identityToken) => {
  if (!appleWanted || !identityToken) return;
  appleWanted = false;
  try {
    accept(await request("POST", "/auth/apple", { identityToken, rating: gameRating() }));
  } catch (error) {
    showError(error.message);
  }
};

let errorBox = null;
function showError(text) {
  if (errorBox) {
    errorBox.textContent = text;
    errorBox.classList.toggle("hidden", !text);
    if (text) errorBox.scrollIntoView({ block: "nearest" });
  }
}

const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** Fills `box` with the sign-in form. Calls the afterSignIn hook on success. */
export function renderSignIn(box) {
  let mode = "register";
  box.innerHTML = `
    <div class="ol-card">
      <h2>Play friends online</h2>
      <p class="muted">Online play needs a free account. Playing against bots, puzzles and lessons never does.</p>
      <button class="apple-btn ${appleBridge() ? "" : "hidden"}" type="button" data-act="apple"> Sign in with Apple</button>
      <div class="seg two" role="radiogroup" aria-label="Account">
        <button type="button" role="radio" data-act="mode" data-mode="register" aria-checked="true">Create account</button>
        <button type="button" role="radio" data-act="mode" data-mode="login" aria-checked="false">Log in</button>
      </div>
      <form id="olAuthForm" class="ol-form" autocomplete="on">
        <label>Email<input id="olEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" required></label>
        <label>Password<input id="olPassword" type="password" autocomplete="new-password" minlength="8" required><small class="muted">At least 8 characters.</small></label>
        <label id="olNameRow">Username<input id="olName" type="text" autocomplete="username" autocapitalize="none" maxlength="16" pattern="[A-Za-z0-9_]{3,16}"><small class="muted">3 to 16 letters, numbers or _. Friends find you by it.</small></label>
        <button id="olAuthGo" class="primary big" type="submit">Create account</button>
      </form>
      <p id="olAuthError" class="ol-error hidden" role="alert"></p>
      <p class="ol-privacy"><b>What we store.</b> Your email (or the private relay address Apple gives us), your username, your game rating and the moves of your online games, on our game server. Nothing else leaves your device, and you can delete it all from this screen. Playing offline needs no account.</p>
    </div>`;
  errorBox = box.querySelector("#olAuthError");
  const form = box.querySelector("#olAuthForm");
  const setMode = (next) => {
    mode = next;
    for (const b of box.querySelectorAll('[data-act="mode"]')) b.setAttribute("aria-checked", String(b.dataset.mode === mode));
    box.querySelector("#olNameRow").classList.toggle("hidden", mode === "login");
    box.querySelector("#olPassword").autocomplete = mode === "login" ? "current-password" : "new-password";
    box.querySelector("#olAuthGo").textContent = mode === "login" ? "Log in" : "Create account";
    showError("");
  };
  box.firstElementChild.addEventListener("click", (event) => {
    const el = event.target.closest("[data-act]");
    if (!el) return;
    if (el.dataset.act === "mode") setMode(el.dataset.mode);
    if (el.dataset.act === "apple" && appleBridge()) {
      appleWanted = true;
      showError("");
      appleBridge().postMessage("signIn");
    }
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = box.querySelector("#olEmail").value.trim();
    const password = box.querySelector("#olPassword").value;
    const username = box.querySelector("#olName").value.trim();
    if (password.length < 8) return showError("Use a password of at least 8 characters.");
    if (mode === "register" && username && !/^[A-Za-z0-9_]{3,16}$/.test(username)) return showError("Usernames are 3 to 16 letters, numbers or _.");
    const button = box.querySelector("#olAuthGo");
    button.disabled = true;
    showError("");
    try {
      const body = mode === "login" ? { email, password } : { email, password, username: username || undefined, rating: gameRating() };
      accept(await request("POST", mode === "login" ? "/auth/login" : "/auth/register", body));
    } catch (error) {
      showError(error.message);
    } finally {
      button.disabled = false;
    }
  });
}

/** Fills `box` with the pick-a-username step. */
export function renderUsername(box) {
  box.innerHTML = `
    <div class="ol-card">
      <h2>Pick a username</h2>
      <p class="muted">Playing online needs a public name: it is how friends find you and how opponents see you, and it is separate from the name on your profile. 3 to 16 letters, numbers or _.</p>
      <form id="olNameForm" class="ol-form">
        <label>Username<input id="olPick" type="text" autocapitalize="none" autocomplete="username" maxlength="16" pattern="[A-Za-z0-9_]{3,16}" required></label>
        <button class="primary big" type="submit">Save username</button>
      </form>
      <p id="olNameError" class="ol-error hidden" role="alert"></p>
    </div>`;
  errorBox = box.querySelector("#olNameError");
  // Suggest the profile name, cleaned to the allowed characters, when it is usable.
  let suggestion = "";
  try {
    suggestion = String(getState().profile.name || "").replace(/[^A-Za-z0-9_]/g, "").slice(0, 16);
  } catch { /* no state yet */ }
  if (suggestion.length >= 3 && suggestion.toLowerCase() !== "guest") box.querySelector("#olPick").value = suggestion;
  box.querySelector("#olNameForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = box.querySelector("#olPick").value.trim();
    if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) return showError("Usernames are 3 to 16 letters, numbers or _.");
    try {
      user = await request("PUT", "/me/username", { username: name });
      afterSignIn();
    } catch (error) {
      showError(error.message);
    }
  });
}

export { esc };
