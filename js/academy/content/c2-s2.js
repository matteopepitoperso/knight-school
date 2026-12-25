// Chapter 2, section 2: The back rank. See docs/ACADEMY.md.
export default {
  "id": "c2s2",
  "title": "The back rank",
  "blurb": "Kings trapped on the edge by their own pawns.",
  "lessons": [
    {
      "id": "c2s2l1",
      "title": "The back rank mate",
      "goal": "Mate a king trapped behind its own pawns",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Back rank mate: the king is boxed in by its own pawns. Find it!",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. The pawns on f7, g7 and h7 block the king's own escape squares, and nothing can block.",
          "text": "A back rank mate: the king is boxed in by its own pawns. Find the rook move.",
          "done": "Yes! Ra8 checks, and the pawns on f7, g7 and h7 block the king's own escape."
        },
        {
          "type": "move",
          "say": "Black to play. Same mate against the white king.",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "r3k3/8/8/8/8/8/5PPP/6K1 b - - 0 1",
          "line": [
            "a8a1"
          ],
          "hint": "Slide the rook to the first rank.",
          "explain": "Ra1 checks along the first rank. White's own pawns take away f2, g2 and h2.",
          "text": "The same mate against the white king. The pawns on f2, g2 and h2 trap it.",
          "done": "Exactly. Ra1 checks along the first rank, and White's own pawns take away f2, g2 and h2."
        },
        {
          "type": "move",
          "say": "The queen can give a back rank mate too.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5ppp/8/8/8/8/8/3Q2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Which square on the eighth rank is free?",
          "explain": "Qd8 checks along the eighth rank. The king cannot take the queen and cannot step off the rank.",
          "text": "The queen can deliver a back rank mate too.",
          "done": "Nice one. Qd8 checks along the eighth rank. The king cannot take her or step off the rank."
        },
        {
          "type": "move",
          "say": "Capture with check. Is the rook on e8 protected?",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
          "line": [
            "e1e8"
          ],
          "hint": "Take the rook on e8.",
          "explain": "Rxe8 captures the rook with check. Nothing can recapture or block, and the pawns trap the king.",
          "text": "Capture with check. Is the rook on e8 protected?",
          "done": "Spot on. Rxe8 takes with check, nothing recaptures, and the pawns trap the king."
        },
        {
          "type": "squares",
          "say": "White played Ra8+. Where can the king go? Tap the square.",
          "prompt": "After Ra8+, tap the square the king can go to.",
          "fen": "R5k1/5pp1/7p/8/8/8/8/4K3 b - - 0 1",
          "rule": "moves:g8",
          "targets": [
            "h7"
          ],
          "explain": "Black's h-pawn moved to h6, which gave the king a square on h7. That escape square is called luft.",
          "done": "Right. Black's h-pawn moved to h6, giving the king h7. That escape square is called luft."
        },
        {
          "type": "move",
          "say": "A real game. Is the king boxed in? Take the rook with check.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Now in a real game position. Look at the king: is it boxed in on the back rank?",
          "fen": "3r1k1N/p3n1q1/np5p/5p2/5p2/P5P1/1P3P1P/3RK2b w - - 0 25",
          "line": [
            "d1d8"
          ],
          "hint": "The rook on d8 is not protected. Take it.",
          "explain": "Rxd8+ takes a rook that nothing protects. Black's own knight and queen fill e7 and g7, your knight on h8 covers f7, and e8 is on the rook's line.",
          "done": "Yes! Rxd8+ takes an unprotected rook, and Black's own pieces and your knight on h8 close every exit."
        },
        {
          "type": "move",
          "say": "Black to play. Same pattern against the white king.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Same pattern against the white king. Which square next to the rook does your bishop guard?",
          "fen": "2kr4/ppp1b2B/8/4Q3/6b1/8/PPP2PPP/R1BNK2R b KQ - 0 16",
          "line": [
            "d8d1"
          ],
          "hint": "Take the knight on d1 with the rook.",
          "explain": "Rxd1+ takes the knight and the bishop on g4 guards the rook, so the king cannot recapture. The rook covers d2, the bishop covers e2, f1 is on the rook's line, and White's own pawn fills f2.",
          "done": "Beautiful. Rxd1+ is guarded by the bishop on g4, so the king cannot recapture. Mate."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1200
        }
      ]
    },
    {
      "id": "c2s2l2",
      "title": "Make luft",
      "goal": "Give your king air before it is mated",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black threatens Rd1 mate. Make luft: give your king air!",
          "prompt": "Black threatens Rd1 mate. Make luft for your king.",
          "text": "Luft is German for air: a square for the king to breathe. Push one pawn in front of your king.",
          "fen": "3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "h2h3"
          ],
          "alt": [
            "g2g3",
            "f2f3",
            "g2g4",
            "f2f4",
            "h2h4"
          ],
          "check": "legal",
          "hint": "Move a pawn in front of the king by one or two squares.",
          "explain": "h3 gives the king the h2 square. Now Rd1+ is answered by Kh2. Any of the pawn moves in front of the king would also do.",
          "done": "Yes! h3 gives the king the h2 square. Now Rd1+ is answered by Kh2."
        },
        {
          "type": "move",
          "say": "Black to play. White threatens mate. Make luft!",
          "prompt": "White threatens a back rank mate. Make luft.",
          "text": "Now you are Black. Your king needs a square too.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 b - - 0 1",
          "line": [
            "h7h6"
          ],
          "alt": [
            "g7g6",
            "f7f6",
            "h7h5",
            "g7g5",
            "f7f5"
          ],
          "check": "legal",
          "hint": "Move a pawn in front of the king.",
          "explain": "h6 gives the king the h7 square, so Rd8+ is no longer mate. Luft is cheap insurance.",
          "done": "Exactly. h6 gives the king h7, so Rd8+ is no longer mate. Luft is cheap insurance."
        },
        {
          "type": "move",
          "say": "Black has made luft, but your bishop covers h7. Mate!",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5pp1/7p/8/8/8/2B5/R3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "The escape square h7 is watched by your bishop.",
          "explain": "Ra8 checks along the eighth rank and the bishop on c2 covers h7, so the luft square is useless.",
          "text": "Black made luft with h6, but your bishop covers h7. Find the mate.",
          "done": "Spot on. Ra8 checks, and the bishop on c2 covers h7, so the luft square is useless."
        },
        {
          "type": "move",
          "say": "Both back ranks are weak, and you move first.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Can you capture a piece with check?",
          "explain": "Rxa8 captures the rook with check and the king, boxed in by its own pawns, has no escape.",
          "text": "Both sides have a weak back rank. You move first.",
          "done": "Nice one. Rxa8+ takes the rook with check, and the king has no escape."
        },
        {
          "type": "squares",
          "say": "White is in check. Tap the only square the king can go to.",
          "prompt": "White is in check. Tap the only square the king can go to.",
          "text": "Thanks to the pawn move h3, the king has air.",
          "fen": "6k1/5ppp/8/8/8/7P/5PP1/3r2K1 w - - 0 1",
          "targets": [
            "h2"
          ],
          "rule": "moves:g1",
          "explain": "The rook covers f1 and h1, and the pawns block f2 and g2. The luft square h2 saves the king.",
          "done": "Right. The rook covers f1 and h1 and the pawns block f2 and g2. The luft square h2 saves the king."
        },
        {
          "type": "move",
          "say": "White threatens Ra8 mate. Make luft with a pawn.",
          "prompt": "White threatens Ra8 mate. Make luft.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 b - - 0 1",
          "line": [
            "h7h6"
          ],
          "alt": [
            "g7g6",
            "f7f6",
            "h7h5",
            "g7g5",
            "f7f5"
          ],
          "hint": "Move a pawn in front of the king.",
          "explain": "h6 gives the king h7. Kh8 stays on the back rank and Ra8 would still be mate, and a6 does nothing.",
          "done": "That's it. h6 gives the king h7. Kh8 would stay on the back rank and Ra8 would still be mate."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s2l3",
      "title": "Remove the guard",
      "goal": "Sacrifice to open the back rank",
      "themes": [
        "backRankMate",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Mate in two. Sacrifice to open the back rank!",
          "prompt": "Black to play. Mate in two.",
          "text": "Black has a sacrifice that tears open White's back rank. Find it.",
          "fen": "5r2/pQ3Rpk/3p4/8/8/8/4q1PP/5R1K b - - 0 28",
          "line": [
            "e2f1",
            "f7f1",
            "f8f1"
          ],
          "hint": "Which sacrifice with check forces White's rook to leave the f-file?",
          "explain": "Qxf1+ forces the rook on f7 to recapture, which opens the f-file. Your rook on f8 then takes on f1 with check, and White's pawns on g2 and h2 trap the king.",
          "done": "Yes! Qxf1+ forces Rxf1, then your rook takes on f1 with check. The g2 and h2 pawns trap the king."
        },
        {
          "type": "move",
          "say": "White to play. Mate in two. Force their rook off the back rank.",
          "prompt": "White to play. Mate in two.",
          "text": "The enemy rook guards the back rank. Lure it away or take it.",
          "fen": "1k6/ppp5/1q6/4Q3/5Pp1/4r3/2K5/8 w - - 0 42",
          "line": [
            "e5h8",
            "e3e8",
            "h8e8"
          ],
          "hint": "Check on the eighth rank and see which piece has to block.",
          "explain": "Qh8+ forces the rook on e3 to block on e8, and then Qxe8+ takes it. The pawns on a7, b7 and c7 fence the king in on b8.",
          "done": "Exactly. Qh8+ forces the rook to block on e8, then Qxe8+ takes it. The pawns fence the king in."
        },
        {
          "type": "move",
          "say": "Mate in two. Sacrifice a rook to drag the king onto f8.",
          "prompt": "White to play. Mate in two.",
          "text": "A rook sacrifice pulls the king off its square.",
          "fen": "R4nk1/5ppp/8/3Q4/8/p7/5PKP/2q5 w - - 0 33",
          "line": [
            "a8f8",
            "g8f8",
            "d5d8"
          ],
          "hint": "Give up the rook on f8 to pull the king onto that square.",
          "explain": "Rxf8+ makes the king recapture, which drags it from g8 to f8. Then Qd8+ covers e7 and e8, the pawns on f7 and g7 close the other squares, and g8 is on the queen's line.",
          "done": "Beautiful. Rxf8+ pulls the king to f8, then Qd8+ is mate. The pawns close every other square."
        },
        {
          "type": "move",
          "say": "Mate in two. Attack the rook that guards the back rank.",
          "prompt": "White to play. Mate in two.",
          "text": "Attack the rook that guards the back rank.",
          "fen": "r5k1/5rpp/p7/1p6/8/5Q2/q5PP/5R1K w - - 0 30",
          "line": [
            "f3a8",
            "f7f8",
            "a8f8"
          ],
          "hint": "Take the rook on a8 with check and see how Black must answer.",
          "explain": "Qxa8+ wins the rook that guarded the back rank, and Rf8 is the only block. Then Qxf8+ is protected by your rook on f1, so the king cannot recapture, and its own pawns fill g7 and h7.",
          "done": "Spot on. Qxa8+ wins the rook, and after Rf8 you play Qxf8+, guarded by your rook. Mate."
        },
        {
          "type": "move",
          "say": "Black to play. Mate in two. Take with check and force a block.",
          "prompt": "Black to play. Mate in two.",
          "text": "A queen sacrifice can drag a defender onto the back rank. Which capture is check and forces a block?",
          "fen": "3R1r1k/1p2QBqp/2b5/2P5/1P2p3/P3P3/5PPP/R5K1 b - - 4 30",
          "line": [
            "g7a1",
            "d8d1",
            "a1d1"
          ],
          "hint": "Take the rook on a1 with check.",
          "explain": "Qxa1+ forces the other rook to block on d1, and then Qxd1+ takes it. The pawns on f2, g2 and h2 leave the king only f1 and h1, and both are on the queen's line.",
          "done": "Nice one. Qxa1+ forces Rd1, then Qxd1+ mates. Only f1 and h1 are free, and both are on the queen's line."
        },
        {
          "type": "move",
          "say": "Black to play. Mate in two. Trade your queen for the guard.",
          "prompt": "Black to play. Mate in two.",
          "text": "Trade your queen for the rook, then use the other rook. Which capture checks first?",
          "fen": "r3r1k1/ppp3pp/2p2B2/8/2PP2Q1/2q5/P1P1RPPP/4R1K1 b - - 0 18",
          "line": [
            "c3e1",
            "e2e1",
            "e8e1"
          ],
          "hint": "Take the rook on e1 with your queen.",
          "explain": "Qxe1+ forces Rxe1, which pulls White's rook onto e1. Your rook on e8 then takes it with check, and the pawns on f2, g2 and h2 trap the king.",
          "done": "That's it. Qxe1+ drags their rook onto e1, then Rxe1+ is mate against the pawns on f2, g2 and h2."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1400
        }
      ]
    },
    {
      "id": "c2s2l4",
      "title": "Back rank in real games",
      "goal": "Spot back rank mates in busier positions",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "White's rook on f1 guards the back rank. Take it with check.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "White's rook on f1 is the only guard of the first rank. Take it with check.",
          "fen": "5r2/pQ4pk/3p4/8/8/8/6PP/5R1K b - - 0 29",
          "line": [
            "f8f1"
          ],
          "hint": "Capture the rook on f1.",
          "explain": "Rxf1+ removes White's only guard of the back rank. The pawns on g2 and h2 box the king in, g1 is on the rook's line, and nothing can recapture on f1.",
          "done": "Yes! Rxf1+ removes the only guard, and the g2 and h2 pawns box the king in."
        },
        {
          "type": "move",
          "say": "Black to play. Which queen move checks along the first rank?",
          "prompt": "Black to play. Checkmate in one.",
          "text": "The white king is walled in by its own pawns. Which queen move checks along the first rank?",
          "fen": "7k/ppp3p1/5BQp/8/8/1P6/P2q1PPP/5K2 b - - 0 28",
          "line": [
            "d2d1"
          ],
          "hint": "Slide the queen to the first rank.",
          "explain": "Qd1+ checks along the first rank. White's pawns fill f2 and g2, the queen covers e1 and e2, g1 is on her line, and the white queen and bishop are too far away to capture or block.",
          "done": "Right. Qd1+ checks, White's pawns fill f2 and g2, and nothing can capture or block."
        },
        {
          "type": "move",
          "say": "Find the check on the eighth rank. The king is stuck.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Black's king is stuck behind its own queen and pawn. Find the check on the eighth rank.",
          "fen": "5k1r/p1pQ1pq1/2B1p3/4b1pp/2P5/4P1P1/P4P1P/1r3RK1 w - - 1 21",
          "line": [
            "d7d8"
          ],
          "hint": "Your queen can slide to d8.",
          "explain": "Qd8+ checks along the eighth rank, and the bishop on c6 guards e8 too. Black's queen and pawn fill g7 and f7, and the rook on h8 is cut off by its own king.",
          "alt": [
            "d7e8"
          ],
          "done": "Exactly. Qd8+ checks, and the bishop on c6 guards e8 too. Black's queen and pawn block the king."
        },
        {
          "type": "move",
          "say": "Two pawns wall in the king. Check along the back rank.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Two pawns wall in the black king. Which rook move gives check along the back rank?",
          "fen": "4b2k/p1q3pp/2p5/2pp4/5R1P/1P4P1/PB4P1/6K1 w - - 0 24",
          "line": [
            "f4f8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Rf8+ checks along the back rank, and the bishop on e8 cannot capture it because bishops move on diagonals. The pawns on g7 and h7 fill the king's squares, and g8 is covered by the rook.",
          "done": "Nice one. Rf8+ cannot be taken by the bishop on e8, because bishops move on diagonals. Mate."
        },
        {
          "type": "move",
          "say": "Step your queen to the corner with check.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Black's own pawn shields your queen from Black's queen. Where does she check from?",
          "fen": "r4k2/3n1ppQ/b4q2/3p4/p2p4/P6P/1PB2P2/1NK1R3 w - - 2 25",
          "line": [
            "h7h8"
          ],
          "hint": "The queen on h7 can step to the corner.",
          "explain": "Qh8+ checks along the eighth rank, and Black's pawn on g7 stops the queen on f6 from taking her. The rook on e1 covers e7 and e8, and the pawns on f7 and g7 fill the rest.",
          "done": "Spot on. Qh8+ checks, Black's g7 pawn stops the queen on f6 from taking, and the pawns seal the king in."
        },
        {
          "type": "move",
          "say": "Black to play. Put the queen next to the king, guarded.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Your queen can step next to the king if a piece protects her. Which of your pieces watches g1?",
          "fen": "1r3rk1/pPp2pp1/1b6/4p1N1/8/6P1/PPQB1q1P/R4B1K b - - 1 19",
          "line": [
            "f2g1"
          ],
          "hint": "Move the queen to g1.",
          "explain": "Qg1+ is guarded by the bishop on b6, so the king cannot take her. White's own bishop on f1 blocks the rook on a1, the pawn on h2 fills that square, and the queen covers g2.",
          "done": "Beautiful. Qg1+ is guarded by the bishop on b6, so the king cannot take her. Mate."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s2l5",
      "title": "Back rank: test",
      "goal": "Mixed back rank mates",
      "themes": [
        "backRankMate",
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Your queen is next to the king. Capture with check!",
          "prompt": "White to play. Checkmate in one.",
          "text": "Your queen already sits next to the king. Which capture gives check and ends the game?",
          "fen": "5r1k/1p6/p1p3Qp/P3p1b1/3pP3/1N1P3P/q1P3P1/5RK1 w - - 4 28",
          "line": [
            "f1f8"
          ],
          "hint": "Take the rook on f8.",
          "explain": "Rxf8+ takes the rook that guarded the back rank. Your queen on g6 covers g7, h7 and g8, so the king has no square, and nothing can recapture.",
          "done": "Yes! Rxf8+ takes the guard rook, and your queen covers the squares around the king."
        },
        {
          "type": "move",
          "say": "Black to play. Take the rook that guards the back rank.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Take the rook that guards the back rank. Can anything of White's recapture?",
          "fen": "8/5pkp/8/5b2/3b1Q2/1P1P1BPq/P3P2P/5R1K b - - 6 34",
          "line": [
            "h3f1"
          ],
          "hint": "Capture the rook on f1 with your queen.",
          "explain": "Qxf1+ takes the rook with check. White's bishop on f3 blocks the queen on f4 from recapturing, the pawn on h2 fills that square, and the queen covers g1 and g2.",
          "done": "That's it. Qxf1+ takes with check, and White's bishop on f3 stops the other queen from recapturing."
        },
        {
          "type": "move",
          "say": "Mate in two. Which bishop move uncovers a check?",
          "prompt": "White to play. Mate in two.",
          "text": "Your bishop can open the line for your rook. Which bishop move is a discovered check?",
          "fen": "RB4k1/p2r1ppp/1p6/8/1b6/6P1/5P1P/6K1 w - - 0 31",
          "line": [
            "b8d6",
            "d7d8",
            "a8d8"
          ],
          "hint": "Move the bishop off b8 with check from the rook.",
          "explain": "Bd6 uncovers the rook on a8, a discovered check, so Black must block with Rd8. Then Rxd8+ mates: the bishop on d6 covers f8 and Black's pawns fill f7, g7 and h7.",
          "done": "Right. Bd6 is a discovered check, Black must block with Rd8, and Rxd8+ is mate."
        },
        {
          "type": "move",
          "say": "Mate in two. Sacrifice the queen to pull the rook away.",
          "prompt": "White to play. Mate in two.",
          "text": "Sacrifice the queen to pull a defender away from its post. Which check forces the rook to take?",
          "fen": "1Rr3k1/5ppp/3Qp3/p2p4/3P4/2q1P2P/5PP1/6K1 w - - 2 30",
          "line": [
            "d6d8",
            "c8d8",
            "b8d8"
          ],
          "hint": "Put the queen on d8 with check.",
          "explain": "Qd8+ drags the rook from c8 to d8, which opens the path for your rook on b8. Rxd8+ then mates: the pawns on f7, g7 and h7 leave the king nowhere, and f8 is on the rook's line.",
          "done": "Nice one. Qd8+ drags the rook onto d8, then Rxd8+ is mate against the three pawns."
        },
        {
          "type": "move",
          "say": "Black to play. Mate in two. Trade queen for the guard.",
          "prompt": "Black to play. Mate in two.",
          "text": "Trade your queen for the rook that guards the back rank. Which capture checks first?",
          "fen": "2qr4/5kpp/pp2pp2/8/1n2P3/1P4Q1/PB3PPP/2R3K1 b - - 4 25",
          "line": [
            "c8c1",
            "b2c1",
            "d8d1"
          ],
          "hint": "Take the rook on c1 with your queen.",
          "explain": "Qxc1+ trades the queen for White's only back rank guard. After Bxc1, Rd1+ is mate: the pawns on f2, g2 and h2 box the king in, and neither the bishop nor the queen can capture or block.",
          "done": "Spot on. Qxc1+ removes the only guard, and after Bxc1 Rd1+ is mate."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1300
        }
      ]
    }
  ]
};
