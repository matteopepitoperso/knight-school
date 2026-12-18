// Chapter 6, section 2: Pawn structure.
export default {
  "id": "c6s2",
  "title": "Pawn structure",
  "blurb": "Pawns decide where the pieces go.",
  "lessons": [
    {
      "id": "c6s2l1",
      "title": "Pawn chains",
      "goal": "Find and attack the base of a chain",
      "steps": [
        {
          "type": "squares",
          "prompt": "Tap the pawn that holds up White's chain.",
          "text": "Pawns linked diagonally form a **pawn chain**. The pawn at the back is the **base**: if it falls, the rest of the chain falls too.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
          "targets": [
            "d4"
          ],
          "explain": "The e5 pawn is defended by d4, and nothing defends d4 from behind. So d4 is the base, and Black's c5 is already pointing at it."
        },
        {
          "type": "squares",
          "prompt": "Now tap the base of Black's chain (d5 and e6).",
          "text": "Black's d5 pawn is defended by e6. Which pawn holds the chain up?",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
          "targets": [
            "e6"
          ],
          "explain": "The e6 pawn defends d5 and nothing defends e6 from behind. White would aim at it with f4 and f5.",
          "marks": {
            "arrows": [
              {
                "from": "e6",
                "to": "d5",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "move",
          "prompt": "Attack the base of White's chain with a pawn.",
          "text": "Rule of thumb: attack a chain at its base. Black has a pawn move that hits d4.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
          "line": [
            "c7c5"
          ],
          "hint": "Which pawn can attack d4?",
          "explain": "...c5 attacks d4, the base. If it falls, the e5 pawn loses its support and Black's pieces get the central squares."
        },
        {
          "type": "squares",
          "prompt": "Tap the base of Black's pawn chain.",
          "text": "Locked pawns: White's c4 supports d5, Black's d6 supports c5. Find Black's base.",
          "fen": "4k3/8/3p4/2pP4/2P5/8/8/4K3 b - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "d6 defends c5, and nothing defends d6. White's way to attack it is a piece going after d6, since a pawn cannot reach it.",
          "orientation": "b"
        },
        {
          "type": "move",
          "prompt": "Black attacks d4 three times. Add a defender to protect the base.",
          "text": "The base d4 is attacked by c5, Nc6 and Qb6. Defend it, and develop at the same time.",
          "fen": "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6",
          "line": [
            "f1e2"
          ],
          "hint": "Develop a piece and keep d4 defended three times.",
          "explain": "Be2 develops, prepares castling and keeps d4 defended by c3, Nf3 and the queen. Black's three attackers cannot win it."
        },
        {
          "type": "choose",
          "prompt": "What is the standard plan against a pawn chain?",
          "text": "Think about the structure from move one.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 4",
          "options": [
            "Attack the base of the chain",
            "Attack the front pawn only",
            "Ignore the pawns"
          ],
          "answer": 0,
          "explain": "Remove the base and the whole chain collapses. Attacking the front pawn just runs into its defenders."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s2l2",
      "title": "Isolated and doubled pawns",
      "goal": "Spot pawn weaknesses and attack them",
      "steps": [
        {
          "type": "squares",
          "text": "An **isolated pawn** has no friendly pawn on either neighbouring file. No pawn can ever defend it.",
          "prompt": "Tap White's isolated pawn.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "d4"
          ],
          "explain": "White has no c or e pawn, so d4 can only be defended by pieces. That is a long-term weakness, though White gets activity in return."
        },
        {
          "type": "squares",
          "text": "Pieces love to sit right in front of an isolated pawn. That is called a **blockade**.",
          "prompt": "Tap the square in front of the isolated pawn.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "orientation": "b",
          "targets": [
            "d5"
          ],
          "explain": "A black knight on d5 blocks the pawn and cannot be kicked by a pawn. It is the classic way to play against an isolated pawn."
        },
        {
          "type": "move",
          "text": "Put a black knight on the blockade square. It stops the pawn and eyes the white pieces.",
          "prompt": "Blockade the pawn with a knight.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "line": [
            "f6d5"
          ],
          "hint": "A knight move to the square in front of d4.",
          "explain": "Nd5 blockades the pawn. If White trades on d5, Black recaptures and the isolated pawn remains a long-term target."
        },
        {
          "type": "move",
          "text": "An isolated pawn has to be guarded by pieces. Here nothing guards it.",
          "prompt": "Win the isolated pawn.",
          "fen": "4k3/pp3ppp/8/3p4/8/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d5"
          ],
          "hint": "Attack down the open d-file.",
          "explain": "Rxd5 wins a pawn for free. No black pawn can defend it, and the king is too far away."
        },
        {
          "type": "squares",
          "text": "**Doubled pawns** are two pawns of the same colour on one file. They cannot defend each other and one of them blocks the other.",
          "prompt": "Tap the doubled pawns.",
          "fen": "4k3/pp3ppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1",
          "targets": [
            "c2",
            "c3"
          ],
          "explain": "The two c-pawns stand on the same file. Doubled pawns usually appear when a pawn recaptures toward the centre after a trade, and they cannot defend each other."
        },
        {
          "type": "move",
          "text": "After the trade Black must recapture with the b-pawn, and then it has doubled pawns on the c-file.",
          "prompt": "Give Black doubled pawns by trading on c6.",
          "fen": "4k3/ppp2ppp/2n5/1B6/8/8/PP3PPP/4K3 w - - 0 1",
          "line": [
            "b5c6"
          ],
          "hint": "Capture the knight with the bishop.",
          "explain": "Bxc6 bxc6 leaves Black with doubled c-pawns. Whether to give up a bishop for that depends on the position, but it is a real structural gain."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s2l3",
      "title": "Backward and passed pawns",
      "goal": "Attack backward pawns, push passed ones",
      "steps": [
        {
          "type": "squares",
          "text": "A **backward pawn** is behind its neighbours and cannot safely advance because an enemy pawn controls the square in front. Find it.",
          "prompt": "Tap Black's backward pawn.",
          "fen": "3rk3/pp3ppp/3p4/2p1p3/2P1P3/8/PP3PPP/3RK3 w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "d6 cannot advance: c4 and e4 both control d5. It also cannot be defended by a pawn, because the c and e pawns are in front of it."
        },
        {
          "type": "squares",
          "text": "The square in front of a backward pawn is weak. No black pawn can ever attack it.",
          "prompt": "Tap the square a white knight would love, right in front of the backward pawn.",
          "fen": "3rk3/pp3ppp/3p4/2p1p3/2P1P3/8/PP3PPP/3RK3 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "d5 is controlled by White's pawns and can never be attacked by a black pawn. A white piece there is called an outpost.",
          "marks": {
            "squares": [
              {
                "sq": "d6",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "Take the weak square in front of the backward pawn with a piece.",
          "prompt": "Put the knight on the weak square.",
          "fen": "3rk3/pp3ppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Go to the square in front of the d6 pawn.",
          "explain": "Nd5 sits safely on a square no pawn can attack and presses on the backward d6 pawn and on c7 and e7."
        },
        {
          "type": "move",
          "text": "Backward pawns are targets: a rook on the file can attack them, and no pawn comes to help.",
          "prompt": "Win the backward pawn.",
          "fen": "4k3/pp3ppp/3p4/2p1p3/2P1P3/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d6"
          ],
          "hint": "The rook looks up the d-file.",
          "explain": "Rxd6 wins the pawn. A backward pawn that must be defended by pieces ties them down, and sometimes it cannot be defended at all."
        },
        {
          "type": "squares",
          "text": "A **passed pawn** has no enemy pawn in front of it on its own file or the two neighbouring files. Nothing but pieces can stop it.",
          "prompt": "Tap White's passed pawn.",
          "fen": "6k1/p4pp1/8/1P1P4/8/8/P4PP1/6K1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "No black pawn stands on the c, d or e files, so nothing can capture or block the d5 pawn on its way. The b5 pawn is not passed: the a7 pawn can capture on b6."
        },
        {
          "type": "choose",
          "text": "Think about the pawn in the position: it is far advanced and no pawn can stop it.",
          "prompt": "What is the golden rule for passed pawns?",
          "fen": "6k1/p4pp1/8/1P1P4/8/8/P4PP1/6K1 w - - 0 1",
          "options": [
            "Keep it at home for safety",
            "Passed pawns must be pushed, with support",
            "Trade it off at once"
          ],
          "answer": 1,
          "explain": "A passed pawn is a long-term asset. The closer it gets to promotion, the more it ties down the enemy. Push it, but support it with pieces."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s2l4",
      "title": "Islands, majorities, breaks",
      "goal": "Count pawns and open lines with pawn breaks",
      "steps": [
        {
          "type": "squares",
          "prompt": "Tap the pawn that forms an island on its own.",
          "text": "A **pawn island** is a group of connected pawns. Fewer islands mean a healthier structure. This position has three.",
          "fen": "4k3/8/8/8/8/8/PP1P1PP1/4K3 w - - 0 1",
          "targets": [
            "d2"
          ],
          "explain": "The a2 and b2 pawns are one island, f2 and g2 another, and d2 stands alone. Lonely pawns are harder to defend."
        },
        {
          "type": "squares",
          "prompt": "Tap the pawns of White's queenside majority.",
          "text": "A **pawn majority** is having more pawns than the opponent on one wing. White has three pawns against two on the queenside.",
          "fen": "4k3/pp3ppp/8/8/8/8/PPP2PP1/4K3 w - - 0 1",
          "targets": [
            "a2",
            "b2",
            "c2"
          ],
          "explain": "Three white pawns against two on the a, b and c files. A majority can create a passed pawn by advancing and trading."
        },
        {
          "type": "move",
          "prompt": "Start advancing the majority.",
          "text": "To make a passed pawn out of a majority, advance the pawns together. Begin with the pawn that is furthest from the black pawns.",
          "fen": "4k3/pp3ppp/8/8/8/8/PPP2PP1/4K3 w - - 0 1",
          "line": [
            "c2c4"
          ],
          "hint": "A pawn on the c-file takes space and starts the plan.",
          "explain": "c4, then b4 and c5 aims to trade pawns so that one white pawn is left free of black pawns. That is how a majority turns into a passed pawn."
        },
        {
          "type": "squares",
          "prompt": "Tap the pawn White attacks with the minority attack.",
          "text": "In this classic structure White plays b4-b5 with two pawns against three to wreck Black's pawns. Which black pawn is the target?",
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "c6"
          ],
          "explain": "b4-b5 aims at c6. If Black takes on b5 the c-pawn is weak, and if White takes on c6 black's structure gets damaged."
        },
        {
          "type": "move",
          "prompt": "Start the minority attack with a pawn move.",
          "text": "A **pawn break** is a pawn move that challenges the enemy pawns and opens lines. Here the plan starts with a4, then b4 and b5.",
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "line": [
            "a2a4"
          ],
          "hint": "Push the a-pawn first to support b5.",
          "explain": "a4 prepares b4 and b5, aiming at the c6 pawn. Pawn breaks change the structure and give your pieces open lines.",
          "alt": []
        },
        {
          "type": "choose",
          "prompt": "Why do pawn breaks matter?",
          "text": "A pawn break changes the structure on purpose.",
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "options": [
            "They always win a pawn",
            "They are only for the endgame",
            "They are the main way to open lines for your pieces"
          ],
          "answer": 2,
          "explain": "Pieces need open lines. Pawn breaks are the tool that creates them, and they usually come at the right moment, not at once."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s2l5",
      "title": "Test: pawn structure",
      "goal": "Use structure ideas in real positions",
      "steps": [
        {
          "type": "squares",
          "text": "Count the pawns that have no friend on a neighbouring file.",
          "prompt": "Tap Black's isolated pawns.",
          "fen": "4k3/pp3p1p/8/8/8/8/PP3PP1/4K3 w - - 0 1",
          "targets": [
            "f7",
            "h7"
          ],
          "explain": "f7 and h7 have no black pawn on a neighbouring file (e or g), so they are isolated. The a7 and b7 pawns are neighbours, so they are not."
        },
        {
          "type": "move",
          "text": "An isolated pawn has no pawn to defend it. Which one can the rook win?",
          "prompt": "Win the weakest pawn.",
          "fen": "4k3/pp3p1p/8/8/7R/8/PP3PP1/4K3 w - - 0 1",
          "line": [
            "h4h7"
          ],
          "hint": "The h-pawn has no friendly pawn nearby.",
          "explain": "The isolated h7 pawn cannot be protected by a pawn, and the king is far away. Rxh7 wins it."
        },
        {
          "type": "move",
          "text": "Look for a square your pawns control and no black pawn can ever attack.",
          "prompt": "Occupy the outpost.",
          "fen": "r2q1rk1/pp3ppp/2np4/8/2P1P3/2N5/1P3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Which square is controlled by two white pawns and by no black pawn?",
          "explain": "Nd5 is protected by c4 and e4 and cannot be attacked by a black pawn. A knight on an outpost is a monster."
        },
        {
          "type": "squares",
          "text": "A backward pawn is behind its neighbours and cannot advance safely. Which one is it?",
          "prompt": "Tap White's backward pawn.",
          "fen": "4k3/6pp/8/3p1p2/3P1P2/4P3/6PP/4K3 w - - 0 1",
          "targets": [
            "e3"
          ],
          "explain": "The e3 pawn is behind d4 and f4, and its stop square e4 is controlled by the black pawns on d5 and f5."
        },
        {
          "type": "move",
          "text": "Attack a pawn chain at its base, not at its head.",
          "prompt": "Capture on the base of the chain.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 4",
          "orientation": "b",
          "line": [
            "c5d4"
          ],
          "hint": "A pawn takes the base.",
          "explain": "...cxd4 hits the base head on. After Nxd4 the e5 pawn loses a defender and Black's pieces can target it. Attack the base, not the head."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        }
      ],
      "themes": [
        "middlegame"
      ]
    }
  ]
};
