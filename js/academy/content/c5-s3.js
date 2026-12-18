// Chapter 5, section 3: Black against 1.e4.
export default {
  "id": "c5s3",
  "title": "Black against 1.e4",
  "blurb": "Sicilian, French and Caro-Kann.",
  "lessons": [
    {
      "id": "c5s3l1",
      "title": "The Sicilian Defence",
      "goal": "Fight for the centre with ...c5",
      "steps": [
        {
          "type": "move",
          "text": "Answer the king pawn with the c-pawn: it fights for d4 without copying White.",
          "prompt": "Play ...c5, then ...d6.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "c7c5",
            "g1f3",
            "d7d6"
          ],
          "check": "legal",
          "hint": "Push the pawn in front of the queen's bishop two squares.",
          "explain": "1...c5 attacks d4 and leads to an uneven fight. Black gets a central pawn majority later, White gets space and the initiative."
        },
        {
          "type": "squares",
          "text": "The c5 pawn is a thorn. See what it controls.",
          "prompt": "Tap the squares the c5 pawn attacks.",
          "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "b4",
            "d4"
          ],
          "rule": "attacks:c5",
          "explain": "It attacks b4 and d4. Taking control of d4 is the main idea of the Sicilian.",
          "marks": {
            "squares": [
              {
                "sq": "c5",
                "color": "blue"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "White opens the centre: the Open Sicilian.",
          "prompt": "Play d4, then Nxd4.",
          "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "d2d4",
            "c5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Push the d-pawn two squares.",
          "explain": "White trades the d-pawn for Black's c-pawn and gets a strong central knight on d4."
        },
        {
          "type": "move",
          "text": "Black gets a half-open c-file and develops with ...Nf6. Then comes the famous pawn move ...a6.",
          "prompt": "Play ...Nf6, then ...a6.",
          "fen": "rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4",
          "orientation": "b",
          "line": [
            "g8f6",
            "b1c3",
            "a7a6"
          ],
          "check": "legal",
          "hint": "A rook-pawn move that stops White's knight from using b5.",
          "explain": "...a6 stops Nb5 and Bb5+, prepares ...b5 and gives the bishop a retreat. The Najdorf is one of the most popular Sicilians."
        },
        {
          "type": "move",
          "text": "Another good setup: develop the knight to c6 at once.",
          "prompt": "Play ...Nc6, then ...cxd4.",
          "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "b8c6",
            "d2d4",
            "c5d4"
          ],
          "check": "legal",
          "hint": "A knight move that attacks d4.",
          "explain": "Nc6 adds a second attacker on d4. After d4 cxd4 the knight comes out."
        },
        {
          "type": "move",
          "text": "Play the white side of the same line.",
          "prompt": "Play Nxd4, then Nc3.",
          "fen": "r1bqkbnr/pp1ppppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "f3d4",
            "g8f6",
            "b1c3"
          ],
          "check": "legal",
          "hint": "Take back with the knight.",
          "explain": "Nxd4 Nf6 Nc3 and the game is open. White has the e-pawn, Black the c-file."
        },
        {
          "type": "choose",
          "text": "Think about what the rooks can do once Black's c-pawn is gone.",
          "prompt": "Black gives up the c-pawn to remove White's d-pawn. What does Black get?",
          "options": [
            "A half-open c-file for the rooks",
            "A free pawn",
            "A king-side attack"
          ],
          "answer": 0,
          "explain": "With no c-pawn, Black's rooks use the half-open c-file against White's queenside. The pawn trade is the core of the Sicilian."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s3l2",
      "title": "Sicilian plans",
      "goal": "Dragon, Yugoslav and Alapin",
      "steps": [
        {
          "type": "move",
          "text": "The Dragon: put the bishop on g7, where it looks down the long diagonal.",
          "prompt": "Play the Dragon: ...g6 and ...Bg7.",
          "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
          "orientation": "b",
          "line": [
            "g7g6",
            "c1e3",
            "f8g7"
          ],
          "check": "legal",
          "hint": "The pawn goes to g6 so the bishop can come out.",
          "explain": "...g6 and ...Bg7 make a king-side fianchetto. The bishop attacks the whole long diagonal."
        },
        {
          "type": "squares",
          "text": "The bishop on g7 now watches the long diagonal. Check its reach.",
          "prompt": "Tap every square the bishop on g7 attacks.",
          "fen": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7",
          "targets": [
            "h8",
            "h6",
            "f8",
            "f6"
          ],
          "rule": "attacks:g7",
          "explain": "It covers f6, f8, h8 and h6. The knight on f6 blocks the long diagonal for now; once it moves, the bishop eyes b2."
        },
        {
          "type": "move",
          "text": "White's usual plan: castle queenside and storm the kingside. Start with f3 and Qd2.",
          "prompt": "Play the Yugoslav plan: f3 and Qd2.",
          "fen": "rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7",
          "line": [
            "f2f3",
            "e8g8",
            "d1d2"
          ],
          "check": "legal",
          "hint": "A pawn to f3 supports e4 and the bishop.",
          "explain": "f3, Qd2 and long castling prepare a pawn storm. Black replies on the c-file."
        },
        {
          "type": "move",
          "text": "Black develops too: the queen's knight and the queen's bishop get ready for ...Rc8.",
          "prompt": "Develop with ...Nc6 then ...Bd7.",
          "fen": "rnbq1rk1/pp2ppbp/3p1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R b KQ - 2 8",
          "orientation": "b",
          "line": [
            "b8c6",
            "f1c4",
            "c8d7"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 and Bd7 get ready for ...Rc8. It's a race between kings."
        },
        {
          "type": "move",
          "text": "White can avoid all this with 2.c3, the Alapin. Meet the e-pawn with a knight attack.",
          "prompt": "Play ...Nf6, ...Nd5, then ...cxd4.",
          "fen": "rnbqkbnr/pp1ppppp/8/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "g8f6",
            "e4e5",
            "f6d5",
            "d2d4",
            "c5d4"
          ],
          "check": "legal",
          "hint": "The knight from g8 attacks e4.",
          "explain": "...Nf6 forces e5, then ...Nd5 and ...cxd4. Black has a healthy position."
        },
        {
          "type": "move",
          "text": "White plays the Alapin main line: develop and recapture.",
          "prompt": "Play Nf3, then cxd4.",
          "fen": "rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR w KQkq - 0 5",
          "line": [
            "g1f3",
            "b8c6",
            "c3d4"
          ],
          "check": "legal",
          "hint": "A knight move that controls d4.",
          "explain": "Nf3 Nc6 cxd4 and White has a nice centre. Black will play ...d6."
        },
        {
          "type": "choose",
          "text": "Think about which side Black attacks, and which side White attacks.",
          "prompt": "Where does Black usually attack in the Sicilian?",
          "options": [
            "In the centre only",
            "Along the c-file on the queenside",
            "Against the h-pawn"
          ],
          "answer": 1,
          "explain": "The half-open c-file and the queenside are Black's playground. White usually attacks the king, Black the queenside: a race."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s3l3",
      "title": "The French Defence",
      "goal": "Build a pawn chain with ...e6 and ...d5",
      "steps": [
        {
          "type": "move",
          "text": "The French: ...e6 and ...d5 make a solid pawn chain. You only have to defend d5.",
          "prompt": "Play the French: ...e6 then ...d5.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "e7e6",
            "d2d4",
            "d7d5"
          ],
          "check": "legal",
          "hint": "First e6, then d5.",
          "explain": "...e6 supports d5. Black is solid, but the bishop on c8 is a bit stuck behind the chain."
        },
        {
          "type": "squares",
          "text": "Your d5 pawn controls two squares. White's e-pawn is one of them.",
          "prompt": "Tap the squares the d5 pawn attacks.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "targets": [
            "c4",
            "e4"
          ],
          "rule": "attacks:d5",
          "explain": "It attacks c4 and e4. It is a challenge to the e4 pawn at once."
        },
        {
          "type": "move",
          "text": "White's main idea: advance with e5 and gain space. Black must attack the pawn chain.",
          "prompt": "Play e5, c3, then Nf3.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "e4e5",
            "c7c5",
            "c2c3",
            "b8c6",
            "g1f3"
          ],
          "check": "legal",
          "hint": "Push the e-pawn forward.",
          "explain": "e5 gains space and locks the centre. Black must attack the pawn chain."
        },
        {
          "type": "move",
          "text": "Attack the base of White's pawn chain. ...c5 and the knight on c6 already hit d4, and ...Qb6 adds pressure on b2.",
          "prompt": "Play ...Qb6 to pressure b2.",
          "fen": "r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 2 5",
          "orientation": "b",
          "line": [
            "d8b6"
          ],
          "check": "legal",
          "hint": "The queen goes to b6.",
          "explain": "...Qb6 attacks b2 along the b-file. It does not add an attacker to d4, because Black's own c5 pawn blocks the diagonal. The queen creates a second threat on the queenside."
        },
        {
          "type": "move",
          "text": "White can instead develop with Nc3 and Bg5 (the Classical). Pin the knight.",
          "prompt": "Play Bg5, then e5.",
          "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "c1g5",
            "f8e7",
            "e4e5"
          ],
          "check": "legal",
          "hint": "The bishop attacks the knight on f6.",
          "explain": "Bg5 pins the knight to the queen. Black plays Be7 to unpin."
        },
        {
          "type": "move",
          "text": "White chooses the Tarrasch, 3.Nd2. Black can hit d4 at once with ...c5.",
          "prompt": "Play ...c5, then ...exd5.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPPN1PPP/R1BQKBNR b KQkq - 1 3",
          "orientation": "b",
          "line": [
            "c7c5",
            "e4d5",
            "e6d5"
          ],
          "check": "legal",
          "hint": "A pawn move hits the d4 pawn.",
          "explain": "Against the Tarrasch, ...c5 hits d4 at once. After exd5 exd5 Black has an open, healthy position."
        },
        {
          "type": "choose",
          "text": "Think about where a pawn chain is weakest.",
          "prompt": "What is the French player's typical break?",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
          "options": [
            "...f5 at once",
            "...h5",
            "...c5, hitting the base of the pawn chain"
          ],
          "answer": 2,
          "explain": "...c5 hits d4, the base of White's chain. If the base falls, the whole chain collapses."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s3l4",
      "title": "The Caro-Kann",
      "goal": "Solid, with a free bishop",
      "steps": [
        {
          "type": "move",
          "text": "The Caro-Kann: ...c6 first, then ...d5. Solid like the French, but the c8 bishop stays free.",
          "prompt": "Play ...c6 and ...d5.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "c7c6",
            "d2d4",
            "d7d5"
          ],
          "check": "legal",
          "hint": "A pawn goes to c6 to support d5.",
          "explain": "...c6 supports d5 without blocking the c8 bishop. That is the big difference with the French."
        },
        {
          "type": "move",
          "text": "White defends e4 with the knight. Black takes, White retakes, and Black hits the knight with the bishop.",
          "prompt": "Play Nc3, Nxe4, then Ng3.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3",
            "d5e4",
            "c3e4",
            "c8f5",
            "e4g3"
          ],
          "check": "legal",
          "hint": "A knight move defends e4.",
          "explain": "After Nxe4, Black attacks the knight with ...Bf5. White's knight goes to g3."
        },
        {
          "type": "move",
          "text": "Black retreats the bishop to g6. When White pushes h4, ...h5 blocks the pawn.",
          "prompt": "Play ...Bg6, then ...h5.",
          "fen": "rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq - 2 5",
          "orientation": "b",
          "line": [
            "f5g6",
            "h2h4",
            "h7h5"
          ],
          "check": "legal",
          "hint": "A bishop retreat on the same diagonal.",
          "explain": "...Bg6 avoids the bishop trade for now. After h4, ...h5 stops the h5 push cold. Black's position is solid."
        },
        {
          "type": "move",
          "text": "White develops a knight, then pushes the h-pawn to harass the bishop.",
          "prompt": "Play Nf3, then h5.",
          "fen": "rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/6N1/PPP2PP1/R1BQKBNR w KQkq - 0 7",
          "line": [
            "g1f3",
            "b8d7",
            "h4h5"
          ],
          "check": "legal",
          "hint": "A knight move first.",
          "explain": "h5 attacks the bishop. Black plays ...Bh7 and the game is balanced."
        },
        {
          "type": "move",
          "text": "Against the Advance Variation (e5), put the bishop out before playing ...e6.",
          "prompt": "Play ...Bf5, then ...e6.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
          "orientation": "b",
          "line": [
            "c8f5",
            "g1f3",
            "e7e6"
          ],
          "check": "legal",
          "hint": "The bishop from c8 goes out to f5.",
          "explain": "...Bf5 first, then ...e6: that is why the Caro-Kann is more comfortable than the French."
        },
        {
          "type": "squares",
          "text": "The bishop is outside the pawn chain, so it sees a lot.",
          "prompt": "Tap every square the bishop on f5 attacks.",
          "fen": "rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4",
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
            "c2"
          ],
          "rule": "attacks:f5",
          "explain": "One diagonal runs e4, d3, c2 toward White's queenside; the other reaches g4, h3 and e6, d7. Outside the pawn chain, it is free."
        },
        {
          "type": "choose",
          "text": "Compare where the light bishop ends up in the French and in the Caro-Kann.",
          "prompt": "What is the Caro-Kann's main advantage over the French?",
          "options": [
            "The light bishop gets out before the pawn chain locks it in",
            "It wins a pawn",
            "It castles faster"
          ],
          "answer": 0,
          "explain": "In the French the c8 bishop is hemmed in by ...e6. In the Caro-Kann it comes out first."
        }
      ],
      "themes": [
        "opening"
      ]
    },
    {
      "id": "c5s3l5",
      "title": "Pick your reply to 1.e4",
      "goal": "Choose a defence and play it",
      "steps": [
        {
          "type": "move",
          "text": "Choose any sound reply to 1.e4: e5, c5, e6 or c6 all fight for the centre.",
          "prompt": "Answer 1.e4 with a good reply.",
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
          "hint": "Pick a pawn move that fights for the centre.",
          "explain": "All four are good defences. Pick the one that fits your style."
        },
        {
          "type": "move",
          "text": "You like sharp fights: the Open Sicilian. As White, push d4 and recapture with the knight.",
          "prompt": "Play d4, then Nxd4.",
          "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "d2d4",
            "c5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Open the centre.",
          "explain": "The Open Sicilian gives both sides chances for attack."
        },
        {
          "type": "move",
          "text": "You like solid chains and plans: the French.",
          "prompt": "Play ...d5, then ...Nf6.",
          "fen": "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "d7d5",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "The d-pawn jumps two squares.",
          "explain": "...d5 fights for the centre and the pawn chain is ready."
        },
        {
          "type": "move",
          "text": "You like solid but free pieces: the Caro-Kann.",
          "prompt": "Play ...d5, then ...dxe4.",
          "fen": "rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "d7d5",
            "b1c3",
            "d5e4"
          ],
          "check": "legal",
          "hint": "A centre pawn move.",
          "explain": "...d5 challenges e4. After Nc3 dxe4 Black gets a healthy position."
        },
        {
          "type": "choose",
          "text": "Match the style to the opening: which reply leads to the sharpest fights?",
          "prompt": "You like open, tactical positions with both sides attacking. Which defence?",
          "options": [
            "Caro-Kann",
            "Sicilian",
            "French"
          ],
          "answer": 1,
          "explain": "The Sicilian is the most combative reply: unbalanced pawn structures and attacks on both wings."
        },
        {
          "type": "move",
          "text": "Or play the classical game with ...e5: knight to c6 and bishop to c5.",
          "prompt": "Play ...Nc6, then ...Bc5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "orientation": "b",
          "line": [
            "b8c6",
            "f1c4",
            "f8c5"
          ],
          "check": "legal",
          "hint": "Knight to c6 then bishop to c5.",
          "explain": "The open game: simple development and a fast castle."
        },
        {
          "type": "move",
          "text": "Black chooses a Najdorf setup against the Open Sicilian. Play ...a6.",
          "prompt": "Play ...a6, then ...e5.",
          "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
          "orientation": "b",
          "line": [
            "a7a6",
            "c1e3",
            "e7e5"
          ],
          "check": "legal",
          "hint": "A rook-pawn move.",
          "explain": "The Najdorf: ...a6, then ...e5 to take space in the centre. It is a popular main line."
        }
      ],
      "themes": [
        "opening"
      ]
    }
  ]
};
