// Chapter 2, section 1: Mate in one. See docs/ACADEMY.md.
export default {
  "id": "c2s1",
  "title": "Mate in one",
  "blurb": "Spot the checkmate on the board.",
  "lessons": [
    {
      "id": "c2s1l1",
      "title": "Spot the checkmate",
      "goal": "Tell check from checkmate and mate in one",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Checkmate: the king is attacked and cannot escape. Find it!",
          "prompt": "White to play. Checkmate in one.",
          "text": "Checkmate means the king is in check and no legal move gets it out: it cannot step away, capture the attacker or block. Find the rook check that leaves none of those.",
          "fen": "7k/8/6K1/8/8/8/8/R7 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. Your king on g6 covers g7 and h7, the rook covers g8, and nothing can capture the rook or block the check.",
          "done": "Yes! Ra8 attacks the king and every escape is covered. That is checkmate."
        },
        {
          "type": "squares",
          "say": "Black is in check. Tap every square the king can go to.",
          "prompt": "Black is in check. Tap every square the king can go to.",
          "text": "Check is not mate while the king still has a safe square.",
          "fen": "4k3/8/8/8/8/8/4Q3/4K3 b - - 0 1",
          "targets": [
            "d8",
            "f8",
            "d7",
            "f7"
          ],
          "rule": "moves:e8",
          "explain": "The queen covers the whole e-file, so e7 is forbidden. The four other squares are free, so this is only check.",
          "done": "Right. The queen covers the e-file, so four squares are free. A free square means check, not mate."
        },
        {
          "type": "move",
          "say": "The queen checks you. Black to play: capture her!",
          "prompt": "Black to play. Capture the queen.",
          "fen": "6k1/6Q1/8/8/8/8/8/4K3 b - - 0 1",
          "line": [
            "g8g7"
          ],
          "hint": "Nothing protects the queen. The king can take it.",
          "explain": "Nothing guards the queen on g7, so the king simply takes her. A queen next to the king needs a guard.",
          "done": "Exactly. Nothing guarded her, so the king simply takes. A queen next to the king needs a guard."
        },
        {
          "type": "move",
          "say": "Put the queen next to the king, guarded by yours.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g7"
          ],
          "hint": "Put the queen next to the king on a square your own king protects.",
          "explain": "Qg7 checks the king, and your king on f6 guards the queen, so Kxg7 is illegal. Every other square near h8 is covered as well: checkmate.",
          "text": "Your king can guard the queen. Put her next to the enemy king, on a square your king protects.",
          "done": "Beautiful. Kxg7 is illegal because your king guards the queen. That is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Checkmate with the rook.",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "7r/8/8/8/8/4k3/8/4K3 b - - 0 1",
          "line": [
            "h8h1"
          ],
          "hint": "Check along the first rank.",
          "explain": "Rh1 attacks the white king along the first rank. Your king on e3 covers d2, e2 and f2, and the rook covers d1 and f1.",
          "text": "You can mate as Black too. Same idea, the board is just turned.",
          "done": "That's it. Same idea for Black: check along the first rank and the king has no squares."
        },
        {
          "type": "move",
          "say": "Mate on the edge. Slide the rook to the eighth rank.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4k3/8/4K3/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1h8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Rh8 checks along the eighth rank. The white king covers d7, e7 and f7, so the king is trapped.",
          "text": "A rook mates on the edge of the board.",
          "done": "Nice one. The white king covers d7, e7 and f7, so the black king is trapped."
        },
        {
          "type": "move",
          "say": "Queen mate. Your king covers two squares, she does the rest.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/8/6K1/8/8/8/8/3Q4 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qd8 checks along the eighth rank. Your king covers g7 and h7, and the queen covers g8. The king has nowhere to go.",
          "text": "Now two squares are covered by your king, the rest by the queen.",
          "done": "Spot on. The king covers g7 and h7, the queen covers g8. Nowhere to go."
        }
      ]
    },
    {
      "id": "c2s1l2",
      "title": "Queen mates",
      "goal": "Find checkmates with the queen",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Your king takes the squares in front. Mate on the edge!",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/1K6/8/8/8/7Q/8 w - - 0 1",
          "line": [
            "h2h8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qh8 checks along the eighth rank. Your king on b6 covers a7 and b7, so the king on a8 has no square.",
          "text": "The queen can mate from far away. Your king takes the squares next to the enemy king, the queen takes the edge.",
          "done": "Yes! Qh8 checks along the eighth rank. Your king covers a7 and b7, so nothing is left."
        },
        {
          "type": "move",
          "say": "Queen to the edge, king in front. Find the mate.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qg8 checks along the eighth rank and covers c8 and e8. Your king on d6 covers c7, d7 and e7.",
          "text": "Same idea in the middle of the edge. Your king covers three squares in front of the enemy king.",
          "done": "Exactly. Qg8 checks and covers c8 and e8, while your king covers c7, d7 and e7."
        },
        {
          "type": "move",
          "say": "Capture with check. Which piece guards your queen?",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5rk1/5ppp/8/8/8/3B3Q/5PPP/6K1 w - - 0 1",
          "line": [
            "h3h7"
          ],
          "hint": "Capture the pawn in front of the king. Who guards that square?",
          "explain": "Qxh7 is guarded by the bishop on d3, so the king cannot take it. The rook on f8 blocks f8 and the pawns block f7 and g7.",
          "text": "A queen next to the king needs a guard. Here your bishop on d3 guards h7.",
          "done": "Nice one. The bishop on d3 guards h7, and the king's own pieces block its escapes."
        },
        {
          "type": "move",
          "say": "Black to play. Queen next to the king, guarded by yours.",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6q1/8/8/8/8/5k2/8/7K b - - 0 1",
          "line": [
            "g8g2"
          ],
          "hint": "Put the queen next to the king, guarded by your own king.",
          "explain": "Qg2 is guarded by the king on f3. It checks h1 and covers g1 and h2, so the white king is mated.",
          "text": "Black queen and king against the white king in the corner.",
          "done": "That's it. Qg2 is guarded by the king on f3 and covers g1 and h2: mate."
        },
        {
          "type": "move",
          "say": "Black to play. A pawn guards your queen. Find the mate.",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "4k3/8/8/8/8/6p1/q7/7K b - - 0 1",
          "line": [
            "a2h2"
          ],
          "hint": "Which square next to the white king does your g3 pawn protect?",
          "explain": "Qh2 is protected by the pawn on g3, so Kxh2 is not possible. The queen also covers g1 and g2.",
          "text": "This time a pawn guards the queen.",
          "done": "Spot on. The g3 pawn protects h2, so the king cannot capture. Mate."
        },
        {
          "type": "move",
          "say": "A knight guards the queen. Find the mate.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/6p1/8/5N2/3Q4/8/8/6K1 w - - 0 1",
          "line": [
            "d4g7"
          ],
          "hint": "Capture the pawn on g7. Is the square guarded?",
          "explain": "Qxg7 is guarded by the knight on f5. The queen checks h8 and covers g8 and h7: checkmate.",
          "text": "A knight can guard the queen too.",
          "done": "Right. Qxg7 is guarded by the knight on f5, so the king cannot take her."
        },
        {
          "type": "move",
          "say": "Capture with check. A protected queen next to the king.",
          "prompt": "White to play. Checkmate in one.",
          "text": "A queen next to the king is deadly if she is protected. Take a piece with check, and make sure one of your pieces guards the square.",
          "fen": "Q4rk1/6pp/p7/1p6/8/8/q5PP/5R1K w - - 1 31",
          "line": [
            "a8f8"
          ],
          "hint": "Capture the rook on f8. Your other rook looks down the open f-file.",
          "explain": "Qxf8+ takes the rook, and the rook on f1 guards the queen along the open f-file, so the king cannot take her. The pawns on g7 and h7 box the king in, and h8 is on the queen's line.",
          "alt": [
            "f1f8"
          ],
          "done": "Beautiful. Qxf8+ is guarded by the rook down the open f-file, and the pawns box the king in."
        },
        {
          "type": "move",
          "say": "Check next to the king, on a square a pawn guards.",
          "prompt": "White to play. Checkmate in one.",
          "text": "The king is on the edge with a pawn at its feet. Find the check next to it that one of your pawns protects.",
          "fen": "8/1Q6/6p1/k1p5/p1P1B3/q6P/4n1PK/8 w - - 3 46",
          "line": [
            "b7b5"
          ],
          "hint": "Put the queen on the b-file, next to the king, where the pawn on c4 guards her.",
          "explain": "Qb5+ is protected by the pawn on c4, so Kxb5 is illegal. The queen covers a6, b4 and b6, and Black's own pawn on a4 blocks the last square.",
          "done": "Yes! Qb5+ is guarded by the c4 pawn, so the king cannot take. Black's own pawn blocks a4."
        }
      ]
    },
    {
      "id": "c2s1l3",
      "title": "Rook mates",
      "goal": "Find checkmates with the rook",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Rook mate along a file. Your king helps.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/k1K5/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1a1"
          ],
          "hint": "Which file does the black king stand on?",
          "explain": "Ra1 checks along the a-file. Your king on c6 covers b5, b6 and b7, and the rook covers a5 and a7.",
          "text": "A rook can mate along a file too. Your king takes the squares in front of the enemy king.",
          "done": "Yes! Ra1 checks along the a-file. Your king covers b5, b6 and b7, the rook covers the rest."
        },
        {
          "type": "move",
          "say": "Black to play. Mate on the edge with your rook.",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "4K3/8/4k3/8/8/8/8/r7 b - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. Your king on e6 covers d7, e7 and f7, the rook covers d8 and f8.",
          "text": "Black rook against the white king on the edge.",
          "done": "Nice one. Ra8 checks along the eighth rank, and your king covers d7, e7 and f7."
        },
        {
          "type": "move",
          "say": "The kings face off. Check along the eighth rank.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/8/6K1/8/8/8/8/R7 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. Your king covers f7, g7 and h7, so f8 and h8 are the only squares and the rook covers both.",
          "text": "The kings face each other with one square between them.",
          "done": "Spot on. Your king takes f7, g7 and h7, and the rook covers f8 and h8."
        },
        {
          "type": "move",
          "say": "Check on the right line. Where does the king stand?",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/2K5/8/8/8/8/8/6R1 w - - 0 1",
          "line": [
            "g1a1"
          ],
          "hint": "The king stands on the a-file. Which rook move checks along it?",
          "explain": "Ra1 checks along the a-file and covers a7. Your king on c7 covers b7 and b8. A check on the eighth rank would let the king go to a7.",
          "text": "Careful, the check must come on the right line.",
          "done": "Exactly. Ra1 along the a-file covers a7. A check on the eighth rank lets the king slip to a7."
        },
        {
          "type": "squares",
          "say": "White played Ra8+. Tap the squares the king can escape to.",
          "prompt": "After Ra8+, tap every square the king can go to.",
          "fen": "R6k/8/8/6K1/8/8/8/8 b - - 0 1",
          "rule": "moves:h8",
          "targets": [
            "g7",
            "h7"
          ],
          "explain": "The rook covers g8, but the white king on g5 does not cover g7 or h7, so the king just steps away. Bring your king closer first.",
          "done": "Right. The king on g5 does not cover g7 or h7, so the king steps away. Bring your king closer first."
        },
        {
          "type": "move",
          "say": "Check along the file with a protected rook.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Check along the file the king stands on, with a rook that is protected. Your pawn and king cover the squares around.",
          "fen": "8/8/6R1/5KPk/8/8/p4P2/1r6 w - - 1 48",
          "line": [
            "g6h6"
          ],
          "hint": "The black king is on the h-file. Which rook move checks it and is protected?",
          "explain": "Rh6+ checks along the h-file, and the pawn on g5 guards the rook, so the king cannot take it. Your king on f5 covers g4, g5 and g6, and h4 is on the rook's line.",
          "done": "Yes! Rh6+ is guarded by the g5 pawn, so the king cannot take it."
        },
        {
          "type": "move",
          "say": "Check on the h-file from a square your pieces guard.",
          "prompt": "White to play. Checkmate in one.",
          "text": "The rook can check along the h-file, but it must be protected. Count how many of your pieces guard it.",
          "fen": "8/8/8/5Bpp/3p3k/5R2/6K1/2r5 w - - 5 54",
          "line": [
            "f3h3"
          ],
          "hint": "Check along the h-file from a square your pieces protect.",
          "explain": "Rh3+ is guarded twice, by the king on g2 and the bishop on f5, so the king cannot take it. Black's pawns fill g5 and h5, and the bishop covers g4.",
          "done": "Nice one. Rh3+ is guarded twice, by the king and the bishop. Black's pawns block the escapes."
        },
        {
          "type": "move",
          "say": "Black to play. Capture with check along the first rank.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Capture with check. Your king already guards the three squares in front of the enemy king.",
          "fen": "8/8/2R5/7p/1PP5/2k5/7P/2K1R1r1 b - - 8 35",
          "line": [
            "g1e1"
          ],
          "hint": "The first rank is open. Capture the rook on e1.",
          "explain": "Rxe1+ takes the rook and checks along the first rank. Your king covers b2, c2 and d2, the rook covers d1, and b1 is on the rook's line, so the king is trapped.",
          "done": "Beautiful. Rxe1+ takes the rook with check, and your king covers the squares in front."
        }
      ]
    },
    {
      "id": "c2s1l4",
      "title": "Bishop, knight and pawn mates",
      "goal": "Mate with the smaller pieces",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Bishop mate. The king is boxed in by its own pieces.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "kn6/pp6/8/3B4/8/8/8/1R4K1 w - - 0 1",
          "line": [
            "d5b7"
          ],
          "hint": "Capture the pawn in front of the king with the bishop.",
          "explain": "Bxb7 checks the king on a8. The rook on b1 guards b7, and a7 and b8 are blocked by Black's own pieces.",
          "text": "A king boxed in by its own pieces can be mated by a bishop. The rook on b1 guards b7.",
          "done": "Yes! Bxb7 checks, the rook guards it, and Black's own pieces block a7 and b8."
        },
        {
          "type": "move",
          "say": "Knights check with an L-jump. Find the mating jump.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/p7/8/3N4/8/8/8/1R4K1 w - - 0 1",
          "line": [
            "d5c7"
          ],
          "hint": "Which knight jump attacks a8?",
          "explain": "Nc7 checks the king on a8. The rook covers b7 and b8, and the pawn blocks a7.",
          "text": "A knight checks from an L-shaped jump. Nobody can block a knight check.",
          "done": "Exactly. Nc7 checks and nobody can block a knight. The rook covers b7 and b8, the pawn blocks a7."
        },
        {
          "type": "move",
          "say": "Check on the long diagonal. Your king helps.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6bk/4B3/6K1/8/8/8/8/8 w - - 0 1",
          "line": [
            "e7f6"
          ],
          "hint": "Check along the long diagonal.",
          "explain": "Bf6 checks along the long diagonal. Your king covers g7 and h7, and the bishop on g8 blocks the king's own flight square.",
          "text": "A bishop mates with a little help from the king.",
          "done": "Nice one. Bf6 checks, your king covers g7 and h7, and Black's bishop blocks g8."
        },
        {
          "type": "move",
          "say": "A pawn can mate too. Push it with check.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5bkr/6pp/5P2/8/8/8/8/5RK1 w - - 0 1",
          "line": [
            "f6f7"
          ],
          "hint": "Push the pawn one square.",
          "explain": "f7 checks the king. The rook on f1 guards the pawn, so Kxf7 is illegal, and every other square is taken by Black's own pieces.",
          "text": "A pawn attacks diagonally, so it can mate too. The rook on f1 will guard it.",
          "done": "That's it. The f7 pawn attacks the king, the rook guards it, and Black's pieces block the rest."
        },
        {
          "type": "move",
          "say": "Promote the pawn with checkmate.",
          "prompt": "White to play. Checkmate in one.",
          "text": "A pawn reaching the last rank becomes a new piece, often with mate.",
          "fen": "k7/2P5/1K6/8/8/8/8/8 w - - 0 1",
          "line": [
            "c7c8r"
          ],
          "hint": "Push the pawn and promote it to a rook.",
          "explain": "c8=R promotes with check along the eighth rank. The rook covers b8, your king on b6 covers a7 and b7, so the king on a8 is mated. A queen would work here too.",
          "alt": [
            "c7c8q"
          ],
          "done": "Spot on. c8=R checks along the eighth rank and your king covers a7 and b7. A queen works too."
        },
        {
          "type": "move",
          "say": "Black to play. A knight check cannot be blocked. Find it.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Knight checks cannot be blocked. Look for a jump that checks the king on h1 while the rook on g2 does the rest.",
          "fen": "6k1/pbR5/6p1/2p3Nn/8/1P1P3P/PBP3r1/7K b - - 1 31",
          "line": [
            "h5g3"
          ],
          "hint": "Which knight jump attacks h1?",
          "explain": "Ng3+ checks the king and cannot be blocked or taken. The rook on g2, protected by the bishop on b7, covers g1 and h2, so the king has no move.",
          "done": "Yes! Ng3+ cannot be taken or blocked, and the rook on g2 covers g1 and h2."
        },
        {
          "type": "move",
          "say": "Find the bishop check that nothing can block.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Your rook and pawns already seal most squares around the king. Find the bishop check that nothing can block.",
          "fen": "7R/5k2/p3pP2/3p2P1/3n1q1P/5B2/6K1/8 w - - 3 41",
          "line": [
            "f3h5"
          ],
          "hint": "Check along the diagonal toward f7.",
          "explain": "Bh5+ checks along the diagonal and nothing can block on g6. The pawn on f6 (guarded by g5) covers e7 and g7, the rook on h8 covers the eighth rank, and Black's own pawn fills e6.",
          "done": "Right. Bh5+ checks along the diagonal and nothing can block on g6. Your pawns and rook seal the rest."
        },
        {
          "type": "move",
          "say": "Capture with check. Your knight guards the bishop.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Capture with check, but only if the capturing bishop is protected. Which of your pieces guards b7 and the squares around?",
          "fen": "2kr4/1b3pp1/B3pn1p/2NnB3/8/2P1pP2/1K4PP/8 w - - 2 32",
          "line": [
            "a6b7"
          ],
          "hint": "Which bishop move captures with check on the long diagonal toward c8?",
          "explain": "Bxb7+ is guarded by the knight on c5, so the king cannot take it. The bishop on e5 covers c7 and b8, the knight covers d7, and Black's rook blocks d8.",
          "done": "Beautiful. Bxb7+ is guarded by the knight on c5, so the king cannot take it."
        }
      ]
    },
    {
      "id": "c2s1l5",
      "title": "Discovered and double check mates",
      "goal": "Mate by uncovering a second attacker",
      "themes": [
        "doubleCheck",
        "discoveredCheck"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Which piece blocks the rook's check? Tap it.",
          "prompt": "Tap the piece that blocks the rook's check.",
          "fen": "4k3/8/8/4N3/8/8/8/4R1K1 w - - 0 1",
          "targets": [
            "e5"
          ],
          "marks": {
            "arrows": [
              {
                "from": "e1",
                "to": "e8",
                "color": "red"
              }
            ]
          },
          "explain": "A discovered check moves one piece out of the way so another gives check. A double check has two pieces checking, and then only a king move helps.",
          "done": "Yes! Move the knight and the rook gives check. That is a discovered check."
        },
        {
          "type": "move",
          "say": "Move the knight: uncover the rook and guard f8.",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3rk3/3p1p2/8/4N3/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e5g6"
          ],
          "hint": "The knight must uncover the rook and guard the f8 square.",
          "explain": "Ng6 uncovers the rook's check on the e-file and covers f8 and e7. The pawns and the rook block the other squares.",
          "text": "Move the knight so the rook checks, and so the knight also covers f8.",
          "done": "Nice one. Ng6 uncovers the rook's check and covers f8 and e7. The rest is blocked."
        },
        {
          "type": "move",
          "say": "Double check: two pieces attack the king at once. Find it!",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6rk/7p/8/4N3/8/8/1B6/6K1 w - - 0 1",
          "line": [
            "e5g6"
          ],
          "hint": "A knight jump that checks and opens the diagonal from b2.",
          "explain": "Ng6 checks the king and uncovers the bishop on b2: two checks at once. The king has no safe square, so it is mate.",
          "text": "Open the bishop's diagonal with a knight check: a double check.",
          "done": "Exactly. Ng6 checks and uncovers the bishop too. The king can only move, and has no square."
        },
        {
          "type": "move",
          "say": "Promote with a double check. Which pawn move?",
          "prompt": "White to play. Checkmate in one.",
          "text": "A double check. Which move gives two checks at once?",
          "fen": "3rr1nk/p1q2p1P/1ppb4/3p1b2/3P4/PP2PP2/1B3K2/6QR w - - 0 34",
          "line": [
            "h7g8q"
          ],
          "hint": "Pawns check diagonally. Is there a pawn move that finishes the game?",
          "explain": "hxg8=Q+ promotes with capture and uncovers the rook on h1 along the h-file: a double check. The king cannot take on g8, because the queen on g1 guards it, and g7 and h7 are covered.",
          "alt": [
            "h7g8r"
          ],
          "done": "Spot on. hxg8=Q checks and uncovers the rook on h1 as well. Two checks at once."
        },
        {
          "type": "move",
          "say": "Black to play. Another double check, with your pawn.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Another double check.",
          "fen": "1k5r/p1p5/8/6q1/1PPQ4/P2P1B2/7p/1R4RK b - - 0 33",
          "line": [
            "h2g1q"
          ],
          "hint": "Pawns check diagonally. Is there a pawn move that finishes the game?",
          "explain": "hxg1=Q+ promotes with capture and uncovers the rook on h8 along the h-file: a double check. The queen on g5 guards g1, so the king cannot take, and g2 and h2 are covered.",
          "alt": [
            "h2g1r"
          ],
          "done": "That's it. hxg1=Q promotes with capture and uncovers the rook on h8. The king cannot take."
        },
        {
          "type": "puzzles",
          "theme": "doubleCheck",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "discoveredCheck",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c2s1l6",
      "title": "Mate in one: test",
      "goal": "Find the mate in one, whatever the piece",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. A queen check that leaves no square.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Look for a queen move that checks and leaves the white king no safe square.",
          "fen": "7k/1p4p1/p6p/3p4/1P1q1Q2/P7/5RPP/5K2 b - - 0 31",
          "line": [
            "d4d1"
          ],
          "hint": "Think about the first rank: which queen move checks and covers e1 and e2?",
          "explain": "Qd1+ checks along the first rank and covers e1 and e2. The king's own rook and pawn fill f2 and g2, and g1 is on the queen's line, so the king has nowhere to go.",
          "done": "Yes! Qd1+ covers e1 and e2, and the king's own rook and pawn block f2 and g2."
        },
        {
          "type": "move",
          "say": "Check with a protected rook next to the king.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Try a protected rook next to the king. What guards the square beside the king?",
          "fen": "6rk/5R2/6nb/6N1/r4P2/4P3/2p3PP/7K w - - 0 33",
          "line": [
            "f7h7"
          ],
          "hint": "Which rook move checks on the h-file with the knight guarding it?",
          "explain": "Rh7+ is guarded by the knight on g5, so the king cannot take it. The rook covers g7, and Black's own rook fills g8.",
          "done": "Right. Rh7+ is guarded by the knight on g5, and Black's own rook fills g8."
        },
        {
          "type": "move",
          "say": "Black to play. Find the knight check nobody can block.",
          "prompt": "Black to play. Checkmate in one.",
          "text": "Hunt for a knight jump that checks. Knight checks cannot be blocked.",
          "fen": "6k1/6pp/p2B4/1p6/4R3/2P4n/P5PP/6RK b - - 0 29",
          "line": [
            "h3f2"
          ],
          "hint": "Which knight jump attacks h1?",
          "explain": "Nf2+ checks the king, and the king's own rook and pawns fill g1, g2 and h2. Nothing can capture the knight or block it.",
          "done": "Nice one. Nf2+ gives check, and the king's own rook and pawns fill every escape."
        },
        {
          "type": "move",
          "say": "A pawn is ready to promote. Capture and mate!",
          "prompt": "Black to play. Checkmate in one.",
          "text": "A pawn about to promote can give mate. Look at what the new queen would cover, and who protects her.",
          "fen": "8/8/1PP2kp1/5pbp/B7/2Nn4/3p2PP/4RK2 b - - 0 42",
          "line": [
            "d2e1q"
          ],
          "hint": "Pawns capture diagonally. Which capture promotes on e1?",
          "explain": "dxe1=Q+ takes the rook and promotes with check. The knight on d3 guards the new queen, which covers e2 and f2. White's own pawn fills g2, and g1 is on the queen's line.",
          "alt": [
            "d2e1r"
          ],
          "done": "Beautiful. dxe1=Q+ takes the rook with check, and the knight on d3 guards the new queen."
        },
        {
          "type": "move",
          "say": "Capture with the queen, guarded by your pawn.",
          "prompt": "White to play. Checkmate in one.",
          "text": "Take with the queen on the g-file, where your pawn guards her. Then see which squares she covers.",
          "fen": "2r2r2/6k1/3p2p1/3bpP2/1p2Pq2/8/PPP3Q1/1K5R w - - 0 34",
          "line": [
            "g2g6"
          ],
          "hint": "Capture the pawn on g6 with check.",
          "explain": "Qxg6+ is protected by the pawn on f5, so the king cannot take. The queen covers f6, f7, h6 and h7, the rook on h1 covers h8, and Black's rook blocks f8.",
          "done": "Yes! Qxg6+ is protected by the f5 pawn, and the rook on h1 covers h8."
        },
        {
          "type": "move",
          "say": "Rook check on the g-file. Your queen covers the rest.",
          "prompt": "White to play. Checkmate in one.",
          "text": "A rook check along the g-file, with your queen already covering the squares near the king.",
          "fen": "r4r2/pp4k1/2p1pp2/7Q/P3R3/6PP/1qP2P2/6K1 w - - 0 30",
          "line": [
            "e4g4"
          ],
          "hint": "Which rook move checks along the g-file?",
          "explain": "Rg4+ checks along the g-file. Your queen on h5 already covers f7, g6, h6, h7 and h8, Black's pawn and rook fill f6 and f8, and g8 is on the rook's line.",
          "done": "Spot on. Rg4+ checks along the g-file, your queen covers the squares around, and Black's pieces block the rest."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 900,
          "maxRating": 1100
        }
      ]
    }
  ]
};
