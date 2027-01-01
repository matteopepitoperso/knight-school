// PGN in and out: copy or share a game, and read a game pasted from another app (Chess.com, Lichess, ...).
import { Chess } from "../vendor/chess.js";

const SCORE = { white: "1-0", black: "0-1", draw: "1/2-1/2" };

/** { moves: [SAN], color: "w"|"b", opponent, result: "win"|"loss"|"draw", at } to PGN text. */
export function toPgn({ moves, color, opponent = "Opponent", result = "", at = Date.now(), player = "Me", opponentRating = null, ratingBefore = null }) {
  const game = new Chess();
  for (const san of moves) {
    try {
      game.move(san);
    } catch {
      break;
    }
  }
  const me = player || "Me";
  const white = color === "w" ? me : opponent;
  const black = color === "w" ? opponent : me;
  let score = "*";
  if (result === "draw") score = SCORE.draw;
  else if (result === "win") score = color === "w" ? SCORE.white : SCORE.black;
  else if (result === "loss") score = color === "w" ? SCORE.black : SCORE.white;
  const d = new Date(at);
  game.setHeader("Event", "Knight School game");
  game.setHeader("Site", "Knight School");
  game.setHeader("Date", `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`);
  game.setHeader("White", white);
  game.setHeader("Black", black);
  game.setHeader("Result", score);
  // Ratings of both players when the game was played (standard WhiteElo and BlackElo tags).
  const mine = Number.isFinite(ratingBefore) ? Math.round(ratingBefore) : null;
  const theirs = Number.isFinite(opponentRating) ? Math.round(opponentRating) : null;
  const whiteElo = color === "w" ? mine : theirs;
  const blackElo = color === "w" ? theirs : mine;
  if (whiteElo) game.setHeader("WhiteElo", String(whiteElo));
  if (blackElo) game.setHeader("BlackElo", String(blackElo));
  return game.pgn();
}

/** Many games as one PGN file (a blank line between games). `items` are history entries. */
export function gamesToPgn(items, player = "Me") {
  return items
    .filter((item) => item.kind !== "puzzle" && item.moves && item.color)
    .map((item) => toPgn({ moves: item.moves.split(" "), color: item.color, opponent: item.opponent || "Opponent", result: item.result || "", at: item.at, player, opponentRating: item.opponentRating, ratingBefore: item.ratingBefore }))
    .join("\n\n");
}

/**
 * Read pasted text. Returns { moves, white, black, result, date, fen } or { error }.
 * Comments, variations, clock tags and numbers in the text are ignored by chess.js.
 */
export function parsePgn(text) {
  const raw = String(text || "").trim();
  if (!raw) return { error: "Paste a game first." };
  const game = new Chess();
  try {
    game.loadPgn(raw);
  } catch {
    // Some apps copy only the moves, or add stray text: try again with just the first game's move text.
    try {
      game.loadPgn(raw.split(/\n\s*\n\s*(?=\[Event)/)[0]);
    } catch {
      return { error: "That does not look like a chess game. Copy the PGN, or the move list, and paste it here." };
    }
  }
  const moves = game.history();
  if (moves.length < 2) return { error: "That game has no moves yet." };
  const head = game.getHeaders();
  if (head.SetUp === "1" && head.FEN) return { error: "Games that start from a set position cannot be reviewed yet." };
  return { moves, white: head.White || "", black: head.Black || "", result: head.Result || "*", date: head.Date || "" };
}

/** Which side was the player? "w", "b", or "" when the names do not say. */
export function sideFor(parsed, playerName) {
  const me = String(playerName || "").trim().toLowerCase();
  if (!me) return "";
  const w = parsed.white.toLowerCase();
  const b = parsed.black.toLowerCase();
  if (w && w === me) return "w";
  if (b && b === me) return "b";
  return "";
}

/** "win", "loss", "draw" or "" for the chosen side. */
export function outcomeFor(parsed, color) {
  if (parsed.result === "1/2-1/2") return "draw";
  if (parsed.result === "1-0") return color === "w" ? "win" : "loss";
  if (parsed.result === "0-1") return color === "b" ? "win" : "loss";
  return "";
}

/** Copy text: the clipboard when allowed, a hidden textarea otherwise. Resolves true when it worked. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/** Share through the system sheet when there is one, else copy. Returns "shared", "copied" or "failed". */
export async function sharePgn(text, title = "Chess game") {
  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return "shared";
    } catch (error) {
      if (error && error.name === "AbortError") return "shared"; // the player closed the sheet: nothing to report
    }
  }
  return (await copyText(text)) ? "copied" : "failed";
}
