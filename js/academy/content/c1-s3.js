// Chapter 1, section 3: Capturing and special moves.
export default {
  "id": "c1s3",
  "title": "Captures and special moves",
  "blurb": "Capturing, promotion, en passant, castling.",
  "lessons": [
    {
      "id": "c1s3l1",
      "title": "Capturing",
      "goal": "Take enemy pieces by landing on them",
      "steps": [
        {
          "type": "move",
          "say": "To capture, land on an enemy piece. Take the black rook.",
          "prompt": "Capture the black rook.",
          "fen": "k7/8/8/8/3r4/8/8/3R3K w - - 0 1",
          "line": [
            "d1d4"
          ],
          "hint": "Move your rook onto the square of the black rook.",
          "explain": "To capture, move onto the enemy piece's square. It is removed from the board and your piece takes its place.",
          "text": "To capture, move your piece onto an enemy piece. It leaves the board and yours takes its square.",
          "marks": {
            "arrows": [
              {
                "from": "d1",
                "to": "d4",
                "color": "gold"
              }
            ]
          },
          "done": "Yes! The enemy piece leaves the board and yours takes its square."
        },
        {
          "type": "squares",
          "say": "Tap every black piece this rook can capture.",
          "prompt": "Tap every black piece the rook can capture.",
          "fen": "k7/1p6/3n4/8/p2R2b1/8/8/7K w - - 0 1",
          "targets": [
            "d6",
            "a4",
            "g4"
          ],
          "explain": "The rook sees the knight on d6, the pawn on a4 and the bishop on g4. The pawn on b7 is not on a line with the rook.",
          "text": "A piece can capture the first enemy piece it meets on its path. Which ones can this rook take?",
          "done": "Exactly. It sees the knight, the pawn on a4 and the bishop. The b7 pawn is off its lines."
        },
        {
          "type": "move",
          "say": "Knights capture by landing too. Take the pawn.",
          "prompt": "Capture the pawn with the knight.",
          "fen": "k7/8/8/3p4/8/2N5/8/7K w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "The knight jumps to d5, where the pawn stands.",
          "explain": "The knight lands on d5 and the pawn is gone. Knights capture on the square where they land.",
          "text": "A knight captures by landing on the enemy piece, just like any other piece.",
          "done": "Nice one. The knight lands on d5 and the pawn is gone."
        },
        {
          "type": "move",
          "say": "You play Black now. Take the pawn on g2 with the bishop.",
          "prompt": "Capture the pawn on g2 with the bishop.",
          "fen": "k7/8/8/8/4b3/8/6P1/K7 b - - 0 1",
          "line": [
            "e4g2"
          ],
          "hint": "The bishop slides down the long diagonal to g2.",
          "explain": "Black's bishop takes the pawn on g2 and lands there.",
          "text": "Now you play Black. Capture the white pawn.",
          "done": "That's it. Black's bishop takes on g2 and lands there."
        },
        {
          "type": "squares",
          "say": "Tap the one piece the rook can take. Not your own pawn.",
          "prompt": "Tap the one piece this rook can capture.",
          "fen": "k7/8/3p4/8/3R4/8/3P4/7K w - - 0 1",
          "targets": [
            "d6"
          ],
          "explain": "You can only capture enemy pieces. Your own pieces simply block your path, so the rook can take the pawn on d6 only.",
          "done": "Right. Only enemy pieces can be captured. Your own pawn just blocks the path."
        },
        {
          "type": "move",
          "say": "Free material is nice. Take the pawn with the bishop.",
          "prompt": "Capture the free pawn with the bishop.",
          "fen": "k7/6p1/8/8/3B4/8/8/7K w - - 0 1",
          "line": [
            "d4g7"
          ],
          "hint": "Slide the bishop up and to the right.",
          "explain": "The bishop travels d4, e5, f6 and takes the pawn on g7.",
          "text": "Captures are not forced, but free material is nice. Take the pawn.",
          "done": "Spot on. d4, e5, f6, and the bishop takes on g7."
        },
        {
          "type": "move",
          "say": "The queen captures just as she moves. Take the knight.",
          "prompt": "Capture the knight with the queen.",
          "fen": "7k/8/8/8/8/2n5/8/Q6K w - - 0 1",
          "line": [
            "a1c3"
          ],
          "hint": "The queen goes along the diagonal to c3.",
          "explain": "The queen takes on c3, moving diagonally like a bishop.",
          "text": "The queen captures just as she moves.",
          "done": "Beautiful. She takes on c3, moving diagonally like a bishop."
        }
      ]
    },
    {
      "id": "c1s3l2",
      "title": "Promotion",
      "goal": "Turn a pawn that reaches the end into a new piece",
      "steps": [
        {
          "type": "move",
          "say": "A pawn that reaches the last rank promotes. Make a queen.",
          "prompt": "Promote the pawn to a queen.",
          "fen": "8/4P3/k7/8/8/8/8/7K w - - 0 1",
          "line": [
            "e7e8q"
          ],
          "hint": "Push the pawn to the last rank and choose a queen.",
          "explain": "A pawn that reaches the far end of the board must become a queen, rook, bishop or knight. A queen is usually best.",
          "text": "When a pawn reaches the last rank it **promotes**: it turns into a queen, rook, bishop or knight. Push it and choose a queen.",
          "done": "Yes! It becomes a queen, rook, bishop or knight. A queen is usually best."
        },
        {
          "type": "squares",
          "say": "Where will this pawn promote? Tap the square straight ahead.",
          "prompt": "Tap the square where this pawn will promote.",
          "fen": "k7/2P5/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "c8"
          ],
          "explain": "The pawn on c7 steps to c8, the last rank for White, and promotes there.",
          "rule": "moves:c7",
          "text": "The pawn promotes on the 8th rank. Which square is straight ahead?",
          "done": "Exactly. c7 steps to c8, the last rank for White, and promotes there."
        },
        {
          "type": "move",
          "say": "Capture the rook and promote to a queen.",
          "prompt": "Capture the rook and promote to a queen.",
          "fen": "2r4k/3P4/8/8/8/8/8/7K w - - 0 1",
          "line": [
            "d7c8q"
          ],
          "hint": "The pawn captures diagonally, onto c8.",
          "explain": "A pawn can capture and promote in the same move. Here it takes the rook and becomes a queen.",
          "text": "Promotion also works when capturing. Take the rook on c8.",
          "done": "Spot on. A pawn can capture and promote in the same move."
        },
        {
          "type": "move",
          "say": "Black promotes too. Push the pawn and make a queen.",
          "prompt": "Promote the black pawn to a queen.",
          "fen": "8/8/8/8/8/7K/1p6/6k1 b - - 0 1",
          "line": [
            "b2b1q"
          ],
          "hint": "Black pawns promote on the 1st rank.",
          "explain": "Black promotes on the 1st rank, at White's end of the board.",
          "text": "Black promotes on the 1st rank. Push the pawn and choose a queen.",
          "done": "Right. Black promotes on the 1st rank, at White's end of the board."
        },
        {
          "type": "move",
          "say": "Promote to a knight. Any piece but a king is allowed.",
          "prompt": "Promote the pawn to a knight.",
          "fen": "k7/2P5/8/8/8/8/8/7K w - - 0 1",
          "line": [
            "c7c8n"
          ],
          "hint": "Push to c8 and choose a knight.",
          "explain": "A pawn can become a queen, rook, bishop or knight, but never a king or a pawn. Here you chose a knight.",
          "done": "Yes! A pawn becomes a queen, rook, bishop or knight, never a king."
        },
        {
          "type": "move",
          "say": "Promote the pawn to a rook this time.",
          "prompt": "Promote the pawn to a rook.",
          "fen": "7k/P7/8/8/8/8/8/7K w - - 0 1",
          "line": [
            "a7a8r"
          ],
          "hint": "Choose a rook instead of a queen.",
          "explain": "Promoting to a rook is called underpromotion. It is rare, but sometimes smarter than a queen.",
          "text": "You can choose any piece except a king. This time promote to a rook.",
          "done": "Nice one. Choosing a rook is underpromotion: rare, but sometimes smarter."
        }
      ]
    },
    {
      "id": "c1s3l3",
      "title": "En passant",
      "goal": "Capture a pawn that has just passed you",
      "steps": [
        {
          "type": "move",
          "say": "Black just jumped d7 to d5. Capture en passant on d6.",
          "prompt": "Capture the pawn en passant.",
          "fen": "k7/8/8/3pP3/8/8/8/7K w - d6 0 1",
          "line": [
            "e5d6"
          ],
          "hint": "Move your pawn diagonally to d6, the square the black pawn jumped over.",
          "explain": "En passant means 'in passing'. You capture as if the pawn had moved only one square, and the pawn on d5 disappears.",
          "text": "Black just moved a pawn two squares, from d7 to d5, landing next to your pawn. You may capture it as if it had moved one square: go to d6.",
          "marks": {
            "arrows": [
              {
                "from": "e5",
                "to": "d6",
                "color": "gold"
              }
            ],
            "squares": [
              {
                "sq": "d5",
                "color": "red"
              }
            ]
          },
          "done": "Yes! En passant means in passing. Take as if it had moved one square."
        },
        {
          "type": "squares",
          "say": "Tap the square your pawn lands on after en passant.",
          "prompt": "Tap the square where the pawn lands when it captures en passant.",
          "fen": "k7/8/8/3pP3/8/8/8/7K w - d6 0 1",
          "targets": [
            "d6"
          ],
          "explain": "The pawn lands on d6, behind the black pawn, and the black pawn is removed.",
          "text": "Where does your pawn end up after the en passant capture?",
          "done": "Exactly. It lands on d6, behind the black pawn, which disappears."
        },
        {
          "type": "squares",
          "say": "Black's pawn just jumped. Tap it: take it now or never.",
          "prompt": "Tap the black pawn you can capture en passant.",
          "fen": "k7/8/8/4pP2/8/8/8/7K w - e6 0 1",
          "targets": [
            "e5"
          ],
          "explain": "The black pawn just jumped two squares and landed next to your pawn, so you can capture it en passant. The chance lasts one move only.",
          "done": "Spot on. En passant works only on the very next move, then it is gone."
        },
        {
          "type": "move",
          "say": "You play Black. White just jumped e2 to e4. Capture en passant.",
          "prompt": "Capture en passant with the black pawn.",
          "fen": "k7/8/8/8/3pP3/8/8/7K b - e3 0 1",
          "line": [
            "d4e3"
          ],
          "hint": "White just played e2 to e4. Capture on e3.",
          "explain": "The black pawn on d4 takes the white pawn on e4 'in passing', landing on e3.",
          "text": "White moved e2 to e4 right next to your pawn. Capture it as if it had stopped on e3.",
          "done": "That's it. Land on e3, as if it had stopped there."
        },
        {
          "type": "move",
          "say": "Black just played c7 to c5. Capture en passant.",
          "prompt": "Capture en passant.",
          "fen": "k7/8/8/2pP4/8/8/8/7K w - c6 0 1",
          "line": [
            "d5c6"
          ],
          "hint": "The black pawn just jumped from c7 to c5. Capture on c6.",
          "explain": "Same idea on the other side: the pawn goes to c6 and the black pawn on c5 is removed.",
          "text": "Black has just played c7 to c5. Capture en passant.",
          "done": "Right. Same idea on the other side: land on c6."
        },
        {
          "type": "move",
          "say": "The pawn jumped a7 to a5, next to yours. Take it en passant.",
          "prompt": "Capture en passant on the a-file.",
          "fen": "k7/8/8/pP6/8/8/8/7K w - a6 0 1",
          "line": [
            "b5a6"
          ],
          "hint": "Go diagonally to a6.",
          "explain": "The black pawn jumped from a7 to a5 next to your pawn, so you can take it on a6.",
          "text": "The pawn jumped from a7 to a5, right next to yours. You know what to do.",
          "done": "Beautiful. Go diagonally to a6 and the pawn on a5 vanishes."
        }
      ]
    },
    {
      "id": "c1s3l4",
      "title": "Castling",
      "goal": "Castle on both sides to protect your king",
      "steps": [
        {
          "type": "move",
          "say": "Castling: king two squares, rook hops over. Castle queenside.",
          "prompt": "Castle queenside: move the king to c1.",
          "fen": "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1",
          "line": [
            "e1c1"
          ],
          "hint": "The king moves two squares to the left.",
          "explain": "Castling moves the king two squares toward a rook, and that rook jumps to the square next to him. It tucks the king away and brings the rook into play.",
          "done": "Yes! King to c1, rook to d1. One move, two pieces."
        },
        {
          "type": "move",
          "say": "Castle kingside. Tuck the king away at g1.",
          "prompt": "Castle kingside: move the king to g1.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/4K2R w K - 0 1",
          "line": [
            "e1g1"
          ],
          "hint": "Move the king two squares to the right, to g1.",
          "explain": "Castling kingside (short): the king goes to g1 and the rook jumps from h1 to f1. One move, two pieces.",
          "text": "Drag the king two squares toward the rook, to g1. The rook will jump over by itself.",
          "done": "Nice one. King to g1, rook hops from h1 to f1."
        },
        {
          "type": "move",
          "say": "Now the other side. Castle queenside, king to c1.",
          "prompt": "Castle queenside: move the king to c1.",
          "fen": "6k1/5ppp/8/8/8/8/PPPP1PPP/R3K3 w Q - 0 1",
          "line": [
            "e1c1"
          ],
          "hint": "Move the king two squares to the left, to c1.",
          "explain": "Castling queenside (long): the king goes to c1 and the rook jumps from a1 to d1.",
          "text": "Now the other side, with the rook on a1. The king still moves two squares.",
          "done": "Spot on. King to c1, rook from a1 to d1."
        },
        {
          "type": "move",
          "say": "Black can castle too. Castle queenside with the king to c8.",
          "prompt": "Castle queenside with Black.",
          "fen": "r3k3/pppp1ppp/8/8/8/8/8/6K1 b q - 0 1",
          "line": [
            "e8c8"
          ],
          "hint": "Black's king goes two squares to the left, to c8.",
          "explain": "Black castles the same way, on the 8th rank. Going toward the a-rook is castling queenside.",
          "text": "Black can castle too. Here Black castles toward the a-rook: king to c8.",
          "done": "Right. Same move on the 8th rank, toward the a-rook."
        },
        {
          "type": "squares",
          "say": "Castling counts as a king move. Tap every square he can reach.",
          "prompt": "Tap every square the white king can reach, castling included.",
          "fen": "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1",
          "targets": [
            "c1",
            "d1",
            "d2",
            "e2",
            "f1",
            "f2",
            "g1"
          ],
          "explain": "The king has five normal steps, plus two castling moves: c1 and g1.",
          "rule": "moves:e1",
          "text": "Castling counts as a king move. Include c1 and g1.",
          "done": "Exactly. Five normal steps, plus castling to c1 and g1."
        },
        {
          "type": "squares",
          "say": "White castles kingside. Tap where the rook will land.",
          "prompt": "Tap the square the rook jumps to when White castles.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/4K2R w K - 0 1",
          "targets": [
            "f1"
          ],
          "explain": "The king goes to g1. The rook jumps over him and lands on f1, next to him.",
          "done": "Yes! The rook jumps over the king and lands on f1, beside him."
        }
      ]
    },
    {
      "id": "c1s3l5",
      "title": "When you cannot castle",
      "goal": "Know the four rules of castling",
      "steps": [
        {
          "type": "squares",
          "say": "Nothing moved, path clear, no attacks. Tap where he can castle.",
          "prompt": "Tap the two squares the king can castle to.",
          "fen": "r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1",
          "targets": [
            "c1",
            "g1"
          ],
          "explain": "You can castle only if the king and that rook have never moved, the squares between them are empty, and the king is not in check and does not cross or land on an attacked square.",
          "done": "Yes! Castling needs unmoved king and rook, an empty path, and safe squares."
        },
        {
          "type": "squares",
          "say": "The black rook hits f1. Tap every square the king can go to.",
          "prompt": "Tap every square the white king can go to.",
          "fen": "6k1/8/8/8/8/5r2/8/R3K2R w KQ - 0 1",
          "targets": [
            "c1",
            "d1",
            "d2",
            "e2"
          ],
          "explain": "The black rook on f3 attacks f1 and f2, and the king would pass through f1 to castle kingside. Queenside is fine.",
          "rule": "moves:e1",
          "text": "The rook on f3 attacks the f-file. Kingside castling would cross f1. Which castling is still allowed?",
          "done": "Spot on. He cannot pass f1 to castle short, but castling long is fine."
        },
        {
          "type": "squares",
          "say": "The king is in check, so no castling. Tap where he can step.",
          "prompt": "Tap every square the white king can go to.",
          "fen": "4k3/8/8/8/8/8/8/R3K2r w Q - 0 1",
          "targets": [
            "d2",
            "e2",
            "f2"
          ],
          "explain": "The king is in check from the rook on h1, so he cannot castle. He must step out of check.",
          "rule": "moves:e1",
          "text": "The king is in check! You cannot castle out of check.",
          "done": "Right. You cannot castle out of check. Step out of it."
        },
        {
          "type": "squares",
          "say": "A bishop is in the way. Tap every square the king can go to.",
          "prompt": "Tap every square the white king can go to.",
          "fen": "6k1/8/8/8/8/8/8/4KB1R w K - 0 1",
          "targets": [
            "d1",
            "d2",
            "e2",
            "f2"
          ],
          "explain": "The bishop on f1 is in the way, so there is no castling. The squares between king and rook must be empty.",
          "rule": "moves:e1",
          "text": "A bishop stands between the king and the rook. Castling is impossible.",
          "done": "That's it. With the bishop on f1 there is no castling."
        },
        {
          "type": "move",
          "say": "b1 is attacked, but only the king's path counts. Castle!",
          "prompt": "Castle queenside, even though b1 is attacked.",
          "fen": "1r4k1/8/8/8/8/8/8/R3K3 w Q - 0 1",
          "line": [
            "e1c1"
          ],
          "hint": "The king still moves two squares, to c1.",
          "explain": "Only the squares the king crosses matter. The rook may be attacked, and the b1 square may be attacked: the king passes only d1 and lands on c1.",
          "text": "The black rook attacks b1, but only the king's path counts. d1 and c1 are safe: castle!",
          "done": "Beautiful. The king crosses only d1 and lands on c1, both safe."
        },
        {
          "type": "squares",
          "say": "This king has already moved. Tap every square he can go to.",
          "prompt": "No castling now. Tap every square the king can go to.",
          "fen": "r3k2r/8/8/8/8/8/8/R3K2R w - - 0 1",
          "targets": [
            "d1",
            "d2",
            "e2",
            "f1",
            "f2"
          ],
          "explain": "Once the king has moved, even for one step, castling is gone for the rest of the game. Same for a rook that has moved.",
          "done": "Yes! Once the king has moved, castling is gone for good. Same for a rook."
        },
        {
          "type": "move",
          "say": "All conditions are met. Castle kingside with Black.",
          "prompt": "Castle kingside with Black.",
          "fen": "r3k2r/pppp1ppp/8/8/8/8/8/6K1 b kq - 0 1",
          "line": [
            "e8g8"
          ],
          "hint": "Black's king goes two squares to the right, to g8.",
          "explain": "Black castles short: king to g8, rook from h8 to f8.",
          "text": "All conditions are met. Black castles toward the h-rook: king to g8.",
          "done": "Nice one. King to g8, rook from h8 to f8."
        }
      ]
    }
  ]
};
