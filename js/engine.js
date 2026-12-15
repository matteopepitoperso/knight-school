// A small chess engine: alpha-beta search, piece-square tables, capture search.
// Levels get more depth and fewer random mistakes.

import { Chess } from "../vendor/chess.js";

const MATE = 100000;
const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

// Tables read top row = rank 8, left = file a. For Black the rows are mirrored.
const PAWN = [
  0, 0, 0, 0, 0, 0, 0, 0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5, 5, 10, 25, 25, 10, 5, 5,
  0, 0, 0, 20, 20, 0, 0, 0,
  5, -5, -10, 0, 0, -10, -5, 5,
  5, 10, 10, -20, -20, 10, 10, 5,
  0, 0, 0, 0, 0, 0, 0, 0,
];
const KNIGHT = [
  -50, -40, -30, -30, -30, -30, -40, -50,
  -40, -20, 0, 0, 0, 0, -20, -40,
  -30, 0, 10, 15, 15, 10, 0, -30,
  -30, 5, 15, 20, 20, 15, 5, -30,
  -30, 0, 15, 20, 20, 15, 0, -30,
  -30, 5, 10, 15, 15, 10, 5, -30,
  -40, -20, 0, 5, 5, 0, -20, -40,
  -50, -40, -30, -30, -30, -30, -40, -50,
];
const BISHOP = [
  -20, -10, -10, -10, -10, -10, -10, -20,
  -10, 0, 0, 0, 0, 0, 0, -10,
  -10, 0, 5, 10, 10, 5, 0, -10,
  -10, 5, 5, 10, 10, 5, 5, -10,
  -10, 0, 10, 10, 10, 10, 0, -10,
  -10, 10, 10, 10, 10, 10, 10, -10,
  -10, 5, 0, 0, 0, 0, 5, -10,
  -20, -10, -10, -10, -10, -10, -10, -20,
];
const ROOK = [
  0, 0, 0, 0, 0, 0, 0, 0,
  5, 10, 10, 10, 10, 10, 10, 5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  -5, 0, 0, 0, 0, 0, 0, -5,
  0, 0, 0, 5, 5, 0, 0, 0,
];
const QUEEN = [
  -20, -10, -10, -5, -5, -10, -10, -20,
  -10, 0, 0, 0, 0, 0, 0, -10,
  -10, 0, 5, 5, 5, 5, 0, -10,
  -5, 0, 5, 5, 5, 5, 0, -5,
  0, 0, 5, 5, 5, 5, 0, -5,
  -10, 5, 5, 5, 5, 5, 0, -10,
  -10, 0, 5, 0, 0, 0, 0, -10,
  -20, -10, -10, -5, -5, -10, -10, -20,
];
const KING_MID = [
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -20, -30, -30, -40, -40, -30, -30, -20,
  -10, -20, -20, -20, -20, -20, -20, -10,
  20, 20, 0, 0, 0, 0, 20, 20,
  20, 30, 10, 0, 0, 10, 30, 20,
];
const KING_END = [
  -50, -40, -30, -20, -20, -30, -40, -50,
  -30, -20, -10, 0, 0, -10, -20, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -30, 0, 0, 0, 0, -30, -30,
  -50, -30, -30, -30, -30, -30, -30, -50,
];

const TABLES = { p: PAWN, n: KNIGHT, b: BISHOP, r: ROOK, q: QUEEN, k: KING_MID };

// White: row 0 is rank 8. Black: mirror the rows.
function pst(type, color, file, rank, endgame) {
  if (type === "k") {
    const table = endgame ? KING_END : KING_MID;
    const row = color === "w" ? 8 - rank : rank - 1;
    return table[row * 8 + file];
  }
  const row = color === "w" ? 8 - rank : rank - 1;
  return TABLES[type][row * 8 + file];
}

export function evaluate(game) {
  const board = game.board();
  let white = 0;
  let black = 0;
  let phase = 0;
  let whiteBishops = 0;
  let blackBishops = 0;

  for (let r = 0; r < 8; r++) {
    const rank = 8 - r;
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      if (piece.type !== "p" && piece.type !== "k") {
        phase += VALUE[piece.type];
        if (piece.type === "b") piece.color === "w" ? whiteBishops++ : blackBishops++;
      }
      const value = VALUE[piece.type];
      if (piece.color === "w") white += value;
      else black += value;
    }
  }

  const endgame = phase < 1500;
  for (let r = 0; r < 8; r++) {
    const rank = 8 - r;
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const bonus = pst(piece.type, piece.color, f, rank, endgame);
      if (piece.color === "w") white += bonus;
      else black += bonus;
    }
  }

  if (whiteBishops >= 2) white += 25;
  if (blackBishops >= 2) black += 25;

  const score = white - black;
  return game.turn() === "w" ? score : -score;
}

function orderMoves(moves) {
  return moves
    .map((move) => {
      let score = 0;
      if (move.captured) score += 10 * VALUE[move.captured] - VALUE[move.piece];
      if (move.promotion) score += VALUE[move.promotion] || 400;
      if (move.san && move.san.includes("+")) score += 40;
      return { move, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.move);
}

function outOfTime(ctx) {
  if (ctx.stop) return true;
  // A node limit gives the same strength on every device. The clock is only a safety net.
  if ((ctx.maxNodes && ctx.nodes >= ctx.maxNodes) || Date.now() > ctx.deadline) {
    ctx.stop = true;
    return true;
  }
  return false;
}

function quiesce(game, alpha, beta, depth, ctx) {
  ctx.nodes++;
  if ((ctx.nodes & 63) === 0 && outOfTime(ctx)) return alpha;

  const stand = evaluate(game);
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  if (depth >= ctx.qdepth) return alpha;

  const captures = game
    .moves({ verbose: true })
    .filter((move) => move.captured || move.promotion);
  for (const move of orderMoves(captures)) {
    game.move(move);
    const score = -quiesce(game, -beta, -alpha, depth + 1, ctx);
    game.undo();
    if (ctx.stop) return alpha;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function negamax(game, depth, alpha, beta, ply, ctx) {
  ctx.nodes++;
  if ((ctx.nodes & 63) === 0 && outOfTime(ctx)) return alpha;

  if (game.isCheckmate()) return -MATE + ply;
  if (game.isDraw() || game.isStalemate() || game.isInsufficientMaterial()) return 0;
  if (depth <= 0) {
    return ctx.qdepth > 0 ? quiesce(game, alpha, beta, 0, ctx) : evaluate(game);
  }

  const moves = orderMoves(game.moves({ verbose: true }));
  if (!moves.length) return 0;

  let best = -MATE * 2;
  for (const move of moves) {
    game.move(move);
    const score = -negamax(game, depth - 1, -beta, -alpha, ply + 1, ctx);
    game.undo();
    if (ctx.stop) return best === -MATE * 2 ? alpha : best;
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

export const LEVELS = [
  {
    id: 1,
    name: "Pip",
    title: "Learns the rules",
    rating: 350,
    depth: 1,
    qdepth: 0,
    noise: 400,
    blunder: 0.35,
    budget: 250,
    face: "🐣",
    note: "Makes simple moves and often misses a threat. Good for a first win.",
  },
  {
    id: 2,
    name: "Rook",
    title: "Sees one move",
    rating: 500,
    depth: 1,
    qdepth: 0,
    noise: 90,
    blunder: 0.1,
    budget: 300,
    face: "🛡️",
    note: "Takes free pieces and defends, but no planning.",
  },
  {
    id: 3,
    name: "Knight",
    title: "Sees your replies",
    rating: 700,
    depth: 2,
    qdepth: 0,
    noise: 40,
    blunder: 0.03,
    budget: 700,
    face: "♞",
    note: "Looks one move ahead. Punishes loose pieces.",
  },
  {
    id: 6,
    name: "Nib",
    title: "Spots simple tactics",
    rating: 950,
    depth: 2,
    qdepth: 2,
    noise: 120,
    blunder: 0.15,
    budget: 1000,
    face: "🐭",
    note: "Sees captures and basic threats, but still blunders now and then.",
  },
  {
    id: 7,
    name: "Tam",
    title: "Steady and careful",
    rating: 1050,
    depth: 2,
    qdepth: 2,
    noise: 40,
    blunder: 0.04,
    budget: 1100,
    face: "🦊",
    note: "Rarely hangs a piece. Beat it by setting small traps.",
  },
  {
    id: 4,
    name: "Bishop",
    title: "Plays tactics",
    rating: 1300,
    depth: 2,
    qdepth: 2,
    noise: 15,
    blunder: 0.01,
    budget: 1300,
    face: "⛪",
    note: "Looks ahead and checks captures. Finds forks and pins.",
  },
  {
    id: 5,
    name: "Queen",
    title: "Club level",
    rating: 1500,
    depth: 3,
    qdepth: 2,
    noise: 0,
    blunder: 0,
    budget: 2200,
    face: "♛",
    note: "The strongest bot. Slow down and think.",
  },
];

// Shown weakest first. The last one is the strongest built-in level (the fallback when Stockfish is unavailable).
LEVELS.sort((a, b) => a.rating - b.rating);

export const ADAPTIVE = {
  id: "adaptive",
  name: "Coach Ada",
  title: "Plays at your level",
  face: "🎓",
  note: "Changes its strength every game to match you.",
};

// Stronger bots are Stockfish, limited to a fixed Elo (its own UCI_Elo setting, 1320 and up). The strength is the
// engine's own, calibrated by the Stockfish developers, so these ratings are exact on that scale.
export const STRONG_BOTS = [
  { id: "sf1700", name: "Ilya", title: "Solid club player", rating: 1700, engine: "stockfish", note: "Plays sound chess and rarely hangs a piece." },
  { id: "sf1950", name: "Noor", title: "Strong club player", rating: 1950, engine: "stockfish", note: "Calculates well. You need a plan." },
  { id: "sf2250", name: "Rex", title: "Expert", rating: 2250, engine: "stockfish", note: "Few mistakes, strong tactics." },
  { id: "sf2550", name: "Nyx", title: "Master level", rating: 2550, engine: "stockfish", note: "Almost never wrong. Learn from every loss." },
];

export function levelById(id) {
  if (id === "adaptive") return ADAPTIVE;
  const strong = STRONG_BOTS.find((level) => level.id === id);
  if (strong) return strong;
  return LEVELS.find((level) => level.id === Number(id)) || LEVELS[2];
}

// Stockfish at an exact Elo, for league opponents and the adaptive coach.
export function stockfishLevel(rating) {
  const elo = Math.max(1320, Math.min(3190, Math.round(rating / 10) * 10));
  return { id: `sf${elo}`, name: "Stockfish", rating: elo, engine: "stockfish" };
}

// The opponent that best fits a rating: the built-in engine below 1320 (nearest measured level),
// Stockfish at exactly that Elo from 1320 up.
export function levelForRating(rating) {
  if (rating >= 1320) return stockfishLevel(rating);
  let best = LEVELS[0];
  for (const level of LEVELS) {
    if (Math.abs(level.rating - rating) < Math.abs(best.rating - rating)) best = level;
  }
  return best;
}

// Search all root moves at one depth. Keeps every score so weak levels can pick.
function searchRoot(game, depth, ctx, previousBest, noise = 0) {
  const moves = orderMoves(game.moves({ verbose: true }));
  if (previousBest) {
    const index = moves.findIndex((m) => m.from === previousBest.from && m.to === previousBest.to && m.promotion === previousBest.promotion);
    if (index > 0) moves.unshift(moves.splice(index, 1)[0]);
  }

  const scored = [];
  let complete = true;
  let floor = -MATE * 2;

  for (const move of moves) {
    game.move(move);
    const score = -negamax(game, depth - 1, -MATE * 2, -floor, 1, ctx);
    game.undo();
    if (ctx.stop) {
      complete = false;
      break;
    }
    scored.push({ move, score });
    // Moves clearly worse than the best one can be cut off. Keep those within `noise`.
    if (score - noise - 1 > floor) floor = score - noise - 1;
  }
  scored.sort((a, b) => b.score - a.score);
  return { scored, complete };
}

// Returns a move object, or null when the game is over.
export function chooseMove(fen, options = {}) {
  const game = new Chess(fen);
  const moves = game.moves({ verbose: true });
  if (!moves.length) return null;

  const level = options.level || LEVELS[2];
  const budget = options.budget ?? level.budget ?? 800;
  const noise = options.noise ?? level.noise ?? 0;
  const blunder = options.blunder ?? level.blunder ?? 0;
  const maxDepth = options.depth ?? level.depth ?? 2;
  const qdepth = options.qdepth ?? level.qdepth ?? 0;

  // Weak levels sometimes just play a random legal move.
  if (blunder && Math.random() < blunder) {
    const safe = moves.filter((move) => !move.captured || VALUE[move.piece] <= VALUE[move.captured]);
    const pool = safe.length && Math.random() < 0.7 ? safe : moves;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const ctx = { deadline: Date.now() + budget, nodes: 0, stop: false, qdepth, maxNodes: options.nodes ?? level.nodes ?? 0 };

  // Search one depth more each time. Keep the last finished depth on a timeout.
  let scored = orderMoves(moves).map((move) => ({ move, score: 0 }));
  for (let depth = 1; depth <= maxDepth; depth++) {
    const result = searchRoot(game, depth, ctx, scored[0]?.move, noise);
    if (result.scored.length) scored = result.scored;
    if (!result.complete) break;
  }

  const bestScore = scored[0].score;
  const good = scored.filter((entry) => entry.score >= bestScore - noise);
  const pick = good[Math.floor(Math.random() * good.length)] || scored[0];
  return pick.move;
}

// A short text hint: the best move at low depth, from the player's side.
export function bestMoveFor(fen) {
  const game = new Chess(fen);
  const move = chooseMove(fen, { level: LEVELS[2], budget: 300, noise: 0, blunder: 0 });
  if (!move) return null;
  return { san: move.san, from: move.from, to: move.to, promotion: move.promotion };
}

// Evaluate a position without any randomness. `score` is in centipawns from White's point of view,
// `best` is the engine's preferred move, `mate` is set when a forced mate is found (positive: White mates).
export function analyze(fen, options = {}) {
  const game = new Chess(fen);
  const moves = game.moves({ verbose: true });
  if (!moves.length) {
    const mated = game.isCheckmate();
    return { score: mated ? (game.turn() === "w" ? -MATE : MATE) : 0, best: null, mate: null, over: true };
  }
  const ctx = { deadline: Date.now() + (options.budget ?? 350), nodes: 0, stop: false, qdepth: options.qdepth ?? 4 };
  let scored = orderMoves(moves).map((move) => ({ move, score: 0 }));
  for (let depth = 1; depth <= (options.depth ?? 4); depth++) {
    const result = searchRoot(game, depth, ctx, scored[0]?.move, 0);
    if (result.scored.length) scored = result.scored;
    if (!result.complete) break;
  }
  const top = scored[0];
  const white = game.turn() === "w" ? top.score : -top.score;
  let mate = null;
  if (Math.abs(top.score) > MATE - 200) {
    const plies = MATE - Math.abs(top.score);
    const moves = Math.max(1, Math.ceil(plies / 2));
    mate = (white > 0 ? 1 : -1) * moves;
  }
  return {
    score: Math.max(-MATE, Math.min(MATE, white)),
    best: { san: top.move.san, from: top.move.from, to: top.move.to, promotion: top.move.promotion },
    mate,
    over: false,
  };
}
