// Chapter 3, section 6: Sacrifices and combinations.
export default {
  "id": "c3s6",
  "title": "Sacrifices and combinations",
  "blurb": "Give something to win more.",
  "lessons": [
    {
      "id": "c3s6l1",
      "title": "Why sacrifice?",
      "goal": "Give material to open the king",
      "themes": [
        "sacrifice",
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Sacrifice the rook and mate with the queen.",
          "text": "A sacrifice gives up material for something better: an open king, a deflected defender, a forced mate. If the calculation is forced, it is not a gamble. Give the rook and mate.",
          "prompt": "Sacrifice the rook and mate with the queen.",
          "fen": "6R1/5p2/p6p/P1Q3pk/7P/1r3qP1/5P1K/8 w - - 0 1",
          "line": [
            "g8g5",
            "h6g5",
            "c5g5"
          ],
          "hint": "A rook check on g5 drags a pawn away.",
          "explain": "Rxg5+ hxg5 drags the pawn off h6, and Qxg5 is checkmate: the pawn on h4 protects the queen, so the king cannot take it.",
          "done": "Yes! Rxg5+ hxg5 opens the king, and Qxg5 is checkmate."
        },
        {
          "type": "move",
          "say": "Black to play. Sacrifice the knight and mate.",
          "text": "Open the h-file with a knight sacrifice.",
          "prompt": "Black to move. Sacrifice the knight and mate.",
          "fen": "6r1/pp6/6k1/5p2/4r3/8/P1QRn1PP/6RK b - - 0 1",
          "orientation": "b",
          "line": [
            "e2g3",
            "h2g3",
            "g8h8"
          ],
          "hint": "A knight check on g3 pulls the pawn away from h2.",
          "explain": "Ng3+ hxg3 opens the h-file, and Rh8 is checkmate: the white king has no flight squares and nothing can block the file.",
          "done": "Exactly. Ng3+ opens the h-file, and Rh8 is mate."
        },
        {
          "type": "move",
          "say": "Sacrifice the rook on h7 and mate on g7.",
          "text": "Give the rook on h7 so the queen can finish on g7.",
          "prompt": "Sacrifice the rook on h7 and mate on g7.",
          "fen": "4r2k/pQ4Rp/2p1q1b1/3p2pN/3P4/6P1/PP5P/6K1 w - - 0 1",
          "line": [
            "g7h7",
            "g6h7",
            "b7g7"
          ],
          "hint": "Check on h7 with the rook.",
          "explain": "Rxh7+ Bxh7 puts the bishop on h7, where it blocks its own king. Qg7 is then checkmate, because the knight on h5 guards g7.",
          "done": "Beautiful. Rxh7+ Bxh7, then Qg7 is checkmate."
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s6l2",
      "title": "The bishop sacrifice on h7",
      "goal": "Attack the king with a classic sacrifice",
      "themes": [
        "sacrifice",
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Play the Greek gift: bishop takes h7 with check.",
          "text": "The Greek gift: a bishop takes h7 with check. If the king takes, Qh5+ Kg8 Qh7 is mate, because the knight on g5 guards h7. You need the knight, the queen and a bishop on the b1-h7 diagonal.",
          "prompt": "Play the Greek gift.",
          "fen": "r2q1rk1/pp1bbppp/2p5/6N1/8/3B4/PPP2PPP/R1BQ1RK1 w - - 0 1",
          "line": [
            "d3h7",
            "g8h8",
            "d1h5"
          ],
          "hint": "Bishop to h7, with check.",
          "explain": "Bxh7+ wins a pawn with check. If the king takes, Qh5+ Kg8 Qh7 is checkmate. If it steps to h8, you are a pawn up and Qh5 keeps the attack going.",
          "done": "Yes! If the king takes, Qh5+ and Qh7 mate. If not, you are a pawn up and attacking."
        },
        {
          "type": "move",
          "say": "Sacrifice the queen on h6 and mate on g8.",
          "text": "A queen sacrifice on h6 opens the g-file for the rook.",
          "prompt": "Sacrifice the queen on h6 and mate on g8.",
          "fen": "2r2b1k/1pq2pp1/p3pN1p/7Q/P7/2P1P3/6RP/6K1 w - - 0 1",
          "line": [
            "h5h6",
            "g7h6",
            "g2g8"
          ],
          "hint": "Take on h6 with the queen. The pawn must recapture.",
          "explain": "Qxh6+ is a queen sacrifice: gxh6 opens the g-file, and Rg8 is checkmate. The knight on f6 guards g8 and covers h7.",
          "done": "Spot on. Qxh6+ gxh6 opens the g-file, and Rg8 is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Sacrifice the rook and mate.",
          "text": "Black sacrifices on the h-file. Pull the rook away from the king.",
          "prompt": "Black to move. Sacrifice the rook and mate.",
          "fen": "r4k1r/pn3p2/2B5/2b5/8/3P2q1/PP2Q1RP/RN5K b - - 4 25",
          "orientation": "b",
          "line": [
            "h8h2",
            "g2h2",
            "g3g1"
          ],
          "hint": "Take on h2 with check.",
          "explain": "Rxh2+ Rxh2 drags the white rook off g2, and Qg1 is checkmate: the bishop on c5 guards g1, and the knight on b1 blocks the other rook.",
          "done": "Right. Rxh2+ Rxh2 pulls the rook away, then Qg1 is mate."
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
          "theme": "sacrifice",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s6l3",
      "title": "Combine two tactics",
      "goal": "Chain a sacrifice with a second idea",
      "themes": [
        "sacrifice",
        "backRankMate",
        "deflection"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Take with check and deflect the bishop.",
          "text": "Real combinations stack ideas: a sacrifice that deflects, then a back rank mate. Take with check and the bishop must recapture.",
          "prompt": "Black to move. Sacrifice the queen and mate on the back rank.",
          "fen": "4r1k1/R4pbp/2p3p1/8/3p4/6Q1/1qbB1PPP/2R3K1 b - - 0 22",
          "orientation": "b",
          "line": [
            "b2c1",
            "d2c1",
            "e8e1"
          ],
          "hint": "The queen takes the rook with check.",
          "explain": "Qxc1+ Bxc1 drags away the bishop on d2, the only piece guarding e1. Then Re1 is checkmate on the back rank.",
          "done": "Yes! Qxc1+ Bxc1 pulls the guard away, and Re1 is back rank mate."
        },
        {
          "type": "move",
          "say": "Black to play. Give the queen, then mate with the rook.",
          "text": "Queen sacrifice, king forced forward, then the rook mates.",
          "prompt": "Black to move. Give the queen and mate with the rook.",
          "fen": "5r2/p1p1R3/1p1p3Q/P5p1/6P1/2P2rkP/1B3q2/6RK b - - 2 32",
          "orientation": "b",
          "line": [
            "f2g1",
            "h1g1",
            "f3f1"
          ],
          "hint": "The queen can check on g1.",
          "explain": "Qxg1+ Kxg1 drags the king onto g1, where Rf1 is checkmate: the king on g3 covers g2, h2 and f2, and the rook on f8 guards f1.",
          "done": "Spot on. Qxg1+ Kxg1 drags the king, and Rf1 is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Check on e1 to deflect the rook.",
          "text": "A deflection on the back rank: the queen takes with check.",
          "prompt": "Black to move. Deflect the rook and mate.",
          "fen": "4rN2/pp4kp/2p2p2/q5pQ/8/1B6/P3RPPP/6K1 b - - 0 28",
          "orientation": "b",
          "line": [
            "a5e1",
            "e2e1",
            "e8e1"
          ],
          "hint": "The queen can check on e1.",
          "explain": "Qe1+ can only be taken by the rook, because the king is too far away. Then Rxe1 is a back rank mate: the pawns on f2, g2 and h2 box in the king.",
          "done": "Right. Qe1+ Rxe1, then Rxe1 is mate on the back rank."
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s6l4",
      "title": "Checks, captures, threats",
      "goal": "Use a routine to find the tactic",
      "themes": [
        "sacrifice",
        "mateIn2"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Checks first! Tap every square where White can give check.",
          "text": "Your thinking routine: look at every check first, then every capture, then every threat. Forcing moves are where tactics live. List the checks.",
          "prompt": "Tap every square where White can give check.",
          "fen": "r3k3/8/8/3n4/8/2N5/8/R2QK3 w - - 0 1",
          "targets": [
            "a8",
            "a4",
            "e2",
            "h5"
          ],
          "explain": "The queen checks from a4, e2 or h5, and the rook captures on a8 with check. The knight and the king have no checks here.",
          "done": "Yes! The queen checks from a4, e2 or h5, and the rook checks on a8."
        },
        {
          "type": "squares",
          "say": "Now the captures. Tap every black piece White can take.",
          "text": "Second, the captures. Which black pieces can you take?",
          "prompt": "Tap every black piece White can capture.",
          "fen": "r3k3/8/8/3n4/8/2N5/8/R2QK3 w - - 0 1",
          "targets": [
            "a8",
            "d5"
          ],
          "explain": "The rook can take the rook on a8, and the knight or the queen can take the knight on d5. The best move is on both lists.",
          "done": "Right. The rook takes a8, and the knight or queen takes d5."
        },
        {
          "type": "move",
          "say": "Find the move that is both a check and a capture.",
          "text": "Rxa8+ is both a check and a capture, so it comes first on the list. It also leads to a forced win.",
          "prompt": "Pick the move that is both a check and a capture.",
          "fen": "r3k3/8/8/3n4/8/2N5/8/R2QK3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Look at the a-file.",
          "explain": "Rxa8+ wins a rook with check, and White keeps attacking. Always look for the move that is both a check and a capture.",
          "done": "That's it. Rxa8+ wins a rook with check."
        },
        {
          "type": "move",
          "say": "Find the forced mate. Checks first!",
          "text": "Use the routine on a sacrifice. Which check also takes something?",
          "prompt": "Find the forced mate.",
          "fen": "r2r4/5kb1/6p1/2B2pQ1/1P1p1P2/p1p3R1/2P1q1P1/6K1 w - - 0 1",
          "line": [
            "g5g6",
            "f7g8",
            "g6g7"
          ],
          "hint": "Look at the checks first: the queen can take on g6.",
          "explain": "Qxg6+ is check, and the king has to go to g8. Then Qxg7 is checkmate: the rook on g3 backs up the queen.",
          "done": "Beautiful. Qxg6+ forces Kg8, then Qxg7 is mate."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s6l5",
      "title": "Chapter 3 test",
      "goal": "Mixed tactics from every section",
      "themes": [
        "fork",
        "pin",
        "discoveredAttack",
        "deflection",
        "hangingPiece",
        "sacrifice",
        "mateIn2"
      ],
      "steps": [
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 3,
          "minRating": 1400,
          "maxRating": 1800
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1400,
          "maxRating": 1800
        }
      ]
    }
  ]
};
