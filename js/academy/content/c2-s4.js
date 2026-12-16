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
          "text": "Smothered mate: a knight checks a king that is surrounded by its own pieces. Find the knight jump.",
          "fen": "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",
          "line": [
            "g5f7"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "Nf7+ checks the king on h8, and nothing can capture the knight. Black's own rook on g8 and pawns on g7 and h7 fill every escape square, so the king is smothered."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "The same mate on the other side of the board.",
          "fen": "kr6/pp6/8/1N6/8/8/8/1K6 w - - 0 1",
          "line": [
            "b5c7"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "Nc7+ checks the king on a8, and nothing can capture the knight. Black's own rook on b8 and pawns on a7 and b7 fill every escape square."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "6k1/8/8/8/6n1/8/6PP/6RK b - - 0 1",
          "line": [
            "g4f2"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "Nf2+ checks the king on h1, and nothing can capture the knight. White's own rook on g1 and pawns on g2 and h2 fill every escape square."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A smothered mate from a real game. Which knight jump finishes it?",
          "fen": "6k1/6pp/p2B4/1p6/4R3/2P4n/P5PP/6RK b - - 0 29",
          "line": [
            "h3f2"
          ],
          "hint": "Look for a knight jump that checks. Nothing can take it or block it.",
          "explain": "Nf2+ checks the king in the corner and cannot be taken or blocked. White's own rook on g1 and pawns on g2 and h2 leave the king nowhere to go."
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
          "explain": "Qg8+ is guarded by the knight on h6, so only Rxg8 is possible. That puts Black's rook on g8, where it smothers its own king, and Nf7 is mate."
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
          "explain": "Qg1+ is guarded by the knight on h3, so only Rxg1 is possible. That puts White's rook on g1, where it smothers its own king, and Nf2 is mate."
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
          "text": "Anastasia's mate: a knight and a rook trap a king that is blocked on the side by its own pawn.",
          "fen": "8/4N1pk/8/8/8/R7/8/6K1 w - - 0 1",
          "line": [
            "a3h3"
          ],
          "hint": "Check along the h-file.",
          "explain": "Rh3+ checks along the h-file. The knight on e7 covers g6 and g8, and Black's own pawn fills g7, so the king is trapped: Anastasia's mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Same pattern, the other side of the board.",
          "fen": "8/kp1N4/8/8/8/7R/8/1K6 w - - 0 1",
          "line": [
            "h3a3"
          ],
          "hint": "Check along the a-file.",
          "explain": "Ra3+ checks along the a-file. The knight on d7 covers b6 and b8, and Black's own pawn fills b7, so the king is trapped: Anastasia's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "6k1/8/r7/8/8/8/4n1PK/8 b - - 0 1",
          "line": [
            "a6h6"
          ],
          "hint": "Check along the h-file.",
          "explain": "Rh6+ checks along the h-file. The knight on e2 covers g1 and g3, and White's own pawn fills g2, so the king is trapped: Anastasia's mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Arabian mate: a rook and a knight trap the king in the corner. The knight guards the rook.",
          "fen": "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
          "line": [
            "a7h7"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "Rh7+ is guarded by the knight on f6, so the king cannot take it. The rook covers g7 and the knight covers g8: Arabian mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Same pattern, mirrored.",
          "fen": "k7/7R/2N5/8/8/8/8/1K6 w - - 0 1",
          "line": [
            "h7a7"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "Ra7+ is guarded by the knight on c6, so the king cannot take it. The rook covers b7 and the knight covers b8: Arabian mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "As Black.",
          "fen": "6k1/8/8/8/8/5n2/r7/7K b - - 0 1",
          "line": [
            "a2h2"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "Rh2+ is guarded by the knight on f3, so the king cannot take it. The rook covers g2 and the knight covers g1: Arabian mate."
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
          "text": "Boden's mate: two bishops on crossing diagonals mate a king boxed in by its own pieces.",
          "fen": "2kr4/3p4/8/8/5B2/3B4/8/6K1 w - - 0 1",
          "line": [
            "d3a6"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "Ba6+ checks along the diagonal and covers b7. The bishop on f4 covers c7 and b8 on the crossing diagonal, and Black's own rook and pawn fill d8 and d7: Boden's mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Mirror image.",
          "fen": "4rk2/4p3/8/8/2B5/4B3/8/1K6 w - - 0 1",
          "line": [
            "e3h6"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "Bh6+ checks along the diagonal and covers g7. The bishop on c4 covers f7 and g8, and Black's own rook and pawn fill e8 and e7: Boden's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "6k1/8/3b4/5b2/8/8/3P4/2KR4 b - - 0 1",
          "line": [
            "d6a3"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "Ba3+ checks along the diagonal and covers b2. The bishop on f5 covers b1 and c2, and White's own rook and pawn fill d1 and d2: Boden's mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Opera mate: a rook checks on the back rank while a bishop guards the rook and covers the escape square.",
          "fen": "4k3/5p2/8/6B1/8/8/8/3R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "Rd8+ is protected by the bishop on g5, so the king cannot take it. The bishop also covers e7, the rook covers d7, and Black's own pawn fills f7: Opera mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Mirror image.",
          "fen": "3k4/2p5/8/1B6/8/8/8/1K2R3 w - - 0 1",
          "line": [
            "e1e8"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "Re8+ is protected by the bishop on b5, so the king cannot take it. The bishop also covers d7, the rook covers e7, and Black's own pawn fills c7: Opera mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "3r2k1/8/8/8/6b1/8/5P2/4K3 b - - 0 1",
          "line": [
            "d8d1"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "Rd1+ is protected by the bishop on g4, so the king cannot take it. The bishop also covers e2, the rook covers d2, and White's own pawn fills f2: Opera mate."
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
          "text": "Hook mate: a rook gives the mate, a knight guards the rook, and a pawn guards the knight.",
          "fen": "7k/8/5N2/4P3/8/8/8/6RK w - - 0 1",
          "line": [
            "g1g8"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "Rg8+ is protected by the knight on f6, so the king cannot take it. The rook covers g7, the knight covers h7, and the pawn on e5 protects the knight: hook mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Mirror image.",
          "fen": "k7/8/2N5/3P4/8/8/8/KR6 w - - 0 1",
          "line": [
            "b1b8"
          ],
          "hint": "The rook checks from the b-file with the knight guarding it.",
          "explain": "Rb8+ is protected by the knight on c6, so the king cannot take it. The rook covers b7, the knight covers a7, and the pawn on d5 protects the knight: hook mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "6rk/8/8/8/4p3/5n2/8/7K b - - 0 1",
          "line": [
            "g8g1"
          ],
          "hint": "The rook checks from the g-file with the knight guarding it.",
          "explain": "Rg1+ is protected by the knight on f3, so the king cannot take it. The rook covers g2, the knight covers h2, and the pawn on e4 protects the knight: hook mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Epaulette mate: the king's own pieces sit on both sides like shoulder pads, and the queen mates from the front.",
          "fen": "3rkr2/8/8/8/8/1Q6/8/6K1 w - - 0 1",
          "line": [
            "b3e6"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "Qe6+ checks from the front. Black's own rooks on d8 and f8 sit on both sides of the king like shoulder pads, and the queen covers d7, e7 and f7: epaulette mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "text": "Mirror image.",
          "fen": "2rkr3/8/8/8/8/6Q1/8/1K6 w - - 0 1",
          "line": [
            "g3d6"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "Qd6+ checks from the front. Black's own rooks on c8 and e8 sit on both sides of the king like shoulder pads, and the queen covers c7, d7 and e7: epaulette mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Now as Black.",
          "fen": "6k1/8/1q6/8/8/8/8/3RKR2 b - - 0 1",
          "line": [
            "b6e3"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "Qe3+ checks from the front. White's own rooks on d1 and f1 sit on both sides of the king like shoulder pads, and the queen covers d2, e2 and f2: epaulette mate."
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
          "text": "Find the mate. Do you recognise the pattern?",
          "fen": "1k6/8/8/8/1n6/8/PP6/KR6 b - - 0 1",
          "line": [
            "b4c2"
          ],
          "hint": "Which knight jump checks the king in the corner?",
          "explain": "Nc2+ checks the king on a1 and nothing can capture the knight. White's own rook on b1 and pawns on a2 and b2 fill every escape square: smothered mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A rook and a knight against a king with a pawn beside it. Which rook move checks along the a-file?",
          "fen": "1k6/8/7r/8/8/8/KP1n4/8 b - - 0 1",
          "line": [
            "h6a6"
          ],
          "hint": "Check along the a-file.",
          "explain": "Ra6+ checks along the a-file. The knight on d2 covers b1 and b3, and White's own pawn fills b2: Anastasia's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A rook next to the king, guarded by a knight. Which rook move gives check?",
          "fen": "1k6/8/8/8/8/2n5/7r/K7 b - - 0 1",
          "line": [
            "h2a2"
          ],
          "hint": "Place the rook right next to the king, guarded by the knight.",
          "explain": "Ra2+ is guarded by the knight on c3, so the king cannot take it. The rook covers b2 and the knight covers b1: Arabian mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Two bishops on crossing diagonals. Which bishop move checks while the other covers the flight squares?",
          "fen": "1k6/8/4b3/2b5/8/8/4P3/4RK2 b - - 0 1",
          "line": [
            "e6h3"
          ],
          "hint": "One bishop checks, the other already covers the flight squares on the other diagonal.",
          "explain": "Bh3+ checks along the diagonal and covers g2. The bishop on c5 covers f2 and g1 on the crossing diagonal, and White's own rook and pawn fill e1 and e2: Boden's mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A rook check guarded by a bishop. Which rook move checks along the e-file?",
          "fen": "1k2r3/8/8/8/1b6/8/2P5/3K4 b - - 0 1",
          "line": [
            "e8e1"
          ],
          "hint": "The bishop on the long diagonal guards the square where the rook checks.",
          "explain": "Re1+ is protected by the bishop on b4, so the king cannot take it. The bishop also covers d2, the rook covers e2, and White's own pawn fills c2: Opera mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A rook, a knight and a pawn working together. Find the rook check that the knight guards.",
          "fen": "kr6/8/8/8/3p4/2n5/8/K7 b - - 0 1",
          "line": [
            "b8b1"
          ],
          "hint": "The rook checks from the b-file with the knight guarding it.",
          "explain": "Rb1+ is protected by the knight on c3, so the king cannot take it. The rook covers b2, the knight covers a2, and the pawn on d4 protects the knight: hook mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Two rooks beside the white king, like shoulder pads. Which queen move checks from the front?",
          "fen": "1k6/8/6q1/8/8/8/8/2RKR3 b - - 0 1",
          "line": [
            "g6d3"
          ],
          "hint": "Check the king from the front, so the flight squares are covered.",
          "explain": "Qd3+ checks from the front. White's own rooks on c1 and e1 sit on both sides of the king, and the queen covers c2, d2 and e2: epaulette mate."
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
