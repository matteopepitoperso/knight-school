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
          "text": "Start with the flank pawn. From c4 it controls d5 without committing the centre pawns.",
          "prompt": "Play c4, Nc3, then Nf3.",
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
          "explain": "1.c4 fights for d5 without committing the centre pawns. It is flexible."
        },
        {
          "type": "squares",
          "text": "Even from the flank, the c4 pawn watches the centre.",
          "prompt": "Tap the squares the c4 pawn attacks.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "b5",
            "d5"
          ],
          "rule": "attacks:c4",
          "explain": "It attacks b5 and d5. It is a quiet but strong start."
        },
        {
          "type": "move",
          "text": "Black's ...e5 makes this look like a Sicilian with the colours reversed. Play g3 and fianchetto the bishop.",
          "prompt": "Play g3, then cxd5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 4 4",
          "line": [
            "g2g3",
            "d7d5",
            "c4d5"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "g3 and Bg2 aim the bishop at the centre and the queenside."
        },
        {
          "type": "move",
          "text": "Black takes on d5 with the knight. Now White develops the bishop.",
          "prompt": "Play ...Nxd5, then ...Nb6.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp3/8/2N2NP1/PP1PPP1P/R1BQKB1R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "f6d5",
            "f1g2",
            "d5b6"
          ],
          "check": "legal",
          "hint": "Take with the knight.",
          "explain": "...Nxd5 and then ...Nb6 keeps the pieces active."
        },
        {
          "type": "move",
          "text": "Black can answer 1.c4 with a mirror: ...c5.",
          "prompt": "Play ...c5, then ...Nf6.",
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "c7c5",
            "g1f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Copy White's pawn.",
          "explain": "A quiet, balanced game. Both sides develop knights first."
        },
        {
          "type": "move",
          "text": "Or fight for the centre with ...e5.",
          "prompt": "Play ...e5, then ...Nf6.",
          "fen": "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e5",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A centre pawn move.",
          "explain": "...e5 claims the centre. White's c4 pawn has no central pawn to attack, so White develops and plays g3."
        },
        {
          "type": "choose",
          "text": "Compare with 1.e4 c5: who has the same pawn structure, and who has the extra move?",
          "prompt": "After 1.c4 e5, what is White playing?",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w KQkq - 0 2",
          "options": [
            "A French Defence",
            "A Dutch Defence",
            "A Sicilian with colours reversed"
          ],
          "answer": 2,
          "explain": "White's c-pawn on c4 mirrors Black's c-pawn on c5 against 1.e4, and White has an extra move."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s5l2",
      "title": "The Reti Opening",
      "goal": "Control the centre from a distance",
      "steps": [
        {
          "type": "move",
          "text": "Start with the knight. Keep pawn moves flexible and see what Black does.",
          "prompt": "Play Nf3, c4, then g3.",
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
          "explain": "1.Nf3 develops a piece, controls e5 and d4. White may transpose into many openings."
        },
        {
          "type": "move",
          "text": "Black continues to develop sensibly: knight, then bishop, ready to castle.",
          "prompt": "Play ...Nf6, then ...Be7.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R b KQkq - 0 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "f1g2",
            "f8e7"
          ],
          "check": "legal",
          "hint": "Knight first.",
          "explain": "...Nf6 and ...Be7 get ready to castle."
        },
        {
          "type": "move",
          "text": "White also fianchettos and castles. Castle first, then b3 prepares a second bishop.",
          "prompt": "Play O-O, then b3.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R w KQkq - 3 5",
          "line": [
            "e1g1",
            "e8g8",
            "b2b3"
          ],
          "check": "legal",
          "hint": "Castle kingside.",
          "explain": "A flexible, hypermodern setup: control the centre with pieces."
        },
        {
          "type": "squares",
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
          "explain": "f1, h1, h3 and f3 (its own knight). It aims along the diagonal once the knight moves."
        },
        {
          "type": "move",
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
          "explain": "The bishop on g2 pressures d5 from afar."
        },
        {
          "type": "move",
          "text": "As Black, set up with ...g6 and ...Bg7.",
          "prompt": "Play ...Nf6, then ...g6.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1",
          "orientation": "b",
          "line": [
            "g8f6",
            "g2g3",
            "g7g6"
          ],
          "check": "legal",
          "hint": "The knight copies White.",
          "explain": "A solid symmetric setup."
        },
        {
          "type": "choose",
          "text": "Think about what the knight and the c-pawn control from a distance.",
          "prompt": "What is the Reti idea?",
          "options": [
            "Control the centre with pieces, not pawns at once",
            "Attack the king at once",
            "Ignore the centre"
          ],
          "answer": 0,
          "explain": "1.Nf3 and 2.c4 control the centre from a distance. You decide on the pawn structure later."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s5l3",
      "title": "The King's Indian Attack",
      "goal": "One setup against almost everything",
      "steps": [
        {
          "type": "move",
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
          "explain": "The bishop on g2 and the knight on f3 are the base of the system."
        },
        {
          "type": "move",
          "text": "Castle and build the centre with d3 and Nbd2.",
          "prompt": "Play O-O, d3, then Nbd2.",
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
          "explain": "Now e4 is next. You do not need to learn many lines."
        },
        {
          "type": "move",
          "text": "The plan is the e4 break in the centre. Push it, and the rook comes to e1.",
          "prompt": "Play e4, then Re1.",
          "fen": "rnbq1rk1/pp2bppp/4pn2/2pp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w - - 0 7",
          "line": [
            "e2e4",
            "b8c6",
            "f1e1"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "e4 builds the pawn centre. Then the rook goes to e1."
        },
        {
          "type": "squares",
          "text": "The queen's knight is heading for d2. Where can it go from b1?",
          "prompt": "Tap every square the knight on b1 can move to.",
          "fen": "rnbq1rk1/ppp1bppp/4pn2/3p4/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w - - 1 6",
          "targets": [
            "a3",
            "c3",
            "d2"
          ],
          "rule": "moves:b1",
          "explain": "a3, c3 and d2. Nbd2 supports e4."
        },
        {
          "type": "move",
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
          "explain": "Whatever Black does, you play the same moves."
        },
        {
          "type": "move",
          "text": "Continue with the king's knight and g3: same setup, castle next.",
          "prompt": "Play Ngf3, then g3.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/4P3/3P4/PPPN1PPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "g1f3",
            "c7c5",
            "g2g3"
          ],
          "check": "legal",
          "hint": "The other knight goes to f3.",
          "explain": "Same setup. Castle next."
        },
        {
          "type": "choose",
          "text": "Think about how many different Black replies you must learn.",
          "prompt": "Why is the King's Indian Attack easy to learn?",
          "options": [
            "It wins by force",
            "The same setup works against many replies",
            "It is a trap"
          ],
          "answer": 1,
          "explain": "You play Nf3, g3, Bg2, O-O, d3, Nbd2, e4 almost regardless of what Black does."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s5l4",
      "title": "The Dutch Defence",
      "goal": "Meet 1.d4 with ...f5",
      "steps": [
        {
          "type": "move",
          "text": "The Dutch: ...f5 controls e4 and fights for the centre.",
          "prompt": "Play ...f5, then ...Nf6.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "f7f5",
            "g2g3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks e4.",
          "explain": "...f5 controls e4. It is a bold, ambitious defence."
        },
        {
          "type": "squares",
          "text": "The f5 pawn controls key squares. Which ones?",
          "prompt": "Tap the squares the f5 pawn attacks.",
          "fen": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "e4",
            "g4"
          ],
          "rule": "attacks:f5",
          "explain": "It attacks e4 and g4. That stops White's pieces from landing there."
        },
        {
          "type": "move",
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
          "explain": "A solid wall of pawns: c6, d5, e6, f5."
        },
        {
          "type": "move",
          "text": "White completes development: castle, then c4.",
          "prompt": "Play O-O, then c4.",
          "fen": "rnbqkb1r/ppp3pp/4pn2/3p1p2/3P4/5NP1/PPP1PPBP/RNBQK2R w KQkq - 0 5",
          "line": [
            "e1g1",
            "f8d6",
            "c2c4"
          ],
          "check": "legal",
          "hint": "Castle kingside.",
          "explain": "White gets a pleasant position. Black's light-squared bishop on c8 is hemmed in by the pawns."
        },
        {
          "type": "move",
          "text": "The Leningrad: ...g6 and ...Bg7 instead of the Stonewall.",
          "prompt": "Play ...g6, then ...Bg7.",
          "fen": "rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR b KQkq - 2 3",
          "orientation": "b",
          "line": [
            "g7g6",
            "g1f3",
            "f8g7"
          ],
          "check": "legal",
          "hint": "A pawn move opens the bishop.",
          "explain": "Black's bishop aims at the long diagonal."
        },
        {
          "type": "move",
          "text": "As White against the Dutch, play g3 and Bg2 and aim at the long diagonal.",
          "prompt": "Play g3, then Bg2.",
          "fen": "rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g2g3",
            "g8f6",
            "f1g2"
          ],
          "check": "legal",
          "hint": "A pawn move opens g2.",
          "explain": "The bishop on g2 aims along the long diagonal toward Black's queenside."
        },
        {
          "type": "choose",
          "text": "Look at the king after ...f5: which diagonal opens?",
          "prompt": "What is the Dutch's downside?",
          "options": [
            "It loses a pawn",
            "It blocks the queen",
            "It weakens the king: the e8-h5 diagonal"
          ],
          "answer": 2,
          "explain": "After ...f5 the king is less protected. Black must be careful about checks on h5 and e8."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s5l5",
      "title": "Build your repertoire",
      "goal": "Choose a simple set of openings",
      "steps": [
        {
          "type": "move",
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
          "explain": "e4 gives open positions. d4 gives slower ones. c4 and Nf3 are flexible."
        },
        {
          "type": "move",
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
          "explain": "e5, c5, e6 and c6 are all sound."
        },
        {
          "type": "move",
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
          "explain": "d5, Nf6 and f5 are all fine."
        },
        {
          "type": "move",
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
          "explain": "e5, c5, e6 and Nf6 are all sound."
        },
        {
          "type": "move",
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
          "explain": "This is the same setup as the King's Indian Attack."
        },
        {
          "type": "choose",
          "text": "Think about which repertoire you would still remember in a month.",
          "prompt": "How to build a repertoire?",
          "options": [
            "One simple plan per first move, understood",
            "Memorise 20 moves of every opening",
            "Change every game"
          ],
          "answer": 0,
          "explain": "A small, understood repertoire beats a huge memorised one."
        },
        {
          "type": "move",
          "text": "A simple system as Black against 1.Nf3: ...d5 and ...Nf6.",
          "prompt": "Play ...d5, then ...Nf6.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b KQkq - 1 1",
          "orientation": "b",
          "line": [
            "d7d5",
            "g2g3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A centre pawn.",
          "explain": "A centre pawn and a knight: solid and simple."
        }
      ],
      "themes": [
        "opening"
      ]
    }
  ]
};
