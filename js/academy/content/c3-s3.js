// Chapter 3, section 3: Discoveries.
export default {
  "id": "c3s3",
  "title": "Discoveries",
  "blurb": "Move one piece, unleash another.",
  "lessons": [
    {
      "id": "c3s3l1",
      "title": "Discovered attack",
      "goal": "Move a piece and uncover an attack",
      "themes": [
        "discoveredAttack"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Capture with check and uncover the rook's attack on the queen.",
          "text": "A discovered attack: one piece steps aside and the piece behind it attacks. The mover makes a threat too, so you attack twice. Here the bishop captures with check and the rook looks at the queen.",
          "prompt": "Move the bishop with check and uncover the rook.",
          "fen": "3q2k1/5ppp/8/3B4/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d5f7",
            "g8f7",
            "d1d8"
          ],
          "hint": "The bishop is in front of the rook on the d-file. Take on f7.",
          "explain": "Bxf7+ takes a pawn with check and leaves the d-file, so the rook on d1 now attacks the queen on d8. Black must answer the check, and the queen falls.",
          "done": "Yes! The bishop leaves the d-file, so the rook hits the queen: a discovered attack."
        },
        {
          "type": "move",
          "say": "Check with the knight and uncover the rook.",
          "text": "Knights are great at this too: they can check from a square the other pieces cannot reach.",
          "prompt": "Move the knight with check and uncover the rook.",
          "fen": "3q2k1/4pppp/8/3N4/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d5f6",
            "e7f6",
            "d1d8"
          ],
          "hint": "Which knight jump gives check to the king on g8?",
          "explain": "Nf6+ is check, and the knight's jump opens the d-file, so the rook attacks the queen on d8. After exf6, Rxd8 is even checkmate, because the pawns on f7, g7 and h7 box the king in.",
          "done": "Spot on. The knight jumps with check, and the rook attacks the queen."
        },
        {
          "type": "move",
          "say": "Black to play. Check with the bishop and uncover the rook.",
          "text": "Black can uncover too. The bishop is in front of the rook.",
          "prompt": "Black to move. Check with the bishop and uncover the rook.",
          "fen": "3r2k1/5ppp/8/8/3b4/8/5PPP/3Q2K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "d4f2",
            "g1f1",
            "d8d1"
          ],
          "hint": "The bishop can capture a pawn with check.",
          "explain": "Bxf2+ takes a pawn with check and uncovers the rook on d8, which attacks the queen on d1. After the king moves, Rxd1+ wins the queen for a bishop.",
          "done": "Exactly. Bxf2+ checks, and the rook behind it hits the queen."
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 2,
          "minRating": 900,
          "maxRating": 1200
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s3l2",
      "title": "Discovered check",
      "goal": "Uncover a check and win the piece in the way",
      "themes": [
        "discoveredCheck",
        "discoveredAttack"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Take the queen and uncover a check from the bishop.",
          "text": "A discovered check is the strongest discovery: the king must answer, so the moving piece can do whatever it likes. Take the queen!",
          "prompt": "Capture the queen with the knight and uncover a check.",
          "fen": "7k/3q1p1p/8/4N3/8/8/1B3PPP/6K1 w - - 0 1",
          "line": [
            "e5d7"
          ],
          "hint": "The bishop on b2 stares at the king through the knight.",
          "explain": "Nxd7+ takes the queen and uncovers the bishop on b2, which checks the king on h8 along the long diagonal. Black has no time to take the knight.",
          "done": "Yes! The knight takes the queen and the bishop checks. That is a discovered check."
        },
        {
          "type": "move",
          "say": "Black to play. Take the queen and uncover a check.",
          "text": "Same trick, black pieces. Which knight capture uncovers the bishop's check?",
          "prompt": "Black to move. Take the queen with a discovered check.",
          "fen": "6k1/1b3ppp/8/8/4n3/8/3Q1P1P/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "e4d2"
          ],
          "hint": "The bishop on b7 looks at h1 through the knight.",
          "explain": "Nxd2+ takes the queen and uncovers the bishop on b7, which checks the king on h1 along the long diagonal.",
          "done": "Nice one. Nxd2+ takes the queen, and the bishop gives check."
        },
        {
          "type": "move",
          "say": "Take the queen with the bishop. The rook gives check.",
          "text": "A bishop can discover a check from a rook, too.",
          "prompt": "Capture the queen with the bishop and uncover a check.",
          "fen": "4k3/3q4/4B3/8/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e6d7"
          ],
          "hint": "The rook on e1 looks at the king through the bishop.",
          "explain": "Bxd7+ takes the queen and uncovers the rook on e1, which checks the king on e8. The king can only take the bishop, so you win a queen for a bishop.",
          "done": "Spot on. Bxd7+ takes the queen, and the king can only take the bishop."
        },
        {
          "type": "move",
          "say": "Black to play. Take the queen with a discovered check.",
          "text": "And a black bishop in front of a rook.",
          "prompt": "Black to move. Take the queen with a discovered check.",
          "fen": "4r1k1/8/8/8/8/4b3/3Q4/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "e3d2"
          ],
          "hint": "The rook on e8 looks at the king through the bishop.",
          "explain": "Bxd2+ takes the queen and uncovers the rook on e8, which checks the king on e1 along the e-file. The king can only take the bishop, so you win a queen for a bishop.",
          "done": "Right. Bxd2+ takes the queen, and the rook checks the king."
        },
        {
          "type": "puzzles",
          "theme": "discoveredCheck",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "discoveredCheck",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s3l3",
      "title": "Double check",
      "goal": "Check with two pieces at once",
      "themes": [
        "doubleCheck",
        "discoveredCheck"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Double check! Move the knight so the rook checks too.",
          "text": "A double check is a discovered check where the moving piece gives check too. The king cannot capture or block two checks, it must move. Then you grab something.",
          "prompt": "Give a double check and win the rook.",
          "fen": "r3k3/8/4N3/8/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e6c7",
            "e8d7",
            "c7a8"
          ],
          "hint": "The knight moves with check, and the rook behind it checks too.",
          "explain": "Nc7+ is a double check: the knight checks the king on e8, and leaving e6 uncovers the rook on e1. Only a king move can answer, so after it moves, Nxa8 wins the rook.",
          "done": "Yes! Two checks at once, so the king must move. Then Nxa8 wins the rook."
        },
        {
          "type": "squares",
          "say": "Tap each square where the knight gives double check.",
          "text": "Where can the knight land to give a double check?",
          "prompt": "Tap each square where the knight gives double check.",
          "fen": "4k3/8/4N3/8/8/8/8/4R1K1 w - - 0 1",
          "targets": [
            "c7",
            "g7"
          ],
          "explain": "From c7 or g7 the knight checks the king on e8, and leaving e6 opens the e-file for the rook. Other knight moves give only the rook's check, not a double check.",
          "done": "Right. From c7 or g7 the knight checks, and the rook checks too."
        },
        {
          "type": "move",
          "say": "Black to play. Give a double check.",
          "text": "Black can double check as well.",
          "prompt": "Black to move. Give a double check and win the rook.",
          "fen": "4r1k1/8/8/8/8/4n3/8/R3K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "e3c2",
            "e1d2",
            "c2a1"
          ],
          "hint": "The knight jumps with check and the rook uncovers a second one.",
          "explain": "Nc2+ is a double check: the knight checks the king on e1, and leaving e3 uncovers the rook on e8. The knight also attacks the rook on a1, which falls next.",
          "done": "Beautiful. Nc2+ checks twice, and the knight also eyes the rook on a1."
        },
        {
          "type": "move",
          "say": "Double check, then take the rook in the corner.",
          "text": "The same pattern hits the king and a rook in the far corner.",
          "prompt": "Give a double check and take the rook in the corner.",
          "fen": "3k3r/8/3N4/8/8/8/8/3R2K1 w - - 0 1",
          "line": [
            "d6f7",
            "d8c8",
            "f7h8"
          ],
          "hint": "The knight checks d8 and also attacks h8.",
          "explain": "Nf7+ is a double check: the knight checks the king on d8, and leaving d6 opens the d-file for the rook. The knight also attacks the rook on h8, and Nxh8 wins it.",
          "done": "Exactly. Nf7+ checks twice and attacks the rook on h8."
        },
        {
          "type": "puzzles",
          "theme": "doubleCheck",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "doubleCheck",
          "count": 2,
          "minRating": 1300,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s3l4",
      "title": "Hidden discoveries",
      "goal": "Find discoveries in busier positions",
      "themes": [
        "discoveredAttack",
        "discoveredCheck"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Take with the bishop and uncover the rook.",
          "text": "Look behind your own pieces. A rook on the same file as the enemy rook is a loaded gun, and the bishop is the trigger.",
          "prompt": "Move the bishop with check and uncover the rook.",
          "fen": "2r3k1/5ppp/8/8/2B5/8/5PPP/2R3K1 w - - 0 1",
          "line": [
            "c4f7",
            "g8f7",
            "c1c8"
          ],
          "hint": "The bishop captures with check, and the rook is behind it on the c-file.",
          "explain": "Bxf7+ takes a pawn with check and steps off the c-file, so the rook on c1 attacks the rook on c8, which has no defender. After the king replies, Rxc8 wins a rook.",
          "done": "Yes! Bxf7+ steps off the c-file, so the rook attacks the rook on c8."
        },
        {
          "type": "move",
          "say": "Black to play. Check and uncover an attack on the queen.",
          "text": "Black bishop in front, black rook behind. Where is the white queen?",
          "prompt": "Black to move. Uncover an attack on the queen with check.",
          "fen": "2r3k1/5ppp/8/2b5/8/8/5PPP/2Q3K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "c5f2",
            "g1h1",
            "c8c1"
          ],
          "hint": "The bishop captures a pawn with check.",
          "explain": "Bxf2+ is check and opens the c-file, so the rook on c8 attacks the queen on c1. If the king steps to h1, Rxc1 is checkmate. If it takes the bishop, Rxc1 still wins the queen.",
          "done": "That's it. Bxf2+ opens the c-file, and the rook hits the queen."
        },
        {
          "type": "move",
          "say": "Capture with the bishop and uncover a check.",
          "text": "Discoveries often capture something on the way.",
          "prompt": "Take with the bishop and uncover a check from the rook.",
          "fen": "8/1R3Bkp/4pbp1/8/8/7P/r5r1/5R1K w - - 0 1",
          "line": [
            "f7e6",
            "g7h6",
            "e6a2"
          ],
          "hint": "The rook on b7 attacks the king along the 7th rank through the bishop.",
          "explain": "Bxe6+ takes a pawn and uncovers the rook on b7, which checks along the 7th rank. The bishop also attacks the rook on a2, so after the king moves, Bxa2 wins it.",
          "done": "Spot on. Bxe6+ opens the 7th rank for the rook, and the bishop hits a2."
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 2,
          "minRating": 1200,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "discoveredCheck",
          "count": 2,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1400,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s3l5",
      "title": "Discoveries test",
      "goal": "Find the discovery in each position",
      "themes": [
        "discoveredAttack",
        "discoveredCheck",
        "doubleCheck"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Win the queen with a discovered check.",
          "text": "Test: the knight stands in front of the rook, and the queen is within reach. Which capture also gives check?",
          "prompt": "Win the queen with a discovered check.",
          "fen": "4k3/3q4/8/4N3/8/8/8/4R1K1 w - - 0 1",
          "line": [
            "e5d7"
          ],
          "hint": "The knight is in front of the rook.",
          "explain": "Nxd7+ takes the queen and uncovers the rook's check on the king. The king can retake, but you have won a queen for a knight.",
          "done": "Nice one. Nxd7+ takes the queen, and the rook checks the king."
        },
        {
          "type": "move",
          "say": "Black to play. Check with the knight and uncover the rook.",
          "text": "Test: the black knight can give check, and the rook behind it eyes the queen.",
          "prompt": "Black to move. Check with the knight and uncover the rook.",
          "fen": "3r2k1/5ppp/8/8/3n4/8/4PPPP/3Q2K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "d4f3"
          ],
          "hint": "The knight can give check from f3, and the rook sits behind it.",
          "explain": "Nf3+ checks the king on g1 and uncovers the rook on d8, which attacks the queen on d1. After the pawn takes the knight, Rxd1+ wins the queen.",
          "done": "Right. Nf3+ checks, and the rook on d8 hits the queen."
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "discoveredCheck",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "doubleCheck",
          "count": 2,
          "minRating": 1200,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 3,
          "minRating": 1500,
          "maxRating": 1800
        }
      ]
    }
  ]
};
