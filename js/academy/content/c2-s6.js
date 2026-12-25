// Chapter 2, section 6: Attack and defence. See docs/ACADEMY.md.
export default {
  "id": "c2s6",
  "title": "Attack and defence",
  "blurb": "Attack the king, protect your own.",
  "lessons": [
    {
      "id": "c2s6l1",
      "title": "Checks, captures, threats",
      "goal": "Search forcing moves in the right order",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "White to play. Mate in two. Not every strong move is a check.",
          "prompt": "White to play. Mate in two.",
          "text": "Not every strong move is a check. A threat of mate can also win: look for the move that cannot be answered.",
          "fen": "8/8/R5p1/5KPk/8/8/p4P2/r7 w - - 0 47",
          "line": [
            "a6g6",
            "a1b1",
            "g6h6"
          ],
          "hint": "Capture a pawn so that you threaten mate on the next move.",
          "explain": "Rxg6 is a quiet move that threatens Rh6 mate, and every Black reply allows it. Rh6+ is protected by the pawn on g5, your king covers g4, g5 and g6, and the pawn on f2 covers g3.",
          "done": "Yes! Rxg6 threatens Rh6 mate, and every reply allows it."
        },
        {
          "type": "move",
          "say": "White to play. Mate in two. Capture with check.",
          "prompt": "White to play. Mate in two.",
          "text": "Always look at checks first, then captures, then threats. Here a capture comes with check.",
          "fen": "1r6/pR5p/2Q2p1k/5P2/6p1/P2n2q1/KP6/8 w - - 1 34",
          "line": [
            "c6f6",
            "h6h5",
            "b7h7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf6+ takes a pawn with check and leaves only Kh5. Then Rxh7+ is mate: the queen covers g5, g6 and h4, Black's own pawn fills g4, and h6 is on the rook's line.",
          "done": "Exactly. Qxf6+ leaves only Kh5, then Rxh7+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Capture with check. White has one block.",
          "prompt": "Black to play. Mate in two.",
          "text": "Take with check and see who is forced to answer. Which block is the only one White has?",
          "fen": "6k1/pbp5/7p/2Q5/8/2Nq2P1/PP4PP/5R1K b - - 0 28",
          "line": [
            "d3f1",
            "c5g1",
            "b7g2"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf1+ forces Qg1, the only block. Then Bxg2+ is mate: the bishop is guarded by the queen on f1, so the king cannot take it, and White's own queen and pawn fill g1 and h2.",
          "done": "Spot on. Qxf1+ forces Qg1, then Bxg2+ is mate."
        },
        {
          "type": "move",
          "say": "Sacrifice the rook on g6 with check. What does the recapture open?",
          "prompt": "White to play. Mate in two.",
          "text": "Sacrifice the rook on g6 with check. Which recapture is forced, and what does it open up?",
          "fen": "2r2rk1/p4p2/6p1/6RR/P5p1/6qP/2Qp2P1/7K w - - 0 34",
          "line": [
            "g5g6",
            "f7g6",
            "c2g6"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxg6+ forces fxg6, which pulls the pawn off f7. Then Qxg6+ is mate: the queen covers f7, g7 and h7, the rook on h5 covers h7 and h8, and Black's own rook fills f8.",
          "done": "Nice one. Rxg6+ forces fxg6, then Qxg6+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. Count the king's escape squares, then check.",
          "prompt": "White to play. Mate in two.",
          "text": "A check forces a reply. Count the king's escape squares before you play it.",
          "fen": "6k1/6pp/6p1/1r1P4/1BR5/7P/5PPK/1r6 w - - 0 31",
          "line": [
            "c4c8",
            "g8f7",
            "c8f8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rc8+ leaves the king only f7. Then Rf8+ is protected by the bishop on b4: the pawn on d5 covers e6, the bishop covers e7, f6 is on the rook's line, and Black's own pawns fill g6 and g7.",
          "done": "That's it. Rc8+ leaves only Kf7, then Rf8+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. A rook check forces a block. Then take the blocker.",
          "prompt": "Black to play. Mate in two.",
          "text": "A rook check along the first rank forces a block. Then take the blocker.",
          "fen": "8/8/2R1R3/7p/1PP5/2k5/6rP/2K5 b - - 6 34",
          "line": [
            "g2g1",
            "e6e1",
            "g1e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rg1+ can only be met by a block on e1, because your king covers b2, c2 and d2. Then Rxe1+ takes the blocker with mate: d1 is covered by the rook and b1 is on its line.",
          "done": "Right. Rg1+ forces Re1, then Rxe1+ is mate."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1200
        }
      ]
    },
    {
      "id": "c2s6l2",
      "title": "Defend your king",
      "goal": "Make luft and avoid the back rank mate",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "You are in check. Tap the only square the king can go to.",
          "prompt": "Black is in check. Tap the only square the king can go to.",
          "text": "When you are in check, count your escape squares first.",
          "fen": "3R2k1/5pp1/7p/8/8/8/8/6K1 b - - 0 1",
          "targets": [
            "h7"
          ],
          "rule": "moves:g8",
          "explain": "The pawn on h6 gave the king the square h7. Without it, this would be a back rank mate.",
          "done": "Yes! The h6 pawn gave the king h7. Without it, this would be a back rank mate."
        },
        {
          "type": "move",
          "say": "Black threatens Qd1 mate. Make luft: give your king air.",
          "prompt": "Black threatens Qd1 mate. Make luft.",
          "text": "Check the back rank every time you move: can a rook or queen land there with mate?",
          "fen": "3q2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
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
          "hint": "Move a pawn in front of the king.",
          "explain": "h3 gives the king h2 as an escape square, so Qd1+ is no longer mate.",
          "done": "Exactly. h3 gives the king h2, so Qd1+ is no longer mate."
        },
        {
          "type": "move",
          "say": "Two rooks aim at your back rank. Make luft now.",
          "prompt": "Two rooks aim at your back rank. Make luft.",
          "text": "Two rooks on the d-file are aiming at your back rank. Give the king a square before they land.",
          "fen": "3r2k1/3r1ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "g2g3"
          ],
          "alt": [
            "h2h3",
            "f2f3",
            "h2h4",
            "g2g4"
          ],
          "check": "legal",
          "hint": "A pawn move gives the king a square.",
          "explain": "g3 gives the king g2 as an escape square. Two rooks on the d-file threaten mate, so luft is urgent.",
          "done": "Nice one. g3 gives the king g2 to breathe. Two rooks make luft urgent."
        },
        {
          "type": "move",
          "say": "Black to play. Two white rooks aim at your back rank. Make luft.",
          "prompt": "White threatens a back rank mate. Defend as Black.",
          "text": "You are Black now, and two white rooks aim at your back rank. Make luft.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/1R1R2K1 b - - 0 1",
          "line": [
            "h7h6"
          ],
          "alt": [
            "g7g6",
            "h7h5",
            "g7g5",
            "f7f5"
          ],
          "check": "legal",
          "hint": "Make luft with a pawn.",
          "explain": "h6 gives your king h7, so Rd8+ or Rb8+ is not mate. Two rooks cannot make a mate against a king with luft.",
          "done": "Spot on. h6 gives your king h7, so Rd8+ or Rb8+ is not mate."
        },
        {
          "type": "move",
          "say": "A queen on d8 would be mate. Give your king a square.",
          "prompt": "White threatens Qd8 mate. Make luft.",
          "text": "A queen on d8 would be mate. Which pawn move gives your king a square?",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/3Q2K1 b - - 0 1",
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
          "hint": "Move a pawn.",
          "explain": "h6 gives the king h7. A queen on d8 would only check.",
          "done": "That's it. h6 gives the king h7, so Qd8 would only be check."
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
      "id": "c2s6l3",
      "title": "Finish the attack",
      "goal": "Mate quickly even when pieces are everywhere",
      "themes": [
        "mateIn2",
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Many pieces, one mate. Find the queen check next to the king.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Many pieces on the board. Ignore the noise: a checkmate ends the game at once.",
          "fen": "r2q1r1k/pb4bp/1p2pNp1/3np1P1/2BP4/7Q/PP5P/2R1R1K1 w - - 0 24",
          "line": [
            "h3h7"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qxh7+ is protected by the knight on f6, so the king cannot take her. The knight also covers g8, and Black's own bishop on g7 blocks the last square.",
          "done": "Yes! Qxh7+ is protected by the knight on f6, and the king has no square."
        },
        {
          "type": "move",
          "say": "Find the rook check along the h-file.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Real positions are noisy. Find the rook move that checks along the h-file.",
          "fen": "2r2r2/bp2Nppk/p7/6p1/3pP3/1P1B2R1/1PP3PP/5nK1 w - - 2 28",
          "line": [
            "g3h3"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rh3+ checks along the h-file. The knight on e7 covers g6 and g8, Black's own pawn fills g7, and h8 is on the rook's line, so the king has nowhere to go.",
          "done": "Right. Rh3+ checks, and the knight and Black's own pawn seal the king in."
        },
        {
          "type": "move",
          "say": "Find a queen check that one of your pieces protects.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Look for a queen check that one of your pieces protects.",
          "fen": "r2r4/pp2bpR1/4p2k/q1p1P3/5P1P/2p1P3/PPQ1b3/1K5R w - - 0 24",
          "line": [
            "c2h7"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qh7+ is protected by the rook on g7, so the king cannot take her. The pawns on f4 and h4 cover g5, the queen and rook cover g6, and h5 is on her line.",
          "alt": [
            "g7h7"
          ],
          "done": "Nice one. Qh7+ is protected by the rook on g7, so the king cannot take her."
        },
        {
          "type": "move",
          "say": "Black to play. Take the bishop with check along the h-file.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Take the bishop with your rook, with check along the h-file.",
          "fen": "r6k/pp4R1/2p4r/3pP3/P2Pn2B/2P1Qp2/1P5K/6R1 b - - 0 31",
          "line": [
            "h6h4"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxh4+ takes the bishop with check. The pawn on f3 covers g2, the knight on e4 covers g3, White's own rook fills g1, and h1 and h3 are on the rook's line.",
          "done": "Exactly. Rxh4+ takes with check, and the pawn, knight and rook cover the exits."
        },
        {
          "type": "move",
          "say": "Find the queen check next to the king. Who guards h7?",
          "prompt": "White to play. Checkmate in one.",
          "text": "Find the queen check next to the king. Which of your pieces guards h7?",
          "fen": "r4rk1/5p2/1q2bb1p/5Qp1/3p4/3B3P/1PP3P1/R3B2K w - - 0 26",
          "line": [
            "f5h7"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qh7+ is protected by the bishop on d3, so the king cannot take her. The queen covers g7 and h8, and Black's own pawn and rook fill f7 and f8.",
          "done": "Beautiful. Qh7+ is protected by the bishop on d3. The king has no way out."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c2s6l4",
      "title": "Winning without stalemate",
      "goal": "Check the king still has a move, or give check",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "You are winning. Mate now, without giving stalemate.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/3Q4/8/8/5K2/8/5k2 w - - 0 1",
          "line": [
            "d6d1"
          ],
          "hint": "Check along the first rank.",
          "explain": "Qd1 checks along the first rank and your king covers e2, f2 and g2: mate. Qg3 would be stalemate.",
          "text": "You are winning. Do not throw it away with a stalemate: after your move, the enemy king must have a square or be in check.",
          "done": "Yes! Qd1 is mate. Qg3 would be stalemate, a draw."
        },
        {
          "type": "move",
          "say": "Another stalemate trap. Check along the a-file.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/8/7Q/8/2K5/k7 w - - 0 1",
          "line": [
            "h4a4"
          ],
          "hint": "Check along the a-file.",
          "explain": "Qa4 checks along the a-file, and your king covers a2 and b2: mate. Qc4 would be stalemate.",
          "text": "Another winning position with a stalemate trap.",
          "done": "Right. Qa4 checks and your king covers a2 and b2. Qc4 would be stalemate."
        },
        {
          "type": "move",
          "say": "The king is on the first rank. Count its squares.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/8/8/1Q1K4/8/2k5 w - - 0 1",
          "line": [
            "b3c2"
          ],
          "hint": "Find a guarded queen move next to the king.",
          "explain": "Qc2 is guarded by your king and is mate. Several other queen moves would be stalemate.",
          "text": "The king is on the first rank. Count its squares.",
          "done": "Spot on. Qc2 is guarded by your king, so it is mate. Many other moves would be stalemate."
        },
        {
          "type": "move",
          "say": "Put the queen next to the king, guarded by yours.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "2k5/8/1Q1K4/8/8/8/8/8 w - - 0 1",
          "line": [
            "b6c7"
          ],
          "hint": "Put the queen next to the king, guarded.",
          "explain": "Qc7 is guarded by your king on d6 and is mate. Moves like Qc6 would be stalemate.",
          "text": "The king stands on the eighth rank.",
          "done": "That's it. Qc7 is guarded by your king on d6: mate. Qc6 would be stalemate."
        },
        {
          "type": "move",
          "say": "One tempting move is stalemate. Check along the a-file.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/2K5/8/8/5Q2/8/8/8 w - - 0 1",
          "line": [
            "f4a4"
          ],
          "hint": "Check along the a-file.",
          "explain": "Qa4 checks along the a-file and your king covers b7 and b8: mate. Moves like Qd4 or Qf2 would be stalemate.",
          "text": "One tempting move wins nothing: a stalemate.",
          "done": "Nice one. Qa4 checks and your king covers b7 and b8. Qd4 or Qf2 would be stalemate."
        },
        {
          "type": "move",
          "say": "King and rook. Mate along the a-file.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/8/8/1R6/8/k1K5 w - - 0 1",
          "line": [
            "b3a3"
          ],
          "hint": "Check the king along the a-file.",
          "explain": "Ra3 checks along the a-file and your king covers b1 and b2. Rb2 would be stalemate.",
          "text": "King and rook. The rook mate is on the a-file.",
          "done": "Exactly. Ra3 checks and your king covers b1 and b2. Rb2 would be stalemate."
        },
        {
          "type": "move",
          "say": "Last one: the rook checks from a distance.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/8/6R1/K7/8/k7 w - - 0 1",
          "line": [
            "g4g1"
          ],
          "hint": "Check along the first rank.",
          "explain": "Rg1 checks along the first rank, and your king covers a2 and b2. Rb4 would be stalemate.",
          "text": "Last one: the rook checks from a distance.",
          "done": "Well done. Rg1 checks along the first rank. Rb4 would be stalemate."
        }
      ]
    },
    {
      "id": "c2s6l5",
      "title": "Chapter 2 test",
      "goal": "Mixed mates: one, two and the patterns",
      "themes": [
        "mateIn2",
        "backRankMate",
        "doubleCheck"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Check along the h-file. Count the escape squares.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Check along the h-file and count the white king's escape squares.",
          "fen": "2N4k/p4p1p/8/1Pp3r1/P2b1p2/3Q1P2/2R3PK/5B2 b - - 0 33",
          "line": [
            "g5h5"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rh5+ checks along the h-file. The bishop on d4 covers g1, the pawn on f4 covers g3, White's own pawn fills g2, and nothing can block on h3 or h4.",
          "done": "Yes! Rh5+ checks, and the bishop, pawns and White's own pawn cover every exit."
        },
        {
          "type": "move",
          "say": "Black to play. A queen capture with check.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A queen capture with check. Can anything of White's take her back?",
          "fen": "1k6/ppp2p2/2p1q3/2b5/4P3/PPNP1Q2/2r5/RK3R2 b - - 1 29",
          "line": [
            "e6b3"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qxb3+ takes a pawn with check, and nothing can capture the queen. She and the rook on c2 cover a2, b2 and c1, and White's own rook fills a1.",
          "done": "Exactly. Qxb3+ takes a pawn with check, and nothing can capture her."
        },
        {
          "type": "move",
          "say": "Black to play. Mate in two. Sacrifice a rook with check.",
          "prompt": "Black to play. Mate in two.",
          "text": "Sacrifice a rook with check. Is White's other rook free to recapture?",
          "fen": "8/8/3Q1pk1/p2P2p1/P3Pp1P/4qb2/5R1R/1r3BK1 b - - 2 39",
          "line": [
            "b1f1",
            "g1f1",
            "e3c1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ forces Kxf1, because the rook on f2 is pinned by the queen on e3. Then Qc1+ is mate: the bishop on f3 covers e2 and g2, White's own rook fills f2, and g1 is on the queen's line.",
          "done": "Spot on. Rxf1+ forces Kxf1, since the f2 rook is pinned. Then Qc1+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. Mate in two. Take with the queen, guarded by the bishop.",
          "prompt": "White to play. Mate in two.",
          "text": "Take with the queen: your bishop protects her. The recapture is forced, then the rook mates.",
          "fen": "5rk1/5ppp/8/p3p3/1pQ1b3/1B6/PP3PqP/K2R4 w - - 0 25",
          "line": [
            "c4f7",
            "f8f7",
            "d1d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf7+ forces Rxf7, because the bishop on b3 guards the queen. That rook is now pinned, so after Rd8+ it cannot block on f8, and Black's own pawns fill g7 and h7: mate.",
          "done": "Beautiful. Qxf7+ forces Rxf7, which is then pinned, and Rd8+ is mate."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "doubleCheck",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    }
  ]
};
