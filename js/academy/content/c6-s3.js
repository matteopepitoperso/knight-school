// Chapter 6, section 3: Squares and files.
export default {
  "id": "c6s3",
  "title": "Squares and files",
  "blurb": "Open lines, outposts and good bishops.",
  "lessons": [
    {
      "id": "c6s3l1",
      "title": "Open and half-open files",
      "goal": "Put your rooks on the lines that matter",
      "steps": [
        {
          "type": "squares",
          "say": "Open file, no pawns. Tap where the rook lands on the seventh.",
          "prompt": "Tap the square where the rook can land on the seventh rank.",
          "text": "An **open file** has no pawns on it. Rooks are strongest there. This d-file is open: the rook can run all the way up.",
          "fen": "4k3/pp2pppp/8/8/8/8/PP2PPPP/3RK3 w - - 0 1",
          "targets": [
            "d7"
          ],
          "explain": "The d-file has no pawns, so the rook reaches d7 in one move. From there it attacks along the whole seventh rank.",
          "marks": {
            "arrows": [
              {
                "from": "d1",
                "to": "d7",
                "color": "green"
              }
            ]
          },
          "done": "Yes! The file is open, so the rook reaches d7 in one move and hits the whole seventh rank."
        },
        {
          "type": "squares",
          "say": "Half-open: only an enemy pawn. Tap what the rook attacks.",
          "prompt": "Tap the black pawn this rook attacks.",
          "text": "A **half-open file** has only the enemy's pawn on it. Here White has no d-pawn, so the rook presses on Black's d6 pawn.",
          "fen": "4k3/ppp2ppp/3p4/8/8/8/PPP1PPPP/3RK3 w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "The rook attacks the first pawn it meets on a half-open file. Half-open files are where you attack enemy pawns.",
          "done": "Exactly. On a half-open file the rook attacks the first pawn it meets: d6."
        },
        {
          "type": "squares",
          "say": "Tap the fourth-rank squares that sit on open files.",
          "prompt": "Tap the squares on the fourth rank that lie on open files.",
          "text": "Which files have no pawns of either colour? Look from top to bottom.",
          "fen": "r3k2r/pp3ppp/8/8/8/8/PP3PPP/R3K2R w KQkq - 0 1",
          "targets": [
            "c4",
            "d4",
            "e4"
          ],
          "explain": "The c, d and e files have no pawns at all, so they are open. The a, b, f, g and h files still have pawns.",
          "done": "Right. The c, d and e files have no pawns at all, so they are open."
        },
        {
          "type": "move",
          "say": "Castle queenside. The rook lands on the open file.",
          "prompt": "Castle queenside and put a rook on the open file.",
          "text": "Castling long brings the rook to d1 in the same move. The d-file is open, so the rook is active at once.",
          "fen": "r3k2r/ppp1pppp/8/8/8/8/PPP1PPPP/R3K2R w KQkq - 0 1",
          "line": [
            "e1c1"
          ],
          "check": "legal",
          "hint": "Which castling move puts the rook on d1?",
          "explain": "O-O-O puts the king on c1 and the rook on d1, right on the open d-file.",
          "done": "Nice one. O-O-O puts the king on c1 and the rook on d1, right on the open d-file."
        },
        {
          "type": "move",
          "say": "Black to play. Bring a rook to the half-open d-file.",
          "prompt": "Use the half-open file: bring the rook to attack d3.",
          "text": "Black has no d-pawn, so the d-file is half-open for Black. Put a rook on it and attack the d3 pawn.",
          "fen": "r3k3/ppp1pppp/8/8/8/3P4/PPP2PPP/4K3 b - - 0 1",
          "line": [
            "a8d8"
          ],
          "check": "legal",
          "hint": "A rook move to the d-file.",
          "explain": "Rd8 puts the rook on a half-open file and attacks d3. Even if the pawn is defended, it ties White's pieces down.",
          "orientation": "b",
          "done": "Spot on. Rd8 hits the d3 pawn and ties White's pieces down."
        },
        {
          "type": "move",
          "say": "Bring the rook onto an open file.",
          "prompt": "Bring the rook onto an open file.",
          "fen": "4k3/pp2pppp/8/8/8/8/PP2PPPP/R3K3 w - - 0 1",
          "line": [
            "a1c1"
          ],
          "hint": "Which files have no pawns at all?",
          "explain": "An open file lets the rook reach the enemy camp. Behind your own pawns the rook is stuck, so move it to the open c-file.",
          "done": "That's it. Open files let the rook reach the enemy camp. Behind its own pawns it is stuck."
        }
      ]
    },
    {
      "id": "c6s3l2",
      "title": "Rook on the seventh",
      "goal": "Invade the seventh rank with a rook",
      "steps": [
        {
          "type": "squares",
          "say": "A rook on the seventh hits pawns at home. Tap its targets.",
          "prompt": "Tap the black pawns the rook on d7 attacks.",
          "text": "A rook on the **seventh rank** (the second rank for Black) attacks pawns that are still at home. Count the targets.",
          "fen": "6k1/pp1R1p1p/8/8/8/8/PP3PPP/6K1 w - - 0 1",
          "targets": [
            "b7",
            "f7"
          ],
          "explain": "From d7 the rook sees b7 to the left and f7 to the right. Both are pawns that can only be defended by pieces.",
          "done": "Yes! From d7 the rook sees b7 and f7. Only pieces can defend them."
        },
        {
          "type": "move",
          "say": "Rook to the seventh rank, your dream square.",
          "prompt": "Rook to the seventh rank.",
          "text": "The seventh rank is the rook's dream square. Get there.",
          "fen": "6k1/pp3p1p/8/8/8/8/PP3PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d7"
          ],
          "hint": "Use the open d-file.",
          "explain": "Rd7 attacks b7 and f7 and locks the black king to the back rank. It is a big plus for White.",
          "done": "Exactly. Rd7 attacks b7 and f7 and locks the king on the back rank."
        },
        {
          "type": "move",
          "say": "Your turn as Black. Take the second rank.",
          "prompt": "Do the same as Black: take the second rank.",
          "text": "For Black the same rule holds, one rank lower: the second rank. Use the open file.",
          "fen": "3r2k1/5ppp/8/8/8/7P/PP3PP1/6K1 b - - 0 1",
          "line": [
            "d8d2"
          ],
          "hint": "A rook move down the open d-file.",
          "explain": "Rd2 attacks the b2 pawn and eyes f2. White's pieces are stuck defending.",
          "orientation": "b",
          "done": "Nice one. For Black the second rank is the same prize. Rd2 hits b2 and eyes f2."
        },
        {
          "type": "move",
          "say": "Double the rooks on the seventh. Bring in the second one.",
          "prompt": "Double the rooks on the seventh rank.",
          "text": "With two rooks on the seventh, nothing can stand up to them. Bring in the second rook with a threat.",
          "fen": "6k1/pp3pp1/7p/8/8/8/PPR2PPP/2R3K1 w - - 0 1",
          "line": [
            "c2c7"
          ],
          "hint": "Go to the seventh rank with the rook on c2.",
          "explain": "Rc7 attacks b7 and f7 at once, and the second rook can follow. Two rooks on the seventh are called 'pigs'.",
          "done": "Beautiful. Rc7 hits b7 and f7 at once. Two rooks on the seventh are called pigs."
        },
        {
          "type": "puzzles",
          "theme": "skewer",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "move",
          "say": "Where would a rook hurt most? Take the seventh rank.",
          "prompt": "Where does the rook hurt most? Take the seventh rank.",
          "fen": "6k1/1p3p1p/p5p1/8/8/8/PP3PPP/2R3K1 w - - 0 1",
          "line": [
            "c1c7"
          ],
          "hint": "Use the open c-file.",
          "explain": "The pawns on the seventh rank are the ones most players leave undefended, and the king is boxed in behind them. Rc7 hits b7 and f7.",
          "done": "Right. A rook there attacks the pawns most players leave loose and boxes the king in."
        }
      ]
    },
    {
      "id": "c6s3l3",
      "title": "Outposts",
      "goal": "Plant a knight where no pawn can chase it",
      "steps": [
        {
          "type": "squares",
          "say": "An outpost is guarded by your pawn, safe from theirs. Tap it.",
          "prompt": "Tap the outpost square for the white knight.",
          "text": "An **outpost** is a square in the enemy half that your pawn protects and no enemy pawn can ever attack. A knight there is a monster. Find it.",
          "fen": "r2q1rk1/pp3ppp/2n5/8/2P1P3/5N2/PP3PPP/R2Q1RK1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "d5 is protected by c4 and e4, and Black has no c or e pawn that could attack it. A white knight there cannot be chased away.",
          "done": "Yes! c4 and e4 guard d5, and Black has no c or e pawn to attack it."
        },
        {
          "type": "move",
          "say": "Land the knight on the outpost.",
          "prompt": "Land the knight on the outpost.",
          "text": "Put the knight on the outpost square.",
          "fen": "r2q1rk1/pp3ppp/2n5/8/2P1P3/4N3/PP3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "e3d5"
          ],
          "hint": "The square in the centre that no black pawn controls.",
          "explain": "Nd5 is protected by two pawns and is untouchable by black pawns. From d5 it hits c7, e7, b6 and f6.",
          "done": "Nice one. Nd5 is untouchable by pawns and hits c7, e7, b6 and f6."
        },
        {
          "type": "squares",
          "say": "Black has an outpost too. Tap the knight sitting on it.",
          "prompt": "Tap the black knight that sits on an outpost.",
          "text": "Black has an outpost too. A knight is supported by a pawn, and White has no pawn that can attack the square.",
          "fen": "r4rk1/pp3ppp/8/3p4/4n3/8/PPP3PP/R4RK1 w - - 0 1",
          "targets": [
            "e4"
          ],
          "explain": "White has no d, e or f pawn, so nothing can ever kick the knight, and the d5 pawn supports it. A strategic problem for White.",
          "done": "Exactly. White has no d, e or f pawn, so nothing can kick that knight."
        },
        {
          "type": "move",
          "say": "Plan the route: knight to c3, then d5.",
          "prompt": "Reroute the knight to the outpost in two moves.",
          "text": "Knights take a few moves to get to the right square. Start the journey: b1 to c3 and then d5.",
          "fen": "r2q1rk1/pp3ppp/2np4/8/2P1P3/8/1P3PPP/RN1Q1RK1 w - - 0 1",
          "line": [
            "b1c3",
            "a7a6",
            "c3d5"
          ],
          "hint": "The first step goes to c3.",
          "explain": "Nc3 and Nd5 bring the worst piece to the best square. Planning a route is one of the most useful skills in chess.",
          "done": "Spot on. Nc3 then Nd5 brings the worst piece to the best square."
        },
        {
          "type": "move",
          "say": "Support the knight on d5 with a pawn.",
          "prompt": "Make the outpost safe by supporting it with a pawn.",
          "text": "The knight on d5 is a tempting target. Put a pawn behind it so that any trade on d5 leaves White better.",
          "fen": "r2q1rk1/pp3ppp/2n5/3N4/8/8/PPP1PPPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c2c4"
          ],
          "alt": [
            "e2e4"
          ],
          "hint": "A pawn on the c or e file.",
          "explain": "c4 or e4 supports the knight on d5. A knight on an outpost with a pawn behind it is very hard to dislodge.",
          "done": "Right. A pawn behind the knight makes the outpost very hard to remove."
        },
        {
          "type": "squares",
          "say": "Pawn support and no enemy pawn to attack. Tap the outpost.",
          "prompt": "Tap the outpost: a pawn guards it and no black pawn can attack it.",
          "fen": "4k3/pp2p1pp/2p5/8/3P4/5N2/PP3PPP/4K3 w - - 0 1",
          "targets": [
            "e5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d4",
                "color": "blue"
              }
            ]
          },
          "explain": "Pawn support plus no enemy pawn that can kick the piece is what makes an outpost permanent. Here d4 guards e5 and Black has no d or f pawn.",
          "done": "That's it. Protected by d4 and out of reach of pawns, e5 is a permanent outpost."
        }
      ]
    },
    {
      "id": "c6s3l4",
      "title": "Good and bad bishops",
      "goal": "Spot your bad bishop and free it",
      "steps": [
        {
          "type": "squares",
          "say": "A bad bishop is hemmed in by its own pawns. Tap White's.",
          "prompt": "Tap White's bad bishop.",
          "text": "A **bad bishop** is one whose own pawns stand on its colour and block it. White's pawns are on dark squares, so which bishop is hemmed in?",
          "fen": "4k3/pp3ppp/8/8/3P4/2P1P3/PP3PPP/2B1KB2 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "The pawns on c3, d4 and e3 are on dark squares, so the dark-squared bishop on c1 is blocked by them. The bishop on f1 is the good one.",
          "done": "Right. The pawns sit on dark squares, so the dark-squared bishop on c1 is blocked."
        },
        {
          "type": "squares",
          "say": "Same idea for Black. Tap Black's bad bishop.",
          "prompt": "Now tap Black's bad bishop.",
          "text": "Same idea on the other side of the board. Black's pawns stand on light squares.",
          "fen": "2b1k3/pp3ppp/2p1p3/3p4/8/8/PP3PPP/4K3 b - - 0 1",
          "targets": [
            "c8"
          ],
          "explain": "The pawns on c6, d5 and e6 are on light squares and block the light-squared bishop. It is the classic bad bishop.",
          "orientation": "b",
          "done": "Yes! Pawns on c6, d5 and e6 block the light-squared bishop. A classic bad bishop."
        },
        {
          "type": "move",
          "say": "Bring the bad bishop out before locking in your pawns.",
          "prompt": "Develop the dark-squared bishop outside the pawn chain.",
          "text": "A well-known trick: play the bad bishop out before locking in your pawns. Bring it out before e3.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "c1f4"
          ],
          "check": "legal",
          "hint": "The diagonal c1-h6 is open now.",
          "explain": "Bf4 puts the bishop outside its own pawn chain before it gets locked in behind e3. It stays a good piece.",
          "done": "Spot on. Bf4 sits outside the pawn chain, so it stays a good piece."
        },
        {
          "type": "move",
          "say": "Fianchetto! Put the bishop on the long diagonal.",
          "prompt": "Put the bishop on the long diagonal.",
          "text": "A fianchetto (bishop on g7 or b2) gives a bishop a long open diagonal. Play it as Black.",
          "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 3 4",
          "line": [
            "f8g7"
          ],
          "hint": "The bishop goes behind the g6 pawn.",
          "explain": "Bg7 uses the long diagonal and watches the centre from afar. The bishop is placed on a diagonal that pawns cannot block.",
          "orientation": "b",
          "done": "Nice one. Bg7 watches the centre along a diagonal pawns cannot block."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on g2 attacks.",
          "prompt": "Tap every square the bishop on g2 attacks.",
          "text": "On the long diagonal the bishop sees far. Count its squares.",
          "fen": "4k3/pp3ppp/8/8/8/8/PP3PBP/6K1 w - - 0 1",
          "targets": [
            "f1",
            "h1",
            "f3",
            "h3",
            "e4",
            "d5",
            "c6",
            "b7"
          ],
          "rule": "attacks:g2",
          "explain": "The bishop reaches from g2 all the way to b7 along the long diagonal. That is a good bishop at work.",
          "done": "Exactly. From g2 it reaches all the way to b7 along the long diagonal."
        },
        {
          "type": "squares",
          "say": "Two bishops cover both colours. Tap the light-squared bishop.",
          "prompt": "Tap the light-squared bishop.",
          "fen": "4k3/pp3ppp/8/8/8/8/PP3PPP/2B1KB2 w - - 0 1",
          "targets": [
            "f1"
          ],
          "explain": "Two bishops cover both colours of squares and work best when the position opens. The c1 bishop is dark-squared and the f1 bishop is light-squared.",
          "done": "Yes! One bishop on each colour covers every square. The pair is best when the board opens."
        }
      ]
    },
    {
      "id": "c6s3l5",
      "title": "Knights, bishops and space",
      "goal": "Pick the right piece and gain space",
      "steps": [
        {
          "type": "squares",
          "say": "Space is control. Tap the three pawns that claim it.",
          "prompt": "Tap the three white pawns that give White space.",
          "text": "**Space** means controlling more squares in the centre and the enemy half. Pawns on the fourth rank claim it.",
          "fen": "r1bq1rk1/pp2ppbp/2np1np1/8/2PPP3/2N1BN2/PP2BPPP/R2Q1RK1 w - - 0 9",
          "targets": [
            "c4",
            "d4",
            "e4"
          ],
          "explain": "Pawns on c4, d4 and e4 take away squares from Black's pieces. The side with more space has more room to manoeuvre.",
          "done": "Exactly. Pawns on c4, d4 and e4 take squares away from Black's pieces."
        },
        {
          "type": "move",
          "say": "Gain space in the centre with a pawn.",
          "prompt": "Gain space in the centre with a pawn.",
          "text": "In the French the advance e5 grabs space and cramps Black's pieces.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "e4e5"
          ],
          "alt": [
            "b1c3",
            "b1d2"
          ],
          "check": "legal",
          "hint": "A pawn move to the fifth rank.",
          "explain": "e5 gains space and takes the f6 square away from the knight. The side with more space has an easier game, as long as the pawn stays healthy.",
          "done": "Nice one. e5 grabs space and takes f6 away from the knight."
        },
        {
          "type": "squares",
          "say": "In an open position the bishop sees far. Tap its squares.",
          "prompt": "Tap every square the bishop on c4 attacks.",
          "text": "In an open position a bishop sees many squares at once. A knight would only reach eight near ones.",
          "fen": "4k3/pp3ppp/8/8/2B5/8/PP3PPP/4K3 w - - 0 1",
          "targets": [
            "a2",
            "b3",
            "d5",
            "e6",
            "f7",
            "b5",
            "a6",
            "d3",
            "e2",
            "f1"
          ],
          "rule": "attacks:c4",
          "explain": "Bishops love open positions with pawns on both wings. Knights are better in closed positions, where they can jump over the pawns.",
          "done": "Yes! Bishops love open positions with pawns on both wings."
        },
        {
          "type": "move",
          "say": "Closed position: start the knight's journey with Ne2.",
          "prompt": "Reroute the knight through the closed position.",
          "text": "In a closed position the knight is the better piece because it jumps. Start its journey with a flexible square.",
          "fen": "4k3/pp3p1p/2p1p1p1/3pP3/3P4/2P5/PP3PPP/4K1N1 w - - 0 1",
          "line": [
            "g1e2"
          ],
          "check": "legal",
          "hint": "A square from which the knight can go to f4 or g3.",
          "explain": "Ne2 heads toward f4 and g3. In a locked position, knights jump over the pawns and bishops cannot.",
          "done": "Spot on. Ne2 heads for f4 or g3. Knights jump over pawns, bishops cannot."
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "move",
          "say": "Locked pawns? Knights jump over them. Hop to f4.",
          "prompt": "The pawns are locked. Hop the knight to f4.",
          "fen": "4k3/pp3p1p/2p1p1p1/3pP3/3P4/2P5/PP2NPPP/4K3 w - - 0 1",
          "line": [
            "e2f4"
          ],
          "hint": "From e2 the knight can jump to f4.",
          "explain": "Knights jump, so closed pawn chains do not bother them. Bishops need open diagonals.",
          "done": "Right. Knights hop over locked pawns. Bishops need open diagonals."
        }
      ]
    },
    {
      "id": "c6s3l6",
      "title": "Test: squares and files",
      "goal": "Use files, outposts and bishops in real positions",
      "steps": [
        {
          "type": "squares",
          "say": "Tap White's bad bishop.",
          "text": "A bishop is bad when its own pawns stand on its colour and block it. Which white bishop is hemmed in?",
          "prompt": "Tap White's bad bishop.",
          "fen": "4k3/pp3ppp/4p3/3pP3/3P4/8/PP3PPP/2B1K3 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "The pawns on d4 and e5 are on dark squares, so the dark-squared bishop on c1 is hemmed in.",
          "done": "Right. The pawns on d4 and e5 are dark, so the c1 bishop is hemmed in."
        },
        {
          "type": "squares",
          "say": "Tap the black pawns the rook on b7 attacks.",
          "text": "A rook on the seventh rank attacks pawns still at home. Which black pawns does it hit?",
          "prompt": "Tap the black pawns the rook on b7 attacks.",
          "fen": "6k1/pR3p1p/8/8/8/8/P4PPP/6K1 w - - 0 1",
          "targets": [
            "a7",
            "f7"
          ],
          "explain": "Rb7 attacks a7 and f7 along the seventh rank. A rook there is a big strategic prize.",
          "done": "Yes! Rb7 hits a7 and f7 along the seventh rank. A big strategic prize."
        },
        {
          "type": "move",
          "say": "Rook to the seventh rank, up the open e-file.",
          "text": "The e-file is open. Put the rook on the seventh rank.",
          "prompt": "Rook to the seventh rank.",
          "fen": "6k1/pp3p1p/8/8/8/8/PP3PPP/4R1K1 w - - 0 1",
          "line": [
            "e1e7"
          ],
          "hint": "Use the open e-file.",
          "explain": "Re7 hits b7 and f7 and ties Black down. The rook is far more active than any defender.",
          "done": "Exactly. Re7 hits b7 and f7 and ties Black down."
        },
        {
          "type": "move",
          "say": "Occupy the outpost with the knight.",
          "text": "Find the central square your pawn protects and no black pawn can attack.",
          "prompt": "Occupy the outpost.",
          "fen": "r2q1rk1/pp3ppp/2np4/8/4P3/2N5/PP3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "check": "legal",
          "hint": "The square supported by e4 that no black pawn can attack.",
          "explain": "Nd5 is protected by e4 and no black pawn can hit it. It is the dream outpost.",
          "done": "Spot on. Nd5 is guarded by e4 and no black pawn can hit it."
        },
        {
          "type": "move",
          "say": "Prepare the fianchetto: make room for the f1 bishop.",
          "text": "Prepare the fianchetto: a pawn move makes room for the bishop on f1.",
          "prompt": "Prepare to put the bishop on the long diagonal.",
          "fen": "rnbqkbnr/pppppp1p/6p1/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 2",
          "line": [
            "g2g3"
          ],
          "check": "legal",
          "hint": "A pawn move that makes room for the f1 bishop.",
          "explain": "g3 followed by Bg2 puts the bishop on the long diagonal where it hits b7 and the centre.",
          "done": "That's it. g3 then Bg2 puts the bishop on the long diagonal."
        },
        {
          "type": "puzzles",
          "theme": "deflection",
          "count": 2,
          "minRating": 900,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        }
      ]
    }
  ]
};
