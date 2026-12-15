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
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. The pawns on f7, g7 and h7 block the king's own escape squares, and nothing can block.",
          "text": "A back rank mate: the king is boxed in by its own pawns. Find the rook move."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "r3k3/8/8/8/8/8/5PPP/6K1 b - - 0 1",
          "line": [
            "a8a1"
          ],
          "hint": "Slide the rook to the first rank.",
          "explain": "Ra1 checks along the first rank. White's own pawns take away f2, g2 and h2.",
          "text": "The same mate against the white king. The pawns on f2, g2 and h2 trap it."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5ppp/8/8/8/8/8/3Q2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Which square on the eighth rank is free?",
          "explain": "Qd8 checks along the eighth rank. The king cannot take the queen and cannot step off the rank.",
          "text": "The queen can deliver a back rank mate too."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
          "line": [
            "e1e8"
          ],
          "hint": "Take the rook on e8.",
          "explain": "Rxe8 captures the rook with check. Nothing can recapture or block, and the pawns trap the king.",
          "text": "Capture with check. Is the rook on e8 protected?"
        },
        {
          "type": "choose",
          "prompt": "White plays Ra8+. Is it checkmate?",
          "fen": "6k1/5pp1/7p/8/8/8/8/R3K3 w - - 0 1",
          "options": [
            "Yes, it is mate",
            "No, the king escapes to h7"
          ],
          "answer": 1,
          "explain": "Black's h-pawn moved to h6, which gave the king a square on h7. That escape square is called luft."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3r1k1N/p3n1q1/np5p/5p2/5p2/P5P1/1P3P1P/3RK2b w - - 0 25",
          "line": [
            "d1d8"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxd8# is checkmate on the back rank: the rook checks along the edge and the king has no safe square.",
          "text": "Now in a real game position. Look at the king: is it boxed in on the back rank?"
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "2kr4/ppp1b2B/8/4Q3/6b1/8/PPP2PPP/R1BNK2R b KQ - 0 16",
          "line": [
            "d8d1"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxd1# is checkmate on the back rank: the rook checks along the edge and the king has no safe square."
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
          "explain": "h3 gives the king the h2 square. Now Rd1+ is answered by Kh2. Any of the pawn moves in front of the king would also do."
        },
        {
          "type": "move",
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
          "explain": "h6 gives the king the h7 square, so Rd8+ is no longer mate. Luft is cheap insurance."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/5pp1/7p/8/8/8/2B5/R3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "The escape square h7 is watched by your bishop.",
          "explain": "Ra8 checks along the eighth rank and the bishop on c2 covers h7, so the luft square is useless.",
          "text": "Black made luft with h6, but your bishop covers h7. Find the mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Can you capture a piece with check?",
          "explain": "Rxa8 captures the rook with check and the king, boxed in by its own pawns, has no escape.",
          "text": "Both sides have a weak back rank. You move first."
        },
        {
          "type": "squares",
          "prompt": "White is in check. Tap the only square the king can go to.",
          "text": "Thanks to the pawn move h3, the king has air.",
          "fen": "6k1/5ppp/8/8/8/7P/5PP1/3r2K1 w - - 0 1",
          "targets": [
            "h2"
          ],
          "rule": "moves:g1",
          "explain": "The rook covers f1 and h1, and the pawns block f2 and g2. The luft square h2 saves the king."
        },
        {
          "type": "choose",
          "prompt": "White threatens Ra8 mate. Which Black move makes luft?",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 b - - 0 1",
          "options": [
            "Kh8",
            "h6",
            "a6"
          ],
          "answer": 1,
          "explain": "h6 gives the king h7. Kh8 stays on the back rank and Ra8 is still mate, and a6 does nothing."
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
          "prompt": "Black to play. Mate in two.",
          "fen": "5r2/pQ3Rpk/3p4/8/8/8/4q1PP/5R1K b - - 0 28",
          "line": [
            "e2f1",
            "f7f1",
            "f8f1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf1+ gives check and Rxf1 is the only reply. Then Rxf1# is checkmate. A back rank mate.",
          "text": "Black has a sacrifice that tears open White's back rank. Find it."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "1k6/ppp5/1q6/4Q3/5Pp1/4r3/2K5/8 w - - 0 42",
          "line": [
            "e5h8",
            "e3e8",
            "h8e8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qh8+ gives check and Re8 is the only reply. Then Qxe8# is checkmate. A back rank mate.",
          "text": "The enemy rook guards the back rank. Lure it away or take it."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "R4nk1/5ppp/8/3Q4/8/p7/5PKP/2q5 w - - 0 33",
          "line": [
            "a8f8",
            "g8f8",
            "d5d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf8+ gives check and Kxf8 is the only reply. Then Qd8# is checkmate. The first move is a sacrifice.",
          "text": "A rook sacrifice pulls the king off its square."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "r5k1/5rpp/p7/1p6/8/5Q2/q5PP/5R1K w - - 0 30",
          "line": [
            "f3a8",
            "f7f8",
            "a8f8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxa8+ gives check and Rf8 is the only reply. Then Qxf8# is checkmate.",
          "text": "Attack the rook that guards the back rank."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "3R1r1k/1p2QBqp/2b5/2P5/1P2p3/P3P3/5PPP/R5K1 b - - 4 30",
          "line": [
            "g7a1",
            "d8d1",
            "a1d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxa1+ gives check and Rd1 is the only reply. Then Qxd1# is checkmate. A back rank mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "r3r1k1/ppp3pp/2p2B2/8/2PP2Q1/2q5/P1P1RPPP/4R1K1 b - - 0 18",
          "line": [
            "c3e1",
            "e2e1",
            "e8e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxe1+ gives check and Rxe1 is the only reply. Then Rxe1# is checkmate. A back rank mate."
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
          "prompt": "Black to play. Checkmate in one.",
          "fen": "5r2/pQ4pk/3p4/8/8/8/6PP/5R1K b - - 0 29",
          "line": [
            "f8f1"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxf1# is checkmate on the back rank: the rook checks along the edge and the king has no safe square.",
          "text": "Real game positions. Look at the enemy king first: is it boxed in on the back rank?"
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "7k/ppp3p1/5BQp/8/8/1P6/P2q1PPP/5K2 b - - 0 28",
          "line": [
            "d2d1"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qd1# is checkmate on the back rank: the queen checks along the edge and the king has no safe square."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5k1r/p1pQ1pq1/2B1p3/4b1pp/2P5/4P1P1/P4P1P/1r3RK1 w - - 1 21",
          "line": [
            "d7d8"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qd8# is checkmate on the back rank: the queen checks along the edge and the king has no safe square.",
          "alt": [
            "d7e8"
          ]
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4b2k/p1q3pp/2p5/2pp4/5R1P/1P4P1/PB4P1/6K1 w - - 0 24",
          "line": [
            "f4f8"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rf8# is checkmate on the back rank: the rook checks along the edge and the king has no safe square."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "r4k2/3n1ppQ/b4q2/3p4/p2p4/P6P/1PB2P2/1NK1R3 w - - 2 25",
          "line": [
            "h7h8"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qh8# is checkmate on the back rank: the queen checks along the edge and the king has no safe square."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1r3rk1/pPp2pp1/1b6/4p1N1/8/6P1/PPQB1q1P/R4B1K b - - 1 19",
          "line": [
            "f2g1"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qg1# is checkmate on the back rank: the queen checks along the edge and the king has no safe square."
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
          "prompt": "White to play. Checkmate in one.",
          "fen": "5r1k/1p6/p1p3Qp/P3p1b1/3pP3/1N1P3P/q1P3P1/5RK1 w - - 4 28",
          "line": [
            "f1f8"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxf8# is checkmate on the back rank: the rook checks along the edge and the king has no safe square."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "8/5pkp/8/5b2/3b1Q2/1P1P1BPq/P3P2P/5R1K b - - 6 34",
          "line": [
            "h3f1"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qxf1# is checkmate on the back rank: the queen checks along the edge and the king has no safe square."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "RB4k1/p2r1ppp/1p6/8/1b6/6P1/5P1P/6K1 w - - 0 31",
          "line": [
            "b8d6",
            "d7d8",
            "a8d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bd6+ gives check and Rd8 is the only reply. Then Rxd8# is checkmate. A back rank mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "1Rr3k1/5ppp/3Qp3/p2p4/3P4/2q1P2P/5PP1/6K1 w - - 2 30",
          "line": [
            "d6d8",
            "c8d8",
            "b8d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qd8+ gives check and Rxd8 is the only reply. Then Rxd8# is checkmate. A back rank mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "2qr4/5kpp/pp2pp2/8/1n2P3/1P4Q1/PB3PPP/2R3K1 b - - 4 25",
          "line": [
            "c8c1",
            "b2c1",
            "d8d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxc1+ gives check and Bxc1 is the only reply. Then Rd1# is checkmate. A back rank mate."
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
