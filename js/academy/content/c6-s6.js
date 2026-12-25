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
          "say": "A rook up! When ahead, trade pieces. Offer the queen trade.",
          "text": "When you are ahead, trade pieces, not pawns. Fewer pieces means less counterplay. Offer the trade of queens.",
          "prompt": "You are a rook up. Trade queens.",
          "fen": "3qk3/pp3ppp/8/8/8/8/PP3PPP/3QK2R w K - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Capture the queen on the open d-file.",
          "explain": "Qxd8+ Kxd8 leaves White a full rook ahead with no black queen to make threats. Simplify and win.",
          "done": "Yes! Qxd8+ Kxd8 and White is a full rook up with no black queen to make threats."
        },
        {
          "type": "squares",
          "say": "In a won ending, a passed pawn is your trump. Tap it.",
          "text": "In a won ending, your trump is a **passed pawn**. It ties down the enemy king and forces the issue.",
          "prompt": "Tap White's passed pawn.",
          "fen": "6k1/5ppp/8/3P4/8/8/5PPP/6K1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "No black pawn on the c, d or e files can stop it. This pawn will decide the game.",
          "done": "Right. No black pawn on the c, d or e files can stop it. It will decide the game."
        },
        {
          "type": "move",
          "say": "A lone passed pawn needs help. Bring the king first.",
          "text": "A lone passed pawn needs help. Do not rush it forward: bring the king first, and the pawn will walk.",
          "prompt": "Support the passed pawn with the king.",
          "fen": "6k1/5ppp/8/3P4/8/8/5PPP/6K1 w - - 0 1",
          "line": [
            "g1f1"
          ],
          "hint": "The king is a fighting piece in a won ending.",
          "explain": "Kf1 starts the walk toward the centre. A pawn pushed alone can be stopped by the enemy king, but with its own king nearby it cannot.",
          "done": "Nice one. Kf1 starts the walk to the centre. The pawn walks with its king close."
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
          "type": "move",
          "say": "A piece up! Simplify: trade queens and keep control.",
          "prompt": "You are a piece up. Trade queens and keep control.",
          "fen": "3qr1k1/5pp1/7p/8/8/2N5/5PPP/3Q1RK1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Capture the queen on the open d-file.",
          "explain": "When you are ahead, simplify and keep control. Trading queens takes away your opponent's counterplay.",
          "done": "Spot on. When you are ahead, trade pieces. Fewer pieces means less counterplay."
        }
      ]
    },
    {
      "id": "c6s6l2",
      "title": "Prophylaxis",
      "goal": "Stop your opponent's plan before it starts",
      "steps": [
        {
          "type": "squares",
          "say": "Prophylaxis: stop their plan early. Where does Black's bishop want to go?",
          "text": "**Prophylaxis** means preventing the opponent's idea before it happens. First ask: what does Black want? A pin on the knight is a classic.",
          "prompt": "Tap the square where Black wants to play his bishop.",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
          "targets": [
            "g4"
          ],
          "explain": "...Bg4 would pin the f3 knight to the queen and build pressure on the centre. White does not have to allow it.",
          "done": "Right. ...Bg4 would pin the f3 knight to the queen. White need not allow it."
        },
        {
          "type": "move",
          "say": "Stop ...Bg4 with a small pawn move.",
          "text": "A quiet pawn move can take a square away from the enemy. Black's bishop wants g4.",
          "prompt": "Stop ...Bg4 with a small pawn move.",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
          "line": [
            "h2h3"
          ],
          "check": "legal",
          "hint": "A pawn move that attacks the g4 square.",
          "explain": "h3 takes g4 away from the bishop for good. Prophylaxis is not passive: it removes the opponent's best plan.",
          "done": "Yes! h3 takes g4 away for good. Prophylaxis is not passive, it removes their best plan."
        },
        {
          "type": "squares",
          "say": "What does Black want here? Tap the square for the bishop.",
          "text": "Another idea to prevent: Black's bishop can come to b4 and trade itself for the knight on c3. Which square does it want?",
          "prompt": "Tap the square where Black wants to pin the knight.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5",
          "targets": [
            "b4"
          ],
          "explain": "...Bb4 followed by ...Bxc3 would give White doubled pawns. A move like a3 takes the square away.",
          "done": "Exactly. ...Bb4 and ...Bxc3 would double White's pawns. A move like a3 stops it."
        },
        {
          "type": "move",
          "say": "Prevent ...Bb4 with a pawn move.",
          "text": "The a-pawn can control b4. That stops the trade and keeps your pieces flexible.",
          "prompt": "Prevent ...Bb4 with a pawn.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5",
          "line": [
            "a2a3"
          ],
          "check": "legal",
          "hint": "The a-pawn can attack b4.",
          "explain": "a3 prevents ...Bb4 and gives the bishop on c4 a retreat square on a2. Ask what your opponent wants, then spend a move stopping it.",
          "done": "Nice one. a3 takes b4 away and gives the c4 bishop the a2 retreat."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "move",
          "say": "Black's knight wants g4 to hit f2. Stop it with a pawn.",
          "prompt": "Black wants ...Ng4. Stop it with a small pawn move.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "h2h3"
          ],
          "alt": [
            "c2c3",
            "e1g1"
          ],
          "hint": "A pawn move that attacks the g4 square.",
          "explain": "Prophylaxis costs a move, so it has to earn its place. If the idea you stop was the opponent's best plan, the move is excellent.",
          "done": "Spot on. h3 stops ...Ng4 for a small cost. Judge a quiet move by what it prevents."
        }
      ]
    },
    {
      "id": "c6s6l3",
      "title": "Defending a worse position",
      "goal": "Make it hard for the stronger side",
      "steps": [
        {
          "type": "squares",
          "say": "Worse? Guard the king's cover. Tap the pawn the bishop hits.",
          "prompt": "Tap the pawn that shelters the king most.",
          "text": "When you are worse, the king's cover matters most. Do not push the pawns in front of it. The bishop on d4 aims at one of them.",
          "fen": "5rk1/5ppp/8/8/3B4/8/5PPP/3R2K1 b - - 0 1",
          "targets": [
            "g7"
          ],
          "explain": "g7 is the pawn the bishop hits. If it falls or moves, the king loses its cover. Keep it defended and do not weaken it.",
          "orientation": "b",
          "done": "Right. g7 is the pawn under fire. Keep it defended and do not weaken it."
        },
        {
          "type": "move",
          "say": "Black to play. Trade the attacker.",
          "prompt": "Trade the attacker.",
          "text": "When defending, trade the opponent's most dangerous piece. Fewer attackers means less danger.",
          "fen": "r2q1rk1/ppp1bppp/2n2n2/3p1b2/3P4/2NB1N2/PPP2PPP/R1BQ1RK1 b - - 0 8",
          "line": [
            "f5d3"
          ],
          "check": "legal",
          "hint": "Capture the bishop that eyes your king's side.",
          "explain": "...Bxd3 removes White's best attacker. Even if you are slightly worse, fewer attackers makes the defence much easier.",
          "orientation": "b",
          "done": "Yes! ...Bxd3 removes White's best attacker. Fewer attackers make the defence easier."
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
          "type": "move",
          "say": "Worse? Stay active. Challenge the open file with the rook.",
          "prompt": "You are worse. Stay active: challenge the open file.",
          "fen": "5rk1/5ppp/8/8/3B4/8/5PPP/3R1K2 b - - 0 1",
          "line": [
            "f8d8"
          ],
          "hint": "A rook move that hits the bishop on d4.",
          "explain": "Passive defence usually loses slowly. Active pieces, trades of attackers and a sound king cover give your opponent the most problems.",
          "done": "Exactly. Active pieces and trades give your opponent the most problems."
        }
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
          "say": "Mate in one. But careful: do not stalemate!",
          "text": "When you are winning, slow down. Qf7 here would be stalemate, a draw. Check that your opponent has a legal move before you play.",
          "prompt": "Mate in one. Avoid the stalemate trap.",
          "fen": "7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",
          "line": [
            "f1f8"
          ],
          "hint": "Give check on the eighth rank.",
          "explain": "Qf8 is mate: the king has no square. Qf7 would stalemate the king, so always ask whether your opponent can still move.",
          "done": "Beautiful. Qf8 is mate. Qf7 would be stalemate, so check the king can still move."
        },
        {
          "type": "squares",
          "say": "Blunder check: tap the piece that is attacked and loose.",
          "text": "On the clock, use your first seconds for the blunder check. Hanging pieces cost more games than any opening.",
          "prompt": "Tap the piece that is attacked and undefended.",
          "fen": "4k3/8/3b4/8/8/8/3R4/4K3 w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "The rook on d2 attacks the bishop and nothing protects it. Under time pressure, look for free material first.",
          "done": "Right. The rook hits the bishop and nothing protects it. Look for free material."
        },
        {
          "type": "squares",
          "say": "Stay calm after a mistake. Tap the black piece in danger.",
          "text": "After a mistake, take a breath. Tilt makes the next move worse than the last. Play the board, not your feelings. Here Black must find the danger first.",
          "prompt": "Tap the black piece that is in danger.",
          "fen": "4k3/8/8/8/3q4/8/8/3RK3 b - - 0 1",
          "orientation": "b",
          "targets": [
            "d4"
          ],
          "explain": "The rook on d1 attacks the queen, and nothing defends the queen. Black must move it now, calmly, to a safe square.",
          "done": "Yes! The rook attacks the queen and nothing defends her. Move her calmly to safety."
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
          "type": "squares",
          "say": "Stalemate saves a lost game. Tap the king that cannot move.",
          "prompt": "Black has no legal move and is not in check. Tap that king.",
          "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
          "targets": [
            "h8"
          ],
          "explain": "Stalemate means the side to move has no legal move and is not in check. It is a draw. If you are clearly worse, a draw is a good result. Judge the position, not your pride.",
          "done": "That's it. No legal move and no check: a draw. If you are worse, a draw is a good result."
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
          "say": "Tap White's bad bishop.",
          "text": "A bishop is bad when its own pawns stand on its colour. Which white bishop is hemmed in?",
          "prompt": "Tap White's bad bishop.",
          "fen": "4k3/pp3ppp/2p1p3/3p4/3P4/2P1P3/PP3PPP/2B1K3 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "White's pawns on c3, d4 and e3 stand on dark squares and block the dark-squared bishop. It is the bad bishop.",
          "done": "Right. White's pawns on dark squares block the c1 bishop."
        },
        {
          "type": "squares",
          "say": "Tap the outpost for the white knight.",
          "text": "An outpost is protected by your pawn and cannot be attacked by an enemy pawn. Where is it?",
          "prompt": "Tap the outpost for the white knight.",
          "fen": "r4rk1/pp3ppp/2n5/8/2P1P3/2N5/PP3PPP/R4RK1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "d5 is protected by c4 and e4, and Black has no c or e pawn to attack it.",
          "done": "Yes! c4 and e4 guard d5, and Black has no c or e pawn to attack it."
        },
        {
          "type": "squares",
          "say": "Tap the king still in the centre.",
          "text": "Look for the king that has not castled yet.",
          "prompt": "Tap the king that is still in the centre.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
          "orientation": "b",
          "targets": [
            "e8"
          ],
          "explain": "White has castled; the black king is still on e8. Black should castle soon, before the centre opens.",
          "done": "Exactly. White has castled, the black king is still on e8."
        },
        {
          "type": "move",
          "say": "Occupy the outpost with the knight.",
          "text": "Put the knight on the outpost you just found.",
          "prompt": "Occupy the outpost.",
          "fen": "r4rk1/pp3ppp/2n5/8/2P1P3/2N5/PP3PPP/R4RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "The square supported by two pawns.",
          "explain": "Nd5 sits on an outpost where no pawn can chase it away. That is a plan move.",
          "done": "Nice one. Nd5 sits where no pawn can chase it. That is a plan move."
        },
        {
          "type": "move",
          "say": "Black threatens Re1 mate. Make luft!",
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
          "explain": "h3 makes room for the king. The blunder check found the threat before it happened.",
          "done": "Spot on. h3 gives the king room. The blunder check found it early."
        },
        {
          "type": "move",
          "say": "Black to play. Develop a knight and hit e4.",
          "text": "Develop a knight toward the centre, and hit e4 at the same time.",
          "prompt": "Develop a knight toward the centre.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 5 4",
          "orientation": "b",
          "line": [
            "g8f6"
          ],
          "check": "legal",
          "hint": "A knight move that attacks e4.",
          "explain": "Nf6 develops and hits e4, preparing to castle. Develop first, then think about the rest.",
          "done": "Right. Nf6 develops and hits e4, preparing to castle."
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
      ]
    }
  ]
};
