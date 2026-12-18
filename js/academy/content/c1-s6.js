// Chapter 1, section 6: Reading and writing moves, then the chapter test.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, rule, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...(rule ? { rule } : {}), ...o });
const M = (prompt, fen, line, hint, explain, o = {}) => ({ type: "move", prompt, fen, line, hint, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const AFTER_E4 = "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1";
const AFTER_E5 = "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2";
const AFTER_NF3 = "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2";
const AFTER_NC6 = "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3";
const KINGS = "4k3/8/8/8/8/8/8/4K3 w - - 0 1";

export default {
  id: "c1s6",
  title: "Reading and writing moves",
  blurb: "Chess notation, and the chapter test.",
  lessons: [
    {
      id: "c1s6l1",
      title: "Piece letters",
      goal: "Read and play moves like e4, Nf3 and Bc4",
      steps: [
        S("Tap the white queen. Her letter is Q.", START, ["d1"], "Q is the queen, and she starts on d1.", null, { text: "Moves are written with a **letter for the piece** and the square it goes to: K king, Q queen, R rook, B bishop, N knight (the king already took K). Pawns have no letter, so a pawn move is just a square: e4." }),
        M("Play e4.", START, ["e2e4"], "No letter means a pawn: the pawn goes to e4.", "e4 means a pawn moves to e4. Pawn moves have no letter.", { text: "Pawn moves are written with the square only. Play **e4**." }),
        M("Play e5.", AFTER_E4, ["e7e5"], "Black's e-pawn goes to e5.", "e5 is a pawn move, the answer to e4.", { text: "You play Black. Play **e5**." }),
        M("Play Nf3.", AFTER_E5, ["g1f3"], "N is the knight. It goes to f3.", "Nf3 means a knight goes to f3. The letter is N because K is for the king.", { text: "**N** is the knight. Play **Nf3**." }),
        M("Play Nc6.", AFTER_NF3, ["b8c6"], "Black's knight goes to c6.", "Nc6: Black develops a knight to c6, protecting the e5 pawn.", { text: "You play Black. Play **Nc6**." }),
        M("Play Bc4.", AFTER_NC6, ["f1c4"], "B is the bishop. It goes to c4.", "Bc4 means the bishop goes to c4, looking at f7.", { text: "**B** is the bishop. Play **Bc4**." }),
        C("What does Qh5 mean?", ["A pawn goes to h5", "The king goes to h5", "The queen goes to h5"], 2, "Q is the queen, and h5 is the square. Qh5: the queen goes to h5.", START, { text: "The letter tells you the piece, and the rest is the square." }),
      ],
    },
    {
      id: "c1s6l2",
      title: "Captures, check and mate",
      goal: "Read x, + and # in a move",
      steps: [
        L("Three signs", "An **x** means a capture (Bxf7: the bishop takes on f7), a **+** means check and a **#** means checkmate. For a pawn capture you write its file first: exd5.", "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 2"),
        M("Play Bxf7+.", "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 2", ["c4f7"], "The bishop captures the pawn on f7.", "Bxf7+ means the bishop captures on f7 with check.", { text: "**Bxf7+**: the bishop takes on f7, with check." }),
        M("Play Kxf7.", "rnbqkbnr/pppp1Bpp/8/4p3/4P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 2", ["e8f7"], "The king takes the bishop.", "Kxf7: the king captures the bishop on f7. Nothing protected it.", { text: "You play Black: **Kxf7**. The king takes the bishop." }),
        M("Play exf5.", "k7/8/8/5p2/4P3/8/8/K7 w - - 0 1", ["e4f5"], "The pawn from the e-file captures on f5.", "exf5: the pawn from the e-file takes on f5. For pawn captures, the file the pawn leaves comes first.", { text: "For pawns, write the file they come from: **exf5**." }),
        M("Play Qxf7#.", "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", ["h5f7"], "The queen captures on f7, supported by the bishop.", "Qxf7# is checkmate: the queen takes the f7 pawn, the bishop protects her, and the king has no escape. This is Scholar's mate.", { text: "**#** means checkmate. Play **Qxf7#**." }),
        C("Which move is a rook going to e8 with check, not mate?", ["Re8+", "Re8#", "Rxe8"], 0, "Re8+ is a rook move to e8 with check. # would mean mate, and x would mean a capture.", START, { text: "An x is a capture, a + is check and a # is checkmate." }),
      ],
    },
    {
      id: "c1s6l3",
      title: "Castling and promotion notation",
      goal: "Read O-O, O-O-O and e8=Q",
      steps: [
        L("Special moves", "Castling kingside is written **O-O** and castling queenside **O-O-O**. A promotion adds the new piece after an equals sign: e8=Q means the pawn reaches e8 and becomes a queen.", START),
        M("Play O-O.", "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5", ["e1g1"], "Castle on the short side, toward the h-rook.", "O-O is kingside castling: the king goes to g1 and the rook to f1.", { text: "**O-O** is castling kingside (two letters O, short side). Do it." }),
        M("Play O-O-O.", "r3kb1r/ppp2ppp/2n1bn2/3pp3/3PP3/2N1BN2/PPP2PPP/R2QKB1R b KQkq - 0 7", ["e8c8"], "Castle on the long side, toward the a-rook.", "O-O-O is queenside castling: three letters O, the long side. The king goes to c8 and the rook to d8.", { text: "You play Black. **O-O-O** is castling queenside. The king goes to c8." }),
        M("Play e8=Q.", "6k1/4P3/8/8/8/8/8/K7 w - - 0 1", ["e7e8q"], "Push the pawn and choose a queen.", "e8=Q: the pawn arrives on e8 and promotes to a queen. It also gives check, so you could add a plus sign.", { text: "**e8=Q** means: the pawn reaches e8 and becomes a queen. Do it." }),
        M("Play exd8=Q.", "3rk3/4P3/8/8/8/8/8/4K3 w - - 0 1", ["e7d8q"], "Capture the rook on d8 and choose a queen.", "exd8=Q combines everything: a pawn capture from the e-file, onto d8, promoting to a queen.", { text: "A capture and a promotion together: **exd8=Q**." }),
        C("What does a8=Q mean?", ["A queen moves to a8", "A pawn reaches a8 and becomes a queen", "The queen takes on a8"], 1, "The equals sign shows a promotion: the pawn reached a8 and became a queen.", START, { text: "An equals sign shows a promotion." }),
      ],
    },
    {
      id: "c1s6l4",
      title: "Reading a short game",
      goal: "Follow a whole game, move by move",
      steps: [
        L("A game on paper", "A game is a list of numbered moves: **1. f3 e5** means White played f3, then Black replied e5. Here is the shortest possible game: 1. f3 e5 2. g4 Qh4#.", START),
        M("Play 1. f3.", START, ["f2f3"], "The f-pawn goes one square forward.", "White's first move is f3, a weak move that leaves the king exposed.", { text: "Replay the game. Move 1 for White is **f3**." }),
        M("Play 1... e5.", "rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq - 0 1", ["e7e5"], "Black's e-pawn goes two squares.", "Black replies e5, opening the diagonal toward White's king.", { text: "Black's reply, the second half of move 1, is **e5**." }),
        M("Play 2. g4.", "rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2", ["g2g4"], "The g-pawn goes two squares.", "g4 is a terrible move: it opens the diagonal to the white king completely.", { text: "White's second move is **g4**." }),
        M("Play 2... Qh4#.", "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2", ["d8h4"], "The queen goes along the diagonal to h4.", "Qh4# is checkmate: the queen checks along h4-e1 and White cannot block, capture or escape. This is Fool's mate.", { text: "The punishment: **Qh4#**." }),
        C("Who won this game?", ["White", "It was a draw", "Black"], 2, "Black won by checkmate on move 2. This is the shortest possible game.", "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2", { text: "Look at the last move: who gave the checkmate?" }),
      ],
    },
    {
      id: "c1s6l5",
      title: "Chapter 1 test",
      goal: "Show everything you learned in chapter 1",
      steps: [
        S("Tap every square the bishop can move to.", "k7/8/8/8/5B2/8/8/7K w - - 0 1", ["e5", "d6", "c7", "b8", "g5", "h6", "e3", "d2", "c1", "g3", "h2"], "From f4 the bishop reaches 11 squares on its two diagonals.", "moves:f4", { text: "Mixed test. Bishops stay on diagonals, and the board edge stops them." }),
        S("Tap every square the black knight can move to.", "k7/8/1n6/8/8/8/8/K7 b - - 0 1", ["a4", "c4", "c8", "d5", "d7"], "A knight on b6 has five squares: the sixth, a8, holds its own king.", "moves:b6", { text: "A knight on b6: look for squares that are off the board or taken by its own king.", orientation: "b" }),
        M("Capture the knight with the pawn.", "k7/8/8/3n4/4P3/8/8/K7 w - - 0 1", ["e4d5"], "Pawns capture diagonally.", "The pawn takes on d5, one square forward and to the side.", { text: "Mixed test: no hints on what to do. Take the knight." }),
        M("Castle queenside.", "6k1/5ppp/8/8/8/8/PPP2PPP/R3K3 w Q - 0 1", ["e1c1"], "Move the king two squares toward the a-rook.", "The squares between are empty and the king is safe, so O-O-O is legal.", { text: "Make the move that is written O-O-O." }),
        M("Capture en passant.", "k7/8/8/6pP/8/8/8/7K w - g6 0 1", ["h5g6"], "The black pawn just jumped two squares next to yours.", "The pawn on h5 takes the g5 pawn en passant and lands on g6.", { text: "Black has just played g7 to g5. Find the special capture." }),
        M("Checkmate in one.", "7k/R7/8/8/8/8/8/1R4K1 w - - 0 1", ["b1b8"], "Two rooks make a ladder. Check on the 8th rank.", "Rb8# is checkmate: the rook on a7 covers the 7th rank, and the rook on b8 covers the 8th.", { text: "Two rooks against a king: find the mate." }),
        M("Promote the pawn to a queen.", "6k1/4P3/8/8/8/8/8/K7 w - - 0 1", ["e7e8q"], "Push the pawn and choose a queen.", "The pawn reaches the last rank and becomes a queen with check.", { text: "Write it as e8=Q, then play it." }),
        C("How is 'knight takes on e5, with check' written?", ["Nxe5+", "Ne5+", "Nxe5#"], 0, "N for the knight, x for the capture, e5 for the square and + for check.", START, { text: "Piece letter, then x for a capture, then the square, then the sign for check." }),
        S("Tap every light square on the 3rd rank.", KINGS, ["b3", "d3", "f3", "h3"], "On rank 3, b = 2 gives 2 + 3 = 5, odd, so light. The same for d, f and h.", null, { text: "Use the trick: letter to number plus the rank. Odd means light.", orientation: "b" }),
      ],
    },
  ],
};
