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
          "type": "learn",
          "title": "The four key squares",
          "text": "The centre is d4, e4, d5 and e5. A piece there reaches almost every part of the board.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "marks": {
            "squares": [
              {
                "sq": "d4",
                "color": "gold"
              },
              {
                "sq": "e4",
                "color": "gold"
              },
              {
                "sq": "d5",
                "color": "gold"
              },
              {
                "sq": "e5",
                "color": "gold"
              }
            ]
          }
        },
        {
          "type": "squares",
          "text": "Pawns in the centre give your pieces room.",
          "prompt": "Tap the four central squares.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d4",
            "e4",
            "d5",
            "e5"
          ],
          "explain": "The centre is d4, e4, d5 and e5. Whoever controls it usually controls the game."
        },
        {
          "type": "move",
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
          "explain": "1.e4 grabs space in the centre and opens lines for the queen and the bishop."
        },
        {
          "type": "squares",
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
          }
        },
        {
          "type": "move",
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
          "explain": "1...e5 stakes Black's own claim. Now both sides fight for d4 and d5."
        },
        {
          "type": "move",
          "text": "Against 1.d4, Black stakes a claim too. Put a pawn on d5.",
          "prompt": "Answer 1.d4 with a centre pawn.",
          "fen": "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "d7d5"
          ],
          "check": "legal",
          "hint": "Push the pawn in front of the queen two squares.",
          "explain": "1...d5 takes the centre and blocks White's pawn.",
          "orientation": "b"
        },
        {
          "type": "move",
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
          "explain": "The d-pawn trades off Black's centre pawn and leaves your pieces active in the middle."
        },
        {
          "type": "choose",
          "prompt": "Why do centre pawns matter?",
          "options": [
            "They are worth more than other pawns",
            "They give pieces room and take squares from the opponent",
            "They cannot be captured"
          ],
          "answer": 1,
          "explain": "A pawn in the centre controls key squares and opens roads for your bishops and queen. It is about space, not value."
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
          "text": "Develop means getting your pieces off the first row. Knights go first.",
          "prompt": "Develop the king's knight.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "check": "legal",
          "hint": "The knight on g1 jumps to f3, attacking e5.",
          "explain": "Nf3 develops a piece, controls the centre and attacks the e5 pawn all at once."
        },
        {
          "type": "move",
          "text": "Black develops too. This knight also defends the e5 pawn.",
          "prompt": "Develop the queen's knight to defend e5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
          "line": [
            "b8c6"
          ],
          "check": "legal",
          "hint": "The knight from b8 goes to c6.",
          "explain": "Nc6 guards e5 and helps control d4."
        },
        {
          "type": "squares",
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
          "explain": "From f3 the knight can capture on e5, hop to d4, g5 or h4, or go back. Notice how many squares it controls.",
          "marks": {
            "squares": [
              {
                "sq": "f3",
                "color": "blue"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "Now a bishop. Put it on the diagonal that points at f7.",
          "prompt": "Develop the bishop to c4.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4"
          ],
          "check": "legal",
          "hint": "The bishop on f1 slides out along the diagonal to c4.",
          "explain": "Bc4 eyes f7, Black's weakest point, and gets out before castling."
        },
        {
          "type": "move",
          "text": "Black completes the set: the other knight comes out too.",
          "prompt": "Develop the king's knight.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "g8f6"
          ],
          "check": "legal",
          "hint": "The knight on g8 goes to f6.",
          "explain": "Nf6 attacks the e4 pawn and prepares to castle."
        },
        {
          "type": "move",
          "text": "Only the b1 knight and the c1 bishop are still at home. Bring the knight out.",
          "prompt": "Develop the last knight.",
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R w KQkq - 0 6",
          "line": [
            "b1d2"
          ],
          "check": "legal",
          "hint": "The knight on b1 can go to d2.",
          "explain": "Nbd2 brings the last knight into play, ready for f1 or b3."
        },
        {
          "type": "choose",
          "prompt": "Why do knights usually come out before bishops?",
          "options": [
            "Knights have clear squares; bishops need pawns to move",
            "Bishops are not allowed to move first",
            "Knights are worth more"
          ],
          "answer": 0,
          "explain": "The knight's best squares (f3, c3) are known, while a bishop's best diagonal depends on the pawn structure. Knights first, then decide."
        },
        {
          "type": "move",
          "text": "Put it all together: pawn, knight, bishop.",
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
          "explain": "A pawn to the centre, then a knight, then a bishop. That is the best way to start every game."
        }
      ]
    },
    {
      "id": "c5s1l3",
      "title": "Castle early",
      "goal": "Get the king safe and the rook active",
      "steps": [
        {
          "type": "learn",
          "title": "Safety and rooks",
          "text": "Castling tucks the king behind pawns and brings a rook to the centre. Do it by move 10.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "marks": {
            "arrows": [
              {
                "from": "e1",
                "to": "g1",
                "color": "gold"
              },
              {
                "from": "h1",
                "to": "f1",
                "color": "green"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "The kingside is clear: bishop and knight are out. Castle.",
          "prompt": "Castle kingside.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the rook on h1.",
          "explain": "The king goes to g1 and the rook jumps to f1: safe king, active rook in one move."
        },
        {
          "type": "squares",
          "text": "The king moves two squares and the rook hops over it.",
          "prompt": "Tap where the king and rook finish after White castles.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "targets": [
            "g1",
            "f1"
          ],
          "explain": "King to g1 and rook to f1. These are the two squares after kingside castling."
        },
        {
          "type": "move",
          "text": "Black is ready too. Do not leave the king in the centre.",
          "prompt": "Castle kingside.",
          "fen": "r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 b kq - 1 6",
          "line": [
            "e8g8"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the h8 rook.",
          "explain": "Black's king reaches g8 and the rook f8, away from the centre.",
          "orientation": "b"
        },
        {
          "type": "move",
          "text": "Castling queenside is possible when b, c, d are clear. The king goes to c1.",
          "prompt": "Castle queenside.",
          "fen": "rnbqk2r/ppp1bppp/4pn2/3p4/3P1B2/2N5/PPPQPPPP/R3KBNR w KQkq - 2 5",
          "line": [
            "e1c1"
          ],
          "check": "legal",
          "hint": "Move the king two squares toward the a1 rook.",
          "explain": "Long castling puts the king on c1 and the rook on d1. It needs all three squares between them to be empty."
        },
        {
          "type": "choose",
          "prompt": "What stops you from castling?",
          "options": [
            "The rook is on its home square",
            "You have already moved your king",
            "You moved a pawn on move one"
          ],
          "answer": 1,
          "explain": "Once the king (or that rook) has moved, you can no longer castle with it. Also you cannot castle out of, through or into check."
        },
        {
          "type": "move",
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
          "explain": "Develop first, castle soon. Your king is safe and your rook is ready."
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
          "text": "White's queen came out on move two. Develop with tempo: attack pieces, not pawns.",
          "prompt": "Develop the knight that defends e5.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2",
          "line": [
            "b8c6",
            "f1c4",
            "g7g6"
          ],
          "check": "legal",
          "hint": "Nc6 guards e5. Then you can chase the queen.",
          "explain": "Nc6 defends e5 and later g6 hits the queen. Black gains time while White wastes moves."
        },
        {
          "type": "move",
          "text": "The queen has to move again. Meanwhile, keep developing.",
          "prompt": "Develop the king's knight.",
          "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4",
          "line": [
            "g8f6"
          ],
          "check": "legal",
          "hint": "The knight from g8 blocks the f-file and develops.",
          "explain": "Nf6 develops with a block: the queen can no longer reach f7."
        },
        {
          "type": "move",
          "text": "Black's queen went to h4 on move two. Is it safe there?",
          "prompt": "Punish the early queen.",
          "fen": "rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f3h4"
          ],
          "check": "legal",
          "hint": "Look at what attacks h4.",
          "explain": "The knight on f3 attacks h4. An early queen can walk into attacks from simple developing moves."
        },
        {
          "type": "move",
          "text": "Black's queen came out early. Attack it with a developing move.",
          "prompt": "Develop and attack the queen.",
          "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
          "line": [
            "b1c3",
            "d5a5",
            "d2d4"
          ],
          "check": "legal",
          "hint": "A knight on c3 attacks the queen.",
          "explain": "Nc3 attacks the queen and develops a piece. Every move the queen spends running is a free move for you."
        },
        {
          "type": "choose",
          "prompt": "Why is bringing the queen out early a problem?",
          "options": [
            "The queen cannot capture on move two",
            "It gets chased, and the opponent develops with tempo",
            "It is against the rules"
          ],
          "answer": 1,
          "explain": "Smaller pieces can attack the queen, so she loses time while the other side develops for free."
        },
        {
          "type": "move",
          "text": "Develop the queen's bishop and knight first, then think about the queen.",
          "prompt": "Play a developing plan.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "c2c3",
            "g8f6",
            "d2d3"
          ],
          "check": "legal",
          "hint": "c3 prepares d4; d3 supports the centre.",
          "explain": "c3 and d3 make a solid base. The queen can wait."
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
          "explain": "Every move should add a new piece or make the king safe. Do not move the same piece twice without a reason."
        },
        {
          "type": "squares",
          "text": "Rooks work best when they see each other. Tap the empty squares between the rooks.",
          "prompt": "Tap the squares between the rooks.",
          "fen": "r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1",
          "targets": [
            "b1",
            "c1",
            "d1",
            "e1"
          ],
          "explain": "The rooks are connected when every piece between them has moved. Then each rook protects the other."
        },
        {
          "type": "move",
          "text": "The bishop on a4 already has a good diagonal. Don't move it again. Castle.",
          "prompt": "Castle instead of moving the bishop again.",
          "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "The kingside is clear. Move the king two squares toward h1.",
          "explain": "Castling is a developing move. Never waste time with a piece that is already well placed."
        },
        {
          "type": "move",
          "text": "White moved first, so White has the first chance. Black must develop with purpose.",
          "prompt": "Develop the bishop, aiming at f2.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
          "line": [
            "f8c5",
            "c2c3",
            "g8f6"
          ],
          "check": "legal",
          "hint": "Mirror White: the bishop from f8 goes to c5.",
          "explain": "Bc5 matches White's development and eyes f2. Equal development is Black's first goal.",
          "orientation": "b"
        },
        {
          "type": "choose",
          "prompt": "What does White's extra move give?",
          "options": [
            "A guaranteed win",
            "The first chance to take the initiative",
            "Nothing at all"
          ],
          "answer": 1,
          "explain": "White moves first, so White often leads in development. Black's job is to catch up, then fight for equality."
        },
        {
          "type": "move",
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
          "explain": "Centre pawns first, then the knight. The principles work in every opening."
        }
      ]
    }
  ]
};
