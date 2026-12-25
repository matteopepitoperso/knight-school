// Chapter 1, section 4: Check, checkmate, stalemate and draws.
export default {
  "id": "c1s4",
  "title": "Check, mate and draws",
  "blurb": "How games are won, and how they end level.",
  "lessons": [
    {
      "id": "c1s4l1",
      "title": "What is check?",
      "goal": "Give check and recognise it",
      "steps": [
        {
          "type": "squares",
          "say": "Black is in check. Tap the piece that gives it.",
          "prompt": "Tap the piece that gives check.",
          "fen": "4k3/8/8/8/8/8/4R3/4K3 b - - 0 1",
          "targets": [
            "e2"
          ],
          "explain": "The rook on e2 attacks the king along the e-file, so the black king is in check.",
          "text": "When a piece attacks the enemy king, that king is in **check**, and its owner must deal with it at once. Black is in check here. Tap the piece that gives it.",
          "marks": {
            "squares": [
              {
                "sq": "e8",
                "color": "red"
              }
            ]
          },
          "done": "Yes! The rook attacks the king along the e-file. That is check."
        },
        {
          "type": "move",
          "say": "Give check with the rook. Land on the 8th rank.",
          "prompt": "Give check with the rook.",
          "fen": "4k3/8/8/8/8/8/R7/4K3 w - - 0 1",
          "line": [
            "a2a8"
          ],
          "hint": "Put the rook on the 8th rank, where the black king stands.",
          "explain": "The rook on a8 attacks the king along the 8th rank. That is check.",
          "text": "Attack the black king to give check. Slide the rook to the 8th rank.",
          "done": "Nice one. From a8 the rook attacks the king along the rank. Check."
        },
        {
          "type": "move",
          "say": "Knights give check too. Jump to attack g8.",
          "prompt": "Give check with the knight.",
          "fen": "6k1/8/8/8/4N3/8/8/K7 w - - 0 1",
          "line": [
            "e4f6"
          ],
          "hint": "Find the L-shaped jump that lands next to the king's corner.",
          "explain": "From f6 the knight attacks g8, so the king is in check. Knights give check with an L-shaped jump.",
          "text": "Knights can give check too. Find the jump that attacks g8.",
          "done": "Spot on. From f6 the knight attacks g8 with its L-shaped jump."
        },
        {
          "type": "move",
          "say": "Give check with the bishop. Use the diagonal to e8.",
          "prompt": "Give check with the bishop.",
          "fen": "4k3/8/8/8/8/8/8/4KB2 w - - 0 1",
          "line": [
            "f1b5"
          ],
          "hint": "Go up and to the left to b5.",
          "explain": "From b5 the bishop looks at e8 along the diagonal b5, c6, d7, e8.",
          "text": "Bishop check: use the diagonal that ends on e8.",
          "done": "That's it. From b5 the bishop sees e8 along the diagonal."
        },
        {
          "type": "move",
          "say": "Pawns check diagonally. Push this one to d7.",
          "prompt": "Give check with the pawn.",
          "fen": "4k3/8/3P4/8/8/8/8/4K3 w - - 0 1",
          "line": [
            "d6d7"
          ],
          "hint": "Push the pawn one square.",
          "explain": "A pawn attacks diagonally. On d7 it attacks c8 and e8, so the king on e8 is in check.",
          "text": "A pawn gives check with its diagonal attack. Push it to d7.",
          "done": "Exactly. On d7 the pawn attacks c8 and e8, so the king is in check."
        },
        {
          "type": "squares",
          "say": "Black's king is in check. Tap the piece that gives it.",
          "prompt": "Tap the piece that gives check.",
          "fen": "4k3/8/8/8/B7/8/8/4K3 b - - 0 1",
          "targets": [
            "a4"
          ],
          "explain": "The bishop on a4 attacks e8 along a4, b5, c6, d7, e8.",
          "text": "It is Black's move and the king is in check. Which piece gives check?",
          "done": "Right. The bishop on a4 attacks e8 along a long diagonal."
        },
        {
          "type": "squares",
          "say": "White to play. Tap the squares the pawn attacks.",
          "prompt": "Tap the squares the white pawn attacks.",
          "fen": "4k3/4P3/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d8",
            "f8"
          ],
          "rule": "attacks:e7",
          "explain": "A pawn attacks diagonally, so the pawn on e7 attacks d8 and f8. The king on e8 is not in check.",
          "done": "Yes! The pawn hits d8 and f8, not the square ahead. The king on e8 is not in check."
        }
      ]
    },
    {
      "id": "c1s4l2",
      "title": "Three ways out of check",
      "goal": "Escape check by moving, blocking or capturing",
      "steps": [
        {
          "type": "move",
          "say": "Your king is in check. Get out any way you can.",
          "prompt": "Escape the check any way you can.",
          "fen": "4r1k1/8/8/8/8/2B5/8/4K3 w - - 0 1",
          "line": [
            "e1d1"
          ],
          "alt": [
            "e1f1",
            "e1d2",
            "e1f2",
            "c3e5"
          ],
          "hint": "Step off the e-file, or block with the bishop.",
          "explain": "You can move the king, block with the bishop on e5, or capture the attacker. If none works, it is checkmate.",
          "done": "Yes! Three ways out: move the king, block the line, or capture the attacker."
        },
        {
          "type": "move",
          "say": "Way one: move the king. Step to d1.",
          "prompt": "Escape check by moving the king to d1.",
          "fen": "4r1k1/8/8/8/8/8/8/4K3 w - - 0 1",
          "line": [
            "e1d1"
          ],
          "hint": "Step sideways, off the e-file.",
          "explain": "The rook attacks along the e-file. On d1 the king is off that line and safe.",
          "text": "Way 1: move the king. Step to d1, off the rook's file.",
          "done": "Right. On d1 the king is off the rook's file, so the check is gone."
        },
        {
          "type": "move",
          "say": "Way two: block. Put the bishop between rook and king.",
          "prompt": "Block the check with the bishop.",
          "fen": "4r1k1/8/8/8/8/2B5/8/4K3 w - - 0 1",
          "line": [
            "c3e5"
          ],
          "hint": "Put the bishop on the e-file, between the rook and the king.",
          "explain": "Way 2: block. The bishop on e5 stands between the rook and the king, so the check is stopped.",
          "text": "Way 2: block. Put the bishop on the line between the rook and your king.",
          "done": "Nice one. The bishop on e5 stands in the rook's way, so the check is stopped."
        },
        {
          "type": "move",
          "say": "Way three: capture. Take the checking bishop.",
          "prompt": "Capture the checking bishop with the knight.",
          "fen": "6k1/8/8/8/7b/8/6N1/4K3 w - - 0 1",
          "line": [
            "g2h4"
          ],
          "hint": "The knight can jump to the square where the bishop stands.",
          "explain": "Way 3: capture the attacker. The knight takes the bishop on h4 and the check disappears.",
          "text": "Way 3: capture the piece that gives check. Can your knight reach it?",
          "done": "Spot on. The knight takes on h4 and the attacker is gone."
        },
        {
          "type": "squares",
          "say": "The rook checks you. Tap every safe square for the king.",
          "prompt": "Tap every square the white king can go to.",
          "fen": "k2r4/8/8/8/8/8/8/3K4 w - - 0 1",
          "targets": [
            "c1",
            "c2",
            "e1",
            "e2"
          ],
          "explain": "d2 is still on the d-file, attacked by the rook. The four squares beside the file are safe.",
          "rule": "moves:d1",
          "text": "The king is in check from the rook. Which squares are safe?",
          "done": "Exactly. d2 stays on the rook's file, so only the four squares beside it are safe."
        },
        {
          "type": "move",
          "say": "You are Black. Block the rook's check with the knight.",
          "prompt": "Block the check with the knight.",
          "fen": "6k1/8/4n3/8/8/8/8/K5R1 b - - 0 1",
          "line": [
            "e6g7"
          ],
          "hint": "Land on the g-file, between the rook and your king.",
          "explain": "The knight jumps to g7, in front of the king, and blocks the rook's line. Black escapes check.",
          "text": "You play Black. The rook on g1 checks your king: block with the knight.",
          "done": "That's it. The knight on g7 sits between the rook and your king."
        },
        {
          "type": "move",
          "say": "Double check! Two pieces attack. Only the king can move.",
          "prompt": "Double check: escape with the king.",
          "fen": "4r1k1/8/8/8/Rb6/8/8/4K3 w - - 0 1",
          "line": [
            "e1f2"
          ],
          "alt": [
            "e1d1",
            "e1f1"
          ],
          "hint": "Two pieces check you. Move the king.",
          "explain": "The rook and the bishop both give check. You cannot block or capture both, so the king must move.",
          "done": "Yes! One move cannot block or capture two attackers. Only the king can move."
        }
      ]
    },
    {
      "id": "c1s4l3",
      "title": "Checkmate",
      "goal": "Deliver checkmate and end the game",
      "steps": [
        {
          "type": "move",
          "say": "Deliver checkmate. The king has nowhere to run.",
          "prompt": "Give checkmate with the rook.",
          "fen": "7k/6pp/8/8/8/8/8/3RK3 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Slide the rook to the back rank.",
          "explain": "Rd8 checks the king and its own pawns block the escape. Check that cannot be escaped is checkmate.",
          "done": "Yes! Checkmate: no escape, no block, no capture. The game ends and you win."
        },
        {
          "type": "move",
          "say": "Mate with the queen. Land where your king protects her.",
          "prompt": "Checkmate with the queen.",
          "fen": "7k/8/5K2/8/8/8/6Q1/8 w - - 0 1",
          "line": [
            "g2g7"
          ],
          "hint": "Put the queen next to the king, protected by your king.",
          "explain": "The queen on g7 is protected by the king on f6, so the black king cannot capture her and every escape square is covered.",
          "done": "Spot on. The king guards the queen, so the black king cannot take her. Mate."
        },
        {
          "type": "squares",
          "say": "Black's king looks stuck. Tap its only escape square.",
          "prompt": "Tap the king's only escape square.",
          "fen": "R5k1/5pp1/8/8/8/8/8/4K3 b - - 0 1",
          "targets": [
            "h7"
          ],
          "explain": "The h7 square is free, so this is only check, not mate. Compare with the first position.",
          "rule": "moves:g8",
          "text": "Is this checkmate? Find the square where the king can run.",
          "done": "Right. h7 is free, so this is only check, not mate."
        },
        {
          "type": "move",
          "say": "Slide the rook up for checkmate.",
          "prompt": "Checkmate with the rook.",
          "fen": "6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Slide the rook to the back rank.",
          "explain": "The rook on a8 checks the king, and his own pawns block his escape squares. Checkmate.",
          "text": "The black king is boxed in by his own pawns. Slide the rook up for checkmate.",
          "done": "Beautiful. The king's own pawns block his escape squares. That is mate."
        },
        {
          "type": "move",
          "say": "Your king covers two squares. Find the queen mate.",
          "prompt": "Checkmate with the queen.",
          "fen": "7k/8/6K1/8/8/8/8/1Q6 w - - 0 1",
          "line": [
            "b1b8"
          ],
          "hint": "Check along the 8th rank. Your king covers the other squares.",
          "explain": "The queen checks along the 8th rank while the white king covers g7 and h7. No escape.",
          "text": "The king helps: it covers two squares. Now find the queen move that mates.",
          "done": "Yes! The queen checks along the 8th rank and your king covers g7 and h7."
        },
        {
          "type": "move",
          "say": "You are Black. Mate the boxed-in white king.",
          "prompt": "Checkmate with the black rook.",
          "fen": "r5k1/8/8/8/8/8/5PPP/6K1 b - - 0 1",
          "line": [
            "a8a1"
          ],
          "hint": "Go down the a-file to the 1st rank.",
          "explain": "The rook on a1 checks along the 1st rank. White's own pawns block the king, so it is checkmate.",
          "text": "You play Black. The white king is hemmed in by his own pawns. Mate!",
          "done": "That's it. White's own pawns block the king, so Ra1 is checkmate."
        }
      ]
    },
    {
      "id": "c1s4l4",
      "title": "Mate in one",
      "goal": "Find the checkmate in a single move",
      "themes": [
        "backRankMate"
      ],
      "steps": [
        {
          "type": "move",
          "say": "Find the checkmate in one.",
          "prompt": "Checkmate in one.",
          "fen": "6k1/5ppp/8/8/8/8/8/3RK3 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "The king is trapped behind his own pawns.",
          "explain": "Rd8 is check along the 8th rank and the black pawns block the escape: a back-rank mate.",
          "text": "Find the checkmate in one move.",
          "done": "Yes! Rd8 is check and the black pawns block the escape. A back-rank mate."
        },
        {
          "type": "move",
          "say": "A rook and king can mate too. Find it.",
          "prompt": "Checkmate in one.",
          "fen": "k7/8/1K6/8/8/8/8/7R w - - 0 1",
          "line": [
            "h1h8"
          ],
          "hint": "Check the king on the 8th rank. Your king covers a7 and b7.",
          "explain": "Rh8 checks along the rank, and the white king on b6 covers a7 and b7. Mate.",
          "text": "A king and a rook can mate too. Find it.",
          "done": "Nice one. Rh8 checks, and your king on b6 covers a7 and b7."
        },
        {
          "type": "move",
          "say": "Not every queen check is mate. Find the one that is.",
          "prompt": "Checkmate in one.",
          "fen": "k7/2K5/8/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1a1"
          ],
          "hint": "Use the open file. Your king covers b7 and b8.",
          "explain": "Qa1 checks along the a-file. The white king covers b7 and b8, and a7 is attacked by the queen: no escape.",
          "text": "Careful: not every queen check is mate. Find the one that is.",
          "done": "Spot on. Qa1 checks on the file and your king covers b7 and b8."
        },
        {
          "type": "move",
          "say": "Black to play. Your king helps. Find the mate.",
          "prompt": "Checkmate in one.",
          "fen": "7K/8/6k1/8/8/8/8/r7 b - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check the king along the 8th rank.",
          "explain": "Ra8 attacks along the rank. The black king on g6 covers g7 and h7, and g8 is attacked by the rook.",
          "text": "You play Black. Your king is a big help here.",
          "done": "Exactly. Your king covers g7 and h7, and the rook covers g8."
        },
        {
          "type": "move",
          "say": "A knight mate! The king is smothered by his own pieces.",
          "prompt": "Checkmate in one.",
          "fen": "6rk/6pp/8/6N1/8/8/8/K7 w - - 0 1",
          "line": [
            "g5f7"
          ],
          "hint": "A knight jump that attacks h8.",
          "explain": "Nf7 attacks the king on h8, and the king is boxed in by his own rook and pawns. This is a 'smothered mate'.",
          "text": "A knight mate! The king is smothered by his own pieces.",
          "done": "Beautiful. Nf7 is a smothered mate: the king is boxed in by his own rook and pawns."
        },
        {
          "type": "move",
          "say": "A capture can be mate. Take on h7.",
          "prompt": "Checkmate in one.",
          "fen": "5rk1/5ppp/8/7Q/8/3B4/8/4K3 w - - 0 1",
          "line": [
            "h5h7"
          ],
          "hint": "Capture on h7. The bishop protects that square.",
          "explain": "Qxh7 is mate: the bishop on d3 protects the queen, so the king cannot take her, and he has no flight squares.",
          "text": "A capture can be checkmate. The bishop on d3 helps.",
          "done": "That's it. The bishop protects the queen, so the king cannot take her."
        }
      ]
    },
    {
      "id": "c1s4l5",
      "title": "Stalemate and draws",
      "goal": "Avoid stalemate and know how games end level",
      "steps": [
        {
          "type": "squares",
          "say": "Black has no legal move but is not in check. Tap the king.",
          "prompt": "Black cannot move and is not in check. Tap the king.",
          "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
          "targets": [
            "h8"
          ],
          "explain": "No check and no legal move is stalemate: the game is a draw, not a win.",
          "done": "Yes! No check and no legal move is stalemate, a draw. Agreement and repetition draw too."
        },
        {
          "type": "squares",
          "say": "Black is not in check. Tap the king's only legal square.",
          "prompt": "Tap the black king's only legal square.",
          "fen": "7k/8/5K2/5Q2/8/8/8/8 b - - 0 1",
          "targets": [
            "g8"
          ],
          "explain": "Black can still move: g8 is free. If it were covered too, this would be stalemate.",
          "rule": "moves:h8",
          "text": "Black is not in check, and has exactly one move. Which square?",
          "done": "Right. g8 is still free. If it were covered too, it would be stalemate."
        },
        {
          "type": "squares",
          "say": "The king is stuck. Tap the square the pawn can go to.",
          "prompt": "Tap the square the black pawn can move to.",
          "fen": "7k/5Q2/6K1/8/8/8/p7/8 b - - 0 1",
          "targets": [
            "a1"
          ],
          "explain": "The king has no moves, but the pawn can move to a1. With a legal move available, it is not stalemate.",
          "rule": "moves:a2",
          "text": "The king is stuck, but Black has another piece. Is there a legal move?",
          "done": "Spot on. The pawn can still move to a1, so it is not stalemate."
        },
        {
          "type": "move",
          "say": "Checkmate, not stalemate. Give check!",
          "prompt": "Checkmate, not stalemate.",
          "fen": "k7/8/1K6/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g8"
          ],
          "hint": "Give check along the 8th rank.",
          "explain": "Qg8 is check, and the king has no escape: checkmate. A quiet move could have been stalemate.",
          "text": "The black king has no moves. You must give check, or it is a draw!",
          "done": "Yes! Qg8 is check with no escape. A quiet move could have been stalemate."
        },
        {
          "type": "move",
          "say": "One queen move mates, another is stalemate. Mate!",
          "prompt": "Checkmate, not stalemate.",
          "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g7"
          ],
          "hint": "Put the queen next to the king, protected by your king.",
          "explain": "Qg7 is checkmate. Qg6 would be stalemate: the black king would have no moves but not be in check.",
          "text": "Beware: one queen move here is mate, another is stalemate. Choose the mate.",
          "done": "That's it. Qg7 is mate. Qg6 would be stalemate and throw the win away."
        },
        {
          "type": "move",
          "say": "Now the other way: play the stalemate and draw.",
          "prompt": "Stalemate on purpose: draw the game.",
          "fen": "7k/8/5K2/8/8/8/8/6Q1 w - - 0 1",
          "line": [
            "g1g6"
          ],
          "hint": "Take away every square of the king without giving check.",
          "explain": "Qg6 leaves the black king with no legal move and no check: stalemate, a draw. The one move that throws away the win.",
          "text": "Now see the trap from the inside. Find the queen move that is stalemate.",
          "done": "Exactly. Qg6 leaves no legal move and no check. It is a draw."
        },
        {
          "type": "move",
          "say": "Do not draw! Find the queen move that is checkmate.",
          "prompt": "Win the game: find the queen mate.",
          "fen": "7k/5K2/8/8/Q7/8/8/8 w - - 0 1",
          "line": [
            "a4h4"
          ],
          "hint": "Use the h-file. Your king guards g7 and g8.",
          "explain": "Qh4 is checkmate: the h-file is covered and your king guards g7 and g8. Checkmate wins; stalemate would only draw.",
          "done": "Yes! Mate wins. Stalemate, agreement, repetition, 50 moves or too few pieces are draws."
        }
      ]
    }
  ]
};
