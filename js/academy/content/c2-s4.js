// Chapter 2, section 4: Classic mating patterns. See docs/ACADEMY.md.
export default {
  "id": "c2s4",
  "title": "Classic mating patterns",
  "blurb": "Learn the famous mates by heart.",
  "lessons": [
    {
      "id": "c2s4l1",
      "title": "Smothered mate",
      "goal": "Mate a king hemmed in by its own pieces",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",
          "line": [
            "g5f7"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "The knight checks the king and nothing can capture it. The king's own rook and pawns take away every flight square: smothered mate.",
          "text": "Smothered mate: a knight checks a king that is surrounded by its own pieces. Find the knight jump."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "kr6/pp6/8/1N6/8/8/8/1K6 w - - 0 1",
          "line": [
            "b5c7"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "The knight checks the king and nothing can capture it. The king's own rook and pawns take away every flight square: smothered mate.",
          "text": "The same mate on the other side of the board."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/8/8/8/6n1/8/6PP/6RK b - - 0 1",
          "line": [
            "g4f2"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "The knight checks the king and nothing can capture it. The king's own rook and pawns take away every flight square: smothered mate.",
          "text": "Now as Black."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/6pp/p2B4/1p6/4R3/2P4n/P5PP/6RK b - - 0 29",
          "line": [
            "h3f2"
          ],
          "hint": "Look for a knight jump that checks. Nothing can take it or block it.",
          "explain": "Nf2 checks the king in the corner. Its own rook and pawns take away the flight squares: smothered mate.",
          "text": "A smothered mate from a real game. Which knight jump finishes it?"
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "text": "Philidor's legacy: sacrifice the queen to drag the rook into the corner, then the knight mates.",
          "fen": "5r1k/6pp/7N/8/8/8/Q7/6K1 w - - 0 1",
          "line": [
            "a2g8",
            "f8g8",
            "h6f7"
          ],
          "hint": "Give the queen on the edge, with check, guarded by the knight.",
          "explain": "Qg8+ is guarded by the knight, so the rook must take it. Then Nf7 is a smothered mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "text": "The same idea as Black.",
          "fen": "6k1/q7/8/8/8/7n/6PP/5R1K b - - 0 1",
          "line": [
            "a7g1",
            "f1g1",
            "h3f2"
          ],
          "hint": "Give the queen on the edge, guarded by the knight.",
          "explain": "The queen sacrifice forces the rook into the corner, and the knight then mates."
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
      "id": "c2s4l2",
      "title": "Anastasia and Arabian mates",
      "goal": "Mate with a knight and a rook together",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/4N1pk/8/8/8/R7/8/6K1 w - - 0 1",
          "line": [
            "a3h3"
          ],
          "hint": "Bring the rook to the file next to the board's edge, on the king's file.",
          "explain": "The rook checks along the edge file while the knight covers both squares next to the king and the pawn blocks the third. This is Anastasia's mate.",
          "text": "Anastasia's mate: a knight and a rook trap a king that is blocked on the side by its own pawn."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/kp1N4/8/8/8/7R/8/1K6 w - - 0 1",
          "line": [
            "h3a3"
          ],
          "hint": "Bring the rook to the file next to the board's edge, on the king's file.",
          "explain": "The rook checks along the edge file while the knight covers both squares next to the king and the pawn blocks the third. This is Anastasia's mate.",
          "text": "Same pattern, the other side of the board."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/8/r7/8/8/8/4n1PK/8 b - - 0 1",
          "line": [
            "a6h6"
          ],
          "hint": "Bring the rook to the file next to the board's edge, on the king's file.",
          "explain": "The rook checks along the edge file while the knight covers both squares next to the king and the pawn blocks the third. This is Anastasia's mate.",
          "text": "Now as Black."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
          "line": [
            "a7h7"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "The rook checks next to the king and the knight guards it and covers the other corner square. The king cannot move or capture: Arabian mate.",
          "text": "Arabian mate: a rook and a knight trap the king in the corner. The knight guards the rook."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/7R/2N5/8/8/8/8/1K6 w - - 0 1",
          "line": [
            "h7a7"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "The rook checks next to the king and the knight guards it and covers the other corner square. The king cannot move or capture: Arabian mate.",
          "text": "Same pattern, mirrored."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/8/8/8/8/5n2/r7/7K b - - 0 1",
          "line": [
            "a2h2"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "The rook checks next to the king and the knight guards it and covers the other corner square. The king cannot move or capture: Arabian mate.",
          "text": "As Black."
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
      "id": "c2s4l3",
      "title": "Boden's and Opera mates",
      "goal": "Mate with two bishops, or a bishop and a rook",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "2kr4/3p4/8/8/5B2/3B4/8/6K1 w - - 0 1",
          "line": [
            "d3a6"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "One bishop checks and the other covers the flight squares on the crossing diagonal. The king's own pieces block the rest: Boden's mate.",
          "text": "Boden's mate: two bishops on crossing diagonals mate a king boxed in by its own pieces."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4rk2/4p3/8/8/2B5/4B3/8/1K6 w - - 0 1",
          "line": [
            "e3h6"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "One bishop checks and the other covers the flight squares on the crossing diagonal. The king's own pieces block the rest: Boden's mate.",
          "text": "Mirror image."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/8/3b4/5b2/8/8/3P4/2KR4 b - - 0 1",
          "line": [
            "d6a3"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "One bishop checks and the other covers the flight squares on the crossing diagonal. The king's own pieces block the rest: Boden's mate.",
          "text": "Now as Black."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4k3/5p2/8/6B1/8/8/8/3R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "The rook checks, the bishop guards it and covers the square next to the king, and the king's own pawn blocks the rest: Opera mate.",
          "text": "Opera mate: a rook checks on the back rank while a bishop guards the rook and covers the escape square."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3k4/2p5/8/1B6/8/8/8/1K2R3 w - - 0 1",
          "line": [
            "e1e8"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "The rook checks, the bishop guards it and covers the square next to the king, and the king's own pawn blocks the rest: Opera mate.",
          "text": "Mirror image."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "3r2k1/8/8/8/6b1/8/5P2/4K3 b - - 0 1",
          "line": [
            "d8d1"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "The rook checks, the bishop guards it and covers the square next to the king, and the king's own pawn blocks the rest: Opera mate.",
          "text": "Now as Black."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s4l4",
      "title": "Hook and epaulette mates",
      "goal": "Mate with a guarded rook, or a queen on the front",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/8/5N2/4P3/8/8/8/6RK w - - 0 1",
          "line": [
            "g1g8"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "The rook is guarded by the knight, the knight by the pawn. The king cannot take the rook and cannot reach the squares the rook and knight cover: hook mate.",
          "text": "Hook mate: a rook gives the mate, a knight guards the rook, and a pawn guards the knight."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/2N5/3P4/8/8/8/KR6 w - - 0 1",
          "line": [
            "b1b8"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "The rook is guarded by the knight, the knight by the pawn. The king cannot take the rook and cannot reach the squares the rook and knight cover: hook mate.",
          "text": "Mirror image."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6rk/8/8/8/4p3/5n2/8/7K b - - 0 1",
          "line": [
            "g8g1"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "The rook is guarded by the knight, the knight by the pawn. The king cannot take the rook and cannot reach the squares the rook and knight cover: hook mate.",
          "text": "Now as Black."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3rkr2/8/8/8/8/1Q6/8/6K1 w - - 0 1",
          "line": [
            "b3e6"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "The queen checks from the front and covers the squares next to the king, while its own pieces block both sides: epaulette mate.",
          "text": "Epaulette mate: the king's own pieces sit on both sides like shoulder pads, and the queen mates from the front."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "2rkr3/8/8/8/8/6Q1/8/1K6 w - - 0 1",
          "line": [
            "g3d6"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "The queen checks from the front and covers the squares next to the king, while its own pieces block both sides: epaulette mate.",
          "text": "Mirror image."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/8/1q6/8/8/8/8/3RKR2 b - - 0 1",
          "line": [
            "b6e3"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "The queen checks from the front and covers the squares next to the king, while its own pieces block both sides: epaulette mate.",
          "text": "Now as Black."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s4l5",
      "title": "Early traps: Fool, Scholar, Legall",
      "goal": "Win quickly and avoid the same traps",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "learn",
          "title": "Greek gift",
          "text": "A bishop on d3 can sacrifice itself on h7 with check: Bxh7+ Kxh7, then Ng5+ and the queen joins. It works only if the attack that follows is strong enough.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "marks": {
            "arrows": [
              {
                "from": "d3",
                "to": "h7",
                "color": "gold"
              },
              {
                "from": "f3",
                "to": "g5",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
          "line": [
            "d8h4"
          ],
          "hint": "Bring the queen to the diagonal that ends on the king.",
          "explain": "Qh4 checks along the diagonal. The pawns on f3 and g4 have opened it, and nothing can block.",
          "text": "The Fool's Mate: after f3 and g4 the white king is open on the diagonal. It is the fastest mate possible."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
          "line": [
            "h5f7"
          ],
          "hint": "Capture the pawn on f7 with the queen.",
          "explain": "Qxf7 is guarded by the bishop on c4, so the king cannot take it, and it has no flight square.",
          "text": "The Scholar's Mate: queen and bishop aim at f7, the weakest pawn."
        },
        {
          "type": "move",
          "prompt": "Black to play. White threatens Qxf7 mate. Defend.",
          "text": "How to defend the Scholar's Mate: attack the queen with a developing move.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g7g6"
          ],
          "alt": [
            "d8e7"
          ],
          "hint": "Attack the queen with a pawn, or guard f7.",
          "explain": "g6 attacks the queen, so the mate threat is gone. Nf6 is the classic mistake: it attacks the queen too, but Qxf7 is checkmate. Qe7 also guards f7."
        },
        {
          "type": "move",
          "prompt": "Legall's Mate: win a piece and then the game.",
          "text": "Black pins and takes the queen. White sacrifices it and mates with minor pieces.",
          "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
          "line": [
            "f3e5",
            "g4d1",
            "c4f7",
            "e8e7",
            "c3d5"
          ],
          "hint": "Capture on e5 with the knight. If the bishop takes your queen, check on f7.",
          "explain": "Nxe5 invites Bxd1. Then Bxf7+ forces Ke7 and Nd5 is checkmate. Bishop and two knights beat a queen."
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
      "id": "c2s4l6",
      "title": "Patterns: test",
      "goal": "Recognise the pattern in disguise",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k6/8/8/8/1n6/8/PP6/KR6 b - - 0 1",
          "line": [
            "b4c2"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "The knight checks the king and nothing can capture it. The king's own rook and pawns take away every flight square: smothered mate.",
          "text": "Find the mate. Do you recognise the pattern?"
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k6/8/7r/8/8/8/KP1n4/8 b - - 0 1",
          "line": [
            "h6a6"
          ],
          "hint": "Bring the rook to the file next to the board's edge, on the king's file.",
          "explain": "The rook checks along the edge file while the knight covers both squares next to the king and the pawn blocks the third. This is Anastasia's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k6/8/8/8/8/2n5/7r/K7 b - - 0 1",
          "line": [
            "h2a2"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "The rook checks next to the king and the knight guards it and covers the other corner square. The king cannot move or capture: Arabian mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k6/8/4b3/2b5/8/8/4P3/4RK2 b - - 0 1",
          "line": [
            "e6h3"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "One bishop checks and the other covers the flight squares on the crossing diagonal. The king's own pieces block the rest: Boden's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k2r3/8/8/8/1b6/8/2P5/3K4 b - - 0 1",
          "line": [
            "e8e1"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "The rook checks, the bishop guards it and covers the square next to the king, and the king's own pawn blocks the rest: Opera mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "kr6/8/8/8/3p4/2n5/8/K7 b - - 0 1",
          "line": [
            "b8b1"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "The rook is guarded by the knight, the knight by the pawn. The king cannot take the rook and cannot reach the squares the rook and knight cover: hook mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k6/8/6q1/8/8/8/8/2RKR3 b - - 0 1",
          "line": [
            "g6d3"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "The queen checks from the front and covers the squares next to the king, while its own pieces block both sides: epaulette mate."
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
