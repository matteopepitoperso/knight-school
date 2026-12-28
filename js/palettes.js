// Colour palettes. Everything in the app takes its colours from CSS variables, so a palette is a set of values
// written onto the root element. The choice (and an optional action colour) lives in the profile.

export const PALETTES = [
  { id: "sober", name: "Sober", note: "Ink on parchment, slate and one quiet accent", bg: "#f4f1ea", surface: "#fbf9f3", text: "#1c1a17", muted: "#615c53", glow: "#e8e2d3", primary: "#1c1a17", ink: "#f6f3ec", pos: "#3c5a46", info: "#4a4a48", warn: "#8a6a1a", neg: "#8a2a2a", ch: ["#2b2a26", "#4a4640", "#3a3a3a", "#55504a", "#6a645b", "#2b2a26", "#4a4640"] },
  { id: "rust", name: "Rust", note: "Warm parchment, forest green, rust red", bg: "#f3ecdd", surface: "#faf5e9", text: "#2a2118", muted: "#6f604c", glow: "#eadcbc", primary: "#7a3416", ink: "#faf3e6", pos: "#2e6b4f", info: "#2b4a6f", warn: "#9a5a14", neg: "#8f1f1f", ch: ["#2f6b57", "#9a4a1d", "#345b86", "#5d3a63", "#8a6414", "#7a2a33", "#2d5d66"] },
  { id: "night", name: "Night", note: "Dark, the original navy with a gold action", dark: true, bg: "#0e1522", surface: "#172033", text: "#eef2f9", muted: "#97a3bb", glow: "#1d2e52", primary: "#f2b441", ink: "#2a1c00", pos: "#35d3b0", info: "#5b8cff", warn: "#ff9d1c", neg: "#ff5d6c", ch: ["#35d3b0", "#ff8a4c", "#5b8cff", "#b07cff", "#f2b441", "#ff5d6c", "#9d7bff"] },
];

/** Write a theme onto the page and tell the iOS shell (status bar and the colour behind the web view). */
export function applyPalette(id) {
  const p = PALETTES.find((x) => x.id === String(id)) || PALETTES[0];
  const root = document.documentElement.style;
  const set = (name, value) => root.setProperty(name, value);
  set("--bg", p.bg);
  set("--surface", p.surface);
  set("--text", p.text);
  set("--muted", p.muted);
  set("--faint", p.muted);
  set("--glow", p.glow);
  set("--gold", p.primary);
  set("--gold-ink", p.ink);
  set("--teal", p.pos);
  set("--blue", p.info);
  set("--orange", p.warn);
  set("--red", p.neg);
  p.ch.forEach((color, i) => set(`--ch${i + 1}`, color));
  set("--tile-a", p.warn);
  set("--tile-b", p.neg);
  set("--tile-c", p.ch[3]);
  set("--shadow", p.dark ? "0 10px 30px rgba(0, 0, 0, 0.35)" : "0 10px 30px rgba(60, 40, 10, 0.16)");
  root.colorScheme = p.dark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", p.bg);
  try {
    window.webkit?.messageHandlers?.theme?.postMessage({ dark: !!p.dark, bg: p.bg });
  } catch {
    /* not in the app */
  }
}
