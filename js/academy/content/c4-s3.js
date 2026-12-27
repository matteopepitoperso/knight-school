// Chapter 4, section 3: Rook endings.
export default {
  "id": "c4s3",
  "title": "Rook endings",
  "blurb": "The most common endgame of all.",
  "lessons": [
    {
      "id": "c4s3l1",
      "title": "Rook behind the pawn",
      "goal": "Put the rook behind a passed pawn and push",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the squares behind the pawn where a rook is strongest.",
          "prompt": "Tap every square behind the pawn where a rook protects it.",
          "text": "A rook is strongest BEHIND a passed pawn, on the same file. It protects the pawn the whole way up and keeps its view of the file open. This works for your own pawn and for the enemy's.",
          "fen": "8/8/2k5/8/P7/8/8/R3K3 w - - 0 1",
          "targets": [
            "a1",
            "a2",
            "a3"
          ],
          "explain": "a1, a2 and a3 are behind the pawn on a4. A rook there protects the pawn and never blocks its way.",
          "done": "Yes! a1, a2 and a3. Behind the pawn the rook guards it and never blocks it."
        },
        {
          "type": "move",
          "say": "Put the rook behind the passed pawn.",
          "prompt": "Put the rook behind the pawn.",
          "text": "The a-pawn is passed. Place the rook on the a-file behind it, where it protects the pawn from afar.",
          "fen": "8/8/2k5/8/8/8/P4K2/7R w - - 0 1",
          "line": [
            "h1a1"
          ],
          "hint": "Slide the rook along the first rank to the a-file.",
          "explain": "Ra1 puts the rook behind the pawn. The pawn can walk up the board with the rook's protection, and the rook never gets in its way.",
          "done": "That's it. Ra1 guards the pawn all the way up and never gets in its way."
        },
        {
          "type": "play",
          "say": "Rook behind the pawn. Push it up with your king's help.",
          "prompt": "Push the passed pawn with the rook behind it.",
          "text": "Rook on a1, pawn on a2. Use your king to help and keep the rook behind the pawn.",
          "fen": "8/8/2k5/8/8/8/P7/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Advance the pawn and bring the king up too.",
          "explain": "The pawn walks up with the rook behind it. The black king cannot attack it from the side without losing time.",
          "done": "Nice one. The pawn climbs with the rook behind it. Black's king can't hit it."
        },
        {
          "type": "play",
          "say": "Same idea on the e-file. Bring your king, then push.",
          "prompt": "The same idea on the e-file.",
          "text": "Your rook is already behind the e-pawn. Support it with the king and promote.",
          "fen": "8/3k4/8/8/4P3/8/8/4R1K1 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Bring the king to the pawn, then push.",
          "explain": "The rook on e1 is already behind the e-pawn. Your king comes up to protect the pawn from the side, and then you push.",
          "done": "Exactly. The rook is behind the pawn, and your king guards it from the side."
        },
        {
          "type": "play",
          "say": "You are Black. Your rook is behind your pawn. Promote it.",
          "prompt": "You are Black. Rook behind the pawn.",
          "text": "Your rook is on a8, behind your a-pawn. Walk the king and the pawn down the board.",
          "fen": "r3k3/p7/8/8/8/2K5/8/8 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Push the pawn, and bring the king too.",
          "explain": "Your rook on a8 stands behind the a-pawn, your king walks beside it, and the pawn walks down. This is the mirror image of the first win.",
          "done": "Right. Rook behind the pawn, king beside it. The same plan, mirrored."
        },
        {
          "type": "play",
          "say": "Cut the black king off with the rook, then push.",
          "prompt": "A harder one: the black king is close.",
          "text": "The black king is on f4, close to the action. Use the rook to cut it off, bring your king over, and push the pawn.",
          "fen": "8/8/8/8/5k2/8/1P6/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 18,
          "hint": "Cut the king off with Ra5, then walk your king over and push.",
          "explain": "The rook cuts the black king off along the 5th rank. Your king and pawn then advance, and the rook checks when the black king tries to come back.",
          "done": "Spot on. The rook walls the king off, and king and pawn advance together."
        }
      ]
    },
    {
      "id": "c4s3l2",
      "title": "Cutting the king off",
      "goal": "Use the rook to wall off the enemy king",
      "steps": [
        {
          "type": "squares",
          "say": "Black to move. Tap each square the king can reach.",
          "prompt": "Black to move. Tap every square the king can go to.",
          "text": "A rook on a file keeps the enemy king on one side of that file. If your pawn is on the other side, the king can never catch it. This is called cutting the king off.",
          "fen": "7k/8/8/4P3/8/6R1/8/4K3 b - - 0 1",
          "targets": [
            "h7"
          ],
          "rule": "moves:h8",
          "explain": "The rook on g3 attacks the whole g-file, so the black king on h8 cannot cross it. h7 is its only square, and it never reaches your pawn.",
          "done": "Yes! Only h7. The rook rules the g-file, so the king is cut off from your pawn."
        },
        {
          "type": "move",
          "say": "Cut the king off along the g-file.",
          "prompt": "Cut the king off along the g-file.",
          "text": "Your e-pawn is ready to run. The black king is on the h-file. Put the rook on a file that keeps it away.",
          "fen": "7k/8/8/4P3/8/8/R7/4K3 w - - 0 1",
          "line": [
            "a2g2"
          ],
          "hint": "Move the rook along the second rank to the g-file.",
          "explain": "Rg2 stops the king from crossing the g-file, so it can never reach the pawn, and the pawn can run.",
          "done": "Right. Rg2 stops the king crossing the g-file, so the pawn can run."
        },
        {
          "type": "move",
          "say": "You are Black. Cut the white king off with your rook.",
          "prompt": "Black to move. Cut the king off.",
          "text": "You are Black. Your pawn is on e4 and the white king is on the h-file. Wall it off.",
          "fen": "4k3/r7/8/8/4p3/8/8/7K b - - 0 1",
          "orientation": "b",
          "line": [
            "a7g7"
          ],
          "hint": "Same file, one rank different.",
          "explain": "Rg7 keeps the white king on the h-file, so it can never catch the pawn on e4.",
          "done": "Spot on. Rg7 keeps White's king on the h-file, far from your e4 pawn."
        },
        {
          "type": "move",
          "say": "Cut the king off along the 5th rank.",
          "prompt": "Cut the king off along a rank.",
          "text": "The black king is on the 4th rank and your pawn is on e2. Use the rook to stop it from approaching the pawn.",
          "fen": "8/8/8/8/2k5/8/4P3/4K2R w - - 0 1",
          "line": [
            "h1h5"
          ],
          "hint": "A rook check is not needed. Cut off the 5th rank.",
          "explain": "Rh5 cuts the black king off along the 5th rank. It cannot go any higher up the board, so your king and pawn can advance.",
          "done": "Nice one. Rh5 stops the black king going any higher, so your pawn can advance."
        },
        {
          "type": "play",
          "say": "Cut the king off, then push your pawn to a queen.",
          "prompt": "Cut the king off and promote.",
          "text": "The black king is on the edge. Use the rook to cut it off from the pawn, and push.",
          "fen": "7k/8/8/8/3P4/8/R7/4K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 14,
          "hint": "Rg2 first, then push the pawn.",
          "explain": "Rg2 cuts the g-file, so the king on h8 cannot reach the d-pawn. The pawn then marches.",
          "done": "Exactly. Rg2 shuts the g-file, so the king never reaches the d-pawn."
        },
        {
          "type": "play",
          "say": "Cut the king off with the rook, then promote.",
          "prompt": "Cut off and promote.",
          "text": "The black king is far in the corner. Your rook can keep it away from your pawn.",
          "fen": "2k5/8/8/8/8/8/P7/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Cut the king off with Rb1, then push the a-pawn.",
          "explain": "Rb1 cuts the black king off along the b-file. The a-pawn and your king can then advance in peace.",
          "done": "That's it. Rb1 walls off the b-file, and the pawn and king advance in peace."
        }
      ]
    },
    {
      "id": "c4s3l3",
      "title": "The Lucena position",
      "goal": "Win the most important rook ending",
      "steps": [
        {
          "type": "move",
          "say": "Build a bridge. Play Re4 to shield your king from checks.",
          "prompt": "Build the bridge: put the rook on the fourth rank.",
          "text": "In the Lucena position your pawn is on the 7th rank, your king is in front of it on the 8th, and the enemy king is cut off. You win by building a bridge: your rook shields your king from checks. Start with Re4.",
          "fen": "3K4/3P1k2/8/8/8/8/r7/4R3 w - - 0 1",
          "line": [
            "e1e4"
          ],
          "hint": "Slide the rook to the 4th rank.",
          "explain": "Re4 builds the bridge on the 4th rank. When your king steps out, the rook blocks the checks from the black rook, and then the pawn promotes.",
          "done": "Yes! Re4 is the bridge. It blocks the checks so your king can step out."
        },
        {
          "type": "play",
          "say": "Win it: cut the king off, build the bridge, then step out.",
          "prompt": "Win the Lucena position.",
          "text": "King d8, pawn d7, rook f1. The black king on g6 is cut off by your rook on the f-file. Get your king out and shield it from the checks.",
          "fen": "3K4/3P4/6k1/8/8/8/r7/5R2 w - - 0 1",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Cut the king off, build a bridge on the 4th rank, then step your king out.",
          "explain": "The rook builds a bridge. When your king steps out, the rook blocks the check and the pawn promotes.",
          "done": "Beautiful. The bridge blocks the checks, and then the pawn promotes."
        },
        {
          "type": "play",
          "say": "Lucena again. Check from the side, then build the bridge.",
          "prompt": "Lucena again, one file over.",
          "text": "Same idea with the pawn on the e-file. The black rook will check you. Use the rook to block.",
          "fen": "4K3/4P1k1/8/8/8/8/1r6/5R2 w - - 0 1",
          "goal": "promote",
          "maxMoves": 12,
          "hint": "Check from the side to drive the king away: Rg1+.",
          "explain": "Rg1+ pushes the black king away, and Rg4 builds the bridge. When the black rook checks, your rook blocks, and the pawn runs.",
          "done": "Right. Rg1+ pushes the king away, Rg4 builds the bridge, and the pawn runs."
        },
        {
          "type": "play",
          "say": "You are Black. Check from the side, then build the bridge.",
          "prompt": "You are Black. Win the Lucena position.",
          "text": "Your king is on d1, your pawn on d2 and your rook on e8. White has the rook a7 and the king on f2.",
          "fen": "4r3/R7/8/8/8/8/3p1K2/3k4 b - - 0 1",
          "orientation": "b",
          "goal": "promote",
          "maxMoves": 10,
          "hint": "Check from the side with Re2+, then build the bridge on the 5th rank.",
          "explain": "Black plays the same plan, mirrored: Re2+ drives the king away, and Re5 builds the bridge. Then the king steps out and the pawn promotes.",
          "done": "Exactly. Re2+ drives the king off, Re5 builds the bridge, and the pawn queens."
        },
        {
          "type": "move",
          "say": "Bridge built. Now step your king out of the corner.",
          "prompt": "Step your king out of the corner.",
          "fen": "3K4/3P1k2/8/8/4R3/8/8/r7 w - - 0 1",
          "line": [
            "d8c7"
          ],
          "hint": "The king steps diagonally, next to the pawn.",
          "explain": "The king cannot come out of the corner while the black rook can check it. The white rook on the 4th rank is the bridge: it blocks the checks, so the king walks to safety and the pawn promotes.",
          "done": "Yes! Kc7 walks out. When the rook checks, yours blocks and the pawn promotes.",
          "check": "legal"
        },
        {
          "type": "move",
          "say": "Black to move. Promote and win.",
          "prompt": "Promote and win.",
          "text": "A last Lucena. The king is out, and the rook has blocked the checks. Finish the job.",
          "fen": "8/8/8/3k4/R7/4K3/4p3/8 b - - 0 1",
          "orientation": "b",
          "line": [
            "e2e1q"
          ],
          "hint": "The pawn is one step from the first rank.",
          "explain": "e1=Q. The pawn promotes with check and Black wins.",
          "done": "Right. e1 makes a queen with check, and Black wins."
        }
      ]
    },
    {
      "id": "c4s3l4",
      "title": "The Philidor defence",
      "goal": "Save a half-point with the rook on the sixth rank",
      "steps": [
        {
          "type": "move",
          "say": "Defend: put your rook on the sixth rank, in front of the king.",
          "prompt": "Black to move. Defend: rook to the sixth rank.",
          "text": "When you defend against a rook and a pawn, put your rook on the sixth rank (the third rank if you are White). It stops the enemy king from advancing, and you draw if you do it right.",
          "fen": "1r2k3/8/8/3KP3/R7/8/8/8 b - - 0 1",
          "line": [
            "b8b6"
          ],
          "hint": "Go down the b-file to the sixth rank.",
          "explain": "Rb6 stops the white king from stepping to the 6th rank, so it cannot get in front of the pawn.",
          "done": "Yes! Rb6 stops the white king stepping to the sixth rank. That is the Philidor defence."
        },
        {
          "type": "move",
          "say": "Black to move. Rook to the sixth rank!",
          "prompt": "Black to move. Defend: rook to the sixth rank.",
          "text": "White's king and pawn are advanced. The black rook is on the first rank. Move it to the sixth rank.",
          "fen": "4k3/8/8/3KP3/R7/8/8/1r6 b - - 0 1",
          "orientation": "b",
          "line": [
            "b1b6"
          ],
          "hint": "Go up the b-file to the sixth rank.",
          "explain": "Rb6 cuts the white king off from the sixth rank. It cannot get in front of the pawn.",
          "done": "Exactly. Rb6 cuts the white king off from the sixth rank."
        },
        {
          "type": "move",
          "say": "Same defence. Bring the rook to the sixth rank.",
          "prompt": "The same defence from the h-file.",
          "text": "The rook is far away. Bring it to the sixth rank.",
          "fen": "4k3/8/8/3KP3/8/8/R7/7r b - - 0 1",
          "orientation": "b",
          "line": [
            "h1h6"
          ],
          "hint": "Go up the h-file to the sixth rank.",
          "explain": "Rh6 holds the sixth rank. White's king cannot make progress.",
          "done": "Right. Rh6 holds the sixth rank, so White cannot make progress."
        },
        {
          "type": "move",
          "say": "The rook already guards the sixth. Now move the king to d7.",
          "prompt": "Rook on the sixth rank. Now move the king.",
          "text": "The rook is on the sixth rank already. Keep it there and bring the king to d7.",
          "fen": "4k3/8/r7/3PK3/8/8/8/7R b - - 0 1",
          "orientation": "b",
          "line": [
            "e8d7"
          ],
          "hint": "The king can step towards the pawn.",
          "explain": "The king stays near the pawn while the rook guards the sixth rank. Do not move the rook off the sixth rank.",
          "done": "Spot on. The king stays near the pawn while the rook holds the sixth rank."
        },
        {
          "type": "move",
          "say": "You are White. Defend on the third rank.",
          "prompt": "You are White. Defend with the third rank.",
          "text": "White is defending against a black pawn on e4. The mirror image: your rook belongs on the third rank.",
          "fen": "1R6/8/8/r7/3kp3/8/8/4K3 w - - 0 1",
          "line": [
            "b8b3"
          ],
          "hint": "Go down the b-file to the third rank.",
          "explain": "Rb3 is the same idea from White's side. The rook on the third rank holds the draw.",
          "done": "That's it. Rb3 is the same idea from White's side, and it holds the draw."
        },
        {
          "type": "move",
          "say": "Same defence from the h-file. Rook to the third rank.",
          "prompt": "The same, from the h-file.",
          "text": "Your rook is on h8. Bring it to the third rank.",
          "fen": "7R/r7/8/8/3kp3/8/8/4K3 w - - 0 1",
          "line": [
            "h8h3"
          ],
          "hint": "Go down the h-file to the third rank.",
          "explain": "Rh3 keeps the black king from advancing. White holds the draw.",
          "done": "Nice one. Rh3 keeps the black king from advancing, so White holds."
        }
      ]
    },
    {
      "id": "c4s3l5",
      "title": "Rook endings test",
      "goal": "Mix of rook technique: behind, cut off, win",
      "steps": [
        {
          "type": "squares",
          "say": "Tap every square the white rook attacks.",
          "prompt": "Tap every square the white rook attacks.",
          "text": "The rook on a1 sits behind its pawn. It sees along the first rank and up the a-file as far as the pawn.",
          "fen": "8/8/8/3k4/8/8/P7/R3K3 w - - 0 1",
          "targets": [
            "a2",
            "b1",
            "c1",
            "d1",
            "e1"
          ],
          "rule": "attacks:a1",
          "explain": "The rook guards its own pawn on a2 and the squares along the first rank up to the king.",
          "done": "Yes! It guards its pawn on a2 and sweeps the first rank up to the king."
        },
        {
          "type": "play",
          "say": "Rook behind the pawn. Bring your king, then push.",
          "prompt": "Rook behind the pawn: win.",
          "text": "The black king is in front of the pawn on g4. Bring your king, cut it off and push.",
          "fen": "8/8/8/8/6k1/8/1P6/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Walk your king up the board, then push the pawn.",
          "explain": "The rook cuts the black king off along the 5th rank. King and pawn then advance together, and the rook checks if the black king tries to come back.",
          "done": "Right. The rook cuts Black off, and king and pawn advance together."
        },
        {
          "type": "play",
          "say": "Cut the king off, then push the pawn.",
          "prompt": "The black king stands next to the pawn's path.",
          "text": "Use the rook to cut the king off and bring your own king to help.",
          "fen": "8/8/8/8/8/5k2/P7/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Push the pawn two squares: a4. The rook behind it protects it.",
          "explain": "The pawn goes through once the enemy king is cut off, and the rook behind it protects it all the way.",
          "done": "That's it. Once the king is cut off, the pawn goes through with the rook behind."
        },
        {
          "type": "play",
          "say": "An h-pawn. Make room, then put the rook behind it.",
          "prompt": "An h-pawn, with the rook on the first rank.",
          "text": "The black king is on e6. Move your king up, then bring the rook to the h-file behind the pawn.",
          "fen": "8/8/4k3/8/8/8/7P/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Bring your king out first: Kf2. Then put the rook on the h-file.",
          "explain": "The rook belongs behind the h-pawn on the h-file, so your king steps aside to make room. Then the pawn walks up with the rook's protection.",
          "done": "Exactly. The rook belongs behind the h-pawn, so the king steps aside first."
        },
        {
          "type": "play",
          "say": "The rook is behind the b-pawn. Bring your king and push.",
          "prompt": "Rook on the first rank: it goes behind the pawn.",
          "text": "The b-pawn is on b2 and the black king is on a6. The rook on b1 is already behind the pawn.",
          "fen": "8/8/k7/8/8/8/1P6/1R2K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 18,
          "hint": "King first. Keep the rook behind the pawn.",
          "explain": "The pawn walks up with the rook behind it. Patience wins.",
          "done": "Nice one. The pawn walks up with the rook behind it. Patience wins."
        },
        {
          "type": "play",
          "say": "The king is in the corner. Bring your king, then push.",
          "prompt": "A last test: a king in the corner.",
          "text": "The black king is in the corner a8. Push the a-pawn with care, and bring your king.",
          "fen": "k7/8/8/8/8/8/P7/R3K3 w - - 0 1",
          "goal": "promote",
          "maxMoves": 16,
          "hint": "Walk the king up first. The corner is Black's only hope.",
          "explain": "The pawn walks up with the rook behind it and the king beside it. The black king in the corner cannot stop it alone.",
          "done": "Beautiful. Rook behind, king beside, and the king in the corner cannot stop it alone."
        }
      ]
    }
  ]
};
