// Chapter 1, section 2: How the pieces move.
export default {
  "id": "c1s2",
  "title": "How the pieces move",
  "blurb": "Rook, bishop, queen, knight, king and pawn.",
  "lessons": [
    {
      "id": "c1s2l1",
      "title": "The rook",
      "goal": "Move a rook in straight lines",
      "steps": [
        {
          "type": "move",
          "say": "Rooks go straight, never diagonal. Slide this one up to d7.",
          "prompt": "Slide the rook up to d7.",
          "fen": "7k/8/8/8/3R4/8/8/K7 w - - 0 1",
          "line": [
            "d4d7"
          ],
          "hint": "Straight up the d-file, three squares.",
          "explain": "The rook slides straight up the file. Rooks move in straight lines, never diagonally.",
          "text": "The **rook** moves in straight lines: up, down and sideways, as far as it likes, but never diagonally. Slide this one up to d7.",
          "marks": {
            "arrows": [
              {
                "from": "d4",
                "to": "d8",
                "color": "gold"
              },
              {
                "from": "d4",
                "to": "d1",
                "color": "gold"
              },
              {
                "from": "d4",
                "to": "a4",
                "color": "gold"
              },
              {
                "from": "d4",
                "to": "h4",
                "color": "gold"
              }
            ]
          },
          "done": "Yes! The rook slides as far as it likes along a file or a rank."
        },
        {
          "type": "squares",
          "say": "Tap every square the rook can move to.",
          "prompt": "Tap every square the rook can move to.",
          "fen": "7k/8/8/8/3R4/8/8/K7 w - - 0 1",
          "targets": [
            "d1",
            "d2",
            "d3",
            "d5",
            "d6",
            "d7",
            "d8",
            "a4",
            "b4",
            "c4",
            "e4",
            "f4",
            "g4",
            "h4"
          ],
          "explain": "From the middle of an empty board a rook reaches 14 squares: the whole d-file and the whole 4th rank.",
          "rule": "moves:d4",
          "text": "Find every square this rook can reach.",
          "done": "Exactly. From the middle of an empty board a rook reaches 14 squares."
        },
        {
          "type": "squares",
          "say": "Pieces cannot jump. Tap every square this rook can reach.",
          "prompt": "Tap every square this rook can move to.",
          "fen": "k7/8/3P4/8/3R2N1/8/8/7K w - - 0 1",
          "targets": [
            "d5",
            "d3",
            "d2",
            "d1",
            "c4",
            "b4",
            "a4",
            "e4",
            "f4"
          ],
          "explain": "The pawn on d6 and the knight on g4 are on the rook's own team, so they block the way. The rook stops just before them.",
          "rule": "moves:d4",
          "text": "No jumping: a piece cannot go through other pieces, not even its own.",
          "done": "Spot on. Its own pawn and knight block the way, so it stops just before them."
        },
        {
          "type": "move",
          "say": "Slide the rook up the a-file to a7.",
          "prompt": "Slide the rook up the a-file to a7.",
          "fen": "7k/8/8/8/8/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a7"
          ],
          "hint": "The rook goes straight up, along the a-file.",
          "explain": "A rook slides as far as it likes in a straight line, so it can cross six squares in one move.",
          "text": "Now make the move yourself. Drag the rook to a7.",
          "done": "Nice one. A rook can cross six squares in a single move."
        },
        {
          "type": "move",
          "say": "Straight lines only. Slide the rook up to c8.",
          "prompt": "Slide the rook straight up to c8.",
          "fen": "7k/8/8/8/8/2R5/8/K7 w - - 0 1",
          "line": [
            "c3c8"
          ],
          "hint": "Straight up the c-file, as far as it goes.",
          "explain": "Rooks only go in straight lines, so the rook slides up the c-file. A diagonal move like c3 to e5 is impossible.",
          "done": "That's it. Straight up the c-file. A rook never goes diagonally."
        },
        {
          "type": "squares",
          "say": "Black rooks move the same way. Tap all their squares.",
          "prompt": "Tap every square the black rook can move to.",
          "fen": "8/8/6r1/8/8/8/8/K6k b - - 0 1",
          "targets": [
            "g1",
            "g2",
            "g3",
            "g4",
            "g5",
            "g7",
            "g8",
            "a6",
            "b6",
            "c6",
            "d6",
            "e6",
            "f6",
            "h6"
          ],
          "explain": "The rule is the same for Black: straight lines only. Here the rook reaches the g-file and the 6th rank.",
          "rule": "moves:g6",
          "orientation": "b",
          "text": "Black rooks move the same way. Tap all their squares.",
          "done": "Right. Same rule for Black: straight lines only, along the g-file and 6th rank."
        },
        {
          "type": "move",
          "say": "Sideways works too. Slide the rook to h4.",
          "prompt": "Slide the rook along the 4th rank to h4.",
          "fen": "7k/8/8/8/3R4/8/8/K7 w - - 0 1",
          "line": [
            "d4h4"
          ],
          "hint": "Go sideways, to the right, all the way to the edge.",
          "explain": "The rook slides along the rank to h4, and it now stares at the king on h8.",
          "text": "Sideways works too. Move the rook to h4.",
          "done": "Yes! Along the rank to the edge, and now the rook stares at the king."
        }
      ]
    },
    {
      "id": "c1s2l2",
      "title": "The bishop",
      "goal": "Move a bishop on diagonals",
      "steps": [
        {
          "type": "move",
          "say": "Bishops go diagonally. Slide this one to a7.",
          "prompt": "Slide the bishop diagonally to a7.",
          "fen": "8/7k/8/8/3B4/8/8/K7 w - - 0 1",
          "line": [
            "d4a7"
          ],
          "hint": "Up and to the left, along the diagonal.",
          "explain": "The bishop moves along diagonals, as far as it likes, and cannot jump over pieces. It always stays on the same colour of square.",
          "done": "Yes! A bishop stays on one colour all game, so each side has two."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop can move to.",
          "prompt": "Tap every square the bishop can move to.",
          "fen": "k7/8/8/8/3B4/8/8/7K w - - 0 1",
          "targets": [
            "a1",
            "b2",
            "c3",
            "e5",
            "f6",
            "g7",
            "h8",
            "a7",
            "b6",
            "c5",
            "e3",
            "f2",
            "g1"
          ],
          "explain": "A bishop in the middle of an empty board reaches 13 squares, on its two diagonals.",
          "rule": "moves:d4",
          "text": "Find every square this bishop can reach.",
          "done": "Exactly. On an empty board it reaches 13 squares along its two diagonals."
        },
        {
          "type": "squares",
          "say": "Bishops never change colour. Tap the gold square it can reach.",
          "prompt": "Tap the gold square the bishop can reach.",
          "fen": "k7/8/8/8/8/8/8/2B4K w - - 0 1",
          "targets": [
            "d2"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d1",
                "color": "gold"
              },
              {
                "sq": "d2",
                "color": "gold"
              },
              {
                "sq": "b1",
                "color": "gold"
              },
              {
                "sq": "c2",
                "color": "gold"
              }
            ]
          },
          "explain": "A bishop always stays on the same colour. c1 is dark, and only d2 is dark and on its diagonal. The others are light.",
          "done": "Spot on. c1 is dark, so only d2 works. d1, b1 and c2 are light."
        },
        {
          "type": "squares",
          "say": "Bishops cannot jump either. Watch the pawn.",
          "prompt": "Tap every square this bishop can move to.",
          "fen": "k7/8/5P2/8/3B4/8/8/7K w - - 0 1",
          "targets": [
            "e5",
            "e3",
            "f2",
            "g1",
            "c5",
            "b6",
            "a7",
            "c3",
            "b2",
            "a1"
          ],
          "explain": "The white pawn on f6 blocks the way to f6, g7 and h8, so the bishop can only reach e5 in that direction.",
          "rule": "moves:d4",
          "text": "Bishops cannot jump either. Watch out for the pawn.",
          "done": "Right. The pawn on f6 blocks that diagonal after e5."
        },
        {
          "type": "move",
          "say": "Slide the bishop from f1 up to b5.",
          "prompt": "Slide the bishop from f1 to b5.",
          "fen": "7k/8/8/8/8/8/8/5B1K w - - 0 1",
          "line": [
            "f1b5"
          ],
          "hint": "Go up and to the left, along the diagonal.",
          "explain": "The bishop travels f1, e2, d3, c4 and lands on b5, all on one diagonal.",
          "text": "Make the move: bishop to b5.",
          "done": "Nice one. f1, e2, d3, c4, b5: all on one diagonal."
        },
        {
          "type": "squares",
          "say": "A black bishop on e5. Tap all its squares.",
          "prompt": "Tap every square the black bishop can move to.",
          "fen": "k7/8/8/4b3/8/8/8/6K1 b - - 0 1",
          "targets": [
            "a1",
            "b2",
            "c3",
            "d4",
            "f6",
            "g7",
            "h8",
            "b8",
            "c7",
            "d6",
            "f4",
            "g3",
            "h2"
          ],
          "explain": "From e5 the bishop reaches 13 squares, on two diagonals. Black's bishops work exactly like White's.",
          "rule": "moves:e5",
          "orientation": "b",
          "text": "A black bishop on e5. Tap all its squares.",
          "done": "That's it. Black's bishops work exactly like White's: 13 squares here."
        },
        {
          "type": "move",
          "say": "Use the long diagonal. Slide the bishop to g7.",
          "prompt": "Slide the bishop from d4 to g7.",
          "fen": "k7/8/8/8/3B4/8/8/7K w - - 0 1",
          "line": [
            "d4g7"
          ],
          "hint": "Go up and to the right.",
          "explain": "d4, e5, f6, g7: one long diagonal move.",
          "text": "Use the long diagonal. Move the bishop to g7.",
          "done": "Beautiful. d4, e5, f6, g7: one long diagonal move."
        }
      ]
    },
    {
      "id": "c1s2l3",
      "title": "The queen",
      "goal": "Use the queen: rook and bishop in one",
      "steps": [
        {
          "type": "move",
          "say": "The queen is rook plus bishop. Slide her to a1.",
          "prompt": "Slide the queen diagonally to a1.",
          "fen": "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
          "line": [
            "d4a1"
          ],
          "hint": "Down and to the left, along the diagonal.",
          "explain": "The queen moves like a rook and a bishop combined: straight lines and diagonals, any distance, no jumping. She is the most powerful piece.",
          "done": "Yes! The queen goes straight or diagonal, any distance. The strongest piece."
        },
        {
          "type": "squares",
          "say": "Tap every square the queen can move to. All 27!",
          "prompt": "Tap every square the queen can move to.",
          "fen": "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
          "targets": [
            "d1",
            "d2",
            "d3",
            "d5",
            "d6",
            "d7",
            "d8",
            "a4",
            "b4",
            "c4",
            "e4",
            "f4",
            "g4",
            "h4",
            "a1",
            "b2",
            "c3",
            "e5",
            "f6",
            "g7",
            "h8",
            "a7",
            "b6",
            "c5",
            "e3",
            "f2",
            "g1"
          ],
          "explain": "From d4 the queen reaches 27 squares: 14 like a rook plus 13 like a bishop.",
          "rule": "moves:d4",
          "text": "A queen in the middle: all 27 squares. Take your time.",
          "done": "Exactly. 14 squares like a rook plus 13 like a bishop."
        },
        {
          "type": "squares",
          "say": "Gold squares: tap the ones the queen can reach.",
          "prompt": "Tap the gold squares the queen can reach.",
          "fen": "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
          "targets": [
            "g7",
            "d8"
          ],
          "marks": {
            "squares": [
              {
                "sq": "e6",
                "color": "gold"
              },
              {
                "sq": "g7",
                "color": "gold"
              },
              {
                "sq": "b5",
                "color": "gold"
              },
              {
                "sq": "d8",
                "color": "gold"
              }
            ]
          },
          "explain": "g7 is on the same diagonal as d4 and d8 is on the same file. e6 and b5 are neither in a straight line nor on a diagonal.",
          "done": "Spot on. g7 is on her diagonal and d8 on her file. e6 and b5 are neither."
        },
        {
          "type": "squares",
          "say": "Her own pieces block her. Tap every square she can reach.",
          "prompt": "Tap every square this queen can move to.",
          "fen": "k7/8/3P1N2/8/1B1Q4/8/8/7K w - - 0 1",
          "targets": [
            "d5",
            "d3",
            "d2",
            "d1",
            "c4",
            "e4",
            "f4",
            "g4",
            "h4",
            "e5",
            "c5",
            "b6",
            "a7",
            "e3",
            "f2",
            "g1",
            "c3",
            "b2",
            "a1"
          ],
          "explain": "Three of her own pieces block her: the pawn on d6, the bishop on b4 and the knight on f6. Friends are in the way too.",
          "rule": "moves:d4",
          "text": "The queen cannot jump, and her own pieces block her.",
          "done": "Right. Friends are in the way too: the pawn, bishop and knight block her."
        },
        {
          "type": "move",
          "say": "Move the queen diagonally from b3 to f7.",
          "prompt": "Move the queen diagonally from b3 to f7.",
          "fen": "k7/8/8/8/8/1Q6/8/7K w - - 0 1",
          "line": [
            "b3f7"
          ],
          "hint": "Go up and to the right, four squares.",
          "explain": "The queen slides b3, c4, d5, e6 and lands on f7.",
          "text": "Make a queen move: b3 to f7.",
          "done": "Nice one. b3, c4, d5, e6, f7: four squares in a single slide."
        },
        {
          "type": "squares",
          "say": "A black queen on the edge. Tap every square she sees.",
          "prompt": "Tap every square the black queen can move to.",
          "fen": "k7/8/8/7q/8/8/8/K7 b - - 0 1",
          "targets": [
            "h1",
            "h2",
            "h3",
            "h4",
            "h6",
            "h7",
            "h8",
            "a5",
            "b5",
            "c5",
            "d5",
            "e5",
            "f5",
            "g5",
            "g6",
            "f7",
            "e8",
            "g4",
            "f3",
            "e2",
            "d1"
          ],
          "explain": "On the edge of the board the queen has fewer squares than in the middle, but still 21 here.",
          "rule": "moves:h5",
          "orientation": "b",
          "text": "A black queen on the edge. How many squares does she see?",
          "done": "That's it. On the edge she has fewer squares, but still 21 here."
        },
        {
          "type": "move",
          "say": "Straight like a rook. Slide the queen to h4.",
          "prompt": "Slide the queen along the 4th rank to h4.",
          "fen": "k7/8/8/8/3Q4/8/8/7K w - - 0 1",
          "line": [
            "d4h4"
          ],
          "hint": "Go sideways to the right.",
          "explain": "Queens can slide like rooks: along the rank, all the way to the edge.",
          "text": "Straight like a rook: queen to h4.",
          "done": "Yes! Queens slide like rooks too, right to the edge."
        }
      ]
    },
    {
      "id": "c1s2l4",
      "title": "The knight",
      "goal": "Jump a knight in its L shape",
      "steps": [
        {
          "type": "move",
          "say": "Knights jump in an L. Hop this one to e6.",
          "prompt": "Jump the knight to e6.",
          "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
          "line": [
            "d4e6"
          ],
          "hint": "Two squares up, one to the right.",
          "explain": "The knight moves in an L: two squares in one direction, then one square sideways. It is the only piece that can jump over others.",
          "done": "Yes! Two squares one way, one sideways. Knights can jump over pieces."
        },
        {
          "type": "squares",
          "say": "Count each L: two steps, then one. Tap all 8 squares.",
          "prompt": "Tap every square the knight can move to.",
          "fen": "k7/8/8/8/3N4/8/8/7K w - - 0 1",
          "targets": [
            "b3",
            "b5",
            "c2",
            "c6",
            "e2",
            "e6",
            "f3",
            "f5"
          ],
          "explain": "A knight in the middle of the board has 8 possible squares.",
          "rule": "moves:d4",
          "text": "Count each L: two steps, then one. A central knight has 8 squares.",
          "done": "Exactly. A knight in the middle of the board has 8 squares."
        },
        {
          "type": "squares",
          "say": "Knights jump! Tap every square the knight on g1 can reach.",
          "prompt": "Tap every square the knight on g1 can move to.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "f3",
            "h3"
          ],
          "explain": "The knight jumps over the pawns. It cannot land on e2, which holds its own pawn.",
          "rule": "moves:g1",
          "text": "Knights jump! Even with all the pawns in place, this knight can leave home.",
          "done": "Spot on. It hops over the pawns but cannot land on its own pawn on e2."
        },
        {
          "type": "squares",
          "say": "In a corner a knight has few squares. Tap them.",
          "prompt": "Tap every square this knight in the corner can move to.",
          "fen": "k7/8/8/8/8/8/8/N6K w - - 0 1",
          "targets": [
            "b3",
            "c2"
          ],
          "explain": "In a corner the knight has only two squares. Knights are strongest in the centre.",
          "rule": "moves:a1",
          "text": "In a corner a knight has very few squares.",
          "done": "Right. Only two squares. Knights are strongest in the centre."
        },
        {
          "type": "squares",
          "say": "Tap the gold squares this knight can jump to.",
          "prompt": "Tap the gold squares the knight can jump to.",
          "fen": "k7/8/8/8/8/2N5/8/7K w - - 0 1",
          "targets": [
            "e4",
            "a4"
          ],
          "marks": {
            "squares": [
              {
                "sq": "c5",
                "color": "gold"
              },
              {
                "sq": "e5",
                "color": "gold"
              },
              {
                "sq": "e4",
                "color": "gold"
              },
              {
                "sq": "a4",
                "color": "gold"
              }
            ]
          },
          "explain": "A knight move is an L: two squares one way, then one sideways. e4 and a4 qualify. c5 is a straight line and e5 a diagonal.",
          "done": "Yes! e4 and a4 are both an L away. c5 is straight, e5 is diagonal."
        },
        {
          "type": "move",
          "say": "Leap over the pawns. Jump the knight to c3.",
          "prompt": "Jump the knight from b1 to c3.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "b1c3"
          ],
          "hint": "Two squares up, one square to the right.",
          "explain": "From b1 the knight can go to a3, c3 or d2. c3 is a good square, close to the centre.",
          "text": "Leap over the pawns: move the knight to c3.",
          "done": "Nice one. c3 is a good square, close to the centre."
        },
        {
          "type": "squares",
          "say": "A black knight on f6. Tap all 8 squares it can jump to.",
          "prompt": "Tap every square the black knight can move to.",
          "fen": "k7/8/5n2/8/8/8/8/K7 b - - 0 1",
          "targets": [
            "d5",
            "d7",
            "e4",
            "e8",
            "g4",
            "g8",
            "h5",
            "h7"
          ],
          "explain": "From f6 the knight reaches 8 squares. Count each L: two steps, then one.",
          "rule": "moves:f6",
          "orientation": "b",
          "text": "A black knight on f6. Find all 8 squares.",
          "done": "That's it. Eight Ls: two steps, then one."
        }
      ]
    },
    {
      "id": "c1s2l5",
      "title": "The king",
      "goal": "Move the king one square at a time",
      "steps": [
        {
          "type": "move",
          "say": "The king takes one step. Move him to e5.",
          "prompt": "Step the king to e5.",
          "fen": "k7/8/8/8/3K4/8/8/8 w - - 0 1",
          "line": [
            "d4e5"
          ],
          "hint": "One step diagonally, up and to the right.",
          "explain": "The king moves one square in any direction. He is slow, but if he is trapped for good you lose the game.",
          "done": "Yes! One square in any direction. Slow, but he must be protected."
        },
        {
          "type": "squares",
          "say": "One step in any direction. Tap all the squares.",
          "prompt": "Tap every square the king can move to.",
          "fen": "k7/8/8/8/3K4/8/8/8 w - - 0 1",
          "targets": [
            "c3",
            "c4",
            "c5",
            "d3",
            "d5",
            "e3",
            "e4",
            "e5"
          ],
          "explain": "The king steps to any of the 8 squares around him.",
          "rule": "moves:d4",
          "text": "One step in any direction. Find all the squares.",
          "done": "Exactly. The king can step to any of the 8 squares around him."
        },
        {
          "type": "squares",
          "say": "A king in the corner. Tap the squares he can step to.",
          "prompt": "Tap every square the king in the corner can move to.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "g1",
            "g2",
            "h2"
          ],
          "explain": "In a corner the king has only 3 neighbours.",
          "rule": "moves:h1",
          "text": "In a corner the king has few squares.",
          "done": "Spot on. In a corner he has only 3 neighbours."
        },
        {
          "type": "squares",
          "say": "Kings can never touch. Tap the squares White's king may go to.",
          "prompt": "Tap every square the white king can move to.",
          "fen": "8/8/4k3/8/4K3/8/8/8 w - - 0 1",
          "targets": [
            "d3",
            "e3",
            "f3",
            "d4",
            "f4"
          ],
          "explain": "d5, e5 and f5 are next to the black king, so White cannot go there.",
          "rule": "moves:e4",
          "text": "Kings can never stand next to each other. Which squares are forbidden here?",
          "done": "Right. d5, e5 and f5 are next to the black king, so they are forbidden."
        },
        {
          "type": "squares",
          "say": "Tap the gold squares the king can reach in one turn.",
          "prompt": "Tap the gold squares the king reaches in one turn.",
          "fen": "k7/8/8/8/3K4/8/8/8 w - - 0 1",
          "targets": [
            "d5",
            "e5"
          ],
          "marks": {
            "squares": [
              {
                "sq": "d5",
                "color": "gold"
              },
              {
                "sq": "d6",
                "color": "gold"
              },
              {
                "sq": "e5",
                "color": "gold"
              },
              {
                "sq": "f6",
                "color": "gold"
              }
            ]
          },
          "explain": "The king moves one square only. d5 and e5 are one step away; d6 and f6 are two. The one exception is castling, which you learn soon.",
          "done": "Yes! One step only. d6 and f6 are two away. The exception is castling, later."
        },
        {
          "type": "move",
          "say": "Step the king one square forward.",
          "prompt": "Step the king one square forward.",
          "fen": "7k/8/8/8/8/8/4K3/8 w - - 0 1",
          "line": [
            "e2e3"
          ],
          "hint": "Forward means up the board for White.",
          "explain": "The king moves one square: e2 to e3.",
          "text": "Move the king one step up.",
          "done": "Nice one. e2 to e3: one square, and that is all."
        },
        {
          "type": "squares",
          "say": "Far from White's king. Tap every square Black's king can use.",
          "prompt": "Tap every square the black king can move to.",
          "fen": "8/6k1/8/8/8/8/1K6/8 b - - 0 1",
          "targets": [
            "f6",
            "f7",
            "f8",
            "g6",
            "g8",
            "h6",
            "h7",
            "h8"
          ],
          "explain": "The black king on g7 has all 8 squares around him free.",
          "rule": "moves:g7",
          "orientation": "b",
          "text": "The black king is far from White's king, so he has all 8 squares.",
          "done": "That's it. The king on g7 has all 8 squares around him free."
        }
      ]
    },
    {
      "id": "c1s2l6",
      "title": "The pawn",
      "goal": "Push pawns and capture on the diagonal",
      "steps": [
        {
          "type": "move",
          "say": "Pawns only go forward. Push this one a single square to e3.",
          "prompt": "Push the pawn one square to e3.",
          "fen": "k7/8/8/8/8/8/4P3/K7 w - - 0 1",
          "line": [
            "e2e3"
          ],
          "hint": "Forward means up the board for White.",
          "explain": "The pawn moves straight forward, one square at a time, and never backward. On its very first move it may go two squares.",
          "done": "Yes! A pawn walks one square forward, and never backward."
        },
        {
          "type": "squares",
          "say": "This pawn has not moved yet. Tap every square it can go to.",
          "prompt": "Tap every square the pawn can move to.",
          "fen": "k7/8/8/8/8/8/4P3/K7 w - - 0 1",
          "targets": [
            "e3",
            "e4"
          ],
          "explain": "On its first move the pawn can go one or two squares forward.",
          "rule": "moves:e2",
          "text": "A pawn that has not moved yet.",
          "done": "Exactly. On its first move a pawn can go one or two squares."
        },
        {
          "type": "squares",
          "say": "Two white pawns. Tap the one that cannot move.",
          "prompt": "Tap the white pawn that cannot move.",
          "fen": "k7/8/8/4p3/4P3/8/7P/K7 w - - 0 1",
          "targets": [
            "e4"
          ],
          "explain": "Pawns cannot capture straight ahead and cannot jump. A pawn facing another piece is stuck, while the pawn on h2 can still move.",
          "done": "Right. The pawn on e4 is stuck: pawns cannot capture ahead or jump."
        },
        {
          "type": "squares",
          "say": "Pawns capture diagonally. Tap every square it can go to.",
          "prompt": "Tap every square this pawn can move to.",
          "fen": "k7/8/8/3p1p2/4P3/8/8/K7 w - - 0 1",
          "targets": [
            "e5",
            "d5",
            "f5"
          ],
          "explain": "It can step forward to e5, or capture the black pawns on d5 and f5.",
          "rule": "moves:e4",
          "text": "Pawns move straight but capture diagonally, one square forward and to the side.",
          "done": "Spot on. It steps to e5 or captures on d5 and f5."
        },
        {
          "type": "squares",
          "say": "Black pawns march down the board. Tap where this one can go.",
          "prompt": "Tap every square the black pawn can move to.",
          "fen": "k7/3p4/8/8/8/8/8/K7 b - - 0 1",
          "targets": [
            "d6",
            "d5"
          ],
          "explain": "Black pawns move down the board. From the 7th rank they may also go two squares.",
          "rule": "moves:d7",
          "orientation": "b",
          "text": "Black pawns move down the board.",
          "done": "Yes! Black pawns move down, and from the 7th rank may go two squares."
        },
        {
          "type": "move",
          "say": "First move, so go two squares. Push the pawn to d4.",
          "prompt": "Push the pawn two squares.",
          "fen": "k7/8/8/8/8/8/3P4/K7 w - - 0 1",
          "line": [
            "d2d4"
          ],
          "hint": "Pawns may move two squares on their first move.",
          "explain": "The pawn goes from d2 to d4. After this, it can only move one square at a time.",
          "text": "First move: go two squares.",
          "done": "Nice one. After this the pawn moves just one square at a time."
        },
        {
          "type": "move",
          "say": "Capture the black pawn. Pawns take diagonally.",
          "prompt": "Capture the black pawn with your pawn.",
          "fen": "k7/8/8/3p4/4P3/8/8/K7 w - - 0 1",
          "line": [
            "e4d5"
          ],
          "hint": "Pawns capture diagonally, one square forward.",
          "explain": "The pawn on e4 takes on d5, one square forward and to the side, and lands there.",
          "text": "Now capture: move your pawn onto the black pawn.",
          "done": "That's it. One square forward and to the side, and it lands on d5."
        }
      ]
    }
  ]
};
