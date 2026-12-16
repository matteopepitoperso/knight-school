// Chapter 1, section 3: Capturing and special moves.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, rule, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...(rule ? { rule } : {}), ...o });
const M = (prompt, fen, line, hint, explain, o = {}) => ({ type: "move", prompt, fen, line, hint, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));
const ar = (color, ...pairs) => pairs.map(([from, to]) => ({ from, to, color }));

export default {
  id: "c1s3",
  title: "Captures and special moves",
  blurb: "Capturing, promotion, en passant, castling.",
  lessons: [
    {
      id: "c1s3l1",
      title: "Capturing",
      goal: "Take enemy pieces by landing on them",
      steps: [
        M("Capture the black rook.", "k7/8/8/8/3r4/8/8/3R3K w - - 0 1", ["d1d4"], "Move your rook onto the square of the black rook.", "To capture, move onto the enemy piece's square. It is removed from the board and your piece takes its place.", {
          text: "To capture, move your piece onto an enemy piece. It leaves the board and yours takes its square.",
          marks: { arrows: ar("gold", ["d1", "d4"]) },
        }),
        S("Tap every black piece the rook can capture.", "k7/1p6/3n4/8/p2R2b1/8/8/7K w - - 0 1", ["d6", "a4", "g4"], "The rook sees the knight on d6, the pawn on a4 and the bishop on g4. The pawn on b7 is not on a line with the rook.", null, { text: "A piece can capture the first enemy piece it meets on its path. Which ones can this rook take?" }),
        M("Capture the pawn with the knight.", "k7/8/8/3p4/8/2N5/8/7K w - - 0 1", ["c3d5"], "The knight jumps to d5, where the pawn stands.", "The knight lands on d5 and the pawn is gone. Knights capture on the square where they land.", { text: "A knight captures by landing on the enemy piece, just like any other piece." }),
        M("Capture the pawn on g2 with the bishop.", "k7/8/8/8/4b3/8/6P1/K7 b - - 0 1", ["e4g2"], "The bishop slides down the long diagonal to g2.", "Black's bishop takes the pawn on g2 and lands there.", { text: "Now you play Black. Capture the white pawn." }),
        C("Can you capture your own piece?", ["Yes, if it is in the way", "Only with the king", "No, never"], 2, "You can only capture enemy pieces. Your own pieces simply block your path.", "k7/8/8/8/3R4/8/3P4/7K w - - 0 1", { text: "Look at the pawn in front of the rook. Whose piece is it?" }),
        M("Capture the free pawn with the bishop.", "k7/6p1/8/8/3B4/8/8/7K w - - 0 1", ["d4g7"], "Slide the bishop up and to the right.", "The bishop travels d4, e5, f6 and takes the pawn on g7.", { text: "Captures are not forced, but free material is nice. Take the pawn." }),
        M("Capture the knight with the queen.", "7k/8/8/8/8/2n5/8/Q6K w - - 0 1", ["a1c3"], "The queen goes along the diagonal to c3.", "The queen takes on c3, moving diagonally like a bishop.", { text: "The queen captures just as she moves." }),
      ],
    },
    {
      id: "c1s3l2",
      title: "Promotion",
      goal: "Turn a pawn that reaches the end into a new piece",
      steps: [
        M("Promote the pawn to a queen.", "8/4P3/k7/8/8/8/8/7K w - - 0 1", ["e7e8q"], "Push the pawn to the last rank and choose a queen.", "A pawn that reaches the far end of the board must become a queen, rook, bishop or knight. A queen is usually best.", { text: "When a pawn reaches the last rank it **promotes**: it turns into a queen, rook, bishop or knight. Push it and choose a queen." }),
        S("Tap the square where this pawn will promote.", "k7/2P5/8/8/8/8/8/7K w - - 0 1", ["c8"], "The pawn on c7 steps to c8, the last rank for White, and promotes there.", "moves:c7", { text: "The pawn promotes on the 8th rank. Which square is straight ahead?" }),
        M("Capture the rook and promote to a queen.", "2r4k/3P4/8/8/8/8/8/7K w - - 0 1", ["d7c8q"], "The pawn captures diagonally, onto c8.", "A pawn can capture and promote in the same move. Here it takes the rook and becomes a queen.", { text: "Promotion also works when capturing. Take the rook on c8." }),
        M("Promote the black pawn to a queen.", "8/8/8/8/8/7K/1p6/6k1 b - - 0 1", ["b2b1q"], "Black pawns promote on the 1st rank.", "Black promotes on the 1st rank, at White's end of the board.", { text: "Black promotes on the 1st rank. Push the pawn and choose a queen." }),
        C("Which piece can a pawn NOT become?", ["A king", "A rook", "A knight"], 0, "A pawn can become a queen, rook, bishop or knight, but never a king or a pawn. You can even have two queens.", "k7/2P5/8/8/8/8/8/7K w - - 0 1", { text: "Think of the four pieces a pawn may become. Which choice is not one of them?" }),
        M("Promote the pawn to a rook.", "7k/P7/8/8/8/8/8/7K w - - 0 1", ["a7a8r"], "Choose a rook instead of a queen.", "Promoting to a rook is called underpromotion. It is rare, but sometimes smarter than a queen.", { text: "You can choose any piece except a king. This time promote to a rook." }),
      ],
    },
    {
      id: "c1s3l3",
      title: "En passant",
      goal: "Capture a pawn that has just passed you",
      steps: [
        M("Capture the pawn en passant.", "k7/8/8/3pP3/8/8/8/7K w - d6 0 1", ["e5d6"], "Move your pawn diagonally to d6, the square the black pawn jumped over.", "En passant means 'in passing'. You capture as if the pawn had moved only one square, and the pawn on d5 disappears.", {
          text: "Black just moved a pawn two squares, from d7 to d5, landing next to your pawn. You may capture it as if it had moved one square: go to d6.",
          marks: { arrows: ar("gold", ["e5", "d6"]), squares: sq("red", "d5") },
        }),
        S("Tap the square where the pawn lands when it captures en passant.", "k7/8/8/3pP3/8/8/8/7K w - d6 0 1", ["d6"], "The pawn lands on d6, behind the black pawn, and the black pawn is removed.", null, { text: "Where does your pawn end up after the en passant capture?" }),
        C("When can you capture en passant?", ["Only on the very next move", "At any time later", "Only with a queen"], 0, "The chance lasts one move only. If you play something else, the right to capture en passant is gone.", "k7/8/8/3pP3/8/8/8/7K w - d6 0 1", { text: "Think about timing: the black pawn has just jumped. How long does the chance last?" }),
        M("Capture en passant with the black pawn.", "k7/8/8/8/3pP3/8/8/7K b - e3 0 1", ["d4e3"], "White just played e2 to e4. Capture on e3.", "The black pawn on d4 takes the white pawn on e4 'in passing', landing on e3.", { text: "White moved e2 to e4 right next to your pawn. Capture it as if it had stopped on e3." }),
        M("Capture en passant.", "k7/8/8/2pP4/8/8/8/7K w - c6 0 1", ["d5c6"], "The black pawn just jumped from c7 to c5. Capture on c6.", "Same idea on the other side: the pawn goes to c6 and the black pawn on c5 is removed.", { text: "Black has just played c7 to c5. Capture en passant." }),
        M("Capture en passant on the a-file.", "k7/8/8/pP6/8/8/8/7K w - a6 0 1", ["b5a6"], "Go diagonally to a6.", "The black pawn jumped from a7 to a5 next to your pawn, so you can take it on a6.", { text: "The pawn jumped from a7 to a5, right next to yours. You know what to do." }),
      ],
    },
    {
      id: "c1s3l4",
      title: "Castling",
      goal: "Castle on both sides to protect your king",
      steps: [
        L("A move for two pieces", "**Castling** moves the king two squares toward a rook, and that rook jumps over to the square next to him. It tucks the king away and brings the rook into play.", "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1", { marks: { arrows: ar("gold", ["e1", "g1"], ["h1", "f1"], ["e1", "c1"], ["a1", "d1"]) } }),
        M("Castle kingside: move the king to g1.", "6k1/5ppp/8/8/8/8/5PPP/4K2R w K - 0 1", ["e1g1"], "Move the king two squares to the right, to g1.", "Castling kingside (short): the king goes to g1 and the rook jumps from h1 to f1. One move, two pieces.", { text: "Drag the king two squares toward the rook, to g1. The rook will jump over by itself." }),
        M("Castle queenside: move the king to c1.", "6k1/5ppp/8/8/8/8/PPPP1PPP/R3K3 w Q - 0 1", ["e1c1"], "Move the king two squares to the left, to c1.", "Castling queenside (long): the king goes to c1 and the rook jumps from a1 to d1.", { text: "Now the other side, with the rook on a1. The king still moves two squares." }),
        M("Castle queenside with Black.", "r3k3/pppp1ppp/8/8/8/8/8/6K1 b q - 0 1", ["e8c8"], "Black's king goes two squares to the left, to c8.", "Black castles the same way, on the 8th rank. Going toward the a-rook is castling queenside.", { text: "Black can castle too. Here Black castles toward the a-rook: king to c8." }),
        S("Tap every square the white king can reach, castling included.", "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1", ["c1", "d1", "d2", "e2", "f1", "f2", "g1"], "The king has five normal steps, plus two castling moves: c1 and g1.", "moves:e1", { text: "Castling counts as a king move. Include c1 and g1." }),
        C("After castling kingside, where does the white rook stand?", ["g1", "h1", "f1"], 2, "The rook jumps over the king and lands on f1, next to him.", "6k1/5ppp/8/8/8/8/5PPP/5RK1 w - - 0 1", { text: "The king goes to g1. The rook jumps over him. Where does it land?", marks: { squares: sq("gold", "g1") } }),
      ],
    },
    {
      id: "c1s3l5",
      title: "When you cannot castle",
      goal: "Know the four rules of castling",
      steps: [
        L("Four rules", "You can castle only if the king and that rook have never moved, the squares between them are empty, and the king is not in check and does not pass through or land on an attacked square.", "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1"),
        S("Tap every square the white king can go to.", "6k1/8/8/8/8/5r2/8/R3K2R w KQ - 0 1", ["c1", "d1", "d2", "e2"], "The black rook on f3 attacks f1 and f2, and the king would pass through f1 to castle kingside. Queenside is fine.", "moves:e1", { text: "The rook on f3 attacks the f-file. Kingside castling would cross f1. Which castling is still allowed?" }),
        S("Tap every square the white king can go to.", "4k3/8/8/8/8/8/8/R3K2r w Q - 0 1", ["d2", "e2", "f2"], "The king is in check from the rook on h1, so he cannot castle. He must step out of check.", "moves:e1", { text: "The king is in check! You cannot castle out of check." }),
        S("Tap every square the white king can go to.", "6k1/8/8/8/8/8/8/4KB1R w K - 0 1", ["d1", "d2", "e2", "f2"], "The bishop on f1 is in the way, so there is no castling. The squares between king and rook must be empty.", "moves:e1", { text: "A bishop stands between the king and the rook. Castling is impossible." }),
        M("Castle queenside, even though b1 is attacked.", "1r4k1/8/8/8/8/8/8/R3K3 w Q - 0 1", ["e1c1"], "The king still moves two squares, to c1.", "Only the squares the king crosses matter. The rook may be attacked, and the b1 square may be attacked: the king passes only d1 and lands on c1.", { text: "The black rook attacks b1, but only the king's path counts. d1 and c1 are safe: castle!" }),
        C("The king moved away and came back to e1. Can you castle?", ["Yes", "No, it has moved already"], 1, "Once the king has moved, even for one step, castling is gone for the rest of the game. Same for a rook that has moved.", "r3k2r/8/8/8/8/8/8/R3K2R w - - 0 1", { text: "Remember the rule about a king that has moved, even for one step." }),
        M("Castle kingside with Black.", "r3k2r/pppp1ppp/8/8/8/8/8/6K1 b kq - 0 1", ["e8g8"], "Black's king goes two squares to the right, to g8.", "Black castles short: king to g8, rook from h8 to f8.", { text: "All conditions are met. Black castles toward the h-rook: king to g8." }),
      ],
    },
  ],
};
