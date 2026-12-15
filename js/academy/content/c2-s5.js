// Chapter 2, section 5: Mate in two. See docs/ACADEMY.md.
export default {
  "id": "c2s5",
  "title": "Mate in two",
  "blurb": "Forced mates two moves deep.",
  "lessons": [
    {
      "id": "c2s5l1",
      "title": "Check, then mate",
      "goal": "Find mate in two when the first move is a check",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "5k2/8/p3pP1R/3p2P1/3n1q1P/5B2/6K1/8 w - - 1 40",
          "line": [
            "h6h8",
            "f8f7",
            "f3h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rh8+ gives check and Kf7 is the only reply. Then Bh5# is checkmate.",
          "text": "Mate in two: your move, their reply, your mating move. A check often leaves them only one reply, so you can see the future."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "7k/ppp3p1/5BQp/8/8/1P6/P2q1PPP/4rRK1 b - - 0 27",
          "line": [
            "e1f1",
            "g1f1",
            "d2d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ gives check and Kxf1 is the only reply. Then Qd1# is checkmate. The first move lures a piece to a bad square."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "5bk1/2R4p/3p1p2/2pNpPp1/r7/5K2/r4B2/8 w - - 2 38",
          "line": [
            "d5f6",
            "g8h8",
            "c7h7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Nxf6+ gives check and Kh8 is the only reply. Then Rxh7# is checkmate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "k6r/pp6/5p2/8/2PQ4/4P1P1/P1q3P1/3RKR1r b - - 9 33",
          "line": [
            "h1f1",
            "e1f1",
            "h8h1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ gives check and Kxf1 is the only reply. Then Rh1# is checkmate. The first move lures a piece to a bad square."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "2k5/p1p5/r6B/3b4/8/3P4/PPP2P1P/R4RK1 b - - 0 31",
          "line": [
            "a6g6",
            "h6g5",
            "g6g5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rg6+ gives check and Bg5 is the only reply. Then Rxg5# is checkmate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "8/2p1p3/1p6/4R3/pPP2k1K/P7/4R3/6r1 b - - 0 44",
          "line": [
            "g1h1",
            "e2h2",
            "h1h2"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rh1+ gives check and Rh2 is the only reply. Then Rxh2# is checkmate."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1100
        }
      ]
    },
    {
      "id": "c2s5l2",
      "title": "Sacrifice to force mate",
      "goal": "Give up material to force a mate in two",
      "themes": [
        "mateIn2",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "2krr3/R5p1/1p6/8/1bP2P2/7p/1P2BP1P/5K1R b - - 1 22",
          "line": [
            "d8d1",
            "e2d1",
            "e8e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rd1+ gives check and Bxd1 is the only reply. Then Re1# is checkmate. The first move is a sacrifice.",
          "text": "A sacrifice is fine when it ends in mate. Which piece can you give away with check?"
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "4Qbk1/pp3ppp/8/8/5q2/1P5P/Pr4r1/3RR2K w - - 0 30",
          "line": [
            "e8f8",
            "g8f8",
            "d1d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf8+ gives check and Kxf8 is the only reply. Then Rd8# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "5k2/1p4pp/p7/2b1r2n/8/2N5/PPPB2PP/R6K b - - 1 20",
          "line": [
            "h5g3",
            "h2g3",
            "e5h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Ng3+ gives check and hxg3 is the only reply. Then Rh5# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "8/4RQ2/2p3pk/pp6/4P3/P7/BPP1q3/1KN4r b - - 0 37",
          "line": [
            "h1c1",
            "b1c1",
            "e2e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxc1+ gives check and Kxc1 is the only reply. Then Qe1# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "k1r2n2/p7/N1p5/P4P2/B3pp2/3P1Pr1/2P4K/1R6 w - - 3 38",
          "line": [
            "a4c6",
            "c8c6",
            "b1b8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bxc6+ gives check and Rxc6 is the only reply. Then Rb8# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "4r2k/q3r1pp/8/pp1B4/5P2/2P2QP1/PP4K1/7R w - - 9 30",
          "line": [
            "h1h7",
            "h8h7",
            "f3h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh7+ gives check and Kxh7 is the only reply. Then Qh5# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s5l3",
      "title": "Deflection and attraction",
      "goal": "Pull a defender away, or lure the king out",
      "themes": [
        "mateIn2",
        "deflection",
        "attraction"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "8/5pkp/7q/5b2/3b1Q2/1P1P1BP1/P3P1KP/5R2 b - - 4 33",
          "line": [
            "h6h3",
            "g2h1",
            "h3f1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qh3+ gives check and Kh1 is the only reply. Then Qxf1# is checkmate. The first move drags a defender away.",
          "text": "Deflection: force a defender to leave the square it guards, then mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "6k1/p4Rr1/4P2Q/3Pp1p1/2p1B3/2P3PK/Pq5P/8 b - - 5 36",
          "line": [
            "g5g4",
            "h3h4",
            "b2h2"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "g4+ gives check and Kh4 is the only reply. Then Qxh2# is checkmate. The first move drags a defender away."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "8/8/R6p/6pk/8/5p1P/1rr3P1/6RK w - - 0 48",
          "line": [
            "g2g4",
            "h5h4",
            "a6h6"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "g4+ gives check and Kh4 is the only reply. Then Rxh6# is checkmate. The first move drags a defender away."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "6k1/4Q2p/1p2p1p1/3pP3/2q5/7P/P3RPP1/2r1NK2 b - - 8 34",
          "line": [
            "c1e1",
            "f1e1",
            "c4c1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxe1+ gives check and Kxe1 is the only reply. Then Qc1# is checkmate. The first move is a sacrifice.",
          "text": "Attraction: lure the king or a defender to the square where the mate happens."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "3rr1k1/1Q3pp1/7p/8/1Pq5/P7/1R3PPP/5RK1 b - - 0 28",
          "line": [
            "c4f1",
            "g1f1",
            "d8d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf1+ gives check and Kxf1 is the only reply. Then Rd1# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "2q3rk/1p3Qpp/p2p1p2/3Pn3/7R/7P/6PK/8 w - - 3 40",
          "line": [
            "h4h7",
            "h8h7",
            "f7h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh7+ gives check and Kxh7 is the only reply. Then Qh5# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        }
      ]
    },
    {
      "id": "c2s5l4",
      "title": "Harder mates in two",
      "goal": "Find longer-looking mates with the same ideas",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "7k/p1p3p1/2np3p/1pq5/8/PPB3PP/2PQ4/1K6 w - - 0 36",
          "line": [
            "d2h6",
            "h8g8",
            "h6g7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxh6+ gives check and Kg8 is the only reply. Then Qxg7# is checkmate.",
          "text": "Same method. Look at every check, then at every capture."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "r7/pb4k1/1p1Np3/4N3/7r/8/PP2n1PP/3R1R1K b - - 3 26",
          "line": [
            "h4h2",
            "h1h2",
            "a8h8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh2+ gives check and Kxh2 is the only reply. Then Rh8# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "5r2/p1pQ2pp/3bB1k1/4p3/3nN3/3P4/PP4PP/2B3K1 b - - 6 22",
          "line": [
            "d4e2",
            "g1h1",
            "f8f1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Ne2+ gives check and Kh1 is the only reply. Then Rf1# is checkmate. A back rank mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "8/8/8/6pp/3p2k1/3B1R2/6K1/2r5 w - - 3 53",
          "line": [
            "d3f5",
            "g4h4",
            "f3h3"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bf5+ gives check and Kh4 is the only reply. Then Rh3# is checkmate."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "5r1k/p5p1/2p4p/5p2/2P3P1/PP5Q/1B2qbP1/7K w - - 0 37",
          "line": [
            "h3h6",
            "h8g8",
            "h6g7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxh6+ gives check and Kg8 is the only reply. Then Qxg7# is checkmate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "4q2k/6pp/5p2/P4Q2/Rb6/8/5PPP/3r1NK1 b - - 0 30",
          "line": [
            "d1f1",
            "g1f1",
            "e8e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ gives check and Kxf1 is the only reply. Then Qe1# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 1200,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c2s5l5",
      "title": "Mate in two: test",
      "goal": "A mixed test of mates in two",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "2r1r1k1/pp4pp/1n2p3/2b3N1/5N2/3BP1n1/P4PPP/5RK1 w - - 0 26",
          "line": [
            "d3h7",
            "g8h8",
            "f4g6"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bxh7+ gives check, and Black's best answer is Kh8. Then Ng6# is checkmate."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "r4rk1/pR6/3p2p1/6Np/2n1P1Nq/8/P5PP/6RK w - - 0 28",
          "line": [
            "g4h6",
            "g8h8",
            "b7h7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Nh6+ gives check and Kh8 is the only reply. Then Rh7# is checkmate."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "fen": "6rk/5Qpp/4N3/3p4/8/2n1q3/6PP/5R1K w - - 2 25",
          "line": [
            "f7g8",
            "h8g8",
            "f1f8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxg8+ gives check and Kxg8 is the only reply. Then Rf8# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "fen": "2r3k1/pp1Q3p/4p3/4Bp2/P1qP1PpN/2P1K1P1/1P5r/4R3 b - - 9 38",
          "line": [
            "c4c3",
            "b2c3",
            "c8c3"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxc3+ gives check and bxc3 is the only reply. Then Rxc3# is checkmate. The first move is a sacrifice."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 1,
          "minRating": 1300,
          "maxRating": 1700
        }
      ]
    }
  ]
};
