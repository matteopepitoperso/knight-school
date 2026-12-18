// Chapter 6, section 6: Playing to win.
export default {
  "id": "c6s6",
  "title": "Playing to win",
  "blurb": "Finish games, and survive them.",
  "lessons": [
    {
      "id": "c6s6l1",
      "title": "Converting an advantage",
      "goal": "Trade down and finish what you started",
      "steps": [
        {
          "type": "move",
          "text": "When you are ahead, trade pieces, not pawns. Fewer pieces means less counterplay. Offer the trade of queens.",
          "prompt": "You are a rook up. Trade queens.",
          "fen": "3qk3/pp3ppp/8/8/8/8/PP3PPP/3QK2R w K - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Capture the queen on the open d-file.",
          "explain": "Qxd8+ Kxd8 leaves White a full rook ahead with no black queen to make threats. Simplify and win."
        },
        {
          "type": "squares",
          "text": "In a won ending, your trump is a **passed pawn**. It ties down the enemy king and forces the issue.",
          "prompt": "Tap White's passed pawn.",
          "fen": "6k1/5ppp/8/3P4/8/8/5PPP/6K1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "No black pawn on the c, d or e files can stop it. This pawn will decide the game."
        },
        {
          "type": "move",
          "text": "A lone passed pawn needs help. Do not rush it forward: bring the king first, and the pawn will walk.",
          "prompt": "Support the passed pawn with the king.",
          "fen": "6k1/5ppp/8/3P4/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "g1f1"
          ],
          "hint": "The king is a fighting piece in a won ending.",
          "explain": "Kf1 starts the walk toward the centre. A pawn pushed alone can be stopped by the enemy king, but with its own king nearby it cannot."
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
          "theme": "skewer",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "text": "Think about how to keep the advantage safe.",
          "prompt": "You are a piece up. What is the best plan?",
          "fen": "3qk3/pp3ppp/8/8/8/8/PP3PPP/3QK2R w K - 0 1",
          "options": [
            "Look for a flashy sacrifice",
            "Push every pawn at once",
            "Trade pieces and keep control"
          ],
          "answer": 2,
          "explain": "When you are ahead, simplify and keep control. Flashy ideas give your opponent counterplay."
        }
      ],
      "themes": [
        "endgame"
      ]
    },
    {
      "id": "c6s6l2",
      "title": "Prophylaxis",
      "goal": "Stop your opponent's plan before it starts",
      "steps": [
        {
          "type": "squares",
          "text": "**Prophylaxis** means preventing the opponent's idea before it happens. First ask: what does Black want? A pin on the knight is a classic.",
          "prompt": "Tap the square where Black wants to play his bishop.",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
          "targets": [
            "g4"
          ],
          "explain": "...Bg4 would pin the f3 knight to the queen and build pressure on the centre. White does not have to allow it."
        },
        {
          "type": "move",
          "text": "A quiet pawn move can take a square away from the enemy. Black's bishop wants g4.",
          "prompt": "Stop ...Bg4 with a small pawn move.",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
          "line": [
            "h2h3"
          ],
          "hint": "A pawn move that attacks the g4 square.",
          "explain": "h3 takes g4 away from the bishop for good. Prophylaxis is not passive: it removes the opponent's best plan."
        },
        {
          "type": "squares",
          "text": "Another idea to prevent: Black's bishop can come to b4 and trade itself for the knight on c3. Which square does it want?",
          "prompt": "Tap the square where Black wants to pin the knight.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 5",
          "targets": [
            "b4"
          ],
          "explain": "...Bb4 followed by ...Bxc3 would give White doubled pawns. A move like a3 takes the square away."
        },
        {
          "type": "move",
          "text": "The a-pawn can control b4. That stops the trade and keeps your pieces flexible.",
          "prompt": "Prevent ...Bb4 with a pawn.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2NP1N2/PPP2PPP/R1BQKB1R w KQkq - 0 5",
          "line": [
            "a2a3"
          ],
          "hint": "The a-pawn can attack b4.",
          "explain": "a3 prevents ...Bb4+ and takes b4 away from the bishop. Ask what your opponent wants, then spend a move stopping it.",
          "alt": []
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "text": "Prophylaxis costs a move, so it has to earn its place.",
          "prompt": "What is the best sign that a prophylactic move is worth it?",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
          "options": [
            "It stops the opponent's best plan at a small cost",
            "It looks clever",
            "It uses the h-pawn"
          ],
          "answer": 0,
          "explain": "Judge it by what it prevents. If the idea you stop was the opponent's best plan, the move is excellent."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s6l3",
      "title": "Defending a worse position",
      "goal": "Make it hard for the stronger side",
      "steps": [
        {
          "type": "squares",
          "prompt": "Tap the pawn that shelters the king most.",
          "text": "When you are worse, the king's cover matters most. Do not push the pawns in front of it. The bishop on d4 aims at one of them.",
          "fen": "5rk1/5ppp/8/8/3B4/8/5PPP/3R2K1 b - - 0 1",
          "targets": [
            "g7"
          ],
          "explain": "g7 is the pawn the bishop hits. If it falls or moves, the king loses its cover. Keep it defended and do not weaken it.",
          "orientation": "b"
        },
        {
          "type": "move",
          "prompt": "Trade the attacker.",
          "text": "When defending, trade the opponent's most dangerous piece. Fewer attackers means less danger.",
          "fen": "r2q1rk1/ppp1bppp/2n2n2/3p1b2/3P4/2NB1N2/PPP2PPP/R1BQ1RK1 b - - 0 8",
          "line": [
            "f5d3"
          ],
          "hint": "Capture the bishop that eyes your king's side.",
          "explain": "...Bxd3 removes White's best attacker. Even if you are slightly worse, fewer attackers makes the defence much easier.",
          "orientation": "b"
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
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
          "theme": "discoveredCheck",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "prompt": "You are worse. Which habit makes you hardest to beat?",
          "text": "Think like a goalkeeper: the best defenders make every move difficult.",
          "fen": "5rk1/5ppp/8/8/3B4/8/5PPP/3R2K1 b - - 0 1",
          "options": [
            "Pass and hope",
            "Keep pieces active and look for counterplay",
            "Push pawns near the king"
          ],
          "answer": 1,
          "explain": "Passive defence usually loses slowly. Active pieces, trades of attackers and a sound king cover give your opponent the most problems."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s6l4",
      "title": "Slow down: draws, time, tilt",
      "goal": "Do not throw away a win or lose your head",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "text": "When you are winning, slow down. Qf7 here would be stalemate, a draw. Check that your opponent has a legal move before you play.",
          "prompt": "Mate in one. Avoid the stalemate trap.",
          "fen": "7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",
          "line": [
            "f1f8"
          ],
          "hint": "Give check on the eighth rank.",
          "explain": "Qf8 is mate: the king has no square. Qf7 would stalemate the king, so always ask whether your opponent can still move."
        },
        {
          "type": "squares",
          "text": "On the clock, use your first seconds for the blunder check. Hanging pieces cost more games than any opening.",
          "prompt": "Tap the piece that is attacked and undefended.",
          "fen": "4k3/8/3b4/8/8/8/3R4/4K3 w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "The rook on d2 attacks the bishop and nothing protects it. Under time pressure, look for free material first."
        },
        {
          "type": "squares",
          "text": "After a mistake, take a breath. Tilt makes the next move worse than the last. Play the board, not your feelings. Here Black must find the danger first.",
          "prompt": "Tap the black piece that is in danger.",
          "fen": "4k3/8/8/8/3q4/8/8/3RK3 b - - 0 1",
          "orientation": "b",
          "targets": [
            "d4"
          ],
          "explain": "The rook on d1 attacks the queen, and nothing defends the queen. Black must move it now, calmly, to a safe square."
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
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "choose",
          "text": "A draw is a result, not a failure.",
          "prompt": "You have a bad position and your opponent offers a draw. What do you consider?",
          "fen": "4k3/8/3b4/8/8/8/3R4/4K3 w - - 0 1",
          "options": [
            "Always refuse",
            "Resign instead",
            "Accept if the position is clearly worse for you"
          ],
          "answer": 2,
          "explain": "If you are worse, a draw is a good result. If you are better, play on. Judge the position, not your pride."
        }
      ]
    },
    {
      "id": "c6s6l5",
      "title": "Chapter 6 test",
      "goal": "Plans, structure and process in one test",
      "steps": [
        {
          "type": "squares",
          "text": "A bishop is bad when its own pawns stand on its colour. Which white bishop is hemmed in?",
          "prompt": "Tap White's bad bishop.",
          "fen": "4k3/pp3ppp/2p1p3/3p4/3P4/2P1P3/PP3PPP/2B1K3 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "White's pawns on c3, d4 and e3 stand on dark squares and block the dark-squared bishop. It is the bad bishop."
        },
        {
          "type": "squares",
          "text": "An outpost is protected by your pawn and cannot be attacked by an enemy pawn. Where is it?",
          "prompt": "Tap the outpost for the white knight.",
          "fen": "r4rk1/pp3ppp/2n5/8/2P1P3/2N5/PP3PPP/R4RK1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "d5 is protected by c4 and e4, and Black has no c or e pawn to attack it."
        },
        {
          "type": "squares",
          "text": "Look for the king that has not castled yet.",
          "prompt": "Tap the king that is still in the centre.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
          "orientation": "b",
          "targets": [
            "e8"
          ],
          "explain": "White has castled; the black king is still on e8. Black should castle soon, before the centre opens."
        },
        {
          "type": "move",
          "text": "Put the knight on the outpost you just found.",
          "prompt": "Occupy the outpost.",
          "fen": "r4rk1/pp3ppp/2n5/8/2P1P3/2N5/PP3PPP/R4RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "The square supported by two pawns.",
          "explain": "Nd5 sits on an outpost where no pawn can chase it away. That is a plan move."
        },
        {
          "type": "move",
          "text": "Run the blunder check: what does Black threaten on the back rank?",
          "prompt": "Black threatens Re1 mate. Fix the back rank.",
          "fen": "4r1k1/5ppp/8/8/3B4/8/5PPP/6K1 w - - 0 1",
          "line": [
            "h2h3"
          ],
          "alt": [
            "g2g3"
          ],
          "hint": "Give the king a flight square.",
          "explain": "h3 makes room for the king. The blunder check found the threat before it happened."
        },
        {
          "type": "move",
          "text": "Develop a piece and prepare to castle.",
          "prompt": "Develop the bishop and make the king ready to castle.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
          "orientation": "b",
          "line": [
            "f8e7"
          ],
          "hint": "A bishop move that clears the back rank.",
          "explain": "Be7 develops the bishop and clears f8 for the rook after you castle. Develop first, then think about the rest.",
          "alt": []
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 3,
          "minRating": 900,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 3,
          "minRating": 900,
          "maxRating": 1500
        }
      ],
      "themes": [
        "middlegame",
        "endgame"
      ]
    }
  ]
};
