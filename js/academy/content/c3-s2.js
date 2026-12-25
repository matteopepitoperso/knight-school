// Chapter 3, section 2: Pins and skewers.
export default {
  "id": "c3s2",
  "title": "Pins and skewers",
  "blurb": "Freeze a piece, or chase the king.",
  "lessons": [
    {
      "id": "c3s2l1",
      "title": "What is a pin?",
      "goal": "Spot pins and win the pinned piece",
      "themes": [
        "pin"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "A pinned piece shields its king. Tap each pinned piece.",
          "text": "A pin attacks a piece with something more valuable behind it. If that is the king, the pinned piece cannot legally move: an absolute pin.",
          "prompt": "Tap every pinned piece (both colours).",
          "fen": "4k3/4n3/8/8/1b6/4R3/3N4/4K3 w - - 0 1",
          "targets": [
            "d2",
            "e7"
          ],
          "explain": "The white knight on d2 is pinned to its king by the bishop. The black knight on e7 is pinned to its king by the rook on e3.",
          "done": "Yes! The knights on d2 and e7 cannot move: it would expose their king."
        },
        {
          "type": "squares",
          "say": "Tap the piece pinned to the rook.",
          "text": "If the piece behind is not the king, the pinned piece may move, but it costs material. This is a relative pin.",
          "prompt": "Tap the piece that is pinned to the rook.",
          "fen": "3r2k1/3n1ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
          "targets": [
            "d7"
          ],
          "explain": "If the knight moves, Rxd8+ wins the rook. It can move, but it should not.",
          "done": "Right. If the knight moves, Rxd8+ wins the rook. That is a relative pin."
        },
        {
          "type": "move",
          "say": "The knight has left d7. Take the rook with check.",
          "prompt": "The knight left d7. Take the rook with check.",
          "fen": "3r2k1/5ppp/1n6/8/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "marks": {
            "arrows": [
              {
                "from": "d1",
                "to": "d8",
                "color": "gold"
              }
            ]
          },
          "hint": "The rook on d1 now sees d8.",
          "explain": "With the knight gone from d7, the rook on d1 sees d8. Rxd8 is checkmate, because nothing guards the rook and the pawns box the king in.",
          "done": "Yes! Without the knight in the way, Rxd8 is checkmate. That is why it was pinned."
        },
        {
          "type": "move",
          "say": "The knight on e7 is pinned. Win it.",
          "text": "A pinned piece cannot run away. Win it.",
          "prompt": "The knight on e7 is pinned. Win it.",
          "fen": "4k3/4n3/8/6B1/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e1e7"
          ],
          "hint": "The rook that pins the knight can take it. The bishop guards e7.",
          "explain": "Rxe7+ wins the knight with check. The king cannot recapture, because the bishop on g5 guards e7.",
          "done": "Spot on. Rxe7+ wins it, and the bishop on g5 stops the king recapturing."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1200
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        }
      ]
    },
    {
      "id": "c3s2l2",
      "title": "Attack the pinned piece",
      "goal": "Win a pinned piece with a second attacker",
      "themes": [
        "pin"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Win the pinned bishop. A pawn is the best attacker.",
          "text": "A pinned piece is a sitting duck. The best attacker is a pawn.",
          "prompt": "Win the pinned bishop.",
          "fen": "4k3/4b3/8/3P4/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "d5d6",
            "e8d8",
            "d6e7"
          ],
          "hint": "Which pawn push attacks e7?",
          "explain": "The pawn on d6 attacks the bishop on e7, which is pinned to the king by the rook. Even if the king steps to d8 to guard it, dxe7+ wins the bishop, because the rook guards e7.",
          "done": "Yes! The pawn hits the pinned bishop, and even Kd8 does not save it."
        },
        {
          "type": "move",
          "say": "Black to play. Attack the pinned knight with a pawn.",
          "text": "Black can do the same. The rook pins the knight to the king.",
          "prompt": "Black to move. Attack the pinned knight with a pawn.",
          "fen": "4r1k1/8/8/3p4/8/4N3/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "d5d4"
          ],
          "hint": "Which pawn push attacks e3?",
          "explain": "The pawn on d4 attacks the knight on e3, which is pinned to the king by the rook on e8 and cannot move. Even if the king defends it, you win a knight for a pawn.",
          "done": "Exactly. d4 hits the pinned knight, and it cannot run."
        },
        {
          "type": "move",
          "say": "The bishop is pinned. Take it with the knight.",
          "text": "A minor piece can attack a pinned piece too.",
          "prompt": "The bishop is pinned. Take it with the knight.",
          "fen": "4k3/4b3/8/3N4/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "d5e7"
          ],
          "hint": "Which of your pieces attacks e7?",
          "explain": "Nxe7 takes the pinned bishop. Kxe7 is illegal because the rook on e1 guards e7.",
          "done": "Nice one. Nxe7 wins it, and the king cannot retake because the rook guards e7."
        },
        {
          "type": "move",
          "say": "Black to play. Take the pinned knight.",
          "text": "Black bishop to the rescue: the knight cannot move.",
          "prompt": "Black to move. Take the pinned knight.",
          "fen": "4r1k1/8/8/6b1/8/4N3/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "e8e3"
          ],
          "hint": "The rook that pins the knight can also take it.",
          "explain": "Rxe3+ takes the pinned knight with check. The bishop on g5 guards e3, so the white king cannot take the rook.",
          "done": "Right. Rxe3+ wins it with check, and the bishop guards the rook."
        },
        {
          "type": "move",
          "say": "The knight is pinned. Push a pawn to win it.",
          "prompt": "The knight on d7 is pinned. Win it with a pawn.",
          "fen": "4k3/3n4/8/1BP5/8/8/8/4K3 w - - 0 1",
          "line": [
            "c5c6"
          ],
          "hint": "Which pawn push attacks d7?",
          "explain": "The pawn on c6 attacks the pinned knight, which cannot move. A cheap piece such as a pawn is the best attacker of a pinned piece.",
          "done": "Spot on. A cheap attacker is best: the pinned knight cannot escape the pawn."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1400
        }
      ]
    },
    {
      "id": "c3s2l3",
      "title": "Create a pin",
      "goal": "Pin with a bishop, rook or queen",
      "themes": [
        "pin"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Pin the knight to the king with your bishop.",
          "prompt": "Pin the knight to the king.",
          "fen": "4k3/8/2n5/8/8/8/8/R3KB2 w - - 0 1",
          "line": [
            "f1b5"
          ],
          "hint": "Find the diagonal that runs through the knight to the king.",
          "explain": "From b5 the bishop attacks c6, and the king stands on e8 right behind it. The knight cannot move without exposing the king.",
          "done": "Yes! Bb5 pins it: the king stands right behind the knight."
        },
        {
          "type": "squares",
          "say": "Tap where a bishop would pin the knight on f6 to the queen.",
          "text": "The pin line runs from the piece behind through the victim. Land anywhere on it beyond the victim.",
          "prompt": "Tap the squares where a bishop pins the knight on f6 to the queen.",
          "fen": "3qk3/8/5n2/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "g5",
            "h4"
          ],
          "explain": "The pin line runs from d8 through f6. A bishop on g5 or h4 sits on that diagonal beyond the knight.",
          "done": "Right. g5 and h4 sit on the line from d8 through f6."
        },
        {
          "type": "squares",
          "say": "Tap where a rook would pin the bishop on e5 to the king.",
          "text": "Rooks pin along files and ranks.",
          "prompt": "Tap the squares where a rook pins the bishop on e5 to the king.",
          "fen": "4k3/8/8/4b3/8/8/8/7K w - - 0 1",
          "targets": [
            "e1",
            "e2",
            "e3",
            "e4"
          ],
          "explain": "Any square on the e-file below the bishop works. The king stands behind the bishop, so it cannot move off the file.",
          "done": "Exactly. Any square on the e-file below the bishop pins it."
        },
        {
          "type": "move",
          "say": "Pin the queen to the king.",
          "text": "Pin the queen to the king. The knight on d4 guards b5, so she cannot take the bishop for free.",
          "prompt": "Pin the queen to the king.",
          "fen": "4k3/3q4/8/8/3N4/8/8/4KB2 w - - 0 1",
          "line": [
            "f1b5",
            "d7b5",
            "d4b5"
          ],
          "hint": "Which diagonal reaches the queen with the king behind it?",
          "explain": "Bb5 pins the queen to the king. If she takes the bishop, the knight on d4 takes her back, and a queen for a bishop is a huge win.",
          "done": "Nice one. Bb5 pins her, and if she takes it, the knight takes her back."
        },
        {
          "type": "move",
          "say": "Pin the queen to the king with your rook.",
          "text": "A rook pin on the queen: she cannot leave the file.",
          "prompt": "Pin the queen to the king with your rook.",
          "fen": "4k3/4q3/8/8/8/8/8/R4K2 w - - 0 1",
          "line": [
            "a1e1",
            "e7e1",
            "f1e1"
          ],
          "hint": "Put the rook on the same file as the king.",
          "explain": "Re1 pins the queen to the king on the e-file. If she takes the rook, the king recaptures, and you win a queen for a rook.",
          "done": "That's it. Re1 pins her. If she takes, the king retakes: queen for a rook."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s2l4",
      "title": "Skewers",
      "goal": "Attack the big piece first, then take what is behind",
      "themes": [
        "skewer",
        "pin"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Skewer them: check the king and the rook behind it falls.",
          "text": "A skewer is a pin turned around: the valuable piece is in front and must move, and the piece behind it falls. Check the king along the diagonal.",
          "prompt": "Skewer the king and the rook.",
          "fen": "7r/8/8/4k3/8/8/8/3QK3 w - - 0 1",
          "line": [
            "d1a1",
            "e5f5",
            "a1h8"
          ],
          "hint": "Check the king from a1. The rook is at the end of the diagonal.",
          "explain": "Qa1+ checks the king along the long diagonal, and the rook on h8 is lined up behind it. The king steps off the diagonal, and the queen takes the rook.",
          "done": "Yes! The king steps aside and Qxh8 takes the rook. A skewer hits the big piece first."
        },
        {
          "type": "move",
          "say": "Black to play. Check the king and win the rook behind it.",
          "text": "The same idea along a file. Check the king, then take the rook behind it.",
          "prompt": "Black to move. Skewer the king and the rook.",
          "fen": "7r/8/8/3K4/8/8/k7/3R4 b - - 0 1",
          "orientation": "b",
          "line": [
            "h8d8",
            "d5c4",
            "d8d1"
          ],
          "hint": "Check along the d-file. The rook sits behind the king.",
          "explain": "Rd8+ checks the king on d5 along the d-file, and the white rook on d1 stands behind it. The king has to leave the file, and Rxd1 takes the rook.",
          "done": "Spot on. Rd8+ forces the king off the file, and Rxd1 follows."
        },
        {
          "type": "move",
          "say": "Skewer the king and the rook with your bishop.",
          "text": "Bishops skewer on diagonals.",
          "prompt": "Skewer the king and the rook with your bishop.",
          "fen": "7r/8/8/4k3/8/8/8/2B1K3 w - - 0 1",
          "line": [
            "c1b2",
            "e5f5",
            "b2h8"
          ],
          "hint": "Check the king on the long diagonal. The rook is at the end of it.",
          "explain": "Bb2+ checks the king on e5 along the long diagonal, with the rook on h8 at the far end. When the king steps aside, Bxh8 takes the rook.",
          "done": "Exactly. Bb2+ checks along the diagonal, and Bxh8 follows."
        },
        {
          "type": "move",
          "say": "Skewer the king and the rook with your rook.",
          "text": "And rooks along a rank.",
          "prompt": "Skewer the king and the rook with your rook.",
          "fen": "8/8/8/8/1r2k3/8/8/K6R w - - 0 1",
          "line": [
            "h1h4",
            "e4d5",
            "h4b4"
          ],
          "hint": "Both black pieces stand on the fourth rank.",
          "explain": "Rh4+ checks the king on e4 along the 4th rank, with the black rook on b4 behind it. The king leaves the rank, and Rxb4 takes the rook.",
          "done": "Beautiful. Rh4+ checks along the 4th rank, and Rxb4 wins the rook."
        },
        {
          "type": "move",
          "say": "Skewer the king and the queen behind it.",
          "prompt": "Skewer the king and the queen.",
          "fen": "R7/8/4k3/8/8/8/4q3/7K w - - 0 1",
          "line": [
            "a8e8",
            "e6d6",
            "e8e2"
          ],
          "hint": "Check on the e-file. The queen is lined up behind the king.",
          "explain": "In a skewer the valuable piece is in front. Re8+ checks the king, it must leave the file, and Rxe2 takes the queen behind it.",
          "done": "Right. Re8+ forces the king aside, and Rxe2 takes the queen behind it."
        },
        {
          "type": "puzzles",
          "theme": "skewer",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s2l5",
      "title": "Break a pin, x-ray",
      "goal": "Escape pins and use x-ray attacks",
      "themes": [
        "pin",
        "skewer"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap the black piece that is pinned.",
          "text": "To break a pin you can capture the pinner, block the line, attack the pinner, or move the king. First, find what is pinned.",
          "prompt": "Tap the black piece that is pinned.",
          "fen": "3q2k1/5ppp/5n2/6B1/8/8/5PPP/6K1 b - - 0 1",
          "targets": [
            "f6"
          ],
          "explain": "The knight on f6 is pinned to the queen on d8 by the bishop on g5. Black can break the pin with ...h6, attacking the bishop.",
          "done": "Right. The knight on f6 is pinned to the queen. ...h6 would break the pin."
        },
        {
          "type": "move",
          "say": "Your knight is pinned. Take the bishop that pins it.",
          "text": "Your knight is pinned to your king. End the pin with a capture.",
          "prompt": "Break the pin by taking the bishop.",
          "fen": "4k3/8/8/8/1b6/P7/3N4/4K3 w - - 0 1",
          "line": [
            "a3b4"
          ],
          "hint": "A pawn can capture the bishop.",
          "explain": "axb4 captures the bishop that was pinning your knight. With the pinner gone, the knight is free and you are a piece up.",
          "done": "Yes! axb4 removes the pinner, the knight is free, and you win a piece."
        },
        {
          "type": "move",
          "say": "Black to play. Your knight is pinned. Take the pinner.",
          "prompt": "Break the pin: take the bishop with your queen.",
          "fen": "1q2k3/p2n4/8/1B6/8/8/P5PP/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "b8b5"
          ],
          "hint": "Your queen sees the pinning bishop on the b-file.",
          "explain": "The bishop on b5 pins the knight to the king. Capturing the pinner ends the pin, and you win a piece.",
          "done": "Spot on. Qxb5 captures the bishop, so the knight is free and you are a piece up."
        },
        {
          "type": "move",
          "say": "Win the queen for a rook. Look down the a-file.",
          "text": "An x-ray is an attack through another piece. The rook behind the queen seems to guard her, but that guard only works after she is captured.",
          "prompt": "Win the queen for a rook.",
          "fen": "r3k3/8/8/q7/8/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a5"
          ],
          "hint": "Both rooks and the queen are on the a-file.",
          "explain": "Rxa5 takes the queen. The rook on a8 recaptures, but you gave a rook (5 points) for a queen (9 points).",
          "done": "Nice one. Rxa5 wins the queen. The rook behind her only guards through her: an x-ray."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "skewer",
          "count": 2,
          "minRating": 1200,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s2l6",
      "title": "Pins and skewers test",
      "goal": "Find the pin or skewer in each position",
      "themes": [
        "pin",
        "skewer"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Pin the queen to the king. Your bishop is guarded.",
          "text": "Test: pin the queen so she cannot move. Which diagonal runs from your bishop through her to the king?",
          "prompt": "Pin the queen. Your bishop is protected.",
          "fen": "4k3/5q2/8/8/8/6N1/8/3B2K1 w - - 0 1",
          "line": [
            "d1h5",
            "f7h5",
            "g3h5"
          ],
          "hint": "The bishop wants the diagonal that runs through the queen to the king.",
          "explain": "Bh5 pins the queen on f7 to the king on e8, and the knight on g3 guards h5. If she takes the bishop, Nxh5 wins her for a bishop.",
          "done": "Yes! Bh5 pins her, and the knight guards the bishop."
        },
        {
          "type": "move",
          "say": "Black to play. Check the king and win the rook behind it.",
          "text": "Test: your bishop can check the king, and the rook stands on the same diagonal.",
          "prompt": "Black to move. Skewer the king and the rook.",
          "fen": "7k/8/3b4/8/8/4K3/8/6R1 b - - 0 1",
          "orientation": "b",
          "line": [
            "d6c5",
            "e3f3",
            "c5g1"
          ],
          "hint": "Check the king with the bishop. The rook stands on the same diagonal.",
          "explain": "Bc5+ checks the king on e3 along the diagonal c5-g1, and the rook on g1 stands behind it. The king steps aside, and Bxg1 wins the rook.",
          "done": "Right. Bc5+ is a skewer: the king moves and Bxg1 wins the rook."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        },
        {
          "type": "puzzles",
          "theme": "skewer",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "skewer",
          "count": 2,
          "minRating": 1400,
          "maxRating": 1800
        }
      ]
    }
  ]
};
