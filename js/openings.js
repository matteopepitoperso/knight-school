// Opening trainer: your most played opening lines from your own games, the engine's verdict on each of your moves,
// and practice on the moves it did not like. Everything is read from the games on this phone.
import { Chess } from "../vendor/chess.js";
import { analyzeFen, whiteShare } from "./analysis.js";
import { explainMove } from "./review-explain.js";
import { getState } from "./store.js";

const PLIES = 10; // the opening, for this purpose: the first five moves each
const NAMES = [
  ["e4 e5 Nf3 Nc6 Bb5", "Ruy Lopez"], ["e4 e5 Nf3 Nc6 Bc4", "Italian Game"], ["e4 e5 Nf3 Nc6 d4", "Scotch Game"], ["e4 e5 Nf3 Nf6", "Petrov Defence"],
  ["e4 e5 f4", "King's Gambit"], ["e4 e5 Nc3", "Vienna Game"], ["e4 e5", "Open Game"], ["e4 c5", "Sicilian Defence"], ["e4 e6", "French Defence"],
  ["e4 c6", "Caro-Kann Defence"], ["e4 d5", "Scandinavian Defence"], ["e4 d6", "Pirc and Modern"], ["e4", "King's Pawn"],
  ["d4 d5 c4", "Queen's Gambit"], ["d4 Nf6 c4 g6", "King's Indian"], ["d4 Nf6 c4 e6", "Queen's Indian and Nimzo"], ["d4 d5", "Queen's Pawn Game"], ["d4 Nf6", "Indian Defence"], ["d4", "Queen's Pawn"],
  ["c4", "English Opening"], ["Nf3", "Reti Opening"], ["f4", "Bird's Opening"], ["b3", "Nimzo-Larsen"],
];
const clamp = (v) => Math.max(-1500, Math.min(1500, v));

const nameOf = (sans) => {
  const text = sans.join(" ");
  const hit = NAMES.find(([prefix]) => text === prefix || text.startsWith(`${prefix} `));
  return hit ? hit[1] : "Your own line";
};

/** The numbered text of a line: "1. e4 e5 2. Nf3 Nc6". */
export const lineText = (sans) => sans.map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}. ${san}` : san)).join(" ");

/** Your most played lines, by colour, from your history: [{ key, color, sans, games, wins, draws, losses, name }]. */
export function topLines(history = getState().history, limit = 5) {
  const groups = new Map();
  for (const item of history) {
    if (item.kind === "puzzle" || !item.moves || !item.color || item.imported) continue;
    const sans = item.moves.split(" ").slice(0, PLIES);
    if (sans.length < 6) continue;
    const key = `${item.color}:${sans.join(" ")}`;
    const g = groups.get(key) || { key, color: item.color, sans, games: 0, wins: 0, draws: 0, losses: 0, opponents: new Set() };
    g.games += 1;
    if (item.result === "win") g.wins += 1;
    else if (item.result === "draw") g.draws += 1;
    else if (item.result === "loss") g.losses += 1;
    groups.set(key, g);
  }
  // Lines that share their first four plies are the same opening: merge them under the most played one.
  const lines = [...groups.values()].sort((a, b) => b.games - a.games);
  const merged = [];
  for (const line of lines) {
    const head = line.sans.slice(0, 8).join(" ");
    const same = merged.find((m) => m.color === line.color && m.sans.slice(0, 8).join(" ") === head);
    if (same) {
      same.games += line.games;
      same.wins += line.wins;
      same.draws += line.draws;
      same.losses += line.losses;
    } else merged.push({ ...line });
  }
  return merged.slice(0, limit).map((l) => ({ ...l, name: nameOf(l.sans) }));
}

/**
 * Ask the engine about each of your moves in a line. Resolves { moves: [{ san, ply, loss, best, bestSan }], final, items }
 * where `items` are practice positions for the moves that cost you ground.
 */
export async function checkLine(line, { onProgress } = {}) {
  const game = new Chess();
  const sign = line.color === "w" ? 1 : -1;
  const wp = (cp) => whiteShare(clamp(cp) * sign);
  const moves = [];
  const items = [];
  for (let ply = 0; ply < line.sans.length; ply += 1) {
    const fen = game.fen();
    const move = game.move(line.sans[ply]);
    if (!move) break;
    if (move.color !== line.color) continue;
    onProgress?.(ply, line.sans.length);
    const before = await analyzeFen(fen, { sfDepth: 16, sfTime: 450, depth: 4, budget: 300 });
    const after = await analyzeFen(game.fen(), { sfDepth: 16, sfTime: 450, depth: 4, budget: 300 });
    if (!before || !before.best) continue;
    const loss = Math.max(0, wp(before.score) - wp(after.score)) * 1600;
    moves.push({ san: move.san, ply, loss, best: before.best.san, score: after.score });
    if (loss >= 60 && before.best.san !== move.san) {
      const exp = explainMove({ fen, move, before, after, color: line.color, ply });
      items.push({
        id: `open:${fen.split(" ").slice(0, 4).join(" ")}`,
        fen,
        best: before.best.from + before.best.to + (before.best.promotion || ""),
        bestSan: before.best.san,
        score: Math.round(before.score),
        played: move.san,
        playedFrom: move.from,
        playedTo: move.to,
        grade: loss >= 300 ? "blunder" : loss >= 120 ? "mistake" : "inaccuracy",
        loss: Math.round(loss),
        why: exp.why[0] || "",
        better: exp.better,
        idea: exp.idea,
        color: line.color,
        opponent: "your opening",
        at: Date.now(),
      });
    }
  }
  const last = moves[moves.length - 1];
  return { moves, final: last ? last.score : 0, items };
}

/** The sheet: your lines, then one line at a time with the engine's verdict. */
export function createOpenings({ practice }) {
  const sheet = document.getElementById("openSheet");
  const list = document.getElementById("openList");
  const detail = document.getElementById("openDetail");
  let token = 0;
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function show(on) {
    sheet.classList.toggle("hidden", !on);
  }

  function renderList() {
    token += 1;
    detail.classList.add("hidden");
    list.classList.remove("hidden");
    const lines = topLines();
    if (!lines.length) {
      list.innerHTML = `<p class="muted">Play a few games and your openings show up here, with what the engine thinks of them.</p>`;
      return;
    }
    list.innerHTML = lines.map((l, i) => `<button type="button" class="drill-row" data-line="${i}"><span><b>${esc(l.name)} <small>as ${l.color === "w" ? "White" : "Black"}</small></b><small>${esc(lineText(l.sans.slice(0, 6)))} · ${l.games} game${l.games === 1 ? "" : "s"}, ${l.wins} won</small></span><i aria-hidden="true">&rsaquo;</i></button>`).join("");
    list.onclick = (event) => {
      const row = event.target.closest("[data-line]");
      if (row) openLine(lines[Number(row.dataset.line)]);
    };
  }

  async function openLine(line) {
    const mine = ++token;
    list.classList.add("hidden");
    detail.classList.remove("hidden");
    detail.innerHTML = `<button type="button" class="link" id="openBack">&lsaquo; Your openings</button><h3>${esc(line.name)} <small>as ${line.color === "w" ? "White" : "Black"}</small></h3><p class="muted">${esc(lineText(line.sans))}</p><p class="muted" id="openMsg">Asking the engine about your moves...</p>`;
    detail.querySelector("#openBack").onclick = renderList;
    const result = await checkLine(line, { onProgress: (ply, n) => { const m = detail.querySelector("#openMsg"); if (m && mine === token) m.textContent = `Checking your move ${Math.floor(ply / 2) + 1}...`; } });
    if (mine !== token) return;
    const sound = result.items.length === 0;
    const worst = result.items.slice().sort((a, b) => b.loss - a.loss)[0];
    const verdict = sound
      ? `The engine likes this line: none of your moves here cost you anything.`
      : `${result.items.length} of your moves ${result.items.length === 1 ? "costs" : "cost"} you ground. The biggest: ${worst.played}, where the engine prefers ${worst.bestSan}.`;
    detail.querySelector("#openMsg").outerHTML = `<p class="rc-text"><b>${esc(verdict)}</b></p>${result.items.map((it) => `<p class="muted">${esc(it.played)} (move ${Math.floor(it.fen.split(" ")[5] || 1)}): ${esc(it.better)}</p>`).join("")}${sound ? "" : `<button type="button" id="openPractise" class="primary wide">Practise these ${result.items.length}</button>`}`;
    const go = detail.querySelector("#openPractise");
    if (go) go.onclick = () => { show(false); practice(result.items); };
  }

  document.getElementById("openClose").addEventListener("click", () => show(false));
  document.getElementById("openBackdrop").addEventListener("click", () => show(false));
  return { open: () => { renderList(); show(true); }, count: () => topLines().length };
}
