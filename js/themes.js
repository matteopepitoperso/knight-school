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

/** The picker: one button per style, with a 4 x 4 preview of the squares. */
export function renderBoardPicker(container, selected, onPick) {
  container.innerHTML = "";
  for (const theme of BOARD_THEMES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-btn";
    button.setAttribute("aria-pressed", String(theme.id === selected));
    let squares = "";
    for (let i = 0; i < 16; i += 1) {
      const lightSquare = (Math.floor(i / 4) + (i % 4)) % 2 === 0;
      squares += `<i style="background:${lightSquare ? theme.light : theme.dark}"></i>`;
    }
    button.innerHTML = `<span class="swatch" style="--sw-frame:${theme.frame}">${squares}</span><span>${theme.name}</span>`;
    button.addEventListener("click", () => onPick(theme.id));
    container.appendChild(button);
  }
}
