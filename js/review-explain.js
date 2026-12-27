// Plain-language reasons for a move in the game review: what went wrong, what the better move does, and a nudge
// that points at the idea without giving the move away. Pure functions over chess.js and the engine's answers,
// so they run in the browser and in node (tools/test-explain.mjs).
//
// An analysis is { score (centipawns, White's view), mate (signed moves or null), best: { san, from, to }, pv?: [uci] }.

import { Chess } from "../vendor/chess.js";
import { describeEval } from "./analysis.js";

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const NAME = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const uci = (m) => ({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m.slice(4) || undefined });
const nameOf = (type) => NAME[type] || "piece";
const aOrAn = (word) => (/^[aeiou]/.test(word) ? "an" : "a");

function load(fen) {
  try {
    return new Chess(fen);
  } catch {
    return null;
  }
}

// The same position with the other side to move (to see what that side threatens).
function withTurn(fen, turn) {
  const parts = fen.split(" ");
  parts[1] = turn;
  parts[3] = "-";
  return load(parts.join(" "));
}

/**
 * Pieces of `color` that the other side could win by capturing, in the position `fen`: pieces nobody protects,
 * or that would be taken by a cheaper piece. Sorted, biggest first.
 */
export function threatsAgainst(fen, color) {
  const other = color === "w" ? "b" : "w";
  const game = withTurn(fen, other);
  if (!game) return [];
  const out = [];
  for (const move of game.moves({ verbose: true })) {
    if (!move.captured) continue;
    const trial = load(game.fen());
    trial.move(move.san);
    const recapture = trial.moves({ verbose: true }).some((reply) => reply.to === move.to && reply.captured);
    const gain = recapture ? VALUE[move.captured] - VALUE[move.piece] : VALUE[move.captured];
    if (gain >= 1 || (!recapture && VALUE[move.captured] >= 1)) {
      out.push({ square: move.to, piece: move.captured, by: move.san, byPiece: move.piece, gain: Math.max(1, gain), loose: !recapture });
    }
  }
  return out.sort((a, b) => b.gain - a.gain);
}

function material(game, color) {
  let total = 0;
  for (const row of game.board()) for (const piece of row) if (piece) total += (piece.color === color ? 1 : -1) * VALUE[piece.type];
  return total;
}

/** Material change for `color` after playing `moves` (uci) from `fen`, stopping where the position is quiet. */
export function materialSwing(fen, moves, color, maxPlies = 6) {
  const game = load(fen);
  if (!game) return 0;
  const start = material(game, color);
  let best = 0;
  for (let i = 0; i < Math.min(moves.length, maxPlies); i += 1) {
    const played = (() => {
      try {
        return game.move(uci(moves[i]));
      } catch {
        return null;
      }
    })();
    if (!played) break;
    const next = moves[i + 1] ? safeCapture(game, moves[i + 1]) : false;
    if (!next) best = material(game, color) - start;
  }
  return best;
}

function safeCapture(game, move) {
  try {
    const probe = load(game.fen());
    return !!probe.move(uci(move)).captured;
  } catch {
    return false;
  }
}

function phraseForValue(value) {
  if (value >= 9) return "a queen";
  if (value >= 5) return "a rook";
  if (value >= 3) return "a piece";
  return "a pawn";
}

// Enemy pieces (not kings) that the piece on `square` attacks, ignoring whose turn it is.
function attackedFrom(game, square) {
  const piece = game.get(square);
  if (!piece) return [];
  const file = "abcdefgh".indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const out = [];
  const look = (f, r) => {
    if (f < 0 || f > 7 || r < 0 || r > 7) return true;
    const sq = "abcdefgh"[f] + (r + 1);
    const there = game.get(sq);
    if (there && there.color !== piece.color && there.type !== "k") out.push({ piece: there.type, square: sq });
    return !!there; // a piece stops a slide
  };
  const slide = (dirs) => {
    for (const [df, dr] of dirs) {
      let f = file + df;
      let r = rank + dr;
      while (!look(f, r)) {
        f += df;
        r += dr;
      }
    }
  };
  const diag = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const orth = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  if (piece.type === "n") for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) look(file + df, rank + dr);
  else if (piece.type === "b") slide(diag);
  else if (piece.type === "r") slide(orth);
  else if (piece.type === "q") slide([...diag, ...orth]);
  else if (piece.type === "p") {
    const dr = piece.color === "w" ? 1 : -1;
    look(file - 1, rank + dr);
    look(file + 1, rank + dr);
  }
  return out;
}

function piecesAfter(fen, san) {
  const game = load(fen);
  if (!game) return null;
  try {
    game.move(san);
  } catch {
    return null;
  }
  return game;
}

// Why a move is good, in one clause (used for the move you should have played and for moves you got right).
export function whyGood({ fen, move, analysis, sign, ply = 30 }) {
  if (!move) return "";
  const mateFor = analysis && analysis.mate && analysis.mate * sign > 0 ? Math.abs(analysis.mate) : 0;
  if (move.san.includes("#")) return "it is checkmate.";
  if (mateFor) return `it leads to checkmate in ${mateFor}.`;
  const game = load(fen);
  let detail = null;
  if (game) {
    try {
      detail = game.move(move.san);
    } catch {
      detail = null;
    }
  }
  const mine = game && detail ? detail.color : null;
  const threats = mine ? threatsAgainst(fen, mine) : [];
  // A fork: the moved piece gives check or attacks two valuable pieces at once.
  if (game && detail) {
    const targets = attackedFrom(game, detail.to).filter((t) => VALUE[t.piece] >= 3 && t.square !== detail.to);
    const big = targets.sort((a, b) => VALUE[b.piece] - VALUE[a.piece]);
    if (game.inCheck() && big.length) return `it gives check and attacks the ${nameOf(big[0].piece)} on ${big[0].square} at the same time, so you win it next.`;
    if (big.length >= 2) return `it attacks the ${nameOf(big[0].piece)} on ${big[0].square} and the ${nameOf(big[1].piece)} on ${big[1].square} at once, so one of them falls.`;
  }
  if (detail && detail.captured) {
    const probe = piecesAfter(fen, move.san);
    const recapture = probe ? probe.moves({ verbose: true }).some((reply) => reply.to === detail.to && reply.captured) : false;
    return recapture
      ? `it wins ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} and the trade comes out in your favour.`
      : `it wins ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} for free, because nothing protects it.`;
  }
  if (detail && (detail.flags.includes("k") || detail.flags.includes("q"))) return "it tucks your king away safely and brings a rook into play.";
  const saved = threats.find((threat) => threat.square === detail?.from);
  if (saved) return `it moves your ${nameOf(saved.piece)} out of danger.`;
  if (threats.length) {
    // Did the move remove the danger (the attacked piece is no longer winnable)?
    const after = piecesAfter(fen, move.san);
    const now = after ? threatsAgainst(after.fen(), mine) : threats;
    if (now.length < threats.length) return `it deals with the threat to your ${nameOf(threats[0].piece)} on ${threats[0].square}.`;
  }
  if (move.san.includes("+")) return "it gives check, so your opponent has to answer it.";
  if (detail && ply < 24 && "nb".includes(detail.piece) && (detail.from[1] === "1" || detail.from[1] === "8")) return `it brings your ${nameOf(detail.piece)} into the game.`;
  if (detail && ply < 24 && detail.piece === "p" && "de".includes(detail.from[0])) return "it takes space in the centre.";
  return "it keeps your pieces safe and your position solid.";
}

/**
 * Explain one of your moves.
 *   fen: the position before the move; move: { san, from, to }; before/after: analyses of the position before and
 *   after it; color: your colour ("w" or "b"); opponent: their name; ply: how many half-moves had been played.
 * Returns { why: [..sentences], better: string, idea: string (a hint without the move), square: where to look }.
 */
export function explainMove({ fen, move, before, after, color, ply = 30 }) {
  // The bots are called Knight, Rook, Bishop and so on, which reads like a piece. Always say "your opponent".
  const opponent = "your opponent";
  const Opponent = "Your opponent";
  const sign = color === "w" ? 1 : -1;
  const best = before && before.best;
  const reply = after && after.best;
  const why = [];

  const mateAgainst = after && after.mate && after.mate * sign < 0 ? Math.abs(after.mate) : 0;
  const mateMissed = before && before.mate && before.mate * sign > 0 ? Math.abs(before.mate) : 0;
  const threatsBefore = threatsAgainst(fen, color);

  const afterGame = piecesAfter(fen, move.san);
  const afterFen = afterGame ? afterGame.fen() : null;
  let replyMove = null;
  let recapture = false;
  if (afterFen && reply) {
    const probe = load(afterFen);
    try {
      replyMove = probe.move(reply.san);
      recapture = probe.moves({ verbose: true }).some((next) => next.to === replyMove.to && next.captured);
    } catch {
      replyMove = null;
    }
  }

  // What the line costs you, from the engine's own continuation when it gave one.
  let swing = 0;
  if (afterFen && after) swing = materialSwing(afterFen, after.pv && after.pv.length ? after.pv : reply ? [reply.from + reply.to + (reply.promotion || "")] : [], color);

  if (mateAgainst) {
    why.push(mateAgainst === 1 ? `After ${move.san}, ${reply ? reply.san : "the reply"} is checkmate.` : `After ${move.san}, ${opponent} can force checkmate in ${mateAgainst}, starting with ${reply ? reply.san : "a check"}.`);
  } else if (replyMove && replyMove.captured && threatsBefore.some((t) => t.square === replyMove.to)) {
    const t = threatsBefore.find((x) => x.square === replyMove.to);
    why.push(`${Opponent} was threatening to take your ${nameOf(t.piece)} on ${t.square}. ${move.san} did not deal with that, so ${replyMove.san} wins it.`);
  } else if (replyMove && replyMove.captured && replyMove.to === move.to) {
    why.push(
      recapture && VALUE[replyMove.captured] > VALUE[replyMove.piece]
        ? `After ${move.san}, ${replyMove.san} takes your ${nameOf(replyMove.captured)} and you only get ${aOrAn(nameOf(replyMove.piece))} ${nameOf(replyMove.piece)} back.`
        : `After ${move.san}, your ${nameOf(replyMove.captured)} on ${move.to} can be taken by ${replyMove.san} and nothing protects it.`,
    );
  } else if (replyMove && replyMove.captured && swing <= -1) {
    why.push(`After ${move.san}, ${opponent} plays ${replyMove.san} and wins your ${nameOf(replyMove.captured)}.`);
  } else if (swing <= -1) {
    why.push(`After ${move.san}, the next few moves cost you ${phraseForValue(-swing)}${reply ? `, starting with ${reply.san}` : ""}.`);
  }

  if (mateMissed) why.push(`You had checkmate in ${mateMissed}. Look at every check first.`);
  else if (best && best.san.includes("x") && !why.length) {
    why.push(`You could have captured with ${best.san} and won material.`);
  }

  // How the game changed, in words (not needed when a mate already says it all).
  if (before && after && !mateAgainst && !why.length) {
    const soft = (text) => text.replace(/\.$/, "").replace(/^(Even|Your|You)/, (word) => word.toLowerCase());
    const was = soft(describeEval(before, color, Opponent));
    const now = soft(describeEval(after, color, Opponent));
    if (was && now && was !== now) why.push(`Before your move: ${was}. After it: ${now}.`);
  }
  if (!why.length) why.push(`${best ? best.san : "Another move"} was clearly stronger here.`);

  const better = best ? `${best.san}: ${whyGood({ fen, move: best, analysis: before, sign, ply })}` : "";

  // The biggest thing on offer: a capture for you, or a threat against you.
  const bestTaken = best && best.san.includes("x") ? (load(fen) || { get: () => null }).get(best.to) : null;
  const captureGain = bestTaken ? VALUE[bestTaken.type] : 0;
  let idea = "Look for checks, captures and threats before you move.";
  if (mateMissed) idea = "You have a forced checkmate. Check every checking move.";
  else if (mateAgainst) idea = `Your king is in danger after your move. What can ${opponent} do next?`;
  else if (captureGain >= 3 && (!threatsBefore.length || captureGain >= threatsBefore[0].gain)) idea = "There is a big capture on the board. Is the piece protected?";
  else if (threatsBefore.length) idea = `Your ${nameOf(threatsBefore[0].piece)} on ${threatsBefore[0].square} is under attack. Can you save it?`;
  else if (best && best.san.includes("x")) idea = "There is a piece you can capture. Is it protected?";
  else if (swing <= -1) idea = "Before you move, ask: can anything of mine be captured?";

  return { why: why.slice(0, 3), better, idea, square: best ? best.from : null };
}

/** One short line for a move that was not a mistake. */
export function describeGood({ fen, move, analysis, color, ply }) {
  const sign = color === "w" ? 1 : -1;
  const reason = whyGood({ fen, move, analysis, sign, ply });
  return reason ? `${move.san}: ${reason}` : move.san;
}

/** One short line about the opponent's move: what it does to you. */
export function describeTheirs({ fen, move, color }) {
  const game = load(fen);
  if (!game) return "";
  let played = null;
  try {
    played = game.move(move.san);
  } catch {
    return "";
  }
  if (!played) return "";
  if (game.isCheckmate()) return "That is checkmate.";
  if (played.captured) return `They took your ${nameOf(played.captured)} on ${played.to}.`;
  if (game.inCheck()) return "That gives check.";
  const threats = threatsAgainst(game.fen(), color);
  if (threats.length) return `It threatens your ${nameOf(threats[0].piece)} on ${threats[0].square}.`;
  return "";
}
