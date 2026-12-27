// Chapter 7, section 2: Attacking the king.
export default {
  "id": "c7s2",
  "title": "Attacking the king",
  "blurb": "Spot when to go for the king, and how.",
  "lessons": [
    {
      "id": "c7s2l1",
      "title": "Count your attackers",
      "goal": "Attack only when you outnumber the defenders",
      "themes": [
        "kingsideAttack",
        "mateIn1"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "White aims at h7. Tap every white piece attacking that pawn.",
          "prompt": "Tap each white piece that attacks h7.",
          "fen": "r1bq1rk1/ppp2ppp/2n1pn2/7Q/3P4/2NB1N2/PPP2PPP/R1B2RK1 w - - 0 1",
          "targets": [
            "d3",
            "h5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "h7",
                "color": "red"
              }
            ]
          },
          "explain": "The bishop on d3 sees h7 along the diagonal, and the queen on h5 sees it up the file. That is two attackers.",
          "done": "Yes! The bishop and the queen both hit h7. Always count your attackers first."
        },
        {
          "type": "squares",
          "say": "Now count the defenders. Tap every black piece guarding h7.",
          "prompt": "Tap each black piece that guards h7.",
          "fen": "r1b1r1k1/pp1n1ppp/2p2n2/q2p4/3P4/2NB1N2/PPP1QPPP/R1B2RK1 w - - 0 1",
          "targets": [
            "f6",
            "g8"
          ],
          "marks": {
            "squares": [
              {
                "sq": "h7",
                "color": "red"
              }
            ]
          },
          "explain": "The king on g8 guards h7 and so does the knight on f6, which can jump to h7. That is two defenders.",
          "done": "Right. King and knight: two defenders. An attack needs more attackers than that."
        },
        {
          "type": "move",
          "say": "Two attackers, one defender. Take h7 with the queen.",
          "prompt": "Two attackers beat one defender on h7. Finish it.",
          "fen": "r1bq1rk1/pp3ppp/2n1p3/2bp3Q/3P4/2PB1N2/PP3PPP/R1B2RK1 w - - 0 1",
          "line": [
            "h5h7"
          ],
          "hint": "The queen takes, and the bishop guards her.",
          "explain": "Qxh7 is checkmate. The king cannot take the queen because the bishop guards h7, and the rook on f8 blocks the escape square.",
          "done": "Checkmate! Two attackers against one defender: the queen is safe and the king is stuck."
        },
        {
          "type": "move",
          "say": "Black's turn. Queen and bishop both hit h2. Take it.",
          "prompt": "Black has two attackers on h2 and no defender. Finish it.",
          "orientation": "b",
          "fen": "r1b2rk1/ppp2ppp/2nb1n2/8/3P3q/2N1P3/PPP1BPPP/R1BQ1RK1 b - - 0 1",
          "line": [
            "h4h2"
          ],
          "hint": "The queen takes on h2, backed by the bishop.",
          "explain": "Qxh2 is mate. The bishop on d6 guards the queen, and the rook on f1 and the pawns block every escape.",
          "done": "Spot on. The bishop backs the queen, so the king cannot recapture."
        },
        {
          "type": "move",
          "say": "The knight on f6 guards h7. Remove that defender.",
          "prompt": "Take the defender on f6, then break through on h7.",
          "fen": "r2q1rk1/pbp2ppp/2n2n2/6B1/3P4/2NB1N1Q/PPP2PPP/R4RK1 w - - 0 1",
          "line": [
            "g5f6",
            "d8f6",
            "h3h7"
          ],
          "hint": "Capture the knight that guards h7.",
          "explain": "Bxf6 removes the defender. Whichever way Black recaptures, Qxh7 is mate, because the bishop on d3 guards the queen.",
          "done": "Exactly. Take out the defender and h7 falls: you now have more attackers than defenders."
        },
        {
          "type": "squares",
          "say": "Black attacks next. Tap the two black pieces on the long diagonal to h2.",
          "prompt": "Tap the queen and the bishop aimed at h2.",
          "fen": "r1b2rk1/ppq2ppp/2nb1n2/8/3P4/2N1PN2/PPP1BPPP/R1BQ1RK1 b - - 0 1",
          "targets": [
            "c7",
            "d6"
          ],
          "orientation": "b",
          "marks": {
            "arrows": [
              {
                "from": "d6",
                "to": "h2",
                "color": "gold"
              }
            ]
          },
          "explain": "The bishop on d6 and the queen behind it form a battery aimed at h2. The knight on f3 is the only defender.",
          "done": "Nice one. A queen and bishop battery is two attackers on one square."
        }
      ]
    },
    {
      "id": "c7s2l2",
      "title": "Rook lift and knight jump",
      "goal": "Bring a rook and a knight into the kingside attack",
      "themes": [
        "kingsideAttack"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "A rook lift swings a rook up to the third rank. Tap where it can go on the kingside.",
          "prompt": "Tap the kingside squares the rook reaches on the third rank.",
          "fen": "6k1/5ppp/8/8/8/4R3/5PPP/6K1 w - - 0 1",
          "targets": [
            "f3",
            "g3",
            "h3"
          ],
          "explain": "From e3 the rook slides along the third rank to f3, g3 or h3. From there it can join an attack on the h-file.",
          "done": "Yes! The third rank is a road for the rook. That is called a rook lift."
        },
        {
          "type": "move",
          "say": "Lift the rook to h3. Then Qxh7 is mate.",
          "prompt": "Swing the rook to the h-file and threaten mate.",
          "fen": "r2q1rk1/pp3p1p/2p3pQ/8/8/4R3/PP3PPP/5RK1 w - - 0 1",
          "line": [
            "e3h3"
          ],
          "hint": "The rook goes across the third rank.",
          "explain": "Rh3 adds a second attacker on h7. Qxh7 would now be mate, and Black has no good way to stop it.",
          "done": "That's it. Rh3 brings a third piece into the attack and Black cannot hold."
        },
        {
          "type": "move",
          "say": "A knight can join too. Jump it to f5, next to the king.",
          "prompt": "Bring the knight to the kingside with a threat.",
          "fen": "rn3rk1/pp2bppp/2p5/q3p3/6Q1/2N1N3/PPP2PPP/R4RK1 w - - 0 1",
          "line": [
            "e3f5"
          ],
          "hint": "The knight eyes g7 from a square on the f-file.",
          "explain": "Nf5 attacks g7 and e7. With the queen on g4 aiming at g7 too, Black faces Qxg7 mate and loses material.",
          "done": "Nice one. The knight on f5 adds a second attacker to g7, and the queen lines up behind it."
        },
        {
          "type": "squares",
          "say": "Look at the knight on f5. Tap the black pawn it attacks.",
          "prompt": "Which black pawn does the knight attack?",
          "fen": "6k1/5pp1/8/5N2/8/8/8/6K1 w - - 0 1",
          "targets": [
            "g7"
          ],
          "explain": "A knight on f5 attacks g7, h6, e7, d6, d4, e3, g3 and h4. The only black pawn is on g7.",
          "done": "Right. Knights on f5 are strong because they hit g7 and h6 near the king."
        },
        {
          "type": "squares",
          "say": "Black can lift a rook too. Tap where the rook can go on the sixth rank.",
          "prompt": "Tap the kingside squares the black rook reaches on the sixth rank.",
          "orientation": "b",
          "fen": "5rk1/pp3ppp/4r3/8/8/8/PP3PPP/5RK1 b - - 0 1",
          "targets": [
            "f6",
            "g6",
            "h6"
          ],
          "explain": "For Black the sixth rank is the lifted rank. From e6 the rook reaches f6, g6 or h6.",
          "done": "Yes! Same idea with the colours reversed: lift the rook, then swing it over."
        },
        {
          "type": "move",
          "say": "Black's rook lift. Swing it to h6, next to the queen on h3.",
          "prompt": "Lift the rook to the h-file for mate on h2.",
          "orientation": "b",
          "fen": "5rk1/pp3ppp/4r3/8/8/2P3Pq/PP3P1P/R2Q1RK1 b - - 0 1",
          "line": [
            "e6h6"
          ],
          "hint": "The rook goes along the sixth rank to the h-file.",
          "explain": "Rh6 threatens Qxh2 mate, backed by the rook. White cannot cover h2 and the king is lost.",
          "done": "Spot on. Queen plus lifted rook on the h-file: nobody can stop Qxh2."
        },
        {
          "type": "move",
          "say": "Black to move. Jump the knight to f4, next to the white king.",
          "prompt": "Bring the knight to f4 with a threat on g2.",
          "orientation": "b",
          "fen": "r4rk1/ppp2ppp/2n1n3/6q1/Q3P3/2P5/PP2BPPP/1NR2RK1 b - - 0 1",
          "line": [
            "e6f4"
          ],
          "hint": "A knight move that adds an attacker on g2.",
          "explain": "Nf4 attacks g2 and h3. With the queen on g5 aiming at g2 as well, Qxg2 mate is coming.",
          "done": "Yes! The knight on f4 plus the queen on the g-file: that is a lot of pressure on g2."
        }
      ]
    },
    {
      "id": "c7s2l3",
      "title": "Open a file with a pawn lever",
      "goal": "Push a pawn to open the g-file or h-file",
      "themes": [
        "kingsideAttack"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "A lever is a pawn that attacks an enemy pawn. Tap the square this h-pawn attacks.",
          "prompt": "Tap the square the white h5 pawn attacks.",
          "fen": "6k1/5p1p/6p1/7P/8/8/8/6K1 w - - 0 1",
          "targets": [
            "g6"
          ],
          "rule": "attacks:h5",
          "explain": "The pawn on h5 attacks g6. If it captures there, the h-file opens for your rook.",
          "done": "Yes! The pawn hits g6. A lever is how you open lines against a king."
        },
        {
          "type": "move",
          "say": "White castled long, Black short. Start the pawn storm: push a pawn on the kingside.",
          "prompt": "Begin the pawn storm against the black king.",
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R w - - 0 1",
          "line": [
            "g2g4"
          ],
          "alt": [
            "h2h4"
          ],
          "hint": "Your own king is far away, so push the g or h pawn.",
          "explain": "With the kings on opposite wings, White can throw pawns at the black king without risking his own. g4 prepares h4 and h5.",
          "done": "Nice one. With kings on opposite sides, pawns march at the enemy king for free."
        },
        {
          "type": "move",
          "say": "The pawns are ready. Strike with the lever on h5.",
          "prompt": "Hit g6 with the h-pawn to open the h-file.",
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP1PP/2N1BP2/PPPQ4/2KR1B1R w - - 0 1",
          "line": [
            "h4h5"
          ],
          "hint": "The pawn on h4 steps forward to attack g6.",
          "explain": "h5 attacks the pawn on g6. After hxg6 the h-file opens and your rook on h1 stares at the black king.",
          "done": "Right. h5 forces open the h-file, and your rook on h1 is ready."
        },
        {
          "type": "move",
          "say": "Black castled long, White short. Push the g-pawn and open the g-file.",
          "prompt": "Start the pawn lever against the white king.",
          "orientation": "b",
          "fen": "2kr1b1r/pppq2p1/2n1bp2/3np2p/8/2NP1NP1/PP2PPBP/R1BQ1RK1 b - - 0 1",
          "line": [
            "g7g5"
          ],
          "hint": "A pawn on the g-file attacks the white pawn shield.",
          "explain": "g5 and then g4 will rip open the lines in front of the white king while Black's own king is safe on the other wing.",
          "done": "Exactly. The pawn storm starts, and Black's king is safe on the other side."
        },
        {
          "type": "move",
          "say": "Keep going. Hit the white g3 pawn with a lever.",
          "prompt": "Attack the pawn in front of the white king.",
          "orientation": "b",
          "fen": "2kr1b1r/pppq4/2n1bp2/3np1pp/8/2NP1NP1/PP2PPBP/R1BQ1RK1 b - - 0 1",
          "line": [
            "h5h4"
          ],
          "hint": "The pawn on h5 attacks g3 when it steps forward.",
          "explain": "h4 attacks g3. If White captures, Black recaptures and the h-file opens; if not, hxg3 wrecks the white pawns.",
          "done": "Spot on. Lever after lever, until the file in front of the king is open."
        },
        {
          "type": "squares",
          "say": "Here the h-file is open. Tap every square on it the rook can reach.",
          "prompt": "Tap each square on the open h-file the rook can reach.",
          "fen": "6k1/5pp1/8/8/8/8/PP4P1/1K5R w - - 0 1",
          "targets": [
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "h7",
            "h8"
          ],
          "explain": "With no pawns left on the h-file the rook runs up to h8. An open file is a highway to the enemy king.",
          "done": "Yes! An open file is what the lever was for. Now the rook can reach the king."
        }
      ]
    },
    {
      "id": "c7s2l4",
      "title": "Sacrifices that work",
      "goal": "Know the classic attacking sacrifices and when they succeed",
      "themes": [
        "sacrifice",
        "kingsideAttack"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "The Greek gift sacrifices a bishop on h7. Tap the bishop that does it.",
          "prompt": "Tap the white piece that gets sacrificed on h7.",
          "fen": "r4rk1/pbqn1ppp/1pn1p3/3pP3/3P4/2NB1N2/PP2QPPP/R4RK1 w - - 0 1",
          "targets": [
            "d3"
          ],
          "explain": "The bishop on d3 looks at h7 along the diagonal. Bxh7+ is the Greek gift: you give a bishop to drag the king out.",
          "done": "Yes! The bishop on d3 is the gift. It only works when the right conditions are in place."
        },
        {
          "type": "squares",
          "say": "It fails if a knight guards h7 from f6. Tap that black knight.",
          "prompt": "Tap the black knight that spoils the Greek gift.",
          "fen": "r1bq1rk1/pp3ppp/2n1pn2/3p4/3P4/2PB1N2/PP3PPP/R1BQ1RK1 w - - 0 1",
          "targets": [
            "f6"
          ],
          "explain": "With a knight on f6, Bxh7+ Nxh7 just loses a piece. The gift needs no knight on f6 and nothing guarding g5.",
          "done": "Right. Knight on f6 means no gift. Check that before you sacrifice."
        },
        {
          "type": "move",
          "say": "No knight on f6, nothing guards g5, and e5 stops ...Nf6. Play the gift.",
          "prompt": "Sacrifice the bishop on h7 and follow up.",
          "fen": "r4rk1/pbqn1ppp/1pn1p3/3pP3/3P4/2NB1N2/PP2QPPP/R4RK1 w - - 0 1",
          "line": [
            "d3h7",
            "g8h7",
            "f3g5",
            "h7g8",
            "e2h5"
          ],
          "hint": "Bishop takes on h7 with check.",
          "explain": "Bxh7+ Kxh7 Ng5+ Kg8 Qh5 threatens Qh7 mate, and the e5 pawn stops the knight from f6. Black cannot cover h7.",
          "done": "Brilliant. The e5 pawn stops ...Nf6, so Qh7 mate cannot be met."
        },
        {
          "type": "move",
          "say": "Knight on g5 backs the queen. Take h7.",
          "prompt": "Mate on h7 with the queen.",
          "fen": "r1b2rk1/pp3ppp/1qn1p3/6NQ/3P4/2P5/PP3PPP/R1B2RK1 w - - 0 1",
          "line": [
            "h5h7"
          ],
          "hint": "The queen takes h7, backed by the knight.",
          "explain": "Qxh7 is mate: the knight on g5 guards the queen and the rook on f8 blocks the king's only flight square.",
          "done": "Mate! The Qxh7 pattern: queen on h5, knight on g5, nothing to cover h7."
        },
        {
          "type": "move",
          "say": "Rook on g3 backs the queen. Sacrifice her on h6!",
          "prompt": "Hit g7 with the queen, supported down the g-file.",
          "fen": "q1r1r1k1/p4ppp/8/8/7Q/6R1/PP3PPP/5R1K w - - 0 1",
          "line": [
            "h4h6"
          ],
          "hint": "The queen jumps next to the g7 pawn.",
          "explain": "Qh6 threatens Qxg7 mate, helped by the rook on g3. If gxh6 the g-file opens for the rook, and otherwise Black falls apart.",
          "done": "Nice one. The g-file rook turns a bold queen move into a winning attack."
        },
        {
          "type": "move",
          "say": "Black's turn. Same trick: queen to h3, backed by the g6 rook.",
          "prompt": "Strike at the white king, supported along the g-file.",
          "orientation": "b",
          "fen": "5r1k/pp3ppp/6r1/7q/8/8/P4PPP/Q1R1R1K1 b - - 0 1",
          "line": [
            "h5h3"
          ],
          "hint": "The queen drops down next to the pawn on g2.",
          "explain": "Qh3 threatens Qxg2 mate, with the rook on g6 behind it. White has no good defence.",
          "done": "That's it. Queen up front, rook behind on the g-file: nothing can stand."
        }
      ]
    },
    {
      "id": "c7s2l5",
      "title": "Attack test",
      "goal": "Pick the right attacking idea in mixed positions",
      "themes": [
        "kingsideAttack",
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to move. Remove the defender on f3.",
          "prompt": "Take the knight that guards h2.",
          "orientation": "b",
          "fen": "r4rk1/ppp2ppp/2nb1n1q/3p4/6b1/2N2N2/PBP2PPP/R2Q1RK1 b - - 0 1",
          "line": [
            "g4f3",
            "d1f3",
            "h6h2"
          ],
          "hint": "Which white piece guards h2?",
          "explain": "Bxf3 removes the only defender of h2. Whichever way White recaptures, Qxh2 is mate, backed by the bishop on d6.",
          "done": "Exactly. Remove the defender, then the king falls."
        },
        {
          "type": "move",
          "say": "Check the conditions, then play the Greek gift.",
          "prompt": "Black's bishop goes to h2 with check.",
          "orientation": "b",
          "fen": "r4rk1/pp2qppp/2nb1n2/3p4/3Pp3/1PN1P3/PBQN1PPP/R4RK1 b - - 0 1",
          "line": [
            "d6h2",
            "g1h2",
            "f6g4",
            "h2g1",
            "e7h4"
          ],
          "hint": "Bishop takes h2 with check.",
          "explain": "Bxh2+ Kxh2 Ng4+ Kg1 Qh4 threatens Qh2 mate. White's pawn on e3 and the missing knight on f3 mean nothing stops it.",
          "done": "Brilliant. Bishop, knight and queen: Black wins by force."
        },
        {
          "type": "move",
          "say": "Knight to the kingside, with the queen backing it up.",
          "prompt": "Jump the knight to f5.",
          "fen": "2r2rk1/pp2bppp/2p5/q3p3/6Q1/2N1N3/PPP2PPP/R4RK1 w - - 0 1",
          "line": [
            "e3f5"
          ],
          "hint": "The knight lands on the f-file, next to g7.",
          "explain": "Nf5 attacks g7 and e7 while the queen on g4 aims at g7. Black loses material or gets mated.",
          "done": "Nice one. A knight on f5 next to the king is a monster."
        },
        {
          "type": "move",
          "say": "Black to move. Hop the knight to f4 and hit g2.",
          "prompt": "Bring the knight to the kingside.",
          "orientation": "b",
          "fen": "r4rk1/ppp2ppp/2n1n3/6q1/Q3P3/2P5/PP2BPPP/1NR2RK1 b - - 0 1",
          "line": [
            "e6f4"
          ],
          "hint": "A knight move that adds an attacker on g2.",
          "explain": "Nf4 attacks g2 and h3, adding to the queen on g5. White must find a defence and cannot.",
          "done": "Yes! Another attacker on g2 tips the count in Black's favour."
        },
        {
          "type": "move",
          "say": "Rook lift! Swing the rook up and across.",
          "prompt": "Bring the rook to the h-file.",
          "fen": "r3r1k1/pp3p1p/2p3pQ/8/8/4R3/PP3PPP/5RK1 w - - 0 1",
          "line": [
            "e3h3"
          ],
          "hint": "The rook goes along the third rank.",
          "explain": "Rh3 adds a second attacker to the h-file and threatens Qxh7 mate. Black has nothing to cover it.",
          "done": "Spot on. The rook lift wins the race to the king."
        },
        {
          "type": "move",
          "say": "Black to move. Queen to h3, rook backing her on g6.",
          "prompt": "Black attacks down the g-file.",
          "orientation": "b",
          "fen": "5r1k/pp3ppp/6r1/7q/8/8/P4PPP/Q1R1R1K1 b - - 0 1",
          "line": [
            "h5h3"
          ],
          "hint": "The queen lands next to the g2 pawn.",
          "explain": "Qh3 threatens Qxg2 mate, supported by the rook on g6. White has no good defence.",
          "done": "Right. Queen plus rook on the g-file is too much for the white king."
        }
      ]
    }
  ]
};
