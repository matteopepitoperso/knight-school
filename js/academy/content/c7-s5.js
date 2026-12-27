// Chapter 7, section 5: Coordinating pieces.
export default {
  "id": "c7s5",
  "title": "Coordinating pieces",
  "blurb": "Make your pieces work as a team.",
  "lessons": [
    {
      "id": "c7s5l1",
      "title": "A knight on an outpost",
      "goal": "Plant a knight where no pawn can chase it",
      "steps": [
        {
          "type": "squares",
          "say": "Black's c and e pawns could still hit d5. Tap them.",
          "prompt": "Tap every black pawn that could one day attack d5.",
          "fen": "rnbqkb1r/ppp1pppp/3p1n2/8/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 0 1",
          "targets": [
            "c7",
            "e7"
          ],
          "hint": "Which pawns sit on the files next to d?",
          "explain": "A pawn attacks diagonally forward, so a pawn on c7 or e7 can step up and hit d5. Once they are gone, d5 is safe.",
          "done": "Right. Pawns on c7 and e7 could hit d5. Take them away and d5 is a hole."
        },
        {
          "type": "move",
          "say": "Black has no c-pawn and no e6 pawn. Plant the knight on d5.",
          "prompt": "Black can never kick a knight off d5. Play Nd5, an outpost.",
          "fen": "r1bqkb1r/5p1p/p1np1p2/1p2p3/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 10",
          "line": [
            "c3d5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d5"
              }
            ]
          },
          "hint": "Aim for the square in black's half that no pawn guards.",
          "explain": "d5 cannot be attacked by a pawn, so the knight stays for good. That is an outpost.",
          "done": "Yes! An outpost is a square in enemy territory that no enemy pawn can attack."
        },
        {
          "type": "squares",
          "say": "Two white knights, one is perfectly placed. Tap it.",
          "prompt": "Tap the white knight that sits on an outpost.",
          "fen": "r1bqkb1r/5p1p/p1np1p2/1p1Np3/4P3/N7/PPP2PPP/R2QKB1R b KQkq - 1 10",
          "targets": [
            "d5"
          ],
          "hint": "It is in black's half and supported by a pawn.",
          "explain": "The knight on d5 cannot be chased by pawns and the e4 pawn backs it up. The knight on a3 is still out of play.",
          "done": "Spot on. The knight on d5 is a monster: no pawn can ever hit it."
        },
        {
          "type": "move",
          "say": "Black pushed d5 and f5. Now e5 is a hole. Jump in!",
          "prompt": "Black's d and f pawns are gone from the e-file. Play Ne5.",
          "fen": "rnbqkb1r/pp4pp/2p1pn2/3p1p2/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq - 0 6",
          "line": [
            "f3e5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "e5"
              }
            ]
          },
          "hint": "Find the square between the two advanced pawns.",
          "explain": "No black pawn can ever attack e5, so the knight can sit there all game.",
          "done": "Nice one. The knight on e5 is annoying, safe and strong."
        },
        {
          "type": "squares",
          "say": "The knight on e5 has a friend. Tap the pawn that guards it.",
          "prompt": "Tap the white pawn that protects the knight on e5.",
          "fen": "rnbqkb1r/pp4pp/2p1pn2/3pNp2/2PP4/2N1P3/PP3PPP/R1BQKB1R b KQkq - 1 6",
          "targets": [
            "d4"
          ],
          "hint": "It stands diagonally behind the knight.",
          "explain": "An outpost is best when your own pawn backs it up. The d4 pawn guards e5, so a trade on e5 gives you a pawn there.",
          "done": "Exactly. The d4 pawn guards the knight. Pawn-supported outposts are the best."
        },
        {
          "type": "move",
          "say": "Your turn as Black. Find the outpost for the knight.",
          "prompt": "White has no pawn left to hit d4. Play Nd4.",
          "fen": "r2qkb1r/ppp2ppp/n1n5/4p3/1P2P3/P1NP1P2/5P1P/R1BQKB1R b KQkq - 0 10",
          "line": [
            "c6d4"
          ],
          "orientation": "b",
          "marks": {
            "squares": [
              {
                "sq": "d4"
              }
            ]
          },
          "hint": "Look for the square white's pawns can no longer reach.",
          "explain": "White has no c- or e-pawn left to attack d4, so the knight sits there for good.",
          "done": "That's it. A knight on d4 cramps White and nobody can chase it."
        },
        {
          "type": "move",
          "say": "White's d- and f-pawns guard no square on e4. Take it, Black!",
          "prompt": "The e4 square is an outpost for Black. Play Ne4.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/3P1P2/4PN2/PPP3PP/RNBQKB1R b KQkq - 0 5",
          "line": [
            "f6e4"
          ],
          "orientation": "b",
          "marks": {
            "squares": [
              {
                "sq": "e4"
              }
            ]
          },
          "hint": "Which square has no white pawn able to attack it?",
          "explain": "Pawns on d4 and f4 guard e5 and c5 and g5, but not e4. The knight lands safely.",
          "done": "Right. Look for the square the pawns skipped."
        }
      ]
    },
    {
      "id": "c7s5l2",
      "title": "Bishops: the pair and the bad one",
      "goal": "Win the bishop pair and free the bad bishop",
      "steps": [
        {
          "type": "squares",
          "say": "White has both bishops. Tap them.",
          "prompt": "Tap both white bishops.",
          "fen": "r1bq1rk1/pp3ppp/2n1pn2/2p5/2BP4/P1P1PN2/5PPP/R1BQ1RK1 b - - 0 10",
          "targets": [
            "c1",
            "c4"
          ],
          "hint": "One is on the first rank, one on c4.",
          "explain": "Two bishops against two knights is called the bishop pair. They cover both square colours.",
          "done": "Yes! Both bishops. That is the bishop pair, a quiet but lasting plus."
        },
        {
          "type": "move",
          "say": "Win the bishop pair. Ask the bishop on b4 a question.",
          "prompt": "Push a3 and make Black take on c3. Keep your bishops!",
          "fen": "r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 2 8",
          "line": [
            "a2a3",
            "b4c3",
            "b2c3"
          ],
          "alt": [
            "d4c5"
          ],
          "hint": "A small pawn move forces the bishop to decide.",
          "explain": "After a3, Black gives up the bishop for a knight. You now own both bishops.",
          "done": "Nice one. You got the bishop pair for free."
        },
        {
          "type": "move",
          "say": "Bishops love open lines. Open the centre, White!",
          "prompt": "Open the position for your bishops. Capture on e5.",
          "fen": "r1b1r1k1/ppq2ppp/2n2n2/2p1p3/3P4/P1PBPN2/2Q2PPP/R1B2RK1 w - - 2 13",
          "line": [
            "f3e5"
          ],
          "alt": [
            "d4e5"
          ],
          "hint": "Take the pawn that blocks the long diagonals.",
          "explain": "With pawns gone, the bishops see far. Exchanging in the centre favours the bishop pair.",
          "done": "Exactly. Open positions are where two bishops shine."
        },
        {
          "type": "squares",
          "say": "A bishop is bad when its own pawns block it. Count them.",
          "prompt": "Tap the black pawns on light squares, the bishop's own colour.",
          "fen": "2b1k3/p4p1p/4p3/3p4/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d5",
            "e6",
            "f7",
            "h7"
          ],
          "hint": "Which pawns share the bishop's colour?",
          "explain": "The c8 bishop moves on light squares. Pawns on light squares like d5, e6, f7 and h7 stand in its way.",
          "done": "Right. Pawns on its own colour block a bishop. That is a bad bishop."
        },
        {
          "type": "move",
          "say": "Get the bad bishop out before you lock it in with ...e6.",
          "prompt": "Develop the light-squared bishop outside the pawn chain.",
          "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R b KQkq - 0 4",
          "line": [
            "c8f5"
          ],
          "orientation": "b",
          "hint": "Bring it out in front of the pawns.",
          "explain": "The bishop on f5 sits outside the pawn chain, so e6 can come later without trapping it.",
          "done": "Yes! Bring the light bishop out before the pawns block it."
        },
        {
          "type": "move",
          "say": "Same trick in the Caro-Kann. Bring the c8 bishop out, Black.",
          "prompt": "Play Bf5 before the e-pawn closes the door.",
          "fen": "rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
          "line": [
            "c8f5"
          ],
          "orientation": "b",
          "hint": "The bishop belongs outside the pawn chain.",
          "explain": "On f5 the bishop is active and e6 can follow. A good bishop beats a bad one.",
          "done": "Spot on. Out first, pawns second."
        }
      ]
    },
    {
      "id": "c7s5l3",
      "title": "Rooks on open files and the seventh",
      "goal": "Put your rooks on open files and the seventh rank",
      "steps": [
        {
          "type": "squares",
          "say": "A file with no pawns on it is open. See how far the rook runs.",
          "prompt": "Tap every square the rook on e1 can reach.",
          "fen": "6k1/pp3ppp/8/8/8/8/PP3PPP/3QRK2 w - - 0 1",
          "targets": [
            "e2",
            "e3",
            "e4",
            "e5",
            "e6",
            "e7",
            "e8"
          ],
          "rule": "moves:e1",
          "hint": "No pawns block the e-file.",
          "explain": "With no pawns on the e-file, the rook runs all the way to e8.",
          "done": "Yes! On an open file the rook sees the whole board. That is where it loves to be."
        },
        {
          "type": "move",
          "say": "Rooks belong on open files. Put one on the e-file.",
          "prompt": "The e-file has no pawns. Place a rook on it.",
          "fen": "r4rk1/ppqn1ppp/2pb1n2/3p2B1/3P2b1/2PB1N2/PPQN1PPP/R4RK1 w - - 2 11",
          "line": [
            "f1e1"
          ],
          "alt": [
            "a1e1"
          ],
          "hint": "Move a rook to the file with no pawns.",
          "explain": "From e1 the rook eyes the whole file and pressures e7 and e8.",
          "done": "Right. Rooks on open files create threats. Pawns block them."
        },
        {
          "type": "move",
          "say": "The seventh rank is gold. Land a rook on c7.",
          "prompt": "Invade the seventh rank with your rook.",
          "fen": "r4rk1/pp3ppp/4pn2/8/8/4PN2/PP3PPP/2R2RK1 w - - 0 1",
          "line": [
            "c1c7"
          ],
          "hint": "Take the c-file to the seventh rank.",
          "explain": "A rook on the seventh attacks pawns that start there and pins the king to its back rank.",
          "done": "Spot on. The rook on the seventh rank is a thorn in their side."
        },
        {
          "type": "squares",
          "say": "The rook on c7 is hungry. Tap what it attacks.",
          "prompt": "Tap every black pawn the rook on c7 attacks.",
          "fen": "r4rk1/ppR2ppp/4pn2/8/8/4PN2/PP3PPP/5RK1 w - - 0 1",
          "targets": [
            "b7",
            "f7"
          ],
          "hint": "Look left and right along the seventh.",
          "explain": "A rook attacks along its rank and file until something blocks it. It hits b7 and, through d7 and e7, f7.",
          "done": "Exactly. The rook eyes b7 and f7. Black must defend both."
        },
        {
          "type": "move",
          "say": "Black to move. Invade the second rank.",
          "prompt": "Play Rc2 and attack White's pawns.",
          "fen": "2r3k1/pp3ppp/4p3/8/8/4P3/PP3PPP/R5K1 b - - 0 1",
          "line": [
            "c8c2"
          ],
          "orientation": "b",
          "hint": "Bring the rook to the 2nd rank.",
          "explain": "From c2 the rook attacks b2 and f2, White's pawns on the second rank.",
          "done": "Nice one. The seventh rank for you is the second rank for them."
        },
        {
          "type": "squares",
          "say": "One rook is on an open file. Find it.",
          "prompt": "Tap the white rook on the open file.",
          "fen": "r2r2k1/pp3ppp/4pn2/8/8/4PN2/PP3PPP/R2R2K1 w - - 0 1",
          "targets": [
            "d1"
          ],
          "hint": "Look for the file without pawns.",
          "explain": "The d-file has no pawns of either colour. The a-rook is stuck behind its own pawn.",
          "done": "Yes! The rook on d1 sees down the whole file. The one on a1 is asleep."
        }
      ]
    },
    {
      "id": "c7s5l4",
      "title": "Connect and double the rooks",
      "goal": "Connect your rooks, then double them",
      "steps": [
        {
          "type": "squares",
          "say": "Rooks team up once they see each other. Who is in between?",
          "prompt": "Tap the two pieces standing between White's rooks.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 w - - 0 8",
          "targets": [
            "c1",
            "d1"
          ],
          "hint": "Look along the first rank.",
          "explain": "Rooks are connected when nothing stands between them on the back rank.",
          "done": "Right. Bishop and queen block the rooks. Move them and the rooks protect each other."
        },
        {
          "type": "move",
          "say": "Connect the rooks. Only one piece is in the way.",
          "prompt": "Develop the last piece so the rooks protect each other.",
          "fen": "r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PPQ1BPPP/R1B2RK1 w - - 0 9",
          "line": [
            "c1d2"
          ],
          "alt": [
            "c1d2"
          ],
          "hint": "Move the bishop off the back rank.",
          "explain": "Now the rooks see each other and can swing to any file.",
          "done": "That's it. Connected rooks guard each other and shift fast."
        },
        {
          "type": "move",
          "say": "Rooks are better together. Double them on the c-file.",
          "prompt": "Bring the second rook behind the first. Play Rfc1.",
          "fen": "r4rk1/pp3ppp/4pn2/8/8/2R1PN2/PP3PPP/5RK1 w - - 0 1",
          "line": [
            "f1c1"
          ],
          "alt": [
            "c3c2"
          ],
          "hint": "Put the other rook on the same file behind the first.",
          "explain": "Two rooks on one file add up: the rear one backs up the front one.",
          "done": "Yes! Doubled rooks hit twice as hard."
        },
        {
          "type": "squares",
          "say": "Doubled rooks have a front and a back. Tap the front one.",
          "prompt": "Tap the rook in front.",
          "fen": "3r1rk1/5ppp/8/8/3R4/8/PP3PPP/3R2K1 w - - 0 1",
          "targets": [
            "d4"
          ],
          "hint": "The one closer to the enemy.",
          "explain": "The front rook attacks first, the back rook supports it from behind.",
          "done": "Right. The front rook leads, the rear rook stands guard."
        },
        {
          "type": "move",
          "say": "Doubled rooks on the d-file. Black's back rank is weak. Strike!",
          "prompt": "Capture on d8 and use your two rooks to mate.",
          "fen": "3r1rk1/5ppp/8/8/3R4/8/PP3PPP/3R2K1 w - - 0 1",
          "line": [
            "d4d8",
            "f8d8",
            "d1d8"
          ],
          "hint": "The front rook takes, the rear rook recaptures with check.",
          "explain": "Rxd8 Rxd8 Rxd8 is mate: the pawns block the king's escape.",
          "done": "Mate! Doubled rooks and a back rank are lethal."
        },
        {
          "type": "move",
          "say": "Claim the open c-file with a rook.",
          "prompt": "Put a rook on the c-file.",
          "fen": "2r2rk1/pp3ppp/4pn2/8/8/4PN2/PP3PPP/R4RK1 w - - 0 1",
          "line": [
            "a1c1"
          ],
          "alt": [
            "f1c1"
          ],
          "hint": "The file with no pawns is the c-file.",
          "explain": "The rook takes the open file and offers a trade. Controlling the file matters.",
          "done": "Nice one. The file is yours."
        },
        {
          "type": "move",
          "say": "Doubled on the c-file. Now invade the seventh!",
          "prompt": "Use the doubled rooks to land on the seventh.",
          "fen": "r4rk1/pp3ppp/4pn2/3p4/8/2R1PN2/PP3PPP/2R3K1 w - - 0 1",
          "line": [
            "c3c7"
          ],
          "hint": "The front rook lands on c7 with the rear one behind it.",
          "explain": "With the second rook behind it, the rook on c7 cannot be driven off by a trade.",
          "done": "Spot on. Doubled rooks plus the seventh rank is a winning recipe."
        }
      ]
    },
    {
      "id": "c7s5l5",
      "title": "Coordination test",
      "goal": "Mix everything you have learned",
      "steps": [
        {
          "type": "move",
          "say": "Black to move. Find the outpost.",
          "prompt": "Plant a knight where no white pawn can attack it.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/3P1P2/4PN2/PPP3PP/RNBQKB1R b KQkq - 0 5",
          "line": [
            "f6e4"
          ],
          "orientation": "b",
          "hint": "Which square do White's pawns skip?",
          "explain": "e4 is not guarded by d4 or f4. The knight lands safely.",
          "done": "Right. The pawns skipped it, so the knight stays."
        },
        {
          "type": "move",
          "say": "Develop the bishop outside the pawn chain, White.",
          "prompt": "Bring the dark bishop out before you lock it in.",
          "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "c1f4"
          ],
          "alt": [
            "c2c4"
          ],
          "hint": "The bishop belongs in front of the pawns.",
          "explain": "Bf4 puts the bishop outside the chain. It works and e3 can follow.",
          "done": "Yes! Out first, pawns second."
        },
        {
          "type": "move",
          "say": "Black to move. Double rooks and invade.",
          "prompt": "Play Rc2 with the doubled rooks.",
          "fen": "2r3k1/pp3ppp/2r1pn2/8/3P4/4PN2/PP3PPP/R4RK1 b - - 0 1",
          "line": [
            "c6c2"
          ],
          "orientation": "b",
          "hint": "Which rook goes to the second rank?",
          "explain": "The rook on c2 hits b2 and f2 with the other rook behind it.",
          "done": "Nice one. Doubled rooks, seventh rank."
        },
        {
          "type": "move",
          "say": "Black has the doubled rooks. Mate!",
          "prompt": "Use the back rank: strike on d1.",
          "fen": "3r2k1/pp3ppp/8/3r4/8/8/5PPP/3R1RK1 b - - 0 1",
          "line": [
            "d5d1",
            "f1d1",
            "d8d1"
          ],
          "orientation": "b",
          "hint": "Capture the rook on d1 and recapture with check.",
          "explain": "Rxd1 Rxd1 Rxd1 is mate on the back rank.",
          "done": "Mate! The back rank is the oldest trick."
        },
        {
          "type": "move",
          "say": "Black to move. Connect the rooks.",
          "prompt": "Move the last piece off the back rank.",
          "fen": "r1b2rk1/ppq1bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 b - - 0 9",
          "line": [
            "c8d7"
          ],
          "orientation": "b",
          "hint": "Move the bishop off the first rank.",
          "explain": "Now the rooks see each other.",
          "done": "That's it. Connected rooks are twice as safe."
        },
        {
          "type": "move",
          "say": "Black to move. Rooks love open files.",
          "prompt": "Put a rook on the open e-file.",
          "fen": "r4rk1/ppqn1ppp/2pb1n2/3p2B1/3P2b1/2PB1N2/PPQN1PPP/R4RK1 b - - 0 1",
          "line": [
            "f8e8"
          ],
          "alt": [
            "a8e8"
          ],
          "orientation": "b",
          "hint": "Pick the file with no pawns.",
          "explain": "The rook controls the whole file.",
          "done": "Exactly. The open file is yours."
        }
      ]
    }
  ]
};
