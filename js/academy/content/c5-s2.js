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
          "type": "learn",
          "title": "Aim at f7",
          "text": "After 1.e4 e5 2.Nf3 Nc6 3.Bc4, the bishop points at f7, guarded only by the king.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "marks": {
            "squares": [
              {
                "sq": "f7",
                "color": "red"
              }
            ],
            "arrows": [
              {
                "from": "c4",
                "to": "f7",
                "color": "gold"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "Play the Italian: pawn, knight, then the bishop to c4.",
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
          "explain": "The bishop on c4 eyes f7 and prepares castling."
        },
        {
          "type": "squares",
          "text": "The bishop on c4 attacks a lot of squares. One of them is Black's weak spot.",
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
          "explain": "The bishop attacks f7 (guarded only by the king), e6, d5, b5, a6, b3 and d3. f7 is the target."
        },
        {
          "type": "move",
          "text": "Black copies the plan and brings the bishop out on the same diagonal.",
          "prompt": "Play the Giuoco Piano: bishop to c5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "f8c5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops the bishop, eyes f2 and keeps the game balanced. This is the Giuoco Piano, the quiet game.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Now build a big centre: first c3, then d4.",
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
          "explain": "c3 and d4 build a pawn centre and attack the bishop on c5."
        },
        {
          "type": "move",
          "text": "The bishop is attacked. Come with check and gain a tempo.",
          "prompt": "Check with the bishop.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6",
          "line": [
            "c5b4",
            "c1d2",
            "b4d2",
            "b1d2",
            "d7d5"
          ],
          "check": "legal",
          "hint": "The bishop goes back to b4 with check.",
          "explain": "Bb4+ forces White to block, then ...d5 hits the centre. A calm, equal game.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Prefer something calmer? Support the centre with d3 and castle.",
          "prompt": "Play the quiet Giuoco Pianissimo.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "d2d3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "d3 keeps things solid.",
          "explain": "The slow plan: d3, castle, then c3 and a king-side knight route. Less theory, same pressure on f7."
        },
        {
          "type": "choose",
          "prompt": "Which square is the key target in the Italian?",
          "options": [
            "h7",
            "f7",
            "a7"
          ],
          "answer": 1,
          "explain": "Before castling, f7 is guarded only by the king. Bc4 and a later Ng5 aim straight at it.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3"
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
          "text": "Instead of c4, put the bishop on b5. It pressures the knight that guards e5.",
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
          "explain": "Bb5 does not threaten anything yet. It is a long-term pressure on the knight, and it prepares to castle quickly."
        },
        {
          "type": "move",
          "text": "Black develops the bishop to a safe square, ready to castle.",
          "prompt": "Develop and prepare to castle.",
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 3 5",
          "line": [
            "f8e7",
            "f1e1",
            "b7b5"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to e7.",
          "explain": "Be7 protects e5 and the king-side castle. The rook then supports e4.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "The bishop is attacked by a pawn. Keep it on the long diagonal.",
          "prompt": "Retreat the bishop to b3.",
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
          "text": "Black can now castle and challenge the strong bishop.",
          "prompt": "Castle, then challenge the bishop.",
          "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
          "line": [
            "e8g8",
            "h2h3",
            "c6a5"
          ],
          "check": "legal",
          "hint": "Castle first; the knight can hop to a5 later.",
          "explain": "Na5 asks the bishop to trade or retreat. The Ruy Lopez is a slow, strategic fight.",
          "orientation": "b"
        },
        {
          "type": "choose",
          "prompt": "Why does Black play ...a6 on move three?",
          "options": [
            "It wins a pawn",
            "It asks the bishop to take on c6 or retreat",
            "It threatens mate"
          ],
          "answer": 1,
          "explain": "...a6 forces White to decide at once: take the knight, or retreat. If Bxc6 dxc6, Black gets two bishops for a damaged pawn structure.",
          "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4"
        },
        {
          "type": "move",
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
          "explain": "Bxc6 dxc6 gives Black doubled c-pawns. In the endgame, that is a lasting weakness."
        },
        {
          "type": "move",
          "text": "Black can strike back at once. Take the e4 pawn.",
          "prompt": "Play the Berlin: counterattack e4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "g8f6",
            "e1g1",
            "f6e4"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "The Berlin Defence is very solid. After O-O Nxe4, the e-pawn is lost for White's lead in development, and Black is fine.",
          "orientation": "b"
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
          "text": "Strike in the centre at once. Move d4, Black takes, you retake.",
          "prompt": "Play the Scotch Game.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Push the d-pawn two squares.",
          "explain": "d4 exd4 Nxd4 opens the position. Your pieces get active quickly."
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
          "explain": "The knight on d4 attacks c6, e6, b5, f5, b3, f3, c2 and e2. It eyes c6 especially."
        },
        {
          "type": "move",
          "text": "Black's bishop can hit the knight. Develop with tempo.",
          "prompt": "Attack the knight with a developing bishop.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "line": [
            "f8c5",
            "d4b3",
            "c5b6"
          ],
          "check": "legal",
          "hint": "The bishop from f8 goes to c5.",
          "explain": "Bc5 develops with tempo. After Nb3 Bb6 the bishop keeps its diagonal.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Black's other plan is to counterattack the centre with Nf6.",
          "prompt": "Counterattack with the knight.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "line": [
            "g8f6",
            "d4c6",
            "b7c6",
            "e4e5",
            "d8e7"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "After Nxc6 bxc6 e5, the queen goes to e7 and hits the e5 pawn.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White's pawn is attacked and the knight too. Defend and develop.",
          "prompt": "Defend e5 and attack the knight.",
          "fen": "r1b1kb1r/p1ppqppp/2p2n2/4P3/8/8/PPP2PPP/RNBQKB1R w KQkq - 1 7",
          "line": [
            "d1e2",
            "f6d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "The queen on e2 supports e5.",
          "explain": "Qe2 protects the pawn and pins the black queen to the king on the e-file. Then c4 kicks the knight."
        },
        {
          "type": "move",
          "text": "You can also sacrifice a pawn for development: the Scotch Gambit.",
          "prompt": "Develop with a gambit.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "f1c4",
            "f8c5",
            "c2c3"
          ],
          "check": "legal",
          "hint": "Develop the bishop instead of retaking.",
          "explain": "White gets quick development and attacking chances in return for a pawn. Black should be careful."
        },
        {
          "type": "choose",
          "prompt": "What is the idea of 3.d4?",
          "options": [
            "Open the centre so pieces get active fast",
            "Win a pawn by force",
            "Prepare castling"
          ],
          "answer": 0,
          "explain": "The d-pawn trades itself for Black's e-pawn, so the centre opens and your pieces get room to move.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3"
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
          "text": "Black attacks e4 with the other knight. White goes for f7.",
          "prompt": "Play 4.Ng5 against the Two Knights.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "f3g5"
          ],
          "check": "legal",
          "hint": "A knight jump aimed at f7.",
          "explain": "Ng5 attacks f7 twice (knight and bishop). Black has to be careful."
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
          "text": "Black's best answer is a counterattack in the centre: d5.",
          "prompt": "Hit the centre with d5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4",
          "line": [
            "d7d5",
            "e4d5",
            "c6a5"
          ],
          "check": "legal",
          "hint": "A pawn push in the centre. Then the knight goes to a5.",
          "explain": "d5 attacks the bishop; after exd5 the knight goes to a5, NOT Nxd5 (that walks into the Fried Liver). The bishop on c4 loses its diagonal.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White gives check to win a tempo; Black blocks with a pawn.",
          "prompt": "Check on b5.",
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
          "prompt": "After 4.Ng5 d5 5.exd5, why not 5...Nxd5?",
          "options": [
            "It starts the Fried Liver: 6.Nxf7!",
            "It loses a piece at once",
            "It is illegal"
          ],
          "answer": 0,
          "explain": "5...Nxd5? 6.Nxf7 drags the king out. 5...Na5 is the safe move.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5"
        },
        {
          "type": "move",
          "text": "Prefer something quiet as White? Play d3 and castle.",
          "prompt": "Play the quiet Two Knights.",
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
          "text": "When White plays d3, Black copies the Giuoco Pianissimo.",
          "prompt": "Answer with the bishop on c5.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 0 4",
          "line": [
            "f8c5",
            "c2c3",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The bishop eyes f2.",
          "explain": "A solid and balanced position. Black will castle and play ...a6.",
          "orientation": "b"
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
          "text": "White attacks e5. Answer with a move that defends AND develops.",
          "prompt": "Defend e5 by developing a knight.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "b8c6",
            "f1b5",
            "a7a6"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 defends the pawn and develops a piece. It is the most natural reply.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Another way is to counterattack with the other knight: the Petroff.",
          "prompt": "Play the Petroff: attack e4.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "g8f6",
            "f3e5",
            "d7d6"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "After Nxe5, do not take e4 at once. Kick the knight with ...d6 first.",
          "orientation": "b"
        },
        {
          "type": "move",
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
          "explain": "Nf3 Nxe4 d4 and White gets a space advantage. The game stays fully equal."
        },
        {
          "type": "move",
          "text": "Black has a solid structure. Build it with ...d5.",
          "prompt": "Fight for the centre with d5.",
          "fen": "rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 5",
          "line": [
            "d6d5",
            "f1d3",
            "f8e7"
          ],
          "check": "legal",
          "hint": "A pawn move to d5.",
          "explain": "d5 blocks White's centre and keeps the knight on e4 safe. A sound, equal Petroff.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "A famous Petroff trap: Black's knight went back to f6 too soon.",
          "prompt": "Spot the discovered check.",
          "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
          "line": [
            "e5c6"
          ],
          "check": "legal",
          "hint": "The queen on e2 stares at the black king through the knight.",
          "explain": "Nc6+ is a discovered check from the queen, and the knight also attacks the queen on d8. White wins the queen."
        },
        {
          "type": "choose",
          "prompt": "Which move defends e5 and develops a piece?",
          "options": [
            "d6",
            "Nc6",
            "f6"
          ],
          "answer": 1,
          "explain": "Nc6 defends e5 and develops. d6 is solid but passive. f6 weakens the king.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "The Philidor is solid but passive: ...d6.",
          "prompt": "Defend e5 with a pawn.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "d7d6",
            "d2d4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move defends e5.",
          "explain": "d6 supports e5 but blocks the bishop on c8. Black gets a cramped but flexible game.",
          "orientation": "b"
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
          "text": "Choose the Ruy Lopez setup.",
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
          "explain": "A pin on the defender of e5, and the king soon castles."
        },
        {
          "type": "move",
          "text": "Black reply to 3.Bc4 with the quiet bishop.",
          "prompt": "Answer the Italian.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "e7e5",
            "g1f3",
            "b8c6",
            "f1c4",
            "f8c5"
          ],
          "check": "legal",
          "hint": "Copy White's development.",
          "explain": "The Giuoco Piano: both sides develop quickly.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Strike the centre at once.",
          "prompt": "Play the Scotch.",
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
          "text": "White threatens Ng5. Counterattack in the centre.",
          "prompt": "Play ...Nf6 and meet Ng5 with d5.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "g8f6",
            "f3g5",
            "d7d5"
          ],
          "check": "legal",
          "hint": "Two Knights Defence.",
          "explain": "Nf6 hits e4, and ...d5 hits the centre. Black is fine.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White took the e5 pawn in the Petroff. Take back sensibly.",
          "prompt": "Retreat the knight after ...d6.",
          "fen": "rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "e5f3",
            "f6e4",
            "d2d4"
          ],
          "check": "legal",
          "hint": "Knight back to f3.",
          "explain": "The Petroff mainline."
        },
        {
          "type": "move",
          "text": "White plays the Ruy Lopez. Ask the bishop a question.",
          "prompt": "Answer 3.Bb5 with ...a6.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "a7a6",
            "b5a4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...a6 asks the bishop to decide, then Nf6 develops.",
          "orientation": "b"
        },
        {
          "type": "choose",
          "prompt": "Which opening starts 1.e4 e5 2.Nf3 Nc6 3.Bc4?",
          "options": [
            "Italian Game",
            "Ruy Lopez",
            "Scotch Game"
          ],
          "answer": 0,
          "explain": "3.Bc4 is the Italian. 3.Bb5 is the Ruy Lopez and 3.d4 is the Scotch.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3"
        }
      ]
    }
  ]
};
