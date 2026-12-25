// Chapter 3, section 1: Forks.
export default {
  "id": "c3s1",
  "title": "Forks",
  "blurb": "One piece, two targets.",
  "lessons": [
    {
      "id": "c3s1l1",
      "title": "Knight forks",
      "goal": "Win a piece with a knight fork",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Fork the king and the rook with your knight.",
          "text": "A fork is one move that attacks two pieces at once. Your opponent can only save one. Find the knight move that checks the king and hits the rook.",
          "prompt": "Fork the king and the rook.",
          "fen": "2r1k3/8/8/8/4N3/8/8/4K3 w - - 0 1",
          "line": [
            "e4d6",
            "e8f8",
            "d6c8"
          ],
          "hint": "Look for a square one knight jump from both e8 and c8.",
          "explain": "Nd6+ checks the king on e8 and attacks the rook on c8 in the same move. The king has to deal with the check, so the unprotected rook is lost.",
          "done": "Yes! Nd6+ checks and hits the rook. A fork attacks two pieces at once, so one falls."
        },
        {
          "type": "squares",
          "say": "Tap the two black pieces this knight attacks.",
          "text": "A knight jumps in an L and cannot be blocked. Count the real targets before you jump.",
          "prompt": "Tap the two black pieces the knight attacks.",
          "fen": "4k3/2p1r3/8/3N4/8/8/8/4K3 w - - 0 1",
          "targets": [
            "c7",
            "e7"
          ],
          "explain": "From d5 the knight attacks c7 (a pawn) and e7 (a rook). Its other jumps land on empty squares. A fork needs two real targets.",
          "done": "Spot on. The knight hits c7 and e7. A fork needs two real targets."
        },
        {
          "type": "move",
          "say": "Fork the king and the rook. Which jump hits both?",
          "text": "Not every check is a fork. Pick the knight jump that also attacks the rook.",
          "prompt": "Fork the king and the rook.",
          "fen": "r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
          "line": [
            "d5c7",
            "e8f8",
            "c7a8"
          ],
          "hint": "From c7 the knight touches both e8 and a8.",
          "explain": "Nc7+ attacks the king on e8 and the rook on a8. Nf6+ would also be check, but from f6 the knight cannot reach a8.",
          "done": "Exactly. Nc7+ checks the king and attacks the rook on a8."
        },
        {
          "type": "move",
          "say": "Now fork the king and the queen.",
          "text": "Now the queen is the prize.",
          "prompt": "Fork the king and the queen.",
          "fen": "2q3k1/5ppp/8/3N4/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "d5e7",
            "g8h8",
            "e7c8"
          ],
          "hint": "Find the square that is one knight jump from both g8 and c8.",
          "explain": "Ne7+ checks the king on g8 and attacks the queen on c8. Nothing can capture the knight on e7, so the king moves and Nxc8 wins the queen.",
          "done": "Nice one. Ne7+ checks, the king moves, and Nxc8 wins the queen."
        },
        {
          "type": "move",
          "say": "Black to play. Fork the king and the rook.",
          "text": "Black can fork too. Turn the board around in your head.",
          "prompt": "Black to move. Fork the king and the rook.",
          "fen": "6k1/5ppp/8/8/1n6/8/5PPP/R3K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "b4c2",
            "e1d2",
            "c2a1"
          ],
          "hint": "The square c2 touches both e1 and a1.",
          "explain": "Nc2+ attacks the king on e1 and the rook on a1. The king is too far from c2 to take the knight, so after it moves, the knight takes the rook.",
          "done": "That's it. Nc2+ hits both, and the king is too far to take the knight."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c3s1l2",
      "title": "Pawn forks",
      "goal": "Win a piece with a pawn push",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Pawns fork too. Push one to attack both rooks.",
          "text": "A pawn attacks the two squares diagonally in front of it. Push it between two pieces and it forks them both.",
          "prompt": "Fork the two rooks with a pawn.",
          "fen": "4k3/8/1r1r4/8/2P5/8/8/4K3 w - - 0 1",
          "line": [
            "c4c5",
            "b6b5",
            "c5d6"
          ],
          "hint": "Which pawn push attacks b6 and d6?",
          "explain": "The pawn on c5 attacks both rooks. Rooks move in straight lines, so neither can capture a pawn that stands diagonally from it. One rook runs, and the pawn takes the other.",
          "done": "Yes! The pawn on c5 hits both rooks, and rooks cannot capture diagonally."
        },
        {
          "type": "squares",
          "say": "Tap the white pieces the black pawn attacks.",
          "text": "Before you push, know what a pawn really attacks.",
          "prompt": "Tap the white pieces the black pawn attacks.",
          "fen": "4k3/8/8/8/3p4/2NRN3/8/4K3 w - - 0 1",
          "targets": [
            "c3",
            "e3"
          ],
          "explain": "A black pawn on d4 attacks c3 and e3, one step diagonally down. The rook on d3 stands straight ahead of it, so it is safe.",
          "done": "Right. A pawn hits the two squares diagonally ahead. The rook straight ahead is safe."
        },
        {
          "type": "move",
          "say": "Fork the knight and the rook with a pawn.",
          "text": "Pawns are the cheapest forkers: nobody wants to trade a piece for one.",
          "prompt": "Fork the knight and the rook.",
          "fen": "4k3/8/3n1r2/8/4P3/8/8/4K3 w - - 0 1",
          "line": [
            "e4e5",
            "d6b5",
            "e5f6"
          ],
          "hint": "Push the e-pawn one square.",
          "explain": "The pawn on e5 attacks the knight on d6 and the rook on f6. Neither piece can capture a pawn there, so one of them is lost.",
          "done": "Spot on. The pawn on e5 hits both pieces, and neither can take it."
        },
        {
          "type": "move",
          "say": "Push the pawn so it attacks both knights.",
          "text": "Both knights attack your pawn. Make it fork them instead.",
          "prompt": "Move the pawn so it attacks both knights.",
          "fen": "4k3/8/8/2n1n3/8/3P4/8/4K3 w - - 0 1",
          "line": [
            "d3d4",
            "c5e6",
            "d4e5"
          ],
          "hint": "Push the pawn one square and see what it attacks.",
          "explain": "On d4 the pawn attacks both knights. A knight on c5 or e5 does not attack d4, so the pawn cannot be taken and you win a knight.",
          "done": "Beautiful. On d4 the pawn forks both knights and nothing can take it."
        },
        {
          "type": "move",
          "say": "Black to play. Fork the two rooks with a pawn.",
          "text": "Black pawns fork downward. Win a rook.",
          "prompt": "Black to move. Fork the two rooks with a pawn.",
          "fen": "4k3/8/4p3/8/3R1R2/8/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "e6e5",
            "f4f5",
            "e5d4"
          ],
          "hint": "A pawn push can attack both rooks at once.",
          "explain": "The pawn on e5 attacks the rooks on d4 and f4. A rook cannot capture diagonally, so one rook runs and the pawn takes the other.",
          "done": "Nice one. e5 attacks both rooks, so one of them is lost."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1400
        }
      ]
    },
    {
      "id": "c3s1l3",
      "title": "Queen, rook and bishop forks",
      "goal": "Fork with a long-range piece",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Fork the king and the rook with your queen.",
          "text": "A long-range piece forks along two different lines. Hit the king on one line and the rook on a diagonal: a rook can never strike back along a diagonal.",
          "prompt": "Fork the king and the rook with your queen.",
          "fen": "r5k1/p5pp/8/8/8/8/5PPP/3Q2K1 w - - 0 1",
          "line": [
            "d1d5",
            "g8f8",
            "d5a8"
          ],
          "hint": "One square reaches both g8 and a8 on diagonals.",
          "explain": "Qd5+ checks the king on g8 along one diagonal and attacks the rook on a8 along the other. A rook cannot move diagonally, so it cannot hit back.",
          "done": "Yes! Qd5+ checks the king and hits the rook, and a rook cannot hit back diagonally."
        },
        {
          "type": "squares",
          "say": "Tap the two black pieces the queen attacks.",
          "text": "A queen forks along two lines at once. Check what she sees before you cash in.",
          "prompt": "Tap the two black pieces the queen attacks.",
          "fen": "r5k1/p5pp/8/3Q4/8/8/5PPP/6K1 b - - 0 1",
          "targets": [
            "a8",
            "g8"
          ],
          "explain": "From d5 the queen attacks g8 (the king) along one diagonal and a8 (the rook) along the long diagonal. The pawns on a7, g7 and h7 are not on her lines.",
          "done": "Exactly. From d5 she hits the king and the rook along two diagonals."
        },
        {
          "type": "move",
          "say": "Fork the king and the rook with your bishop.",
          "text": "A bishop forks along both of its diagonals. Step onto the one that sees the king and the rook.",
          "prompt": "Fork the king and the rook with your bishop.",
          "fen": "6k1/6pp/8/8/4B3/8/r4PPP/6K1 w - - 0 1",
          "line": [
            "e4d5",
            "g8f8",
            "d5a2"
          ],
          "hint": "Step the bishop onto the diagonal that reaches both g8 and a2.",
          "explain": "Bd5+ sits on the diagonal g8-a2, so it checks the king and attacks the rook on a2 at the same time. A rook cannot attack a bishop on a diagonal.",
          "done": "Right. Bd5+ checks the king and attacks a2 along the same diagonal."
        },
        {
          "type": "move",
          "say": "Fork the king and the bishop with your rook.",
          "text": "A rook forks along a rank: one target on each side.",
          "prompt": "Fork the king and the bishop with your rook.",
          "fen": "8/1b4k1/8/8/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d7",
            "g7f6",
            "d7b7"
          ],
          "hint": "Go up the d-file to the 7th rank.",
          "explain": "Rd7+ checks the king on g7 along the 7th rank and attacks the unprotected bishop on b7 on the other side. The king moves, and the rook takes the bishop.",
          "done": "That's it. Rd7+ checks along the 7th rank, and the bishop falls."
        },
        {
          "type": "move",
          "say": "Black to play. Check with the queen and win the bishop.",
          "text": "Black queen forks too. Check the king and look along the other lines.",
          "prompt": "Black to move. Win the bishop with a queen check.",
          "fen": "3q2k1/5ppp/8/8/2B5/8/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "d8h4",
            "e1d2",
            "h4c4"
          ],
          "hint": "Check on the diagonal, and watch the 4th rank.",
          "explain": "Qh4+ checks the king on e1 and attacks the loose bishop on c4 along the 4th rank. A bishop cannot capture a queen on h4, so the king moves and the bishop falls.",
          "done": "Nice one. Qh4+ checks the king and attacks the loose bishop on c4."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1100,
          "maxRating": 1500
        }
      ]
    },
    {
      "id": "c3s1l4",
      "title": "Royal and family forks",
      "goal": "Hit king, queen and rook together",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Fork the king and the queen.",
          "text": "A royal fork attacks the king and the queen. The king must move, and the queen is gone. Find it.",
          "prompt": "Fork the king and the queen.",
          "fen": "3q3k/6pp/8/4N3/8/8/8/6K1 w - - 0 1",
          "line": [
            "e5f7",
            "h8g8",
            "f7d8"
          ],
          "hint": "The knight can check from f7.",
          "explain": "Nf7+ checks the king on h8 and attacks the queen on d8. The queen cannot capture the knight, so the king moves and Nxd8 wins her.",
          "done": "Yes! Nf7+ is a royal fork: king and queen. The king moves, the queen falls."
        },
        {
          "type": "move",
          "say": "Black to play. Fork the king and the queen.",
          "text": "Black wins the queen the same way.",
          "prompt": "Black to move. Win the queen with a knight.",
          "fen": "6k1/5ppp/8/8/4n3/3Q4/6PP/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "e4f2",
            "h1g1",
            "f2d3"
          ],
          "hint": "Which knight jump checks the king on h1?",
          "explain": "Nf2+ forks the king on h1 and the queen on d3. The queen cannot take a knight on f2, so the king steps away and the knight takes her.",
          "done": "Spot on. Nf2+ hits both, and a queen cannot take a knight like that."
        },
        {
          "type": "move",
          "say": "Fork the king, the queen and the rook at once.",
          "text": "A knight attacking king, queen and rook at once is a family fork. You choose which prize to take.",
          "prompt": "Fork the king, the queen and the rook.",
          "fen": "2r3k1/5ppp/2q5/3N4/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "d5e7",
            "g8h8",
            "e7c6"
          ],
          "hint": "Ne7+ reaches g8, c6 and c8.",
          "explain": "Ne7+ checks the king on g8 and attacks both the queen on c6 and the rook on c8. After the king moves, Nxc6 wins the queen. Black recaptures with the rook, but a knight for a queen is a big gain.",
          "done": "Beautiful. Ne7+ hits all three: a family fork. Take the queen next."
        },
        {
          "type": "move",
          "say": "Black to play. Fork the king, queen and rook.",
          "text": "The family fork, seen from the black side.",
          "prompt": "Black to move. Fork the king, the queen and the rook.",
          "fen": "6k1/5ppp/8/2n5/5R2/8/1Q6/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "c5d3",
            "e1d1",
            "d3b2"
          ],
          "hint": "From d3 the knight touches e1, b2 and f4.",
          "explain": "Nd3+ checks the king on e1 and attacks the queen on b2 and the rook on f4. After the king moves, Nxb2+ takes the queen with check.",
          "done": "Exactly. Nd3+ hits all three. After the king moves, Nxb2+ takes the queen."
        },
        {
          "type": "squares",
          "say": "Black threatens a knight jump to d3. Tap what it would fork.",
          "prompt": "Tap the two white pieces a black knight on d3 would fork.",
          "fen": "4k3/8/8/2n5/8/8/1R6/4K3 w - - 0 1",
          "targets": [
            "b2",
            "e1"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d3",
                "color": "red"
              }
            ],
            "arrows": [
              {
                "from": "c5",
                "to": "d3",
                "color": "gold"
              }
            ]
          },
          "explain": "A knight on d3 would attack e1 (the king) and b2 (the rook), and nothing guards d3. Move the rook or cover d3 before the knight jumps.",
          "done": "Right. A knight on d3 would fork the king and the rook. Spot forks early to stop them."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s1l5",
      "title": "Check first, then fork",
      "goal": "Use forcing moves to set up a fork",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Fork the king and the knight with a pawn.",
          "text": "A fork with check is the strongest kind: the king must answer, so the other target cannot be saved. Pawns can do it too.",
          "prompt": "Fork the king and the knight with a pawn.",
          "fen": "8/8/2n1k3/8/3P4/8/8/3R2K1 w - - 0 1",
          "line": [
            "d4d5",
            "e6f6",
            "d5c6"
          ],
          "hint": "Push the pawn. It is protected by the rook.",
          "explain": "d5+ attacks the king on e6 and the knight on c6. The rook on d1 guards the pawn, so the king cannot take it and the knight is lost.",
          "done": "Yes! d5+ forks both, and the rook guards the pawn so the king cannot take it."
        },
        {
          "type": "squares",
          "say": "Tap each square where the knight forks the king and a piece.",
          "text": "Spotting forks means finding the landing squares.",
          "prompt": "Tap each square where the knight forks the king and another piece.",
          "fen": "4k3/1b5r/8/8/4N3/8/8/4K3 w - - 0 1",
          "targets": [
            "d6",
            "f6"
          ],
          "explain": "From d6 the knight attacks e8 and the bishop on b7. From f6 it attacks e8 and the rook on h7. Squares like c5 or g5 hit only one piece.",
          "done": "Right. From d6 and f6 the knight hits the king and a second piece."
        },
        {
          "type": "move",
          "say": "Check first, then fork. Find the sacrifice.",
          "text": "Sometimes you must drag a piece to the right square first. Check, then fork.",
          "prompt": "Find the sacrifice that sets up a fork.",
          "fen": "7k/2q3pp/8/4N3/8/8/8/3R2K1 w - - 0 1",
          "line": [
            "d1d8",
            "c7d8",
            "e5f7",
            "h8g8",
            "f7d8"
          ],
          "hint": "Check first so the queen has to take, then use the knight.",
          "explain": "Rd8+ can only be met by Qxd8, which drags the queen to d8. Then Nf7+ forks the king on h8 and that queen. You give a rook and win a queen.",
          "done": "Brilliant. Rd8+ drags the queen to d8, then Nf7+ forks king and queen."
        },
        {
          "type": "move",
          "say": "Check to drag the queen away, then fork.",
          "prompt": "Find the check that drags the queen onto the fork square.",
          "fen": "7k/6pp/8/q3N3/8/8/8/3R2K1 w - - 0 1",
          "line": [
            "d1d8",
            "a5d8",
            "e5f7",
            "h8g8",
            "f7d8"
          ],
          "hint": "Check on d8 so the queen must take. Then Nf7+.",
          "explain": "Rd8+ forces Qxd8. Then Nf7+ forks the king on h8 and that queen on d8. You give a rook and win a queen.",
          "done": "Exactly. The forcing check pulls her onto d8, and the knight forks king and queen."
        },
        {
          "type": "move",
          "say": "Black to play. Fork the king and the bishop with a rook.",
          "text": "A rook check can fork along a rank.",
          "prompt": "Black to move. Fork the king and the bishop with a rook check.",
          "fen": "3r2k1/5ppp/8/8/8/6P1/1B5K/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "d8d2",
            "h2g1",
            "d2b2"
          ],
          "hint": "The 2nd rank holds both the king and the bishop.",
          "explain": "Rd2+ attacks the king on h2 and the bishop on b2 along the 2nd rank. The king steps away, and the rook takes the unprotected bishop.",
          "done": "That's it. Rd2+ checks along the 2nd rank, and the bishop falls."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1200,
          "maxRating": 1600
        }
      ]
    },
    {
      "id": "c3s1l6",
      "title": "Forks test",
      "goal": "Spot the fork in every position",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Win the rook with a knight check.",
          "text": "Test: look for a check that also hits something. Which square does the knight reach?",
          "prompt": "Win the rook with a knight check.",
          "fen": "8/2r1k3/8/8/8/2N5/8/4K3 w - - 0 1",
          "line": [
            "c3d5",
            "e7d6",
            "d5c7"
          ],
          "hint": "Which square checks e7 and attacks c7?",
          "explain": "Nd5+ checks the king on e7 and attacks the rook on c7. The king moves, and the rook has no defender.",
          "done": "Spot on. Nd5+ checks the king and attacks the rook."
        },
        {
          "type": "move",
          "say": "Black to play. Check the king and hit the knight.",
          "text": "Test: the queen can check the king and look along the 5th rank at the same time.",
          "prompt": "Black to move. Fork the king and the knight.",
          "fen": "3q2k1/5ppp/8/4N3/8/8/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "d8a5",
            "e1d1",
            "a5e5"
          ],
          "hint": "Think of a check that also looks along the 5th rank.",
          "explain": "Qa5+ checks the king on e1 along the diagonal a5-e1 and attacks the knight on e5 along the 5th rank. The knight has no defender, so it falls.",
          "done": "Nice one. Qa5+ checks the king and attacks the loose knight on e5."
        },
        {
          "type": "move",
          "say": "Black to play. Win a knight with a pawn.",
          "text": "Test: both knights hit your pawn. A pawn push can turn the tables.",
          "prompt": "Black to move. Win a knight with a pawn.",
          "fen": "4k3/8/8/2p5/8/1N1N4/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "c5c4",
            "b3a5",
            "c4d3"
          ],
          "hint": "Both knights attack the pawn. Push it so it attacks both.",
          "explain": "On c4 the pawn attacks both knights, and a knight on b3 or d3 cannot capture a pawn on c4. One knight has to be given up.",
          "done": "Right. On c4 the pawn forks both knights, and neither can take it."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1000,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 1300,
          "maxRating": 1600
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 1500,
          "maxRating": 1800
        }
      ]
    }
  ]
};
