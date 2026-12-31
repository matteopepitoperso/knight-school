// Shared board drawing and the promotion dialog. Every mode uses this.

import { haptic } from "./sound.js";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const PIECE_NAMES = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

export const colorName = (color) => (color === "w" ? "White" : "Black");

export function isLightSquare(square) {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]);
  return (file + rank) % 2 === 0;
}

export function squareList(orientation = "w") {
  const ranks = orientation === "w" ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const files = orientation === "w" ? FILES : [...FILES].reverse();
  const out = [];
  for (const rank of ranks) for (const file of files) out.push(file + rank);
  return out;
}

export function findKing(game, color) {
  for (const square of squareList("w")) {
    const piece = game.get(square);
    if (piece && piece.type === "k" && piece.color === color) return square;
  }
  return null;
}

export function drawBoard(root, options) {
  const {
    game,
    orientation = "w",
    selected = null,
    targets = new Map(),
    lastMove = null,
    checkSquare = null,
    locked = false,
    onTargets = true,
    hint = null,
    marks = null, // lessons: { squares: [{ sq, color }], arrows: [{ from, to, color }] }
    animate = true,
    slow = false, // the computer's moves travel slowly, so you can watch them
  } = options;

  root.innerHTML = "";
  root.classList.toggle("locked", locked);

  for (const square of squareList(orientation)) {
    const piece = game.get(square);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "sq " + (isLightSquare(square) ? "light" : "dark");
    cell.dataset.square = square;
    cell.setAttribute(
      "aria-label",
      square + (piece ? ` ${colorName(piece.color)} ${PIECE_NAMES[piece.type]}` : " empty")
    );

    if (lastMove && (lastMove.from === square || lastMove.to === square)) cell.classList.add("last");
    if (selected === square) cell.classList.add("sel");
    if (checkSquare === square) cell.classList.add("check-sq");
    if (onTargets && targets.has(square)) cell.classList.add(piece ? "cap" : "dot");
    if (hint && hint.from === square) cell.classList.add("hint-from");
    if (hint && hint.to === square) cell.classList.add("hint-to");
    if (marks && marks.squares) {
      const mark = marks.squares.find((entry) => entry.sq === square);
      if (mark) cell.classList.add("mk", `mk-${mark.color || "gold"}`);
    }

    if (piece) {
      const img = document.createElement("img");
      img.src = `assets/pieces/${piece.color}${piece.type.toUpperCase()}.svg`;
      img.className = piece.color === "w" ? "pw" : "pb";
      img.alt = "";
      img.draggable = false;
      cell.appendChild(img);
    }

    const showRank = orientation === "w" ? square[0] === "a" : square[0] === "h";
    const showFile = orientation === "w" ? square[1] === "1" : square[1] === "8";
    if (showRank) {
      const label = document.createElement("span");
      label.className = "coord rank";
      label.textContent = square[1];
      cell.appendChild(label);
    }
    if (showFile) {
      const label = document.createElement("span");
      label.className = "coord file";
      label.textContent = square[0];
      cell.appendChild(label);
    }

    root.appendChild(cell);
  }

  if (marks && marks.arrows && marks.arrows.length) root.appendChild(arrowLayer(marks.arrows, orientation));

  // Slide the piece that just moved, but only when exactly one move was added since the last draw
  // (not for selections, take backs or a new puzzle).
  // A later draw (the bot starts thinking) rebuilds the squares, so a running slide is resumed where it was.
  const length = game.history().length;
  const previous = root._ply;
  root._ply = length;
  if (animate && lastMove) {
    if (previous !== undefined && length === previous + 1) root._slide = { ply: length, move: lastMove, start: performance.now(), slow };
    const slide = root._slide;
    if (slide && slide.ply === length && slide.move.from === lastMove.from && slide.move.to === lastMove.to) {
      animateMove(root, game, lastMove, performance.now() - slide.start, slide.slow);
    }
  }
}

// About 200 to 300 ms: slow enough to follow the move, fast enough to feel smooth. Longer moves take a little longer.
const SLIDE_BASE_MS = 300;
const SLIDE_PER_SQUARE_MS = 25;

function animateMove(root, game, move, elapsed = 0, slow = false) {
  const moving = [{ from: move.from, to: move.to }];
  const piece = game.get(move.to);
  if (piece && piece.type === "k" && Math.abs(FILES.indexOf(move.from[0]) - FILES.indexOf(move.to[0])) === 2) {
    const rank = move.from[1];
    moving.push(move.to[0] === "g" ? { from: `h${rank}`, to: `f${rank}` } : { from: `a${rank}`, to: `d${rank}` });
  }
  for (const { from, to } of moving) {
    const image = root.querySelector(`[data-square="${to}"] img`);
    const origin = root.querySelector(`[data-square="${from}"]`);
    if (!image || !origin || !image.animate) continue;
    const a = origin.getBoundingClientRect();
    const b = image.parentElement.getBoundingClientRect();
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    const squares = Math.max(Math.abs(dx), Math.abs(dy)) / (b.width || 1);
    const duration = Math.round((SLIDE_BASE_MS + Math.min(squares, 7) * SLIDE_PER_SQUARE_MS) * (slow ? 1.6 : 1));
    if (elapsed >= duration) continue;
    image.style.zIndex = "6";
    const slide = image.animate(
      [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }],
      { duration, delay: -elapsed, easing: slow ? "cubic-bezier(0.45, 0, 0.25, 1)" : "cubic-bezier(0.25, 0.8, 0.3, 1)" },
    );
    slide.onfinish = slide.oncancel = () => {
      image.style.zIndex = "";
    };
  }
}

// Taps select and move, and pieces can be dragged: a drag selects the piece, a floating copy follows the finger,
// and dropping on a square plays it. Both go through the same handler(square), so every board gets it.
export function bindBoard(root, handler) {
  let drag = null;
  // A real magnetic board: a soft tick when a piece comes off the board, a tick each time a held piece passes a square
  // it can go to, and (in moveSound) a crisp click when it lands.
  const picked = () => root.querySelector(".sq.sel");
  root.addEventListener("click", (event) => {
    if (Date.now() < (root._noClickUntil || 0)) return; // the click that ends a drag is not a tap
    const cell = event.target.closest(".sq");
    if (!cell) return;
    const before = picked() ? picked().dataset.square : null;
    handler(cell.dataset.square);
    const now = picked();
    if (now && now.dataset.square !== before) haptic("soft");
  });

  root.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (root.classList.contains("locked")) return;
    const cell = event.target.closest(".sq");
    if (!cell || !cell.querySelector("img")) return;
    drag = { from: cell.dataset.square, x: event.clientX, y: event.clientY, id: event.pointerId, started: false, ghost: null, size: cell.getBoundingClientRect().width };
  });

  window.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (!drag.started) {
      if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
      handler(drag.from); // picks the piece up (shows where it can go)
      const origin = root.querySelector(`[data-square="${drag.from}"]`);
      if (origin && origin.classList.contains("sel")) haptic("soft");
      const image = origin && origin.querySelector("img");
      if (!origin || !image || !origin.classList.contains("sel")) {
        drag = null; // not a piece you can move right now
        return;
      }
      drag.started = true;
      drag.origin = image;
      image.style.opacity = "0.3";
      const ghost = image.cloneNode();
      ghost.className = "drag-ghost";
      ghost.style.cssText = `position:fixed;z-index:9999;pointer-events:none;width:${drag.size * 1.25}px;height:${drag.size * 1.25}px;left:0;top:0;`;
      document.body.appendChild(ghost);
      drag.ghost = ghost;
    }
    // Over a square the piece can go to: a tick, like a magnet catching.
    const over = document.elementFromPoint(event.clientX, event.clientY);
    const square = over && over.closest ? over.closest(".sq") : null;
    const name = square && root.contains(square) ? square.dataset.square : null;
    if (name !== drag.over) {
      drag.over = name;
      if (square && (square.classList.contains("dot") || square.classList.contains("cap"))) haptic("selection");
    }
    const half = drag.size * 0.625;
    drag.ghost.style.transform = `translate(${event.clientX - half}px, ${event.clientY - half - drag.size * 0.5}px)`;
  });

  const end = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const current = drag;
    drag = null;
    if (!current.started) return; // a plain tap: the click handler takes it from here
    current.ghost.remove();
    if (current.origin) current.origin.style.opacity = "";
    root._noClickUntil = Date.now() + 450;
    const under = document.elementFromPoint(event.clientX, event.clientY);
    const cell = under && under.closest ? under.closest(".sq") : null;
    if (event.type === "pointerup" && cell && root.contains(cell) && cell.dataset.square !== current.from) handler(cell.dataset.square);
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
}

export function legalTargets(game, square) {
  const map = new Map();
  if (!square) return map;
  for (const move of game.moves({ square, verbose: true })) map.set(move.to, move);
  return map;
}

export function askPromotion(promoRoot, root, color) {
  return new Promise((resolve) => {
    const wrap = root.closest(".board-wrap") || root.parentElement;
    const target = promoRoot || wrap.querySelector(".promo");
    target.innerHTML = "";

    const box = document.createElement("div");
    box.className = "promo-box";
    for (const type of ["q", "r", "b", "n"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.title = { q: "Queen", r: "Rook", b: "Bishop", n: "Knight" }[type];
      const img = document.createElement("img");
      img.src = `assets/pieces/${color}${type.toUpperCase()}.svg`;
      img.alt = button.title;
      button.appendChild(img);
      button.addEventListener("click", () => close(type));
      box.appendChild(button);
    }

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "promo-cancel";
    cancel.textContent = "Cancel move";
    cancel.addEventListener("click", () => close(null));

    target.append(box, cancel);
    target.classList.remove("hidden");

    function close(value) {
      target.classList.add("hidden");
      target.innerHTML = "";
      document.removeEventListener("keydown", onKey);
      resolve(value);
    }
    function onKey(event) {
      if (event.key === "Escape") close(null);
    }
    document.addEventListener("keydown", onKey);
  });
}

export function materialBalance(game) {
  const values = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  let score = 0;
  for (const square of squareList("w")) {
    const piece = game.get(square);
    if (!piece) continue;
    score += (piece.color === "w" ? 1 : -1) * values[piece.type];
  }
  return score;
}

const ARROW_COLORS = { gold: "#f2b441", green: "#35d3b0", red: "#ff5d6c", blue: "#5b8cff" };

// Arrows drawn over the board for lessons. Coordinates are in squares, so the layer scales with the board.
function arrowLayer(arrows, orientation) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 8 8");
  svg.setAttribute("class", "board-arrows");
  svg.setAttribute("aria-hidden", "true");
  const center = (square) => {
    const file = FILES.indexOf(square[0]);
    const rank = Number(square[1]) - 1;
    return orientation === "w" ? [file + 0.5, 7 - rank + 0.5] : [7 - file + 0.5, rank + 0.5];
  };
  for (const arrow of arrows) {
    const color = ARROW_COLORS[arrow.color || "gold"] || ARROW_COLORS.gold;
    const [x1, y1] = center(arrow.from);
    const [x2, y2] = center(arrow.to);
    const length = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / length;
    const uy = (y2 - y1) / length;
    const head = 0.42;
    const bx = x2 - ux * head;
    const by = y2 - uy * head;
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", x1 + ux * 0.12);
    line.setAttribute("y1", y1 + uy * 0.12);
    line.setAttribute("x2", bx);
    line.setAttribute("y2", by);
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", "0.17");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("opacity", "0.9");
    if (arrow.dashed) line.setAttribute("stroke-dasharray", "0.34 0.26");
    const tip = document.createElementNS(ns, "polygon");
    tip.setAttribute("points", `${x2},${y2} ${bx - uy * 0.26},${by + ux * 0.26} ${bx + uy * 0.26},${by - ux * 0.26}`);
    tip.setAttribute("fill", color);
    tip.setAttribute("opacity", "0.9");
    svg.append(line, tip);
  }
  return svg;
}
