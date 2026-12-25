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
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Checkmate in one!",
          "text": "White's f- and g-pawns opened the diagonal to the king. This is Fool's mate: checkmate in one!",
          "prompt": "Give the fastest checkmate.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "d8h4"
          ],
          "check": "legal",
          "hint": "The queen slides to the h4-square.",
          "explain": "Qh4# is checkmate: the king cannot go anywhere and nothing can block. Never open your king's diagonal early.",
          "done": "Fool's mate! Qh4 is mate because White opened the king's diagonal. Never do that early."
        },
        {
          "type": "move",
          "say": "White to play. Checkmate on f7!",
          "text": "Scholar's mate: queen and bishop gang up on f7. Black ignored the threat. Deliver the mate.",
          "prompt": "Deliver Scholar's mate.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
          "line": [
            "h5f7"
          ],
          "check": "legal",
          "hint": "Capture the pawn on f7 with the queen.",
          "explain": "Qxf7# works because f7 is guarded only by the king, and the bishop on c4 protects the queen.",
          "done": "Scholar's mate! f7 is guarded only by the king, and the bishop protects the queen."
        },
        {
          "type": "move",
          "say": "White threatens Qxf7 mate. Hit the queen with a pawn.",
          "text": "White threatens Qxf7#. Hit the queen with a pawn and stay safe.",
          "prompt": "Stop Scholar's mate with a pawn.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move attacks the queen.",
          "explain": "...g6 attacks the queen. After Qf3 Nf6 the knight blocks the f-file and Black is a move ahead.",
          "done": "Spot on. ...g6 attacks the queen. After Qf3 Nf6 Black is a move ahead."
        },
        {
          "type": "move",
          "say": "White threatens Qxf7 mate. Defend f7 with the queen.",
          "text": "Another way to stop it: defend f7 with the queen.",
          "prompt": "Defend f7.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "d8e7"
          ],
          "check": "legal",
          "hint": "A queen move protects f7.",
          "explain": "...Qe7 guards f7. Also ...Nh6 or ...g6 work.",
          "done": "Yes! ...Qe7 guards f7. ...Nh6 or ...g6 work too."
        },
        {
          "type": "move",
          "say": "Same threat, same cure. Hit the queen with a pawn.",
          "text": "This time White played the bishop first, then the queen. The same answer works.",
          "prompt": "Stop the mate threat.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Attack the queen with a pawn.",
          "explain": "The same defence works: ...g6 hits the queen, then ...Nf6.",
          "done": "Right. ...g6 hits the queen, then ...Nf6 blocks the f-file."
        },
        {
          "type": "squares",
          "say": "Tap the two white pieces that attack f7.",
          "text": "Both attackers are on the board. Which two white pieces aim at f7?",
          "prompt": "Tap the squares of the pieces attacking f7.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "targets": [
            "c4",
            "h5"
          ],
          "explain": "The bishop on c4 and the queen on h5 both attack f7. Two attackers against one defender (the king) means danger.",
          "done": "Yes! Bishop on c4 and queen on h5: two attackers against one defender."
        },
        {
          "type": "move",
          "say": "White threatens mate on f7. Guard it with a knight: ...Nh6.",
          "prompt": "Guard f7 with a knight.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g8h6"
          ],
          "orientation": "b",
          "hint": "The knight on g8 hops to h6.",
          "explain": "Scholar's mate only works if you do not notice the threat. Attack the queen or defend f7 (...g6, ...Qe7, ...Nh6).",
          "done": "Yes! ...Nh6 defends f7. Attack the queen or add a defender: either stops the mate."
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
          "say": "Black pinned your f3 knight. Stay calm: Bc4, then Nc3.",
          "text": "Black has pinned your knight on f3. Do not panic: develop the bishop, then the other knight.",
          "prompt": "Develop the bishop, then the knight.",
          "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "f1c4",
            "c8g4",
            "b1c3"
          ],
          "check": "legal",
          "hint": "The bishop goes to c4.",
          "explain": "Bc4 eyes f7 and Nc3 adds a developed piece. Black's pin on f3 is a bluff.",
          "done": "Right. The pin ties the knight to your queen, but it's a bluff. Develop calmly."
        },
        {
          "type": "move",
          "say": "Shock sacrifice! Take e5 with the pinned knight.",
          "text": "Black thinks the knight is pinned and plays ...g6. Surprise: take the e5 pawn with the pinned knight!",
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
          "explain": "Nxe5! Bxd1 Bxf7+ Ke7 Nd5#: three minor pieces checkmate the king. Black has the queen but the king is trapped.",
          "done": "Nxe5! After Bxd1 Bxf7+ Ke7 Nd5 is mate. Two knights and a bishop trap the king."
        },
        {
          "type": "move",
          "say": "Black to play. Dodge the trap: ...Nf6 guards d5.",
          "text": "Now Black. To avoid Legall's mate, develop the king's knight so it guards d5.",
          "prompt": "Avoid the trap: develop the knight.",
          "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 3 4",
          "orientation": "b",
          "line": [
            "g8f6",
            "h2h3",
            "g4h5"
          ],
          "check": "legal",
          "hint": "A knight move defends e4.",
          "explain": "...Nf6 develops and guards the d5 square where Legall's mate happens. Do not take on f3 or e4 too fast.",
          "done": "Right. Nf6 guards d5, where Legall's mate happens. Don't grab on f3 or e4 too fast."
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "move",
          "say": "White to play. Finish Legall's mate with the knight.",
          "prompt": "Checkmate in one with the knight.",
          "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 0 7",
          "line": [
            "c3d5"
          ],
          "hint": "The knight on c3 jumps to d5, checking the king.",
          "explain": "Nd5 is checkmate. The pinned knight captured anyway: Black wins the queen but is mated. A pin only matters if it really wins something.",
          "done": "Nd5 is mate! A pin only matters if it wins something. White gave the queen for this."
        },
        {
          "type": "move",
          "say": "Set Legall's trap: develop the other knight to c3.",
          "text": "Black has pinned your knight with ...Bg4. Develop the other knight to c3: if Black plays ...g6?? next, Nxe5 wins.",
          "prompt": "Play Bc4 and Nc3.",
          "fen": "rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 4",
          "line": [
            "b1c3"
          ],
          "check": "legal",
          "hint": "A knight move.",
          "explain": "Nc3 sets the trap: if Black plays ...g6?? then Nxe5 wins.",
          "done": "Spot on. If Black plays ...g6 now, Nxe5 wins."
        }
      ]
    },
    {
      "id": "c5s6l3",
      "title": "The Fried Liver Attack",
      "goal": "What White hopes for and how to avoid it",
      "themes": [
        "sacrifice"
      ],
      "steps": [
        {
          "type": "move",
          "say": "White to play. Sacrifice the knight on f7!",
          "text": "Black took the pawn on d5 with the knight. Sacrifice on f7!",
          "prompt": "Play the Fried Liver: Nxf7.",
          "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
          "line": [
            "g5f7",
            "e8f7",
            "d1f3"
          ],
          "check": "legal",
          "hint": "The knight on g5 captures on f7.",
          "explain": "Nxf7! Kxf7 Qf3+ drags the king into the open where it is hunted by the white pieces.",
          "done": "Nxf7! Kxf7 Qf3+ drags the king into the open to be hunted."
        },
        {
          "type": "move",
          "say": "White to play. Keep the attack going: Nc3.",
          "text": "After the queen check, the king goes to e6. Continue with Nc3.",
          "prompt": "Continue the attack.",
          "fen": "r1bq1b1r/ppp3pp/2n1k3/3np3/2B5/5Q2/PPPP1PPP/RNB1K2R w KQ - 2 8",
          "line": [
            "b1c3",
            "c6b4",
            "c3d5"
          ],
          "check": "legal",
          "hint": "A knight to c3 attacks d5.",
          "explain": "The black king is trapped in the centre. White has a very strong attack for the knight.",
          "done": "Right. The black king is stuck in the centre, and White's attack is very strong."
        },
        {
          "type": "move",
          "say": "Black to play. Avoid the trap: ...Na5, not ...Nxd5.",
          "text": "Now Black. Avoid the trap with the right move after exd5. Play ...Na5, not ...Nxd5.",
          "prompt": "Play 5...Na5, not Nxd5.",
          "fen": "r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
          "orientation": "b",
          "line": [
            "c6a5",
            "c4b5",
            "c7c6"
          ],
          "check": "legal",
          "hint": "The knight retreats to a5.",
          "explain": "...Na5 keeps everything safe. After Bb5+ c6 the position is fine.",
          "done": "Yes! Na5 keeps everything safe. After Bb5+ c6 the position is fine."
        },
        {
          "type": "move",
          "say": "Black to play. Recapture on c6 with the b-pawn.",
          "text": "Finish the safe line: after Bb5+ c6 White takes on c6, so recapture.",
          "prompt": "Recapture on c6.",
          "fen": "r1bqkb1r/pp3ppp/2P2n2/nB2p1N1/8/8/PPPP1PPP/RNBQK2R b KQkq - 0 7",
          "orientation": "b",
          "line": [
            "b7c6",
            "b5e2",
            "h7h6"
          ],
          "check": "legal",
          "hint": "Capture with the b-pawn.",
          "explain": "...bxc6 Be2 h6 and Black has a lead in development for the pawn.",
          "done": "Right. After ...bxc6 Be2 h6, Black has a lead in development for the pawn."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on g5 attacks.",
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
          "explain": "The knight attacks f7, h7, e6, e4, f3, h3. f7 is the target.",
          "done": "Spot on. f7 is the target."
        },
        {
          "type": "squares",
          "say": "Two white pieces aim at f7. Tap them.",
          "prompt": "Tap the two white pieces that aim at f7.",
          "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
          "targets": [
            "c4",
            "g5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "f7",
                "color": "gold"
              }
            ]
          },
          "explain": "The bishop on c4 and the knight on g5 both hit f7. White gives up a knight for a pawn, hoping to drag Black's king into the open. It is risky for both sides.",
          "done": "Yes! Bishop and knight hit f7. White sacrifices to drag the king out with no pawn cover."
        }
      ]
    },
    {
      "id": "c5s6l4",
      "title": "Black's classic traps",
      "goal": "Set a trap, or dodge one",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Set the trap: ...Qg5, hitting g2 and the knight.",
          "text": "White grabbed the e5 pawn with the knight. Black can set a famous trap: the Blackburne Shilling.",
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
          "explain": "The queen attacks g2 and e5. After Nxf7? Qxg2 Rf1 Qxe4+ Be2 Nf3# is checkmate.",
          "done": "Yes! The queen hits g2 and e5. If Nxf7? Qxg2 Rf1 Qxe4+ Be2 Nf3 is mate."
        },
        {
          "type": "move",
          "say": "Black to play. Checkmate with the knight!",
          "text": "White took the f7 pawn, Black's queen took on e4 with check and White blocked with Be2. Now Black has a forced mate.",
          "prompt": "Deliver checkmate.",
          "fen": "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7",
          "orientation": "b",
          "line": [
            "d4f3"
          ],
          "check": "legal",
          "hint": "A knight jump gives mate.",
          "explain": "The knight gives check and the queen on e4 protects it, while the king is boxed in by its own pieces. Checkmate.",
          "done": "Beautiful. The queen guards the knight on f3, and the king is boxed in by its own pieces."
        },
        {
          "type": "move",
          "say": "White to play. Take the knight, don't grab more pawns.",
          "text": "White's correct answer to the Blackburne Shilling: take the knight, do not grab more pawns.",
          "prompt": "Take the knight.",
          "fen": "r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "f3d4",
            "e5d4",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Capture on d4 with the knight.",
          "explain": "Nxd4 exd4 O-O is safe. Black has no trap here.",
          "done": "Right. Nxd4 exd4 and castle: safe, and Black has no trap."
        },
        {
          "type": "move",
          "say": "Black to play. Spring the surprise: ...Bb4!",
          "text": "Englund Gambit trap: White's bishop went to c3 and Black's queen is on b2. Play the surprise.",
          "prompt": "Play ...Bb4!",
          "fen": "r1b1kbnr/pppp1ppp/2n5/4P3/8/2B2N2/PqP1PPPP/RN1QKB1R b KQkq - 1 6",
          "orientation": "b",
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
          "done": "Exactly. If White retakes on c3, Qc1 is mate. A classic Englund Gambit trap."
        },
        {
          "type": "move",
          "say": "White to play. Take the offered pawn: dxe5.",
          "text": "Englund Gambit: Black offers a pawn. As White, take it and develop.",
          "prompt": "Take the pawn: 2.dxe5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "d4e5",
            "b8c6",
            "g1f3"
          ],
          "check": "legal",
          "hint": "A pawn captures on e5.",
          "explain": "dxe5 Nc6 Nf3 is simple. Black does not have enough for the pawn.",
          "done": "Right. dxe5 Nc6 Nf3 is simple. Black does not have enough for the pawn."
        },
        {
          "type": "squares",
          "say": "Nxf7 looks free. Tap the black piece that punishes it.",
          "prompt": "Tap the black piece that makes Nxf7 a mistake.",
          "fen": "r1b1kbnr/pppp1ppp/8/4N1q1/2BnP3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5",
          "targets": [
            "g5"
          ],
          "explain": "In every trap the poisoned pawn bites back. Here the queen on g5 hits g2 and the knight, so grabbing f7 loses. Check what your opponent threatens before you take.",
          "done": "Spot on. The queen hits g2 and the knight, so Nxf7? loses. Check threats first."
        }
      ]
    },
    {
      "id": "c5s6l5",
      "title": "Elephant and Noah's Ark traps",
      "goal": "Two more traps to know",
      "themes": [
        "trappedPiece"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Black to play. Set the Elephant Trap: take d5 with the knight.",
          "text": "Queen's Gambit: Black can set the Elephant Trap. White grabbed on d5 with the knight, so take it back with the knight.",
          "prompt": "Set the Elephant Trap: ...Nxd5.",
          "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
          "orientation": "b",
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
          "done": "Yes! After Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8, Black has won a piece for a pawn."
        },
        {
          "type": "move",
          "say": "White to play. Avoid the greed: develop with e3.",
          "text": "White should avoid greed. Develop instead with e3.",
          "prompt": "Avoid the trap: play e3.",
          "fen": "r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5",
          "line": [
            "e2e3",
            "f8e7",
            "g1f3"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4.",
          "explain": "e3 is the safe, normal move. Do not grab a pawn if it opens your bishop to a queen trade.",
          "done": "Right. Never grab a pawn if it lets Black trade queens and win a piece."
        },
        {
          "type": "move",
          "say": "Black to play. Noah's Ark trap: hit the queen with ...c5.",
          "text": "The Noah's Ark trap in the Ruy Lopez: White's queen took on d4. Attack it with a pawn.",
          "prompt": "Play ...c5.",
          "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
          "orientation": "b",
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
          "done": "Right. ...c5 and ...Be6 gain time. After Qc6+ Bd7 the queen must move again."
        },
        {
          "type": "move",
          "say": "Trap the white bishop: push the c-pawn to c4.",
          "text": "The pawn on c4 traps the bishop on b3. Push it.",
          "prompt": "Trap the bishop.",
          "fen": "r2qkbnr/3b1ppp/p2p4/1ppQ4/4P3/1B6/PPP2PPP/RNB1K2R b KQkq - 5 11",
          "orientation": "b",
          "line": [
            "c5c4"
          ],
          "check": "legal",
          "hint": "A pawn attacks the bishop.",
          "explain": "The bishop on b3 has no safe squares: it is trapped by the pawn on c4. Black wins a piece.",
          "done": "Yes! The bishop on b3 has no safe square. Black wins a piece."
        },
        {
          "type": "move",
          "say": "White to play. Dodge the Noah's Ark trap: c3 before d4.",
          "text": "As White in the Ruy Lopez, do not rush the centre. Play c3 first.",
          "prompt": "Avoid the Noah's Ark trap: play c3 first.",
          "fen": "r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "c2c3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "A pawn move supports d4 without hurry.",
          "explain": "The trap needs White to rush d4 and Bb3. After c3 White builds the centre safely.",
          "done": "Right. The trap needs White to rush d4 and Bb3. c3 builds the centre safely."
        },
        {
          "type": "squares",
          "say": "Tap the 'free' pawn White should leave alone.",
          "prompt": "Tap the 'free' pawn that is really bait.",
          "fen": "r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6",
          "targets": [
            "d5"
          ],
          "explain": "In both traps a player takes 'free' material and loses a piece. Always check the next two moves before grabbing.",
          "done": "Spot on. Grabbing 'free' material loses a piece in both traps. Check the next two moves."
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
          "say": "White to play. The Italian Game: e4, Nf3, then Bc4.",
          "text": "Play the Italian Game: e4, Nf3 and Bc4.",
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
          "explain": "A classic start: pawn, knight, then the bishop to c4, eyeing f7.",
          "done": "Classic. Pawn, knight, then the bishop to c4, eyeing f7."
        },
        {
          "type": "move",
          "say": "Black to play. Ask the bishop a question with a pawn.",
          "text": "Black answers the Ruy Lopez. Ask the bishop a question with a pawn.",
          "prompt": "Ask the bishop a question.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "a7a6",
            "b5a4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...a6 asks the bishop to decide, and ...Nf6 develops. This is a main line.",
          "done": "Yes! ...a6 asks the bishop to decide, then ...Nf6 develops. A main line."
        },
        {
          "type": "move",
          "say": "Black to play. Take on d4 and develop.",
          "text": "Black plays the Sicilian. Take on d4 and develop.",
          "prompt": "Take on d4.",
          "fen": "rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3",
          "orientation": "b",
          "line": [
            "c5d4",
            "f3d4",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Capture the pawn.",
          "explain": "The Open Sicilian: a rich position where Black has the c-file and White has more space.",
          "done": "Right. The Open Sicilian: Black gets the c-file, White more space."
        },
        {
          "type": "move",
          "say": "White to play. Offer a pawn for the centre: d4, then c4.",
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
          "explain": "The Queen's Gambit offers a pawn for the centre, but White can win it back.",
          "done": "Spot on. The Queen's Gambit offers a pawn, but White can win it back."
        },
        {
          "type": "move",
          "say": "Black to play. Decline the gambit solidly: ...e6.",
          "text": "Black defends the Queen's Gambit solidly.",
          "prompt": "Play ...e6.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
          "orientation": "b",
          "line": [
            "e7e6",
            "b1c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "A pawn move.",
          "explain": "...e6 is a solid Queen's Gambit Declined: it supports d5.",
          "done": "Exactly. ...e6 supports d5. Solid."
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
          "say": "Black to play. Stop the mate threat: hit the queen with ...g6.",
          "text": "Avoid Scholar's mate as Black: hit the queen.",
          "prompt": "Stop the mate threat.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "g7g6",
            "h5f3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Hit the queen.",
          "explain": "The pawn move stops the threat and gains time by attacking the queen.",
          "done": "Right. The pawn stops the threat and gains time by attacking the queen."
        }
      ]
    }
  ]
};
