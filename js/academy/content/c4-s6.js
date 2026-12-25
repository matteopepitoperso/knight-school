// Chapter 4, section 6: Practical endgame skills.
export default {
  "id": "c4s6",
  "title": "Endgame technique",
  "blurb": "Habits that win and save games.",
  "lessons": [
    {
      "id": "c4s6l1",
      "title": "King first",
      "goal": "Bring the king to the centre before anything else",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the four central squares.",
          "prompt": "Tap the four central squares.",
          "text": "When the queens are off, your king stops hiding and starts working. Before you push pawns or look for plans, ask: where should my king go? Usually the answer is: the centre.",
          "fen": "8/8/8/8/8/8/8/K6k w - - 0 1",
          "targets": [
            "d4",
            "d5",
            "e4",
            "e5"
          ],
          "explain": "d4, d5, e4 and e5 are the centre. A king there controls the most squares and reaches both wings fastest.",
          "done": "Yes! d4, d5, e4 and e5. A king there controls the most squares."
        },
        {
          "type": "move",
          "say": "Equal pawns. March your king towards the centre.",
          "prompt": "Equal pawns. Where does the king go?",
          "text": "No pawn move matters yet. March the king towards the centre.",
          "fen": "8/pp3k2/8/8/8/8/PP3K2/8 w - - 0 1",
          "line": [
            "f2f3"
          ],
          "hint": "Go one step towards the centre.",
          "explain": "Kf3 and then Ke4: the king goes where it controls the most squares.",
          "done": "Right. Kf3 then Ke4: the king goes where it controls the most squares."
        },
        {
          "type": "move",
          "say": "You are Black. Head for the centre.",
          "prompt": "You are Black. Head for the centre.",
          "text": "The same position, but now Black is to move. The same rule applies.",
          "fen": "8/pp3k2/8/8/8/8/PP3K2/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "f7f6"
          ],
          "hint": "One step towards the middle of the board.",
          "explain": "Kf6 and then Ke5. The side whose king reaches the centre first usually has the edge.",
          "done": "Exactly. Kf6 then Ke5. The king that reaches the centre first has the edge."
        },
        {
          "type": "move",
          "say": "Walk the king, not the pawns.",
          "prompt": "Walk the king, not the pawns.",
          "text": "The kings are on the edge of the board. Head for the middle.",
          "fen": "8/pp3k2/8/8/8/8/PP4K1/8 w - - 0 1",
          "line": [
            "g2f3"
          ],
          "hint": "Go up and to the left.",
          "explain": "Kf3 is the first step. Any pawn move now would let Black's king arrive first.",
          "done": "Spot on. Kf3 is the first step. A pawn move would let Black's king arrive first."
        },
        {
          "type": "move",
          "say": "The king still goes first. Walk it towards the centre.",
          "prompt": "Pawns on the king side: the king still goes first.",
          "text": "A locked-looking pawn structure. The side with the more active king will win the endgame.",
          "fen": "8/5pk1/6p1/7p/7P/6P1/5PK1/8 w - - 0 1",
          "line": [
            "g2f3"
          ],
          "hint": "Walk the king towards the centre.",
          "explain": "Kf3, then Ke4 and Kd5 or Kf5. An active king wins pawns and creates a passed pawn.",
          "done": "Nice one. Kf3, then Ke4. An active king wins pawns and makes a passed pawn."
        },
        {
          "type": "play",
          "say": "Step your king out so the pawns can advance.",
          "prompt": "Use your king to win.",
          "text": "The black king stands in the centre, so be patient. Two pawns against none: a passed pawn will come.",
          "fen": "8/8/8/3k4/8/8/P1P5/K7 w - - 0 1",
          "goal": "promote",
          "maxMoves": 24,
          "hint": "Step the king out to b2 so the pawns can advance.",
          "explain": "Your king steps out first so the pawns are never left alone, and then the pawns advance with the king beside them. Two extra pawns win in the end.",
          "done": "That's it. Your king leads, the pawns follow beside it, and two extra pawns win."
        }
      ]
    },
    {
      "id": "c4s6l2",
      "title": "Convert an extra pawn",
      "goal": "Turn a one-pawn lead into a win",
      "steps": [
        {
          "type": "squares",
          "say": "A passed pawn has no enemy pawn ahead or beside. Tap White's.",
          "prompt": "Tap the white passed pawn.",
          "text": "An extra pawn wins only if you play it right. Trade pieces, not pawns. Bring the king to the centre. Make a passed pawn far from the enemy king, and run. Which white pawn is passed?",
          "fen": "8/p7/4k3/8/8/4K3/P4P2/8 w - - 0 1",
          "targets": [
            "f2"
          ],
          "explain": "The f-pawn has no black pawn ahead of it or beside it, so it is passed. The a-pawn is blocked by the black pawn on a7.",
          "done": "Yes! The f-pawn is free to run. The a-pawn is blocked by the pawn on a7."
        },
        {
          "type": "play",
          "say": "Two pawns against one. King to the centre, then run a pawn.",
          "prompt": "Make the extra pawn count.",
          "text": "White has two pawns against one. Centralize your king, then create a passed pawn.",
          "fen": "8/8/p3k3/8/8/4K3/P4P2/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "King to d4, then the pawns follow.",
          "explain": "The king goes to the centre (Ke4, then Kd4), and the f-pawn, which has no black pawn in its way, becomes the passed pawn that decides the game.",
          "done": "Right. Ke4 then Kd4, and the f-pawn becomes the passed pawn that wins."
        },
        {
          "type": "play",
          "say": "Two passed pawns far apart. Push the g-pawn with your king.",
          "prompt": "Convert with a distant passed pawn.",
          "text": "The g-pawn and the a-pawn are both passed. Use one to drag the black king away.",
          "fen": "8/5k2/8/8/8/5K2/P5P1/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Push the g-pawn first with your king beside it.",
          "explain": "The two passed pawns are far apart, so the black king cannot stop both. Bring your king beside the g-pawn and run.",
          "done": "Exactly. The black king cannot stop both, so one of them gets through."
        },
        {
          "type": "play",
          "say": "You are Black. Use your far-away passed pawn.",
          "prompt": "You are Black. Convert your extra pawn.",
          "text": "Black has an extra pawn and a distant passed pawn. Bring the king, then push.",
          "fen": "5k2/p4p2/8/8/8/8/5PK1/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 12,
          "hint": "Push the a-pawn.",
          "explain": "Black's a-pawn is passed and far from the white king on g2, so it drags the white king away and promotes.",
          "done": "Spot on. The a-pawn drags White's king away, and then it promotes."
        },
        {
          "type": "play",
          "say": "Centralize your king and make the f-pawn the passed pawn.",
          "prompt": "A passed pawn and a rook behind it.",
          "text": "Your f-pawn is the extra pawn, and the a-pawns block each other. Centralise your king and let the f-pawn become the passed pawn.",
          "fen": "8/5k2/p7/8/8/5K2/P4P2/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Centralise the king first: Ke3.",
          "explain": "The a-pawns block each other, so the extra f-pawn is the one that counts. The king goes to the centre and escorts it.",
          "done": "Nice one. The a-pawns block each other, so your extra f-pawn decides."
        },
        {
          "type": "play",
          "say": "Two far-apart passed pawns. Push the g-pawn with your king.",
          "prompt": "King and two pawns: promote.",
          "text": "Two passed pawns, a-pawn and g-pawn, far apart. The black king can only stop one of them. Push the g-pawn with your king beside it.",
          "fen": "8/5k2/8/8/8/8/P5PK/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Push the g-pawn, g4, with your king beside it.",
          "explain": "The black king can only be near one pawn at a time, so one of the two passed pawns gets through.",
          "done": "Right. The black king can only be near one pawn, so one of them promotes."
        }
      ]
    },
    {
      "id": "c4s6l3",
      "title": "Queen against a pawn",
      "goal": "Stop a far-advanced pawn and mate",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the two squares the black pawn attacks.",
          "prompt": "Tap the two squares the black pawn attacks.",
          "text": "A queen usually beats a pawn, even one step from promoting. Here the pawn on e2 is blocked by your king, but it attacks your queen. Which squares does it attack?",
          "fen": "8/8/8/8/8/6k1/4p3/4KQ2 w - - 0 1",
          "targets": [
            "d1",
            "f1"
          ],
          "rule": "attacks:e2",
          "explain": "A black pawn attacks diagonally downward, so the pawn on e2 attacks d1 and f1. Your queen on f1 has to move.",
          "done": "Yes! A black pawn captures diagonally down, so e2 hits d1 and f1."
        },
        {
          "type": "play",
          "say": "Save your queen, win the pawn, then mate.",
          "prompt": "Stop the pawn and mate.",
          "text": "The pawn on e2 is stuck behind your king, but it attacks your queen. Move her with purpose, win the pawn, then mate. Avoid stalemate!",
          "fen": "8/8/8/8/8/6k1/4p3/4KQ2 w - - 0 1",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Move the queen away from the pawn, then take the pawn.",
          "explain": "The pawn is blocked by your king and cannot be defended, so you win it. Then queen and king mate in the usual way.",
          "done": "Exactly. The pawn is blocked and cannot be saved. Then queen and king mate."
        },
        {
          "type": "play",
          "say": "Drag the king away with the queen, then take the pawn.",
          "prompt": "Another pawn, another queen.",
          "text": "The pawn on b2 is protected by its king and blocked by yours. Use the queen to drag the black king away, then win the pawn.",
          "fen": "8/8/8/8/8/2k5/1p6/1K1Q4 w - - 0 1",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Cut the king off with the queen, for example Qd5.",
          "explain": "Qd5 drives the black king away from the pawn. Your king then takes the pawn on b2, and queen and king finish the job.",
          "done": "That's it. Qd5 drives the king off, your king takes the pawn, then you mate."
        },
        {
          "type": "play",
          "say": "You are Black. Move your queen, win the pawn, then mate.",
          "prompt": "You are Black. Queen against a pawn.",
          "text": "White's pawn on e7 attacks your queen. Move her to a useful square, win the pawn with your king, then mate.",
          "fen": "4kq2/4P3/6K1/8/8/8/8/8 b - - 0 1",
          "orientation": "b",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Move the queen away with a purpose, then take the pawn.",
          "explain": "The pawn cannot be defended for long, so you win it, and then queen and king mate in the usual way.",
          "done": "Right. The pawn cannot be defended for long, so you win it and mate."
        },
        {
          "type": "play",
          "say": "Mate the king in the corner. Careful: no stalemate!",
          "prompt": "Queen and king: avoid stalemate.",
          "text": "The black king is in the corner. Be careful: one wrong queen move and it is a draw.",
          "fen": "7k/8/8/8/8/5K2/8/1Q6 w - - 0 1",
          "goal": "mate",
          "maxMoves": 9,
          "hint": "Qb7 cuts off the 7th rank. Then bring your king closer.",
          "explain": "Qb7 leaves the king only g8 and h8. Count the king's squares before every queen move so that you never stalemate.",
          "done": "Spot on. Count the king's squares before every queen move."
        },
        {
          "type": "play",
          "say": "Take the pawn with check, then mate without stalemate.",
          "prompt": "A queen and a king against a rook pawn.",
          "text": "Your queen on c1 blocks the pawn on c2, and the pawn has no protection. Take it with check, then mate. Avoid stalemate!",
          "fen": "8/8/8/8/k7/8/2p5/2Q1K3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 12,
          "hint": "Qxc2+ wins the pawn with check.",
          "explain": "Qxc2+ takes the pawn with check. Then queen and king hunt the black king: count its squares before each quiet move so you never stalemate it.",
          "done": "Beautiful. Qxc2+ wins it with check, then you hunt the king down."
        }
      ]
    },
    {
      "id": "c4s6l4",
      "title": "Chapter 4 test",
      "goal": "Show what you can do in the endgame",
      "themes": [
        "mateIn2",
        "backRankMate",
        "fork"
      ],
      "steps": [
        {
          "type": "play",
          "say": "Mate with king and rook. Take the opposition first.",
          "prompt": "Mate with the rook.",
          "text": "King and rook against king. Take the opposition and give the final check.",
          "fen": "3k4/8/8/3K4/8/8/8/R7 w - - 0 1",
          "goal": "mate",
          "maxMoves": 8,
          "hint": "Take the opposition with Kd6.",
          "explain": "Kd6 takes the opposition. The black king steps aside, Rb1 is a waiting move, and Rb8 is checkmate.",
          "done": "Yes! The opposition pushes the black king back, and then the rook gives mate."
        },
        {
          "type": "play",
          "say": "Mate with the queen. Box the king in first.",
          "prompt": "Mate with the queen.",
          "text": "The black king is trapped near the edge. Use the queen and your king.",
          "fen": "8/8/8/8/6k1/8/8/K3Q3 w - - 0 1",
          "goal": "mate",
          "maxMoves": 13,
          "hint": "A queen a knight's move away from the king takes squares without stalemate.",
          "explain": "The queen keeps the black king boxed in a knight's move away, your king walks over, and the queen gives mate beside it.",
          "done": "Beautiful. The queen boxes it in, your king walks over, and the queen mates."
        },
        {
          "type": "play",
          "say": "Find the key square and promote the pawn.",
          "prompt": "Promote the pawn: use the key squares.",
          "text": "King and pawn against king. Reach the key square in front of the pawn and push.",
          "fen": "6k1/8/8/5PK1/8/8/8/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Kf6 or Kg6 reaches a key square.",
          "explain": "From a key square in front of the pawn, your king pushes the black king back and the pawn walks to the end.",
          "done": "Right. From a key square your king pushes Black back and the pawn walks in."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "backRankMate",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 1000,
          "maxRating": 1400
        }
      ]
    }
  ]
};
