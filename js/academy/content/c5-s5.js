// Chapter 5, section 5: Other first moves.
export default {
  "id": "c5s5",
  "title": "Other first moves",
  "blurb": "English, Reti, KIA, Dutch, repertoire.",
  "lessons": [
    {
      "id": "c5s5l1",
      "title": "The English Opening",
      "goal": "Start with 1.c4",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Start with the flank pawn: 1.c4.",
          "text": "Start with the flank pawn. From c4 it controls d5 without committing the centre pawns.",
          "prompt": "Play the English: 1.c4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "c2c4",
            "e7e5",
            "b1c3",
            "g8f6",
            "g1f3"
          ],
          "check": "legal",
          "hint": "Move the c-pawn two squares first.",
          "explain": "1.c4 fights for d5 without committing the centre pawns. It is flexible.",
          "done": "Yes! c4 fights for d5 without committing the centre pawns. Flexible."
        },
        {
          "type": "squares",
          "say": "Tap the two squares the c4 pawn attacks.",
          "text": "Even from the flank, the c4 pawn watches the centre.",
          "prompt": "Tap the squares the c4 pawn attacks.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "b5",
            "d5"
          ],
          "rule": "attacks:c4",
          "explain": "It attacks b5 and d5. It is a quiet but strong start.",
          "done": "Right. b5 and d5. Quiet, but it watches the centre."
        },
        {
          "type": "move",
          "say": "White to play. Play g3 and aim the bishop at the centre.",
          "text": "Black's ...e5 makes this look like a Sicilian with the colours reversed. Play g3 and fianchetto the bishop.",
          "prompt": "Play g3 and prepare Bg2.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 4 4",
          "line": [
            "g2g3",
            "d7d5",
            "c4d5"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "g3 and Bg2 aim the bishop at the centre and the queenside.",
          "done": "Nice. g3 and Bg2 aim the bishop at the centre and the queenside."
        },
        {
          "type": "move",
          "say": "Black to play. Recapture on d5 with the knight.",
          "text": "Black takes on d5 with the knight. Now White develops the bishop.",
          "prompt": "Recapture on d5.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp3/8/2N2NP1/PP1PPP1P/R1BQKB1R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "f6d5",
            "f1g2",
            "d5b6"
          ],
          "check": "legal",
          "hint": "Take with the knight.",
          "explain": "...Nxd5 and then ...Nb6 keeps the pieces active.",
          "done": "Exactly. ...Nxd5 and then ...Nb6 keeps the pieces active."
        },
        {
          "type": "move",
          "say": "Black to play. Mirror White's pawn: ...c5.",
          "text": "Black can answer 1.c4 with a mirror: ...c5.",
          "prompt": "Play the Symmetrical English.",
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "c7c5",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Copy White's pawn.",
          "explain": "A quiet, balanced game. Both sides develop knights first.",
          "done": "That's it. Quiet and balanced. Both sides develop their knights first."
        },
        {
          "type": "move",
          "say": "Black to play. Fight for the centre with ...e5.",
          "text": "Or fight for the centre with ...e5.",
          "prompt": "Answer 1.c4 with ...e5.",
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e5",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A centre pawn move.",
          "explain": "...e5 claims the centre. White's c4 pawn has no central pawn to attack, so White develops and plays g3.",
          "done": "Spot on. ...e5 claims the centre. White develops and plays g3."
        },
        {
          "type": "move",
          "say": "This is a Sicilian with colours reversed. Develop: Nc3.",
          "prompt": "Develop the queen's knight.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "b1c3"
          ],
          "alt": [
            "g1f3",
            "g2g3"
          ],
          "hint": "The knight on b1 jumps to c3.",
          "explain": "After 1.c4 e5 White's c-pawn mirrors Black's c5 against 1.e4: a Sicilian with colours reversed, and White has an extra move.",
          "done": "Yes! White has the Sicilian's pawn structure, plus an extra move."
        }
      ]
    },
    {
      "id": "c5s5l2",
      "title": "The Reti Opening",
      "goal": "Control the centre from a distance",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Knight first: 1.Nf3, then 2.c4.",
          "text": "Start with the knight. Keep pawn moves flexible and see what Black does.",
          "prompt": "Play 1.Nf3 and 2.c4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "g1f3",
            "d7d5",
            "c2c4",
            "e7e6",
            "g2g3"
          ],
          "check": "legal",
          "hint": "Knight first, then the c-pawn.",
          "explain": "1.Nf3 develops a piece, controls e5 and d4. White may transpose into many openings.",
          "done": "Yes! Nf3 develops and controls e5 and d4. White can steer into many openings."
        },
        {
          "type": "move",
          "say": "Black to play. Develop the knight and bishop: Nf6, then Be7.",
          "text": "Black continues to develop sensibly: knight, then bishop, ready to castle.",
          "prompt": "Develop the knight and the bishop.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R b KQkq - 0 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "f1g2",
            "f8e7"
          ],
          "check": "legal",
          "hint": "Knight first.",
          "explain": "...Nf6 and ...Be7 get ready to castle.",
          "done": "Right. Both pieces are out and Black is ready to castle."
        },
        {
          "type": "move",
          "say": "White to play. Castle, then b3 to prepare a second bishop.",
          "text": "White also fianchettos and castles. Castle first, then b3 prepares a second bishop.",
          "prompt": "Castle and play b3.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R w KQkq - 3 5",
          "line": [
            "e1g1",
            "e8g8",
            "b2b3"
          ],
          "check": "legal",
          "hint": "Castle kingside.",
          "explain": "A flexible, hypermodern setup: control the centre with pieces.",
          "done": "Exactly. White controls the centre with pieces from far away, not with pawns."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on g2 attacks.",
          "text": "The bishop on g2 targets the long diagonal. Tap what it attacks.",
          "prompt": "Tap every square the bishop on g2 attacks.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R b KQkq - 2 4",
          "targets": [
            "h3",
            "h1",
            "f3",
            "f1"
          ],
          "rule": "attacks:g2",
          "explain": "f1, h1, h3 and f3 (its own knight). It aims along the diagonal once the knight moves.",
          "done": "Right. f1, h1, h3 and its own knight on f3. The diagonal opens when the knight moves."
        },
        {
          "type": "move",
          "say": "White to play. Meet 1...d5 quietly: g3, then Bg2.",
          "text": "Meet 1...d5 with a quiet fianchetto.",
          "prompt": "Play g3 and Bg2.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 2",
          "line": [
            "g2g3",
            "g8f6",
            "f1g2"
          ],
          "check": "legal",
          "hint": "A pawn move opens g2.",
          "explain": "The bishop on g2 pressures d5 from afar.",
          "done": "Spot on. The bishop on g2 pressures d5 from afar."
        },
        {
          "type": "move",
          "say": "Black to play. Answer 1.Nf3 with ...Nf6, then ...g6.",
          "text": "As Black, set up with ...g6 and ...Bg7.",
          "prompt": "Answer 1.Nf3 with ...Nf6.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1",
          "orientation": "b",
          "line": [
            "g8f6",
            "g2g3",
            "g7g6"
          ],
          "check": "legal",
          "hint": "The knight copies White.",
          "explain": "A solid symmetric setup.",
          "done": "Right. A solid, symmetrical setup."
        },
        {
          "type": "move",
          "say": "White to play. Hit the centre from the side: 2.c4.",
          "prompt": "Control the centre from a distance.",
          "fen": "rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 2 2",
          "line": [
            "c2c4"
          ],
          "hint": "Push the c-pawn two squares.",
          "explain": "1.Nf3 and 2.c4 control the centre from a distance. You decide on the pawn structure later.",
          "done": "Yes! Nf3 and c4 control the centre from a distance. Pawn structure comes later."
        }
      ]
    },
    {
      "id": "c5s5l3",
      "title": "The King's Indian Attack",
      "goal": "One setup against almost everything",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Start the system: Nf3, g3, Bg2.",
          "text": "A system: Nf3, g3, Bg2, castle, d3, Nbd2, e4. Start with the first three moves.",
          "prompt": "Play Nf3, g3 and Bg2.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "g1f3",
            "d7d5",
            "g2g3",
            "g8f6",
            "f1g2"
          ],
          "check": "legal",
          "hint": "Nf3, g3, Bg2.",
          "explain": "The bishop on g2 and the knight on f3 are the base of the system.",
          "done": "Yes! The knight on f3 and the bishop on g2 are the base of the system."
        },
        {
          "type": "move",
          "say": "White to play. Castle, then d3 and Nbd2.",
          "text": "Castle and build the centre with d3 and Nbd2.",
          "prompt": "Castle, d3, Nbd2.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQK2R w KQkq - 0 4",
          "line": [
            "e1g1",
            "f8e7",
            "d2d3",
            "e8g8",
            "b1d2"
          ],
          "check": "legal",
          "hint": "Castle kingside first.",
          "explain": "Now e4 is next. You do not need to learn many lines.",
          "done": "Right. Next comes e4. You don't need to learn many lines."
        },
        {
          "type": "move",
          "say": "White to play. Push e4 and bring the rook to e1.",
          "text": "The plan is the e4 break in the centre. Push it, and the rook comes to e1.",
          "prompt": "Push e4.",
          "fen": "rnbq1rk1/pp2bppp/4pn2/2pp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w - - 0 7",
          "line": [
            "e2e4",
            "b8c6",
            "f1e1"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "e4 builds the pawn centre. Then the rook goes to e1.",
          "done": "Exactly. e4 builds the pawn centre, and the rook joins on e1."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on b1 can jump to.",
          "text": "The queen's knight is heading for d2. Where can it go from b1?",
          "prompt": "Tap every square the knight on b1 can move to.",
          "fen": "rnbq1rk1/ppp1bppp/4pn2/3p4/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w - - 1 6",
          "targets": [
            "a3",
            "c3",
            "d2"
          ],
          "rule": "moves:b1",
          "explain": "a3, c3 and d2. Nbd2 supports e4.",
          "done": "Right. a3, c3 and d2. Nbd2 is the plan, supporting e4."
        },
        {
          "type": "move",
          "say": "White to play. Same setup against 1...e6: d3, then Nd2.",
          "text": "The same setup works against 1.e4 e6: play d3, then Nd2.",
          "prompt": "Play d3 and Nd2.",
          "fen": "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "d2d3",
            "d7d5",
            "b1d2"
          ],
          "check": "legal",
          "hint": "A quiet pawn move.",
          "explain": "Whatever Black does, you play the same moves.",
          "done": "That's it. Whatever Black does, you build the same setup."
        },
        {
          "type": "move",
          "say": "White to play. Bring out the king's knight, then g3.",
          "text": "Continue with the king's knight and g3: same setup, castle next.",
          "prompt": "Develop the king's knight.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/4P3/3P4/PPPN1PPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "g1f3",
            "c7c5",
            "g2g3"
          ],
          "check": "legal",
          "hint": "The other knight goes to f3.",
          "explain": "Same setup. Castle next.",
          "done": "Right. Same setup again. Castle next."
        },
        {
          "type": "move",
          "say": "Black plays ...d5. Keep your setup: g3.",
          "prompt": "Keep the same setup: play g3.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 2",
          "line": [
            "g2g3"
          ],
          "hint": "A pawn move opens the bishop on f1.",
          "explain": "You play Nf3, g3, Bg2, O-O, d3, Nbd2, e4 almost regardless of what Black does, so there is little to memorise.",
          "done": "Yes! Whatever Black does, the plan stays: Nf3, g3, Bg2, castle, d3, Nbd2, e4."
        }
      ]
    },
    {
      "id": "c5s5l4",
      "title": "The Dutch Defence",
      "goal": "Meet 1.d4 with ...f5",
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Meet 1.d4 with ...f5, controlling e4.",
          "text": "The Dutch: ...f5 controls e4 and fights for the centre.",
          "prompt": "Answer 1.d4 with ...f5.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "f7f5",
            "g2g3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks e4.",
          "explain": "...f5 controls e4. It is a bold, ambitious defence.",
          "done": "Yes! ...f5 grabs e4. This is the Dutch, a bold, ambitious defence."
        },
        {
          "type": "squares",
          "say": "Tap the two squares the f5 pawn attacks.",
          "text": "The f5 pawn controls key squares. Which ones?",
          "prompt": "Tap the squares the f5 pawn attacks.",
          "fen": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "e4",
            "g4"
          ],
          "rule": "attacks:f5",
          "explain": "It attacks e4 and g4. That stops White's pieces from landing there.",
          "done": "Right. e4 and g4. White's pieces can't land there."
        },
        {
          "type": "move",
          "say": "Black to play. Build the Stonewall: ...e6 and ...d5.",
          "text": "Black can build the Stonewall with ...e6 and ...d5.",
          "prompt": "Play ...e6 and ...d5.",
          "fen": "rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR b KQkq - 2 3",
          "orientation": "b",
          "line": [
            "e7e6",
            "g1f3",
            "d7d5"
          ],
          "check": "legal",
          "hint": "A pawn move supports the structure.",
          "explain": "A solid wall of pawns: c6, d5, e6, f5.",
          "done": "Nice. A wall of pawns on d5, e6 and f5. Solid, if a little cramped."
        },
        {
          "type": "move",
          "say": "White to play. Finish development: castle, then c4.",
          "text": "White completes development: castle, then c4.",
          "prompt": "Castle and play c4.",
          "fen": "rnbqkb1r/ppp3pp/4pn2/3p1p2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq - 0 5",
          "line": [
            "e1g1",
            "f8d6",
            "c2c4"
          ],
          "check": "legal",
          "hint": "Castle kingside.",
          "explain": "White gets a pleasant position. Black's light-squared bishop on c8 is hemmed in by the pawns.",
          "done": "Right. White is comfortable, and Black's c8 bishop is hemmed in by its own pawns."
        },
        {
          "type": "move",
          "say": "Black to play. Try the Leningrad: ...g6 and ...Bg7.",
          "text": "The Leningrad: ...g6 and ...Bg7 instead of the Stonewall.",
          "prompt": "Fianchetto with ...g6.",
          "fen": "rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR b KQkq - 2 3",
          "orientation": "b",
          "line": [
            "g7g6",
            "g1f3",
            "f8g7"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "Black's bishop aims at the long diagonal.",
          "done": "Exactly. The bishop aims down the long diagonal."
        },
        {
          "type": "move",
          "say": "White to play. Aim at the long diagonal: g3, then Bg2.",
          "text": "As White against the Dutch, play g3 and Bg2 and aim at the long diagonal.",
          "prompt": "Fianchetto against the Dutch.",
          "fen": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g2g3",
            "g8f6",
            "f1g2"
          ],
          "check": "legal",
          "hint": "A pawn move opens g2.",
          "explain": "The bishop on g2 aims along the long diagonal toward Black's queenside.",
          "done": "Spot on. The bishop on g2 looks along the diagonal at Black's queenside."
        },
        {
          "type": "squares",
          "say": "Tap the three empty squares from the king to h5.",
          "prompt": "Tap the three empty squares between the king and h5.",
          "fen": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "f7",
            "g6",
            "h5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "e8",
                "color": "blue"
              }
            ]
          },
          "orientation": "b",
          "explain": "After ...f5 the king is less protected. The e8-h5 diagonal is open, so Black must watch out for checks there.",
          "done": "Yes! That open diagonal is the Dutch's downside. Watch for checks on e8 and h5."
        }
      ]
    },
    {
      "id": "c5s5l5",
      "title": "Build your repertoire",
      "goal": "Choose a simple set of openings",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Pick a first move you like: e4, d4, c4 or Nf3.",
          "text": "Pick a first move you like. All four are good.",
          "prompt": "Choose a first move: e4, d4, c4 or Nf3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "alt": [
            "d2d4",
            "c2c4",
            "g1f3"
          ],
          "check": "legal",
          "hint": "Any of the four is fine.",
          "explain": "e4 gives open positions. d4 gives slower ones. c4 and Nf3 are flexible.",
          "done": "Nice. e4 gives open play, d4 slower play, c4 and Nf3 are flexible. All good."
        },
        {
          "type": "move",
          "say": "Black to play. Answer 1.e4 with a good centre pawn.",
          "text": "As Black against 1.e4, choose any good defence.",
          "prompt": "Reply to 1.e4.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e5"
          ],
          "alt": [
            "c7c5",
            "e7e6",
            "c7c6"
          ],
          "check": "legal",
          "hint": "Pick a centre pawn.",
          "explain": "e5, c5, e6 and c6 are all sound.",
          "done": "Right. e5, c5, e6 and c6 are all sound."
        },
        {
          "type": "move",
          "say": "Black to play. Answer 1.d4: ...d5, ...Nf6 or ...f5.",
          "text": "As Black against 1.d4, choose any good reply.",
          "prompt": "Reply to 1.d4.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "d7d5"
          ],
          "alt": [
            "g8f6",
            "f7f5"
          ],
          "check": "legal",
          "hint": "Pick a centre pawn or a knight.",
          "explain": "d5, Nf6 and f5 are all fine.",
          "done": "Yes! Any of those is a fine reply."
        },
        {
          "type": "move",
          "say": "Black to play. Answer 1.c4 with a centre pawn or a knight.",
          "text": "As Black against 1.c4, choose any good reply.",
          "prompt": "Reply to 1.c4.",
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e5"
          ],
          "alt": [
            "g8f6",
            "c7c5",
            "e7e6"
          ],
          "check": "legal",
          "hint": "Pick a centre pawn.",
          "explain": "e5, c5, e6 and Nf6 are all sound.",
          "done": "Right. e5, c5, e6 and Nf6 are all sound."
        },
        {
          "type": "move",
          "say": "White to play. Test your system: 1.Nf3, then 2.g3.",
          "text": "Check your system as White: the Reti. Play 1.Nf3 and 2.g3.",
          "prompt": "Play 1.Nf3 and 2.g3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "g1f3",
            "g8f6",
            "g2g3"
          ],
          "check": "legal",
          "hint": "Knight first.",
          "explain": "This is the same setup as the King's Indian Attack.",
          "done": "Exactly. The same setup as the King's Indian Attack."
        },
        {
          "type": "move",
          "say": "Pick one plan and stick to it. White to play: start with d4.",
          "prompt": "Start your simple plan with d4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4"
          ],
          "hint": "Push the d-pawn two squares.",
          "explain": "A small repertoire you understand beats a huge one you only memorised. One simple plan per first move is enough.",
          "done": "Right. One simple plan per first move, understood, beats a huge memorised list."
        },
        {
          "type": "move",
          "say": "Black to play. Reply to 1.Nf3 with ...d5, then ...Nf6.",
          "text": "A simple system as Black against 1.Nf3: ...d5 and ...Nf6.",
          "prompt": "Reply to 1.Nf3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1",
          "orientation": "b",
          "line": [
            "d7d5",
            "g2g3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A centre pawn.",
          "explain": "A centre pawn and a knight: solid and simple.",
          "done": "Nice. A centre pawn and a knight: solid and simple."
        }
      ]
    }
  ]
};
