// Chapter 6, section 4: King safety and attack.
export default {
  "id": "c6s4",
  "title": "King safety and attack",
  "blurb": "Protect your king, hunt theirs.",
  "lessons": [
    {
      "id": "c6s4l1",
      "title": "The castled king",
      "goal": "Keep the pawn shield and avoid back-rank traps",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "The pawns in front of the castled king are its shield. Tap them.",
          "text": "After castling, the pawns in front of the king are its **shield**. Every pawn move there leaves holes, so touch them only for a reason.",
          "prompt": "Tap the three pawns that shield the white king.",
          "fen": "r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1",
          "targets": [
            "f2",
            "g2",
            "h2"
          ],
          "explain": "f2, g2 and h2 are the shield. Together they cover the squares in front of the king and block checks.",
          "done": "Yes! f2, g2 and h2 are the shield. Touch them only for a reason."
        },
        {
          "type": "squares",
          "say": "White played g4. Tap the two squares that lost their pawn guard.",
          "text": "Push a shield pawn and the squares it used to protect become **weak squares**. White just played g4. Which squares lost their pawn guard?",
          "prompt": "Tap the two squares that no pawn guards after g4.",
          "fen": "5rk1/5ppp/8/8/6P1/8/5P1P/6K1 w - - 0 1",
          "targets": [
            "f3",
            "h3"
          ],
          "explain": "The g2 pawn used to guard f3 and h3. Now enemy pieces can land there, for example a bishop or a queen aiming at the king.",
          "done": "Exactly. g2 used to guard f3 and h3. Now enemy pieces can land there."
        },
        {
          "type": "move",
          "say": "Black threatens Re1 mate. Make luft: give the king air!",
          "text": "The king is boxed in by its own pawns. A **back-rank mate** is the danger. Give the king a flight square, called luft.",
          "prompt": "Black threatens Re1 mate. Fix the back rank.",
          "fen": "4r1k1/5ppp/8/8/R7/8/5PPP/6K1 w - - 0 1",
          "line": [
            "h2h3"
          ],
          "alt": [
            "g2g3"
          ],
          "hint": "Move one pawn so the king has a square.",
          "explain": "h3 gives the king the h2 square, so Re1+ is no longer mate. One small pawn move can save the game.",
          "done": "Yes! h3 gives the king h2, so Re1+ is no longer mate. One small pawn move saves the game."
        },
        {
          "type": "move",
          "say": "Castle. Tuck the king behind its pawns.",
          "text": "The safest place for most kings is castled, behind three pawns. Do it before the centre opens.",
          "prompt": "Castle to get your king safe.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "The king jumps two squares toward the rook.",
          "explain": "Castling puts the king behind its f, g and h pawns and the rook on f1 in one move.",
          "done": "Nice one. The king sits behind f, g and h, and the rook lands on f1 too."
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
          "say": "One shield pawn has wandered off. Tap it.",
          "prompt": "Tap the shield pawn that has left its post.",
          "fen": "5rk1/5ppp/8/8/6P1/8/PP3P1P/6K1 w - - 0 1",
          "targets": [
            "g4"
          ],
          "explain": "Each pawn move in front of the king leaves squares that no pawn can guard. Push the shield pawns only if you gain something concrete.",
          "done": "That's it. g4 leaves f3 and h3 unguarded. Push shield pawns only for a concrete reason."
        }
      ]
    },
    {
      "id": "c6s4l2",
      "title": "The king in the centre",
      "goal": "Punish a king that stays in the middle",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "A king in the middle is a target. Tap the one not castled.",
          "text": "A king that stays in the middle can be hit by open files and fast attacks. Find the one that is still on its start square.",
          "prompt": "Tap the king that has not castled.",
          "fen": "r1bq1rk1/ppp2ppp/2n2n2/3pp3/3P4/2N1PN2/PPP2PPP/R1BQKB1R w KQ - 0 6",
          "orientation": "b",
          "targets": [
            "e1"
          ],
          "explain": "Black has castled, White has not. Open the centre only when it favours you: here Black's pieces are ready while the white king is not.",
          "done": "Right. Black has castled, White has not. Be careful before opening the centre."
        },
        {
          "type": "move",
          "say": "Black's king never got safe. Find the finishing blow.",
          "text": "Scholar's-mate ideas work because the king never got safe. The queen and bishop hit the weakest pawn, f7.",
          "prompt": "Black's king is stuck in the middle. Finish it.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
          "line": [
            "h5f7"
          ],
          "hint": "Which pawn is defended only by the king?",
          "explain": "Qxf7 is checkmate: the bishop on c4 defends the queen and the king has no escape. Early castling would have prevented it.",
          "done": "Beautiful. Qxf7 is mate: the bishop guards the queen and the king has no escape."
        },
        {
          "type": "move",
          "say": "Black to play. Get your own king safe first: castle.",
          "text": "Before you start an attack, get your own king safe. Both kings are uncastled, so do it first.",
          "prompt": "Do not be that king. Castle now.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "e8g8"
          ],
          "check": "legal",
          "hint": "The king goes toward the corner and the rook jumps over.",
          "explain": "Castling tucks the king away and develops the rook. A safe king lets you attack without worry.",
          "done": "Yes! Castling tucks the king away and develops the rook. Then you can attack freely."
        },
        {
          "type": "move",
          "say": "Black to play. Castle queenside onto the open d-file.",
          "text": "The d-file is open. Castling queenside puts the rook straight on it.",
          "prompt": "Castle to the other side and use the open file.",
          "fen": "r3k2r/ppp1pppp/8/8/8/8/PPP2PPP/R3K2R b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e8c8"
          ],
          "check": "legal",
          "hint": "Black can castle long.",
          "explain": "O-O-O puts the king on c8 and the rook on d8, on the open file. Castling can be both safety and activity.",
          "done": "Nice one. The king goes to c8 and the rook lands on d8, both safe and active."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "squares",
          "say": "Their king is stuck in the middle. Tap the one in danger.",
          "prompt": "The centre is about to open. Tap the king in danger.",
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 w kq - 0 6",
          "targets": [
            "e8"
          ],
          "explain": "Open lines favour the side with the safer king and better development. White has castled, Black has not, so the centre opening is bad news for Black's king.",
          "done": "Exactly. Open lines favour the safer king. Never open the centre against your own."
        }
      ]
    },
    {
      "id": "c6s4l3",
      "title": "Attack: more attackers",
      "goal": "Win attacks by bringing more pieces",
      "themes": [
        "sacrifice"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Attackers beat defenders. Tap the white pieces aiming at h7.",
          "text": "An attack works when you have **more attackers than the defender has defenders**. Count the white pieces pointing at h7.",
          "prompt": "Tap the white pieces that aim at h7.",
          "fen": "r1bq1rk1/pppnnppp/4p3/3p3Q/3P4/2NB1N2/PPP2PPP/R4RK1 w - - 0 8",
          "targets": [
            "d3",
            "h5"
          ],
          "explain": "The bishop on d3 and the queen on h5 both attack h7. Two attackers against one defender is the key.",
          "marks": {
            "arrows": [
              {
                "from": "d3",
                "to": "h7",
                "color": "gold"
              },
              {
                "from": "h5",
                "to": "h7",
                "color": "gold"
              }
            ]
          },
          "done": "Yes! The bishop on d3 and the queen on h5 both attack h7."
        },
        {
          "type": "squares",
          "say": "Now count the defenders. Tap the black piece that guards h7.",
          "text": "Now count the defenders of h7.",
          "prompt": "Tap the black piece that defends h7.",
          "fen": "r1bq1rk1/pppnnppp/4p3/3p3Q/3P4/2NB1N2/PPP2PPP/R4RK1 w - - 0 8",
          "targets": [
            "g8"
          ],
          "explain": "Only the king defends h7. Two attackers against one defender means White wins the pawn, and more.",
          "done": "Right. Only the king defends h7. Two attackers against one defender wins."
        },
        {
          "type": "move",
          "say": "Two attackers, one defender. Cash in with the queen.",
          "text": "Two attackers, one defender. The queen is protected by the bishop, so the king cannot take.",
          "prompt": "Cash in: win with the queen.",
          "fen": "r1bq1rk1/pppnnppp/4p3/3p3Q/3P4/2NB1N2/PPP2PPP/R4RK1 w - - 0 8",
          "line": [
            "h5h7"
          ],
          "hint": "Capture the pawn; the bishop protects the queen.",
          "explain": "Qxh7 is checkmate. The bishop protects the queen, and the king has no flight square because the rook sits on f8.",
          "done": "Beautiful. Qxh7 is mate: the bishop guards the queen and the rook blocks f8."
        },
        {
          "type": "squares",
          "say": "Opposite wings: tap the pawns White pushes at Black's king.",
          "text": "With kings on opposite sides, each player can throw pawns forward at the enemy king without risking his own. This is the **pawn storm**.",
          "prompt": "White castled short, Black long. Tap the pawns White will push at Black's king.",
          "fen": "2kr3r/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1",
          "targets": [
            "a2",
            "b2"
          ],
          "explain": "White's a- and b-pawns head toward the black king on c8. Black will use the f-, g- and h-pawns against White.",
          "done": "Exactly. That is a pawn storm. Each side throws pawns at the enemy king."
        },
        {
          "type": "move",
          "say": "Start the pawn storm. Push a queenside pawn.",
          "text": "Open lines near the enemy king with pawns, then bring pieces. Start with the b-pawn.",
          "prompt": "Start the pawn storm.",
          "fen": "2kr3r/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1",
          "line": [
            "b2b4"
          ],
          "alt": [
            "a2a4"
          ],
          "check": "legal",
          "hint": "Push a pawn on the queenside.",
          "explain": "b4, then b5 and a4-a5 open the lines in front of Black's king. In a race of pawn storms, speed counts.",
          "done": "Nice one. b4, then b5 and a4-a5 open lines in front of Black's king."
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "squares",
          "say": "Count first: tap every white piece attacking f7.",
          "prompt": "Before you attack, count: tap every white piece attacking f7.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
          "targets": [
            "c4",
            "f3"
          ],
          "explain": "Count attackers and defenders near the king. White has two attackers on f7 and Black has only the king as a defender, so the attack works.",
          "done": "Spot on. Bishop and queen against a lone king. Count attackers before you attack."
        }
      ]
    },
    {
      "id": "c6s4l4",
      "title": "Defence: trade the attackers",
      "goal": "Defend by removing or blocking attackers",
      "steps": [
        {
          "type": "squares",
          "say": "The best defence removes attackers. Tap the white piece to trade.",
          "prompt": "Tap the white piece Black should trade off.",
          "text": "The best defence against an attack is to remove the attackers. White's bishop on d3 points at the black king. Which piece is it?",
          "fen": "r2q1rk1/ppp1bppp/2n1pn2/3p1b2/3P4/2NB1N2/PPP2PPP/R1BQ1RK1 b - - 0 8",
          "targets": [
            "d3"
          ],
          "explain": "The bishop on d3 is White's main attacker. If Black trades it, the attack loses its sharpest weapon.",
          "orientation": "b",
          "done": "Right. The d3 bishop is White's main attacker. Trade it and the attack loses its sting."
        },
        {
          "type": "move",
          "say": "Black to play. Trade the attacker.",
          "prompt": "Trade the attacker.",
          "text": "Capture the bishop with the bishop. The attack loses a piece.",
          "fen": "r2q1rk1/ppp1bppp/2n1pn2/3p1b2/3P4/2NB1N2/PPP2PPP/R1BQ1RK1 b - - 0 8",
          "line": [
            "f5d3"
          ],
          "hint": "Take the bishop that eyes your king's side.",
          "explain": "...Bxd3 trades off White's best attacking piece. With fewer attackers, the pressure fades.",
          "orientation": "b",
          "done": "Yes! ...Bxd3 removes White's best attacking piece. Fewer attackers, less pressure."
        },
        {
          "type": "move",
          "say": "Black to play. Defend h7 and hit the queen at once.",
          "prompt": "Defend h7 and hit the queen at the same time.",
          "text": "A defender that also attacks gains a tempo. Black's knight can go to a square that does both.",
          "fen": "r1bq1rk1/pppnnppp/4p3/3p3Q/3P4/2NB1N2/PPP2PPP/R4RK1 b - - 0 8",
          "line": [
            "d7f6"
          ],
          "hint": "Which knight move attacks the queen on h5?",
          "explain": "...Nf6 attacks the queen, defends h7 and removes the danger. Good defence often comes with a threat.",
          "orientation": "b",
          "done": "Nice one. ...Nf6 attacks the queen and defends h7. Good defence often comes with a threat."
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
          "theme": "attraction",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "move",
          "say": "White's bishop piles on from g5. Kick it away with a pawn.",
          "prompt": "Kick the attacker away with a pawn.",
          "fen": "r2q1rk1/ppp1bppp/2n1pn2/3p2B1/3P4/2NB1N2/PPP2PPP/R2Q1RK1 b - - 0 9",
          "line": [
            "h7h6"
          ],
          "hint": "A pawn move that attacks the bishop on g5.",
          "explain": "When you are under attack, remove or block the attackers. A pawn that attacks a piece forces it to move away.",
          "done": "Spot on. ...h6 asks the bishop to leave. If it goes, the pin and the pressure fade."
        }
      ]
    },
    {
      "id": "c6s4l5",
      "title": "Test: king safety",
      "goal": "Use king-safety ideas in real positions",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap the king that is still in the centre.",
          "text": "Look for the king that has not castled yet.",
          "prompt": "Tap the king that is still in the centre.",
          "fen": "rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b kq - 0 6",
          "orientation": "b",
          "targets": [
            "e8"
          ],
          "explain": "Black has not castled yet while White's king is safe on g1. Black should castle before the centre opens.",
          "done": "Right. Black has not castled while White's king is safe. Castle before the centre opens."
        },
        {
          "type": "squares",
          "say": "After ...g6, tap the two squares left without a pawn guard.",
          "text": "After a shield pawn moves, the squares it guarded are weak. Which two?",
          "prompt": "Tap the two squares that are weak after ...g6.",
          "fen": "6k1/5p1p/6p1/8/8/8/5PPP/6K1 w - - 0 1",
          "targets": [
            "f6",
            "h6"
          ],
          "explain": "With the g7 pawn gone, f6 and h6 have no pawn guard. A white bishop or queen can use them.",
          "done": "Exactly. With g7 gone, f6 and h6 are weak. A bishop or queen can use them."
        },
        {
          "type": "move",
          "say": "Black threatens a back-rank check. Make luft!",
          "text": "Black threatens a rook check on the back rank. Give the king a flight square.",
          "prompt": "Make luft before Rc1 is mate.",
          "fen": "2r3k1/5ppp/8/8/3R4/8/5PPP/6K1 w - - 0 1",
          "line": [
            "h2h3"
          ],
          "alt": [
            "g2g3"
          ],
          "hint": "Give the king a flight square.",
          "explain": "h3 gives the king h2, so back-rank checks are not mate.",
          "done": "Yes! h3 gives the king h2, so back-rank checks are no longer mate."
        },
        {
          "type": "move",
          "say": "Black to play. Get the king to safety.",
          "text": "The king is still in the centre. Make it safe.",
          "prompt": "Get the king to safety.",
          "fen": "rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 4 4",
          "orientation": "b",
          "line": [
            "e8g8"
          ],
          "check": "legal",
          "hint": "Castle short.",
          "explain": "Castling is the standard way to finish king safety. Do not forget it.",
          "done": "Nice one. Castling is the standard way to finish king safety."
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
          "theme": "discoveredCheck",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        }
      ]
    }
  ]
};
