// Chapter 5, section 4: 1.d4 openings.
export default {
  "id": "c5s4",
  "title": "1.d4 openings",
  "blurb": "Queen's Gambit, Slav, London, Indians.",
  "lessons": [
    {
      "id": "c5s4l1",
      "title": "The Queen's Gambit",
      "goal": "Offer the c-pawn to win the centre",
      "steps": [
        {
          "type": "move",
          "text": "Start with the d-pawn, then offer the c-pawn. This is the Queen's Gambit.",
          "prompt": "Play 1.d4 d5 2.c4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4",
            "d7d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "Push d4, then c4.",
          "explain": "2.c4 attacks the d5 pawn and tries to pull it away from the centre."
        },
        {
          "type": "squares",
          "text": "The pawn on c4 attacks d5. What else does it control?",
          "prompt": "Tap the squares the c4 pawn attacks.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "targets": [
            "b5",
            "d5"
          ],
          "rule": "attacks:c4",
          "explain": "It attacks b5 and d5. Attacking d5 is the whole point of the gambit."
        },
        {
          "type": "move",
          "text": "Black can take the pawn. White will win it back: it is not a real gambit.",
          "prompt": "Take the pawn with ...dxc4.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "d5c4",
            "g1f3",
            "g8f6",
            "e2e3",
            "e7e6"
          ],
          "check": "legal",
          "hint": "The d-pawn captures the c-pawn.",
          "explain": "After ...dxc4 White plays e3 and Bxc4. The pawn comes back with a lead in the centre.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White takes the pawn back: it was never really lost.",
          "prompt": "Win the pawn back with Bxc4.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq - 0 5",
          "line": [
            "f1c4",
            "c7c5",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture on c4 with the bishop.",
          "explain": "Bxc4 regains the pawn and White has a good centre. Black has an extra tempo but no real material."
        },
        {
          "type": "move",
          "text": "Black can also decline and defend d5 with ...e6.",
          "prompt": "Decline the gambit with ...e6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "e7e6",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Protect d5 with a pawn move.",
          "explain": "...e6 is the Queen's Gambit Declined: solid, with a big centre.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Or support d5 with ...c6, the Slav.",
          "prompt": "Play the Slav: ...c6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "c7c6",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Support d5 with another pawn.",
          "explain": "...c6 holds d5 and keeps the bishop on c8 free.",
          "orientation": "b"
        },
        {
          "type": "choose",
          "prompt": "Is 2.c4 really a gambit?",
          "options": [
            "No: White can almost always win the pawn back",
            "Yes: White can never regain it",
            "It is a blunder"
          ],
          "answer": 0,
          "explain": "After 2...dxc4 White usually recovers the pawn with e3 and Bxc4, or Nf3 and e3. That is why it is a safe, popular opening.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3"
        }
      ]
    },
    {
      "id": "c5s4l2",
      "title": "Queen's Gambit Declined",
      "goal": "A solid and classic structure",
      "steps": [
        {
          "type": "move",
          "text": "The QGD: develop the knights and bishops. White pins the knight.",
          "prompt": "Play the QGD: ...e6, ...Nf6, ...Be7.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "e7e6",
            "b1c3",
            "g8f6",
            "c1g5",
            "f8e7"
          ],
          "check": "legal",
          "hint": "e6 first, then the knight, then the bishop.",
          "explain": "Black has a solid centre, and ...Be7 breaks the pin on f6.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White builds with e3 and castles. Develop the last knight.",
          "prompt": "Play e3, castle, develop.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
          "line": [
            "e2e3",
            "e8g8",
            "g1f3"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "e3 opens the bishop on f1 and supports the centre."
        },
        {
          "type": "move",
          "text": "Black's problem is the bishop on c8. Free it with ...b6.",
          "prompt": "Free the light bishop: ...b6.",
          "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7",
          "line": [
            "b7b6",
            "c4d5",
            "f6d5"
          ],
          "check": "legal",
          "hint": "The b-pawn moves one square to open b7.",
          "explain": "...b6 and ...Bb7 solve the bad bishop. This is the Tartakower System.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "text": "The bishop on c8 is no longer locked in. Tap its squares.",
          "prompt": "Tap the squares the bishop on c8 can move to.",
          "fen": "rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 8",
          "targets": [
            "d7",
            "b7",
            "a6"
          ],
          "rule": "moves:c8",
          "explain": "After ...b6 it can go to b7 and a6, as well as d7. The long diagonal is open."
        },
        {
          "type": "move",
          "text": "White tries the Exchange Variation instead.",
          "prompt": "Exchange on d5.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "c4d5",
            "e6d5",
            "c1g5"
          ],
          "check": "legal",
          "hint": "Take the pawn with the c-pawn.",
          "explain": "After cxd5 exd5 the pawn structure is clear. White has a minority attack on the queenside."
        },
        {
          "type": "move",
          "text": "Choose the right trade: take on d5 and bring the pieces out.",
          "prompt": "Open the c-file and the bishop.",
          "fen": "rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 8",
          "line": [
            "c4d5",
            "f6d5",
            "h4e7"
          ],
          "check": "legal",
          "hint": "Take on d5 with the pawn.",
          "explain": "cxd5 Nxd5 Bxe7 Qxe7 trades pieces to ease Black's cramped position."
        },
        {
          "type": "choose",
          "prompt": "What is Black's biggest worry in the QGD?",
          "options": [
            "The queen is too exposed",
            "The light-squared bishop behind the pawns",
            "The king cannot castle"
          ],
          "answer": 1,
          "explain": "The c8 bishop is buried behind d7 and e6. Black frees it with ...b6 or ...dxc4, or trades pieces."
        }
      ]
    },
    {
      "id": "c5s4l3",
      "title": "Queen's Gambit Accepted",
      "goal": "Take the pawn, return it and develop",
      "steps": [
        {
          "type": "move",
          "text": "Take the pawn but do not hold it. Give it back for development.",
          "prompt": "Accept the gambit: ...dxc4.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "d5c4",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Capture the pawn.",
          "explain": "...dxc4 releases the tension. Black plans ...e6 and ...c5 to free the game.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White plays e3 to open the bishop and recapture.",
          "prompt": "Open the bishop, then take back.",
          "fen": "rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
          "line": [
            "e2e3",
            "e7e6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "e3 releases the bishop.",
          "explain": "After e3 e6 Bxc4 White has the centre and Black has a flexible position."
        },
        {
          "type": "squares",
          "text": "The bishop on c4 is aiming at Black's king side. Where does it attack?",
          "prompt": "Tap every square the bishop on c4 attacks.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq - 0 5",
          "targets": [
            "d5",
            "e6",
            "d3",
            "e2",
            "f1",
            "b5",
            "a6",
            "b3",
            "a2"
          ],
          "rule": "attacks:c4",
          "explain": "It attacks d5, e6, b5, a6, d3, e2, b3 and more. The diagonal to e6 is its best."
        },
        {
          "type": "move",
          "text": "Black strikes at once with ...c5 to break up the centre.",
          "prompt": "Strike with ...c5.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq - 0 5",
          "line": [
            "c7c5",
            "e1g1",
            "a7a6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks d4.",
          "explain": "...c5 and ...a6 are the standard QGA plan: ...b5 gains space and chases the bishop.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White continues with the queen and the bishop.",
          "prompt": "Play Qe2 and Bb3.",
          "fen": "rnbqkb1r/1p3ppp/p3pn2/2p5/2BP4/4PN2/PP3PPP/RNBQ1RK1 w kq - 0 7",
          "line": [
            "d1e2",
            "b7b5",
            "c4b3"
          ],
          "check": "legal",
          "hint": "The queen goes to e2.",
          "explain": "Qe2 supports the centre, and Bb3 retreats the bishop. Both sides are equal."
        },
        {
          "type": "move",
          "text": "Alternatively, play 3.e3 at once and take back.",
          "prompt": "Win back the pawn with e3.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "e2e3",
            "g8f6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "3.e3 followed by Bxc4 is the simplest way to regain the pawn."
        },
        {
          "type": "choose",
          "prompt": "What is Black's plan in the Queen's Gambit Accepted?",
          "options": [
            "Keep the extra pawn at all costs",
            "Give it back and finish development",
            "Attack the white king"
          ],
          "answer": 1,
          "explain": "Black returns the pawn at the right moment and gets a healthy, free game.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3"
        }
      ]
    },
    {
      "id": "c5s4l4",
      "title": "The Slav Defence",
      "goal": "Support d5 and keep the bishop free",
      "steps": [
        {
          "type": "move",
          "text": "The Slav: ...c6 supports d5 and keeps the bishop on c8 free to move.",
          "prompt": "Play the Slav.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "c7c6",
            "g1f3",
            "g8f6",
            "b1c3",
            "d5c4"
          ],
          "check": "legal",
          "hint": "A pawn move supports d5.",
          "explain": "Now ...dxc4 is safe: the bishop will come out to f5.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White stops ...b5 with a4 so the pawn on c4 can be recovered.",
          "prompt": "Stop ...b5 with a4.",
          "fen": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5",
          "line": [
            "a2a4",
            "c8f5",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A rook-pawn move guards b5.",
          "explain": "a4 prevents ...b5 and the bishop develops to f5."
        },
        {
          "type": "squares",
          "text": "The bishop on f5 is outside the pawn chain. Where does it see?",
          "prompt": "Tap every square the bishop on f5 attacks.",
          "fen": "rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R w KQkq - 1 6",
          "targets": [
            "g6",
            "h7",
            "g4",
            "h3",
            "e6",
            "d7",
            "c8",
            "e4",
            "d3",
            "c2",
            "b1"
          ],
          "rule": "attacks:f5",
          "explain": "It attacks e4, d3, c2 and b1 on one diagonal, and g4, h3, e6, d7 on the other. Its diagonal toward b1 is the point."
        },
        {
          "type": "move",
          "text": "Black completes the set: ...e6 and ...Bb4.",
          "prompt": "Develop with ...e6.",
          "fen": "rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R b KQkq - 0 6",
          "line": [
            "e7e6",
            "f1c4",
            "f8b4"
          ],
          "check": "legal",
          "hint": "A pawn move opens the f8 bishop.",
          "explain": "...e6 opens the f8 bishop. A comfortable position for Black.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White can also play more quietly with the Semi-Slav.",
          "prompt": "Answer ...Nf6 with Nc3.",
          "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
          "line": [
            "b1c3",
            "e7e6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A knight move defends d5.",
          "explain": "Nc3 e6 e3 is the Semi-Slav, full of fighting chances."
        },
        {
          "type": "move",
          "text": "A quiet way to meet the Slav is Nc3 and e3.",
          "prompt": "Develop without hurry.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3",
            "g8f6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A knight comes out first.",
          "explain": "A solid development; Black has no problems."
        },
        {
          "type": "choose",
          "prompt": "Why does ...c6 help Black?",
          "options": [
            "It supports d5 without blocking the bishop",
            "It attacks c4",
            "It prepares castling"
          ],
          "answer": 0,
          "explain": "A pawn on e6 would block the c8 bishop. A pawn on c6 does not.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3"
        }
      ]
    },
    {
      "id": "c5s4l5",
      "title": "The London System",
      "goal": "A simple setup for White",
      "steps": [
        {
          "type": "move",
          "text": "Put the dark bishop on f4 before playing e3. Then it is not shut in.",
          "prompt": "Play the London: Bf4 and e3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4",
            "d7d5",
            "c1f4",
            "g8f6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "d4, Bf4, then e3.",
          "explain": "Bf4 develops outside the pawn chain, and e3 supports d4. Solid and simple."
        },
        {
          "type": "move",
          "text": "Now a knight and a plan: Nf3, Bg3 and Nbd2.",
          "prompt": "Build the London setup.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4",
          "line": [
            "g1f3",
            "f8d6",
            "f4g3",
            "e8g8",
            "b1d2"
          ],
          "check": "legal",
          "hint": "A knight comes out to f3.",
          "explain": "The bishop retreats to g3 to avoid trades. The pieces are all developed."
        },
        {
          "type": "move",
          "text": "The final touch: c3, then Bd3.",
          "prompt": "Support the centre with c3.",
          "fen": "rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/4PNB1/PPPN1PPP/R2QKB1R w KQ - 0 7",
          "line": [
            "c2c3",
            "b8c6",
            "f1d3"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4.",
          "explain": "c3 gives a strong base. Black has equal play."
        },
        {
          "type": "squares",
          "text": "The bishop on f4 is outside the pawn chain. Where can it go?",
          "prompt": "Tap every square the bishop on f4 can move to.",
          "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3",
          "targets": [
            "e5",
            "d6",
            "c7",
            "g5",
            "h6",
            "g3",
            "e3",
            "d2",
            "c1"
          ],
          "rule": "moves:f4",
          "explain": "It reaches e5, d6, c7 on one diagonal and g5, h6, g3, e3, d2, c1 on the other. A very active piece."
        },
        {
          "type": "move",
          "text": "When you play Black against the London, strike with ...c5 right away.",
          "prompt": "Meet Bf4 with ...c5.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
          "line": [
            "c7c5",
            "e2e3",
            "b8c6"
          ],
          "check": "legal",
          "hint": "Hit the d4 pawn.",
          "explain": "...c5 attacks d4 and the bishop is not much use. A good reply to the London.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Play the London against the King's Indian setup too.",
          "prompt": "Answer 1...Nf6 with 2.Bf4.",
          "fen": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
          "line": [
            "c1f4",
            "e7e6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "The bishop goes out.",
          "explain": "The same setup works against almost anything."
        },
        {
          "type": "choose",
          "prompt": "Why play Bf4 before e3?",
          "options": [
            "The pawn on e3 would trap the bishop behind it",
            "It threatens mate",
            "The bishop attacks d5"
          ],
          "answer": 0,
          "explain": "After e3 the dark bishop cannot get past its own pawn. Develop it first.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2"
        }
      ]
    },
    {
      "id": "c5s4l6",
      "title": "Indian defences",
      "goal": "Let White take the centre, then attack it",
      "steps": [
        {
          "type": "move",
          "text": "The King's Indian: Black lets White build a big centre, then attacks it.",
          "prompt": "Play ...Nf6, ...g6 and ...Bg7.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "g8f6",
            "c2c4",
            "g7g6",
            "b1c3",
            "f8g7"
          ],
          "check": "legal",
          "hint": "Knight first, then the pawn, then the bishop.",
          "explain": "...g6 and ...Bg7 make a fianchetto. The bishop eyes the centre from far away.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White takes the centre with e4, d6 and a quick development.",
          "prompt": "Build the big centre.",
          "fen": "rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "e2e4",
            "d7d6",
            "g1f3",
            "e8g8",
            "f1e2"
          ],
          "check": "legal",
          "hint": "A pawn move occupies the centre.",
          "explain": "White gets the space. Black waits for the right moment to strike."
        },
        {
          "type": "move",
          "text": "Now strike the centre with ...e5.",
          "prompt": "Attack White's centre with ...e5.",
          "fen": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6",
          "line": [
            "e7e5"
          ],
          "check": "legal",
          "hint": "A pawn move challenges d4.",
          "explain": "...e5 is the key break of the King's Indian. Black fights for the centre.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "The Queen's Indian: control e4 with the bishop on b7.",
          "prompt": "Play ...e6, ...b6 and ...Bb7.",
          "fen": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "e7e6",
            "g1f3",
            "b7b6",
            "g2g3",
            "c8b7"
          ],
          "check": "legal",
          "hint": "Play e6 first, then b6.",
          "explain": "The bishop on b7 pressures e4 and the long diagonal.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "text": "The bishop on b7 looks down the long diagonal. Tap what it attacks.",
          "prompt": "Tap every square the bishop on b7 attacks.",
          "fen": "rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq - 1 5",
          "targets": [
            "c8",
            "c6",
            "d5",
            "e4",
            "f3",
            "a8",
            "a6"
          ],
          "rule": "attacks:b7",
          "explain": "It attacks a8, c8, a6, c6, d5, e4 and f3, where White's knight stands. The long diagonal is all its."
        },
        {
          "type": "move",
          "text": "White also fianchettos. The bishop covers the long diagonal.",
          "prompt": "Fianchetto with Bg2.",
          "fen": "rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq - 1 5",
          "line": [
            "f1g2",
            "f8e7",
            "e1g1"
          ],
          "check": "legal",
          "hint": "A bishop goes to g2.",
          "explain": "Bg2 and castling are normal. The bishops face each other on the long diagonal."
        },
        {
          "type": "choose",
          "prompt": "What is the idea of the Indian defences?",
          "options": [
            "Ignore the centre forever",
            "Let White build a centre, then attack it later",
            "Trade queens at once"
          ],
          "answer": 1,
          "explain": "The 'hypermodern' idea: control the centre from a distance and strike at it later."
        }
      ]
    }
  ]
};
