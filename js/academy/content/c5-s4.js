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
          "say": "White to play. Offer the Queen's Gambit: d4, then c4.",
          "text": "Start with the d-pawn, then offer the c-pawn. This is the Queen's Gambit: the c-pawn attacks d5.",
          "prompt": "Play 1.d4 d5 2.c4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4",
            "d7d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "Push d4, then c4.",
          "explain": "2.c4 attacks the d5 pawn and tries to pull it away from the centre.",
          "done": "Yes! c4 attacks d5 and tries to pull Black's centre pawn away."
        },
        {
          "type": "squares",
          "say": "Tap the two squares the c4 pawn attacks.",
          "text": "The pawn on c4 attacks d5. Check which squares it controls.",
          "prompt": "Tap the squares the c4 pawn attacks.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "targets": [
            "b5",
            "d5"
          ],
          "rule": "attacks:c4",
          "explain": "It attacks b5 and d5. Attacking d5 is the whole point of the gambit: it tries to pull Black's centre pawn away.",
          "done": "Right. b5 and d5. Hitting d5 is the whole point of the gambit."
        },
        {
          "type": "move",
          "say": "Black to play. Accept the offered pawn: take on c4.",
          "text": "Black can take the pawn. White will win it back, so it is not a real gambit.",
          "prompt": "Take the pawn with ...dxc4.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "d5c4",
            "g1f3",
            "g8f6",
            "e2e3",
            "e7e6"
          ],
          "check": "legal",
          "hint": "The d-pawn captures the c-pawn.",
          "explain": "After ...dxc4 White plays e3 and Bxc4, and the pawn comes back with a lead in the centre.",
          "done": "Exactly. But White wins it back with e3 and Bxc4, so it is hardly a real gambit."
        },
        {
          "type": "move",
          "say": "White to play. Win the pawn back with Bxc4.",
          "text": "White takes the pawn back with the bishop: it was never really lost.",
          "prompt": "Win the pawn back with Bxc4.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R w KQkq - 0 5",
          "line": [
            "f1c4",
            "c7c5",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture on c4 with the bishop.",
          "explain": "Bxc4 regains the pawn and leaves White with the bigger centre. Black gets an easy, free game.",
          "done": "That's it. Bxc4 regains the pawn and leaves White with the bigger centre."
        },
        {
          "type": "move",
          "say": "Black to play. Decline the gambit: defend d5 with ...e6.",
          "text": "Black can also decline and defend d5 with ...e6.",
          "prompt": "Decline the gambit with ...e6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "e7e6",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Protect d5 with a pawn move.",
          "explain": "...e6 is the Queen's Gambit Declined: solid, with a big centre.",
          "done": "Nice. This is the Queen's Gambit Declined: solid, with a big centre."
        },
        {
          "type": "move",
          "say": "Black to play. Support d5 with ...c6: the Slav.",
          "text": "Or support d5 with ...c6, the Slav.",
          "prompt": "Play the Slav: ...c6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "c7c6",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Support d5 with another pawn.",
          "explain": "...c6 holds d5 and keeps the bishop on c8 free.",
          "done": "Right. ...c6 holds d5 and keeps the c8 bishop free."
        },
        {
          "type": "move",
          "say": "Black took on c4. Prepare to win the pawn back: play e3.",
          "prompt": "Get ready to win the pawn back.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "e2e3"
          ],
          "alt": [
            "g1f3"
          ],
          "hint": "A pawn move opens the bishop on f1.",
          "explain": "After 2...dxc4 White usually recovers the pawn with e3 and Bxc4, or with Nf3 and e3. That is why it is a safe, popular opening.",
          "done": "Yes! e3 and Bxc4 recover the pawn. This gambit is rarely a real sacrifice."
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
          "say": "Black to play. Decline with ...e6, ...Nf6, then ...Be7.",
          "text": "The Queen's Gambit Declined: develop with ...e6, ...Nf6 and ...Be7. White pins the knight, and ...Be7 breaks the pin.",
          "prompt": "Play the QGD: ...e6, ...Nf6, ...Be7.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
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
          "done": "Yes! A solid centre, and ...Be7 breaks the pin on the knight."
        },
        {
          "type": "move",
          "say": "White to play. Open the bishop with e3, then bring out Nf3.",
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
          "explain": "e3 opens the bishop on f1 and supports the centre.",
          "done": "Right. e3 opens the f1 bishop and supports the centre."
        },
        {
          "type": "move",
          "say": "Black to play. Free the trapped c8 bishop with ...b6.",
          "text": "Black's problem is the bishop on c8. Free it with ...b6 and ...Bb7. This setup is called the Tartakower System.",
          "prompt": "Free the light bishop: ...b6.",
          "fen": "rnbq1rk1/ppp1bpp1/4pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R b KQ - 1 7",
          "orientation": "b",
          "line": [
            "b7b6",
            "c4d5",
            "f6d5"
          ],
          "check": "legal",
          "hint": "The b-pawn moves one square to open b7.",
          "explain": "...b6 and ...Bb7 solve the bad bishop. This is the Tartakower System.",
          "done": "Yes! ...b6 and ...Bb7 solve the problem bishop. This is the Tartakower System."
        },
        {
          "type": "squares",
          "say": "Tap the squares the bishop on c8 can move to.",
          "text": "After ...b6 the bishop on c8 is no longer locked in. Tap its squares.",
          "prompt": "Tap the squares the bishop on c8 can move to.",
          "fen": "rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 8",
          "targets": [
            "d7",
            "b7",
            "a6"
          ],
          "rule": "moves:c8",
          "explain": "After ...b6 it can go to b7 and a6, as well as d7. The long diagonal is open.",
          "done": "Spot on. After ...b6 it reaches b7, a6 and d7. The long diagonal is open."
        },
        {
          "type": "move",
          "say": "White to play. Exchange on d5 with the c-pawn.",
          "text": "White tries the Exchange Variation: take on d5 with the c-pawn.",
          "prompt": "Exchange on d5.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "c4d5",
            "e6d5",
            "c1g5"
          ],
          "check": "legal",
          "hint": "Take the pawn with the c-pawn.",
          "explain": "After cxd5 exd5 the pawn structure is clear. White has a minority attack on the queenside.",
          "done": "Right. After cxd5 exd5 the pawn structure is clear. White can attack on the queenside."
        },
        {
          "type": "move",
          "say": "White to play. Take on d5, then capture the bishop on e7.",
          "text": "Trade a pair of pieces to ease the cramped position: take on d5, then take the bishop on e7.",
          "prompt": "Open the c-file and the bishop.",
          "fen": "rnbq1rk1/p1p1bpp1/1p2pn1p/3p4/2PP3B/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 8",
          "line": [
            "c4d5",
            "f6d5",
            "h4e7"
          ],
          "check": "legal",
          "hint": "Take on d5 with the pawn.",
          "explain": "cxd5 Nxd5 Bxe7 Qxe7 trades pieces, which eases Black's cramped position.",
          "done": "Exactly. These trades are the cure for Black's cramped position."
        },
        {
          "type": "squares",
          "say": "Tap the two pawns that box in the c8 bishop.",
          "prompt": "Tap the two pawns that box in the c8 bishop.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "targets": [
            "b7",
            "e6"
          ],
          "marks": {
            "squares": [
              {
                "sq": "c8",
                "color": "blue"
              }
            ]
          },
          "orientation": "b",
          "explain": "The c8 bishop is buried behind b7 and e6. Black frees it with ...b6 or ...dxc4, or trades pieces.",
          "done": "Yes! b7 and e6 lock it in. Black frees it with ...b6, ...dxc4 or trades."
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
          "say": "Black to play. Accept the gambit: take on c4.",
          "text": "Take the pawn, but do not try to hold it. Give it back later for development.",
          "prompt": "Accept the gambit: ...dxc4.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "d5c4",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Capture the pawn.",
          "explain": "...dxc4 releases the tension. Black plans ...e6 and ...c5 to free the game.",
          "done": "Yes! Take the pawn, but don't hold it. Plan ...e6 and ...c5 to free the game."
        },
        {
          "type": "move",
          "say": "White to play. Open the bishop with e3, then take the pawn back.",
          "text": "White plays e3 to open the bishop, then takes the pawn back.",
          "prompt": "Open the bishop, then take back.",
          "fen": "rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
          "line": [
            "e2e3",
            "e7e6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "e3 releases the bishop.",
          "explain": "After e3 e6 Bxc4 White has the centre and Black has a flexible position.",
          "done": "Right. After e3 e6 Bxc4 White has the centre, Black a flexible position."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on c4 attacks.",
          "text": "The bishop on c4 aims at Black's kingside. Check which squares it attacks.",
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
          "explain": "It attacks d5, e6, b5, a6, d3, e2, f1, b3 and a2. The diagonal toward e6 is the most useful.",
          "done": "Exactly. The diagonal toward e6 is the most useful."
        },
        {
          "type": "move",
          "say": "Black to play. Strike the centre with ...c5.",
          "text": "Black strikes at once with ...c5 to break up the centre.",
          "prompt": "Strike with ...c5.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/8/2BP4/4PN2/PP3PPP/RNBQK2R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "c7c5",
            "e1g1",
            "a7a6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks d4.",
          "explain": "...c5 and ...a6 are the standard QGA plan: ...b5 gains space and chases the bishop.",
          "done": "That's it. ...c5 and ...a6 prepare ...b5, gaining space and chasing the bishop."
        },
        {
          "type": "move",
          "say": "White to play. Support the centre with Qe2.",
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
          "explain": "Qe2 supports the centre, and Bb3 retreats the bishop. Both sides are equal.",
          "done": "Spot on. Qe2 supports the centre, then Bb3 retreats the bishop. An equal game."
        },
        {
          "type": "move",
          "say": "White to play. Win the pawn back at once with e3.",
          "text": "Alternatively, play 3.e3 at once and take the pawn back with the bishop.",
          "prompt": "Win back the pawn with e3.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "e2e3",
            "g8f6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "3.e3 followed by Bxc4 is the simplest way to regain the pawn.",
          "done": "Right. e3 and Bxc4 is the simplest way to regain the pawn."
        },
        {
          "type": "move",
          "say": "Black to play. Don't cling to the pawn. Develop: ...Nf6.",
          "prompt": "Develop instead of holding the pawn.",
          "fen": "rnbqkbnr/ppp1pppp/8/8/2pP4/4P3/PP3PPP/RNBQKBNR b KQkq - 0 3",
          "line": [
            "g8f6"
          ],
          "orientation": "b",
          "hint": "The knight on g8 jumps to f6.",
          "explain": "Black's plan is to give the pawn back at the right moment and get a healthy, free game, not to keep the pawn at all costs.",
          "done": "Yes! Black returns the pawn at the right moment and finishes development."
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
          "say": "Black to play. Support d5 with ...c6: the Slav.",
          "text": "The Slav: ...c6 supports d5 and keeps the bishop on c8 free to move.",
          "prompt": "Play the Slav.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "c7c6",
            "g1f3",
            "g8f6",
            "b1c3",
            "d5c4"
          ],
          "check": "legal",
          "hint": "A pawn move supports d5.",
          "explain": "...c6 holds d5, and after ...dxc4 the bishop comes out to f5 instead of being locked in.",
          "done": "Yes! ...c6 holds d5, and after ...dxc4 the bishop slides out to f5."
        },
        {
          "type": "move",
          "say": "White to play. Stop ...b5 with a4, so c4 can be won back.",
          "text": "White stops ...b5 with a4 so the pawn on c4 can be recovered. Black's bishop then goes out.",
          "prompt": "Stop ...b5 with a4.",
          "fen": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5",
          "line": [
            "a2a4",
            "c8f5",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A rook-pawn move guards b5.",
          "explain": "a4 prevents ...b5 and the bishop develops to f5.",
          "done": "Right. a4 stops ...b5, and Black's bishop develops to f5."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on f5 attacks.",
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
          "explain": "It attacks e4, d3, c2 and b1 on one diagonal, and g4, h3, g6, h7, e6, d7 and c8 on the others. Its long diagonal toward b1 is the point.",
          "done": "Nice one. Its long diagonal toward b1 is the point."
        },
        {
          "type": "move",
          "say": "Black to play. Open the f8 bishop with ...e6.",
          "text": "Black completes the set with ...e6 and then the bishop to b4.",
          "prompt": "Develop with ...e6.",
          "fen": "rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R b KQkq - 0 6",
          "orientation": "b",
          "line": [
            "e7e6",
            "f1c4",
            "f8b4"
          ],
          "check": "legal",
          "hint": "A pawn move opens the f8 bishop.",
          "explain": "...e6 opens the f8 bishop. A comfortable position for Black.",
          "done": "Exactly. ...e6 frees the other bishop too. Comfortable for Black."
        },
        {
          "type": "move",
          "say": "White to play. Bring the knight to c3.",
          "text": "White can also play more quietly with the Semi-Slav: Nc3, then e3.",
          "prompt": "Answer ...Nf6 with Nc3.",
          "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
          "line": [
            "b1c3",
            "e7e6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A knight move defends d5.",
          "explain": "Nc3 e6 e3 is the Semi-Slav, full of fighting chances.",
          "done": "Yes! Nc3 e6 e3 is the Semi-Slav, full of fighting chances."
        },
        {
          "type": "move",
          "say": "White to play. Develop without hurry: Nc3, then e3.",
          "text": "A quiet way to meet the Slav is Nc3 and e3: develop without hurry.",
          "prompt": "Develop without hurry.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3",
            "g8f6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "A knight comes out first.",
          "explain": "A solid development; Black has no problems.",
          "done": "Right. Solid development, and Black has no problems."
        },
        {
          "type": "squares",
          "say": "The c6 pawn guards d5. Tap the bishop it leaves free.",
          "prompt": "Tap the bishop that ...c6 leaves free.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "targets": [
            "c8"
          ],
          "marks": {
            "squares": [
              {
                "sq": "c6",
                "color": "blue"
              }
            ]
          },
          "orientation": "b",
          "explain": "A pawn on e6 would block the c8 bishop. A pawn on c6 does not.",
          "done": "Spot on. A pawn on c6 supports d5 without blocking the c8 bishop, unlike ...e6."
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
          "say": "White to play. Bishop to f4 first, then e3.",
          "text": "Put the dark bishop on f4 before playing e3. Then it is not shut in behind its own pawn.",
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
          "explain": "Bf4 develops outside the pawn chain, and e3 supports d4. Solid and simple.",
          "done": "Yes! Bf4 develops outside the pawn chain, and e3 supports d4. Solid and simple."
        },
        {
          "type": "move",
          "say": "White to play. Nf3, tuck the bishop on g3, then Nbd2.",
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
          "explain": "The bishop retreats to g3 to avoid trades. The pieces are all developed.",
          "done": "Right. The bishop retreats to g3 to avoid trades. All pieces are developed."
        },
        {
          "type": "move",
          "say": "White to play. Give d4 a base: c3, then Bd3.",
          "text": "The final touch: c3 gives the d4 pawn a strong base, then Bd3.",
          "prompt": "Support the centre with c3.",
          "fen": "rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/4PNB1/PPPN1PPP/R2QKB1R w KQ - 0 7",
          "line": [
            "c2c3",
            "b8c6",
            "f1d3"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4.",
          "explain": "c3 gives a strong base. Black has equal play.",
          "done": "Spot on. c3 is the strong base. Equal play."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on f4 can move to.",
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
          "explain": "It reaches e5, d6, c7 on one diagonal and g5, h6, g3, e3, d2, c1 on the other. A very active piece.",
          "done": "Exactly. Outside the pawn chain, it is a very active piece."
        },
        {
          "type": "move",
          "say": "Black to play. Hit d4 right away: ...c5.",
          "text": "When you play Black against the London, strike with ...c5 right away.",
          "prompt": "Meet Bf4 with ...c5.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "c7c5",
            "e2e3",
            "b8c6"
          ],
          "check": "legal",
          "hint": "Hit the d4 pawn.",
          "explain": "...c5 attacks d4 and the bishop is not much use. A good reply to the London.",
          "done": "That's it. ...c5 attacks d4, and the bishop on f4 is not much use."
        },
        {
          "type": "move",
          "say": "White to play. Same setup against ...Nf6: Bf4, then e3.",
          "text": "Against 1...Nf6 the same bishop move works: Bf4 first, e3 after.",
          "prompt": "Answer 1...Nf6 with 2.Bf4.",
          "fen": "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
          "line": [
            "c1f4",
            "e7e6",
            "e2e3"
          ],
          "check": "legal",
          "hint": "The bishop goes out.",
          "explain": "The same setup works against almost anything.",
          "done": "Right. The same setup works against almost anything."
        },
        {
          "type": "move",
          "say": "Bishop out before e3, or it gets shut in.",
          "prompt": "Develop the dark bishop before e3.",
          "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "c1f4"
          ],
          "hint": "The bishop on c1 goes out to f4.",
          "explain": "After e3 the dark bishop cannot get past its own pawn. Develop it first, then play e3.",
          "done": "Yes! After e3 the dark bishop cannot get past its own pawn. Develop it first."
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
          "say": "Black to play. Nf6, g6, then Bg7: the King's Indian.",
          "text": "The King's Indian: Black lets White build a big centre, then attacks it. Start with the knight, the g-pawn and the bishop.",
          "prompt": "Play ...Nf6, ...g6 and ...Bg7.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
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
          "done": "Yes! The bishop on g7 eyes the centre from afar. This setup is called a fianchetto."
        },
        {
          "type": "move",
          "say": "White to play. Take the centre: e4, then Nf3 and Be2.",
          "text": "White takes the centre with e4. Black plays ...d6 and gets ready to castle.",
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
          "explain": "White gets the space. Black waits for the right moment to strike.",
          "done": "Right. White gets the space. Black waits for the right moment to strike."
        },
        {
          "type": "move",
          "say": "Black to play. Attack White's centre: ...e5.",
          "text": "Now strike the centre with ...e5.",
          "prompt": "Attack White's centre with ...e5.",
          "fen": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6",
          "orientation": "b",
          "line": [
            "e7e5"
          ],
          "check": "legal",
          "hint": "A pawn move challenges d4.",
          "explain": "...e5 is the key break of the King's Indian. Black fights for the centre.",
          "done": "That's it. ...e5 is the key break of the King's Indian."
        },
        {
          "type": "move",
          "say": "Black to play. Queen's Indian: ...e6, ...b6, then Bb7.",
          "text": "The Queen's Indian: control e4 from afar with the bishop on b7.",
          "prompt": "Play ...e6, ...b6 and ...Bb7.",
          "fen": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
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
          "done": "Yes! The bishop on b7 pressures e4 along the long diagonal."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on b7 attacks.",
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
          "explain": "It attacks a8, c8, a6, c6, d5, e4 and f3, where White's knight stands. The long diagonal is all its.",
          "done": "Spot on. It even hits White's knight on f3."
        },
        {
          "type": "move",
          "say": "White to play. Fianchetto: bishop to g2, then castle.",
          "text": "White also fianchettos. The bishop on g2 covers the long diagonal.",
          "prompt": "Fianchetto with Bg2.",
          "fen": "rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R w KQkq - 1 5",
          "line": [
            "f1g2",
            "f8e7",
            "e1g1"
          ],
          "check": "legal",
          "hint": "A bishop goes to g2.",
          "explain": "Bg2 and castling are normal. The bishops face each other on the long diagonal.",
          "done": "Exactly. The two bishops face each other on the long diagonal."
        },
        {
          "type": "move",
          "say": "Let White build the centre, then hit it: ...d5.",
          "prompt": "Strike at White's centre with a pawn.",
          "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 2 3",
          "line": [
            "d7d5"
          ],
          "orientation": "b",
          "hint": "Push the d-pawn two squares.",
          "explain": "The Indian defences let White build a centre, then attack it with pawn breaks and long-range bishops. This is the hypermodern idea.",
          "done": "Yes! Black lets White take the centre, then attacks it. Control from afar, strike later."
        }
      ]
    }
  ]
};
