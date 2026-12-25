// Chapter 3, section 5: Winning pieces.
export default {
  "id": "c3s5",
  "title": "Winning pieces",
  "blurb": "Free pieces, trapped pieces, and counting.",
  "lessons": [
    {
      "id": "c3s5l1",
      "title": "Hanging pieces",
      "goal": "Spot pieces that are attacked and unprotected",
      "themes": [
        "hangingPiece"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap every black piece that is attacked and unprotected.",
          "text": "A hanging piece is attacked and has no defender. Free material! Before every move, scan the board for them: yours and theirs.",
          "prompt": "Tap every black piece that is attacked and unprotected.",
          "fen": "r5k1/p6p/8/1b4Nn/8/3B4/8/3Q2K1 w - - 0 1",
          "targets": [
            "b5",
            "h5"
          ],
          "explain": "The bishop on b5 is attacked by the bishop on d3 and nobody guards it. The knight on h5 is attacked by the queen and has no defender either.",
          "done": "Right. A hanging piece is attacked with no defender. Free material!"
        },
        {
          "type": "move",
          "say": "Win the free bishop.",
          "text": "The simplest tactic: take what is free. The bishop has no defender.",
          "prompt": "Win the bishop.",
          "fen": "6k1/5ppp/4n3/3b4/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d5"
          ],
          "hint": "Which black piece is attacked and not protected?",
          "explain": "Rxd5 takes a free bishop. The knight on e6 does not guard d5, and no black pawn does either.",
          "done": "Yes! Rxd5 takes a bishop that nobody guards."
        },
        {
          "type": "move",
          "say": "Black to play. Win a piece.",
          "text": "Sometimes a piece is hanging only after a trade. Take the rook that has no support.",
          "prompt": "Black to move. Win a piece.",
          "fen": "1k6/8/p3Rr2/3pb3/3Np2p/P6P/1P3PP1/6K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "e5d4",
            "e6f6",
            "d4f6"
          ],
          "hint": "The knight on d4 is attacked by the bishop.",
          "explain": "Bxd4 wins the knight, which had no defender. If White trades rooks with Rxf6, the bishop on d4 takes back on f6, so you stay a piece up.",
          "done": "Nice one. Bxd4 wins the knight, and the bishop covers f6 too."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s5l2",
      "title": "Count the attackers",
      "goal": "Win the exchange on a square",
      "themes": [
        "hangingPiece"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Win material on d7. Count the attackers.",
          "text": "A piece can be defended and still lose. Count attackers and defenders: the queen on d7 is guarded once and attacked twice.",
          "prompt": "Win material on d7.",
          "fen": "3r2k1/3q1ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
          "line": [
            "d2d7"
          ],
          "hint": "Which of your pieces is in front on the d-file?",
          "explain": "Qxd7 Rxd7 Rxd7. Two attackers beat one defender, so you finish a rook up.",
          "done": "Exactly. Two attackers beat one defender, so you end up a rook ahead."
        },
        {
          "type": "move",
          "say": "Win on d7. Take with the cheaper piece first.",
          "text": "Order matters. The rook is in front, the queen behind it. Use the cheap piece first.",
          "prompt": "Win material on d7 in the right order.",
          "fen": "3r2k1/3q1ppp/8/8/8/8/3R1PPP/3Q2K1 w - - 0 1",
          "line": [
            "d2d7"
          ],
          "hint": "The rook is in front. Capture with it first.",
          "explain": "Rxd7 Rxd7 Qxd7. You take with the cheaper piece first, so you win the queen and a rook for a rook.",
          "done": "That's it. Rook first, queen second: you win the queen for a rook."
        },
        {
          "type": "move",
          "say": "Black to play. Win the queen on d2.",
          "text": "Black counts too. The white queen is guarded once and attacked twice.",
          "prompt": "Black to move. Win the queen.",
          "fen": "3q2k1/3r1ppp/8/8/8/8/3Q1PPP/3R2K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "d7d2"
          ],
          "hint": "Take with the piece in front.",
          "explain": "Rxd2 Rxd2 Qxd2: your rook and queen both attack d2, and only the rook on d1 defends it, so the queen is lost.",
          "done": "Spot on. Rxd2 Rxd2 Qxd2: two attackers, one defender."
        },
        {
          "type": "move",
          "say": "Win the knight on d5. Cheapest piece first.",
          "text": "Count again. The knight on d5 is guarded once, by the queen, and attacked twice. Capture with the cheaper piece first.",
          "prompt": "Win the knight on d5.",
          "fen": "r2q1rk1/ppp2ppp/2n5/3np3/8/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "alt": [
            "d1d5"
          ],
          "hint": "Is the knight on d5 protected by anything?",
          "explain": "Nxd5 wins a knight. If Black takes back with Qxd5, then Qxd5 wins the queen. Starting with the knight means no black piece can chase it.",
          "done": "Right. Nxd5 wins a knight, and Qxd5 would lose her queen."
        },
        {
          "type": "squares",
          "say": "Count first. Tap every white piece attacking the pawn on e5.",
          "prompt": "Tap every white piece that attacks the pawn on e5.",
          "fen": "4k3/8/2np4/4p3/8/2B2N2/8/4RK2 w - - 0 1",
          "targets": [
            "c3",
            "e1",
            "f3"
          ],
          "explain": "The knight, the bishop and the rook all attack e5: three attackers against two defenders (the d6 pawn and the knight). Count before you capture.",
          "done": "Right. Three attackers against two defenders. Count the whole exchange before you capture."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s5l3",
      "title": "Trapped pieces",
      "goal": "Win a piece that has nowhere to go",
      "themes": [
        "trappedPiece"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap the squares the knight on h8 can jump to.",
          "text": "A trapped piece is attacked and every escape square is covered. A knight in the corner is the classic case: count its jumps.",
          "prompt": "Tap the squares the black knight on h8 can jump to.",
          "fen": "6kn/8/8/8/8/8/8/6K1 w - - 0 1",
          "targets": [
            "f7",
            "g6"
          ],
          "rule": "attacks:h8",
          "explain": "A knight in the corner has just two jumps. If your pieces cover both squares, the knight can never leave.",
          "done": "Right. Just two jumps. If both are covered, the knight is trapped."
        },
        {
          "type": "move",
          "say": "Black to play. Trap the rook with your king.",
          "text": "The black rook has no safe square. Attack it so it cannot escape.",
          "prompt": "Black to move. Win the trapped rook.",
          "fen": "5r2/2k4p/1pp1Rp2/4p3/4P3/6P1/PP3P1P/6K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "c7d7",
            "e6c6",
            "d7c6"
          ],
          "hint": "Attack the rook with the king.",
          "explain": "Kd7 attacks the rook on e6, and every square it can reach is covered. Even Rxc6 only gives White a pawn, because Kxc6 takes the rook.",
          "done": "Yes! Kd7 attacks the rook, and every escape square is covered."
        },
        {
          "type": "move",
          "say": "Trap the rook with a pawn.",
          "text": "A pawn push can close the last door.",
          "prompt": "Trap the rook with a pawn.",
          "fen": "8/1p1k1p1p/3rp3/pP1p4/P1P5/8/3R1PPP/6K1 w - - 0 1",
          "line": [
            "c4c5",
            "d6c6",
            "b5c6"
          ],
          "hint": "Attack the rook with a pawn.",
          "explain": "c5 attacks the rook on d6. Its only squares are a6, b6 and c6, and the pawns on b5 and c5 cover all three. The d-file is blocked by its own king and pawn.",
          "done": "Spot on. c5 attacks the rook and covers all its escape squares."
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 3,
          "minRating": 1400,
          "maxRating": 1800
        }
      ]
    },
    {
      "id": "c3s5l4",
      "title": "In-between moves",
      "goal": "Insert a check before you recapture",
      "themes": [
        "hangingPiece",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Take the rook with check.",
          "text": "A zwischenzug is an in-between move: a check or threat played before the move you expected. Here the queen takes the rook with check.",
          "prompt": "Black to move. Take the rook with check.",
          "fen": "6k1/5pp1/4p3/1P2P3/5Pqb/4BR2/P1Q4P/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "g4f3",
            "c2g2",
            "f3e3"
          ],
          "hint": "The queen attacks the rook on f3 and gives check at the same time.",
          "explain": "Qxf3+ takes the rook with check, so White has no time to take the queen. After the block Qg2, the queen also takes the unprotected bishop on e3.",
          "done": "Yes! A check in between: White has no time to hit the queen. That is a zwischenzug."
        },
        {
          "type": "move",
          "say": "Black to play. Take the rook with check first.",
          "text": "Another in-between check. The rook takes with check, and the pawn runs.",
          "prompt": "Black to move. Take with check first.",
          "fen": "1r4k1/6p1/4R2p/4Pp2/2p2P2/p1P5/6PP/1R4K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "b8b1",
            "g1f2",
            "a3a2"
          ],
          "hint": "Take the rook on b1 with check.",
          "explain": "Rxb1+ takes a rook with check, so White cannot take the pawn on a3. After Kf2, a2 is two steps from queening and White has only checks left.",
          "done": "Exactly. Rxb1+ comes first, so White cannot take the pawn."
        },
        {
          "type": "move",
          "say": "Win the bishop.",
          "text": "Even with check, order matters. Take the free piece first, then answer the check.",
          "prompt": "Win the bishop.",
          "fen": "2r3k1/8/1p5p/3p4/1p1P1P2/1R1bpN1P/6P1/6K1 w - - 0 1",
          "line": [
            "b3d3"
          ],
          "hint": "The bishop on d3 is attacked by the rook.",
          "explain": "Rxd3 takes the bishop for free. If Black checks with Rc1+, the king can step to h2 and you stay a piece up.",
          "done": "Right. Take the free piece first, then deal with the check."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 1100,
          "maxRating": 1500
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
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1700
        }
      ]
    },
    {
      "id": "c3s5l5",
      "title": "Winning pieces test",
      "goal": "Win material in every position",
      "themes": [
        "hangingPiece",
        "trappedPiece"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Trap the bishop with a pawn.",
          "text": "Test: the white bishop has almost no safe squares. Find the pawn move that attacks it.",
          "prompt": "Black to move. Trap the bishop.",
          "fen": "8/3bpk1p/p2p1bp1/1p1P4/4PB2/1P2K1P1/P3B2P/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "g6g5",
            "e3d2",
            "g5f4"
          ],
          "hint": "Attack the bishop with a pawn.",
          "explain": "g5 attacks the bishop on f4. It cannot go to e5, where the d6 pawn takes it, and Bxg5 Bxg5 loses it for a pawn, so Black wins a piece.",
          "done": "Spot on. g5 attacks it, and every square is covered."
        },
        {
          "type": "move",
          "say": "Win the queen on d7. Count the attackers.",
          "text": "Test: count the attackers and defenders of the queen on d7.",
          "prompt": "Win the queen on d7.",
          "fen": "3r2k1/3q1ppp/8/8/3R4/8/3Q1PPP/3R2K1 w - - 0 1",
          "line": [
            "d4d7"
          ],
          "hint": "Capture with the piece in front.",
          "explain": "Rxd7 Rxd7 Rxd7 (or Qxd7): three attackers against one defender win the queen for a rook.",
          "done": "Yes! Three attackers beat one defender."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 2,
          "minRating": 1400,
          "maxRating": 1800
        }
      ]
    }
  ]
};
