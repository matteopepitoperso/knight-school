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
          "say": "Linked diagonal pawns form a chain. Tap White's base pawn.",
          "prompt": "Tap the pawn that holds up White's chain.",
          "text": "Pawns linked diagonally form a **pawn chain**. The pawn at the back is the **base**: if it falls, the rest of the chain falls too.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4",
          "targets": [
            "d4"
          ],
          "explain": "The e5 pawn is defended by d4, and nothing defends d4 from behind. So d4 is the base, and Black's c5 is already pointing at it.",
          "done": "Yes! d4 is the base. If it falls, e5 falls too, and Black's c5 already points at it."
        },
        {
          "type": "squares",
          "say": "Now tap the base of Black's chain.",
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
          },
          "done": "Exactly. e6 defends d5 and nothing defends e6. White would aim at it with f4 and f5."
        },
        {
          "type": "move",
          "say": "Attack the base of White's chain with a pawn.",
          "prompt": "Attack the base of White's chain with a pawn.",
          "text": "Rule of thumb: attack a chain at its base. Black has a pawn move that hits d4.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
          "line": [
            "c7c5"
          ],
          "hint": "Which pawn can attack d4?",
          "explain": "...c5 attacks d4, the base. If it falls, the e5 pawn loses its support and Black's pieces get the central squares.",
          "done": "Spot on. ...c5 hits d4. If the base falls, e5 loses its support."
        },
        {
          "type": "squares",
          "say": "The pawns are locked. Tap the base of Black's chain.",
          "prompt": "Tap the base of Black's pawn chain.",
          "text": "Locked pawns: White's c4 supports d5, Black's d6 supports c5. Find Black's base.",
          "fen": "4k3/8/3p4/2pP4/2P5/8/8/4K3 b - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "d6 defends c5, and nothing defends d6. White's way to attack it is a piece going after d6, since a pawn cannot reach it.",
          "orientation": "b",
          "done": "That's it. d6 holds up c5 and nothing defends d6. Only a piece can go after it."
        },
        {
          "type": "move",
          "say": "Black hits d4 three times. Defend it and develop.",
          "prompt": "Black attacks d4 three times. Add a defender to protect the base.",
          "text": "The base d4 is attacked by c5, Nc6 and Qb6. Defend it, and develop at the same time.",
          "fen": "r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 3 6",
          "line": [
            "f1e2"
          ],
          "check": "legal",
          "hint": "Develop a piece and keep d4 defended three times.",
          "explain": "Be2 develops, prepares castling and keeps d4 defended by c3, Nf3 and the queen. Black's three attackers cannot win it.",
          "done": "Nice one. Be2 develops and keeps d4 defended by c3, Nf3 and the queen."
        },
        {
          "type": "move",
          "say": "Black to play. Take the base of White's chain.",
          "prompt": "Capture the base of White's chain.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 4",
          "line": [
            "c5d4"
          ],
          "hint": "A pawn takes the pawn that holds the chain up.",
          "explain": "The standard plan against a pawn chain is to attack its base. ...cxd4 removes the base d4, so e5 loses its support.",
          "done": "Right. ...cxd4 hits the base. Remove it and e5 loses its support."
        }
      ]
    },
    {
      "id": "c6s2l2",
      "title": "Isolated and doubled pawns",
      "goal": "Spot pawn weaknesses and attack them",
      "steps": [
        {
          "type": "squares",
          "say": "An isolated pawn has no pawn neighbours. Tap White's.",
          "text": "An **isolated pawn** has no friendly pawn on either neighbouring file. No pawn can ever defend it.",
          "prompt": "Tap White's isolated pawn.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "d4"
          ],
          "explain": "White has no c or e pawn, so d4 can only be defended by pieces. That is a long-term weakness, though White gets activity in return.",
          "done": "Yes! With no c or e pawn, d4 can only be defended by pieces. A long-term weakness."
        },
        {
          "type": "squares",
          "say": "Pieces love the square in front of it. Tap that blockade square.",
          "text": "Pieces love to sit right in front of an isolated pawn. That is called a **blockade**.",
          "prompt": "Tap the square in front of the isolated pawn.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "orientation": "b",
          "targets": [
            "d5"
          ],
          "explain": "A black knight on d5 blocks the pawn and cannot be kicked by a pawn. It is the classic way to play against an isolated pawn.",
          "done": "Right. A black knight on d5 blocks the pawn and no pawn can kick it away."
        },
        {
          "type": "move",
          "say": "Blockade the pawn with a knight.",
          "text": "Put a black knight on the blockade square. It stops the pawn and eyes the white pieces.",
          "prompt": "Blockade the pawn with a knight.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "line": [
            "f6d5"
          ],
          "check": "legal",
          "hint": "A knight move to the square in front of d4.",
          "explain": "Nd5 blockades the pawn. If White trades on d5, Black recaptures and the isolated pawn remains a long-term target.",
          "done": "Nice one. Nd5 stops the pawn, and the isolated pawn stays a target."
        },
        {
          "type": "move",
          "say": "Nothing guards that pawn. Win it.",
          "text": "An isolated pawn has to be guarded by pieces. Here nothing guards it.",
          "prompt": "Win the isolated pawn.",
          "fen": "4k3/pp3ppp/8/3p4/8/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d5"
          ],
          "hint": "Attack down the open d-file.",
          "explain": "Rxd5 wins a pawn for free. No black pawn can defend it, and the king is too far away.",
          "done": "Spot on. Rxd5 wins a pawn for free. No pawn can defend it."
        },
        {
          "type": "squares",
          "say": "Doubled pawns share a file. Tap the doubled pawns.",
          "text": "**Doubled pawns** are two pawns of the same colour on one file. They cannot defend each other and one of them blocks the other.",
          "prompt": "Tap the doubled pawns.",
          "fen": "4k3/pp3ppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1",
          "targets": [
            "c2",
            "c3"
          ],
          "explain": "The two c-pawns stand on the same file. Doubled pawns usually appear when a pawn recaptures toward the centre after a trade, and they cannot defend each other.",
          "done": "Exactly. Two c-pawns on one file cannot defend each other."
        },
        {
          "type": "move",
          "say": "Trade on c6 and give Black doubled pawns.",
          "text": "After the trade Black must recapture with the b-pawn, and then it has doubled pawns on the c-file.",
          "prompt": "Give Black doubled pawns by trading on c6.",
          "fen": "4k3/ppp2ppp/2n5/1B6/8/8/PP3PPP/4K3 w - - 0 1",
          "line": [
            "b5c6"
          ],
          "check": "legal",
          "hint": "Capture the knight with the bishop.",
          "explain": "Bxc6 bxc6 leaves Black with doubled c-pawns. Whether to give up a bishop for that depends on the position, but it is a real structural gain.",
          "done": "Beautiful. Bxc6 bxc6 leaves Black with doubled c-pawns, a real structural gain."
        }
      ]
    },
    {
      "id": "c6s2l3",
      "title": "Backward and passed pawns",
      "goal": "Attack backward pawns, push passed ones",
      "steps": [
        {
          "type": "squares",
          "say": "A backward pawn lags behind its neighbours. Tap Black's.",
          "text": "A **backward pawn** is behind its neighbours and cannot safely advance because an enemy pawn controls the square in front. Find it.",
          "prompt": "Tap Black's backward pawn.",
          "fen": "3rk3/pp3ppp/3p4/2p1p3/2P1P3/8/PP3PPP/3RK3 w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "d6 cannot advance: c4 and e4 both control d5. It also cannot be defended by a pawn, because the c and e pawns are in front of it.",
          "done": "Yes! d6 cannot advance, because c4 and e4 control d5. No pawn can defend it."
        },
        {
          "type": "squares",
          "say": "Tap the square in front of it. A white knight would love it.",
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
          },
          "done": "Exactly. No black pawn can ever attack d5. A piece there is called an outpost."
        },
        {
          "type": "move",
          "say": "Put the knight on that weak square.",
          "text": "Take the weak square in front of the backward pawn with a piece.",
          "prompt": "Put the knight on the weak square.",
          "fen": "3rk3/pp3ppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Go to the square in front of the d6 pawn.",
          "explain": "Nd5 sits safely on a square no pawn can attack and presses on the backward d6 pawn and on c7 and e7.",
          "done": "Nice one. Nd5 sits safely and presses on d6, c7 and e7."
        },
        {
          "type": "move",
          "say": "Backward pawns are targets. Win it.",
          "text": "Backward pawns are targets: a rook on the file can attack them, and no pawn comes to help.",
          "prompt": "Win the backward pawn.",
          "fen": "4k3/pp3ppp/3p4/2p1p3/2P1P3/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d6"
          ],
          "hint": "The rook looks up the d-file.",
          "explain": "Rxd6 wins the pawn. A backward pawn that must be defended by pieces ties them down, and sometimes it cannot be defended at all.",
          "done": "That's it. Rxd6 wins the pawn. Nothing was there to help it."
        },
        {
          "type": "squares",
          "say": "A passed pawn has no enemy pawn ahead. Tap White's.",
          "text": "A **passed pawn** has no enemy pawn in front of it on its own file or the two neighbouring files. Nothing but pieces can stop it.",
          "prompt": "Tap White's passed pawn.",
          "fen": "6k1/p4pp1/8/1P1P4/8/8/P4PP1/6K1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "No black pawn stands on the c, d or e files, so nothing can capture or block the d5 pawn on its way. The b5 pawn is not passed: the a7 pawn can capture on b6.",
          "done": "Right. Nothing stands on the c, d or e files, so d5 runs free. The b5 pawn is not passed."
        },
        {
          "type": "move",
          "say": "Passed pawns must be pushed. Advance White's passed pawn.",
          "prompt": "Push the passed pawn.",
          "fen": "6k1/5pp1/8/1P1P4/8/8/5PP1/6K1 w - - 0 1",
          "line": [
            "d5d6"
          ],
          "hint": "The d-pawn has no pawn in front of it.",
          "explain": "A passed pawn is a long-term asset. The closer it gets to promotion, the more it ties down the enemy, so push it and support it with pieces.",
          "done": "Spot on. The nearer it gets to promotion, the more it ties down the enemy."
        }
      ]
    },
    {
      "id": "c6s2l4",
      "title": "Islands, majorities, breaks",
      "goal": "Count pawns and open lines with pawn breaks",
      "steps": [
        {
          "type": "squares",
          "say": "A pawn island is a group of linked pawns. Tap the lonely pawn.",
          "prompt": "Tap the pawn that forms an island on its own.",
          "text": "A **pawn island** is a group of connected pawns. Fewer islands mean a healthier structure. This position has three.",
          "fen": "4k3/8/8/8/8/8/PP1P1PP1/4K3 w - - 0 1",
          "targets": [
            "d2"
          ],
          "explain": "The a2 and b2 pawns are one island, f2 and g2 another, and d2 stands alone. Lonely pawns are harder to defend.",
          "done": "Yes! a2-b2 and f2-g2 are islands. d2 stands alone and is harder to defend."
        },
        {
          "type": "squares",
          "say": "A majority is more pawns on a wing. Tap White's.",
          "prompt": "Tap the pawns of White's queenside majority.",
          "text": "A **pawn majority** is having more pawns than the opponent on one wing. White has three pawns against two on the queenside.",
          "fen": "4k3/pp3ppp/8/8/8/8/PPP2PP1/4K3 w - - 0 1",
          "targets": [
            "a2",
            "b2",
            "c2"
          ],
          "explain": "Three white pawns against two on the a, b and c files. A majority can create a passed pawn by advancing and trading.",
          "done": "Exactly. Three white pawns against two. They can create a passed pawn."
        },
        {
          "type": "move",
          "say": "Advance the majority, starting with the c-pawn.",
          "prompt": "Start advancing the majority.",
          "text": "To make a passed pawn out of a majority, advance the pawns together. Begin with the pawn that is furthest from the black pawns.",
          "fen": "4k3/pp3ppp/8/8/8/8/PPP2PP1/4K3 w - - 0 1",
          "line": [
            "c2c4"
          ],
          "check": "legal",
          "hint": "A pawn on the c-file takes space and starts the plan.",
          "explain": "c4, then b4 and c5 aims to trade pawns so that one white pawn is left free of black pawns. That is how a majority turns into a passed pawn.",
          "done": "Nice one. c4, then b4 and c5 aim to leave one white pawn free of black pawns."
        },
        {
          "type": "squares",
          "say": "White plays b4 and b5. Tap the black pawn it attacks.",
          "prompt": "Tap the pawn White attacks with the minority attack.",
          "text": "In this classic structure White plays b4-b5 with two pawns against three to wreck Black's pawns. Which black pawn is the target?",
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "c6"
          ],
          "explain": "b4-b5 aims at c6. If Black takes on b5 the c-pawn is weak, and if White takes on c6 black's structure gets damaged.",
          "done": "Spot on. b5 aims at c6. If Black takes, c6 is weak. If White takes, Black's pawns break."
        },
        {
          "type": "move",
          "say": "A pawn break challenges enemy pawns. Play b4.",
          "prompt": "Begin the minority attack with a pawn break.",
          "text": "A **pawn break** is a pawn move that challenges the enemy pawns and opens lines. Here the break is b4, then b5.",
          "fen": "r1bq1rk1/pp1nbppp/2p2n2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9",
          "line": [
            "b2b4"
          ],
          "check": "legal",
          "hint": "Push the b-pawn two squares.",
          "explain": "b4 prepares b5, attacking the c6 pawn. Pawn breaks change the structure and give your pieces open lines to work with.",
          "done": "That's it. b4 prepares b5 against c6. Breaks open lines for your pieces."
        },
        {
          "type": "move",
          "say": "Challenge Black's d5 pawn with a pawn break.",
          "prompt": "Challenge the d5 pawn with a pawn break.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "c2c4"
          ],
          "hint": "A flank pawn attacks d5.",
          "explain": "Pieces need open lines. A pawn break such as c4 challenges the centre and opens the position.",
          "done": "Right. c4 opens lines for your pieces. Breaks need the right moment."
        }
      ]
    },
    {
      "id": "c6s2l5",
      "title": "Test: pawn structure",
      "goal": "Use structure ideas in real positions",
      "steps": [
        {
          "type": "squares",
          "say": "Tap Black's isolated pawns.",
          "text": "Count the pawns that have no friend on a neighbouring file.",
          "prompt": "Tap Black's isolated pawns.",
          "fen": "4k3/pp3p1p/8/8/8/8/PP3PP1/4K3 w - - 0 1",
          "targets": [
            "f7",
            "h7"
          ],
          "explain": "f7 and h7 have no black pawn on a neighbouring file (e or g), so they are isolated. The a7 and b7 pawns are neighbours, so they are not.",
          "done": "Yes! f7 and h7 have no pawn on a neighbouring file. a7 and b7 are neighbours."
        },
        {
          "type": "move",
          "say": "Win the weakest pawn with the rook.",
          "text": "An isolated pawn has no pawn to defend it. Which one can the rook win?",
          "prompt": "Win the weakest pawn.",
          "fen": "4k3/pp3p1p/8/8/7R/8/PP3PP1/4K3 w - - 0 1",
          "line": [
            "h4h7"
          ],
          "hint": "The h-pawn has no friendly pawn nearby.",
          "explain": "The isolated h7 pawn cannot be protected by a pawn, and the king is far away. Rxh7 wins it.",
          "done": "Exactly. The h7 pawn has no pawn to defend it. Rxh7 wins it."
        },
        {
          "type": "move",
          "say": "Occupy the outpost with the knight.",
          "text": "Look for a square your pawns control and no black pawn can ever attack.",
          "prompt": "Occupy the outpost.",
          "fen": "r2q1rk1/pp3ppp/2np4/8/2P1P3/2N5/1P3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Which square is controlled by two white pawns and by no black pawn?",
          "explain": "Nd5 is protected by c4 and e4 and cannot be attacked by a black pawn. A knight on an outpost is a monster.",
          "done": "Spot on. Nd5 is backed by c4 and e4, and no black pawn can attack it."
        },
        {
          "type": "squares",
          "say": "Tap White's backward pawn.",
          "text": "A backward pawn is behind its neighbours and cannot advance safely. Which one is it?",
          "prompt": "Tap White's backward pawn.",
          "fen": "4k3/6pp/8/3p1p2/3P1P2/4P3/6PP/4K3 w - - 0 1",
          "targets": [
            "e3"
          ],
          "explain": "The e3 pawn is behind d4 and f4, and its stop square e4 is controlled by the black pawns on d5 and f5.",
          "done": "Right. e3 trails d4 and f4, and Black's pawns control e4."
        },
        {
          "type": "move",
          "say": "Black to play. Capture on the base of the chain.",
          "text": "Attack a pawn chain at its base, not at its head.",
          "prompt": "Capture on the base of the chain.",
          "fen": "rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 4",
          "orientation": "b",
          "line": [
            "c5d4"
          ],
          "hint": "A pawn takes the base.",
          "explain": "...cxd4 hits the base head on. After Nxd4 the e5 pawn loses a defender and Black's pieces can target it. Attack the base, not the head.",
          "done": "Nice one. ...cxd4 hits the base. Attack the base, not the head."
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
      ]
    }
  ]
};
