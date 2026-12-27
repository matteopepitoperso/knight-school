// Chapter 7, section 1: Typical plans.
export default {
  "id": "c7s1",
  "title": "Typical plans",
  "blurb": "What to do after the opening.",
  "lessons": [
    {
      "id": "c7s1l1",
      "title": "Improve your worst piece",
      "goal": "Find the piece doing least and give it a job",
      "steps": [
        {
          "type": "squares",
          "say": "Which white piece does the least? Tap it.",
          "done": "Right. The knight on a3 is on the rim, far from the action.",
          "prompt": "Which white piece does the least? Tap it.",
          "fen": "r1bq1rk1/ppp2ppp/2n1pn2/3p4/3P4/N1P1PN2/PP2BPPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "a3"
          ],
          "explain": "A knight on the edge covers few squares and guards nothing. Fix your worst piece first."
        },
        {
          "type": "squares",
          "say": "Tap every square the a3 knight can reach.",
          "done": "Good. Four squares: now pick the one that helps most.",
          "prompt": "Tap every square the a3 knight can reach.",
          "fen": "r1bq1rk1/ppp2ppp/2n1pn2/3p4/3P4/N1P1PN2/PP2BPPP/R1BQ1RK1 w - - 0 9",
          "targets": [
            "b1",
            "b5",
            "c2",
            "c4"
          ],
          "explain": "These are its legal squares. c4 is covered by the d5 pawn, so it is not a good home.",
          "rule": "moves:a3"
        },
        {
          "type": "move",
          "say": "Reroute the knight to a square that guards the centre.",
          "done": "Nice one. From c2 it backs up e3 and d4: a poor knight becomes useful.",
          "prompt": "Reroute the knight to a square that guards the centre.",
          "fen": "r1bq1rk1/ppp2ppp/2n1pn2/3p4/3P4/N1P1PN2/PP2BPPP/R1BQ1RK1 w - - 0 9",
          "line": [
            "a3c2"
          ],
          "hint": "The knight wants to support the pawn chain.",
          "explain": "Nc2 supports d4 and e3, and the knight can later hop to e1 or b4."
        },
        {
          "type": "move",
          "say": "The rook on a1 sleeps. Put it on the open d-file.",
          "done": "Spot on. A rook belongs on an open file, and the d-file is wide open.",
          "prompt": "The rook on a1 sleeps. Put it on the open d-file.",
          "fen": "r2q1rk1/pp2bppp/2n1pn2/8/4P3/2N2N2/PP1BQPPP/R4RK1 w - - 0 11",
          "line": [
            "a1d1"
          ],
          "hint": "Rooks want open lines.",
          "explain": "Rd1 puts the rook against the Black queen on the open d-file and brings it into play."
        },
        {
          "type": "move",
          "say": "Black's knight sits on a6. Bring it back into play.",
          "done": "Exactly. From c7 it guards e6 and d5 and heads for better squares.",
          "prompt": "Black's knight sits on a6. Bring it back into play.",
          "fen": "r2q1rk1/pp1bbppp/n3pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 b - - 0 10",
          "line": [
            "a6c7"
          ],
          "hint": "Find a square in the middle of Black's own pawns.",
          "explain": "Nc7 reaches d5 and e6 support, and the knight can go to e8 or b5 later.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "The h3 knight is stuck on the rim. Take it to f4.",
          "done": "That's it. From f4 the knight eyes e6, g6 and d5. Always ask: what is my worst piece?",
          "prompt": "The h3 knight is stuck on the rim. Take it to f4.",
          "fen": "r2q1rk1/pp1nbppp/2p1pn2/3p4/3P4/2PBP2N/PP3PPP/R1BQ1RK1 w - - 0 10",
          "line": [
            "h3f4"
          ],
          "hint": "Aim for a square that touches the centre.",
          "explain": "Nf4 centralises the worst piece and prepares Qh5 or Bxh7 ideas."
        }
      ]
    },
    {
      "id": "c7s1l2",
      "title": "The central break",
      "goal": "Open the centre with a pawn lever when you are better developed",
      "steps": [
        {
          "type": "squares",
          "say": "A pawn on e5 would attack two squares. Tap them.",
          "done": "Yes. A pawn attacks diagonally forward: d6 and f6.",
          "prompt": "A pawn on e5 would attack two squares. Tap them.",
          "fen": "r1bq1rk1/pp1nbppp/2p1pn2/4P3/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 10",
          "targets": [
            "d6",
            "f6"
          ],
          "explain": "The e5 pawn hits d6 and f6.",
          "rule": "attacks:e5"
        },
        {
          "type": "move",
          "say": "Gain space and hit the knight on c6 with d5.",
          "done": "Exactly. d5 kicks the knight and grabs space.",
          "prompt": "Gain space and hit the knight on c6 with d5.",
          "fen": "r1bq1rk1/ppp1bppp/2np1n2/4p3/2PPP3/2N1BN2/PP2BPPP/R2Q1RK1 w - - 0 10",
          "line": [
            "d4d5"
          ],
          "hint": "Push the pawn that attacks the knight.",
          "explain": "d5 attacks Nc6 and gains space in the centre."
        },
        {
          "type": "move",
          "say": "Black's knight is stuck on f6. Strike with e5!",
          "done": "Nice one. The lever e5 kicks the knight and opens lines for your pieces.",
          "prompt": "Black's knight is stuck on f6. Strike with e5!",
          "fen": "r1bq1rk1/pp1nbppp/2p1pn2/8/3PP3/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 10",
          "line": [
            "e4e5"
          ],
          "hint": "Push the pawn that attacks the f6 knight.",
          "explain": "e5 hits Nf6. If it moves, White has space and the Bd3 points at the king."
        },
        {
          "type": "move",
          "say": "Strike with e5, and take the knight if it jumps to d5.",
          "done": "That's it. The lever drives the knight away and your pieces flood in.",
          "prompt": "Strike with e5, and take the knight if it jumps to d5.",
          "fen": "r1bq1rk1/pp1nbppp/2p1pn2/8/3PP3/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 10",
          "line": [
            "e4e5",
            "f6d5",
            "c3d5"
          ],
          "hint": "Push e5, then trade on d5.",
          "explain": "e5 kicks the knight, then Nxd5 gains time and space."
        },
        {
          "type": "move",
          "say": "Black is ready. Break the centre with d5.",
          "done": "Right. The lever d5 opens the game when your pieces are ready.",
          "prompt": "Black is ready. Break the centre with d5.",
          "fen": "r1bq1rk1/pp2bppp/2nppn2/8/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "line": [
            "d6d5"
          ],
          "hint": "Push the d pawn to challenge c4.",
          "explain": "d5 hits c4 and frees Black's pieces. After cxd5 exd5 the centre is open.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Both sides have developed. Strike at the centre with e4.",
          "done": "Exactly. e4 opens the game while White's pieces are ready.",
          "prompt": "Both sides have developed. Strike at the centre with e4.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/2pp4/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 10",
          "line": [
            "e3e4"
          ],
          "hint": "Free your pieces with the other central pawn.",
          "explain": "e4 challenges d5. The lever opens lines where White's pieces are ready.",
          "check": "legal"
        }
      ]
    },
    {
      "id": "c7s1l3",
      "title": "The minority attack",
      "goal": "Use two pawns against three to create a weakness",
      "steps": [
        {
          "type": "squares",
          "say": "Tap Black's three queenside pawns. White has only two there.",
          "done": "Yes. Three against two: attack with the two to leave a weakness.",
          "prompt": "Tap Black's three queenside pawns. White has only two there.",
          "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 11",
          "targets": [
            "a7",
            "b7",
            "c6"
          ],
          "explain": "The queenside means files a to c."
        },
        {
          "type": "move",
          "say": "Start the minority attack: push the b pawn.",
          "done": "Nice one. b4 and b5 will force a weakness in Black's camp.",
          "prompt": "Start the minority attack: push the b pawn.",
          "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 11",
          "line": [
            "b2b4"
          ],
          "hint": "Advance the b pawn towards c6.",
          "explain": "b4-b5 will trade off Black's c6 pawn and leave a weak pawn behind.",
          "check": "legal"
        },
        {
          "type": "move",
          "say": "Back the pawns up: bring the a1 rook to b1.",
          "done": "Right. The rook backs up the b pawn for the lever.",
          "prompt": "Back the pawns up: bring the a1 rook to b1.",
          "fen": "r1bqrnk1/pp2bppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 11",
          "line": [
            "a1b1"
          ],
          "hint": "Put the rook behind the b pawn.",
          "explain": "Rb1 lines up behind b4-b5 and uses the b-file once it opens."
        },
        {
          "type": "move",
          "say": "Time for the lever. Play b5 against c6.",
          "done": "Spot on. After cxb5 axb5 White has an open a-file and a target on c6.",
          "prompt": "Time for the lever. Play b5 against c6.",
          "fen": "r1bqr1k1/pp2bppp/2p2n2/3p4/PP1P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 14",
          "line": [
            "b4b5"
          ],
          "hint": "Push the pawn that touches c6.",
          "explain": "b5 forces matters. Black either trades on b5 or loses the c-pawn's support."
        },
        {
          "type": "move",
          "say": "Black took on b5. Recapture with the a pawn.",
          "done": "Nice one. axb5 opens the a-file and keeps the pressure on a7.",
          "prompt": "Black took on b5. Recapture with the a pawn.",
          "fen": "r1bqr1k1/pp2bppp/5n2/1p1p4/P2P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 15",
          "line": [
            "a4b5"
          ],
          "hint": "Take back with the pawn.",
          "explain": "axb5 opens the a-file; the a7 pawn is now a target for White's rooks.",
          "check": "legal"
        },
        {
          "type": "squares",
          "say": "After the trade, tap Black's two weak pawns.",
          "done": "Exactly. a7 is isolated and c6 is backward: both targets.",
          "prompt": "After the trade, tap Black's two weak pawns.",
          "fen": "r1bqr1k1/p3bppp/2p2n2/3p4/P2P4/2NBPN2/2Q2PPP/1R3RK1 w - - 0 16",
          "targets": [
            "a7",
            "c6"
          ],
          "explain": "Weak pawns have no friend to guard them."
        }
      ]
    },
    {
      "id": "c7s1l4",
      "title": "The pawn storm",
      "goal": "Push pawns at a king on the opposite wing",
      "steps": [
        {
          "type": "squares",
          "say": "The kings are on opposite wings. Tap the king White will attack.",
          "done": "Right. White castled long, so the pawns on the right march at g8.",
          "prompt": "The kings are on opposite wings. Tap the king White will attack.",
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQB1PP/2KR3R w - - 0 10",
          "targets": [
            "g8"
          ],
          "explain": "Storm the king on the other wing."
        },
        {
          "type": "move",
          "say": "Your king is safe on c1. Start the storm: push the g-pawn.",
          "done": "Spot on. g4 begins the storm that opens lines at the king.",
          "prompt": "White's king is safe on c1. Start the storm with g4.",
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQB1PP/2KR3R w - - 0 10",
          "line": [
            "g2g4"
          ],
          "hint": "Push the g pawn two squares, towards Black's king.",
          "explain": "g4 starts the pawn storm: g5 and h4 will follow to pry open the files in front of Black's king."
        },
        {
          "type": "move",
          "say": "Keep going: push the pawn to h5.",
          "done": "Right. h5 attacks g6 and threatens to open the h-file.",
          "prompt": "Keep going: push the pawn to h5.",
          "fen": "r2q1rk1/pp1bppbp/2np1np1/8/3NP2P/2N1BP2/PPPQB1P1/2KR3R w - - 0 12",
          "line": [
            "h4h5"
          ],
          "hint": "The h pawn now attacks g6.",
          "explain": "h5 pressures g6. Either Black captures and loses pawn cover, or White takes on g6.",
          "check": "legal"
        },
        {
          "type": "move",
          "say": "Open the file: capture on g6.",
          "done": "Exactly. Taking on g6 tears open the shield and the h-file.",
          "prompt": "Open the file: capture on g6.",
          "fen": "r2q1rk1/pp1bppbp/2np1np1/7P/3NP3/2N1BP2/PPPQB1P1/2KR3R w - - 0 12",
          "line": [
            "h5g6"
          ],
          "hint": "Capture the pawn in front of the king.",
          "explain": "hxg6 forces Black to recapture, so the h-file opens toward the king."
        },
        {
          "type": "squares",
          "say": "Tap the pawn that the h5 pawn attacks.",
          "done": "Yes. g6 is the target: open that and the h-file is yours.",
          "prompt": "Tap the pawn that the h5 pawn attacks.",
          "fen": "r2q1rk1/pp1bppbp/2np1np1/7P/3NP3/2N1BP2/PPPQB1P1/2KR3R w - - 0 12",
          "targets": [
            "g6"
          ],
          "explain": "A pawn hits diagonally.",
          "rule": "attacks:h5"
        },
        {
          "type": "move",
          "say": "Same plan for Black. White castled short: attack with ...h5.",
          "done": "Nice one. The storm works for both sides.",
          "prompt": "Same plan for Black. White castled short: attack with ...h5.",
          "fen": "2kr3r/pppqb1pp/2n1bp2/3np3/8/2NP1NP1/PP2PPBP/R1BQ1RK1 b - - 0 10",
          "line": [
            "h7h5"
          ],
          "hint": "Push the rook pawn two squares.",
          "explain": "h5 starts the storm against White's king on g1.",
          "orientation": "b"
        }
      ]
    },
    {
      "id": "c7s1l5",
      "title": "Test: typical plans",
      "goal": "Pick the right plan in each position",
      "steps": [
        {
          "type": "move",
          "say": "Black's knight is on the rim. Improve it.",
          "done": "Right. The worst piece gets a job first.",
          "prompt": "Black's knight is on the rim. Improve it.",
          "fen": "r2q1rk1/pp1bbppp/n3pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 b - - 0 10",
          "line": [
            "a6c7"
          ],
          "hint": "Find a central home for the knight.",
          "explain": "Nc7 supports d5 and e6.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "White is better developed. Open the centre.",
          "done": "Spot on. The lever e4 hits d5 while White's pieces are ready.",
          "prompt": "White is better developed. Open the centre.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/2pp4/2PP4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 10",
          "line": [
            "e3e4"
          ],
          "hint": "Use the e pawn.",
          "explain": "e4 challenges d5 and opens the game for White's pieces.",
          "check": "legal"
        },
        {
          "type": "move",
          "say": "Two pawns face three. Start the minority attack.",
          "done": "Exactly. b4 and b5 will leave Black a weakness.",
          "prompt": "Two pawns face three. Start the minority attack.",
          "fen": "2rq1rk1/pp2bppp/2p2n2/3p4/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 12",
          "line": [
            "b2b4"
          ],
          "hint": "Push the b pawn.",
          "explain": "b4 prepares b5 against c6."
        },
        {
          "type": "move",
          "say": "Opposite castling. Start the pawn storm.",
          "done": "Yes! Pawns march at the king while yours is far away.",
          "prompt": "Opposite castling. Start the pawn storm.",
          "fen": "2rq1rk1/pp1bppbp/3p1np1/8/3NP3/2N1BP1P/PPPQ2P1/2KR1B1R w - - 0 12",
          "line": [
            "h3h4"
          ],
          "hint": "Push the h pawn.",
          "explain": "h4 and h5 will rip open the h-file."
        },
        {
          "type": "move",
          "say": "Black is ready. Hit the d4 pawn with a lever.",
          "done": "That's it. The lever c5 challenges White's centre.",
          "prompt": "Black is ready. Hit the d4 pawn with a lever.",
          "fen": "rnbq1rk1/ppp1bppp/4pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 b - - 0 9",
          "line": [
            "c7c5"
          ],
          "hint": "Use the c pawn.",
          "explain": "c5 attacks d4 and opens the c-file.",
          "orientation": "b",
          "check": "legal"
        },
        {
          "type": "move",
          "say": "White owns the d-file. Contest it with a rook.",
          "done": "Nice one. A rook belongs on the open file.",
          "prompt": "White owns the d-file. Contest it with a rook.",
          "fen": "r4rk1/pbq1bppp/1pn1pn2/8/2B1P3/2N1B1N1/PP2QPPP/3R1RK1 b - - 0 12",
          "line": [
            "a8d8"
          ],
          "hint": "Choose the open file.",
          "explain": "Rd8 puts a rook on the open d-file, facing White's rook.",
          "alt": [
            "f8d8"
          ]
        }
      ]
    }
  ]
};
