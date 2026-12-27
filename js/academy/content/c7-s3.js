// Chapter 7, section 3: Defending.
export default {
  "id": "c7s3",
  "title": "Defending",
  "blurb": "Stay alive, then fight back.",
  "lessons": [
    {
      "id": "c7s3l1",
      "title": "What is he threatening?",
      "goal": "Find the threat before you choose a move",
      "themes": [
        "fork",
        "pin"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Black's bishop landed on g4. Tap the piece it attacks.",
          "prompt": "Tap the white piece the bishop on g4 attacks.",
          "fen": "r2qkb1r/ppp2ppp/2n2n2/3pp3/3P2b1/2N2N2/PPP1PPPP/R1BQKB1R w KQkq - 0 5",
          "targets": [
            "f3"
          ],
          "explain": "The bishop hits the knight on f3, and the queen stands behind it on d1. That is a pin: moving the knight would expose the queen.",
          "done": "Yes! The knight on f3 is pinned: the queen stands right behind it.",
          "hint": "Follow the bishop's diagonal toward the white pieces."
        },
        {
          "type": "squares",
          "say": "Black's knight on d4 wants to jump. Where does it fork?",
          "prompt": "Tap the square where the knight would give a fork.",
          "fen": "r1b1kb1r/ppp2ppp/5n2/4p3/3nP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq - 0 8",
          "targets": [
            "c2"
          ],
          "explain": "Nxc2+ gives check and attacks the rook on a1 at the same time. A fork wins material because you can only save one piece.",
          "done": "Spot on. A knight on c2 would check the king and hit the rook. That is a fork.",
          "hint": "Look for a pawn nothing is guarding."
        },
        {
          "type": "move",
          "say": "Now stop the fork. Capture the knight before it jumps.",
          "prompt": "Stop the fork on c2.",
          "fen": "r1b1kb1r/ppp2ppp/5n2/4p3/3nP3/2N2N2/PPP2PPP/R1B1KB1R w KQkq - 0 8",
          "line": [
            "f3d4"
          ],
          "hint": "Remove the piece that makes the threat.",
          "explain": "Taking the knight removes the fork. Bd3 would guard c2 as well, but capturing is cleaner.",
          "done": "Exactly. Take the piece that makes the threat and the threat is gone."
        },
        {
          "type": "move",
          "say": "Black's bishop pins your knight to the queen. Ask it a question.",
          "prompt": "Challenge the bishop that pins your knight.",
          "fen": "r2qkb1r/ppp2ppp/2n1pn2/3p4/3P2b1/2N2N2/PPP1PPPP/R1BQKB1R w KQkq - 0 6",
          "line": [
            "h2h3"
          ],
          "hint": "A pawn move can attack the bishop.",
          "explain": "h3 attacks the bishop. If it takes on f3, you recapture with the queen and nothing is lost.",
          "done": "Nice one. h3 makes the bishop decide, and the pin stops costing you.",
          "alt": [
            "e2e3"
          ]
        },
        {
          "type": "move",
          "say": "Black to move. White threatens Nxc7+, a fork. Remove the knight.",
          "prompt": "Stop the fork on c7.",
          "fen": "r1b1kb1r/ppp2ppp/2n2n2/3Np3/4P3/5N2/PPP2PPP/R1B1KB1R b KQkq - 0 8",
          "line": [
            "f6d5"
          ],
          "hint": "Capture the knight that is making the threat.",
          "explain": "The knight on d5 would fork the king and rook from c7. Nxd5 removes it at once.",
          "done": "Right. Same fork, other side of the board. Capture the forking knight.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "say": "Queen and bishop aim at one pawn. Tap it.",
          "prompt": "Tap the pawn White threatens to take with mate.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "targets": [
            "f7"
          ],
          "explain": "The queen on h5 and the bishop on c4 both hit f7, and only the king guards it. Qxf7 would be checkmate.",
          "done": "Yes. f7 is guarded only by the king, and two pieces aim at it.",
          "orientation": "b",
          "hint": "Both pieces look at the same pawn, guarded only by the king."
        },
        {
          "type": "move",
          "say": "Black to move. Stop the mate on f7, with tempo.",
          "prompt": "Stop Qxf7 mate and hit the queen.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3",
          "line": [
            "g7g6"
          ],
          "hint": "A pawn move can block the queen and attack it.",
          "explain": "g6 attacks the queen and cuts its line to f7. Qe7 would also guard f7, but g6 gains time.",
          "done": "Exactly. g6 stops the mate and kicks the queen at the same time.",
          "alt": [
            "d8e7"
          ],
          "orientation": "b"
        }
      ]
    },
    {
      "id": "c7s3l2",
      "title": "Trade off the attackers",
      "goal": "Swap off the pieces that attack your king",
      "steps": [
        {
          "type": "squares",
          "say": "Black's knight and queen are circling your king. Tap the knight.",
          "prompt": "Tap the black knight that hits g2 and h3.",
          "fen": "r4rk1/ppp2ppp/2n5/4p3/5n1q/P1NP4/1PP2PPP/R1B1QRK1 w - - 0 12",
          "targets": [
            "f4"
          ],
          "explain": "The knight on f4 is backed by the e5 pawn and eyes g2 and h3. With the queen on h4 it is the heart of Black's attack.",
          "done": "Yes. The knight on f4 is the attacker, and the queen supports it.",
          "hint": "It sits on a square a pawn protects."
        },
        {
          "type": "move",
          "say": "Take the attacker. Trade your bishop for that knight.",
          "prompt": "Trade off the dangerous knight.",
          "fen": "r4rk1/ppp2ppp/2n5/4p3/5n1q/P1NP4/1PP2PPP/R1B1QRK1 w - - 0 12",
          "line": [
            "c1f4"
          ],
          "hint": "Your bishop on c1 can capture it.",
          "explain": "After Bxf4 exf4 the attacker is gone. Fewer attackers means a safer king, so trading is a good way to defend.",
          "done": "Nice one. Fewer attackers means a safer king. The pressure fades."
        },
        {
          "type": "move",
          "say": "Black's bishop attacks your queen. Take it and swap queens.",
          "prompt": "Capture the bishop, then trade queens.",
          "fen": "r1bqk1nr/pp5p/3pp1p1/2p3b1/2P1P3/4Q3/PPP3PP/RNB1K2R w KQkq - 0 13",
          "line": [
            "e3g5",
            "d8g5",
            "c1g5"
          ],
          "hint": "Your queen can take the bishop, and your bishop backs it up.",
          "explain": "Qxg5 Qxg5 Bxg5 trades the queens and wins a piece. Queens leaving the board ends any attack on your king.",
          "done": "That's it. Queens off the board, and you finish a piece up."
        },
        {
          "type": "squares",
          "say": "Tap the two white pieces that attack the knight on e4.",
          "prompt": "Tap the two white pieces that attack the knight on e4.",
          "fen": "r4qk1/pp4pp/2pbp1b1/8/2PPn3/6P1/PP2Q1BP/R1B3K1 w - - 0 17",
          "targets": [
            "e2",
            "g2"
          ],
          "explain": "The bishop on g2 and the queen on e2 both attack e4. You can capture it with the piece you least mind trading.",
          "done": "Right. Both can take it. Capture with the piece you can spare.",
          "hint": "One is a bishop on the long diagonal."
        },
        {
          "type": "move",
          "say": "Remove the knight with your bishop. The queen guards the square.",
          "prompt": "Trade off the knight on e4.",
          "fen": "r4qk1/pp4pp/2pbp1b1/8/2PPn3/6P1/PP2Q1BP/R1B3K1 w - - 0 17",
          "line": [
            "g2e4",
            "g6e4",
            "e2e4"
          ],
          "hint": "Capture with the bishop and keep the queen behind it.",
          "explain": "Bxe4 Bxe4 Qxe4 removes the knight and puts your queen in the centre.",
          "done": "Good. Bxe4 Bxe4 Qxe4 and your queen takes over the centre."
        },
        {
          "type": "move",
          "say": "Black to move. White's knight on f5 is a big attacker. Trade it.",
          "prompt": "Trade off the knight on f5.",
          "fen": "r1b1qrk1/1pp2ppp/p1np4/5N1Q/4P3/2N5/PPP2PPP/R4RK1 b - - 0 12",
          "line": [
            "c8f5"
          ],
          "hint": "Your light bishop on c8 can capture it.",
          "explain": "Bxf5 exf5 removes the knight that supports the queen on h5. Without it the attack on h7 loses its punch.",
          "done": "Yes. The knight leaves the board and the attack slows down.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Black to move. Take back and trade off the strong knight.",
          "prompt": "Recapture and trade the knight on d4.",
          "fen": "r4rk1/p5p1/1q2p2p/3pPp2/3N4/1Pb1B1P1/P3QPKP/2R4R b - - 0 22",
          "line": [
            "c3d4",
            "h1d1",
            "d4e3"
          ],
          "hint": "Recapture with the bishop on c3.",
          "explain": "Bxd4 trades your bishop for the white knight and keeps your position simple and safe.",
          "done": "Right. Take back and the knight is gone. Simple trades keep you safe.",
          "orientation": "b"
        }
      ]
    },
    {
      "id": "c7s3l3",
      "title": "The counterattack",
      "goal": "Answer a threat with a bigger one",
      "themes": [
        "fork",
        "mateIn1"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Black's queen attacks yours. Before you run, look at h7.",
          "prompt": "Tap the pawn you can take with mate.",
          "fen": "r1bq1rk1/pp3ppp/2n1p3/2p5/7Q/3B4/PPP2PPP/R4RK1 w - - 0 14",
          "targets": [
            "h7"
          ],
          "explain": "h7 is guarded only by the king, and the bishop on d3 supports a queen capture. Qxh7 would be checkmate.",
          "done": "Yes. h7 is guarded only by the king, and your bishop backs the queen.",
          "hint": "Your bishop and queen both aim at it."
        },
        {
          "type": "move",
          "say": "Do not retreat. End the game instead.",
          "prompt": "Counterattack with mate.",
          "fen": "r1bq1rk1/pp3ppp/2n1p3/2p5/7Q/3B4/PPP2PPP/R4RK1 w - - 0 14",
          "line": [
            "h4h7"
          ],
          "hint": "The queen takes the pawn, supported by the bishop.",
          "explain": "Qxh7 is checkmate: the bishop protects the queen, the rook blocks f8 and the king has no square.",
          "done": "Checkmate! A bigger threat beats a smaller one every time."
        },
        {
          "type": "move",
          "say": "Black to move. Ignore the attack on your bishop. Mate!",
          "prompt": "Counterattack with mate.",
          "fen": "r4rk1/ppp2ppp/3b1n2/2P5/7q/2N5/PP3PPP/R1BQ1RK1 b - - 0 12",
          "line": [
            "h4h2"
          ],
          "hint": "Your bishop guards h2. Use it.",
          "explain": "Qxh2 is mate: the bishop on d6 protects the queen, so the king cannot take, and f1 is blocked by its own rook.",
          "done": "Mate! Your bishop guards the queen, so the king cannot take it.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "say": "A knight on e2 would fork two pieces. Tap them.",
          "prompt": "Tap the king and the rook a knight on e2 would fork.",
          "fen": "r1b2rk1/p3bppp/1pP1p3/1P6/4Nn2/2P2N2/RPB2PPP/2R3K1 b - - 2 17",
          "targets": [
            "c1",
            "g1"
          ],
          "explain": "A knight on e2 checks the king on g1 and attacks the rook on c1. White can only save one.",
          "done": "Yes. A knight on e2 gives check and hits the rook on c1.",
          "orientation": "b",
          "hint": "Look at the first rank."
        },
        {
          "type": "move",
          "say": "Do not defend. Attack first, with check.",
          "prompt": "Find the check that wins a rook.",
          "fen": "r1b2rk1/p3bppp/1pP1p3/1P6/4Nn2/2P2N2/RPB2PPP/2R3K1 b - - 2 17",
          "line": [
            "f4e2",
            "g1f1",
            "e2c1"
          ],
          "hint": "Your knight can give check from the e-file.",
          "explain": "Ne2+ forks king and rook. After the king moves, Nxc1 wins a whole rook.",
          "done": "Great. Ne2+ forks the king and the rook, and Nxc1 wins it.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Black attacks your knight. Reply with a check.",
          "prompt": "Counterattack with a check that also attacks the bishop.",
          "fen": "rq2k2r/pp3ppp/4p1n1/3pP3/1b6/2N3P1/PPP1QP1P/R3RK2 w kq - 3 15",
          "line": [
            "e2b5",
            "e8f8",
            "b5b4"
          ],
          "hint": "Your queen can check along the b-file.",
          "explain": "Qb5+ forces the king to move and attacks the bishop on b4. Then Qxb4+ wins it with check.",
          "done": "Yes! Qb5+ forces the king to move, then Qxb4+ wins the bishop."
        },
        {
          "type": "move",
          "say": "Black threatens a fork on c2. Hit back at the queen!",
          "prompt": "Counter with a bigger threat than the fork.",
          "fen": "2kr1b1r/ppp2ppp/5p2/5q2/3n4/3P4/PPPBBPPP/R2QK2R w KQ - 2 12",
          "line": [
            "e2g4",
            "d4c2",
            "e1f1",
            "f5g4",
            "d1g4"
          ],
          "hint": "Attack the black queen with a bishop.",
          "explain": "Bg4 attacks the queen. If Black forks on c2, you take the queen with Qxg4 coming in with check.",
          "done": "Excellent. Bg4 attacks the queen, so Black has no time for the fork."
        }
      ]
    },
    {
      "id": "c7s3l4",
      "title": "Run the king or block the line",
      "goal": "Get out of check the safe way",
      "themes": [
        "defensiveMove"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Check from a4! Tap the squares where you can block.",
          "prompt": "Tap the empty squares between the queen and your king.",
          "fen": "r3k2r/pp4p1/4p1n1/4P1qp/Q1PBb3/8/P3B1PP/R4RK1 b kq - 1 19",
          "targets": [
            "b5",
            "c6",
            "d7"
          ],
          "explain": "The queen checks along the diagonal a4, b5, c6, d7, e8. A piece on b5, c6 or d7 blocks the line.",
          "done": "Yes. A piece on b5, c6 or d7 blocks the line. That is one way out of check.",
          "orientation": "b",
          "hint": "The check runs along a diagonal from a4 to e8."
        },
        {
          "type": "move",
          "say": "Block with a piece that a pawn guards.",
          "prompt": "Block the check safely.",
          "fen": "r3k2r/pp4p1/4p1n1/4P1qp/Q1PBb3/8/P3B1PP/R4RK1 b kq - 1 19",
          "line": [
            "e4c6",
            "a4c6",
            "b7c6"
          ],
          "hint": "Put the bishop on the line, guarded by a pawn.",
          "explain": "Bc6 blocks, and the b7 pawn guards it. If the queen takes, you recapture with the pawn.",
          "done": "Right. Bc6 blocks, and the b7 pawn guards it. A guarded block is a safe block.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "A knight checks your king. Step away and attack the knight.",
          "prompt": "Run with the king and attack the knight.",
          "fen": "rnb3k1/p1p2p2/1p1p1N1p/3Pr3/4p3/2P1P3/P1P2PPP/2KR1B1R b - - 0 14",
          "line": [
            "g8g7",
            "f6e4",
            "e5e4"
          ],
          "hint": "The king steps next to the knight.",
          "explain": "Kg7 escapes the check and attacks the knight on f6. The knight has nowhere safe to go, so you win it.",
          "done": "That's it. Kg7 runs and hits the knight, which is now trapped.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "say": "The king is in check. Tap every square it can run to.",
          "prompt": "Tap every square the white king can step to.",
          "fen": "r1b2rk1/1pp3p1/p2p3p/2b1pp2/P1N1Pq2/2PP1N1P/1P3PPK/R2Q1R2 w - - 4 16",
          "targets": [
            "g1",
            "h1"
          ],
          "explain": "The king can step only to squares the queen and other pieces do not attack. Running is one choice, but not always the best one.",
          "done": "Good. Running is possible, but look at the next move before you choose.",
          "rule": "moves:h2",
          "hint": "Remember: the queen controls the diagonal."
        },
        {
          "type": "move",
          "say": "Do not run. Block with a pawn that attacks the queen.",
          "prompt": "Block the check and chase the queen.",
          "fen": "r1b2rk1/1pp3p1/p2p3p/2b1pp2/P1N1Pq2/2PP1N1P/1P3PPK/R2Q1R2 w - - 4 16",
          "line": [
            "g2g3",
            "f4f3",
            "d1f3"
          ],
          "hint": "A pawn step can block and attack at once.",
          "explain": "g3 blocks the check and attacks the queen. It has to flee, and Black gets into trouble.",
          "done": "Yes. g3 blocks the check and hits the queen. Blocking with tempo is strong."
        },
        {
          "type": "move",
          "say": "Black to move. Block the check with a rook that a pawn guards.",
          "prompt": "Block the queen check safely.",
          "fen": "6k1/pp3p2/1qn1r2p/8/4NPQB/1Pb5/P4P1P/4R1K1 b - - 1 25",
          "line": [
            "e6g6",
            "g4g6",
            "f7g6"
          ],
          "hint": "The rook can step onto the g-file.",
          "explain": "Rg6 blocks, and the f7 pawn guards it. If the queen takes, fxg6 trades queens and ends the attack.",
          "done": "Good. The rook is guarded by f7, so the block holds and queens come off.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Block the check with a bishop the rook guards.",
          "prompt": "Block the check and set a trap.",
          "fen": "2r2rk1/p3npbp/b3p1p1/3pP3/2pq1PPQ/2N5/PPP4P/R1B1R1K1 w - - 0 17",
          "line": [
            "c1e3",
            "d4e3",
            "e1e3"
          ],
          "hint": "Develop the bishop to the square between king and queen.",
          "explain": "Be3 blocks, and the rook on e1 guards it. If the queen takes, Rxe3 wins her for a bishop.",
          "done": "Yes! Be3 blocks, and the rook guards it. If the queen takes, you win her."
        }
      ]
    },
    {
      "id": "c7s3l5",
      "title": "Defence test",
      "goal": "Mix everything: find the best defensive move",
      "steps": [
        {
          "type": "move",
          "say": "White just took on f3. Recapture, but with check!",
          "prompt": "Recapture with a fork.",
          "fen": "1r1r2k1/1pp1bpp1/p6p/4n2N/3p2nP/3P1BP1/PPPQ1P2/R1B2RK1 b - - 0 21",
          "line": [
            "e5f3",
            "g1g2",
            "f3d2"
          ],
          "hint": "Your knight can take with check.",
          "explain": "Nxf3+ gives check and attacks the queen on d2. After the king moves, Nxd2 wins the queen.",
          "done": "Yes. Nxf3+ forks the king and the queen, and you win her.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Black to move. Your king is in check. Block safely.",
          "prompt": "Block the queen check.",
          "fen": "5r1k/2b2P2/1p5p/p1pB4/P1P4n/2QP1pqP/3B1RP1/6K1 b - - 1 33",
          "line": [
            "c7e5",
            "c3e5",
            "g3e5"
          ],
          "hint": "Use a bishop that is guarded by the queen.",
          "explain": "Be5 blocks and the queen on g3 guards it. If White takes, Qxe5 trades queens.",
          "done": "That's it. Be5 blocks, and your queen guards it. Queens trade off.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Black just castled. Find the check that also wins a bishop.",
          "prompt": "Win material with a check.",
          "fen": "r4rk1/1p4pp/pqpb1pn1/4pQ2/4P3/3P3P/PPPB1PP1/R4RK1 w - - 2 19",
          "line": [
            "f5e6",
            "g8h8",
            "e6d6"
          ],
          "hint": "Your queen can check from e6.",
          "explain": "Qe6+ attacks the king and the bishop on d6. After the king steps away, Qxd6 wins the bishop.",
          "done": "Nice. Qe6+ hits the king and the bishop at once, so you win it."
        },
        {
          "type": "move",
          "say": "Black checks with the queen. Block with a pawn that attacks it.",
          "prompt": "Block the check and chase the queen.",
          "fen": "r1b2rk1/1pp2pp1/p1n2b1p/4p3/5q2/2P2N1P/PPBN2PK/R2QR3 w - - 4 16",
          "line": [
            "g2g3",
            "f4f5",
            "c2f5"
          ],
          "hint": "A pawn step can block and attack at once.",
          "explain": "g3 blocks and attacks the queen. It has to move, and you win it by force.",
          "done": "Right. g3 blocks the check and hits the queen. Blocking with tempo wins."
        },
        {
          "type": "move",
          "say": "White's knight took on h6. Hit back with a check that forks.",
          "prompt": "Counterattack with a knight fork.",
          "fen": "rn2k1r1/p3qp2/bp1p3N/2pP2n1/2P1P3/2BB2P1/P2Q1P1P/2R2RK1 b q - 0 21",
          "line": [
            "g5f3",
            "g1g2",
            "f3d2"
          ],
          "hint": "Your knight can check from f3.",
          "explain": "Nf3+ forks the king and the queen on d2. After the king moves, Nxd2 wins her.",
          "done": "Spot on. Nf3+ forks the king and queen, and Nxd2 wins her.",
          "orientation": "b"
        },
        {
          "type": "move",
          "say": "Block the queen check and keep your eyes on the loose rook.",
          "prompt": "Block the check in the best way.",
          "fen": "r3k2r/p3npb1/1p2p1p1/7p/2Bq1P2/5Q1P/PP4P1/R1B2RK1 w kq - 0 16",
          "line": [
            "c1e3",
            "d4c4",
            "f3a8"
          ],
          "hint": "Develop the bishop to block.",
          "explain": "Be3 blocks the check. After the queen runs, Qxa8+ takes the loose rook with check.",
          "done": "Yes. Be3 blocks, and after the queen runs, Qxa8+ takes the rook."
        },
        {
          "type": "move",
          "say": "Find the knight capture that gives check.",
          "prompt": "Win material with a check.",
          "fen": "2r3k1/p4r1p/nn2ppp1/3q4/3PN2Q/1RP4P/P4PP1/2R3K1 w - - 2 30",
          "line": [
            "e4f6",
            "f7f6",
            "h4f6"
          ],
          "hint": "Take on f6 with your knight.",
          "explain": "Nxf6+ gives check. The rook must retake, and then your queen takes the rook on f6.",
          "done": "Excellent. Nxf6+ forces the rook to take, and your queen wins it."
        }
      ]
    }
  ]
};
