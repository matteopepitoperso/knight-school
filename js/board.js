// Shared board drawing and the promotion dialog. Every mode uses this.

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
}

export function bindBoard(root, handler) {
  root.addEventListener("click", (event) => {
    const cell = event.target.closest(".sq");
    if (cell) handler(cell.dataset.square);
  });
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
