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
          "say": "Play the Italian Game: pawn, knight, then bishop to c4.",
          "text": "The Italian Game: pawn, knight, then the bishop to c4. The bishop aims at f7, which only the king guards.",
          "prompt": "Play the Italian Game.",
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
          "explain": "The bishop on c4 eyes f7, the weakest square in Black's camp, and gets out of the way before castling.",
          "done": "Yes! The bishop on c4 eyes f7, which only the king guards."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on c4 attacks.",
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
          "explain": "The bishop attacks f7 (guarded only by the king), e6, d5, b5, a6, b3, a2, d3, e2 and f1. f7 is the target.",
          "done": "Spot on. f7 is on that list, and only the king guards it."
        },
        {
          "type": "move",
          "say": "Black to play. Copy the plan: bishop to c5.",
          "text": "Black copies the plan and brings the bishop out on the same diagonal.",
          "prompt": "Play the Giuoco Piano: bishop to c5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "f8c5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops the bishop, eyes f2 and keeps the game balanced. This is the Giuoco Piano, the \"quiet game\".",
          "done": "Nice one. Bc5 develops and eyes f2. This calm line is the Giuoco Piano."
        },
        {
          "type": "move",
          "say": "Build a big centre. Play c3, ready for d4.",
          "text": "Now build a big centre: first c3 to support d4, then d4 itself.",
          "prompt": "Prepare d4 with c3.",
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
          "explain": "c3 and d4 build a pawn centre and attack the bishop on c5.",
          "done": "Exactly. c3 supports d4, and together they hit the bishop on c5."
        },
        {
          "type": "move",
          "say": "Black to play. Retreat your bishop with check: Bb4+.",
          "text": "White's d4 attacks your bishop. Retreat with a check, so White must answer it and you win a tempo.",
          "prompt": "Check with the bishop.",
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
          "explain": "Bb4+ forces White to block, and then ...d5 strikes the centre. The game stays calm and equal.",
          "done": "That's it. The check wins time, and ...d5 then strikes the centre."
        },
        {
          "type": "move",
          "say": "Play the quiet plan: support with d3, then castle.",
          "text": "Prefer something calmer? Support the centre with d3 and castle. This is the Giuoco Pianissimo, the \"very quiet game\".",
          "prompt": "Play the quiet Giuoco Pianissimo.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "d2d3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "d3 keeps things solid.",
          "explain": "The slow plan: d3, castle, then c3 and a knight manoeuvre toward the kingside. Less theory, same pressure on f7.",
          "done": "Right. This is the Giuoco Pianissimo, the very quiet game. Still eyeing f7."
        },
        {
          "type": "squares",
          "say": "Tap Black's weak square, guarded only by the king.",
          "prompt": "Tap Black's weak square that only the king guards.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "targets": [
            "f7"
          ],
          "marks": {
            "squares": [
              {
                "sq": "c4",
                "color": "blue"
              }
            ]
          },
          "explain": "Before Black castles, f7 is guarded only by the king. Bc4, and later Ng5, aim straight at it.",
          "done": "Yes! f7 has only the king to guard it. Bc4, and later Ng5, aim straight at it."
        }
      ]
    },
    {
      "id": "c5s2l2",
      "title": "The Ruy Lopez",
      "goal": "Pin down the defender of e5",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Bb5, then retreat to a4 and castle.",
          "text": "Instead of c4, put the bishop on b5. It pressures the knight that guards e5. Nothing is threatened yet, so be patient.",
          "prompt": "Play the Ruy Lopez.",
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
          "explain": "Bb5 does not win anything by force. It is long-term pressure on the knight that defends e5, and it prepares quick castling.",
          "done": "Yes! Bb5 wins nothing by force. It piles pressure on the knight that guards e5."
        },
        {
          "type": "move",
          "say": "Black to play. Bishop to e7, ready to castle.",
          "text": "Black develops the bishop to a safe square, ready to castle.",
          "prompt": "Develop and prepare to castle.",
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
          "orientation": "b",
          "line": [
            "f8e7",
            "f1e1",
            "b7b5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to e7.",
          "explain": "Be7 gets the bishop out and clears the way to castle. Re1 then protects the e4 pawn, and ...b5 gains space and kicks the bishop.",
          "done": "Exactly. Be7 clears the way to castle. Later ...b5 gains space and kicks the bishop."
        },
        {
          "type": "move",
          "say": "Retreat the bishop to b3, keeping the diagonal to f7.",
          "text": "Black's pawn on b5 attacks your bishop. Retreat it to b3 and keep the long diagonal to f7.",
          "prompt": "Retreat the bishop to b3.",
          "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq - 0 7",
          "line": [
            "a4b3",
            "d7d6",
            "c2c3"
          ],
          "check": "legal",
          "hint": "The bishop retreats to b3, aiming at f7.",
          "explain": "Bb3 keeps the bishop on the strong diagonal. Then c3 and d4 build the centre.",
          "done": "Right. Bb3 keeps the strong diagonal. Then c3 and d4 build the centre."
        },
        {
          "type": "move",
          "say": "Black to play. Castle, then challenge the bishop with Na5.",
          "text": "Black can castle now and challenge the strong bishop with the knight.",
          "prompt": "Castle, then challenge the bishop.",
          "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
          "orientation": "b",
          "line": [
            "e8g8",
            "h2h3",
            "c6a5"
          ],
          "check": "legal",
          "hint": "Castle first; the knight can hop to a5 later.",
          "explain": "Na5 asks the bishop to trade or retreat. The Ruy Lopez is a slow, strategic fight.",
          "done": "Nice one. Na5 asks the bishop to trade or retreat. The Ruy Lopez is a slow fight."
        },
        {
          "type": "squares",
          "say": "Tap the square Black's a6 pawn attacks.",
          "prompt": "Tap the square the a6 pawn attacks.",
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
          "targets": [
            "b5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "a6",
                "color": "blue"
              }
            ]
          },
          "explain": "...a6 attacks the bishop on b5 and forces White to decide at once: take on c6 or retreat.",
          "done": "Yes! The pawn asks the bishop to decide: take on c6 or retreat."
        },
        {
          "type": "move",
          "say": "Take the knight on c6. Wreck Black's pawns.",
          "text": "The Exchange Variation: take the knight to wreck Black's pawns.",
          "prompt": "Take the knight on c6.",
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
          "line": [
            "b5c6",
            "d7c6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture the knight on c6.",
          "explain": "After Bxc6 dxc6 Black has doubled pawns on the c-file, a lasting weakness. In return Black gets the two bishops.",
          "done": "Spot on. If ...dxc6, Black's pawns are doubled on the c-file, a lasting weakness."
        },
        {
          "type": "move",
          "say": "Black to play. Counterattack: knight to f6, hitting e4.",
          "text": "Black can strike back at once: attack e4 with the other knight. This is the Berlin Defence.",
          "prompt": "Play the Berlin: counterattack e4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "e1g1",
            "f6e4"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "In the Berlin Defence Black takes the e4 pawn after White castles. White gets quick play, but Black's position is very solid.",
          "done": "That's it. This is the Berlin Defence: very solid, and Black takes e4 after White castles."
        }
      ]
    },
    {
      "id": "c5s2l3",
      "title": "The Scotch Game",
      "goal": "Open the centre at once with d4",
      "steps": [
        {
          "type": "move",
          "say": "Strike the centre now: push d4.",
          "text": "Strike in the centre at once. Push d4: if Black takes, you retake with the knight and your pieces get active.",
          "prompt": "Play the Scotch Game.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Push the d-pawn two squares.",
          "explain": "After d4 exd4 Nxd4 the position is open and your pieces get active quickly.",
          "done": "Yes! After d4 exd4 Nxd4 the game is open and your pieces get active fast."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on d4 attacks.",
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
          "explain": "The knight on d4 attacks c6, e6, b5, f5, b3, f3, c2 and e2. Its pressure on c6 and e6 matters most.",
          "done": "Nice one. Its pressure on c6 and e6 matters most."
        },
        {
          "type": "move",
          "say": "Black to play. Bishop to c5 attacks the knight and develops.",
          "text": "Black's bishop can hit the knight and develop at the same time.",
          "prompt": "Attack the knight with a developing bishop.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "f8c5",
            "d4b3",
            "c5b6"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops with tempo. After Nb3 Bb6 the bishop keeps its diagonal.",
          "done": "Right. Bc5 develops and hits the knight. After Nb3 Bb6 the diagonal stays open."
        },
        {
          "type": "move",
          "say": "Black to play. Counterattack with the knight: ...Nf6.",
          "text": "Black can also counterattack with the other knight. Attack e4.",
          "prompt": "Counterattack with the knight.",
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
          "explain": "After Nxc6 bxc6 e5, Black's queen goes to e7 and hits the e5 pawn.",
          "done": "Good. After Nxc6 bxc6 e5, the queen goes to e7 and hits the e5 pawn."
        },
        {
          "type": "move",
          "say": "White to play. Defend e5 with the queen: Qe2.",
          "text": "White's e5 pawn is attacked. Defend it and line up the queen on the e-file.",
          "prompt": "Defend e5 and attack the knight.",
          "fen": "r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq - 1 7",
          "line": [
            "d1e2",
            "f6d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "The queen on e2 supports e5.",
          "explain": "Qe2 defends the e5 pawn and lines up against Black's queen on the e-file. Then c4 kicks the knight away.",
          "done": "Exactly. Qe2 guards e5 and faces Black's queen. Then c4 kicks the knight away."
        },
        {
          "type": "move",
          "say": "Offer a pawn for speed: develop the bishop, skip the recapture.",
          "text": "You can also give up a pawn for quick development: the Scotch Gambit. It is a sound, standard idea.",
          "prompt": "Develop with a gambit.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "f1c4",
            "f8c5",
            "c2c3"
          ],
          "check": "legal",
          "hint": "Develop the bishop instead of retaking.",
          "explain": "White skips the recapture, develops the bishop and gets active pieces for the pawn. It is a respected line, though Black has to be careful.",
          "done": "That's it. The Scotch Gambit: a pawn for quick, active pieces. Sound, but sharp."
        },
        {
          "type": "move",
          "say": "White offered a trade. Take the pawn on d4.",
          "prompt": "Take White's d-pawn.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
          "line": [
            "e5d4"
          ],
          "orientation": "b",
          "hint": "The e-pawn captures on d4.",
          "explain": "The d-pawn trades itself for Black's e-pawn, so the centre opens and the pieces get room to move.",
          "done": "Yes! The pawns trade, the centre opens and pieces get room to move."
        }
      ]
    },
    {
      "id": "c5s2l4",
      "title": "The Two Knights Defence",
      "goal": "Meet Bc4 with a counterattack",
      "steps": [
        {
          "type": "move",
          "say": "White to play. Jump the knight to g5, aiming at f7.",
          "text": "White jumps the knight to g5. Together with the bishop on c4 it attacks f7 twice.",
          "prompt": "Play 4.Ng5 against the Two Knights.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "f3g5"
          ],
          "check": "legal",
          "hint": "A knight jump aimed at f7.",
          "explain": "Ng5 attacks f7 twice (knight and bishop), and Black's king is the only defender.",
          "done": "Yes! Ng5 and the bishop attack f7 twice, and only the king defends it."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on g5 attacks.",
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
          "explain": "The knight attacks f7, h7, e6, e4, h3 and f3. The pressure on f7 is real.",
          "done": "Right. f7 and h7 are both under fire. The pressure on f7 is real."
        },
        {
          "type": "move",
          "say": "Black to play. Counterattack in the centre with d5.",
          "text": "The standard answer is a counterattack in the centre. Strike with d5.",
          "prompt": "Hit the centre with d5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
          "orientation": "b",
          "line": [
            "d7d5",
            "e4d5",
            "c6a5"
          ],
          "check": "legal",
          "hint": "A pawn push in the centre. Then the knight goes to a5.",
          "explain": "...d5 attacks the bishop, and after exd5 the knight goes to a5, NOT Nxd5, which walks into the Fried Liver. Na5 attacks the bishop and ends its pressure on f7.",
          "done": "Spot on. After exd5, Na5 is safe. Nxd5? runs into Nxf7, the Fried Liver."
        },
        {
          "type": "move",
          "say": "White to play. Check with the bishop on b5.",
          "text": "White checks on b5 to win a tempo. Black blocks with a pawn.",
          "prompt": "Check on b5.",
          "fen": "r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 1 6",
          "line": [
            "c4b5",
            "c7c6",
            "d5c6"
          ],
          "check": "legal",
          "hint": "The bishop retreats with check.",
          "explain": "Bb5+ c6 dxc6 bxc6 and the bishop goes to e2. White has an extra pawn, Black has a lead in development.",
          "done": "That's it. White wins a pawn, but Black gets a lead in development."
        },
        {
          "type": "move",
          "say": "Black to play. Dodge the trap: ...Na5, not ...Nxd5.",
          "prompt": "Play ...Na5, not ...Nxd5.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
          "line": [
            "c6a5"
          ],
          "orientation": "b",
          "hint": "The knight on c6 retreats to a5.",
          "explain": "5...Nxd5? 6.Nxf7 drags the king into the open. 5...Na5 is the safe move and hits the bishop.",
          "done": "Yes! Na5 is safe. Nxd5? lets White play Nxf7 and drag the king out."
        },
        {
          "type": "move",
          "say": "White to play. Go quiet: d3, then castle.",
          "text": "Prefer something quiet as White? Play d3, develop the bishop and castle.",
          "prompt": "Play the quiet Two Knights.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "d2d3",
            "f8e7",
            "e1g1"
          ],
          "check": "legal",
          "hint": "d3 keeps the centre solid.",
          "explain": "d3 avoids the sharp lines. White castles and builds slowly, like the Giuoco Pianissimo.",
          "done": "Right. d3 avoids the sharp lines. White castles and builds slowly."
        },
        {
          "type": "move",
          "say": "Black to play. Copy with Bc5, eyeing f2.",
          "text": "When White plays d3, Black can copy the Giuoco Pianissimo with the bishop on c5.",
          "prompt": "Answer with the bishop on c5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "f8c5",
            "c2c3",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The bishop eyes f2.",
          "explain": "A solid and balanced position. Black will castle and play ...a6.",
          "done": "Exactly. A solid, balanced position. Black will castle next."
        }
      ]
    },
    {
      "id": "c5s2l5",
      "title": "Defending against 2.Nf3",
      "goal": "Find a sound defence of e5",
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Defend e5 and develop: Nc6.",
          "text": "White attacks e5. Answer with a move that defends AND develops.",
          "prompt": "Defend e5 by developing a knight.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "b8c6",
            "f1b5",
            "a7a6"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 defends the pawn and develops a piece. It is the most natural reply.",
          "done": "Yes! Nc6 defends the pawn and brings a piece out. The most natural reply."
        },
        {
          "type": "move",
          "say": "Play the Petroff. Attack e4 with the other knight.",
          "text": "Another way is to counterattack with the other knight: the Petroff Defence. Attack e4.",
          "prompt": "Play the Petroff: attack e4.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "g8f6",
            "f3e5",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "After Nxe5, do not take e4 at once. Kick the knight with ...d6 first.",
          "done": "That's it. After Nxe5, kick the knight with ...d6 before you take e4."
        },
        {
          "type": "move",
          "say": "White to play. Retreat the attacked knight to f3.",
          "text": "White's knight is attacked. Retreat to f3 so Black's knight can take e4.",
          "prompt": "Retreat the knight to f3.",
          "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "e5f3",
            "f6e4",
            "d2d4"
          ],
          "check": "legal",
          "hint": "The knight goes back to f3.",
          "explain": "Nf3 Nxe4 d4 gives White a little more space. The game stays equal.",
          "done": "Right. After Nf3 Nxe4 d4, White has a little more space. The game stays equal."
        },
        {
          "type": "move",
          "say": "Black to play. Support the knight with ...d5.",
          "text": "Black has a solid structure. Support the knight on e4 with ...d5.",
          "prompt": "Fight for the centre with d5.",
          "fen": "rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "d6d5",
            "f1d3",
            "f8e7"
          ],
          "check": "legal",
          "hint": "A pawn move to d5.",
          "explain": "...d5 blocks White's centre and keeps the knight on e4 well placed. A sound, equal Petroff.",
          "done": "Nice one. ...d5 blocks White's centre and keeps the knight happy on e4."
        },
        {
          "type": "move",
          "say": "Spot the trap! Move the knight and uncover a check.",
          "text": "A famous Petroff trap: Black's knight went back to f6 too soon. Look at the e-file.",
          "prompt": "Spot the discovered check.",
          "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
          "line": [
            "e5c6"
          ],
          "check": "legal",
          "hint": "The queen on e2 stares at the black king through the knight.",
          "explain": "Nc6+ is a discovered check from the queen on e2, and the knight also attacks the queen on d8. White wins the queen.",
          "done": "Beautiful. The queen on e2 checks, and the knight also hits Black's queen on d8."
        },
        {
          "type": "squares",
          "say": "Tap where the b8 knight can go. One square defends e5.",
          "prompt": "Tap every square the b8 knight can reach.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "targets": [
            "a6",
            "c6"
          ],
          "rule": "moves:b8",
          "marks": {
            "squares": [
              {
                "sq": "b8",
                "color": "blue"
              }
            ]
          },
          "orientation": "b",
          "explain": "The knight can go to a6 or c6. Nc6 defends e5 and develops a piece. Nothing else does both.",
          "done": "Spot on. c6 defends e5 and develops. a6 does neither."
        },
        {
          "type": "move",
          "say": "Defend e5 with a pawn: the solid Philidor.",
          "text": "The Philidor is solid but passive: it defends e5 with a pawn.",
          "prompt": "Defend e5 with a pawn.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "d7d6",
            "d2d4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move defends e5.",
          "explain": "...d6 supports e5 but blocks the bishop on c8. Black gets a cramped but flexible game.",
          "done": "Right. ...d6 holds e5 but blocks the c8 bishop. Cramped, but flexible."
        }
      ]
    },
    {
      "id": "c5s2l6",
      "title": "Open games: review",
      "goal": "Mix and match what you learned",
      "steps": [
        {
          "type": "move",
          "say": "Play the Ruy Lopez: e4, Nf3, then the bishop to b5.",
          "text": "Play the Ruy Lopez: the bishop goes to b5 and pressures the knight that guards e5.",
          "prompt": "Play the first five moves of the Ruy Lopez.",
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
          "explain": "A pin-like pressure on the defender of e5, and the king soon castles.",
          "done": "Yes! Bb5 pressures the defender of e5, and the king soon castles."
        },
        {
          "type": "move",
          "say": "Black to play. Answer the Italian: e5, Nc6, Bc5.",
          "text": "Black answers the Italian: develop with e5, Nc6 and the bishop to c5.",
          "prompt": "Answer the Italian.",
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
          "explain": "The Giuoco Piano: both sides develop quickly and fight for the centre.",
          "done": "Exactly. Copy White's development. This is the Giuoco Piano."
        },
        {
          "type": "move",
          "say": "Strike the centre at once: play the Scotch with d4.",
          "text": "Strike the centre at once with d4.",
          "prompt": "Play the Scotch.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Move your d-pawn two squares.",
          "explain": "The Scotch opens the game and gets the pieces active.",
          "done": "That's it. The Scotch opens the game and gets the pieces active."
        },
        {
          "type": "move",
          "say": "Black to play. Develop Nf6, then answer Ng5 with d5.",
          "text": "White may jump with Ng5. Answer ...Nf6 first, and when the knight jumps, hit the centre with ...d5.",
          "prompt": "Play ...Nf6 and meet Ng5 with d5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g8f6",
            "f3g5",
            "d7d5"
          ],
          "check": "legal",
          "hint": "Two Knights Defence.",
          "explain": "...Nf6 hits e4, and ...d5 is the standard reply to Ng5. Black is fine.",
          "done": "Right. ...Nf6 hits e4, and ...d5 is the standard reply to Ng5."
        },
        {
          "type": "move",
          "say": "Your knight is attacked. Retreat it to f3.",
          "text": "White took the e5 pawn in the Petroff and Black kicked the knight with ...d6. Retreat it to f3.",
          "prompt": "Retreat the knight after ...d6.",
          "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "e5f3",
            "f6e4",
            "d2d4"
          ],
          "check": "legal",
          "hint": "Knight back to f3.",
          "explain": "Nf3 Nxe4 d4 is the main Petroff line.",
          "done": "Yes! Nf3 Nxe4 d4 is the main Petroff line."
        },
        {
          "type": "move",
          "say": "Black to play. Ask the bishop a question: ...a6.",
          "text": "White plays the Ruy Lopez. Ask the bishop a question with a pawn move.",
          "prompt": "Answer 3.Bb5 with ...a6.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "a7a6",
            "b5a4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...a6 asks the bishop to decide, then Nf6 develops.",
          "done": "Spot on. ...a6 asks the bishop to decide, then ...Nf6 develops."
        },
        {
          "type": "move",
          "say": "Play the Italian's third move: bishop to c4.",
          "prompt": "Play the Italian Game's third move.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4"
          ],
          "hint": "The bishop on f1 goes to c4.",
          "explain": "3.Bc4 is the Italian Game. 3.Bb5 is the Ruy Lopez and 3.d4 is the Scotch.",
          "done": "Yes! 3.Bc4 is the Italian. Bb5 is the Ruy Lopez and d4 the Scotch."
        }
      ]
    }
  ]
};
