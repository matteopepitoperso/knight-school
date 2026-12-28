// Colour palettes. Everything in the app takes its colours from CSS variables, so a palette is a set of values
// written onto the root element. The choice (and an optional action colour) lives in the profile.

export const PALETTES = [
  { id: "1", name: "Oxblood and Forest", bg: "#f3ecdd", surface: "#faf5e9", text: "#2a2118", muted: "#6f604c", primary: "#5a1a22", ink: "#faf3e6", pos: "#2e6b4f", info: "#2b4a6f", warn: "#9a5a14", neg: "#8f1f1f", ch: ["#2f6b57", "#9a4a1d", "#345b86", "#5d3a63", "#8a6414", "#7a2a33", "#2d5d66"] },
  { id: "2", name: "Ink and Brass", bg: "#f4eee1", surface: "#fbf7ec", text: "#241f17", muted: "#6d604b", primary: "#1f2a44", ink: "#f7f1e3", pos: "#3b6b46", info: "#3d5a80", warn: "#a8741a", neg: "#8a2b2b", ch: ["#3b6b46", "#a8741a", "#3d5a80", "#5a4a78", "#7a6a2a", "#7a3b3b", "#2f6a6a"] },
  { id: "3", name: "Forest and Cream", bg: "#f2eedf", surface: "#faf7ec", text: "#22261d", muted: "#62664f", primary: "#234b3a", ink: "#f5f2e4", pos: "#2f6b4a", info: "#35607a", warn: "#8a5a2b", neg: "#8a2f2a", ch: ["#2f6b4a", "#8a5a2b", "#35607a", "#6a4a6a", "#7b6a2a", "#8a3a2a", "#2b6670"] },
  { id: "4", name: "Burgundy and Sage", bg: "#f5eee2", surface: "#fbf6ea", text: "#2b1f1f", muted: "#6f5b57", primary: "#4a1228", ink: "#faf2e6", pos: "#4f6f4a", info: "#3f5568", warn: "#a06a1f", neg: "#7f1d2b", ch: ["#4f6f4a", "#a06a1f", "#3f5568", "#5b3a5f", "#9a7a2a", "#6a2438", "#35656a"] },
  { id: "5", name: "Slate and Terracotta", bg: "#f3efe6", surface: "#faf7ef", text: "#232a30", muted: "#5c6670", primary: "#2f4254", ink: "#f6f3ea", pos: "#4a7060", info: "#3a5f7d", warn: "#b5532f", neg: "#9c2f2f", ch: ["#4a7060", "#b5532f", "#3a5f7d", "#6a5280", "#a07a28", "#8c3a3a", "#3b6a72"] },
  { id: "6", name: "Mono Ink", bg: "#f4f1ea", surface: "#fbf9f3", text: "#1c1a17", muted: "#615c53", primary: "#2f4254", ink: "#f6f3ec", pos: "#3c5a46", info: "#4a4a48", warn: "#8a6a1a", neg: "#8a2a2a", ch: ["#2b2a26", "#4a4640", "#3a3a3a", "#55504a", "#6a645b", "#2b2a26", "#4a4640"] },
];

/** Action colours to try on top of any palette. */
export const ACTIONS = [
  { id: "oxblood", name: "Oxblood", color: "#5a1a22" },
  { id: "burgundy", name: "Burgundy", color: "#4a1228" },
  { id: "ink", name: "Ink navy (from palette 2)", color: "#1f2a44" },
  { id: "forest", name: "Forest", color: "#234b3a" },
  { id: "slate", name: "Slate (from palette 5)", color: "#2f4254" },
  { id: "plum", name: "Plum", color: "#4b2a55" },
  { id: "rust", name: "Rust", color: "#7a3416" },
  { id: "charcoal", name: "Charcoal", color: "#1c1a17" },
];

/** Write a palette (and an optional action colour, a hex string) onto the page. */
export function applyPalette(id, action = "") {
  const p = PALETTES.find((x) => x.id === String(id)) || PALETTES[0];
  const root = document.documentElement.style;
  const set = (name, value) => root.setProperty(name, value);
  set("--bg", p.bg);
  set("--surface", p.surface);
  set("--text", p.text);
  set("--muted", p.muted);
  set("--faint", p.muted);
  set("--gold", action || p.primary);
  set("--gold-ink", p.ink);
  set("--teal", p.pos);
  set("--blue", p.info);
  set("--orange", p.warn);
  set("--red", p.neg);
  p.ch.forEach((color, i) => set(`--ch${i + 1}`, color));
  set("--tile-a", p.warn);
  set("--tile-b", p.neg);
  set("--tile-c", p.ch[3]);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", p.bg);
}
