// Endgame practice: positions you have to know, played against the strongest engine. Each one has a goal:
// win it, or hold the draw. Every position was checked with Stockfish (a win, or a draw with best play).

export const DRILLS = [
  { id: "kq", title: "King and queen against king", goal: "win", color: "w", fen: "8/8/8/4k3/8/8/2Q5/4K3 w - - 0 1", tip: "Take away squares with the queen a knight's move from the king, then bring your own king up for the mate." },
  { id: "kr", title: "King and rook against king", goal: "win", color: "w", fen: "8/8/8/4k3/8/8/2R5/4K3 w - - 0 1", tip: "Shrink the box with the rook, step by step. Mate happens on the edge, with your king opposite theirs." },
  { id: "kbb", title: "Two bishops against king", goal: "win", color: "w", fen: "8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1", tip: "Keep the bishops side by side, one diagonal apart, and push the king to a corner." },
  { id: "lucena", title: "The Lucena bridge", goal: "win", color: "w", fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1", tip: "Your pawn is one step from queening. Rook to the fourth rank, then shelter your king behind it from the checks." },
  { id: "kp-hold", title: "Hold the draw: king against king and pawn", goal: "draw", color: "b", fen: "8/8/8/8/3k4/8/3P4/3K4 w - - 0 1", tip: "Your king stays in front of the pawn. Keep the opposition and never let their king step ahead of it." },
];

export const drillResult = (drill, result) => (drill.goal === "win" ? result === "win" : result !== "loss");
