// Chapter 5, section 2: Open games: 1.e4 e5.
export default {
  "id": "c5s2",
  "title": "Open games: 1.e4 e5",
  "blurb": "Italian, Ruy Lopez, Scotch and more.",
  "lessons": [
    {
      "id": "c5s2l1",
      "title": "The Italian Game",
      "goal": "Play the Italian and aim at f7",
      "steps": [
        {
          "type": "move",
          "text": "The Italian Game: pawn, knight, then the bishop to c4. The bishop aims at f7, which only the king guards.",
          "prompt": "Play e4, Nf3, then Bc4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4",
            "e7e5",
            "g1f3",
            "b8c6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "e4, Nf3, Bc4.",
          "explain": "The bishop on c4 eyes f7, the weakest square in Black's camp, and gets out of the way before castling."
        },
        {
          "type": "squares",
          "text": "The bishop on c4 attacks a lot of squares. One of them is Black's weak spot, f7.",
          "prompt": "Tap every square the bishop on c4 attacks.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "targets": [
            "d5",
            "e6",
            "f7",
            "d3",
            "e2",
            "f1",
            "b5",
            "a6",
            "b3",
            "a2"
          ],
          "rule": "attacks:c4",
          "explain": "The bishop attacks f7 (guarded only by the king), e6, d5, b5, a6, b3, a2, d3, e2 and f1. f7 is the target."
        },
        {
          "type": "move",
          "text": "Black copies the plan and brings the bishop out on the same diagonal.",
          "prompt": "Play the Giuoco Piano: bishop to c5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "f8c5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops the bishop, eyes f2 and keeps the game balanced. This is the Giuoco Piano, the \"quiet game\"."
        },
        {
          "type": "move",
          "text": "Now build a big centre: first c3 to support d4, then d4 itself.",
          "prompt": "Play c3, d4, then cxd4.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "c2c3",
            "g8f6",
            "d2d4",
            "e5d4",
            "c3d4"
          ],
          "check": "legal",
          "hint": "c3 gives the d-pawn support.",
          "explain": "c3 and d4 build a pawn centre and attack the bishop on c5."
        },
        {
          "type": "move",
          "text": "White's d4 attacks your bishop. Retreat with a check, so White must answer it and you win a tempo.",
          "prompt": "Play ...Bb4+, ...Bxd2+, then ...d5.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6",
          "orientation": "b",
          "line": [
            "c5b4",
            "c1d2",
            "b4d2",
            "b1d2",
            "d7d5"
          ],
          "check": "legal",
          "hint": "The bishop goes back to b4 with check.",
          "explain": "Bb4+ forces White to block, and then ...d5 strikes the centre. The game stays calm and equal."
        },
        {
          "type": "move",
          "text": "Prefer something calmer? Support the centre with d3 and castle. This is the Giuoco Pianissimo, the \"very quiet game\".",
          "prompt": "Play d3, then O-O.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "d2d3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "d3 keeps things solid.",
          "explain": "The slow plan: d3, castle, then c3 and a knight manoeuvre toward the kingside. Less theory, same pressure on f7."
        },
        {
          "type": "choose",
          "text": "Think about which Black square only the king defends at the start.",
          "prompt": "Which square is the key target in the Italian?",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "options": [
            "f7",
            "h7",
            "a7"
          ],
          "answer": 0,
          "explain": "Before Black castles, f7 is guarded only by the king. Bc4, and later Ng5, aim straight at it."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s2l2",
      "title": "The Ruy Lopez",
      "goal": "Pin down the defender of e5",
      "steps": [
        {
          "type": "move",
          "text": "Instead of c4, put the bishop on b5. It pressures the knight that guards e5. Nothing is threatened yet, so be patient.",
          "prompt": "Play Bb5, Ba4, then O-O.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1b5",
            "a7a6",
            "b5a4",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "The bishop goes to b5, then retreats to a4.",
          "explain": "Bb5 does not win anything by force. It is long-term pressure on the knight that defends e5, and it prepares quick castling."
        },
        {
          "type": "move",
          "text": "Black develops the bishop to a safe square, ready to castle.",
          "prompt": "Play ...Be7, then ...b5.",
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
          "orientation": "b",
          "line": [
            "f8e7",
            "f1e1",
            "b7b5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to e7.",
          "explain": "Be7 gets the bishop out and clears the way to castle. Re1 then protects the e4 pawn, and ...b5 gains space and kicks the bishop."
        },
        {
          "type": "move",
          "text": "Black's pawn on b5 attacks your bishop. Retreat it to b3 and keep the long diagonal to f7.",
          "prompt": "Play Bb3, then c3.",
          "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq - 0 7",
          "line": [
            "a4b3",
            "d7d6",
            "c2c3"
          ],
          "check": "legal",
          "hint": "The bishop retreats to b3, aiming at f7.",
          "explain": "Bb3 keeps the bishop on the strong diagonal. Then c3 and d4 build the centre."
        },
        {
          "type": "move",
          "text": "Black can castle now and challenge the strong bishop with the knight.",
          "prompt": "Play ...O-O, then ...Na5.",
          "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
          "orientation": "b",
          "line": [
            "e8g8",
            "h2h3",
            "c6a5"
          ],
          "check": "legal",
          "hint": "Castle first; the knight can hop to a5 later.",
          "explain": "Na5 asks the bishop to trade or retreat. The Ruy Lopez is a slow, strategic fight."
        },
        {
          "type": "choose",
          "text": "Think about what White must decide when the pawn attacks the bishop.",
          "prompt": "Why does Black play ...a6 on move three?",
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
          "options": [
            "It wins a pawn",
            "It asks the bishop to take on c6 or retreat",
            "It threatens mate"
          ],
          "answer": 1,
          "explain": "...a6 forces White to decide at once: take the knight or retreat. If Bxc6 dxc6, Black gets two bishops for a damaged pawn structure."
        },
        {
          "type": "move",
          "text": "The Exchange Variation: take the knight to wreck Black's pawns.",
          "prompt": "Play Bxc6, then O-O.",
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
          "line": [
            "b5c6",
            "d7c6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture the knight on c6.",
          "explain": "After Bxc6 dxc6 Black has doubled pawns on the c-file, a lasting weakness. In return Black gets the two bishops."
        },
        {
          "type": "move",
          "text": "Black can strike back at once: attack e4 with the other knight. This is the Berlin Defence.",
          "prompt": "Play ...Nf6, then ...Nxe4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "e1g1",
            "f6e4"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "In the Berlin Defence Black takes the e4 pawn after White castles. White gets quick play, but Black's position is very solid."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s2l3",
      "title": "The Scotch Game",
      "goal": "Open the centre at once with d4",
      "steps": [
        {
          "type": "move",
          "text": "Strike in the centre at once. Push d4: if Black takes, you retake with the knight and your pieces get active.",
          "prompt": "Play d4, then Nxd4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Push the d-pawn two squares.",
          "explain": "After d4 exd4 Nxd4 the position is open and your pieces get active quickly."
        },
        {
          "type": "squares",
          "text": "Your central knight on d4 does a lot of work. Check its reach.",
          "prompt": "Tap every square the knight on d4 attacks.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "targets": [
            "e6",
            "f5",
            "c6",
            "b5",
            "e2",
            "f3",
            "c2",
            "b3"
          ],
          "rule": "attacks:d4",
          "explain": "The knight on d4 attacks c6, e6, b5, f5, b3, f3, c2 and e2. Its pressure on c6 and e6 matters most."
        },
        {
          "type": "move",
          "text": "Black's bishop can hit the knight and develop at the same time.",
          "prompt": "Play ...Bc5, then ...Bb6.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "f8c5",
            "d4b3",
            "c5b6"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops with tempo. After Nb3 Bb6 the bishop keeps its diagonal."
        },
        {
          "type": "move",
          "text": "Black can also counterattack with the other knight. Attack e4.",
          "prompt": "Play ...Nf6, ...bxc6, then ...Qe7.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "g8f6",
            "d4c6",
            "b7c6",
            "e4e5",
            "d8e7"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "After Nxc6 bxc6 e5, Black's queen goes to e7 and hits the e5 pawn."
        },
        {
          "type": "move",
          "text": "White's e5 pawn is attacked. Defend it and line up the queen on the e-file.",
          "prompt": "Play Qe2, then c4.",
          "fen": "r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq - 1 7",
          "line": [
            "d1e2",
            "f6d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "The queen on e2 supports e5.",
          "explain": "Qe2 defends the e5 pawn and lines up against Black's queen on the e-file. Then c4 kicks the knight away."
        },
        {
          "type": "move",
          "text": "You can also give up a pawn for quick development: the Scotch Gambit. It is a sound, standard idea.",
          "prompt": "Play Bc4, then c3.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "f1c4",
            "f8c5",
            "c2c3"
          ],
          "check": "legal",
          "hint": "Develop the bishop instead of retaking.",
          "explain": "White skips the recapture, develops the bishop and gets active pieces for the pawn. It is a respected line, though Black has to be careful."
        },
        {
          "type": "choose",
          "text": "Think about what happens to the centre after d4 and the first exchange.",
          "prompt": "What is the idea of 3.d4?",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
          "options": [
            "Win a pawn by force",
            "Prepare castling",
            "Open the centre so pieces get active fast"
          ],
          "answer": 2,
          "explain": "The d-pawn trades itself for Black's e-pawn, so the centre opens and your pieces get room to move."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s2l4",
      "title": "The Two Knights Defence",
      "goal": "Meet Bc4 with a counterattack",
      "steps": [
        {
          "type": "move",
          "text": "White jumps the knight to g5. Together with the bishop on c4 it attacks f7 twice.",
          "prompt": "Play 4.Ng5 against the Two Knights.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "f3g5"
          ],
          "check": "legal",
          "hint": "A knight jump aimed at f7.",
          "explain": "Ng5 attacks f7 twice (knight and bishop), and Black's king is the only defender."
        },
        {
          "type": "squares",
          "text": "Your knight now eyes f7 and h7. Check the squares it attacks.",
          "prompt": "Tap every square the knight on g5 attacks.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
          "targets": [
            "h7",
            "f7",
            "e6",
            "h3",
            "f3",
            "e4"
          ],
          "rule": "attacks:g5",
          "explain": "The knight attacks f7, h7, e6, e4, h3 and f3. The pressure on f7 is real."
        },
        {
          "type": "move",
          "text": "The standard answer is a counterattack in the centre. Strike with d5.",
          "prompt": "Play ...d5, then ...Na5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
          "orientation": "b",
          "line": [
            "d7d5",
            "e4d5",
            "c6a5"
          ],
          "check": "legal",
          "hint": "A pawn push in the centre. Then the knight goes to a5.",
          "explain": "...d5 attacks the bishop, and after exd5 the knight goes to a5, NOT Nxd5, which walks into the Fried Liver. Na5 attacks the bishop and ends its pressure on f7."
        },
        {
          "type": "move",
          "text": "White checks on b5 to win a tempo. Black blocks with a pawn.",
          "prompt": "Play Bb5+, then dxc6.",
          "fen": "r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 1 6",
          "line": [
            "c4b5",
            "c7c6",
            "d5c6"
          ],
          "check": "legal",
          "hint": "The bishop retreats with check.",
          "explain": "Bb5+ c6 dxc6 bxc6 and the bishop goes to e2. White has an extra pawn, Black has a lead in development."
        },
        {
          "type": "choose",
          "text": "Look at which Black piece would be dragged into 6.Nxf7.",
          "prompt": "After 4.Ng5 d5 5.exd5, why not 5...Nxd5?",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
          "options": [
            "It starts the Fried Liver: 6.Nxf7!",
            "It loses a piece at once",
            "It is illegal"
          ],
          "answer": 0,
          "explain": "5...Nxd5? 6.Nxf7 drags the king into the open. 5...Na5 is the safe move."
        },
        {
          "type": "move",
          "text": "Prefer something quiet as White? Play d3, develop the bishop and castle.",
          "prompt": "Play d3, then O-O.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "d2d3",
            "f8e7",
            "e1g1"
          ],
          "check": "legal",
          "hint": "d3 keeps the centre solid.",
          "explain": "d3 avoids the sharp lines. White castles and builds slowly, like the Giuoco Pianissimo."
        },
        {
          "type": "move",
          "text": "When White plays d3, Black can copy the Giuoco Pianissimo with the bishop on c5.",
          "prompt": "Play ...Bc5, then ...d6.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "f8c5",
            "c2c3",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The bishop eyes f2.",
          "explain": "A solid and balanced position. Black will castle and play ...a6."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s2l5",
      "title": "Defending against 2.Nf3",
      "goal": "Find a sound defence of e5",
      "steps": [
        {
          "type": "move",
          "text": "White attacks e5. Answer with a move that defends AND develops.",
          "prompt": "Play ...Nc6, then ...a6.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "b8c6",
            "f1b5",
            "a7a6"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 defends the pawn and develops a piece. It is the most natural reply."
        },
        {
          "type": "move",
          "text": "Another way is to counterattack with the other knight: the Petroff Defence. Attack e4.",
          "prompt": "Play ...Nf6, then ...d6.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "g8f6",
            "f3e5",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "After Nxe5, do not take e4 at once. Kick the knight with ...d6 first."
        },
        {
          "type": "move",
          "text": "White's knight is attacked. Retreat to f3 so Black's knight can take e4.",
          "prompt": "Play Nf3, then d4.",
          "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "e5f3",
            "f6e4",
            "d2d4"
          ],
          "check": "legal",
          "hint": "The knight goes back to f3.",
          "explain": "Nf3 Nxe4 d4 gives White a little more space. The game stays equal."
        },
        {
          "type": "move",
          "text": "Black has a solid structure. Support the knight on e4 with ...d5.",
          "prompt": "Play ...d5, then ...Be7.",
          "fen": "rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "d6d5",
            "f1d3",
            "f8e7"
          ],
          "check": "legal",
          "hint": "A pawn move to d5.",
          "explain": "...d5 blocks White's centre and keeps the knight on e4 well placed. A sound, equal Petroff."
        },
        {
          "type": "move",
          "text": "A famous Petroff trap: Black's knight went back to f6 too soon. Look at the e-file.",
          "prompt": "Spot the discovered check.",
          "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
          "line": [
            "e5c6"
          ],
          "check": "legal",
          "hint": "The queen on e2 stares at the black king through the knight.",
          "explain": "Nc6+ is a discovered check from the queen on e2, and the knight also attacks the queen on d8. White wins the queen."
        },
        {
          "type": "choose",
          "text": "Compare the three pawn and knight moves: which one also brings a piece out?",
          "prompt": "Which move defends e5 and develops a piece?",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "options": [
            "d6",
            "Nc6",
            "f6"
          ],
          "answer": 1,
          "explain": "Nc6 defends e5 and develops. d6 is solid but passive. f6 weakens the king."
        },
        {
          "type": "move",
          "text": "The Philidor is solid but passive: it defends e5 with a pawn.",
          "prompt": "Play ...d6, then ...Nf6.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "d7d6",
            "d2d4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move defends e5.",
          "explain": "...d6 supports e5 but blocks the bishop on c8. Black gets a cramped but flexible game."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s2l6",
      "title": "Open games: review",
      "goal": "Mix and match what you learned",
      "steps": [
        {
          "type": "move",
          "text": "Play the Ruy Lopez: the bishop goes to b5 and pressures the knight that guards e5.",
          "prompt": "Play e4, Nf3, then Bb5.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4",
            "e7e5",
            "g1f3",
            "b8c6",
            "f1b5"
          ],
          "check": "legal",
          "hint": "e4, Nf3, then the bishop to b5.",
          "explain": "A pin-like pressure on the defender of e5, and the king soon castles."
        },
        {
          "type": "move",
          "text": "Black answers the Italian: develop with e5, Nc6 and the bishop to c5.",
          "prompt": "Play ...e5, ...Nc6, then ...Bc5.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e5",
            "g1f3",
            "b8c6",
            "f1c4",
            "f8c5"
          ],
          "check": "legal",
          "hint": "Copy White's development.",
          "explain": "The Giuoco Piano: both sides develop quickly and fight for the centre."
        },
        {
          "type": "move",
          "text": "Strike the centre at once with d4.",
          "prompt": "Play d4, then Nxd4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Move your d-pawn two squares.",
          "explain": "The Scotch opens the game and gets the pieces active."
        },
        {
          "type": "move",
          "text": "White may jump with Ng5. Answer ...Nf6 first, and when the knight jumps, hit the centre with ...d5.",
          "prompt": "Play ...Nf6, then ...d5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "f3g5",
            "d7d5"
          ],
          "check": "legal",
          "hint": "Two Knights Defence.",
          "explain": "...Nf6 hits e4, and ...d5 is the standard reply to Ng5. Black is fine."
        },
        {
          "type": "move",
          "text": "White took the e5 pawn in the Petroff and Black kicked the knight with ...d6. Retreat it to f3.",
          "prompt": "Play Nf3, then d4.",
          "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "e5f3",
            "f6e4",
            "d2d4"
          ],
          "check": "legal",
          "hint": "Knight back to f3.",
          "explain": "Nf3 Nxe4 d4 is the main Petroff line."
        },
        {
          "type": "move",
          "text": "White plays the Ruy Lopez. Ask the bishop a question with a pawn move.",
          "prompt": "Play ...a6, then ...Nf6.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "a7a6",
            "b5a4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...a6 asks the bishop to decide, then Nf6 develops."
        },
        {
          "type": "choose",
          "text": "Name the opening from the first moves.",
          "prompt": "Which opening starts 1.e4 e5 2.Nf3 Nc6 3.Bc4?",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "options": [
            "Ruy Lopez",
            "Scotch Game",
            "Italian Game"
          ],
          "answer": 2,
          "explain": "3.Bc4 is the Italian. 3.Bb5 is the Ruy Lopez and 3.d4 is the Scotch."
        }
      ],
      "themes": [
        "opening"
      ]
    }
  ]
};
