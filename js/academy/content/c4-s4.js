// Chapter 4, section 4: Minor-piece endings.
export default {
  "id": "c4s4",
  "title": "Minor-piece endings",
  "blurb": "Bishops and knights in the endgame.",
  "lessons": [
    {
      "id": "c4s4l1",
      "title": "The wrong-coloured rook pawn",
      "goal": "Spot when bishop plus rook pawn only draws",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the corner where this h-pawn will promote.",
          "prompt": "Tap the corner square where this pawn will promote.",
          "text": "With a bishop and an a- or h-pawn, you only win if your bishop controls the promotion corner. Here the corner is h8, a dark square, and your bishop on f1 is light-squared.",
          "fen": "7k/8/8/7P/8/8/8/5B1K w - - 0 1",
          "targets": [
            "h8"
          ],
          "explain": "The pawn promotes on h8, a dark square. A light-squared bishop can never control it, so the black king can hide there.",
          "done": "Yes! h8 is a dark square, and your bishop is light-squared. Remember that."
        },
        {
          "type": "squares",
          "say": "Tap every square the light bishop attacks. Is h8 one?",
          "prompt": "Tap every square the bishop on f1 attacks.",
          "fen": "7k/8/6K1/7P/8/8/8/5B2 w - - 0 1",
          "targets": [
            "a6",
            "b5",
            "c4",
            "d3",
            "e2",
            "g2",
            "h3"
          ],
          "rule": "attacks:f1",
          "explain": "The bishop on f1 is light-squared, so it can never reach the dark corner h8. The black king shuffles h8-g8 and White cannot force the pawn through. It is a draw.",
          "done": "Right. It never touches h8, so Black's king hides there and White cannot win."
        },
        {
          "type": "squares",
          "say": "Tap every dark square the bishop on e1 attacks.",
          "prompt": "Tap every dark square the bishop on e1 attacks.",
          "text": "The right bishop here is dark-squared. See how far it reaches.",
          "fen": "8/8/8/8/6k1/8/8/K3B3 w - - 0 1",
          "targets": [
            "d2",
            "c3",
            "b4",
            "a5",
            "f2",
            "g3",
            "h4"
          ],
          "rule": "attacks:e1",
          "explain": "A bishop stays on the same colour all game. On e1 it controls the diagonals a5-e1 and e1-h4, both dark.",
          "done": "Spot on. A bishop stays on one colour all game. This one controls dark squares."
        },
        {
          "type": "play",
          "say": "Now the bishop is dark-squared. Mate the king.",
          "prompt": "The right bishop: mate.",
          "text": "Now the bishop is dark-squared. It guards h8, so the black king cannot hide there.",
          "fen": "6k1/8/6KP/8/8/8/8/4B3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 11,
          "hint": "A quiet bishop move such as Bb4 takes squares away first.",
          "explain": "The bishop is dark-squared, so it controls h8. The black king cannot hide in the corner, and the pawn promotes or mates.",
          "done": "Exactly. A dark bishop guards h8, so the corner is no refuge."
        },
        {
          "type": "play",
          "say": "Black hides on h8. Your dark bishop beats that. Mate!",
          "prompt": "The right bishop, the black king in the corner.",
          "text": "The black king hides on h8, but your bishop is dark-squared. This time the corner is no safe place.",
          "fen": "7k/8/6KP/8/8/8/8/4B3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Check on the long diagonal with Bc3+. It also controls h8.",
          "explain": "Bc3+ checks along the long diagonal and controls h8, so the corner is no refuge and the pawn gets through.",
          "done": "Beautiful. Bc3+ checks and controls h8, so the corner is no refuge."
        },
        {
          "type": "play",
          "say": "You are Black. Your light bishop guards the corner. Mate.",
          "prompt": "You are Black. The right bishop wins for you.",
          "text": "The promotion corner h1 is light, and your bishop on e8 is light-squared. Mate the white king.",
          "fen": "4b3/8/8/8/8/6kp/8/7K b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 11,
          "hint": "Push the pawn, and bring your king close.",
          "explain": "Your bishop is light-squared and h1 is a light square, so it controls the corner. The white king cannot hide there, and your pawn promotes or mates.",
          "done": "Right. Your bishop controls h1, so the white king cannot hide there."
        }
      ]
    },
    {
      "id": "c4s4l2",
      "title": "Bishop or knight?",
      "goal": "See what each piece does best",
      "steps": [
        {
          "type": "move",
          "say": "Give check with the knight. Knights jump over everything.",
          "prompt": "Give check with the knight.",
          "text": "Bishops love open boards with pawns on both wings. Knights love closed positions, and they can hop to squares of either colour. First, a knight check: it jumps in and cannot be blocked.",
          "fen": "8/8/8/3k4/8/8/8/1N2K3 w - - 0 1",
          "line": [
            "b1c3"
          ],
          "check": "legal",
          "hint": "From b1 the knight jumps to c3.",
          "explain": "Nc3+ checks the king on d5 with a jump. A knight check cannot be blocked, so the king has to move or capture the knight.",
          "done": "Yes! Nc3+ cannot be blocked, so the king must move or capture it."
        },
        {
          "type": "squares",
          "say": "Tap every square the knight on d5 attacks.",
          "prompt": "Tap every square the knight on d5 attacks.",
          "text": "A knight in the middle jumps to eight squares, on both colours.",
          "fen": "8/8/8/3N4/8/8/6k1/K7 w - - 0 1",
          "targets": [
            "b4",
            "b6",
            "c3",
            "c7",
            "e3",
            "e7",
            "f4",
            "f6"
          ],
          "rule": "attacks:d5",
          "explain": "The knight reaches eight squares, four light and four dark. It always changes colour with each move.",
          "done": "Exactly. Eight squares, four light and four dark. A knight swaps colour each move."
        },
        {
          "type": "squares",
          "say": "Tap every square the bishop on d5 attacks.",
          "prompt": "Tap every square the bishop on d5 attacks.",
          "text": "A bishop in the middle attacks a lot more, but only on one colour.",
          "fen": "8/8/8/3B4/8/8/7k/K7 w - - 0 1",
          "targets": [
            "a8",
            "b7",
            "c6",
            "e4",
            "f3",
            "g2",
            "h1",
            "a2",
            "b3",
            "c4",
            "e6",
            "f7",
            "g8"
          ],
          "rule": "attacks:d5",
          "explain": "The bishop sees thirteen squares along two long diagonals, but only light squares. It can never touch a dark square.",
          "done": "Right. Thirteen squares on two long diagonals, but all light. It never touches dark ones."
        },
        {
          "type": "move",
          "say": "Give check with the bishop from a distance.",
          "prompt": "Give check with the bishop.",
          "text": "The black king is on c4. Find the bishop move that checks it and drives the king back.",
          "fen": "8/8/8/8/2k5/8/2P5/2KB4 w - - 0 1",
          "line": [
            "d1e2"
          ],
          "hint": "The bishop goes to the diagonal that hits c4.",
          "explain": "Be2+ checks the king from a distance. A bishop can do this safely from far away.",
          "done": "Spot on. Be2+ checks from far away. Bishops love long range."
        },
        {
          "type": "play",
          "say": "Use the bishop to help your king push the pawn home.",
          "prompt": "Bishop and pawn against a king: promote.",
          "text": "Your king and pawn are side by side. Use the bishop to take squares from the black king, and push.",
          "fen": "8/3k4/8/3PK3/8/8/8/6B1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Put the bishop on a long diagonal (Bh2 works), then push the pawn.",
          "explain": "The bishop takes squares away from the black king, the king escorts the pawn, and the pawn goes through.",
          "done": "Nice one. The bishop takes squares from Black's king while your king escorts the pawn."
        },
        {
          "type": "play",
          "say": "King in front, knight nearby. Escort the pawn home.",
          "prompt": "Knight and pawn against a king: promote.",
          "text": "Your king is already in front of the pawn. Bring the knight into the game and escort the pawn.",
          "fen": "6k1/8/4K3/4P3/8/8/8/6N1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 18,
          "hint": "Keep the king and the knight near the pawn.",
          "explain": "Your king stays in front of the pawn, and the knight covers squares the king cannot reach. Together they escort the pawn home.",
          "done": "That's it. The king leads and the knight covers the squares the king cannot."
        }
      ]
    },
    {
      "id": "c4s4l3",
      "title": "Opposite-coloured bishops",
      "goal": "Know why an extra pawn often only draws",
      "steps": [
        {
          "type": "squares",
          "say": "Tap every square White's dark bishop can move to.",
          "prompt": "Tap every square the white bishop on c3 can move to.",
          "text": "When each side has a bishop on a different colour, the bishops can never attack each other. White's bishop lives on dark squares, Black's on light ones. Tap what the dark bishop reaches.",
          "fen": "8/5k2/4b3/8/8/2B3K1/5P2/8 w - - 0 1",
          "targets": [
            "a1",
            "b2",
            "d2",
            "e1",
            "a5",
            "b4",
            "d4",
            "e5",
            "f6",
            "g7",
            "h8"
          ],
          "rule": "moves:c3",
          "explain": "The bishop on c3 reaches eleven dark squares. Black's bishop on e6 only ever touches light squares, so the two can never challenge each other.",
          "done": "Yes! Eleven dark squares. Black's bishop only touches light ones, so they never meet."
        },
        {
          "type": "squares",
          "say": "Black to move. Tap every square the light bishop can reach.",
          "prompt": "Tap every square the black bishop can move to.",
          "text": "The bishop on e6 stays on light squares. It can never attack White's bishop on c3, which is on a dark square.",
          "fen": "8/5k2/4b3/8/8/2B3K1/5P2/8 b - - 0 1",
          "targets": [
            "d7",
            "c8",
            "f5",
            "g4",
            "h3",
            "d5",
            "c4",
            "b3",
            "a2"
          ],
          "rule": "moves:e6",
          "explain": "Nine squares, all light. The two bishops live on different colours and cannot challenge each other.",
          "done": "Right. Nine squares, all light. The two bishops live on different colours."
        },
        {
          "type": "squares",
          "say": "Tap the square in front of the pawn that Black's bishop guards.",
          "prompt": "Tap the square in front of the f4 pawn that Black's bishop guards.",
          "fen": "8/5k2/4b3/8/5P2/2B3K1/6P1/8 w - - 0 1",
          "targets": [
            "f5"
          ],
          "explain": "The black bishop controls f5 on the light squares, and White's dark bishop can never challenge it. That blockade is why opposite-coloured bishops often draw.",
          "done": "Yes! f5 is light, so Black's bishop guards it and White's bishop cannot challenge it."
        },
        {
          "type": "move",
          "say": "Black to move. Bring your king to the blockade.",
          "prompt": "Black to move. Bring the king to the blockade.",
          "text": "White's pawns are on f4 and g2. The black king has to stand in front of them.",
          "fen": "8/5k2/4b3/8/5P1K/2B5/6P1/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "f7g6"
          ],
          "hint": "Go towards the pawns.",
          "explain": "Kg6 blockades the pawns. The bishop will come back to guard them.",
          "done": "Nice one. Kg6 blocks the pawns, and the bishop comes back to guard them."
        },
        {
          "type": "move",
          "say": "Put your king where it holds the pawns.",
          "prompt": "The same blockade, one move earlier.",
          "text": "The white king is on g3. Put your king where it holds the pawns.",
          "fen": "8/5k2/4b3/8/5P2/2B3K1/6P1/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "f7g6"
          ],
          "hint": "The same move as before.",
          "explain": "The king on g6 stops the pawns, and the bishop on e6 does the rest.",
          "done": "Exactly. The king on g6 stops the pawns and the bishop does the rest."
        },
        {
          "type": "play",
          "say": "Black has no bishop to blockade. Mate with the pawn's help.",
          "prompt": "Now see the difference: no bishop to blockade.",
          "text": "Here White has a bishop and a pawn but Black has no pieces left. The extra pawn wins easily.",
          "fen": "7k/8/5K2/8/8/4B3/6P1/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Bring the king to g6 and use the bishop to take squares away.",
          "explain": "With no black bishop to blockade, bishop, king and pawn force mate. Opposite-coloured bishops only save the defender when he still has one.",
          "done": "Right. With no black bishop to blockade, the extra pawn wins."
        }
      ]
    },
    {
      "id": "c4s4l4",
      "title": "Knight and pawn endings",
      "goal": "Escort a pawn home with king and knight",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap every square the knight on d4 attacks.",
          "prompt": "Tap every square the knight on d4 attacks.",
          "text": "A knight is slow, and in a knight ending the king is the key piece: keep it close to the knight and the pawn, and look for forks. First, see how much a knight in the centre covers.",
          "fen": "7k/8/8/8/3N4/8/8/K7 w - - 0 1",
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
          "rule": "attacks:d4",
          "explain": "In the centre a knight attacks eight squares. In a corner it attacks only two, as the next step shows.",
          "done": "Yes! A knight in the centre reaches eight squares."
        },
        {
          "type": "squares",
          "say": "Tap every square the corner knight can go to.",
          "prompt": "Tap every square the knight on a1 can go to.",
          "text": "In the corner a knight is nearly lost. See how few squares it has.",
          "fen": "7k/8/8/8/8/8/8/N3K3 w - - 0 1",
          "targets": [
            "b3",
            "c2"
          ],
          "rule": "moves:a1",
          "explain": "On the edge a knight has few moves, in a corner only two. Bring it back to the centre.",
          "done": "See? In a corner a knight reaches only two squares. Keep it central."
        },
        {
          "type": "play",
          "say": "Bring the knight in and run the pawn with your king.",
          "prompt": "Knight and pawn: promote.",
          "text": "The black king blocks the e-pawn. Bring the knight into the game and run the pawn with your king's help.",
          "fen": "8/8/8/4k3/2K1P3/8/8/7N w - - 0 1",
          "goal": "promote",
          "maxMoves": 18,
          "hint": "Keep king and knight close to the pawn.",
          "explain": "Your king stands in front of the pawn, and the knight covers squares the king cannot reach. The team promotes.",
          "done": "That's it. The king stands in front, and the knight covers what it cannot."
        },
        {
          "type": "play",
          "say": "Bring your knight back, then promote the pawn.",
          "prompt": "The knight on the other side.",
          "text": "The black king is far from the pawn, but it is on its way. Bring your knight back to the action.",
          "fen": "8/8/3K4/3P4/8/8/6k1/6N1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 24,
          "hint": "Ne2 first: the knight must come back to the centre.",
          "explain": "The pawn and the king stay together while the knight comes back to the centre and supports from the side.",
          "done": "Right. King and pawn stay together while the knight returns to the centre."
        },
        {
          "type": "play",
          "say": "Lead with your king. Do not stalemate Black in the corner.",
          "prompt": "A knight and an f-pawn.",
          "text": "The black king is in the corner h8 and your king is in front of the pawn. Be careful not to stalemate him!",
          "fen": "7k/8/5K2/5P2/8/8/8/6N1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Kg6 first, then bring the knight closer.",
          "explain": "Your king leads the way and the knight helps. Count the black king's squares so you never stalemate it in the corner.",
          "done": "Spot on. The king leads, the knight helps, and you count Black's squares each move."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c4s4l5",
      "title": "Activate the king",
      "goal": "March the king to the centre in the endgame",
      "steps": [
        {
          "type": "squares",
          "say": "Tap every square your king can step to.",
          "prompt": "Tap every square your king can step to.",
          "text": "In the middlegame the king hides. In the endgame there is little danger, and the king is a strong piece. In the centre it touches up to eight squares. Tap them all.",
          "fen": "8/6k1/p7/1p6/8/1P3K2/P7/8 w - - 0 1",
          "targets": [
            "e2",
            "e3",
            "e4",
            "f2",
            "f4",
            "g2",
            "g3",
            "g4"
          ],
          "rule": "moves:f3",
          "explain": "A king in the centre reaches eight squares, on an edge only five, in a corner just three. The more squares, the more it controls.",
          "done": "Exactly. A king in the centre touches eight squares. It is a strong piece now."
        },
        {
          "type": "move",
          "say": "Activate your king. March it to the centre.",
          "prompt": "Activate your king.",
          "text": "Do not push pawns. March the king towards the centre and into Black's weak pawns.",
          "fen": "8/6k1/p7/1p6/8/1P3K2/P7/8 w - - 0 1",
          "line": [
            "f3e3"
          ],
          "hint": "Go towards the centre.",
          "explain": "Ke3 heads for d4 and c5, where the king will attack the weak black pawns.",
          "done": "Nice one. Ke3 heads for d4 and c5, where it will attack Black's pawns."
        },
        {
          "type": "move",
          "say": "You are Black. March your king to the centre.",
          "prompt": "You are Black. Activate your king.",
          "text": "The same lesson from the other side of the board. March the king to the centre.",
          "fen": "8/p7/1p3k2/8/1P6/P7/6K1/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "f6e5"
          ],
          "hint": "Go towards the centre.",
          "explain": "Ke5 and then Kd4: the king attacks the weak white pawns from the centre.",
          "done": "Right. Ke5 then Kd4: your king attacks White's weak pawns."
        },
        {
          "type": "move",
          "say": "Bring your king to the centre before anything else.",
          "prompt": "Centralize before anything else.",
          "text": "Equal pawns on the same wing. The side that gets the king to the centre first has the upper hand.",
          "fen": "8/5k2/8/2p5/8/2P2K2/8/8 w - - 0 1",
          "line": [
            "f3e4"
          ],
          "hint": "Walk the king towards the middle.",
          "explain": "Ke4 brings the king to the centre, where it attacks c5 and controls d5, e5 and f5. A central king is worth more than a pawn move.",
          "done": "Spot on. Ke4 takes the middle and attacks c5. A central king beats a pawn move."
        },
        {
          "type": "move",
          "say": "Black to move. Bring your king to the centre.",
          "prompt": "Black to move. Centralize.",
          "text": "A pawn ending. Black's king should head for the key squares in the middle.",
          "fen": "8/5k2/8/8/3P4/4K3/8/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "f7e6"
          ],
          "hint": "Go towards the pawn.",
          "explain": "Ke6 takes a central square and stops the white king from entering the middle.",
          "done": "Exactly. Ke6 takes a central square and keeps White's king out."
        },
        {
          "type": "play",
          "say": "Bring your king up and win the endgame.",
          "prompt": "Use the king to win.",
          "text": "The black king is out of play on the edge. Bring your king up and win the endgame.",
          "fen": "2k5/8/8/3K4/8/8/5P2/6B1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 18,
          "hint": "Push the pawn, f3 first. Your king and bishop escort it.",
          "explain": "The black king is out of play on the edge, so your king, bishop and pawn work together and the pawn walks in.",
          "done": "Beautiful. King, bishop and pawn work together while Black's king is out of play."
        }
      ]
    }
  ]
};
