// Chapter 5, section 1: Opening principles.
export default {
  "id": "c5s1",
  "title": "Opening principles",
  "blurb": "Centre, development, castling.",
  "lessons": [
    {
      "id": "c5s1l1",
      "title": "Take the centre",
      "goal": "Claim the centre with a pawn",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the four central squares: d4, e4, d5 and e5.",
          "text": "The centre is d4, e4, d5 and e5. A piece there reaches almost every part of the board, and pawns there give your pieces room. Tap all four squares.",
          "prompt": "Tap the four central squares.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d4",
            "e4",
            "d5",
            "e5"
          ],
          "explain": "The centre is d4, e4, d5 and e5. Whoever controls it usually controls the game.",
          "done": "Yes! The centre squares reach the whole board. Control them and you steer the game."
        },
        {
          "type": "move",
          "say": "Fight for the centre. Push a centre pawn two squares.",
          "text": "Fight for the centre. Play the king pawn two squares.",
          "prompt": "Open with a centre pawn.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "alt": [
            "d2d4"
          ],
          "check": "legal",
          "hint": "Move the pawn in front of the king two squares.",
          "explain": "1.e4 takes space in the centre and opens lines for the queen and the king's bishop.",
          "done": "Exactly. e4 grabs space and opens lines for your queen and king's bishop."
        },
        {
          "type": "squares",
          "say": "Tap the two squares your e4 pawn attacks.",
          "text": "Your e4 pawn now controls two squares in front of it.",
          "prompt": "Tap the squares the e4 pawn attacks.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "targets": [
            "d5",
            "f5"
          ],
          "rule": "attacks:e4",
          "explain": "A pawn attacks the two squares diagonally in front of it. From e4 it watches d5 and f5.",
          "marks": {
            "squares": [
              {
                "sq": "e4",
                "color": "blue"
              }
            ]
          },
          "done": "Spot on. A pawn attacks diagonally forward, so e4 watches d5 and f5."
        },
        {
          "type": "move",
          "say": "Black to play. Take your share of the centre.",
          "text": "Black answers the same way. Take your share of the centre.",
          "prompt": "Play the move that fights for e4.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "e7e5"
          ],
          "alt": [
            "d7d5",
            "c7c5",
            "e7e6",
            "c7c6"
          ],
          "check": "legal",
          "hint": "Match White's pawn in the centre.",
          "explain": "1...e5 claims the same space for Black, so both sides now fight for d4 and d5.",
          "done": "Nice one. ...e5 claims the same space, so both sides now fight for d4 and d5."
        },
        {
          "type": "move",
          "say": "White opened with d4. Answer with a centre pawn: d5.",
          "text": "Against 1.d4, Black stakes a claim too. Put a pawn on d5.",
          "prompt": "Answer 1.d4 with a centre pawn.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "orientation": "b",
          "line": [
            "d7d5"
          ],
          "check": "legal",
          "hint": "Push the pawn in front of the queen two squares.",
          "explain": "1...d5 takes a central square and blocks White's d-pawn from advancing.",
          "done": "That's it. ...d5 takes a central square and blocks White's d-pawn."
        },
        {
          "type": "move",
          "say": "Challenge Black's e5 pawn with a pawn push: d4.",
          "text": "Pawns in the centre can be challenged. White strikes with d4.",
          "prompt": "Challenge the e5 pawn with a pawn.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "d2d4",
            "e5d4",
            "f3d4"
          ],
          "check": "legal",
          "hint": "Push the d-pawn two squares. Black will take it, then you take back with the knight.",
          "explain": "After d4 exd4 Nxd4 you have traded your d-pawn for Black's e-pawn, and your knight sits in the middle with a free hand.",
          "done": "Beautiful. After d4 exd4 Nxd4 you traded a pawn and your knight rules the centre."
        },
        {
          "type": "squares",
          "say": "Tap every square these two centre pawns control.",
          "prompt": "Tap every square the two centre pawns attack.",
          "fen": "4k3/8/8/8/3PP3/8/8/4K3 w - - 0 1",
          "targets": [
            "c5",
            "e5",
            "d5",
            "f5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d4",
                "color": "blue"
              },
              {
                "sq": "e4",
                "color": "blue"
              }
            ]
          },
          "explain": "Two centre pawns control c5, d5, e5 and f5. That is space, and it gives the pieces behind them room to move.",
          "done": "Yes! Centre pawns take squares from the enemy and give your pieces room."
        }
      ]
    },
    {
      "id": "c5s1l2",
      "title": "Knights first",
      "goal": "Develop knights, then bishops",
      "steps": [
        {
          "type": "move",
          "say": "Get a piece off the back row. Develop the king's knight to f3.",
          "text": "Develop means getting a piece off the back row. Knights go first: they have clear squares. Jump the king's knight out.",
          "prompt": "Develop the king's knight.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "check": "legal",
          "hint": "The knight on g1 jumps to f3, attacking e5.",
          "explain": "Nf3 develops a piece, controls the centre and attacks the e5 pawn all at once.",
          "done": "Yes! Nf3 develops a piece, controls the centre and attacks the e5 pawn."
        },
        {
          "type": "move",
          "say": "Black to play. Develop the knight that defends e5.",
          "text": "Black develops too. This knight also defends the e5 pawn.",
          "prompt": "Develop the queen's knight to defend e5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "b8c6"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 guards e5 and helps control d4.",
          "done": "Right. Nc6 guards e5 and helps control d4."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on f3 can reach.",
          "text": "A knight in the middle is worth more. Check where it can go.",
          "prompt": "Tap every square the knight on f3 can reach.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "targets": [
            "d4",
            "e5",
            "g5",
            "h4",
            "g1"
          ],
          "rule": "moves:f3",
          "explain": "From f3 the knight can capture on e5, hop to d4, g5 or h4, or go back to g1. The closer to the middle, the more squares it controls.",
          "marks": {
            "squares": [
              {
                "sq": "f3",
                "color": "blue"
              }
            ]
          },
          "done": "Nice one. From f3 it reaches e5, d4, g5, h4 and g1. The closer to the middle, the better."
        },
        {
          "type": "move",
          "say": "Bring a bishop out to c4. It points at f7, Black's weak spot.",
          "text": "Now a bishop. Put it on the diagonal that points at f7, Black's weakest square.",
          "prompt": "Develop the bishop to c4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4"
          ],
          "check": "legal",
          "hint": "The bishop on f1 slides out along the diagonal to c4.",
          "explain": "Bc4 eyes f7, Black's weakest point, and gets out before castling.",
          "done": "Spot on. Bc4 eyes f7 and gets out before you castle."
        },
        {
          "type": "move",
          "say": "Black to play. Develop the other knight to f6.",
          "text": "Black completes the set: the other knight comes out too.",
          "prompt": "Develop the king's knight.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "g8f6"
          ],
          "check": "legal",
          "hint": "The knight on g8 goes to f6.",
          "explain": "Nf6 attacks the e4 pawn and prepares to castle.",
          "done": "Exactly. Nf6 attacks the e4 pawn and prepares to castle."
        },
        {
          "type": "move",
          "say": "Develop the last knight: b1 to d2.",
          "text": "Only the b1 knight and the c1 bishop are still at home. Bring the knight out.",
          "prompt": "Develop the last knight.",
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6",
          "line": [
            "b1d2"
          ],
          "check": "legal",
          "hint": "The knight on b1 can go to d2.",
          "explain": "Nbd2 brings the last knight into play, ready for f1 or b3.",
          "done": "That's it. Nbd2 brings the last knight into play, ready for f1 or b3."
        },
        {
          "type": "move",
          "say": "Knights first. Their best squares are known. Play Nc3.",
          "prompt": "Develop the queen's knight to c3.",
          "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3"
          ],
          "hint": "The knight on b1 jumps to c3.",
          "explain": "A knight's best squares (f3, c3) are known early, while a bishop's best diagonal depends on the pawns. Knights first, then decide.",
          "done": "Yes! A knight's best squares are clear early. A bishop must wait and see the pawns."
        },
        {
          "type": "move",
          "say": "White to play. Pawn, knight, bishop: e4, Nf3, Bc4.",
          "text": "Put it all together: a centre pawn, a knight, then a bishop.",
          "prompt": "Play the full plan.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4",
            "e7e5",
            "g1f3",
            "b8c6",
            "f1c4"
          ],
          "check": "legal",
          "hint": "e4, then Nf3, then Bc4.",
          "explain": "A pawn to the centre, then a knight, then a bishop is a healthy start to almost any open game.",
          "done": "Beautiful. Centre pawn, knight, bishop: a healthy start to almost any open game."
        }
      ]
    },
    {
      "id": "c5s1l3",
      "title": "Castle early",
      "goal": "Get the king safe and the rook active",
      "steps": [
        {
          "type": "move",
          "say": "Castle kingside. Tuck the king away.",
          "text": "The bishop and knight are out, so the kingside is clear. Castle: it tucks the king behind its pawns and brings the rook into play. Aim to do it by about move 10.",
          "prompt": "Castle kingside.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the rook on h1.",
          "explain": "The king goes to g1 and the rook jumps to f1: safe king, active rook in one move.",
          "done": "Yes! The king hides on g1 and the rook jumps to f1. Safe king, active rook."
        },
        {
          "type": "squares",
          "say": "Where do the king and rook land after castling? Tap both.",
          "text": "The king moves two squares and the rook hops over it.",
          "prompt": "Tap where the king and rook finish after White castles.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "targets": [
            "g1",
            "f1"
          ],
          "explain": "King to g1 and rook to f1. These are the two squares after kingside castling.",
          "done": "Right. King to g1 and rook to f1, the two squares after kingside castling."
        },
        {
          "type": "move",
          "say": "Black to play. Castle kingside.",
          "text": "Black is ready too. Do not leave the king in the centre.",
          "prompt": "Castle kingside.",
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 1 6",
          "orientation": "b",
          "line": [
            "e8g8"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the h8 rook.",
          "explain": "Black's king reaches g8 and the rook f8, away from the centre.",
          "done": "Exactly. The king reaches g8 and the rook f8, away from the centre."
        },
        {
          "type": "move",
          "say": "Castle queenside. The king goes to c1.",
          "text": "Queenside castling needs b, c and d to be empty. The king goes to c1.",
          "prompt": "Castle queenside.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/3P1B2/2N5/PPPQPPPP/R3KBNR w KQkq - 2 5",
          "line": [
            "e1c1"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the a1 rook.",
          "explain": "Long castling puts the king on c1 and the rook on d1. It needs all three squares between them to be empty.",
          "done": "Nice one. Long castling needs b, c and d empty. The king lands on c1, the rook on d1."
        },
        {
          "type": "squares",
          "say": "White cannot castle here. Tap the square that stops it.",
          "prompt": "Tap the square that stops White from castling.",
          "fen": "5rk1/6pp/8/8/8/8/6PP/4K2R w K - 0 1",
          "targets": [
            "f1"
          ],
          "marks": {
            "squares": [
              {
                "sq": "e1",
                "color": "blue"
              },
              {
                "sq": "h1",
                "color": "blue"
              }
            ]
          },
          "explain": "The black rook attacks f1, and the king would pass over it. You also cannot castle if the king or that rook has already moved.",
          "done": "Spot on. The black rook attacks f1, and a king may not castle through an attacked square."
        },
        {
          "type": "move",
          "say": "White to play. Bishop out, d3, then castle.",
          "text": "Pawn, bishop, castle. Add them all in order.",
          "prompt": "Play the quiet plan and castle.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4",
            "f8c5",
            "d2d3",
            "g8f6",
            "e1g1"
          ],
          "check": "legal",
          "hint": "Bishop out, quiet pawn, knight out, castle.",
          "explain": "Develop first, castle soon. Your king is safe and your rook is ready.",
          "done": "That's it. Develop first, castle soon. Your king is safe and your rook is ready."
        }
      ]
    },
    {
      "id": "c5s1l4",
      "title": "Queen stays home",
      "goal": "Do not bring the queen out early",
      "steps": [
        {
          "type": "move",
          "say": "White's queen hits e5. Develop the knight that defends it.",
          "text": "White's queen came out on move two and attacks e5. Defend with a developing move, then g6 will chase the queen away.",
          "prompt": "Develop the knight that defends e5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
          "line": [
            "b8c6",
            "f1c4",
            "g7g6"
          ],
          "check": "legal",
          "hint": "Nc6 guards e5. Then you can chase the queen.",
          "explain": "Nc6 defends e5 and later g6 hits the queen. Black gains time while White wastes moves.",
          "done": "Yes! Nc6 defends e5, and later ...g6 chases the queen. Black gains time."
        },
        {
          "type": "move",
          "say": "Keep developing. Bring out the king's knight.",
          "text": "The queen has to move again. Meanwhile, keep developing.",
          "prompt": "Develop the king's knight.",
          "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4",
          "line": [
            "g8f6"
          ],
          "check": "legal",
          "hint": "The knight from g8 blocks the f-file and develops.",
          "explain": "Nf6 develops and blocks the f-file, so the queen on f3 can no longer reach f7.",
          "done": "Right. Nf6 develops and blocks the f-file, so the queen cannot reach f7."
        },
        {
          "type": "move",
          "say": "Black's queen is out early. Win her!",
          "text": "Black's queen went to h4 on move two. Look at what your pieces attack.",
          "prompt": "Punish the early queen.",
          "fen": "rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f3h4"
          ],
          "check": "legal",
          "hint": "Look at what attacks h4.",
          "explain": "The knight on f3 attacks h4. An early queen can walk into attacks from simple developing moves.",
          "done": "Spot on. The knight on f3 attacks h4. Early queens walk into simple attacks."
        },
        {
          "type": "move",
          "say": "Black's queen is out early. Develop and attack her: Nc3.",
          "text": "Black's queen came out early to d5. Attack it with a developing move.",
          "prompt": "Develop and attack the queen.",
          "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3",
            "d5a5",
            "d2d4"
          ],
          "check": "legal",
          "hint": "A knight on c3 attacks the queen.",
          "explain": "Nc3 attacks the queen and develops a piece. Every move the queen spends running is a free move for you.",
          "done": "Nice one. Nc3 attacks the queen and develops. Each queen move is a free move for you."
        },
        {
          "type": "move",
          "say": "Chase the queen with a knight move.",
          "prompt": "Chase the queen with a knight.",
          "fen": "rnb1kbnr/ppp1pppp/3q4/8/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 4",
          "line": [
            "c3b5"
          ],
          "alt": [
            "c3e4"
          ],
          "hint": "A knight can attack the queen on d6 from b5 or e4.",
          "explain": "Smaller pieces can chase the queen, so she loses time running while you develop for free.",
          "done": "Yes! The knight hits the queen, she runs, and you keep developing for free."
        },
        {
          "type": "move",
          "say": "Keep the queen home. Build a base with c3, then d3.",
          "text": "Build a solid base and keep the queen at home for now: c3 and d3 support the centre.",
          "prompt": "Play a developing plan.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "c2c3",
            "g8f6",
            "d2d3"
          ],
          "check": "legal",
          "hint": "c3 prepares d4; d3 supports the centre.",
          "explain": "c3 and d3 make a solid base. The queen can wait.",
          "done": "Right. c3 and d3 make a solid base. The queen can wait."
        }
      ]
    },
    {
      "id": "c5s1l5",
      "title": "Finish your development",
      "goal": "Do not waste moves; connect the rooks",
      "steps": [
        {
          "type": "move",
          "say": "Bring out the last knight. Every move should add a piece.",
          "text": "Count pieces: only the knight on b1 and the bishop on c1 are still at home. Bring one out.",
          "prompt": "Develop the last knight.",
          "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 2 7",
          "line": [
            "b1d2",
            "a7a6",
            "c4b3"
          ],
          "check": "legal",
          "hint": "The knight from b1 goes to d2.",
          "explain": "Every move should add a new piece or make the king safe. Do not move the same piece twice without a reason.",
          "done": "Yes! Each move should add a new piece or make the king safe. Don't move one piece twice."
        },
        {
          "type": "squares",
          "say": "Tap the empty squares between the two white rooks.",
          "text": "Rooks work best when they see each other. Tap the empty squares between the two white rooks.",
          "prompt": "Tap the squares between the rooks.",
          "fen": "r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1",
          "targets": [
            "b1",
            "c1",
            "d1",
            "e1"
          ],
          "explain": "The rooks are connected when every piece between them has moved. Then each rook protects the other.",
          "done": "Exactly. With nothing between them, the rooks are connected and protect each other."
        },
        {
          "type": "move",
          "say": "Castle now. Don't move that well-placed bishop again.",
          "text": "The bishop on a4 already has a good diagonal. Don't move it again. Castle.",
          "prompt": "Castle instead of moving the bishop again.",
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "The kingside is clear. Move the king two squares toward h1.",
          "explain": "Castling is a developing move. Never waste time with a piece that is already well placed.",
          "done": "Spot on. Castling develops too. Never waste time on a piece that is already well placed."
        },
        {
          "type": "move",
          "say": "Black to play. Bishop to c5, aiming at f2.",
          "text": "White moved first, so White has the first chance. Black must develop with purpose.",
          "prompt": "Develop the bishop, aiming at f2.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "orientation": "b",
          "line": [
            "f8c5",
            "c2c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Mirror White: the bishop from f8 goes to c5.",
          "explain": "Bc5 matches White's development and eyes f2. Equal development is Black's first goal.",
          "done": "That's it. Bc5 matches White's development. Catching up is Black's first goal."
        },
        {
          "type": "move",
          "say": "White is a move ahead. Cash it in: push d4.",
          "prompt": "Use White's extra move: strike with d4.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 6 5",
          "line": [
            "d2d4"
          ],
          "hint": "Push the d-pawn two squares.",
          "explain": "White moves first, so White often leads in development and gets the first chance to act. Black's job is to catch up.",
          "done": "Yes! The extra move gives White the first chance to take the initiative."
        },
        {
          "type": "move",
          "say": "White to play. Centre pawns first: d4, c4, then Nc3.",
          "text": "Same principles, new opening: pawn, pawn, knight, pawn.",
          "prompt": "Open with d4 and play the plan.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "d2d4",
            "d7d5",
            "c2c4",
            "e7e6",
            "b1c3"
          ],
          "check": "legal",
          "hint": "d4, then c4, then Nc3.",
          "explain": "Centre pawns first, then the knight. The principles work in every opening.",
          "done": "Right. Pawns to the centre, then the knight. The principles work in every opening."
        }
      ]
    }
  ]
};
