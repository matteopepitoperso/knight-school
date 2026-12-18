// Chapter 1, section 4: Check, checkmate, stalemate and draws.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, rule, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...(rule ? { rule } : {}), ...o });
const M = (prompt, fen, line, hint, explain, o = {}) => ({ type: "move", prompt, fen, line, hint, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));
const ar = (color, ...pairs) => pairs.map(([from, to]) => ({ from, to, color }));

export default {
  id: "c1s4",
  title: "Check, mate and draws",
  blurb: "How games are won, and how they end level.",
  lessons: [
    {
      id: "c1s4l1",
      title: "What is check?",
      goal: "Give check and recognise it",
      steps: [
        S("Tap the piece that gives check.", "4k3/8/8/8/8/8/4R3/4K3 b - - 0 1", ["e2"], "The rook on e2 attacks the king along the e-file, so the black king is in check.", null, { text: "When a piece attacks the enemy king, that king is in **check**, and its owner must deal with it at once. Black is in check here. Tap the piece that gives it.", marks: { squares: sq("red", "e8") } }),
        M("Give check with the rook.", "4k3/8/8/8/8/8/R7/4K3 w - - 0 1", ["a2a8"], "Put the rook on the 8th rank, where the black king stands.", "The rook on a8 attacks the king along the 8th rank. That is check.", { text: "Attack the black king to give check. Slide the rook to the 8th rank." }),
        M("Give check with the knight.", "6k1/8/8/8/4N3/8/8/K7 w - - 0 1", ["e4f6"], "Find the L-shaped jump that lands next to the king's corner.", "From f6 the knight attacks g8, so the king is in check. Knights give check with an L-shaped jump.", { text: "Knights can give check too. Find the jump that attacks g8." }),
        M("Give check with the bishop.", "4k3/8/8/8/8/8/8/4KB2 w - - 0 1", ["f1b5"], "Go up and to the left to b5.", "From b5 the bishop looks at e8 along the diagonal b5, c6, d7, e8.", { text: "Bishop check: use the diagonal that ends on e8." }),
        M("Give check with the pawn.", "4k3/8/3P4/8/8/8/8/4K3 w - - 0 1", ["d6d7"], "Push the pawn one square.", "A pawn attacks diagonally. On d7 it attacks c8 and e8, so the king on e8 is in check.", { text: "A pawn gives check with its diagonal attack. Push it to d7." }),
        S("Tap the piece that gives check.", "4k3/8/8/8/B7/8/8/4K3 b - - 0 1", ["a4"], "The bishop on a4 attacks e8 along a4, b5, c6, d7, e8.", null, { text: "It is Black's move and the king is in check. Which piece gives check?" }),
        C("Is the black king in check?", ["No, pawns attack diagonally", "Yes"], 0, "The pawn on e7 attacks d8 and f8, not the square straight ahead. The king on e8 is safe.", "4k3/4P3/8/8/8/8/8/4K3 b - - 0 1", { text: "Pawns attack diagonally. Does this pawn attack the king's square?" }),
      ],
    },
    {
      id: "c1s4l2",
      title: "Three ways out of check",
      goal: "Escape check by moving, blocking or capturing",
      steps: [
        L("Three answers", "When your king is in check you have three ways out: **move** the king, **block** the line with another piece, or **capture** the attacker. If none works, it is checkmate.", "4r1k1/8/8/8/8/2B5/8/4K3 w - - 0 1", { marks: { arrows: ar("red", ["e8", "e1"]) } }),
        M("Escape check by moving the king to d1.", "4r1k1/8/8/8/8/8/8/4K3 w - - 0 1", ["e1d1"], "Step sideways, off the e-file.", "The rook attacks along the e-file. On d1 the king is off that line and safe.", { text: "Way 1: move the king. Step to d1, off the rook's file." }),
        M("Block the check with the bishop.", "4r1k1/8/8/8/8/2B5/8/4K3 w - - 0 1", ["c3e5"], "Put the bishop on the e-file, between the rook and the king.", "Way 2: block. The bishop on e5 stands between the rook and the king, so the check is stopped.", { text: "Way 2: block. Put the bishop on the line between the rook and your king." }),
        M("Capture the checking bishop with the knight.", "6k1/8/8/8/7b/8/6N1/4K3 w - - 0 1", ["g2h4"], "The knight can jump to the square where the bishop stands.", "Way 3: capture the attacker. The knight takes the bishop on h4 and the check disappears.", { text: "Way 3: capture the piece that gives check. Can your knight reach it?" }),
        S("Tap every square the white king can go to.", "k2r4/8/8/8/8/8/8/3K4 w - - 0 1", ["c1", "c2", "e1", "e2"], "d2 is still on the d-file, attacked by the rook. The four squares beside the file are safe.", "moves:d1", { text: "The king is in check from the rook. Which squares are safe?" }),
        M("Block the check with the knight.", "6k1/8/4n3/8/8/8/8/K5R1 b - - 0 1", ["e6g7"], "Land on the g-file, between the rook and your king.", "The knight jumps to g7 or g5, in front of the king, and blocks the rook's line. Black escapes check.", { text: "You play Black. The rook on g1 checks your king: block with the knight.", alt: ["e6g5"] }),
        C("Two pieces give check at once (double check). What must you do?", ["Block one of them", "Capture both", "Move the king"], 2, "A single move cannot block or capture two attackers, so in double check only the king can move.", "7k/8/8/8/8/K7/8/B6R b - - 0 1", { text: "One move cannot block or capture two attackers at once." }),
      ],
    },
    {
      id: "c1s4l3",
      title: "Checkmate",
      goal: "Deliver checkmate and end the game",
      steps: [
        L("The end of the game", "**Checkmate** is a check that cannot be escaped: no move, no block, no capture. The game ends at once and the player who gave the checkmate wins.", "R5k1/5ppp/8/8/8/8/8/4K3 b - - 0 1", { marks: { arrows: ar("red", ["a8", "g8"]) } }),
        C("Is this checkmate?", ["No, the king can capture the queen", "Yes, it is checkmate"], 1, "The queen on g7 is protected by the king on g6, so the king cannot take her. Every escape square is covered.", "7k/6Q1/6K1/8/8/8/8/8 b - - 0 1", { text: "Can the king capture the queen? Check whether she is protected." }),
        S("Tap the king's only escape square.", "R5k1/5pp1/8/8/8/8/8/4K3 b - - 0 1", ["h7"], "The h7 square is free, so this is only check, not mate. Compare with the first position.", "moves:g8", { text: "Is this checkmate? Find the square where the king can run." }),
        M("Checkmate with the rook.", "6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1", ["a1a8"], "Slide the rook to the back rank.", "The rook on a8 checks the king, and his own pawns block his escape squares. Checkmate.", { text: "The black king is boxed in by his own pawns. Slide the rook up for checkmate." }),
        M("Checkmate with the queen.", "7k/8/6K1/8/8/8/8/1Q6 w - - 0 1", ["b1b8"], "Check along the 8th rank. Your king covers the other squares.", "The queen checks along the 8th rank while the white king covers g7 and h7. No escape.", { text: "The king helps: it covers two squares. Now find the queen move that mates." }),
        M("Checkmate with the black rook.", "r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1", ["a8a1"], "Go down the a-file to the 1st rank.", "The rook on a1 checks along the 1st rank. White's own pawns block the king, so it is checkmate.", { text: "You play Black. The white king is hemmed in by his own pawns. Mate!" }),
      ],
    },
    {
      id: "c1s4l4",
      title: "Mate in one",
      goal: "Find the checkmate in a single move",
      themes: ["backRankMate"],
      steps: [
        M("Checkmate in one.", "6k1/5ppp/8/8/8/8/8/3RK3 w - - 0 1", ["d1d8"], "The king is trapped behind his own pawns.", "The rook on d8 gives check along the 8th rank and the black pawns block the escape: a back-rank mate.", { text: "Find the checkmate in one move." }),
        M("Checkmate in one.", "k7/8/1K6/8/8/8/8/7R w - - 0 1", ["h1h8"], "Check the king on the 8th rank. Your king covers a7 and b7.", "The rook on h8 checks along the rank, and the white king on b6 covers a7 and b7. Mate.", { text: "A king and a rook can mate too. Find it." }),
        M("Checkmate in one.", "k7/2K5/8/8/8/8/8/6Q1 w - - 0 1", ["g1a1"], "Use the open file. Your king covers b7 and b8.", "The queen on a1 checks along the a-file. The white king covers b7 and b8, and a7 is attacked by the queen: no escape.", { text: "Careful: not every queen check is mate. Find the one that is." }),
        M("Checkmate in one.", "7K/8/6k1/8/8/8/8/r7 b - - 0 1", ["a1a8"], "Check the king along the 8th rank.", "The rook on a8 attacks along the rank. The black king on g6 covers g7 and h7, and g8 is attacked by the rook.", { text: "You play Black. Your king is a big help here." }),
        M("Checkmate in one.", "6rk/6pp/8/6N1/8/8/8/K7 w - - 0 1", ["g5f7"], "A knight jump that attacks h8.", "The knight on f7 attacks the king on h8, and the king is boxed in by his own rook and pawns. This is a 'smothered mate'.", { text: "A knight mate! The king is smothered by his own pieces." }),
        M("Checkmate in one.", "5rk1/5ppp/8/7Q/8/3B4/8/4K3 w - - 0 1", ["h5h7"], "Capture on h7. The bishop protects that square.", "The queen takes on h7 for mate: the bishop on d3 protects the queen, so the king cannot take her, and he has no flight squares.", { text: "A capture can be checkmate. The bishop on d3 helps." }),
      ],
    },
    {
      id: "c1s4l5",
      title: "Stalemate and draws",
      goal: "Avoid stalemate and know how games end level",
      steps: [
        L("Stalemate", "If the player to move is **not** in check but has no legal move, it is **stalemate**, and the game is a draw. Other draws: both players agree, the same position three times, 50 moves without a capture or pawn move, or too few pieces to mate.", "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"),
        S("Tap the black king's only legal square.", "7k/8/5K2/5Q2/8/8/8/8 b - - 0 1", ["g8"], "Black can still move: g8 is free. If it were covered too, this would be stalemate.", "moves:h8", { text: "Black is not in check, and has exactly one move. Which square?" }),
        S("Tap the square the black pawn can move to.", "7k/5Q2/6K1/8/8/8/p7/8 b - - 0 1", ["a1"], "The king has no moves, but the pawn can move to a1. With a legal move available, it is not stalemate.", "moves:a2", { text: "The king is stuck, but Black has another piece. Is there a legal move?" }),
        M("Checkmate, not stalemate.", "k7/8/1K6/8/8/8/8/6Q1 w - - 0 1", ["g1g8"], "Give check along the 8th rank.", "The queen on g8 gives check, and the king has no escape: checkmate. A quiet move could have been stalemate.", { text: "The black king has no moves. You must give check, or it is a draw!" }),
        M("Checkmate, not stalemate.", "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1", ["g1g7"], "Put the queen next to the king, protected by your king.", "The queen on g7 is checkmate. On g6 she would give stalemate: the black king would have no moves but not be in check.", { text: "Beware: one queen move here is mate, another is stalemate. Choose the mate." }),
        M("Stalemate on purpose: draw the game.", "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1", ["g1g6"], "Take away every square of the king without giving check.", "The queen on g6 leaves the black king with no legal move and no check: stalemate, a draw. The one move that throws away the win.", { text: "Now see the trap from the inside. Find the queen move that is stalemate." }),
        C("Which of these is NOT a way to draw?", ["Both players agree", "Same position three times", "One side has more pieces"], 2, "More pieces is not a draw: it usually means a win. Agreement, repetition, stalemate, the 50-move rule and too few pieces to mate are draws.", "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1", { text: "Think about which of these usually leads to a win, not a draw." }),
      ],
    },
  ],
};
