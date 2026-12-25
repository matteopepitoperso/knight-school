// Chapter 4, section 1: King and pawn endings.
export default {
  "id": "c4s1",
  "title": "Kings and pawns",
  "blurb": "The purest endgames.",
  "lessons": [
    {
      "id": "c4s1l1",
      "title": "Promoting a pawn",
      "goal": "Push a pawn all the way to a queen",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the square where this pawn becomes a queen.",
          "prompt": "Tap the square where this pawn becomes a queen.",
          "text": "A pawn that reaches the far end of the board turns into a queen, rook, bishop or knight. You almost always pick the queen, so endgames are a hunt for the pawn that gets through.",
          "fen": "8/4P3/8/8/8/8/k7/6K1 w - - 0 1",
          "targets": [
            "e8"
          ],
          "explain": "The pawn on e7 is one step from the last rank. On e8 it will be promoted, and you will nearly always choose a queen.",
          "done": "Yes! On e8 the pawn promotes, and you nearly always pick a queen."
        },
        {
          "type": "squares",
          "say": "Tap every square the e2 pawn can move to.",
          "prompt": "Tap every square the e2 pawn can move to.",
          "text": "A pawn steps forward one square. From its starting square it may also jump two.",
          "fen": "7k/8/8/8/8/8/4P3/K7 w - - 0 1",
          "targets": [
            "e3",
            "e4"
          ],
          "rule": "moves:e2",
          "explain": "On its first move a pawn can go one or two squares. After that, only one.",
          "done": "Right. From its start a pawn may step one or jump two. After that, just one."
        },
        {
          "type": "move",
          "say": "Promote the pawn. Reach the last rank and pick a queen.",
          "prompt": "Promote the pawn.",
          "text": "Move the pawn to the last rank. When it arrives, the game asks what you want. Pick the queen.",
          "fen": "8/5P2/8/8/8/6k1/8/6K1 w - - 0 1",
          "line": [
            "f7f8q"
          ],
          "hint": "One step forward, and choose the queen.",
          "explain": "f8 is the last rank, so the pawn becomes a queen. White now has a queen against a bare king.",
          "done": "Beautiful. f8 is the last rank, so the pawn became a queen."
        },
        {
          "type": "move",
          "say": "Promote with check. Which square hits the king on h5?",
          "prompt": "Promote with check.",
          "text": "A new queen can give check at once. Find the promotion that attacks the black king on h5.",
          "fen": "8/4P3/8/7k/8/8/8/6K1 w - - 0 1",
          "line": [
            "e7e8q"
          ],
          "hint": "The queen on e8 looks down a diagonal.",
          "explain": "The queen on e8 attacks h5 along the diagonal e8-f7-g6-h5, so it promotes with check.",
          "done": "Spot on. The new queen on e8 sees h5 along the diagonal. Check!"
        },
        {
          "type": "squares",
          "say": "A passed pawn has no enemy pawn ahead. Tap White's.",
          "prompt": "Tap the white passed pawns.",
          "text": "A passed pawn has no enemy pawn in front of it or on the files beside it. Nobody can stop it with a pawn.",
          "fen": "4k3/pp6/8/3P4/8/8/P4P2/4K3 w - - 0 1",
          "targets": [
            "d5",
            "f2"
          ],
          "explain": "The d5 pawn and the f2 pawn have no black pawn ahead on their own or neighbouring files. The a2 pawn is stopped by the pawns on a7 and b7.",
          "done": "Exactly. d5 and f2 are free to run. The a2 pawn is blocked by a7 and b7."
        },
        {
          "type": "move",
          "say": "Black to move. Promote the pawn.",
          "prompt": "Black to move. Promote the pawn.",
          "text": "Black pawns march down the board and promote on the first rank. Same idea, mirrored.",
          "fen": "8/8/8/8/8/5K2/3p4/7k b - - 0 1",
          "orientation": "b",
          "line": [
            "d2d1q"
          ],
          "hint": "The pawn is one step from the first rank.",
          "explain": "d1 is Black's last rank. The new queen even gives check along the diagonal d1-e2-f3.",
          "done": "Nice one. d1 is Black's last rank, and the new queen gives check too."
        },
        {
          "type": "play",
          "say": "Push the pawn all the way and make a queen.",
          "prompt": "Walk the pawn home and make a queen.",
          "text": "Five steps to go. The black king is too far away to interfere, so just keep pushing.",
          "fen": "8/8/8/8/8/2P5/8/K6k w - - 0 1",
          "goal": "promote",
          "maxMoves": 9,
          "hint": "Push the pawn every move.",
          "explain": "The pawn needs five moves, and the black king on h1 is far too distant to reach the c-file in time. A pawn that nobody can catch simply promotes.",
          "done": "That's it. The black king is too far away, so the pawn promotes."
        },
        {
          "type": "play",
          "say": "You are Black. Run your pawn down and promote it.",
          "prompt": "Promote Black's b-pawn.",
          "text": "You are Black now. Your pawn runs down the board while your king escorts it.",
          "fen": "7K/8/8/1p6/8/k7/8/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Push the pawn, and keep your king beside it.",
          "explain": "The pawn needs four moves to reach b1, and the white king on h8 is too far away to catch it. Your king on a3 walks beside the pawn to help.",
          "done": "Right. Your king walks beside the pawn, and White's king is too far away."
        }
      ]
    },
    {
      "id": "c4s1l2",
      "title": "The rule of the square",
      "goal": "Know at a glance if a king can catch a pawn",
      "steps": [
        {
          "type": "move",
          "say": "The king is outside the green square. Run with the pawn!",
          "prompt": "White to move. Can the pawn be caught? Run!",
          "text": "Draw a square from the pawn to its promotion square: here a4 to a8 and across to e4 and e8. The black king on f6 is outside it, so the pawn simply runs.",
          "fen": "8/8/5k2/8/P7/8/8/7K w - - 0 1",
          "line": [
            "a4a5"
          ],
          "hint": "Just push the pawn.",
          "explain": "Outside the square, the king is always one step too slow. The pawn promotes.",
          "marks": {
            "squares": [
              {
                "sq": "a8",
                "color": "green"
              },
              {
                "sq": "e8",
                "color": "green"
              },
              {
                "sq": "e4",
                "color": "green"
              },
              {
                "sq": "a4",
                "color": "green"
              }
            ]
          },
          "done": "Yes! Outside the square the king is always one step late, so it promotes."
        },
        {
          "type": "move",
          "say": "Black to move. Step your king into the square.",
          "prompt": "Black to move. Step into the square.",
          "text": "Same position, but now it is Black's turn. If the king can step inside the square, it catches the pawn.",
          "fen": "8/8/5k2/8/P7/8/8/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "f6e6"
          ],
          "alt": [
            "f6e5"
          ],
          "hint": "Move the king one file closer to the pawn.",
          "explain": "On e6 the king is inside the square. It reaches the pawn's path in time and wins the pawn.",
          "done": "Exactly. Inside the square the king reaches the pawn's path in time."
        },
        {
          "type": "squares",
          "say": "Draw the pawn's square: tap its four corners.",
          "prompt": "Tap the four corners of the pawn's square.",
          "fen": "8/8/4k3/8/P7/8/8/7K w - - 0 1",
          "targets": [
            "a4",
            "a8",
            "e4",
            "e8"
          ],
          "explain": "The pawn on a4 needs four moves, so its square runs from a4 to e8. The king on e6 is on its edge, so it catches the pawn.",
          "hint": "The pawn needs four steps, so the square is four by four.",
          "done": "Yes! The king on e6 stands on the edge of the square, so it catches the pawn."
        },
        {
          "type": "move",
          "say": "Now you hunt the pawn. Step your king into its square.",
          "prompt": "White to move. Catch the black pawn.",
          "text": "Now the king is the hunter. The pawn on b4 needs three steps. Move your king into its square.",
          "fen": "7k/8/8/8/1p6/8/4K3/8 w - - 0 1",
          "line": [
            "e2d3"
          ],
          "alt": [
            "e2d2"
          ],
          "hint": "Head towards the b-file.",
          "explain": "From d3 the king reaches the pawn's path in time: b3 Kc3 b2 Kxb2.",
          "done": "Spot on. From d3 you reach the pawn's path in time."
        },
        {
          "type": "move",
          "say": "Jump two squares to win a tempo and outrun the king.",
          "prompt": "Use the double step to win a tempo.",
          "text": "A pawn on its starting rank may jump two squares, so count it as if it stood one step further. Make the jump.",
          "fen": "8/8/8/8/6k1/8/P7/K7 w - - 0 1",
          "line": [
            "a2a4"
          ],
          "hint": "Push the pawn two squares.",
          "explain": "After a4 the king on g4 is outside the square and cannot catch the pawn. One slow step with a3 would have let it in.",
          "done": "Nice one. After a4 the king is outside the square. One step would let it in."
        },
        {
          "type": "play",
          "say": "Promote the h-pawn. Jump two squares, then run.",
          "prompt": "Promote the h-pawn.",
          "text": "The black king is far outside the square. Use the double step and run.",
          "fen": "8/8/k7/8/8/8/7P/7K w - - 0 1",
          "goal": "promote",
          "maxMoves": 9,
          "hint": "h4 first, then keep pushing.",
          "explain": "The black king on a6 is far outside the pawn's square, so it can never catch it. The double step to h4 saves a move on the way.",
          "done": "Right. The king is far outside the square, so nobody can catch the pawn."
        },
        {
          "type": "play",
          "say": "You are Black. Jump two squares and promote.",
          "prompt": "You are Black. Promote the g-pawn.",
          "text": "The white king on a3 is far outside the square of your pawn. Jump two squares and go.",
          "fen": "8/6p1/8/8/8/K7/8/7k b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "g5 first, then push on.",
          "explain": "The white king on a3 is far outside the square of the g-pawn, and the double step g5 saves a move. Nobody can catch it.",
          "done": "Beautiful. White's king on a3 is far outside the square, so you queen."
        }
      ]
    },
    {
      "id": "c4s1l3",
      "title": "Pawn races",
      "goal": "Count moves and win a race to promote",
      "steps": [
        {
          "type": "move",
          "say": "Black to move. Count the race, then push.",
          "prompt": "Black to move. Count, then push the b-pawn.",
          "text": "When both sides have a runaway pawn, count each side's moves to promote. Black needs 2 and White needs 3, so Black queens first, and with check.",
          "fen": "k7/8/8/5P2/8/1p6/8/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "b3b2",
            "f5f6",
            "b2b1q"
          ],
          "hint": "Push the b-pawn. It queens in two moves.",
          "explain": "Black needs two moves (b2, b1) and White needs three (f6, f7, f8). The new queen on b1 even gives check along the first rank.",
          "done": "Yes! Black needs two moves and White three, and the new queen gives check."
        },
        {
          "type": "move",
          "say": "Win the race. Push your pawn and queen it first.",
          "prompt": "Win the race. Push your pawn.",
          "text": "Both pawns need two moves and you go first. Your new queen will arrive with check, so Black has no time left for his own pawn.",
          "fen": "k7/8/3P4/8/8/6p1/8/K7 w - - 0 1",
          "line": [
            "d6d7",
            "g3g2",
            "d7d8q"
          ],
          "hint": "Push the d-pawn. Then queen it.",
          "explain": "d8=Q is check, so Black has to answer it. That gives your new queen time to deal with the g-pawn before it promotes.",
          "done": "Right. d8 is check, so Black must answer and your queen deals with the g-pawn."
        },
        {
          "type": "move",
          "say": "Black to move. Queen your pawn first.",
          "prompt": "Black to move. Queen the pawn first.",
          "text": "You are Black. The c-pawn is two steps from promoting and White's pawn is slower. Race.",
          "fen": "k7/8/8/8/7P/2p5/8/6K1 b - - 0 1",
          "orientation": "b",
          "line": [
            "c3c2"
          ],
          "hint": "Push the pawn.",
          "explain": "The c-pawn needs two moves and White's h-pawn needs four, so Black queens first and wins the race.",
          "done": "Exactly. You need two moves and White needs four. Count before you push."
        },
        {
          "type": "play",
          "say": "Three moves each and you go first. Push the pawn!",
          "prompt": "White to move. Win the race.",
          "text": "Three moves each. You move first, so your queen appears first, and from a8 it covers the long diagonal to h1.",
          "fen": "7k/8/8/P7/7p/8/8/3K4 w - - 0 1",
          "goal": "promote",
          "maxMoves": 6,
          "hint": "Just push the a-pawn every move.",
          "explain": "White queens first, and the queen on a8 also covers h1 along the long diagonal, so Black's pawn cannot promote safely.",
          "done": "That's it. Your queen on a8 even covers h1, so Black's pawn is stopped."
        },
        {
          "type": "move",
          "say": "Count first: three moves each, and you move first. Push.",
          "prompt": "Win the race: push the pawn.",
          "text": "Both pawns need three moves and you go first. Your new queen arrives with check, so Black has no time left. Count before you push.",
          "fen": "7k/8/8/1P6/5p2/8/8/3K4 w - - 0 1",
          "line": [
            "b5b6",
            "f4f3",
            "b6b7"
          ],
          "check": "legal",
          "hint": "Just push the b-pawn. You are one tempo ahead.",
          "explain": "b8=Q will be check on the eighth rank, so Black loses a move and your queen stops the f-pawn.",
          "done": "Nice one. You are a move ahead, so your queen arrives first, with check."
        },
        {
          "type": "play",
          "say": "White to play. Count the race and promote first.",
          "prompt": "Race and win: promote the pawn.",
          "text": "White pawn on b6, Black pawn on g4. You move first and need two moves, Black needs three. Count before you move.",
          "fen": "7k/8/1P6/8/6p1/8/8/K7 w - - 0 1",
          "goal": "promote",
          "maxMoves": 6,
          "hint": "Push the b-pawn. It queens before the g-pawn.",
          "explain": "You need two moves and Black needs three, and you move first. Always count both pawns before you push.",
          "done": "Right. You need two moves and Black needs three. Always count both pawns."
        },
        {
          "type": "play",
          "say": "You are Black. Win the race and promote.",
          "prompt": "You are Black. Win the race.",
          "text": "Your pawn on d5 needs four moves, White's pawn on g2 needs six. Push first, and do not stop.",
          "fen": "k7/7K/8/3p4/8/8/6P1/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Push the d-pawn. Do not stop.",
          "explain": "Black queens long before White's pawn gets anywhere near the last rank. In a race, counting is everything.",
          "done": "Good. Black queens long before White's pawn arrives. Counting wins races."
        }
      ]
    },
    {
      "id": "c4s1l4",
      "title": "Key squares",
      "goal": "Walk your king to the squares that guarantee promotion",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the three key squares in front of the e5 pawn.",
          "prompt": "Tap the three key squares for the e5 pawn.",
          "text": "A key square is a square where your king makes the pawn promote, whoever moves. For a pawn on e5 they are the three squares just ahead of it. Tap them.",
          "fen": "4k3/8/8/4P3/8/8/8/K7 w - - 0 1",
          "targets": [
            "d6",
            "e6",
            "f6"
          ],
          "explain": "For a pawn on the 5th rank, the key squares are the three on the 6th rank: d6, e6 and f6. A king that reaches one of them wins.",
          "done": "Yes! d6, e6 and f6. A king on one of them makes the pawn promote."
        },
        {
          "type": "move",
          "say": "Step your king onto a key square.",
          "prompt": "Reach a key square.",
          "text": "Your king is on d5, next to the pawn. Step onto the key square on the d-file.",
          "fen": "4k3/8/8/3KP3/8/8/8/8 w - - 0 1",
          "line": [
            "d5d6"
          ],
          "hint": "Go one rank up, to the square just in front of your king.",
          "explain": "With the king on a key square in front of the pawn, White wins by force. The black king cannot hold the pawn back.",
          "done": "Exactly. On d6 the king wins by force, and Black cannot hold the pawn back."
        },
        {
          "type": "play",
          "say": "Your king holds a key square. Now promote the pawn.",
          "prompt": "You hold the key square. Promote the pawn.",
          "text": "King on d6, pawn on e5. Walk the pawn forward behind your king's protection.",
          "fen": "4k3/8/3K4/4P3/8/8/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Use the king to gain space: Ke6 first.",
          "explain": "From d6 the king pushes the black king back with Ke6 and Kd7, and the pawn walks in behind it. The black king cannot hold the pawn back.",
          "done": "That's it. Your king pushes Black back and the pawn walks in behind it."
        },
        {
          "type": "squares",
          "say": "Your king is behind the pawn. Tap the key squares it needs.",
          "prompt": "Tap the key squares this king still has to reach.",
          "fen": "4k3/8/8/4P3/4K3/8/8/8 w - - 0 1",
          "targets": [
            "d6",
            "e6",
            "f6"
          ],
          "explain": "With the king behind the pawn, White cannot reach a key square in front of it. Black keeps the opposition and the game is a draw.",
          "marks": {
            "squares": [
              {
                "sq": "e4",
                "color": "blue"
              }
            ]
          },
          "done": "Right. From behind it cannot get there first, so Black holds the draw."
        },
        {
          "type": "move",
          "say": "Black to move. Step onto a key square.",
          "prompt": "Black to move. Go to a key square.",
          "text": "You are Black with a pawn on e4. Your key squares are d3, e3 and f3, just in front of the pawn. Your king is on d4.",
          "fen": "8/8/8/8/3kp3/8/8/4K3 b - - 0 1",
          "orientation": "b",
          "line": [
            "d4d3"
          ],
          "hint": "Step one rank towards the first rank.",
          "explain": "From d3 the king is on a key square. The white king can no longer stop the pawn.",
          "done": "Nice one. On d3 your king is in front of the pawn and White cannot stop it."
        },
        {
          "type": "play",
          "say": "Find the key square, then promote the pawn.",
          "prompt": "Find the key square. Promote the pawn.",
          "text": "The king on f5 is not on a key square yet. Work out where it must go.",
          "fen": "4k3/8/8/4PK2/8/8/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Step to the 6th rank, in front of the pawn: Kf6 or Ke6.",
          "explain": "Kf6 reaches a key square. From there the king chases the black king back, and the pawn walks in.",
          "done": "Beautiful. Kf6 reaches a key square, and then the pawn follows your king in."
        }
      ]
    },
    {
      "id": "c4s1l5",
      "title": "The opposition",
      "goal": "Face the enemy king to push it back",
      "steps": [
        {
          "type": "squares",
          "say": "Kings face to face, one square between. Tap that square.",
          "prompt": "Tap the square between the two kings.",
          "text": "Two kings face each other with one square between them: that is the opposition. The side that does NOT have to move has it, and the other king must give way.",
          "fen": "8/8/4k3/8/4K3/8/8/8 w - - 0 1",
          "targets": [
            "e5"
          ],
          "explain": "e5 is the square between the kings on e4 and e6. White is to move, so White must give way: Black has the opposition.",
          "done": "Yes! That is the opposition. White must move, so White's king gives way."
        },
        {
          "type": "move",
          "say": "Take the opposition. Face the black king.",
          "prompt": "Take the opposition.",
          "text": "Walk your king to face the black king with one square between. Then Black must step aside and your pawn can follow.",
          "fen": "8/4k3/8/8/4K3/4P3/8/8 w - - 0 1",
          "line": [
            "e4e5"
          ],
          "check": "legal",
          "hint": "Move the king up the e-file, to face the black king.",
          "explain": "Ke5 faces Ke7 with a square between. Black is to move and must give way, so White's king gets in front.",
          "done": "Exactly. Black must give way, and your king gets in front of the pawn."
        },
        {
          "type": "play",
          "say": "Take the opposition, then push your pawn home.",
          "prompt": "Win with the opposition.",
          "text": "Same idea, black king on d7. Take the opposition and push your pawn once the king is in front of it.",
          "fen": "8/3k4/8/8/4K3/4P3/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Ke5 first, then think of the key squares ahead of the pawn.",
          "explain": "Ke5 takes the opposition, so the black king has to give way. Your king then reaches d6 or f6 in front of the pawn, and the pawn follows.",
          "done": "That's it. Ke5 forces Black aside, and the pawn follows your king in."
        },
        {
          "type": "move",
          "say": "Black to move. Take the opposition.",
          "prompt": "Black to move. Take the opposition.",
          "text": "Now you play Black. Your king is on e5, your pawn on e6 is going down, and the white king is on e2. Face it with one square between.",
          "fen": "8/8/4p3/4k3/8/8/4K3/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "e5e4"
          ],
          "alt": [
            "e5d4"
          ],
          "hint": "Step forward, towards the white king.",
          "explain": "Ke4 faces the white king on e2 with a square between. White has to give way, and your king walks in front of the pawn.",
          "done": "Spot on. Ke4 faces White's king, so White has to give way."
        },
        {
          "type": "move",
          "say": "Face the black king with one square between.",
          "prompt": "Find the opposition yourself.",
          "text": "The kings are not on the same file this time. Which king move takes the opposition?",
          "fen": "8/8/4k3/8/3K4/4P3/8/8 w - - 0 1",
          "line": [
            "d4e4"
          ],
          "hint": "Face the king on e6: go to the e-file.",
          "explain": "Ke4 faces the king on e6 with a square between, and now Black is to move. Black must give way, and your king gets ahead of the pawn.",
          "done": "Right. Ke4 leaves Black to move, so Black must give way."
        },
        {
          "type": "squares",
          "say": "White to move. Tap the king that has the opposition.",
          "prompt": "Tap the king that has the opposition.",
          "fen": "8/8/4k3/8/4K3/4P3/8/8 w - - 0 1",
          "targets": [
            "e6"
          ],
          "explain": "The kings face each other with one square between and White to move. Whoever has to move loses the opposition, so this is a draw.",
          "done": "Yes! Black has it, because White must move. White cannot win this."
        },
        {
          "type": "play",
          "say": "You are Black. Take the opposition and promote.",
          "prompt": "You are Black. Win using the opposition.",
          "text": "Pawn on e6, king on e5, the white king on d2. Walk your king forward and bring the pawn down behind it.",
          "fen": "8/8/4p3/4k3/8/8/3K4/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Kd4 faces the king on d2. Keep the opposition, then use the key squares.",
          "explain": "Kd4 faces the white king on d2 with one square between, so White must give way. Your king gets in front of the pawn and promotes.",
          "done": "Beautiful. Kd4 faces White's king, so it gives way and your pawn queens."
        },
        {
          "type": "play",
          "say": "Win with the d-pawn. Use the opposition.",
          "prompt": "Use the opposition with a d-pawn.",
          "text": "A different pawn, the same idea. Walk your king forward so it gets in front of the pawn, and the black king has to give way.",
          "fen": "3k4/8/8/8/3K4/3P4/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Kc5 or Kd5 steps ahead of the pawn. Keep the kings in opposition when you can.",
          "explain": "Your king marches ahead of the pawn and the black king has to give way. From a key square the pawn follows.",
          "done": "Right. Your king marches ahead, Black gives way, and the pawn follows."
        }
      ]
    },
    {
      "id": "c4s1l6",
      "title": "Rook pawns and draws",
      "goal": "Know when the a- and h-pawns cannot win",
      "steps": [
        {
          "type": "squares",
          "say": "A king in the corner draws. Tap Black's corner.",
          "prompt": "Tap the corner square where Black's king holds the draw.",
          "text": "A pawn on the a- or h-file has only one neighbouring file. If the defending king reaches the corner in front of it, the game is a draw. You must keep that king out.",
          "fen": "k7/8/1K6/P7/8/8/8/8 w - - 0 1",
          "targets": [
            "a8"
          ],
          "explain": "a8 is the pawn's promotion corner. A king that sits there can never be driven out, so White cannot win.",
          "done": "Yes! A king on a8 can never be driven out of the corner."
        },
        {
          "type": "squares",
          "say": "Black to move. Tap the only square the king can go to.",
          "prompt": "Tap the only square the black king can step to.",
          "fen": "k7/8/1K6/P7/8/8/8/8 b - - 0 1",
          "targets": [
            "b8"
          ],
          "rule": "moves:a8",
          "explain": "Black's king shuffles between a8 and b8. White cannot drive it out, and one careless move gives stalemate. The corner is a fortress.",
          "hint": "The white king covers a7 and b7.",
          "done": "Yes! b8 and back to a8. The corner is a fortress and White cannot win."
        },
        {
          "type": "play",
          "say": "Cut the king off from the corner, then promote.",
          "prompt": "Keep the king out of the corner. Promote.",
          "text": "This time the black king is on d8, cut off from the corner. Take control of the squares and push the pawn.",
          "fen": "3k4/8/1K6/P7/8/8/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Put your king on b7 to cut the corner off, then push the pawn.",
          "explain": "Your king on b7 blocks the way back to the corner, so the black king can never reach a8 and the pawn promotes.",
          "done": "Exactly. Kb7 blocks the way back, so the pawn promotes."
        },
        {
          "type": "play",
          "say": "Black is in the wrong corner. Run the pawn home.",
          "prompt": "The wrong corner for Black. Promote.",
          "text": "The black king is on h8, far from the a8 corner. It can never get there in time. Run, and keep your king beside the pawn.",
          "fen": "7k/8/8/8/8/8/P7/K7 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Walk the pawn up. Your king follows it.",
          "explain": "The black king is seven files away from the a8 corner, so the a-pawn simply runs while your king follows it.",
          "done": "That's it. The king is seven files from a8, so the pawn runs in."
        },
        {
          "type": "play",
          "say": "Win with the h-pawn. Keep the king out of h8.",
          "prompt": "Win with the h-pawn.",
          "text": "The mirror image: the black king is on e8, cut off from the h8 corner.",
          "fen": "4k3/8/6K1/7P/8/8/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "h6, then h7. Your king covers the squares f7 and g7.",
          "explain": "Black's king on e8 is cut off from the h8 corner by your king on g6, which covers f7, g7 and h7. The pawn walks in.",
          "done": "Right. Your king on g6 covers f7, g7 and h7, so the pawn walks in."
        },
        {
          "type": "play",
          "say": "You are Black. Promote the a-pawn.",
          "prompt": "You are Black. Promote the a-pawn.",
          "text": "Black pawn on a4, black king on b3, and the white king is too far to reach the corner a1.",
          "fen": "8/8/8/8/p7/1k6/8/3K4 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Push the pawn. Keep your king next to it.",
          "explain": "The white king on d1 is too far from the a1 corner, so the a-pawn promotes.",
          "done": "Spot on. White's king is too far from the a1 corner, so you queen."
        }
      ]
    }
  ]
};
