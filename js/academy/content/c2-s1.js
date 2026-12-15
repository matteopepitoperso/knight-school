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
          "type": "learn",
          "title": "Checkmate wins the game",
          "text": "A king in check that cannot move to a safe square, capture the attacker or block the check is checkmated. The game is over.",
          "fen": "R6k/8/6K1/8/8/8/8/8 b - - 0 1",
          "marks": {
            "arrows": [
              {
                "from": "a8",
                "to": "h8",
                "color": "red"
              }
            ],
            "squares": [
              {
                "sq": "h8",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "squares",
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
          "explain": "The queen covers the whole e-file, so e7 is forbidden. The four other squares are free, so this is only check."
        },
        {
          "type": "choose",
          "prompt": "The queen checks the king. Is this checkmate?",
          "fen": "6k1/6Q1/8/8/8/8/8/4K3 b - - 0 1",
          "options": [
            "Yes, it is checkmate",
            "No, the king can capture the queen",
            "No, a piece can block the check"
          ],
          "answer": 1,
          "explain": "Nothing guards the queen on g7, so the king simply takes her. A queen next to the king needs a guard."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g7"
          ],
          "hint": "Put the queen next to the king on a square your own king protects.",
          "explain": "Qg7 checks the king, and your king on f6 guards the queen, so Kxg7 is illegal. Every other square near h8 is covered as well: checkmate.",
          "text": "Your king can guard the queen. Put her next to the enemy king, on a square your king protects."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "7r/8/8/8/8/4k3/8/4K3 b - - 0 1",
          "line": [
            "h8h1"
          ],
          "hint": "Check along the first rank.",
          "explain": "Rh1 attacks the white king along the first rank. Your king on e3 covers d2, e2 and f2, and the rook covers d1 and f1.",
          "text": "You can mate as Black too. Same idea, the board is just turned."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "4k3/8/4K3/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1h8"
          ],
          "hint": "Slide the rook to the eighth rank.",
          "explain": "Rh8 checks along the eighth rank. The white king covers d7, e7 and f7, so the king is trapped.",
          "text": "A rook mates on the edge of the board."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/8/6K1/8/8/8/8/3Q4 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qd8 checks along the eighth rank. Your king covers g7 and h7, and the queen covers g8. The king has nowhere to go.",
          "text": "Now two squares are covered by your king, the rest by the queen."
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
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/1K6/8/8/8/7Q/8 w - - 0 1",
          "line": [
            "h2h8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qh8 checks along the eighth rank. Your king on b6 covers a7 and b7, so the king on a8 has no square.",
          "text": "The queen can mate from far away. Your king takes the squares next to the enemy king, the queen takes the edge."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qg8 checks along the eighth rank and covers c8 and e8. Your king on d6 covers c7, d7 and e7.",
          "text": "Same idea in the middle of the edge. Your king covers three squares in front of the enemy king."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5rk1/5ppp/8/8/8/3B3Q/5PPP/6K1 w - - 0 1",
          "line": [
            "h3h7"
          ],
          "hint": "Capture the pawn in front of the king. Who guards that square?",
          "explain": "Qxh7 is guarded by the bishop on d3, so the king cannot take it. The rook on f8 blocks f8 and the pawns block f7 and g7.",
          "text": "A queen next to the king needs a guard. Here your bishop on d3 guards h7."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6q1/8/8/8/8/5k2/8/7K b - - 0 1",
          "line": [
            "g8g2"
          ],
          "hint": "Put the queen next to the king, guarded by your own king.",
          "explain": "Qg2 is guarded by the king on f3. It checks h1 and covers g1 and h2, so the white king is mated.",
          "text": "Black queen and king against the white king in the corner."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "4k3/8/8/8/8/6p1/q7/7K b - - 0 1",
          "line": [
            "a2h2"
          ],
          "hint": "Which square next to the white king does your g3 pawn protect?",
          "explain": "Qh2 is protected by the pawn on g3, so Kxh2 is not possible. The queen also covers g1 and g2.",
          "text": "This time a pawn guards the queen."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/6p1/8/5N2/3Q4/8/8/6K1 w - - 0 1",
          "line": [
            "d4g7"
          ],
          "hint": "Capture the pawn on g7. Is the square guarded?",
          "explain": "Qxg7 is guarded by the knight on f5. The queen checks h8 and covers g8 and h7: checkmate.",
          "text": "A knight can guard the queen too."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "Q4rk1/6pp/p7/1p6/8/8/q5PP/5R1K w - - 1 31",
          "line": [
            "a8f8"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qxf8# is checkmate: the queen gives check and the king cannot escape, capture or block.",
          "alt": [
            "f1f8"
          ]
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/1Q6/6p1/k1p5/p1P1B3/q6P/4n1PK/8 w - - 3 46",
          "line": [
            "b7b5"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qb5# is checkmate: the queen gives check and the king cannot escape, capture or block."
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
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/k1K5/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1a1"
          ],
          "hint": "Which file does the black king stand on?",
          "explain": "Ra1 checks along the a-file. Your king on c6 covers b5, b6 and b7, and the rook covers a5 and a7.",
          "text": "A rook can mate along a file too. Your king takes the squares in front of the enemy king."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "4K3/8/4k3/8/8/8/8/r7 b - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. Your king on e6 covers d7, e7 and f7, the rook covers d8 and f8.",
          "text": "Black rook against the white king on the edge."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6k1/8/6K1/8/8/8/8/R7 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Ra8 checks along the eighth rank. Your king covers f7, g7 and h7, so f8 and h8 are the only squares and the rook covers both.",
          "text": "The kings face each other with one square between them."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/2K5/8/8/8/8/8/6R1 w - - 0 1",
          "line": [
            "g1a1"
          ],
          "hint": "The king stands on the a-file. Which rook move checks along it?",
          "explain": "Ra1 checks along the a-file and covers a7. Your king on c7 covers b7 and b8. A check on the eighth rank would let the king go to a7.",
          "text": "Careful, the check must come on the right line."
        },
        {
          "type": "choose",
          "prompt": "White plays Ra8+. Is it checkmate?",
          "fen": "7k/8/8/6K1/8/8/8/R7 w - - 0 1",
          "options": [
            "Yes, it is mate",
            "No, the king escapes to g7 or h7",
            "No, the rook can be captured"
          ],
          "answer": 1,
          "explain": "Your king on g5 does not cover g7 or h7, so the black king just steps away. Bring your king closer first."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/6R1/5KPk/8/8/p4P2/1r6 w - - 1 48",
          "line": [
            "g6h6"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rh6# is checkmate: the rook gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/5Bpp/3p3k/5R2/6K1/2r5 w - - 5 54",
          "line": [
            "f3h3"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rh3# is checkmate: the rook gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "8/8/2R5/7p/1PP5/2k5/7P/2K1R1r1 b - - 8 35",
          "line": [
            "g1e1"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rxe1# is checkmate: the rook gives check and the king cannot escape, capture or block."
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
          "prompt": "White to play. Checkmate in one.",
          "fen": "kn6/pp6/8/3B4/8/8/8/1R4K1 w - - 0 1",
          "line": [
            "d5b7"
          ],
          "hint": "Capture the pawn in front of the king with the bishop.",
          "explain": "Bxb7 checks the king on a8. The rook on b1 guards b7, and a7 and b8 are blocked by Black's own pieces.",
          "text": "A king boxed in by its own pieces can be mated by a bishop. The rook on b1 guards b7."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/p7/8/3N4/8/8/8/1R4K1 w - - 0 1",
          "line": [
            "d5c7"
          ],
          "hint": "Which knight jump attacks a8?",
          "explain": "Nc7 checks the king on a8. The rook covers b7 and b8, and the pawn blocks a7.",
          "text": "A knight checks from an L-shaped jump. Nobody can block a knight check."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6bk/4B3/6K1/8/8/8/8/8 w - - 0 1",
          "line": [
            "e7f6"
          ],
          "hint": "Check along the long diagonal.",
          "explain": "Bf6 checks along the long diagonal. Your king covers g7 and h7, and the bishop on g8 blocks the king's own flight square.",
          "text": "A bishop mates with a little help from the king."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5bkr/6pp/5P2/8/8/8/8/5RK1 w - - 0 1",
          "line": [
            "f6f7"
          ],
          "hint": "Push the pawn one square.",
          "explain": "f7 checks the king. The rook on f1 guards the pawn, so Kxf7 is illegal, and every other square is taken by Black's own pieces.",
          "text": "A pawn attacks diagonally, so it can mate too. The rook on f1 will guard it."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/2P5/1K6/8/8/8/8/8 w - - 0 1",
          "line": [
            "c7c8r"
          ],
          "hint": "Push the pawn and promote it.",
          "explain": "c8=Q checks along the eighth rank and covers b7 and b8, while your king covers a7. A rook would mate here as well.",
          "alt": [
            "c7c8q"
          ],
          "text": "A pawn reaching the last rank becomes a new piece, often with mate."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/pbR5/6p1/2p3Nn/8/1P1P3P/PBP3r1/7K b - - 1 31",
          "line": [
            "h5g3"
          ],
          "hint": "Look for a knight jump that checks. Nothing can take it or block it.",
          "explain": "Ng3# is checkmate: the knight gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7R/5k2/p3pP2/3p2P1/3n1q1P/5B2/6K1/8 w - - 3 41",
          "line": [
            "f3h5"
          ],
          "hint": "Which bishop move checks along a diagonal with no way out?",
          "explain": "Bh5# is checkmate: the bishop gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "2kr4/1b3pp1/B3pn1p/2NnB3/8/2P1pP2/1K4PP/8 w - - 2 32",
          "line": [
            "a6b7"
          ],
          "hint": "Which bishop move checks along a diagonal with no way out?",
          "explain": "Bxb7# is checkmate: the bishop gives check and the king cannot escape, capture or block."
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
          "type": "learn",
          "title": "Two ways to attack at once",
          "text": "A discovered check moves one piece out of the way so another gives check. A double check has two pieces checking, and then only a king move helps.",
          "fen": "4k3/8/8/4N3/8/8/8/4R1K1 w - - 0 1",
          "marks": {
            "arrows": [
              {
                "from": "e1",
                "to": "e8",
                "color": "red"
              },
              {
                "from": "e5",
                "to": "g6",
                "color": "gold"
              }
            ]
          }
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3rk3/3p1p2/8/4N3/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e5g6"
          ],
          "hint": "The knight must uncover the rook and guard the f8 square.",
          "explain": "Ng6 uncovers the rook's check on the e-file and covers f8 and e7. The pawns and the rook block the other squares.",
          "text": "Move the knight so the rook checks, and so the knight also covers f8."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6rk/7p/8/4N3/8/8/1B6/6K1 w - - 0 1",
          "line": [
            "e5g6"
          ],
          "hint": "A knight jump that checks and opens the diagonal from b2.",
          "explain": "Ng6 checks the king and uncovers the bishop on b2: two checks at once. The king has no safe square, so it is mate.",
          "text": "Open the bishop's diagonal with a knight check: a double check."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "3rr1nk/p1q2p1P/1ppb4/3p1b2/3P4/PP2PP2/1B3K2/6QR w - - 0 34",
          "line": [
            "h7g8q"
          ],
          "hint": "Pawns check diagonally. Is there a pawn move that finishes the game?",
          "explain": "hxg8=Q# is checkmate: the pawn gives a double check. Only the king can move, and it has no safe square.",
          "alt": [
            "h7g8r"
          ],
          "text": "A double check. Which move gives two checks at once?"
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "1k5r/p1p5/8/6q1/1PPQ4/P2P1B2/7p/1R4RK b - - 0 33",
          "line": [
            "h2g1q"
          ],
          "hint": "Pawns check diagonally. Is there a pawn move that finishes the game?",
          "explain": "hxg1=Q# is checkmate: the pawn gives a double check. Only the king can move, and it has no safe square.",
          "alt": [
            "h2g1r"
          ],
          "text": "Another double check."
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
          "prompt": "Black to play. Checkmate in one.",
          "fen": "7k/1p4p1/p6p/3p4/1P1q1Q2/P7/5RPP/5K2 b - - 0 31",
          "line": [
            "d4d1"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qd1# is checkmate: the queen gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "6rk/5R2/6nb/6N1/r4P2/4P3/2p3PP/7K w - - 0 33",
          "line": [
            "f7h7"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rh7# is checkmate: the rook gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "6k1/6pp/p2B4/1p6/4R3/2P4n/P5PP/6RK b - - 0 29",
          "line": [
            "h3f2"
          ],
          "hint": "Look for a knight jump that checks. Nothing can take it or block it.",
          "explain": "Nf2# is checkmate: the knight gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "Black to play. Checkmate in one.",
          "fen": "8/8/1PP2kp1/5pbp/B7/2Nn4/3p2PP/4RK2 b - - 0 42",
          "line": [
            "d2e1q"
          ],
          "hint": "Pawns check diagonally. Is there a pawn move that finishes the game?",
          "explain": "dxe1=Q# is checkmate: the pawn gives check and the king cannot escape, capture or block.",
          "alt": [
            "d2e1r"
          ]
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "2r2r2/6k1/3p2p1/3bpP2/1p2Pq2/8/PPP3Q1/1K5R w - - 0 34",
          "line": [
            "g2g6"
          ],
          "hint": "Find a queen move that checks and leaves the king no square.",
          "explain": "Qxg6# is checkmate: the queen gives check and the king cannot escape, capture or block."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "r4r2/pp4k1/2p1pp2/7Q/P3R3/6PP/1qP2P2/6K1 w - - 0 30",
          "line": [
            "e4g4"
          ],
          "hint": "A rook mates on a rank or a file. Which check leaves no escape?",
          "explain": "Rg4# is checkmate: the rook gives check and the king cannot escape, capture or block."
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
