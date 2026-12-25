// Chapter 4, section 2: Basic mates and stalemate traps.
export default {
  "id": "c4s2",
  "title": "Basic mates",
  "blurb": "Finish what you start.",
  "lessons": [
    {
      "id": "c4s2l1",
      "title": "King and queen mate",
      "goal": "Checkmate a bare king with a queen",
      "steps": [
        {
          "type": "move",
          "say": "Play Qd4. A knight's jump from the king shrinks its box.",
          "prompt": "Shrink the box: put the queen a knight's move from the king.",
          "text": "The queen takes away squares and builds a smaller and smaller box. Your king walks over to help, and the mate happens on the edge of the board. Start with Qd4.",
          "fen": "8/8/2k5/8/8/8/5Q2/4K3 w - - 0 1",
          "line": [
            "f2d4"
          ],
          "check": "legal",
          "hint": "From c6, a knight's move is d4.",
          "explain": "From d4 the queen cuts off the d-file and the 4th rank, so the black king is stuck in the top left corner. A queen a knight's move away boxes in the king without giving stalemate.",
          "done": "Yes! From d4 the queen cuts off the d-file and the 4th rank, with no stalemate."
        },
        {
          "type": "squares",
          "say": "Black to move. Tap every square the king can go to.",
          "prompt": "Black to move. Tap every square the black king can go to.",
          "text": "The queen on b2 controls a whole diagonal, a file and a rank. Count what is left for the king.",
          "fen": "8/8/8/3k4/8/8/1Q6/4K3 b - - 0 1",
          "targets": [
            "c4",
            "c5",
            "c6",
            "d6",
            "e6",
            "e4"
          ],
          "rule": "moves:d5",
          "explain": "The queen on b2 covers d4 and e5 on her long diagonal, which leaves the king six squares. Every queen move should take some of them away.",
          "done": "Right. The queen covers d4 and e5, leaving six squares. Shrink them each move."
        },
        {
          "type": "play",
          "say": "Checkmate the king. No moves and no check is a draw, so beware.",
          "prompt": "Checkmate with king and queen.",
          "text": "The black king is on the back rank. Use the queen to cut it off, then bring your king. Avoid stalemate!",
          "fen": "4k3/8/8/8/8/8/8/Q3K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "A queen a knight's move away from the king boxes it in without stalemating.",
          "explain": "Keep the queen a knight's move from the black king and walk your king up the board. When the king is on the edge and yours stands two squares away, the queen gives mate.",
          "done": "Beautiful. Keep the queen a knight's move away, walk your king up, mate at the edge."
        },
        {
          "type": "play",
          "say": "You are Black. Checkmate the white king.",
          "prompt": "You are Black. Checkmate the white king.",
          "text": "Same method with the colours swapped. Cut the king off, then walk your king over.",
          "fen": "q3k3/8/8/8/8/8/8/4K3 b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Qa2 cuts the white king off along the second rank.",
          "explain": "Your queen builds the wall on the second rank, your king walks over, and the queen mates beside the king, protected by it.",
          "done": "Spot on. The queen builds the wall, your king walks over, and the queen mates."
        },
        {
          "type": "play",
          "say": "Drive the king to the edge, then give mate.",
          "prompt": "Mate in the middle of the board.",
          "text": "The black king is out in the open. Drive it to an edge with the queen, one box at a time.",
          "fen": "8/8/8/8/4k3/8/8/K5Q1 w - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Qg5 is a quiet move that shrinks the box a lot.",
          "explain": "Each queen move cuts off more of the board and drives the king towards an edge. Your king joins in only for the finish.",
          "done": "Exactly. Each queen move shrinks the box. Your king only joins for the finish."
        },
        {
          "type": "play",
          "say": "Your king is far away. Cut Black off with the queen, then mate.",
          "prompt": "Your king is in the corner. Mate anyway.",
          "text": "Your own king is far from the action. Use the queen to cut off the black king, then bring yours across.",
          "fen": "8/8/8/8/8/2k5/8/K6Q w - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Qd5 cuts the king off from the centre.",
          "explain": "The queen cut the king off first, and only then did your king come across: the mate happens next to the king, never far from it.",
          "done": "That's it. The queen cuts it off first, then your king comes across for the mate."
        }
      ]
    },
    {
      "id": "c4s2l2",
      "title": "King and rook mate",
      "goal": "Checkmate a bare king with a rook",
      "steps": [
        {
          "type": "move",
          "say": "Slide the rook to the 5th rank to cut the king off.",
          "prompt": "Cut the king off with the rook.",
          "text": "A rook cuts the king off along a rank or file. Slide it to the 5th rank, one rank above the king. Then your king takes the opposition, the rook checks, and the black king is pushed back rank by rank.",
          "fen": "8/8/8/8/3k4/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a5"
          ],
          "hint": "Slide the rook up the a-file, one rank above the king.",
          "explain": "Ra5 cuts the black king off: it can never cross the 5th rank. Now your king walks up, takes the opposition, and the rook checks to push the king back.",
          "done": "Yes! Black can never cross the 5th rank now. Your king walks up to help."
        },
        {
          "type": "move",
          "say": "Checkmate in one. Check along the back rank.",
          "prompt": "Checkmate in one.",
          "text": "This is the final blow. Your king takes away the squares, and the rook checks along the back rank.",
          "fen": "4k3/8/4K3/8/8/8/8/R7 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Put the rook on the same rank as the black king.",
          "explain": "Ra8 checks. The white king covers d7, e7 and f7, and the rook covers the rest of the back rank.",
          "done": "Spot on. Ra8 checks, your king covers d7, e7 and f7, and the rook the rest."
        },
        {
          "type": "move",
          "say": "Checkmate in one. The king is cornered.",
          "prompt": "Checkmate in one in the corner.",
          "text": "The black king is cornered. Look for the rook move on the back rank.",
          "fen": "k7/8/1K6/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1h8"
          ],
          "hint": "The rook goes all the way up the h-file.",
          "explain": "Rh8 checks along the eighth rank. The white king takes away a7 and b7, and the rook covers b8.",
          "done": "Right. Rh8 checks along the 8th rank while your king takes a7 and b7."
        },
        {
          "type": "move",
          "say": "Black to move. Checkmate in one.",
          "prompt": "Black to move. Checkmate in one.",
          "text": "You are Black. The white king is trapped on the first rank, and your king covers a2 and b2.",
          "fen": "7r/8/8/8/8/1k6/8/K7 b - - 0 1",
          "orientation": "b",
          "line": [
            "h8h1"
          ],
          "hint": "Put the rook on the first rank.",
          "explain": "Rh1 checks along the first rank. The black king covers a2 and b2 and the rook covers b1.",
          "done": "Nice one. Rh1 checks along the first rank, and your king covers a2 and b2."
        },
        {
          "type": "play",
          "say": "Mate with king and rook. Use the opposition and check.",
          "prompt": "Checkmate with king and rook.",
          "text": "Use the rook to cut the king off, then take the opposition with your king, and check. Repeat until the edge.",
          "fen": "4k3/R7/8/8/4K3/8/8/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Take the opposition with Ke5, then bring the king and rook together.",
          "explain": "The rook on a7 keeps the black king on the back rank. Your king walks up the board to the 6th rank, and then the rook gives mate on the 8th rank.",
          "done": "Exactly. The rook walls the king in, your king climbs, then the rook mates."
        },
        {
          "type": "play",
          "say": "You are Black. Cut the king off and mate with the rook.",
          "prompt": "You are Black. Mate with the rook.",
          "text": "Your rook cuts the white king off from the rest of the board. Bring your king and keep going.",
          "fen": "7K/8/8/8/8/4k3/8/r7 b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 13,
          "hint": "Rg1 cuts the king off from the g-file.",
          "explain": "The rook keeps the white king on the h-file, your king walks up to take the opposition, and then the rook checks along the edge for mate.",
          "done": "Beautiful. The rook cuts it off, your king takes the opposition, the rook checks."
        },
        {
          "type": "play",
          "say": "The rook is far away. Bring your king up, then mate.",
          "prompt": "Mate when the rook is far away.",
          "text": "The rook sits on a7, the king is in the corner. Bring your king up, and keep the rook safe.",
          "fen": "7k/R7/8/8/5K2/8/8/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Bring your king closer: Kf5.",
          "explain": "The rook on a7 keeps the king on the back rank. Your king walks up to g6, and then Ra8 is checkmate.",
          "done": "Right. The rook keeps the king on the back rank until your king arrives."
        }
      ]
    },
    {
      "id": "c4s2l3",
      "title": "Do not stalemate",
      "goal": "Win a won game instead of drawing it",
      "steps": [
        {
          "type": "move",
          "say": "Mate in one. Careful, Qf7 would be stalemate!",
          "prompt": "Mate in one. Careful: Qf7 would be stalemate.",
          "text": "If the player to move has no legal move and is NOT in check, the game is a draw. The better side must leave the king a move, or give mate. Two queen moves look alike here, and only one is mate.",
          "fen": "7k/8/6K1/8/8/8/8/5Q2 w - - 0 1",
          "line": [
            "f1f8"
          ],
          "hint": "Check along the 8th rank.",
          "explain": "Qf8 is checkmate: the queen checks along the back rank, and the king on g6 covers g7 and h7. Qf7 would take every square away without giving check, and that is stalemate.",
          "done": "Yes! Qf8 is mate. Qf7 leaves no move and no check: stalemate, a draw."
        },
        {
          "type": "squares",
          "say": "Tap both queen moves that stalemate: no move, no check.",
          "prompt": "Tap the two queen moves that are stalemate.",
          "text": "Black has a king on h8 and White a king on f7. Which queen moves leave Black with no move and no check?",
          "fen": "7k/5K2/1Q6/8/8/8/8/8 w - - 0 1",
          "targets": [
            "b1",
            "g6"
          ],
          "explain": "Qb1 and Qg6 both cover h7 without giving check. The king on f7 already covers g7 and g8, so Black has no moves: stalemate.",
          "done": "Right. Qb1 and Qg6 cover h7 without check, and the king covers the rest. Draw!"
        },
        {
          "type": "move",
          "say": "Same position. Now find the checkmate.",
          "prompt": "Now find the checkmate.",
          "text": "Same position. Give check on the h-file so the king has nowhere to go.",
          "fen": "7k/5K2/1Q6/8/8/8/8/8 w - - 0 1",
          "line": [
            "b6h6"
          ],
          "hint": "Check along the h-file.",
          "explain": "Qh6 checks. The king on f7 covers g7 and g8, and the queen covers h7. It is mate.",
          "done": "Spot on. Qh6 checks, and the king on f7 covers g7 and g8. Mate."
        },
        {
          "type": "move",
          "say": "Mate in two. Leave the king one move first.",
          "prompt": "Mate in two, without stalemate.",
          "text": "Play a quiet queen move that leaves the king one square, then mate.",
          "fen": "7k/8/5K2/8/8/8/8/1Q6 w - - 0 1",
          "line": [
            "b1b7",
            "h8g8",
            "b7g7"
          ],
          "hint": "Qb7 takes the seventh rank but leaves g8.",
          "explain": "Qb7 leaves the king one move, Kg8, then Qg7 is mate with the queen protected by the king.",
          "done": "Nice one. Qb7 leaves Kg8, then Qg7 is mate, protected by your king."
        },
        {
          "type": "play",
          "say": "The king is cornered. Keep it boxed in, but leave it a move.",
          "prompt": "Careful: the black king is in the corner.",
          "text": "The black king is boxed in on a8. One careless queen move and it is stalemate. Always count the king's squares.",
          "fen": "k7/8/8/8/8/8/1Q6/K7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Do not take the last square. A quiet queen move such as Qb4 keeps the king boxed in.",
          "explain": "The black king has only a8 and a7. A quiet queen move keeps it boxed in while your king walks up, and mate follows. Never take the last square without giving check.",
          "done": "Yes! A quiet queen move keeps the box while your king walks up for mate."
        },
        {
          "type": "play",
          "say": "You are Black. Mate, but do not stalemate White.",
          "prompt": "You are Black. Mate, but avoid stalemate.",
          "text": "The white king is on a1. Be careful with your queen: a wrong move leaves White with no moves.",
          "fen": "k7/8/8/8/8/3q4/8/K7 b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Qb5 cuts off the b-file and leaves the white king only a1 and a2.",
          "explain": "The queen cuts the white king off along the b-file, and your king walks across. Give mate only when the king has no square, and check each queen move for stalemate.",
          "done": "That's it. Cut the king off, walk over, and mate only when it has no square."
        },
        {
          "type": "play",
          "say": "Another corner, another trap. Count the king's squares.",
          "prompt": "Another corner, another trap.",
          "text": "Mate the black king on h8. Look at each queen move and count the squares left for the king.",
          "fen": "7k/8/8/8/8/5K2/8/1Q6 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Qb7 cuts off the 7th rank. Then bring your king closer.",
          "explain": "Qb7 leaves the king only g8 and h8. King first, queen second: once your king arrives, mates are everywhere, so count the king's squares before every quiet move.",
          "done": "Right. King first, queen second. Count its squares before each quiet move."
        }
      ]
    },
    {
      "id": "c4s2l4",
      "title": "Two bishops mate",
      "goal": "Use two bishops to mate in a corner",
      "steps": [
        {
          "type": "move",
          "say": "Play Bc4. It takes e6, f7 and g8 away from the king.",
          "prompt": "Bring the bishops side by side.",
          "text": "Two bishops cover many squares and guard each other's gaps. Put this one on c4: it takes e6, f7 and g8 away from the king, and the pair will build a wall.",
          "fen": "4k3/8/8/8/8/8/8/2B1KB2 w - - 0 1",
          "line": [
            "f1c4"
          ],
          "check": "legal",
          "hint": "The bishop goes from f1 to c4.",
          "explain": "Bc4 controls d5, e6, f7 and g8, so the black king loses squares. Two bishops, with the king's help, push the black king into a corner.",
          "done": "Yes! Two bishops side by side build a wall and push the king to a corner."
        },
        {
          "type": "squares",
          "say": "Tap every square the d4 bishop attacks.",
          "prompt": "Tap every square the white bishop attacks.",
          "text": "Bishops move on diagonals. Tap all the squares the bishop on d4 attacks, including the occupied ones.",
          "fen": "8/8/8/8/3B4/8/6k1/K7 w - - 0 1",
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
          "rule": "attacks:d4",
          "explain": "A bishop on d4 sits on two long diagonals and attacks thirteen squares here.",
          "done": "Exactly. On two long diagonals it hits thirteen squares, even occupied ones."
        },
        {
          "type": "move",
          "say": "Checkmate in one. Check on the long diagonal.",
          "prompt": "Checkmate in one.",
          "text": "One bishop gives check on the long diagonal and the other covers the escape square. Find the checking move.",
          "fen": "7k/5K2/8/8/4B3/8/8/2B5 w - - 0 1",
          "line": [
            "c1b2"
          ],
          "hint": "Bring the second bishop to the long diagonal a1-h8.",
          "explain": "Bb2 checks on the long diagonal. The king on f7 covers g7 and g8, and the bishop on e4 covers h7.",
          "done": "Spot on. Bb2 checks, the king covers g7 and g8, and the other bishop covers h7."
        },
        {
          "type": "play",
          "say": "Mate with the two bishops. Bring your king close.",
          "prompt": "Mate with the two bishops.",
          "text": "The black king is in the corner and your king is close. Use the bishops side by side.",
          "fen": "7k/8/5K2/8/8/8/8/3BB3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Kf7 takes squares away first.",
          "explain": "Your king takes squares like g7 and g8, the bishops come to neighbouring diagonals, and one of them gives the final check in the corner.",
          "done": "Nice one. Your king takes squares, and one bishop gives the final check."
        },
        {
          "type": "play",
          "say": "You are Black. Mate with the two bishops.",
          "prompt": "You are Black. Mate with two bishops.",
          "text": "The mirror image. Your king is on f3, the white king is trapped in the h1 corner.",
          "fen": "3bb3/8/8/8/8/5k2/8/7K b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Kf2 takes away squares first.",
          "explain": "Your king takes squares like g2 and h2 away, the bishops come to neighbouring diagonals, and one of them checks in the corner.",
          "done": "Beautiful. Your king helps, and one bishop checks in the corner."
        },
        {
          "type": "play",
          "say": "The king is in the open. Herd it to the edge with the bishops.",
          "prompt": "A harder one: the king is in the open.",
          "text": "Push the king to the edge with the bishops side by side, then bring your king. It takes patience.",
          "fen": "7k/8/8/5K2/8/8/8/3BB3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Keep the bishops next to each other, and bring the king close.",
          "explain": "The two bishops push the king to the edge one diagonal at a time, and your king comes up to take the last squares. It takes patience.",
          "done": "Right. Bishops side by side push the king back one diagonal at a time."
        }
      ]
    },
    {
      "id": "c4s2l5",
      "title": "Bishop and knight mate",
      "goal": "Meet the hardest basic mate and finish it",
      "steps": [
        {
          "type": "squares",
          "say": "Dark-squared bishop: tap the two corners where you can mate.",
          "prompt": "Tap the two corners where you can mate.",
          "text": "Bishop and knight is the hardest basic mate. You can only mate in a corner of your bishop's colour. Your bishop is on c1, a dark square. Which corners work?",
          "fen": "4k3/8/8/8/8/8/8/2B1K1N1 w - - 0 1",
          "targets": [
            "a1",
            "h8"
          ],
          "explain": "A bishop on dark squares can give check in the dark corners, a1 and h8. In a light corner the king always slips away.",
          "done": "Yes! a1 and h8. In a light corner the king always slips away."
        },
        {
          "type": "move",
          "say": "Checkmate in one. Check on the long diagonal.",
          "prompt": "Checkmate in one.",
          "text": "The bishop and knight work together with the king. Give check on the long diagonal.",
          "fen": "7k/5K2/8/6N1/8/4B3/8/8 w - - 0 1",
          "line": [
            "e3d4"
          ],
          "hint": "Check the king on the long diagonal.",
          "explain": "Bd4 checks. The king on f7 covers g7 and g8, and the knight on g5 covers h7.",
          "done": "Spot on. Bd4 checks, the king covers g7 and g8, and the knight covers h7."
        },
        {
          "type": "play",
          "say": "Mate with bishop and knight. Box the king in first.",
          "prompt": "Mate with bishop and knight.",
          "text": "The black king is in the dark corner already. Find the pattern: king, then bishop, then knight.",
          "fen": "7k/8/5K2/8/6N1/4B3/8/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Bring the king close first: Kf7.",
          "explain": "Kf7 boxes the king in, Bh6 and Bg7+ drive it to h7, and Nf6 is checkmate.",
          "done": "That's it. King, then bishop, then knight. The mate comes in the dark corner."
        },
        {
          "type": "play",
          "say": "Another finish. Same pattern, different squares.",
          "prompt": "Another finish.",
          "text": "Same pattern with the pieces in different places.",
          "fen": "7k/8/6K1/8/8/4B3/5N2/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Bh6 takes g7 away, then bring the knight round.",
          "explain": "Bh6 takes g7 away, the knight comes round to g4, Bg7+ forces the king to g8, and Nh6 is checkmate.",
          "done": "Exactly. The bishop takes g7, the knight comes round, and Nh6 is mate."
        },
        {
          "type": "play",
          "say": "The king is one step from the corner. Keep it boxed in.",
          "prompt": "One step further back.",
          "text": "The black king is on g8, one step from the dark corner. Keep it boxed in and bring the knight into play.",
          "fen": "6k1/8/5K2/8/8/4B3/8/5N2 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "A quiet bishop move such as Bc5 takes e7 and f8 away.",
          "explain": "The bishop and king box the king in, and the knight comes round to finish. The mate always happens in the corner the bishop controls.",
          "done": "Right. Bishop and king box it in, and the knight finishes in the corner."
        },
        {
          "type": "play",
          "say": "Bring your king closer, then mate in the corner.",
          "prompt": "A longer finish.",
          "text": "The king is on h8 but your own king is farther away. Bring it closer, step by step.",
          "fen": "7k/8/8/5K2/8/4B3/5N2/8 w - - 0 1",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Kg6 comes next to the king.",
          "explain": "Kg6 walks the king up first, then Bc5 and Ng4 box the black king in. Nh6+ is the finish.",
          "done": "Nice one. King up first, then bishop and knight box it in for the mate."
        }
      ]
    },
    {
      "id": "c4s2l6",
      "title": "Mating test",
      "goal": "Mate with queen, rook and bishops in mixed spots",
      "themes": [
        "mateIn2"
      ],
      "steps": [
        {
          "type": "play",
          "say": "Mate with queen and king. Do not stalemate!",
          "prompt": "Queen and king: mate.",
          "text": "The black king is in the corner and the queen is on g2. Do not stalemate!",
          "fen": "7k/8/8/8/8/8/6Q1/4K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Keep the king boxed in, and walk your own king up the board.",
          "explain": "The black king is boxed in on the h-file. A quiet queen move keeps it there without stalemate while your king walks up to help.",
          "done": "Yes! A quiet queen move keeps the box while your king walks up."
        },
        {
          "type": "play",
          "say": "Mate with the rook. Take the opposition first.",
          "prompt": "Rook and king: mate.",
          "text": "The black king is out in the open. Cut it off with the rook.",
          "fen": "4k3/8/8/4K3/8/8/8/R7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 10,
          "hint": "Take the opposition: Ke6.",
          "explain": "Ke6 takes the opposition and pushes the king to the back rank. Rg1 is a waiting move, and Rg8 is checkmate.",
          "done": "Right. Ke6 pushes the king to the back rank, then the rook mates."
        },
        {
          "type": "play",
          "say": "You are Black. Cut the king off and mate.",
          "prompt": "Black queen: mate the white king.",
          "text": "You are Black. Cut the king off and avoid stalemate.",
          "fen": "8/8/3k4/8/8/8/7q/4K3 b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 14,
          "hint": "Qg3 cuts off the king.",
          "explain": "Cut the white king off with the queen and walk your own king over. Count the white king's squares before every quiet move.",
          "done": "Spot on. The queen cuts it off and your king walks over. Count its squares first."
        },
        {
          "type": "play",
          "say": "Mate the king on a8 with queen and king.",
          "prompt": "Queen next to the kings.",
          "text": "Mate the black king on a8 with your queen and king.",
          "fen": "k7/8/8/8/8/8/8/KQ6 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Queen and king together drive it to the corner.",
          "explain": "Qh7 and Qd7 drive the king along the edge, and your king comes up for the finish.",
          "done": "Beautiful. The queen drives it along the edge and your king arrives to finish."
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
          "say": "Mate in one. Which check leaves no square?",
          "prompt": "Mate in one.",
          "text": "A last one. Look for the check that leaves no square.",
          "fen": "5k2/5P2/5K2/8/8/8/8/1R6 w - - 0 1",
          "line": [
            "b1b8"
          ],
          "hint": "The rook goes to the back rank.",
          "explain": "Rb8 is checkmate: the king on f6 and the pawn on f7 take away every escape square.",
          "done": "That's it. Rb8 mates: your king and the f7 pawn take every escape square."
        }
      ]
    }
  ]
};
