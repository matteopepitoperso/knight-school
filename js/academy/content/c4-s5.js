// Chapter 4, section 5: Pawn endings.
export default {
  "id": "c4s5",
  "title": "Pawn endings",
  "blurb": "Pawns decide, kings assist.",
  "lessons": [
    {
      "id": "c4s5l1",
      "title": "The outside passed pawn",
      "goal": "Use a far-away passed pawn to deflect the king",
      "steps": [
        {
          "type": "squares",
          "say": "Tap White's passed pawn, the one far from the others.",
          "prompt": "Tap the outside passed pawn.",
          "text": "An outside passed pawn is a passed pawn far from the other pawns. The enemy king has to run after it, and then your king eats the pawns on the other wing. Which white pawn is passed?",
          "fen": "8/6k1/8/5p2/8/8/P4P2/6K1 w - - 0 1",
          "targets": [
            "a2"
          ],
          "explain": "The a-pawn has no black pawn in front of it or beside it, so it is passed, and it stands far from the other pawns. The f2 pawn is blocked by the pawn on f5.",
          "done": "Yes! The a-pawn is passed and far away, so it drags the black king off."
        },
        {
          "type": "move",
          "say": "Run the outside pawn. Make the black king chase it.",
          "prompt": "Create the threat: run the outside pawn.",
          "text": "White's a-pawn is passed and far from the black king. Push it two squares and force the black king to leave its pawn.",
          "fen": "8/5pk1/8/8/8/8/P4P2/5K2 w - - 0 1",
          "line": [
            "a2a4"
          ],
          "hint": "Push the a-pawn two squares.",
          "explain": "The black king has to leave the kingside to chase the pawn, and then White's king walks in and wins the f7 pawn.",
          "done": "Right. The king chases the pawn, and your king walks in to win the f7 pawn."
        },
        {
          "type": "move",
          "say": "You are Black. Run your outside pawn.",
          "prompt": "You are Black. Use your outside pawn.",
          "text": "Your a-pawn is far from White's king. Push it, and the white king has to leave the kingside.",
          "fen": "8/p4pk1/8/8/8/8/5PK1/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "a7a5"
          ],
          "hint": "Advance the a-pawn.",
          "explain": "a5 starts the race. The white king has to chase the pawn, and your king takes the f2 pawn.",
          "done": "Exactly. White's king must chase it, and yours takes the f2 pawn."
        },
        {
          "type": "play",
          "say": "Promote the outside pawn.",
          "prompt": "Promote the outside pawn.",
          "text": "The black king has no way to stop the a-pawn. Run it, and take care with your king.",
          "fen": "8/5pk1/8/8/8/8/P4PK1/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 12,
          "hint": "a4, a5, a6, a7, a8.",
          "explain": "The black king is too far from the a-pawn, and the black f-pawn is no distraction. The outside pawn wins.",
          "done": "Spot on. The black king is too far away, and the f-pawn is no help."
        },
        {
          "type": "play",
          "say": "You are Black. Run the a-pawn down and promote.",
          "prompt": "You are Black. Promote the a-pawn.",
          "text": "The white king is on g2, far from your a-pawn. Push it down the board.",
          "fen": "5k2/p4p2/8/8/8/8/5PK1/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 12,
          "hint": "a5, a4, a3, a2, a1.",
          "explain": "The white king on g2 is far from the a-pawn, so the outside pawn is faster than the white king.",
          "done": "Nice one. White's king is too far away, so the outside pawn wins."
        },
        {
          "type": "play",
          "say": "Centralize your king first, then use the a-pawn as a threat.",
          "prompt": "A longer plan: win using both ideas.",
          "text": "The a-pawn is passed but the black king is close. Bring your king to the centre first, and use the pawn as a threat.",
          "fen": "8/4pk2/8/8/8/8/P3KP2/8 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "King to the centre, then push the a-pawn.",
          "explain": "Your king goes to the centre first, because the black king is close. The a-pawn then drags it away from the kingside.",
          "done": "Beautiful. The king goes to the centre, and the a-pawn drags Black's king away."
        }
      ]
    },
    {
      "id": "c4s5l2",
      "title": "The breakthrough",
      "goal": "Sacrifice pawns to create a passed pawn",
      "themes": [
        "sacrifice"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Tap the pawn that starts the breakthrough: the middle one.",
          "prompt": "Tap the pawn that must start the breakthrough.",
          "text": "When pawns face each other on neighbouring files, you can sacrifice one or two to force a passed pawn through. With three against three, the middle pawn goes first.",
          "fen": "8/2ppp3/8/2PPP3/8/7K/8/k7 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "The middle pawn (d5) goes first. Its sacrifice drags a black pawn aside, and the outer pawns break through.",
          "done": "Yes! The middle pawn goes first. Its sacrifice drags a black pawn aside."
        },
        {
          "type": "move",
          "say": "Sacrifice to break through. Push the middle pawn first.",
          "prompt": "Break through with the middle pawn.",
          "text": "Three pawns against three. Push the middle pawn, then follow up with the rest. Black can capture either way.",
          "fen": "8/3ppp2/8/3PPP2/8/7K/8/k7 w - - 0 1",
          "line": [
            "e5e6",
            "d7e6",
            "f5f6",
            "e7f6",
            "d5d6"
          ],
          "hint": "The middle pawn goes forward first.",
          "explain": "e6 offers a pawn. After dxe6 f6 exf6 d6, the d-pawn is passed and runs to d8. Black cannot stop it.",
          "done": "Right. After the swaps the d-pawn is passed, and nothing can stop it."
        },
        {
          "type": "move",
          "say": "You are Black. Break through with the middle pawn.",
          "prompt": "You are Black. Break through.",
          "text": "The same pattern with the colours reversed. Push the middle pawn.",
          "fen": "K7/8/7k/8/3ppp2/8/3PPP2/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "e4e3",
            "f2e3",
            "d4d3",
            "e2d3",
            "f4f3"
          ],
          "hint": "The middle pawn goes forward first.",
          "explain": "...e3 starts it. After fxe3 d3 exd3 f3, the f-pawn is passed and cannot be stopped.",
          "done": "Exactly. After the swaps the f-pawn is passed and cannot be stopped."
        },
        {
          "type": "move",
          "say": "Pawns on a, b and c. Push the middle one first.",
          "prompt": "The breakthrough on the queenside.",
          "text": "Pawns on a, b and c this time. Which pawn goes first? The one in the middle.",
          "fen": "8/ppp5/8/PPP5/8/7K/8/k7 w - - 0 1",
          "line": [
            "b5b6",
            "a7b6",
            "c5c6",
            "b7c6",
            "a5a6"
          ],
          "hint": "The b-pawn is the middle pawn.",
          "explain": "b6 axb6 c6 bxc6 a6 and the a-pawn promotes. The pawns on the edge are the ones that break through.",
          "done": "That's it. After the swaps the a-pawn runs through and promotes."
        },
        {
          "type": "move",
          "say": "Black to move. Push the middle pawn to break through.",
          "prompt": "Black to move. Break through on the queenside.",
          "text": "Black pawns on a4, b4 and c4 against White's a2, b2 and c2. Push the middle pawn.",
          "fen": "K7/8/7k/8/ppp5/8/PPP5/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "b4b3",
            "c2b3",
            "a4a3",
            "b2a3",
            "c4c3"
          ],
          "hint": "The b-pawn is the middle pawn.",
          "explain": "...b3 and then a3: after the exchanges the c-pawn runs to the first rank on its own.",
          "done": "Spot on. After the swaps the c-pawn runs to the first rank alone."
        },
        {
          "type": "puzzles",
          "theme": "sacrifice",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        }
      ]
    },
    {
      "id": "c4s5l3",
      "title": "Making a passed pawn",
      "goal": "Use a pawn majority to create a passed pawn",
      "steps": [
        {
          "type": "squares",
          "say": "White has more pawns on this side. Tap the black pawns to count.",
          "prompt": "Count the pawns: tap the black pawns.",
          "text": "A pawn majority is more pawns than the enemy on one side of the board. White has three pawns against two here. Push them in the right order and one becomes a passed pawn.",
          "fen": "7k/5pp1/8/8/8/4K3/5PPP/8 w - - 0 1",
          "targets": [
            "f7",
            "g7"
          ],
          "explain": "Black has two pawns (f7, g7) against White's three (f2, g2, h2). The extra pawn can become a passed pawn.",
          "done": "Yes! Two against three. The extra white pawn can become a passed pawn."
        },
        {
          "type": "squares",
          "say": "Tap the white pawns that form the majority.",
          "prompt": "Tap the white pawns that form the majority.",
          "text": "On the queenside White has more pawns than Black. Which white pawns are involved?",
          "fen": "8/pp3k2/8/8/8/1P2K3/P1P5/8 w - - 0 1",
          "targets": [
            "a2",
            "b3",
            "c2"
          ],
          "explain": "White has three pawns (a, b, c) against two (a and b). The extra pawn will become a passed pawn.",
          "done": "Right. Three against two. The extra pawn becomes a passed pawn."
        },
        {
          "type": "move",
          "say": "Start rolling the majority. Push the extra c-pawn.",
          "prompt": "Start the lever.",
          "text": "The black king is far from the black pawns. Start pushing the majority: which pawn goes first?",
          "fen": "8/pp6/8/8/8/1P2K3/P1P5/4k3 w - - 0 1",
          "line": [
            "c2c4"
          ],
          "hint": "The c-pawn is the extra pawn. It leads the way.",
          "explain": "c4 sets the majority rolling. The c-pawn is the extra one, and later c5 will trade off a black pawn and leave a passed pawn.",
          "done": "Yes! c4 sets the majority rolling, and later c5 leaves a passed pawn."
        },
        {
          "type": "move",
          "say": "King first. Walk it towards the pawns.",
          "prompt": "King first, then the pawns.",
          "text": "The pawns are not in a hurry. March your king towards the queenside first.",
          "fen": "8/pp3k2/8/8/8/1P1K4/P1P5/8 w - - 0 1",
          "line": [
            "d3c4"
          ],
          "hint": "Walk the king towards the pawns.",
          "explain": "Kc4 brings the king to where the majority is. Pawns will advance with the king's help.",
          "done": "Nice one. Kc4 brings the king where the majority is."
        },
        {
          "type": "move",
          "say": "You are Black. Walk your king towards your pawns.",
          "prompt": "You are Black. Support the majority with your king.",
          "text": "Black has three pawns against two on the queenside. March the king to the centre first.",
          "fen": "8/p1p5/1p1k4/8/8/8/PP3K2/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "d6c5"
          ],
          "hint": "Walk the king towards the pawns.",
          "explain": "Kc5 brings the king where the majority is. The pawns can follow.",
          "done": "Right. Kc5 brings the king to the majority, and the pawns follow."
        },
        {
          "type": "move",
          "say": "Bring your king towards the centre.",
          "prompt": "Centralize with the king.",
          "text": "The pawns can wait. Bring your king towards the centre.",
          "fen": "5k2/pp6/8/8/2P5/1P1K4/P7/8 w - - 0 1",
          "line": [
            "d3e4"
          ],
          "hint": "One step up and to the right.",
          "explain": "Ke4 heads for d5. A central king supports the pawns and attacks the enemy ones.",
          "done": "Exactly. Ke4 heads for d5. A central king supports your pawns."
        }
      ]
    },
    {
      "id": "c4s5l4",
      "title": "Zugzwang",
      "goal": "Make the opponent run out of useful moves",
      "steps": [
        {
          "type": "squares",
          "say": "Black to move. Tap every square the king can go to.",
          "prompt": "Black to move. Tap every square the king can go to.",
          "text": "In zugzwang the player to move is forced to make a move that hurts. Here Black must move, and the kings face each other: every step gives ground.",
          "fen": "8/8/5k2/8/5K2/5P2/8/8 b - - 0 1",
          "targets": [
            "e6",
            "e7",
            "f7",
            "g6",
            "g7"
          ],
          "rule": "moves:f6",
          "explain": "The white king covers e5, f5 and g5, so Black can only step back to e6, g6, e7, f7 or g7. Every move gives up ground.",
          "done": "Yes! Black must move and every step loses ground. That is zugzwang: all moves hurt."
        },
        {
          "type": "move",
          "say": "Take the opposition. Face the black king.",
          "prompt": "Take the opposition and force a zugzwang.",
          "text": "The black king has to give way. Step up to face it with one square between.",
          "fen": "8/5k2/8/8/5K2/5P2/8/8 w - - 0 1",
          "line": [
            "f4e5"
          ],
          "hint": "Face the king on f7, from e5.",
          "explain": "Ke5 and Black must move away. Every black move loses ground and the pawn walks forward.",
          "done": "Spot on. Ke5 and Black must move away, so the pawn walks forward."
        },
        {
          "type": "move",
          "say": "Step onto the key square next to the pawn.",
          "prompt": "A key square with the king beside the pawn.",
          "text": "The king is next to the pawn and the black king is in the corner. Step into the key square.",
          "fen": "6k1/8/8/5PK1/8/8/8/8 w - - 0 1",
          "line": [
            "g5f6"
          ],
          "hint": "Go in front of the pawn, to the sixth rank.",
          "explain": "Kf6 is a key square. Black has no safe moves left and the pawn promotes.",
          "done": "Right. Kf6 is a key square. Black has no safe moves, and the pawn promotes."
        },
        {
          "type": "squares",
          "say": "White to move. Tap the king that must give way.",
          "prompt": "Tap the king that is in zugzwang.",
          "fen": "8/8/5k2/8/5K2/5P2/8/8 w - - 0 1",
          "targets": [
            "f4"
          ],
          "explain": "The kings face each other and White is to move, so White must give way. If it were Black's turn, White would win. This is why the move matters.",
          "done": "Yes! White must move and loses the opposition. That is zugzwang: every move hurts."
        },
        {
          "type": "move",
          "say": "Black to move. Hold the draw.",
          "prompt": "Black to move. Hold the draw.",
          "text": "You are the defender. Every move matters. Keep the king in front of the pawn.",
          "fen": "7k/8/6K1/7P/8/8/8/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "h8g8"
          ],
          "hint": "There is only one move.",
          "explain": "Kg8 is forced and it holds. White cannot make progress without stalemating Black.",
          "done": "Yes. Kg8 is forced and it holds. White cannot make progress without stalemate."
        },
        {
          "type": "move",
          "say": "Keep your king in the corner, in front of the pawn.",
          "prompt": "Black to move. Keep the corner.",
          "text": "The black king is on g8. Where does it belong? In the corner, in front of the pawn.",
          "fen": "6k1/8/6K1/7P/8/8/8/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "g8h8"
          ],
          "alt": [
            "g8f8"
          ],
          "hint": "Go to the corner.",
          "explain": "Kh8 keeps the pawn from promoting. With the king in the corner, White cannot make progress.",
          "done": "Right. Kh8 stops the pawn promoting, and White cannot make progress."
        }
      ]
    },
    {
      "id": "c4s5l5",
      "title": "Fortresses",
      "goal": "Build a wall that cannot be broken",
      "steps": [
        {
          "type": "squares",
          "say": "A fortress cannot be broken. Tap the corner where Black is safe.",
          "prompt": "Tap the corner square where Black's king is safe.",
          "text": "A fortress is a position where the stronger side cannot make progress, however long it tries. Rook pawns are the classic case: the king sits in the corner and stalemate is always near.",
          "fen": "7k/8/6K1/7P/8/8/8/8 w - - 0 1",
          "targets": [
            "h8"
          ],
          "explain": "The black king sits on h8, the promotion corner of the h-pawn. It can never be driven out without stalemate, so White cannot win.",
          "done": "Yes! h8 is the pawn's corner. Black's king can never be driven out without stalemate."
        },
        {
          "type": "squares",
          "say": "Black to move. Tap every square the king can go to.",
          "prompt": "Black to move. Tap every square the black king can go to.",
          "text": "The white king on g6 takes away most squares. Count what is left.",
          "fen": "7k/8/6K1/7P/8/8/8/8 b - - 0 1",
          "targets": [
            "g8"
          ],
          "rule": "moves:h8",
          "explain": "Only g8 is free. If White ever takes that away without check, it is stalemate, a draw.",
          "done": "Right. Only g8 is free. Take it away without check and it is stalemate."
        },
        {
          "type": "move",
          "say": "Defend. Step into the corner.",
          "prompt": "Defend: step to the corner.",
          "text": "The black king is on g8 and the pawn is on h6. Where do you go?",
          "fen": "6k1/8/6KP/8/8/8/8/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "g8h8"
          ],
          "hint": "Into the corner.",
          "explain": "Kh8 is the fortress. White cannot push the pawn without stalemating you or losing it.",
          "done": "Exactly. Kh8 is the fortress. White cannot push through without stalemate."
        },
        {
          "type": "move",
          "say": "You are White. Step into the corner fortress.",
          "prompt": "You are White. Defend the corner.",
          "text": "A black h-pawn and a black king chase your king in the h1 corner. Step into the fortress.",
          "fen": "8/8/8/8/7p/6k1/8/7K w - - 0 1",
          "line": [
            "h1g1"
          ],
          "hint": "There is only one legal square.",
          "explain": "Kg1 is the only move. The king hides on g1 and h1, and White draws.",
          "done": "That's it. Kg1 is the only move. The king hides on g1 and h1, and White draws."
        },
        {
          "type": "move",
          "say": "You are White. Another corner defence.",
          "prompt": "You are White. Another corner defence.",
          "text": "The black king is on g3 again. Keep your king next to the corner.",
          "fen": "8/8/8/8/7p/6k1/8/6K1 w - - 0 1",
          "line": [
            "g1h1"
          ],
          "hint": "Go to the corner.",
          "explain": "Kh1 puts the king in the corner. The black king can never force the pawn through.",
          "done": "Spot on. Kh1 puts the king in the corner, and the pawn cannot get through."
        },
        {
          "type": "move",
          "say": "Black to move. Hold the a-pawn fortress.",
          "prompt": "Black to move. The a-pawn fortress.",
          "text": "The same idea on the other wing: the black king is in the a8 corner in front of an a-pawn.",
          "fen": "k7/8/1K6/P7/8/8/8/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "a8b8"
          ],
          "hint": "There is only one legal move.",
          "explain": "Kb8 is forced and it holds the draw. The king goes back to a8 whenever it can.",
          "done": "Right. Kb8 is forced and holds the draw. The king goes back to a8 when it can."
        }
      ]
    }
  ]
};
