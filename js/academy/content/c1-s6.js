// Chapter 1, section 6: Reading and writing moves, then the chapter test.
export default {
  "id": "c1s6",
  "title": "Reading and writing moves",
  "blurb": "Chess notation, and the chapter test.",
  "lessons": [
    {
      "id": "c1s6l1",
      "title": "Piece letters",
      "goal": "Read and play moves like e4, Nf3 and Bc4",
      "steps": [
        {
          "type": "squares",
          "say": "Moves use piece letters. Tap the piece whose letter is Q.",
          "prompt": "Tap the piece whose letter is Q.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d1"
          ],
          "explain": "Q is the queen, and she starts on d1.",
          "text": "Moves are written with a **letter for the piece** and the square it goes to: K king, Q queen, R rook, B bishop, N knight (the king already took K). Pawns have no letter, so a pawn move is just a square: e4.",
          "done": "Yes! Q is the queen. K king, R rook, B bishop, N knight, and pawns have no letter."
        },
        {
          "type": "move",
          "say": "No letter means a pawn. Play e4.",
          "prompt": "Play e4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "hint": "No letter means a pawn: the pawn goes to e4.",
          "explain": "e4 means a pawn moves to e4. Pawn moves have no letter.",
          "text": "Pawn moves are written with the square only. Play **e4**.",
          "done": "Right. e4 means a pawn goes to e4."
        },
        {
          "type": "move",
          "say": "You are Black. Play the pawn move e5.",
          "prompt": "Play e5.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "e7e5"
          ],
          "hint": "Black's e-pawn goes to e5.",
          "explain": "e5 is a pawn move, the answer to e4.",
          "text": "You play Black. Play **e5**.",
          "done": "Nice one. e5 is a pawn move, the answer to e4."
        },
        {
          "type": "move",
          "say": "N is the knight. Play Nf3.",
          "prompt": "Play Nf3.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "hint": "N is the knight. It goes to f3.",
          "explain": "Nf3 means a knight goes to f3. The letter is N because K is for the king.",
          "text": "**N** is the knight. Play **Nf3**.",
          "done": "Exactly. Nf3: a knight goes to f3. It is N because K is the king."
        },
        {
          "type": "move",
          "say": "You are Black. Play Nc6.",
          "prompt": "Play Nc6.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "b8c6"
          ],
          "hint": "Black's knight goes to c6.",
          "explain": "Nc6: Black develops a knight to c6, protecting the e5 pawn.",
          "text": "You play Black. Play **Nc6**.",
          "done": "That's it. Nc6 develops a knight and protects the e5 pawn."
        },
        {
          "type": "move",
          "say": "B is the bishop. Play Bc4.",
          "prompt": "Play Bc4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4"
          ],
          "hint": "B is the bishop. It goes to c4.",
          "explain": "Bc4 means the bishop goes to c4, looking at f7.",
          "text": "**B** is the bishop. Play **Bc4**.",
          "done": "Spot on. Bc4 puts the bishop on c4, eyeing f7."
        },
        {
          "type": "move",
          "say": "Qh5: the letter Q says which piece goes. Play it.",
          "prompt": "Play Qh5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "d1h5"
          ],
          "hint": "Q is the queen. It goes to h5.",
          "explain": "Q is the queen and h5 is the square, so Qh5 means the queen goes to h5.",
          "done": "Yes! Q is the queen and h5 is the square. Qh5: the queen goes to h5."
        }
      ]
    },
    {
      "id": "c1s6l2",
      "title": "Captures, check and mate",
      "goal": "Read x, + and # in a move",
      "steps": [
        {
          "type": "squares",
          "say": "Bxf7: x means capture. Tap the piece the bishop takes.",
          "prompt": "Bxf7: tap the piece the bishop captures.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 2",
          "targets": [
            "f7"
          ],
          "explain": "An x means a capture, a + means check and a # means checkmate. In Bxf7 the bishop takes the pawn on f7.",
          "done": "Yes! x is a capture, + is check, # is mate. Bxf7 takes the pawn on f7."
        },
        {
          "type": "move",
          "say": "Play Bxf7+: the bishop takes on f7, with check.",
          "prompt": "Play Bxf7+.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 0 2",
          "line": [
            "c4f7"
          ],
          "hint": "The bishop captures the pawn on f7.",
          "explain": "Bxf7+ means the bishop captures on f7 with check.",
          "text": "**Bxf7+**: the bishop takes on f7, with check.",
          "done": "Right. Bxf7+ is a capture on f7 that also gives check."
        },
        {
          "type": "move",
          "say": "You are Black. Play Kxf7: the king takes the bishop.",
          "prompt": "Play Kxf7.",
          "fen": "rnbqkbnr/pppp1Bpp/8/4p3/4P3/8/PPPP1PPP/RNBQK1NR b KQkq - 0 2",
          "line": [
            "e8f7"
          ],
          "hint": "The king takes the bishop.",
          "explain": "Kxf7: the king captures the bishop on f7. Nothing protected it.",
          "text": "You play Black: **Kxf7**. The king takes the bishop.",
          "done": "Nice one. Kxf7: the king captures the unprotected bishop."
        },
        {
          "type": "move",
          "say": "Pawn captures start with the file. Play exf5.",
          "prompt": "Play exf5.",
          "fen": "k7/8/8/5p2/4P3/8/8/K7 w - - 0 1",
          "line": [
            "e4f5"
          ],
          "hint": "The pawn from the e-file captures on f5.",
          "explain": "exf5: the pawn from the e-file takes on f5. For pawn captures, the file the pawn leaves comes first.",
          "text": "For pawns, write the file they come from: **exf5**.",
          "done": "Exactly. exf5: the pawn from the e-file takes on f5."
        },
        {
          "type": "move",
          "say": "# means checkmate. Play Qxf7#.",
          "prompt": "Play Qxf7#.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
          "line": [
            "h5f7"
          ],
          "hint": "The queen captures on f7, supported by the bishop.",
          "explain": "Qxf7# is checkmate: the queen takes the f7 pawn, the bishop protects her, and the king has no escape. This is Scholar's mate.",
          "text": "**#** means checkmate. Play **Qxf7#**.",
          "done": "Beautiful. The queen takes f7, the bishop protects her, no escape. Scholar's mate."
        },
        {
          "type": "move",
          "say": "Play Re8+: rook to e8 with check.",
          "prompt": "Play Re8+.",
          "fen": "7k/6p1/8/8/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e1e8"
          ],
          "hint": "The rook goes to e8 and checks the king.",
          "explain": "Re8+ is a rook move to e8 with check. # would mean checkmate, and x would mean a capture.",
          "done": "Yes! Re8+ is check. A # would mean mate, and an x a capture."
        }
      ]
    },
    {
      "id": "c1s6l3",
      "title": "Castling and promotion notation",
      "goal": "Read O-O, O-O-O and e8=Q",
      "steps": [
        {
          "type": "squares",
          "say": "O-O is castling short. Tap the two pieces it moves.",
          "prompt": "O-O is castling kingside. Tap the king and the rook it moves.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
          "targets": [
            "e1",
            "h1"
          ],
          "explain": "Castling kingside is written O-O. It moves the king and the h-rook. Queenside is O-O-O.",
          "done": "Yes! O-O is kingside castling, O-O-O is queenside. Next up, castle for real."
        },
        {
          "type": "move",
          "say": "Play O-O: castle kingside, the short side.",
          "prompt": "Play O-O.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "e1g1"
          ],
          "hint": "Castle on the short side, toward the h-rook.",
          "explain": "O-O is kingside castling: the king goes to g1 and the rook to f1.",
          "text": "**O-O** is castling kingside (two letters O, short side). Do it.",
          "done": "Right. The king goes to g1 and the rook to f1."
        },
        {
          "type": "move",
          "say": "You are Black. Play O-O-O: castle queenside, the long side.",
          "prompt": "Play O-O-O.",
          "fen": "r3kb1r/ppp2ppp/2n1bn2/3pp3/3PP3/2N1BN2/PPP2PPP/R2QKB1R b KQkq - 0 7",
          "line": [
            "e8c8"
          ],
          "hint": "Castle on the long side, toward the a-rook.",
          "explain": "O-O-O is queenside castling: three letters O, the long side. The king goes to c8 and the rook to d8.",
          "text": "You play Black. **O-O-O** is castling queenside. The king goes to c8.",
          "done": "Exactly. Three Os, the long side. King to c8, rook to d8."
        },
        {
          "type": "move",
          "say": "Play e8=Q: push the pawn and make a queen.",
          "prompt": "Play e8=Q.",
          "fen": "6k1/4P3/8/8/8/8/8/K7 w - - 0 1",
          "line": [
            "e7e8q"
          ],
          "hint": "Push the pawn and choose a queen.",
          "explain": "e8=Q: the pawn arrives on e8 and promotes to a queen. It also gives check, so you could add a plus sign.",
          "text": "**e8=Q** means: the pawn reaches e8 and becomes a queen. Do it.",
          "done": "Nice one. The equals sign shows promotion: the pawn becomes a queen."
        },
        {
          "type": "move",
          "say": "Play exd8=Q: capture and promote in one move.",
          "prompt": "Play exd8=Q.",
          "fen": "3rk3/4P3/8/8/8/8/8/4K3 w - - 0 1",
          "line": [
            "e7d8q"
          ],
          "hint": "Capture the rook on d8 and choose a queen.",
          "explain": "exd8=Q combines everything: a pawn capture from the e-file, onto d8, promoting to a queen.",
          "text": "A capture and a promotion together: **exd8=Q**.",
          "done": "Spot on. Pawn capture from the e-file, onto d8, becoming a queen."
        },
        {
          "type": "move",
          "say": "You are Black. Play a1=Q: reach a1 and become a queen.",
          "prompt": "Play a1=Q.",
          "fen": "8/8/8/8/8/6k1/p7/6K1 b - - 0 1",
          "line": [
            "a2a1q"
          ],
          "hint": "Push the pawn and choose a queen.",
          "explain": "The equals sign shows a promotion: the pawn reaches a1 and becomes a queen.",
          "done": "Yes! The equals sign shows a promotion: the pawn became a queen on a1."
        }
      ]
    },
    {
      "id": "c1s6l4",
      "title": "Reading a short game",
      "goal": "Follow a whole game, move by move",
      "steps": [
        {
          "type": "squares",
          "say": "Games are numbered. In 1. f3, tap the pawn that moves.",
          "prompt": "1. f3 is White's first move. Tap the pawn that moves.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "f2"
          ],
          "explain": "A game is a list of numbered moves: 1. f3 e5 means White played f3, then Black replied e5.",
          "done": "Yes! A game is a list of numbered moves. Next we replay the shortest game."
        },
        {
          "type": "move",
          "say": "Replay the shortest game. Move 1 for White: f3.",
          "prompt": "Play 1. f3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "f2f3"
          ],
          "hint": "The f-pawn goes one square forward.",
          "explain": "White's first move is f3, a weak move that leaves the king exposed.",
          "text": "Replay the game. Move 1 for White is **f3**.",
          "done": "Right. A weak move that leaves the king exposed."
        },
        {
          "type": "move",
          "say": "Black replies 1... e5. Play it.",
          "prompt": "Play 1... e5.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/5P2/PPPPP1PP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "e7e5"
          ],
          "hint": "Black's e-pawn goes two squares.",
          "explain": "Black replies e5, opening the diagonal toward White's king.",
          "text": "Black's reply, the second half of move 1, is **e5**.",
          "done": "Exactly. e5 opens the diagonal toward White's king."
        },
        {
          "type": "move",
          "say": "White's second move is g4. Play it.",
          "prompt": "Play 2. g4.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g2g4"
          ],
          "hint": "The g-pawn goes two squares.",
          "explain": "g4 is a terrible move: it opens the diagonal to the white king completely.",
          "text": "White's second move is **g4**.",
          "done": "Ouch. g4 opens the diagonal to the king completely."
        },
        {
          "type": "move",
          "say": "Now punish it: 2... Qh4#!",
          "prompt": "Play 2... Qh4#.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
          "line": [
            "d8h4"
          ],
          "hint": "The queen goes along the diagonal to h4.",
          "explain": "Qh4# is checkmate: the queen checks along h4-e1 and White cannot block, capture or escape. This is Fool's mate.",
          "text": "The punishment: **Qh4#**.",
          "done": "Beautiful. The queen checks along h4 to e1 and nothing stops her. Fool's mate."
        },
        {
          "type": "squares",
          "say": "Black played Qh4#. Tap the king that was checkmated.",
          "prompt": "Black just played Qh4#. Tap the checkmated king.",
          "fen": "rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3",
          "targets": [
            "e1"
          ],
          "explain": "White's king is checkmated, so Black won on move 2. This is the shortest possible game.",
          "done": "Yes! White's king is mated, so Black wins. The shortest game possible."
        }
      ]
    },
    {
      "id": "c1s6l5",
      "title": "Chapter 1 test",
      "goal": "Show everything you learned in chapter 1",
      "steps": [
        {
          "type": "squares",
          "say": "Tap every square the bishop can reach.",
          "prompt": "Tap every square the bishop can move to.",
          "fen": "k7/8/8/8/5B2/8/8/7K w - - 0 1",
          "targets": [
            "e5",
            "d6",
            "c7",
            "b8",
            "g5",
            "h6",
            "e3",
            "d2",
            "c1",
            "g3",
            "h2"
          ],
          "explain": "From f4 the bishop reaches 11 squares on its two diagonals.",
          "rule": "moves:f4",
          "text": "Mixed test. Bishops stay on diagonals, and the board edge stops them.",
          "done": "Right. From f4 the bishop reaches 11 squares on its two diagonals."
        },
        {
          "type": "squares",
          "say": "Black to play. Tap every square the knight can jump to.",
          "prompt": "Tap every square the black knight can move to.",
          "fen": "k7/8/1n6/8/8/8/8/K7 b - - 0 1",
          "targets": [
            "a4",
            "c4",
            "c8",
            "d5",
            "d7"
          ],
          "explain": "A knight on b6 has five squares: the sixth, a8, holds its own king.",
          "rule": "moves:b6",
          "text": "A knight on b6: look for squares that are off the board or taken by its own king.",
          "orientation": "b",
          "done": "Spot on. Five squares: a8 holds its own king."
        },
        {
          "type": "move",
          "say": "Capture the knight with the pawn.",
          "prompt": "Capture the knight with the pawn.",
          "fen": "k7/8/8/3n4/4P3/8/8/K7 w - - 0 1",
          "line": [
            "e4d5"
          ],
          "hint": "Pawns capture diagonally.",
          "explain": "The pawn takes on d5, one square forward and to the side.",
          "text": "Mixed test: no hints on what to do. Take the knight.",
          "done": "Yes! Pawns capture one square diagonally forward."
        },
        {
          "type": "move",
          "say": "Castle queenside. That is O-O-O on paper.",
          "prompt": "Castle queenside.",
          "fen": "6k1/5ppp/8/8/8/8/PPP2PPP/R3K3 w Q - 0 1",
          "line": [
            "e1c1"
          ],
          "hint": "Move the king two squares toward the a-rook.",
          "explain": "The squares between are empty and the king is safe, so O-O-O is legal.",
          "text": "Make the move that is written O-O-O.",
          "done": "Exactly. The squares between are empty and the king is safe."
        },
        {
          "type": "move",
          "say": "Black just played g5. Capture en passant!",
          "prompt": "Capture en passant.",
          "fen": "k7/8/8/6pP/8/8/8/7K w - g6 0 1",
          "line": [
            "h5g6"
          ],
          "hint": "The black pawn just jumped two squares next to yours.",
          "explain": "The pawn on h5 takes the g5 pawn en passant and lands on g6.",
          "text": "Black has just played g7 to g5. Find the special capture.",
          "done": "Nice one. The pawn takes g5 in passing and lands on g6."
        },
        {
          "type": "move",
          "say": "Two rooks against a king. Find the mate.",
          "prompt": "Checkmate in one.",
          "fen": "7k/R7/8/8/8/8/8/1R4K1 w - - 0 1",
          "line": [
            "b1b8"
          ],
          "hint": "Two rooks make a ladder. Check on the 8th rank.",
          "explain": "Rb8# is checkmate: the rook on a7 covers the 7th rank, and the rook on b8 covers the 8th.",
          "text": "Two rooks against a king: find the mate.",
          "done": "Beautiful. Rb8# works as a ladder: one rook covers rank 7, the other rank 8."
        },
        {
          "type": "move",
          "say": "Promote with e8=Q. Make a queen.",
          "prompt": "Promote the pawn to a queen.",
          "fen": "6k1/4P3/8/8/8/8/8/K7 w - - 0 1",
          "line": [
            "e7e8q"
          ],
          "hint": "Push the pawn and choose a queen.",
          "explain": "The pawn reaches the last rank and becomes a queen with check.",
          "text": "Write it as e8=Q, then play it.",
          "done": "That's it. The pawn reaches the last rank and becomes a queen."
        },
        {
          "type": "move",
          "say": "Knight takes on e5, with check. Play Nxe5+.",
          "prompt": "Play Nxe5+.",
          "fen": "8/8/6k1/4p3/2N5/8/8/K7 w - - 0 1",
          "line": [
            "c4e5"
          ],
          "hint": "The knight captures the pawn on e5.",
          "explain": "N for the knight, x for the capture, e5 for the square and + for check.",
          "done": "Yes! N for knight, x for capture, e5 for the square and + for check."
        },
        {
          "type": "squares",
          "say": "Tap every light square on the 3rd rank.",
          "prompt": "Tap every light square on the 3rd rank.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "b3",
            "d3",
            "f3",
            "h3"
          ],
          "explain": "On rank 3, b = 2 gives 2 + 3 = 5, odd, so light. The same for d, f and h.",
          "text": "Use the trick: letter to number plus the rank. Odd means light.",
          "orientation": "b",
          "done": "Right. b3, d3, f3 and h3 are light: add letter number and rank, odd means light."
        }
      ]
    }
  ]
};
