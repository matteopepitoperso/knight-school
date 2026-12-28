// Moments: a short full-screen beat for the things worth celebrating (a level up, a streak day, a finished practice
// session). They come with haptics and confetti, dismiss on a tap and on their own, and never block the game.
import { confetti } from "./fx.js";
import { haptic, sound } from "./sound.js";

const REDUCED = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** { art: html, title, text, big?: boolean, beats?: haptic kinds in order } */
export function moment({ art = "", title, text = "", big = false, beats = ["success"] }) {
  const node = document.createElement("div");
  node.className = `moment${big ? " big" : ""}`;
  node.setAttribute("role", "status");
  node.innerHTML = `<div class="moment-card"><div class="moment-art">${art}</div><h2></h2><p></p><small>Tap to continue</small></div>`;
  node.querySelector("h2").textContent = title;
  node.querySelector("p").textContent = text;
  document.body.appendChild(node);
  requestAnimationFrame(() => node.classList.add("show"));
  beats.forEach((kind, i) => setTimeout(() => haptic(kind), i * 140));
  sound.streak?.();
  if (!REDUCED()) confetti({ count: big ? 160 : 90, duration: big ? 2400 : 1800 });
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    node.classList.remove("show");
    setTimeout(() => node.remove(), 250);
  };
  node.addEventListener("click", close);
  setTimeout(close, big ? 5200 : 3800);
  return close;
}
