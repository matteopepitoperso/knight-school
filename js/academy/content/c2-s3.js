// Chapter 2, section 3: Basic mating technique. See docs/ACADEMY.md.
export default {
  "id": "c2s3",
  "title": "Basic mating technique",
  "blurb": "Mate with the ladder, the queen and the rook.",
  "lessons": [
    {
      "id": "c2s3l1",
      "title": "Two rooks: the ladder",
      "goal": "Mate with two rooks, rank by rank",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/R7/1R6/8/8/8/8/4K3 w - - 0 1",
          "line": [
            "b6b8"
          ],
          "hint": "The rook on a7 guards the seventh rank. Check on the eighth.",
          "explain": "Rb8 checks on the eighth rank while the rook on a7 guards the seventh. The king has no way out.",
          "text": "The ladder: one rook fences the king on a rank, the other checks on the next rank."
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "text": "Cut the king off on the back rank with one rook, then check with the other.",
          "fen": "7k/8/8/8/8/8/R7/1R4K1 w - - 0 1",
          "line": [
            "a2a7",
            "h8g8",
            "b1b8"
          ],
          "hint": "Put a rook on the seventh rank first.",
          "explain": "Ra7 or Rb7 fences the king on the eighth rank and it has only Kg8. Then the other rook checks on the eighth: checkmate.",
          "alt": [
            "b1b7"
          ]
        },
        {
          "type": "move",
          "prompt": "Black to play. Mate in two.",
          "text": "Now you are Black with the two rooks. Same ladder, from the other side.",
          "fen": "K7/8/8/4k3/8/8/6r1/7r b - - 0 1",
          "line": [
            "g2g7",
            "a8b8",
            "h1h8"
          ],
          "hint": "First cut the king off on the seventh rank.",
          "explain": "Rg7 fences the white king on the eighth rank and it can only go to b8. Then Rh8 is checkmate.",
          "alt": [
            "h1h7",
            "g2b2",
            "h1b1"
          ]
        },
        {
          "type": "move",
          "prompt": "White to play. Mate in two.",
          "text": "Two rooks side by side: lift one rook to the seventh rank.",
          "fen": "6k1/8/8/8/8/8/1R6/R5K1 w - - 0 1",
          "line": [
            "a1a7",
            "g8f8",
            "b2b8"
          ],
          "hint": "Which rook should fence the king in?",
          "explain": "Ra7 fences the king in. Whatever it does on the eighth rank, Rb8 is checkmate.",
          "alt": [
            "b2b7"
          ]
        },
        {
          "type": "play",
          "prompt": "Checkmate with two rooks.",
          "text": "Play the ladder yourself. One rook cuts a rank, the other checks, and repeat.",
          "fen": "4k3/8/8/8/8/8/R7/1R2K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 8,
          "hint": "Push the king with a check on the rank, then fence the next rank with the other rook.",
          "explain": "Rooks work as a pair: one fences, one checks. The king is pushed to the edge and mated."
        },
        {
          "type": "play",
          "prompt": "The king is in the middle. Mate with the rooks.",
          "text": "The king is in the middle. Use the ladder: one rook fences a rank, the other checks, and the king is pushed to the edge. Keep both rooks safe from the king.",
          "fen": "8/8/3k4/8/8/8/R7/1R2K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Take away a rank each move. Never let a rook stand where the king can attack it.",
          "explain": "Check or fence, rank by rank, until the king is at the edge. Keep your rooks far from its king."
        },
        {
          "type": "play",
          "prompt": "One more ladder. The king wants to run to the centre.",
          "text": "The king may run for the centre. Stay calm: every move, one rook takes away a whole rank. Never put a rook next to the king where it can be taken.",
          "fen": "8/8/8/8/3k4/8/R7/1R2K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Fence the king with a rook and use the other rook to check.",
          "explain": "The same two moves again and again: it works from anywhere on the board."
        }
      ]
    },
    {
      "id": "c2s3l2",
      "title": "King and queen",
      "goal": "Checkmate with the queen and king",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "play",
          "prompt": "Checkmate with king and queen.",
          "text": "Put the queen a knight's move from the king to shrink the box, then walk your king over.",
          "fen": "8/8/8/3k4/8/8/4Q3/4K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Make a smaller and smaller box, then bring your king.",
          "explain": "The queen shrinks the box, your king walks up, and the queen mates next to the king, guarded by your king."
        },
        {
          "type": "play",
          "prompt": "Again, from another start.",
          "text": "A knight's move away from the king is the best distance for the queen.",
          "fen": "8/8/8/8/2k5/8/8/Q3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Keep the queen a knight's move from the king.",
          "explain": "Never let the king come next to your queen without a guard."
        },
        {
          "type": "play",
          "prompt": "You have the queen as Black. Checkmate the white king.",
          "text": "Now you are Black. Same method: shrink the box with the queen, bring your king, then mate next to the king.",
          "fen": "8/8/8/8/8/2K5/6q1/7k b - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Shrink the box with the queen and bring your king.",
          "explain": "The method is the same for both colours: box, king, mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/1K6/8/8/8/8/3Q4 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Qd8 is mate. Qd6 would take every square from the king without giving check: stalemate, a draw.",
          "text": "Mate in one, but beware: Qd6 would be stalemate. Check the king still has a move."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5k2/8/5K2/8/8/8/6Q1/8 w - - 0 1",
          "line": [
            "g2a8"
          ],
          "hint": "Which long diagonal reaches the eighth rank?",
          "explain": "Qa8 checks along the eighth rank. Your king on f6 covers e7, f7 and g7, so the king is mated.",
          "text": "The kings stand face to face. Mate on the back rank."
        },
        {
          "type": "play",
          "prompt": "Mate again.",
          "text": "The king is in the corner, so stalemate is close. Never take its last square unless you give check.",
          "fen": "7k/8/8/8/8/8/6Q1/K7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Shrink the box and bring the king.",
          "explain": "Same plan: box, king, mate."
        }
      ]
    },
    {
      "id": "c2s3l3",
      "title": "Do not stalemate",
      "goal": "Win without giving stalemate",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "choose",
          "prompt": "Which of these queen moves is checkmate?",
          "text": "Stalemate: the player to move has no legal move and is not in check. It is a draw, not a win.",
          "fen": "7k/8/7K/8/8/8/5Q2/8 w - - 0 1",
          "options": [
            "Qf7",
            "Qg3",
            "Qf8"
          ],
          "answer": 2,
          "explain": "Qf8 is mate. Qf7 and Qg3 both take every square from the king without giving check: stalemate, a draw."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/1K6/8/8/8/2Q5/8 w - - 0 1",
          "line": [
            "c2c8"
          ],
          "hint": "Qc7 would be stalemate. Give check instead.",
          "explain": "Qc8 checks along the eighth rank and is mate. Qc7 would leave Black with no move and no check: stalemate.",
          "text": "Before you move, ask: after my move, does the king still have a square?"
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/5K1k/4Q3/8/8/8 w - - 0 1",
          "line": [
            "e4h1"
          ],
          "hint": "The queen can check from the first rank or the h-file.",
          "explain": "Qh1 checks along the h-file and mates. Qf4 would be stalemate.",
          "text": "Another trap. Look at the king's squares."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "Q7/8/8/8/8/8/7k/5K2 w - - 0 1",
          "line": [
            "a8g2"
          ],
          "hint": "Use the long diagonal.",
          "explain": "Qg2 is guarded by your king on f1 and is checkmate. Qf3 would be stalemate.",
          "text": "The queen is far away. Find the mate in one."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/2Q5/8/3K4/8/3k4 w - - 0 1",
          "line": [
            "c5g1"
          ],
          "hint": "Check along the first rank.",
          "explain": "Qg1 checks along the first rank, and your king covers c2, d2 and e2: mate. Qe3 and Qc3 would be stalemate.",
          "text": "The black king is on the first rank. Take care with the queen's move."
        },
        {
          "type": "play",
          "prompt": "Mate with king and queen. Watch for stalemate.",
          "text": "Before every queen move, count the king's squares. Take the last one only with check.",
          "fen": "8/8/8/8/8/3k4/8/Q3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Give check or leave a square. Never take away the last square without check.",
          "explain": "Always count the king's squares before you move the queen."
        }
      ]
    },
    {
      "id": "c2s3l4",
      "title": "King and rook",
      "goal": "Checkmate with the rook and king",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "play",
          "prompt": "Checkmate with king and rook.",
          "text": "Use the rook to cut the king off, push it to the edge with your king, then give a rook check.",
          "fen": "7k/8/8/8/8/5K2/8/R7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Cut the king off along a rank, then walk your king up.",
          "explain": "The rook cuts off ranks, the king takes the opposition, and the rook gives the last check on the edge."
        },
        {
          "type": "play",
          "prompt": "Again, from another start.",
          "text": "Keep the rook away from the enemy king, cut it off along a rank, and walk your own king up to help.",
          "fen": "8/8/8/8/8/8/6k1/R3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Keep the rook safe from the king and cut it off.",
          "explain": "Never leave the rook next to the king where it can be taken."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k7/8/K7/8/8/8/8/2R5 w - - 0 1",
          "line": [
            "c1c8"
          ],
          "hint": "Check along the eighth rank.",
          "explain": "Rc8 checks and the king on a6 covers a7 and b7. Rb1 would be stalemate.",
          "text": "The kings face each other. Your king covers a7 and b7, the rook mates."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "7k/R7/6K1/8/8/8/8/8 w - - 0 1",
          "line": [
            "a7a8"
          ],
          "hint": "Which move checks the king along the eighth rank?",
          "explain": "Ra8 checks along the eighth rank and your king covers g7 and h7. Rg7 would be stalemate.",
          "text": "The rook already cuts the seventh rank."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "8/8/8/8/8/R7/8/5K1k w - - 0 1",
          "line": [
            "a3h3"
          ],
          "hint": "Check along the h-file.",
          "explain": "Rh3 checks along the h-file. Your king covers g1 and g2. Ra2 would be stalemate.",
          "text": "Mate in the corner."
        },
        {
          "type": "play",
          "prompt": "Mate as Black with king and rook.",
          "text": "As Black: cut the white king off with the rook, march your king over, and finish with a rook check on the edge.",
          "fen": "8/8/8/8/2k5/8/r7/4K3 b - - 0 1",
          "goal": "mate",
          "maxMoves": 20,
          "hint": "Cut the king off and bring your king closer.",
          "explain": "The method is the same for Black."
        },
        {
          "type": "play",
          "prompt": "The enemy king is already near the edge.",
          "text": "The king is already on the edge. Bring your own king in front of it, then check with the rook.",
          "fen": "6k1/8/8/8/8/8/8/R3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 20,
          "hint": "Walk your king up and mate on the back rank.",
          "explain": "With the king on the edge, bring your king in front of it and check."
        }
      ]
    },
    {
      "id": "c2s3l5",
      "title": "Endgame test",
      "goal": "Mate with queen, rook or two rooks",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "play",
          "prompt": "King and rook against king.",
          "text": "Use the rook to cut the king off and walk your own king over. Do not leave the rook next to the enemy king.",
          "fen": "3k4/8/8/8/8/8/3K4/R7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 20,
          "hint": "Cut off the king and walk your king over.",
          "explain": "Rook and king win in under twenty moves from any start."
        },
        {
          "type": "play",
          "prompt": "King and queen against king.",
          "text": "Queen method: box the king, bring your king, mate. Watch for stalemate.",
          "fen": "8/8/8/8/8/5k2/8/Q3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Shrink the box, bring the king, avoid stalemate.",
          "explain": "Queen: box, king, mate."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "k1K5/8/8/8/8/8/4R3/8 w - - 0 1",
          "line": [
            "e2a2"
          ],
          "hint": "Check along the a-file.",
          "explain": "Ra2 checks along the a-file and your king covers b7 and b8. Re7 would be stalemate.",
          "text": "Mate in one with the rook."
        },
        {
          "type": "move",
          "prompt": "White to play. Checkmate in one.",
          "fen": "5K1k/8/8/8/8/8/3R4/8 w - - 0 1",
          "line": [
            "d2h2"
          ],
          "hint": "Check along the h-file.",
          "explain": "Rh2 checks and your king covers g7 and g8. Rd7 would be stalemate.",
          "text": "Mate in one, in the corner."
        },
        {
          "type": "play",
          "prompt": "Two rooks against king.",
          "text": "Two rooks mate fastest with the ladder: one rook fences a rank, the other checks.",
          "fen": "8/8/8/3k4/8/8/R7/1R2K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Fence and check, rank by rank.",
          "explain": "The ladder mate works from the middle of the board."
        },
        {
          "type": "play",
          "prompt": "King and queen as Black.",
          "text": "As Black: shrink the box, bring your king, and look out for stalemate.",
          "fen": "8/8/8/8/8/1K6/7q/7k b - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Box and bring the king.",
          "explain": "Same method, other colour."
        }
      ]
    }
  ]
};
