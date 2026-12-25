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
          "say": "White to play. Mate in two: check first, and the reply is forced.",
          "prompt": "White to play. Mate in two.",
          "text": "Mate in two: your move, their reply, your mating move. A check often leaves them only one reply, so you can see the future.",
          "fen": "5k2/8/p3pP1R/3p2P1/3n1q1P/5B2/6K1/8 w - - 1 40",
          "line": [
            "h6h8",
            "f8f7",
            "f3h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rh8+ leaves the king only f7. Then Bh5+ is mate: the pawn on f6 (guarded by g5) covers e7 and g7, the rook on h8 covers e8, f8 and g8, and Black's own pawn fills e6.",
          "done": "Yes! Rh8+ leaves the king only f7, and then Bh5+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Mate in two. Capture with check.",
          "prompt": "Black to play. Mate in two.",
          "text": "Start with a capture that comes with check. The king must take, and that drags it to a worse square.",
          "fen": "7k/ppp3p1/5BQp/8/8/1P6/P2q1PPP/4rRK1 b - - 0 27",
          "line": [
            "e1f1",
            "g1f1",
            "d2d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ forces Kxf1, dragging the king off g1. Then Qd1+ is mate: White's own pawns fill f2 and g2, the queen covers e1 and e2, and g1 is on her line.",
          "done": "Exactly. Rxf1+ drags the king off g1, and then Qd1+ is mate."
        },
        {
          "type": "move",
          "say": "Mate in two. Which knight capture checks and forces the king to h8?",
          "prompt": "White to play. Mate in two.",
          "text": "A check that leaves only one reply. Which capture with the knight forces the king into the corner?",
          "fen": "5bk1/2R4p/3p1p2/2pNpPp1/r7/5K2/r4B2/8 w - - 2 38",
          "line": [
            "d5f6",
            "g8h8",
            "c7h7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Nxf6+ leaves the king only h8, because the rook on c7 covers g7. Then Rxh7+ is mate: the knight on f6 guards the rook, and the rook covers g7 while the knight covers g8.",
          "done": "Nice one. Nxf6+ leaves only Kh8, then Rxh7+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Sacrifice a rook with check. Where does the king end up?",
          "prompt": "Black to play. Mate in two.",
          "text": "Sacrifice a rook with check. The king has to take it, so ask where it ends up.",
          "fen": "k6r/pp6/5p2/8/2PQ4/4P1P1/P1q3P1/3RKR1r b - - 9 33",
          "line": [
            "h1f1",
            "e1f1",
            "h8h1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ forces Kxf1, which puts the king on f1. Then Rh1+ is mate: the queen on c2 covers e2 and f2, White's own pawn fills g2, and e1 is behind the king on the rook's line.",
          "done": "Spot on. Rxf1+ forces Kxf1, then Rh1+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. A rook check that leaves only one answer.",
          "prompt": "Black to play. Mate in two.",
          "text": "A check can force a block. Which rook check gives White only one way to answer?",
          "fen": "2k5/p1p5/r6B/3b4/8/3P4/PPP2P1P/R4RK1 b - - 0 31",
          "line": [
            "a6g6",
            "h6g5",
            "g6g5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rg6+ forces the bishop to block on g5, because the bishop on d5 covers h1 so the king cannot step there. Then Rxg5+ takes it: Bd5 covers g2 and h1, and White's own rook and pawns fill f1, f2 and h2.",
          "done": "That's it. Rg6+ forces a block on g5, then Rxg5+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Check along the h-file. Count the king's squares.",
          "prompt": "Black to play. Mate in two.",
          "text": "Check along the h-file and count how few squares the white king has.",
          "fen": "8/2p1p3/1p6/4R3/pPP2k1K/P7/4R3/6r1 b - - 0 44",
          "line": [
            "g1h1",
            "e2h2",
            "h1h2"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rh1+ can only be met by a block on h2, because the black king covers g3, g4 and g5 and h5 is on the rook's line. Then Rxh2+ takes the blocker with mate.",
          "done": "Right. Rh1+ can only be met by a block on h2, then Rxh2+ is mate."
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
          "say": "Black to play. Mate in two. Sacrifice with check!",
          "prompt": "Black to play. Mate in two.",
          "text": "A sacrifice is fine when it ends in mate. Which piece can you give away with check?",
          "fen": "2krr3/R5p1/1p6/8/1bP2P2/7p/1P2BP1P/5K1R b - - 1 22",
          "line": [
            "d8d1",
            "e2d1",
            "e8e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rd1+ forces Bxd1, which pulls the bishop off e2 where it blocked the e-file. Then Re1+ is protected by the bishop on b4, so the king cannot take it, and the pawn on h3 covers g2.",
          "done": "Yes! Rd1+ forces Bxd1, which unblocks the e-file, then Re1+ is mate."
        },
        {
          "type": "move",
          "say": "Give up the queen with check to drag the king onto f8.",
          "prompt": "White to play. Mate in two.",
          "text": "Give up the queen with check to drag the king onto f8. Then the rook finishes.",
          "fen": "4Qbk1/pp3ppp/8/8/5q2/1P5P/Pr4r1/3RR2K w - - 0 30",
          "line": [
            "e8f8",
            "g8f8",
            "d1d8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf8+ forces the king to take on f8, away from its shelter. Then Rd8+ is mate: the rook on e1 covers e7 and e8, and Black's own pawns fill f7 and g7.",
          "done": "Beautiful. Qxf8+ forces Kxf8, then Rd8+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. A knight check that White can only take.",
          "prompt": "Black to play. Mate in two.",
          "text": "A knight check that White can only answer by taking it. What does that do to the h-file?",
          "fen": "5k2/1p4pp/p7/2b1r2n/8/2N5/PPPB2PP/R6K b - - 1 20",
          "line": [
            "h5g3",
            "h2g3",
            "e5h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Ng3+ forces hxg3, which pulls the h-pawn off the h-file. Then Rh5+ is mate: the bishop on c5 covers g1, White's own pawn fills g2, and the rook covers h2.",
          "done": "Nice one. Ng3+ forces hxg3, which opens the h-file, then Rh5+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Take the knight with check, then bring the queen.",
          "prompt": "Black to play. Mate in two.",
          "text": "Take the knight with check and force the king to recapture. Then bring the queen.",
          "fen": "8/4RQ2/2p3pk/pp6/4P3/P7/BPP1q3/1KN4r b - - 0 37",
          "line": [
            "h1c1",
            "b1c1",
            "e2e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxc1+ forces Kxc1, which puts the king on the first rank in front of its own pawns. Then Qe1+ is mate: the pawns fill b2 and c2, the queen covers d1 and d2, and b1 is on her line.",
          "done": "Exactly. Rxc1+ forces Kxc1, then Qe1+ is mate."
        },
        {
          "type": "move",
          "say": "Bishop takes with check, and the rook must recapture.",
          "prompt": "White to play. Mate in two.",
          "text": "Bishop takes with check, and the rook must recapture. Where was that rook needed?",
          "fen": "k1r2n2/p7/N1p5/P4P2/B3pp2/3P1Pr1/2P4K/1R6 w - - 3 38",
          "line": [
            "a4c6",
            "c8c6",
            "b1b8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bxc6+ forces Rxc6, which pulls the rook off c8 where it guarded b8. Then Rb8+ is protected by the knight on a6, so the king cannot take it, and Black's own pawn fills a7.",
          "done": "Spot on. Bxc6+ forces Rxc6, which leaves b8 unguarded, then Rb8+ is mate."
        },
        {
          "type": "move",
          "say": "Sacrifice the rook with check to pull the king onto h7.",
          "prompt": "White to play. Mate in two.",
          "text": "A rook sacrifice with check pulls the king onto h7. Then the queen finishes.",
          "fen": "4r2k/q3r1pp/8/pp1B4/5P2/2P2QP1/PP4K1/7R w - - 9 30",
          "line": [
            "h1h7",
            "h8h7",
            "f3h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh7+ forces Kxh7, which puts the king on the h-file. Then Qh5+ is mate: the bishop on d5 covers g8, the queen covers g6, h6 and h8, and Black's own pawn fills g7.",
          "done": "That's it. Rxh7+ forces Kxh7, then Qh5+ is mate."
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
          "say": "Black to play. Deflection: force a defender off its post, then mate.",
          "prompt": "Black to play. Mate in two.",
          "text": "Deflection: force a defender to leave the square it guards, then mate.",
          "fen": "8/5pkp/7q/5b2/3b1Q2/1P1P1BP1/P3P1KP/5R2 b - - 4 33",
          "line": [
            "h6h3",
            "g2h1",
            "h3f1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qh3+ is guarded by the bishop on f5, so the king must go to h1. Then Qxf1+ takes the rook with mate: the bishop on d4 and the queen cover g1, the queen covers g2, and White's own pawn fills h2.",
          "done": "Yes! Qh3+ forces Kh1, then Qxf1+ takes the rook with mate."
        },
        {
          "type": "move",
          "say": "Black to play. Push a pawn with check. The king has one square.",
          "prompt": "Black to play. Mate in two.",
          "text": "Push a pawn with check. The king has one square, and that is where the queen strikes.",
          "fen": "6k1/p4Rr1/4P2Q/3Pp1p1/2p1B3/2P3PK/Pq5P/8 b - - 5 36",
          "line": [
            "g5g4",
            "h3h4",
            "b2h2"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "g4+ is protected by the rook on g7, so the king must go to h4. Then Qxh2+ is mate: the rook covers g5, the pawn on g4 covers h3, and White's own pawn fills g3.",
          "done": "Right. g4+ forces Kh4, then Qxh2+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. A protected pawn check leaves the king one square.",
          "prompt": "White to play. Mate in two.",
          "text": "A protected pawn check leaves the king one square, h4. Then bring the rook.",
          "fen": "8/8/R6p/6pk/8/5p1P/1rr3P1/6RK w - - 0 48",
          "line": [
            "g2g4",
            "h5h4",
            "a6h6"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "g4+ is protected by the pawn on h3 and the rook on g1, so the king must go to h4. Then Rxh6+ is mate: the rook on g1 covers g3, the pawn on g4 covers h5, and Black's own pawn fills g5.",
          "done": "Nice one. g4+ forces Kh4, then Rxh6+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Attraction: lure a piece onto the mating square.",
          "prompt": "Black to play. Mate in two.",
          "text": "Attraction: lure the king or a defender to the square where the mate happens.",
          "fen": "6k1/4Q2p/1p2p1p1/3pP3/2q5/7P/P3RPP1/2r1NK2 b - - 8 34",
          "line": [
            "c1e1",
            "f1e1",
            "c4c1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxe1+ forces Kxe1, because the rook on e2 is pinned by the queen on c4. Then Qc1+ is mate: the queen covers d1 and d2, White's own rook and pawn fill e2 and f2, and f1 is on her line.",
          "done": "Spot on. Rxe1+ forces Kxe1, since the e2 rook is pinned. Then Qc1+ is mate."
        },
        {
          "type": "move",
          "say": "Sacrifice the queen with check. The king must take, then mate.",
          "prompt": "Black to play. Mate in two.",
          "text": "Sacrifice the queen with check. The king must take it, and then a rook mates.",
          "fen": "3rr1k1/1Q3pp1/7p/8/1Pq5/P7/1R3PPP/5RK1 b - - 0 28",
          "line": [
            "c4f1",
            "g1f1",
            "d8d1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxf1+ forces Kxf1, dragging the king onto f1. Then Rd1+ is mate: the rook on e8 covers e1 and e2, White's own pawns fill f2 and g2, and g1 is on the rook's line.",
          "done": "Beautiful. Qxf1+ forces Kxf1, then Rd1+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. Sacrifice the rook with check, then the queen mates.",
          "prompt": "White to play. Mate in two.",
          "text": "Sacrifice the rook with check, and the queen finishes on h5.",
          "fen": "2q3rk/1p3Qpp/p2p1p2/3Pn3/7R/7P/6PK/8 w - - 3 40",
          "line": [
            "h4h7",
            "h8h7",
            "f7h5"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh7+ forces Kxh7, pulling the king onto the h-file. Then Qh5+ is mate: the queen covers g6, h6 and h8, and Black's own pawn and rook fill g7 and g8.",
          "done": "Exactly. Rxh7+ forces Kxh7, then Qh5+ is mate."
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
          "say": "White to play. Look at every check, then every capture.",
          "prompt": "White to play. Mate in two.",
          "text": "Same method. Look at every check, then at every capture.",
          "fen": "7k/p1p3p1/2np3p/1pq5/8/PPB3PP/2PQ4/1K6 w - - 0 36",
          "line": [
            "d2h6",
            "h8g8",
            "h6g7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxh6+ cannot be taken, because the pawn on g7 is pinned by the bishop on c3, so the king must go to g8. Then Qxg7+ is mate: the bishop guards the queen, who covers f7, f8, h7 and h8.",
          "done": "Yes! Qxh6+ is safe because the g7 pawn is pinned. Then Qxg7+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Sacrifice a rook with check, then mate on the h-file.",
          "prompt": "Black to play. Mate in two.",
          "text": "A rook sacrifice with check forces the king to recapture. Then look for a rook mate on the h-file.",
          "fen": "r7/pb4k1/1p1Np3/4N3/7r/8/PP2n1PP/3R1R1K b - - 3 26",
          "line": [
            "h4h2",
            "h1h2",
            "a8h8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxh2+ forces Kxh2, dragging the king onto h2. Then Rh8+ is mate: the knight on e2 covers g1 and g3, White's own pawn fills g2, and h1 and h3 are on the rook's line.",
          "done": "That's it. Rxh2+ forces Kxh2, then Rh8+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. A knight check sends the king to the corner.",
          "prompt": "Black to play. Mate in two.",
          "text": "A knight check forces the king to the corner. Then the rook mates on the f-file.",
          "fen": "5r2/p1pQ2pp/3bB1k1/4p3/3nN3/3P4/PP4PP/2B3K1 b - - 6 22",
          "line": [
            "d4e2",
            "g1h1",
            "f8f1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Ne2+ leaves the king only h1. Then Rf1+ is mate: White's own pawns fill g2 and h2, and g1 is covered by both the rook and the knight.",
          "done": "Nice one. Ne2+ leaves only Kh1, then Rf1+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. A protected bishop check pushes the king to h4.",
          "prompt": "White to play. Mate in two.",
          "text": "A protected bishop check pushes the king to h4. Then bring the rook to the h-file.",
          "fen": "8/8/8/6pp/3p2k1/3B1R2/6K1/2r5 w - - 3 53",
          "line": [
            "d3f5",
            "g4h4",
            "f3h3"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bf5+ is protected by the rook on f3, so the king cannot take it and must go to h4. Then Rh3+ is mate: the king on g2 and the bishop both guard the rook, the bishop covers g4, and Black's own pawns fill g5 and h5.",
          "done": "Spot on. Bf5+ is guarded by the rook, so Kh4 is forced, then Rh3+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. The g7 pawn is pinned. Take on h6 with check.",
          "prompt": "White to play. Mate in two.",
          "text": "The pawn on g7 is pinned. Take on h6 with check and see where the king can go.",
          "fen": "5r1k/p5p1/2p4p/5p2/2P3P1/PP5Q/1B2qbP1/7K w - - 0 37",
          "line": [
            "h3h6",
            "h8g8",
            "h6g7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxh6+ cannot be taken, because the pawn on g7 is pinned by the bishop on b2, so the king goes to g8. Then Qxg7+ is mate: the bishop guards the queen, and Black's own rook fills f8.",
          "done": "Right. Qxh6+ Kg8, then Qxg7+ is mate. The pinned pawn cannot take back."
        },
        {
          "type": "move",
          "say": "Black to play. Give up a rook with check, then bring the queen.",
          "prompt": "Black to play. Mate in two.",
          "text": "Give up a rook with check, then bring the queen to the first rank.",
          "fen": "4q2k/6pp/5p2/P4Q2/Rb6/8/5PPP/3r1NK1 b - - 0 30",
          "line": [
            "d1f1",
            "g1f1",
            "e8e1"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Rxf1+ forces Kxf1, dragging the king onto f1. Then Qe1+ is protected by the bishop on b4, so the king cannot take it, and White's own pawns fill f2 and g2.",
          "done": "Exactly. Rxf1+ forces Kxf1, then Qe1+ is mate, guarded by the bishop."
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
          "say": "White to play. Take on h7 with check, guarded by the knight.",
          "prompt": "White to play. Mate in two.",
          "text": "Take on h7 with check: your knight protects the bishop. Then find the knight mate.",
          "fen": "2r1r1k1/pp4pp/1n2p3/2b3N1/5N2/3BP1n1/P4PPP/5RK1 w - - 0 26",
          "line": [
            "d3h7",
            "g8h8",
            "f4g6"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Bxh7+ is protected by the knight on g5, so the king cannot take it. After Kh8, Ng6+ is mate: the bishop on h7 covers g8, Black's own pawn fills g7, and nothing can capture the knight.",
          "done": "Yes! Bxh7+ Kh8, then Ng6+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. Knight check first: the king has one square.",
          "prompt": "White to play. Mate in two.",
          "text": "A knight check first. The king has one square, and the rook mates there.",
          "fen": "r4rk1/pR6/3p2p1/6Np/2n1P1Nq/8/P5PP/6RK w - - 0 28",
          "line": [
            "g4h6",
            "g8h8",
            "b7h7"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Nh6+ leaves the king only h8, because the rook on b7 covers g7. Then Rh7+ is protected by the knight on g5, so the king cannot take it, and the knight on h6 covers g8.",
          "done": "Spot on. Nh6+ leaves only Kh8, then Rh7+ is mate."
        },
        {
          "type": "move",
          "say": "White to play. Sacrifice the queen with check, then the rook mates.",
          "prompt": "White to play. Mate in two.",
          "text": "Sacrifice the queen with check, then bring the rook with mate.",
          "fen": "6rk/5Qpp/4N3/3p4/8/2n1q3/6PP/5R1K w - - 2 25",
          "line": [
            "f7g8",
            "h8g8",
            "f1f8"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxg8+ forces Kxg8. Then Rf8+ is protected by the knight on e6, so the king cannot take it, and Black's own pawns fill g7 and h7.",
          "done": "Beautiful. Qxg8+ forces Kxg8, then Rf8+ is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Give up the queen with check to open the c-file.",
          "prompt": "Black to play. Mate in two.",
          "text": "Give up the queen with check to open the c-file for your rook.",
          "fen": "2r3k1/pp1Q3p/4p3/4Bp2/P1qP1PpN/2P1K1P1/1P5r/4R3 b - - 9 38",
          "line": [
            "c4c3",
            "b2c3",
            "c8c3"
          ],
          "hint": "Start with a check. Think about how the king can answer it.",
          "explain": "Qxc3+ forces bxc3, which opens the c-file. Then Rxc3+ is mate: the rook on h2 covers d2, e2 and f2, the pawns on f5 and g4 cover e4 and f3, and White's own pieces fill d4 and f4.",
          "done": "That's it. Qxc3+ forces bxc3, then Rxc3+ is mate."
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
