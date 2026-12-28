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

const RAYS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
RAYS.q = [...RAYS.b, ...RAYS.r];
const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const sqName = (f, r) => "abcdefgh"[f] + (r + 1);

// Every piece (any colour, kings included) that the piece on `square` attacks, ignoring whose turn it is.
function attackSet(game, square) {
  const piece = game.get(square);
  if (!piece) return [];
  const file = "abcdefgh".indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const out = [];
  const look = (f, r) => {
    if (f < 0 || f > 7 || r < 0 || r > 7) return true;
    const sq = sqName(f, r);
    const there = game.get(sq);
    if (there) out.push({ piece: there.type, color: there.color, square: sq });
    return !!there;
  };
  if (piece.type === "n") for (const [df, dr] of KNIGHT) look(file + df, rank + dr);
  else if (piece.type === "k") for (const [df, dr] of RAYS.q) look(file + df, rank + dr);
  else if (piece.type === "p") {
    const dr = piece.color === "w" ? 1 : -1;
    look(file - 1, rank + dr);
    look(file + 1, rank + dr);
  } else {
    for (const [df, dr] of RAYS[piece.type]) {
      let f = file + df;
      let r = rank + dr;
      while (!look(f, r)) {
        f += df;
        r += dr;
      }
    }
  }
  return out;
}

// Enemy pieces (not kings) that the piece on `square` attacks.
function attackedFrom(game, square) {
  const piece = game.get(square);
  return attackSet(game, square).filter((t) => piece && t.color !== piece.color && t.piece !== "k");
}

// A slider on `square` along a line: the first enemy piece and the one right behind it, as a pin or a skewer.
function lineThrough(game, square) {
  const piece = game.get(square);
  if (!piece || !RAYS[piece.type] || piece.type === "n") return null;
  const file = "abcdefgh".indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  for (const [df, dr] of RAYS[piece.type]) {
    let f = file + df;
    let r = rank + dr;
    let front = null;
    while (f >= 0 && f < 8 && r >= 0 && r < 8) {
      const there = game.get(sqName(f, r));
      if (there) {
        if (there.color === piece.color) break;
        if (!front) front = { piece: there.type, square: sqName(f, r) };
        else {
          const value = (t) => (t === "k" ? 100 : VALUE[t]);
          const backSquare = sqName(f, r);
          // Only a real gain counts: the king behind (absolute pin), or a piece that is unprotected or worth more than the attacker.
          const defended = game.board().flat().some((q) => q && q.color === there.color && q.square !== backSquare && attackSet(game, q.square).some((t) => t.square === backSquare));
          const wins = there.type === "k" || !defended || VALUE[there.type] > VALUE[piece.type];
          if (wins && front.piece !== "k" && value(there.type) > value(front.piece)) return { kind: "pin", front, back: { piece: there.type, square: backSquare } };
          if (wins && value(front.piece) > value(there.type) && value(there.type) >= 1) return { kind: "skewer", front, back: { piece: there.type, square: backSquare } };
          break;
        }
      }
      f += df;
      r += dr;
    }
  }
  return null;
}

// What the engine's line looks like in words: "Nxe6+ Kh8 Qxg8+".
export function lineSan(fen, ucis, n = 3) {
  const game = load(fen);
  if (!game) return "";
  const out = [];
  for (const u of (ucis || []).slice(0, n)) {
    try {
      out.push(game.move(uci(u)).san);
    } catch {
      break;
    }
  }
  return out.join(" ");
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

// Why a move is good, in one sentence that names the real idea (mate, fork, pin, skewer, discovered attack,
// free piece, promotion, a threat, a sacrifice that pays) and, when the engine's line is known, what it wins.
export function whyGood({ fen, move, analysis, sign, ply = 30 }) {
  if (!move) return "";
  const pv = (analysis && analysis.pv) || [];
  let mateFor = analysis && analysis.mate && analysis.mate * sign > 0 ? Math.abs(analysis.mate) : 0;
  if (!mateFor && pv.length) {
    // The line itself may end in checkmate (the engine reports it for mates, a puzzle line does not).
    const probe = load(fen);
    try {
      for (const u of pv) probe.move(uci(u));
      if (probe.isCheckmate() && probe.turn() !== (load(fen).turn())) mateFor = Math.ceil(pv.length / 2);
    } catch {
      /* a line that does not fit the position is ignored */
    }
  }
  const before = load(fen);
  const after = load(fen);
  let detail = null;
  try {
    detail = after && after.move(move.san);
  } catch {
    detail = null;
  }
  if (!before || !detail) return "it keeps your pieces safe and your position solid.";
  const mine = detail.color;
  const enemy = mine === "w" ? "b" : "w";
  const afterFen = after.fen();
  const swing = pv.length ? materialSwing(fen, pv, mine) : 0;
  // A claim the engine's own line contradicts is not made: if the line ends with you down material, no "fork", "pin",
  // "skewer" or "free piece" story is told, and the explanation falls through to the line itself.
  const contradicted = pv.length >= 3 && swing < 0;
  const line = pv.length > 1 ? lineSan(fen, pv, 3) : "";
  const idea = line && line.includes(" ") ? ` (${line})` : "";

  // 1. Checkmate, with the pattern named when it is one.
  if (after.isCheckmate()) {
    const king = after.board().flat().find((p) => p && p.type === "k" && p.color === enemy);
    // Back-rank mate: a rook or queen checks along the king's own back rank and its own pieces box it in.
    const backRank = king && king.square[1] === (enemy === "w" ? "1" : "8") && "rq".includes(detail.piece) && detail.to[1] === king.square[1];
    const smothered = detail.piece === "n" && attackSet(after, king.square).length >= 3;
    if (detail.san.includes("#") && after.history().length && smothered) return "it is smothered mate: the king is boxed in by its own pieces and the knight gives the final check.";
    if (backRank) return "it is back-rank mate: the king cannot escape because its own pawns block the way.";
    return "it is checkmate: the king is attacked and has no escape.";
  }
  if (mateFor) return `it starts a forced checkmate in ${mateFor}${idea}.`;

  // 2. Promotion.
  if (detail.promotion) return `it promotes the pawn to ${aOrAn(nameOf(detail.promotion))} ${nameOf(detail.promotion)}.`;

  // 3. A fork or double attack by the moved piece.
  const targets = attackedFrom(after, detail.to).filter((t) => VALUE[t.piece] >= 3);
  targets.sort((a, b2) => VALUE[b2.piece] - VALUE[a.piece]);
  const forkerSafe = !after.moves({ verbose: true }).some((m) => m.to === detail.to && m.captured) && !threatsAgainst(afterFen, mine).some((t) => t.square === detail.to);
  if (!contradicted && forkerSafe && after.inCheck() && targets.length) return `it gives check and attacks the ${nameOf(targets[0].piece)} on ${targets[0].square} at the same time, so you win it next.`;
  if (!contradicted && forkerSafe && targets.length >= 2) return `it attacks the ${nameOf(targets[0].piece)} on ${targets[0].square} and the ${nameOf(targets[1].piece)} on ${targets[1].square} at once, so one of them falls.`;

  // A clean win of material is the headline, whatever else the move does.
  if (detail.captured && !contradicted) {
    const recaptured = after.moves({ verbose: true }).some((reply) => reply.to === detail.to && reply.captured);
    if (!recaptured) return `it wins ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} for free, because nothing protects it.`;
    if (VALUE[detail.captured] > VALUE[detail.piece]) return `it takes ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} with a cheaper piece, so even after the recapture you are ahead.`;
  }

  // 4. A pin or a skewer on the line the moved piece now controls.
  const lined = lineThrough(after, detail.to);
  if (!contradicted && lined && lined.kind === "pin") return `it pins the ${nameOf(lined.front.piece)} on ${lined.front.square} to the ${nameOf(lined.back.piece)} behind it: that piece cannot move without losing the ${nameOf(lined.back.piece)}.`;
  if (!contradicted && lined && lined.kind === "skewer") return `it skewers the ${nameOf(lined.front.piece)} on ${lined.front.square}: when it moves away, the ${nameOf(lined.back.piece)} behind it is taken.`;

  // 5. A discovered attack: moving this piece uncovers a line of another piece of yours.
  const uncovered = [];
  for (const row of after.board()) {
    for (const piece of row) {
      if (!piece || piece.color !== mine || piece.square === detail.to || !"brq".includes(piece.type)) continue;
      const now = attackSet(after, piece.square).filter((t) => t.color === enemy && (t.piece === "k" || VALUE[t.piece] >= 3));
      const was = new Set(attackSet(before, piece.square).filter((t) => t.color === enemy).map((t) => t.square));
      for (const t of now) if (!was.has(t.square)) uncovered.push({ by: piece, target: t });
    }
  }
  if (!contradicted && uncovered.length) {
    const u = uncovered.sort((a, b2) => (b2.target.piece === "k") - (a.target.piece === "k") || VALUE[b2.target.piece] - VALUE[a.target.piece])[0];
    return u.target.piece === "k"
      ? `it uncovers a check from your ${nameOf(u.by.type)}: a discovered check, so your opponent must answer it while the moved piece does more.`
      : `it uncovers an attack from your ${nameOf(u.by.type)} on the ${nameOf(u.target.piece)} on ${u.target.square}.`;
  }

  // 6. Winning material by capture.
  if (detail.captured) {
    const recapture = after.moves({ verbose: true }).some((reply) => reply.to === detail.to && reply.captured);
    if (swing >= 2) return `it starts a sequence that wins ${phraseForValue(swing)}${idea}.`;
    // Only call it favourable when the trade really is: you take as much as you can lose.
    if (VALUE[detail.captured] >= VALUE[detail.piece]) return `it takes ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} and the trade comes out in your favour.`;
    // A capture that is not an even trade: do not call it quiet or favourable, just show the line that makes it work.
    if (line && line.includes(" ")) return `it takes ${aOrAn(nameOf(detail.captured))} ${nameOf(detail.captured)} on ${detail.to}, and the engine's line (${line}) is the best way to use it.`;
  }

  // 7. The engine's line wins material by force (a quiet move, a deflection, a sacrifice that pays).
  if (swing >= 2) {
    const gaveUp = materialSwing(fen, pv.slice(0, 2), mine) < 0;
    return gaveUp ? `it is a sacrifice: you give up material first, then win ${phraseForValue(swing)}${idea}.` : `it wins ${phraseForValue(swing)} by force${idea}.`;
  }

  // A move that puts its own piece where it can be taken, and works because of what follows.
  const offered = after.moves({ verbose: true }).some((reply) => reply.to === detail.to && reply.captured);
  if (offered && line.includes(" ") && !detail.captured) {
    // Say what the engine's score says, not what would be nice: a sacrifice only "works" when you end up fine.
    const mine = analysis ? analysis.score * sign : 0;
    const outcome = mine >= 300 ? "you keep a winning attack" : mine >= 100 ? "you keep the better position" : mine > -100 ? "the game stays level" : "you are already behind here, and this loses less than any other move";
    return `it gives up the ${nameOf(detail.piece)} on ${detail.to} on purpose (${line}): ${outcome}.`;
  }

  // 8. Castling, saving a piece, a threat, check, development.
  if (after.inCheck() && pv.length >= 3 && (swing >= 1 || mateFor)) return `it gives check to start a forcing line${idea}.`;
  if (detail.flags.includes("k") || detail.flags.includes("q")) return "it tucks your king away safely and brings a rook into play.";
  const threats = threatsAgainst(fen, mine);
  const saved = threats.find((threat) => threat.square === detail.from);
  if (saved) return `it moves your ${nameOf(saved.piece)} out of danger.`;
  if (threats.length) {
    const now = threatsAgainst(afterFen, mine);
    if (now.length < threats.length) return `it deals with the threat to your ${nameOf(threats[0].piece)} on ${threats[0].square}.`;
  }
  const created = threatsAgainst(afterFen, enemy).filter((t) => t.gain >= 3);
  if (!contradicted && created.length) return `it threatens to win the ${nameOf(created[0].piece)} on ${created[0].square}.`;
  // A promotion later in the line: this move is the first step.
  const promoAt = pv.findIndex((u, i) => i % 2 === 0 && u.length === 5);
  if (promoAt > 0) return `it is the first step of a promotion: a pawn becomes a queen within ${Math.floor(promoAt / 2) + 1} moves${idea}.`;
  if (detail.piece === "p" && pv.length > 2 && ["6", "7", "3", "2"].includes(detail.to[1]) && Math.abs(Number(detail.to[1]) - (mine === "w" ? 8 : 1)) <= 2) return "it pushes the passed pawn closer to promotion.";
  if (after.inCheck()) return "it gives check, so your opponent has to answer it.";
  if (ply < 24 && "nb".includes(detail.piece) && (detail.from[1] === "1" || detail.from[1] === "8")) return `it brings your ${nameOf(detail.piece)} into the game.`;
  if (ply < 24 && detail.piece === "p" && "de".includes(detail.from[0])) return "it takes space in the centre.";
  // A quiet move: say what it prepares (our next move in the line).
  if (pv.length >= 3) {
    const next = lineSan(fen, pv, 3).split(" ")[2];
    if (next) return `it is a quiet move that sets up ${next}: the point comes one move later${idea}.`;
  }
  if (line && line.includes(" ")) return `it keeps everything protected and keeps your edge (the engine's line: ${line}).`;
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

  // The biggest lesson: a winning tactic was on the board and this move walked past it.
  const bestLine = before && before.pv && before.pv.length ? before.pv : best ? [best.from + best.to + (best.promotion || "")] : [];
  const bestSwing = best ? materialSwing(fen, bestLine, color) : 0;
  const playedSwing = afterFen && after ? materialSwing(afterFen, after.pv && after.pv.length ? after.pv : [], color) : 0;
  const missed = best && best.san !== move.san && !mateAgainst && (mateMissed || bestSwing >= 3) && bestSwing - playedSwing >= 3;
  if (missed) {
    // Short on purpose: the "Better:" line right after says what the tactic is.
    why.push(mateMissed ? `You had checkmate in ${mateMissed}.` : "You passed up a winning tactic.");
  } else if (mateAgainst) {
    why.push(mateAgainst === 1 ? `After ${move.san}, ${reply ? reply.san : "the reply"} is checkmate.` : `After ${move.san}, ${opponent} can force checkmate in ${mateAgainst}, starting with ${reply ? reply.san : "a check"}.`);
  } else if (replyMove && replyMove.captured && threatsBefore.some((t) => t.square === replyMove.to)) {
    const t = threatsBefore.find((x) => x.square === replyMove.to);
    why.push(`${Opponent} was threatening to take your ${nameOf(t.piece)} on ${t.square}. ${move.san} did not deal with that, so ${replyMove.san} wins it.`);
  } else if (replyMove && replyMove.captured && replyMove.to === move.to && (!recapture || VALUE[replyMove.captured] > VALUE[replyMove.piece])) {
    // Only a real loss: nothing recaptures, or the trade costs you a bigger piece. An even trade is not a mistake in itself.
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

  if (mateMissed && !missed) why.push(`You had checkmate in ${mateMissed}. Look at every check first.`);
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
  const targets = attackedFrom(game, played.to).filter((t) => VALUE[t.piece] >= 3).sort((x, y) => VALUE[y.piece] - VALUE[x.piece]);
  const lead = played.captured ? `They took your ${nameOf(played.captured)} on ${played.to}. ` : "";
  if (game.inCheck() && targets.length) return `${lead}It gives check and attacks your ${nameOf(targets[0].piece)} on ${targets[0].square} at the same time.`;
  if (targets.length >= 2) return `${lead}It attacks your ${nameOf(targets[0].piece)} and your ${nameOf(targets[1].piece)} at once.`;
  const lined = lineThrough(game, played.to);
  if (lined && lined.kind === "pin") return `${lead}It pins your ${nameOf(lined.front.piece)} on ${lined.front.square} to the ${nameOf(lined.back.piece)} behind it.`;
  if (lined && lined.kind === "skewer") return `${lead}It skewers your ${nameOf(lined.front.piece)} on ${lined.front.square}: the ${nameOf(lined.back.piece)} behind it is next.`;
  if (played.captured) return lead.trim();
  if (game.inCheck()) return "That gives check.";
  const threats = threatsAgainst(game.fen(), color);
  if (threats.length) return `It threatens your ${nameOf(threats[0].piece)} on ${threats[0].square}.`;
  return "";
}

/** Why the solution of a puzzle works: { san, text }. `puzzle` is { fen, moves } as in the puzzle files. */
export function puzzleWhy(puzzle) {
  const moves = puzzle.moves.split(" ");
  const game = load(puzzle.fen);
  if (!game) return null;
  try {
    game.move(uci(moves[0]));
    const fen = game.fen();
    const first = game.move(uci(moves[1]));
    const mate = (puzzle.themes.find((t) => /^mateIn\d$/.test(t)) || "").slice(6);
    const text = whyGood({ fen, move: { san: first.san, from: first.from, to: first.to }, analysis: { mate: mate ? Number(mate) : null, score: 0, pv: moves.slice(1) }, sign: first.color === "w" ? 1 : -1, ply: 30 });
    return { san: first.san, text: text.replace(/^it /, "It ") };
  } catch {
    return null;
  }
}

/** A hint that names the kind of idea without giving the move away. */
export function hintFor({ fen, best, pv }) {
  const sign = (load(fen) || { turn: () => "w" }).turn() === "w" ? 1 : -1;
  const text = whyGood({ fen, move: best, analysis: { mate: null, score: 0, pv: pv || [] }, sign, ply: 30 });
  if (/mate\b|checkmate|mate in/i.test(text)) return "There is a checkmate. Look at every check.";
  if (/fork|at once|at the same time/i.test(text)) return "There is a fork: one move that attacks two things.";
  if (/pins/i.test(text)) return "There is a pin to use.";
  if (/skewer/i.test(text)) return "There is a skewer to find.";
  if (/uncovers/i.test(text)) return "A discovered attack is available.";
  if (/promot/i.test(text)) return "A pawn can promote. Look at the far end of the board.";
  if (/for free|cheaper piece|wins/i.test(text)) return "You can win material. Is anything of theirs unprotected?";
  if (/out of danger|deals with the threat/i.test(text)) return "One of your pieces is in danger. Save it.";
  if (/threatens/i.test(text)) return "A move that makes a strong threat is available.";
  return "Look at the highlighted piece. A calm, useful move is there.";
}
