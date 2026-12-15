// Chapter 5, section 6: Traps and common mistakes.
export default {
  "id": "c5s6",
  "title": "Traps and common mistakes",
  "blurb": "Spot them, set them, avoid them.",
  "lessons": [
    {
      "id": "c5s6l1",
      "title": "Fool's mate and Scholar's mate",
      "goal": "Mate in a few moves, and how to stop it",
      "steps": [
        {
          "type": "move",
          "text": "White's f- and g-pawns opened the diagonal to the king. Checkmate in one!",
          "prompt": "Give the fastest checkmate.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
          "line": [
            "d8h4"
          ],
          "check": "legal",
          "hint": "The queen slides to the h4-square.",
          "explain": "Qh4# is checkmate: the king cannot go anywhere and nothing can block. Never open your king's diagonal early.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Scholar's mate: queen and bishop gang up on f7. Black ignored the threat.",
          "prompt": "Deliver Scholar's mate.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
          "line": [
            "h5f7"
          ],
          "check": "legal",
          "hint": "Capture the pawn on f7 with the queen.",
          "explain": "Qxf7# works because f7 is guarded only by the king, and the bishop on c4 protects the queen."
        },
        {
          "type": "move",
          "text": "White threatens Qxf7#. Hit the queen and stay safe.",
          "prompt": "Stop Scholar's mate with a pawn.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks the queen.",
          "explain": "...g6 attacks the queen. After Qf3 Nf6 the knight blocks the f-file and Black is a move ahead.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Another way: defend f7 with the queen.",
          "prompt": "Defend f7.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "d8e7"
          ],
          "check": "legal",
          "hint": "A queen move protects f7.",
          "explain": "...Qe7 guards f7. Also ...Nh6 or ...g6 work.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White used a different move order: bishop first, then queen. Same answer.",
          "prompt": "Stop the mate threat.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Attack the queen with a pawn.",
          "explain": "The same defence works: ...g6 hits the queen, then ...Nf6.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "text": "Both attackers are on the board. Which two white pieces aim at f7?",
          "prompt": "Tap the squares of the pieces attacking f7.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "targets": [
            "c4",
            "h5"
          ],
          "explain": "The bishop on c4 and the queen on h5 both attack f7. Two attackers against one defender (the king) means danger."
        },
        {
          "type": "choose",
          "prompt": "What is the best way to stop Scholar's mate?",
          "options": [
            "Attack the queen or defend f7 (...g6, ...Qe7, ...Nh6)",
            "Ignore it",
            "Castle on move 2"
          ],
          "answer": 0,
          "explain": "Scholar's mate only works if you do not notice. Defend f7 or attack the queen.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3"
        }
      ]
    },
    {
      "id": "c5s6l2",
      "title": "Legall's mate",
      "goal": "A queen sacrifice that ends in mate",
      "themes": [
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "text": "Black has pinned your knight on f3. Develop the bishop and the knight.",
          "prompt": "Develop the bishop, then the knight.",
          "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "f1c4",
            "c8g4",
            "b1c3"
          ],
          "check": "legal",
          "hint": "The bishop goes to c4.",
          "explain": "Bc4 eyes f7 and Nc3 adds a developed piece. Black's pin on f3 is a bluff."
        },
        {
          "type": "move",
          "text": "Black thinks the knight is pinned and plays ...g6. Surprise!",
          "prompt": "Play the shock sacrifice: Nxe5.",
          "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
          "line": [
            "f3e5",
            "g4d1",
            "c4f7",
            "e8e7",
            "c3d5"
          ],
          "check": "legal",
          "hint": "Capture the e5 pawn with the pinned knight.",
          "explain": "Nxe5! Bxd1 Bxf7+ Ke7 Nd5#: three minor pieces checkmate the king. Black has the queen but the king is trapped."
        },
        {
          "type": "move",
          "text": "Now Black. How to avoid Legall's mate? Develop and unpin.",
          "prompt": "Avoid the trap: develop the knight.",
          "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 3 4",
          "line": [
            "g8f6",
            "h2h3",
            "g4h5"
          ],
          "check": "legal",
          "hint": "A knight move defends e4.",
          "explain": "...Nf6 develops and covers the squares. Do not grab for the knight on f3 too fast.",
          "orientation": "b"
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "choose",
          "prompt": "Why does Black's pin on f3 not win the knight?",
          "options": [
            "White gives up the queen for a forced mate",
            "The knight is not on f3",
            "Queens cannot be captured"
          ],
          "answer": 0,
          "explain": "The pinned knight captures anyway. Black wins the queen but is mated: a pin is only a threat if it wins something."
        },
        {
          "type": "move",
          "text": "Develop the bishop and knight safely and punish a pin.",
          "prompt": "Play Bc4 and Nc3.",
          "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
          "line": [
            "b1c3"
          ],
          "check": "legal",
          "hint": "A knight move.",
          "explain": "Nc3 sets the trap: if Black plays ...g6?? Nxe5 wins."
        }
      ]
    },
    {
      "id": "c5s6l3",
      "title": "The Fried Liver Attack",
      "goal": "What White hopes for and how to avoid it",
      "steps": [
        {
          "type": "move",
          "text": "Black took the pawn with the knight. Sacrifice!",
          "prompt": "Play the Fried Liver: Nxf7.",
          "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
          "line": [
            "g5f7",
            "e8f7",
            "d1f3"
          ],
          "check": "legal",
          "hint": "The knight on g5 captures on f7.",
          "explain": "Nxf7! Kxf7 Qf3+ drags the king into the open where it is hunted by the white pieces."
        },
        {
          "type": "move",
          "text": "After the queen check, the king goes to e6. White continues with Nc3.",
          "prompt": "Continue the attack.",
          "fen": "r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R w KQ - 2 8",
          "line": [
            "b1c3",
            "c6b4",
            "c3d5"
          ],
          "check": "legal",
          "hint": "A knight to c3 attacks d5.",
          "explain": "The black king is trapped in the centre. White has a very strong attack for the knight."
        },
        {
          "type": "move",
          "text": "Now Black. Avoid the trap with the right move after exd5.",
          "prompt": "Play 5...Na5, not Nxd5.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
          "line": [
            "c6a5",
            "c4b5",
            "c7c6"
          ],
          "check": "legal",
          "hint": "The knight retreats to a5.",
          "explain": "...Na5 keeps everything safe. After Bb5+ c6 the position is fine.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Finish the safe line: take on c6 and recapture.",
          "prompt": "Recapture on c6.",
          "fen": "r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq - 0 7",
          "line": [
            "b7c6",
            "b5e2",
            "h7h6"
          ],
          "check": "legal",
          "hint": "Capture with the b-pawn.",
          "explain": "...bxc6 Be2 h6 and Black has a lead in development for the pawn.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "text": "White's knight on g5 aims at f7. Which squares does it attack?",
          "prompt": "Tap every square the knight on g5 attacks.",
          "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
          "targets": [
            "h7",
            "f7",
            "e6",
            "h3",
            "f3",
            "e4"
          ],
          "rule": "attacks:g5",
          "explain": "The knight attacks f7, h7, e6, e4, f3, h3. f7 is the target."
        },
        {
          "type": "choose",
          "prompt": "What does White hope for in the Fried Liver?",
          "options": [
            "A king dragged to the centre with no pawn cover",
            "To trade queens",
            "To win the queen at once"
          ],
          "answer": 0,
          "explain": "White gives up a knight for two pawns and an exposed king. It is risky for both sides."
        }
      ]
    },
    {
      "id": "c5s6l4",
      "title": "Black's classic traps",
      "goal": "Set a trap, or dodge one",
      "steps": [
        {
          "type": "move",
          "text": "White grabbed the e5 pawn with the knight. Black can set a famous trap.",
          "prompt": "Play the Blackburne Shilling trap.",
          "fen": "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4",
          "line": [
            "d8g5",
            "e5f7",
            "g5g2",
            "h1f1",
            "g2e4"
          ],
          "check": "legal",
          "hint": "Attack both g2 and the knight on e5.",
          "explain": "The queen attacks g2 and e5. After Nxf7? Qxg2 Rf1 Qxe4+ Be2 Nf3# is checkmate."
        },
        {
          "type": "move",
          "text": "White got greedy and took the f7 pawn. Black now has a forced mate.",
          "prompt": "Deliver checkmate.",
          "fen": "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7",
          "line": [
            "d4f3"
          ],
          "check": "legal",
          "hint": "A knight jump gives mate.",
          "explain": "The knight gives check and the queen on e4 protects it, while the king is boxed in by its own pieces. Checkmate.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White's correct answer: take the knight and do not fall for the trap.",
          "prompt": "Take the knight.",
          "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "f3d4",
            "e5d4",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture on d4 with the knight.",
          "explain": "Nxd4 exd4 O-O is safe. Black has no trap here."
        },
        {
          "type": "move",
          "text": "Englund Gambit trap: White's bishop went to c3. Play the surprise.",
          "prompt": "Play ...Bb4!",
          "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6",
          "line": [
            "f8b4",
            "d1d2",
            "b4c3",
            "d2c3",
            "b2c1"
          ],
          "check": "legal",
          "hint": "A bishop move pins and attacks.",
          "explain": "...Bb4 attacks the bishop on c3, which guards the rook on a1. If White takes back on c3, Qc1# is mate. A classic Englund Gambit trap.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Englund Gambit: Black offers a pawn. White should take it and develop.",
          "prompt": "Take the pawn: 2.dxe5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "d4e5",
            "b8c6",
            "g1f3"
          ],
          "check": "legal",
          "hint": "A pawn captures on e5.",
          "explain": "dxe5 Nc6 Nf3 is simple. Black does not have enough for the pawn."
        },
        {
          "type": "choose",
          "prompt": "What is the lesson of these traps?",
          "options": [
            "Never take a free pawn without checking the threats",
            "Always grab pawns",
            "Never develop pieces"
          ],
          "answer": 0,
          "explain": "In every trap the poisoned pawn bites back. Before grabbing material, check what your opponent threatens."
        }
      ]
    },
    {
      "id": "c5s6l5",
      "title": "Elephant and Noah's Ark traps",
      "goal": "Two more traps to know",
      "steps": [
        {
          "type": "move",
          "text": "Queen's Gambit: Black can set the Elephant Trap. White takes on d5 and plays the greedy knight.",
          "prompt": "Set the Elephant Trap: ...Nxd5.",
          "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
          "line": [
            "f6d5",
            "g5d8",
            "f8b4",
            "d1d2",
            "b4d2"
          ],
          "check": "legal",
          "hint": "The knight takes on d5.",
          "explain": "...Nxd5! Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8: the queens trade and Black finishes a piece up for a pawn.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White should avoid greed. Develop instead.",
          "prompt": "Avoid the trap: play e3.",
          "fen": "r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
          "line": [
            "e2e3",
            "f8e7",
            "g1f3"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4.",
          "explain": "e3 is the safe, normal move. Do not grab a pawn if it opens your bishop to a queen trade."
        },
        {
          "type": "move",
          "text": "Noah's Ark trap in the Ruy Lopez: a pawn push traps a bishop.",
          "prompt": "Play ...c5.",
          "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
          "line": [
            "c7c5",
            "d4d5",
            "c8e6",
            "d5c6",
            "e6d7"
          ],
          "check": "legal",
          "hint": "A pawn move attacks the queen.",
          "explain": "...c5 and ...Be6 gain tempi. After Qc6+ Bd7 the queen has to move again.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "The pawn on c4 traps the bishop on b3.",
          "prompt": "Trap the bishop.",
          "fen": "r2qkbnr/3b1ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 5 11",
          "line": [
            "c5c4"
          ],
          "check": "legal",
          "hint": "A pawn attacks the bishop.",
          "explain": "The bishop on b3 has no safe squares: it is trapped by the pawn on c4. Black wins a piece.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "As White in the Ruy Lopez, do not rush the centre.",
          "prompt": "Avoid the Noah's Ark trap: play c3 first.",
          "fen": "r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "c2c3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4 without hurry.",
          "explain": "The trap needs White to rush d4 and Bb3. After c3 White builds the centre safely."
        },
        {
          "type": "choose",
          "prompt": "What do both traps have in common?",
          "options": [
            "A pawn or piece grabs 'free' material and loses a piece",
            "A quick mate",
            "A king walk"
          ],
          "answer": 0,
          "explain": "In both, taking material walks into a trap. Always check the next two moves."
        }
      ]
    },
    {
      "id": "c5s6l6",
      "title": "Chapter 5 test",
      "goal": "Show what you learned",
      "steps": [
        {
          "type": "move",
          "text": "Play the Italian Game.",
          "prompt": "Start with Nf3 and Bc4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4",
            "e7e5",
            "g1f3",
            "b8c6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "e4, Nf3 and Bc4.",
          "explain": "A classic start."
        },
        {
          "type": "move",
          "text": "Black answers the Ruy Lopez.",
          "prompt": "Ask the bishop a question.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "a7a6",
            "b5a4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...a6 and ...Nf6: a main line.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Black plays the Sicilian.",
          "prompt": "Take on d4.",
          "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
          "line": [
            "c5d4",
            "f3d4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Capture the pawn.",
          "explain": "The Open Sicilian: a rich position.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "White plays the Queen's Gambit.",
          "prompt": "Play the gambit.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4",
            "d7d5",
            "c2c4"
          ],
          "check": "legal",
          "hint": "d4 and c4.",
          "explain": "The Queen's Gambit offers a pawn for the centre."
        },
        {
          "type": "move",
          "text": "Black defends the Queen's Gambit solidly.",
          "prompt": "Play ...e6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "line": [
            "e7e6",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "A solid Queen's Gambit Declined.",
          "orientation": "b"
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "move",
          "text": "Avoid Scholar's mate as Black.",
          "prompt": "Stop the mate threat.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Hit the queen.",
          "explain": "The pawn move stops the threat and gains time.",
          "orientation": "b"
        }
      ]
    }
  ]
};
