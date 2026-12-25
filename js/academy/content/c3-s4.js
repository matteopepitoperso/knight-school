// Chapter 3, section 4: Removing defenders.
export default {
  "id": "c3s4",
  "title": "Removing defenders",
  "blurb": "Take away the guard, win the prize.",
  "lessons": [
    {
      "id": "c3s4l1",
      "title": "Deflection",
      "goal": "Drag a defender away from its job",
      "themes": [
        "deflection",
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Trade queens. The rook must recapture and leave its post.",
          "text": "A defender has a job, such as guarding the back rank. Deflection means forcing it to leave that job. Trade queens: the rook must recapture, and the back rank is open.",
          "prompt": "Trade queens so the rook must recapture, then mate.",
          "fen": "3qr1k1/5ppp/8/8/8/3Q4/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d3d8",
            "e8d8",
            "d1d8"
          ],
          "hint": "The queens face each other on the d-file.",
          "explain": "Qxd8 trades queens, and the rook on e8 has to recapture, which takes it off the back rank. Rxd8 is then checkmate, because the pawns on f7, g7 and h7 box the king in.",
          "done": "Yes! Deflection pulls a defender off its job. Rxd8 is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Trade queens, then mate on the back rank.",
          "text": "Black can use the same idea. The queen is the bait.",
          "prompt": "Black to move. Trade queens and mate on the back rank.",
          "fen": "3r2k1/5ppp/3q4/8/8/8/5PPP/3QR1K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "d6d1",
            "e1d1",
            "d8d1"
          ],
          "hint": "Take the queen on d1. The rook has to recapture.",
          "explain": "Qxd1 trades queens, and the rook on e1 must recapture, which leaves the first rank. Rxd1 is then checkmate, because the pawns on f2, g2 and h2 box the king in.",
          "done": "Exactly. Qxd1 drags the rook away, and Rxd1 is mate."
        },
        {
          "type": "move",
          "say": "Give your queen on d8 to deflect the rook.",
          "text": "Sometimes you must give the queen. The rook on c8 is the only guard of d8.",
          "prompt": "Sacrifice the queen on d8 to deflect the rook.",
          "fen": "1Rr3k1/5ppp/3Qp3/p2p4/3P4/2q1P2P/5PP1/6K1 w - - 0 1",
          "line": [
            "d6d8",
            "c8d8",
            "b8d8"
          ],
          "hint": "Check on d8. Which black piece has to take?",
          "explain": "Qd8+ can only be met by the rook on c8 taking, which removes the only guard of d8. The rook on b8 then takes on d8 with checkmate.",
          "done": "Spot on. The rook must take, and Rxd8 is checkmate."
        },
        {
          "type": "move",
          "say": "Take on e8 with check. The queen must recapture.",
          "text": "The black rook on e8 is guarded by the queen on e6. Take it with check: the queen has to recapture, and the rook behind yours takes with mate.",
          "prompt": "Take on e8 and mate along the back rank.",
          "fen": "4r1k1/2p2ppp/3pq3/3b4/Q7/5P1P/1P3bP1/4R2K w - - 0 1",
          "line": [
            "a4e8",
            "e6e8",
            "e1e8"
          ],
          "hint": "Check on e8 with the queen.",
          "explain": "Qxe8+ Qxe8 drags the queen onto e8, and the rook on e1 takes her with checkmate. The pawns on f7, g7 and h7 box the king in.",
          "done": "Beautiful. Qxe8+ Qxe8, and Rxe8 is checkmate."
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s4l2",
      "title": "Decoy",
      "goal": "Lure a piece to the wrong square",
      "themes": [
        "attraction",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Lure the rook to g8 with your queen.",
          "text": "A decoy, or attraction, forces an enemy piece onto a square where it hurts. Give the queen on g8: the rook must take, and the knight mates on f7.",
          "prompt": "Lure the rook to g8, then deliver mate.",
          "fen": "5r1k/6pp/7N/8/8/8/Q7/6K1 w - - 0 1",
          "line": [
            "a2g8",
            "f8g8",
            "h6f7"
          ],
          "hint": "The queen can reach g8 along the long diagonal.",
          "explain": "Qg8+ Rxg8 forces the rook onto g8, where it blocks its own king's last square. Nf7 is then a smothered mate.",
          "done": "Yes! A decoy drags a piece to a bad square. Rxg8, then Nf7 is smothered mate."
        },
        {
          "type": "move",
          "say": "Black to play. Lure the rook to g1, then mate.",
          "text": "Black plays the same smothered mate. Lure the rook to g1.",
          "prompt": "Black to move. Lure the rook to g1, then mate.",
          "fen": "6k1/q7/8/8/8/7n/6PP/5R1K b - - 0 1",
          "orientation": "b",
          "line": [
            "a7g1",
            "f1g1",
            "h3f2"
          ],
          "hint": "The queen goes to g1 along the diagonal.",
          "explain": "Qg1+ can only be taken by the rook, because the knight on h3 guards g1 and the king cannot recapture. Then Nf2 is a smothered mate: the king is boxed in by its own pieces.",
          "done": "Nice one. Qg1+ Rxg1, then Nf2 is a smothered mate."
        },
        {
          "type": "move",
          "say": "Sacrifice a pawn to pull the king forward.",
          "text": "You can also lure the king. Sacrifice a pawn to pull it onto an open file.",
          "prompt": "Force the king to take, then mate with the queen.",
          "fen": "3Q4/p4pkp/2p3p1/1b5P/5P2/4qB2/6PK/8 w - - 0 1",
          "line": [
            "h5h6",
            "g7h6",
            "d8f8"
          ],
          "hint": "A pawn push with check drags the king forward.",
          "explain": "h6+ is a pawn sacrifice. After Kxh6 the king stands where Qf8 is checkmate: the bishop on f3 covers h5, the pawn on f4 covers g5, and the queen covers g7.",
          "done": "Right. h6+ Kxh6 drags the king to where Qf8 is mate."
        },
        {
          "type": "move",
          "say": "Sacrifice the rook to lure the king, then mate.",
          "text": "Lure the king onto the 8th rank with a rook sacrifice.",
          "prompt": "Sacrifice the rook so the king must take, then mate.",
          "fen": "3R1rk1/1rp3p1/6P1/p1p5/8/8/PPP5/2K4R w - - 0 1",
          "line": [
            "h1h8",
            "g8h8",
            "d8f8"
          ],
          "hint": "Check on h8 with the rook.",
          "explain": "Rh8+ drags the king onto h8. Then Rxf8 is checkmate: the pawn on g6 covers h7, and the king's own pawn blocks g7.",
          "done": "Exactly. Rh8+ Kxh8, and Rxf8 is checkmate."
        },
        {
          "type": "puzzles",
          "theme": "attraction",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "attraction",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s4l3",
      "title": "Remove the guard",
      "goal": "Capture the piece that protects the target",
      "themes": [
        "deflection",
        "hangingPiece"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap every black piece that defends the knight on d5.",
          "text": "Before you attack a piece, count who protects it. The defenders are your targets.",
          "prompt": "Tap every black piece that defends the knight on d5.",
          "fen": "3q2k1/5ppp/4b3/3n4/8/1B6/5PPP/6K1 w - - 0 1",
          "targets": [
            "d8",
            "e6"
          ],
          "explain": "The bishop on e6 and the queen on d8 both guard d5. Remove one of them and the knight is in trouble.",
          "done": "Right. The bishop and the queen guard d5. Remove one and the knight falls."
        },
        {
          "type": "move",
          "say": "Remove the guard of h7.",
          "text": "The knight on f6 guards h7. Take it, and the queen with the rook behind her can mate on h7.",
          "prompt": "Remove the guard of h7.",
          "fen": "5rk1/5ppp/5n2/6B1/8/7Q/8/6KR w - - 0 1",
          "line": [
            "g5f6"
          ],
          "hint": "Which piece guards h7 now?",
          "explain": "Bxf6 removes the knight that guards h7. After gxf6, Qxh7 is checkmate: the rook on h1 backs up the queen, so the king cannot take her.",
          "done": "Yes! Bxf6 takes the guard, and Qxh7 is checkmate."
        },
        {
          "type": "move",
          "say": "Black to play. Take the guard of h2.",
          "text": "Black attacks the guard of h2. The knight on f3 is the guard.",
          "prompt": "Black to move. Take the guard of h2.",
          "fen": "6kr/8/7q/8/6b1/5N2/5PPP/5RK1 b - - 0 1",
          "orientation": "b",
          "line": [
            "g4f3"
          ],
          "hint": "The bishop attacks the knight that protects h2.",
          "explain": "Bxf3 removes the knight that guards h2. After gxf3, Qxh2 is checkmate: the rook on h8 backs up the queen, so the king cannot take her.",
          "done": "Spot on. Bxf3 removes the guard, and Qxh2 is mate."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 1200,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s4l4",
      "title": "Overloaded pieces",
      "goal": "Attack a defender with two jobs",
      "themes": [
        "deflection",
        "attraction"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Check on e8. The black queen is overloaded.",
          "text": "An overloaded piece guards two things at once. Hit one of them, and it cannot keep the other safe. Here the black queen guards both the 8th rank and the d-file.",
          "prompt": "Check on e8 and break the overloaded queen.",
          "fen": "4r1k1/5ppp/3q4/8/8/8/3Q1PPP/3RR1K1 w - - 0 1",
          "line": [
            "e1e8",
            "d6f8",
            "e8f8"
          ],
          "hint": "The rook can take the rook with check.",
          "explain": "Rxe8+ forces the queen to block on f8, and after Rxf8+ Kxf8 the queen is far from d8, so Qd8 is checkmate with the rook on d1 behind it.",
          "done": "Yes! She cannot guard everything. Rxe8+ pulls her away, and Qd8 is mate."
        },
        {
          "type": "move",
          "say": "Win the queen. Count the attackers on d7.",
          "text": "The black queen on d7 is guarded only by the rook on d8. You attack it twice: with your queen and with the rook behind her.",
          "prompt": "Win the queen with a trade on d7.",
          "fen": "3r2k1/3q1ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
          "line": [
            "d2d7"
          ],
          "hint": "Two of your pieces attack d7. One defender cannot hold.",
          "explain": "Qxd7 Rxd7 Rxd7: two attackers beat one defender. You win a queen and a rook for your queen, so Black ends a rook down.",
          "done": "Right. Two attackers beat one defender on d7."
        },
        {
          "type": "move",
          "say": "Black to play. Check on d1 and win the queen.",
          "text": "Black to move. The white queen on c2 is tied to the king by the queen on g6. Check the king on d1 and see what happens.",
          "prompt": "Black to move. Win the queen with the rook.",
          "fen": "3r1k2/1p4bR/5Pq1/1B6/P7/8/1PQ5/1K6 b - - 0 1",
          "orientation": "b",
          "line": [
            "d8d1",
            "b1a2",
            "g6c2"
          ],
          "hint": "Check on d1. The white queen is the target.",
          "explain": "The white queen on c2 is pinned to the king by the black queen on g6, so after Rd1+ it cannot take the rook. The king must move, and Qxc2 wins the pinned queen.",
          "done": "Nice one. The queen is pinned, so Qxc2 follows."
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "attraction",
          "count": 2,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1400,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s4l5",
      "title": "Defenders test",
      "goal": "Find the defender to remove",
      "themes": [
        "deflection",
        "attraction",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Sacrifice the rook on g5 to drag a pawn away.",
          "text": "Same idea as before: a rook sacrifice on g5 drags a pawn away from the king. Which check does it?",
          "prompt": "Sacrifice the rook to open the king.",
          "fen": "6R1/5p2/p6p/P1Q3pk/7P/1r3qP1/5P1K/8 w - - 0 1",
          "line": [
            "g8g5",
            "h6g5",
            "c5g5"
          ],
          "hint": "A check on g5 drags the pawn away.",
          "explain": "Rxg5+ hxg5 pulls the pawn off h6, and Qxg5 is checkmate: the pawn on h4 protects the queen, so the king cannot take it.",
          "done": "Yes! Rxg5+ hxg5, then Qxg5 is checkmate."
        },
        {
          "type": "move",
          "say": "Black to play. Sacrifice the knight to lure the pawn.",
          "text": "Black to move. A knight sacrifice on g3 pulls the h2 pawn off the h-file.",
          "prompt": "Black to move. Sacrifice the knight to lure a pawn.",
          "fen": "6r1/pp6/6k1/5p2/4r3/8/P1QRn1PP/6RK b - - 0 1",
          "orientation": "b",
          "line": [
            "e2g3",
            "h2g3",
            "g8h8"
          ],
          "hint": "A knight check on g3.",
          "explain": "Ng3+ hxg3 opens the h-file, and Rh8 is checkmate: the white king has no flight squares and nothing can block the file.",
          "done": "Spot on. Ng3+ hxg3 opens the h-file, and Rh8 is mate."
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "attraction",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 2,
          "minRating": 1400,
          "maxRating": 1800
        },
        {
          "type": "puzzles",
          "theme": "attraction",
          "count": 2,
          "minRating": 1400,
          "maxRating": 1800
        }
      ]
    }
  ]
};
