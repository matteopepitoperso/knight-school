// Board styles. Each one sets the CSS variables the board reads, plus an optional texture.

export const BOARD_THEMES = [
  { id: "classic", name: "Classic", light: "#f0d9b5", dark: "#b58863", frame: "#8f6a47", texture: "none" },
  {
    id: "medieval", name: "Medieval", light: "#e6d3a3", dark: "#7b5a3a", frame: "#4a3220", texture: "parchment",
    hlLast: "rgba(214, 160, 40, 0.6)", shadow: "0 2px 1px rgba(40, 20, 5, 0.55)",
  },
  {
    id: "fantasy", name: "Fantasy", light: "#e8defa", dark: "#8a63d2", frame: "#5b3ea8", texture: "glow",
    hlLast: "rgba(110, 255, 220, 0.55)", hlSel: "rgba(255, 120, 220, 0.55)", shadow: "0 2px 2px rgba(60, 20, 120, 0.5)",
    coordLight: "rgba(90, 60, 170, 0.7)", coordDark: "rgba(255, 255, 255, 0.8)",
  },
  { id: "forest", name: "Forest", light: "#ebecd0", dark: "#739552", frame: "#4f6b38", texture: "none" },
  { id: "ocean", name: "Ocean", light: "#dceaf7", dark: "#4a86c5", frame: "#2f5f95", texture: "none" },
  {
    id: "midnight", name: "Midnight", light: "#6f819b", dark: "#2e3b52", frame: "#1d2638", texture: "none",
    hlLast: "rgba(255, 214, 102, 0.5)", shadow: "0 2px 2px rgba(0, 0, 0, 0.6)",
    coordLight: "rgba(30, 40, 60, 0.7)", coordDark: "rgba(255, 255, 255, 0.55)",
  },
  { id: "candy", name: "Candy", light: "#fff0f6", dark: "#f29ec0", frame: "#d76f9a", texture: "none", coordLight: "rgba(190, 80, 120, 0.65)" },
  {
    id: "castle", name: "Castle", light: "#cfcfd2", dark: "#6e7078", frame: "#45464c", texture: "stone",
    coordLight: "rgba(60, 60, 70, 0.65)",
  },
];

// Unlocked by reaching the King and Grandmaster levels in the Academy.
BOARD_THEMES.push(
  {
    id: "royal", name: "Royal", light: "#ecdcaa", dark: "#2b4a86", frame: "#16284f", texture: "glow",
    hlLast: "rgba(255, 205, 90, 0.6)", hlSel: "rgba(255, 205, 90, 0.5)", shadow: "0 2px 2px rgba(8, 16, 40, 0.6)",
    coordLight: "rgba(43, 74, 134, 0.8)", coordDark: "rgba(255, 236, 180, 0.85)",
  },
  {
    id: "obsidian", name: "Obsidian", light: "#5c5f66", dark: "#16171b", frame: "#050506", texture: "stone",
    hlLast: "rgba(242, 180, 65, 0.6)", hlSel: "rgba(242, 180, 65, 0.5)", shadow: "0 2px 3px rgba(0, 0, 0, 0.7)",
    coordLight: "rgba(22, 23, 27, 0.8)", coordDark: "rgba(255, 255, 255, 0.6)",
  },
);

export const DEFAULT_BOARD = "classic";

export function boardTheme(id) {
  return BOARD_THEMES.find((theme) => theme.id === id) || BOARD_THEMES[0];
}

export function applyBoardTheme(id) {
  const theme = boardTheme(id);
  const root = document.documentElement.style;
  const defaults = {
    hlLast: "rgba(255, 214, 102, 0.55)",
    hlSel: "rgba(88, 204, 2, 0.55)",
    shadow: "0 2px 1px rgba(30, 20, 10, 0.35)",
    coordDark: "rgba(255, 240, 220, 0.7)",
  };
  root.setProperty("--light", theme.light);
  root.setProperty("--dark", theme.dark);
  root.setProperty("--frame", theme.frame);
  root.setProperty("--hl-last", theme.hlLast || defaults.hlLast);
  root.setProperty("--hl-sel", theme.hlSel || defaults.hlSel);
  root.setProperty("--piece-shadow", theme.shadow || defaults.shadow);
  // Coordinate letters on light squares default to the dark square colour, so they stay readable.
  root.setProperty("--coord-light", theme.coordLight || theme.dark);
  root.setProperty("--coord-dark", theme.coordDark || defaults.coordDark);
  for (const board of document.querySelectorAll(".board")) board.dataset.texture = theme.texture;
}

/** The picker: one button per style, with a 4 x 4 preview of the squares. `lock(id)` returns a label such as
 *  "Bishop" for a style that is not unlocked yet, or "" when it is free to use. */
export function renderBoardPicker(container, selected, onPick, lock = () => "", rank = () => 0) {
  container.innerHTML = "";
  for (const theme of [...BOARD_THEMES].sort((a, b) => rank(a.id) - rank(b.id))) {
    const button = document.createElement("button");
    button.type = "button";
    const locked = lock(theme.id);
    button.className = "theme-btn" + (locked ? " locked" : "");
    button.setAttribute("aria-pressed", String(theme.id === selected));
    let squares = "";
    for (let i = 0; i < 16; i += 1) {
      const lightSquare = (Math.floor(i / 4) + (i % 4)) % 2 === 0;
      squares += `<i style="background:${lightSquare ? theme.light : theme.dark}"></i>`;
    }
    const badge = locked ? `<span class="lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>` : "";
    button.innerHTML = `<span class="swatch" style="--sw-frame:${theme.frame}">${squares}${badge}</span><span>${theme.name}${locked ? `<small>${locked}</small>` : ""}</span>`;
    button.addEventListener("click", () => onPick(theme.id, locked));
    container.appendChild(button);
  }
}
