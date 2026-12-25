// Chapter 1, section 5: What pieces are worth and basic ideas.
export default {
  "id": "c1s5",
  "title": "Values and basic ideas",
  "blurb": "What pieces are worth and how a game flows.",
  "lessons": [
    {
      "id": "c1s5l1",
      "title": "What pieces are worth",
      "goal": "Count material: 1, 3, 3, 5, 9",
      "steps": [
        {
          "type": "squares",
          "say": "Pieces are worth points. Tap the white queen: 9 points!",
          "prompt": "Tap the white queen.",
          "fen": "k7/8/8/8/8/8/5P2/1QRBN2K w - - 0 1",
          "targets": [
            "b1"
          ],
          "explain": "The queen is worth 9 points, more than any other piece except the king.",
          "text": "Pieces are worth points: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king has no value because losing him ends the game. Start with the queen.",
          "done": "Yes! The queen is worth 9. Pawn 1, knight 3, bishop 3, rook 5. The king is priceless."
        },
        {
          "type": "squares",
          "say": "Tap White's most valuable piece, not counting the king.",
          "prompt": "Tap the most valuable white piece, apart from the king.",
          "fen": "7k/8/8/8/8/8/1P2N3/K1R2B2 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "The rook is worth 5. The bishop and knight are worth 3 each, the pawn only 1.",
          "text": "Which white piece is worth the most points? (Do not count the king.)",
          "done": "Right. The rook is worth 5. Bishop and knight 3, pawn 1."
        },
        {
          "type": "move",
          "say": "A pawn is worth 1, a queen 9. Take her!",
          "prompt": "Take the black queen with your pawn.",
          "fen": "k7/8/8/3q4/2P5/8/8/K7 w - - 0 1",
          "line": [
            "c4d5"
          ],
          "hint": "Pawns capture diagonally, one square forward.",
          "explain": "Your pawn is worth 1 and the queen is worth 9. You win 8 points of material with one move.",
          "text": "A pawn (1) attacks a queen (9). Take her!",
          "done": "Beautiful. You gave a 1-point pawn and won a 9-point queen."
        },
        {
          "type": "move",
          "say": "Your knight attacks two pieces. Take the one worth more.",
          "prompt": "Capture the more valuable piece.",
          "fen": "k7/8/8/1r3p2/3N4/8/8/K7 w - - 0 1",
          "line": [
            "d4b5"
          ],
          "hint": "The knight can take the rook (5) or the pawn (1).",
          "explain": "The knight attacks both. The rook is worth 5 and the pawn only 1, so take the rook.",
          "text": "Your knight can capture two pieces. Take the one worth more.",
          "done": "Spot on. The rook is worth 5 and the pawn only 1. Take the bigger prize."
        },
        {
          "type": "squares",
          "say": "White has rook and bishop: 5 plus 3. Tap the piece worth more.",
          "prompt": "White has a rook and a bishop: 8 points. Tap the black piece worth more.",
          "fen": "3q3k/8/8/8/8/8/8/R1B4K w - - 0 1",
          "targets": [
            "d8"
          ],
          "explain": "White has a rook (5) and a bishop (3) = 8. Black has a queen = 9, so Black is ahead by 1 point.",
          "done": "Exactly. The queen is 9, so Black is ahead by one point."
        },
        {
          "type": "squares",
          "say": "Tap every black piece worth exactly 3 points.",
          "prompt": "Tap every black piece worth exactly 3 points.",
          "fen": "k7/pn1b4/8/8/8/8/8/K3R3 w - - 0 1",
          "targets": [
            "b7",
            "d7"
          ],
          "explain": "The knight and the bishop are worth 3 each. The pawn is 1 and the king is not counted.",
          "text": "Knights and bishops are worth the same: about 3 points.",
          "done": "Yes! Knights and bishops are both 3. The pawn is 1, and the king is not counted."
        }
      ]
    },
    {
      "id": "c1s5l2",
      "title": "Trades",
      "goal": "Know when exchanging pieces is good",
      "steps": [
        {
          "type": "squares",
          "say": "A trade is a capture and a recapture. Tap the two that swap.",
          "prompt": "Tap the white knight and the black bishop that would trade.",
          "fen": "k7/8/4p3/3b4/8/2N5/8/K7 w - - 0 1",
          "targets": [
            "c3",
            "d5"
          ],
          "explain": "The knight takes the bishop and the pawn takes back: a trade, 3 for 3.",
          "done": "Yes! The knight and the bishop would trade, 3 for 3. Equal trades change nothing."
        },
        {
          "type": "move",
          "say": "Trade the knight for the bishop. Black will retake.",
          "prompt": "Trade the knight for the bishop.",
          "fen": "k7/8/4p3/3b4/8/2N5/8/K7 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Capture the bishop with the knight.",
          "explain": "You take a bishop (3) and Black retakes your knight (3) with the pawn. Equal trade: 3 for 3.",
          "text": "Capture the bishop. Black will take back with the pawn: a trade, 3 for 3.",
          "done": "Right. You take a bishop (3) and lose a knight (3). An equal trade."
        },
        {
          "type": "move",
          "say": "Win a rook with your bishop. Nobody can take back!",
          "prompt": "Win a rook with your bishop.",
          "fen": "k7/8/8/8/3r4/8/1B6/K7 w - - 0 1",
          "line": [
            "b2d4"
          ],
          "hint": "The bishop attacks the rook along the diagonal.",
          "explain": "Rook (5) for nothing: your bishop takes it and Black cannot take back. That is better than a trade.",
          "text": "Not every capture is a trade. Here nobody can take back!",
          "done": "Nice one. A rook (5) for nothing is far better than a trade."
        },
        {
          "type": "move",
          "say": "You are Black. Take the rook. The king will retake.",
          "prompt": "Trade rooks as Black.",
          "fen": "k3r3/8/8/8/8/8/8/3KR3 b - - 0 1",
          "line": [
            "e8e1"
          ],
          "hint": "Capture the rook on e1, which is next to the white king.",
          "explain": "Black takes a rook (5) and the white king takes the rook back (5): an equal trade.",
          "text": "You play Black. Capture the rook. White will take back with the king.",
          "done": "Exactly. Rook for rook, 5 for 5. An equal trade."
        },
        {
          "type": "move",
          "say": "The queens face each other. Trade them.",
          "prompt": "Trade queens.",
          "fen": "k7/8/8/4p3/3q4/8/8/3Q3K w - - 0 1",
          "line": [
            "d1d4"
          ],
          "hint": "Capture the black queen on d4.",
          "explain": "Queen takes queen, and the pawn on e5 takes back. 9 for 9: an equal trade.",
          "text": "The queens face each other. Trade them.",
          "done": "That's it. Queen takes queen, the pawn retakes. 9 for 9."
        },
        {
          "type": "move",
          "say": "Take the bishop, but with the cheaper piece, not the rook.",
          "prompt": "Win the bishop with the piece worth less.",
          "fen": "k7/8/4p3/3b4/8/4N3/8/K2R4 w - - 0 1",
          "line": [
            "e3d5"
          ],
          "hint": "Use the knight, not the rook.",
          "explain": "A rook is worth more than a bishop, so giving a rook for a bishop loses points. Trade a cheaper piece for an equal or better one.",
          "done": "Yes! Knight for bishop is 3 for 3. Rook for bishop would lose you 2 points."
        }
      ]
    },
    {
      "id": "c1s5l3",
      "title": "Free pieces",
      "goal": "Spot and take hanging pieces",
      "themes": [
        "hangingPiece"
      ],
      "steps": [
        {
          "type": "squares",
          "say": "Hanging means attacked and unprotected. Tap the hanging piece.",
          "prompt": "Tap the black piece that is hanging.",
          "fen": "7k/p7/8/3n4/8/8/8/K2R4 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "The knight on d5 is attacked by the rook and nothing protects it, so it is hanging.",
          "done": "Yes! The rook attacks the knight and nothing protects it. Free to take."
        },
        {
          "type": "move",
          "say": "The knight is hanging. Take it for free.",
          "prompt": "Take the free knight.",
          "fen": "k7/8/8/4n3/8/8/1B6/K7 w - - 0 1",
          "line": [
            "b2e5"
          ],
          "hint": "The bishop attacks the knight along the long diagonal.",
          "explain": "Nothing protects the knight, so the bishop takes it for free and wins 3 points.",
          "text": "The black knight is attacked and not protected. Take it.",
          "done": "Nice one. Nothing protects it, so you win 3 points."
        },
        {
          "type": "move",
          "say": "Take the free bishop. Nothing protects it.",
          "prompt": "Take the free bishop.",
          "fen": "k7/8/8/8/5b2/8/8/K4R2 w - - 0 1",
          "line": [
            "f1f4"
          ],
          "hint": "The rook attacks the bishop along the f-file.",
          "explain": "Nobody protects the bishop, so Rxf4 wins it for free.",
          "text": "Look for what is attacked and unprotected. Take the bishop.",
          "done": "Right. Rxf4 wins the bishop for nothing."
        },
        {
          "type": "move",
          "say": "Black to play. A white piece hangs on your queen's file.",
          "prompt": "Take the free knight with the queen.",
          "fen": "3q2k1/8/8/8/3N4/8/8/6K1 b - - 0 1",
          "line": [
            "d8d4"
          ],
          "hint": "The queen attacks along the d-file.",
          "explain": "The knight is not protected by anything, so the black queen takes it with no risk.",
          "text": "You play Black. A white piece is hanging on your queen's file.",
          "done": "Spot on. Nothing protects the knight, so the queen takes it safely."
        },
        {
          "type": "move",
          "say": "Two black pieces are attacked. Take the one nobody protects.",
          "prompt": "Take the piece that nothing protects.",
          "fen": "7k/6p1/2b2n2/8/8/8/1B6/2R3K1 w - - 0 1",
          "line": [
            "c1c6"
          ],
          "hint": "The bishop has no protector.",
          "explain": "The knight on f6 is protected by the pawn on g7. The bishop on c6 is attacked by the rook and protected by nothing.",
          "done": "Yes! The pawn protects the knight, but the bishop has nobody. Rxc6 is free."
        },
        {
          "type": "squares",
          "say": "The pawn protector is gone. Tap every piece you can win free.",
          "prompt": "Tap every hanging black piece.",
          "fen": "7k/8/2b2n2/8/8/8/1B6/2R3K1 w - - 0 1",
          "targets": [
            "c6",
            "f6"
          ],
          "explain": "The bishop on c6 and the knight on f6 are both attacked and unprotected. This time the knight has lost its protector.",
          "text": "The pawn that protected the knight is gone. Find every piece you can win for free.",
          "done": "Exactly. Now the knight has lost its protector, so both pieces hang."
        }
      ]
    },
    {
      "id": "c1s5l4",
      "title": "Protecting and counting",
      "goal": "Count attackers and defenders before capturing",
      "steps": [
        {
          "type": "squares",
          "say": "Protected means a friend can retake. Tap the knight's protector.",
          "prompt": "Tap the piece that protects the knight.",
          "fen": "k7/8/8/8/3N4/4P3/8/K7 w - - 0 1",
          "targets": [
            "e3"
          ],
          "explain": "The pawn on e3 attacks d4, so it could capture back if an enemy took the knight.",
          "done": "Yes! The pawn on e3 protects the knight. Always count protectors before you capture."
        },
        {
          "type": "move",
          "say": "The bishop hits your knight. Protect it with the rook.",
          "prompt": "Protect the knight with the rook.",
          "fen": "6k1/1b6/8/8/4N3/8/8/R6K w - - 0 1",
          "line": [
            "a1e1"
          ],
          "hint": "Put the rook on the same file as the knight.",
          "explain": "The black bishop attacks your knight. With the rook on e1 behind it, you could take back if it captured.",
          "text": "The bishop on b7 attacks your knight. Protect it: the rook can look at e4 from e1.",
          "done": "Right. With the rook behind it, you could retake if the bishop captured."
        },
        {
          "type": "squares",
          "say": "Count the attackers. Tap every piece attacking the knight on d5.",
          "prompt": "Tap every white piece that attacks the black knight on d5.",
          "fen": "k7/8/4p3/3n4/2B5/4N3/8/K7 w - - 0 1",
          "targets": [
            "c4",
            "e3"
          ],
          "explain": "The bishop and the knight both attack d5. Black has one protector, the pawn on e6.",
          "text": "Count the attackers first. Who attacks the knight on d5?",
          "done": "Exactly. Two attackers, and Black has one protector, the e6 pawn."
        },
        {
          "type": "move",
          "say": "Two attackers, one protector. Take with the knight first.",
          "prompt": "Win a pawn: capture, recapture, capture.",
          "fen": "k7/8/4p3/3n4/2B5/4N3/8/K7 w - - 0 1",
          "line": [
            "e3d5",
            "e6d5",
            "c4d5"
          ],
          "hint": "Start with the knight, the cheaper piece.",
          "explain": "Nxd5 exd5 Bxd5: you took a knight and a pawn (4), Black took a knight (3). Two attackers beat one protector.",
          "text": "Two attackers, one protector. Take with the knight, then retake with the bishop after Black recaptures.",
          "done": "Beautiful. You win a knight and a pawn for a knight. Two beat one."
        },
        {
          "type": "move",
          "say": "You are Black. Two attackers, one protector. Start cheap.",
          "prompt": "Count and win as Black: knight takes first.",
          "fen": "1r4k1/8/8/8/3n4/1B6/P7/6K1 b - - 0 1",
          "line": [
            "d4b3",
            "a2b3",
            "b8b3"
          ],
          "hint": "Start with the cheaper piece: the knight.",
          "explain": "Nxb3 axb3 Rxb3: you win a bishop and a pawn (4) and lose a knight (3). Use your cheapest piece first.",
          "text": "You play Black: two attackers (knight, rook) against one protector (pawn). Who captures first?",
          "done": "Yes! Knight first, rook last. You win a bishop and a pawn for a knight."
        },
        {
          "type": "move",
          "say": "Two attackers, one defender. Capture cheapest first.",
          "prompt": "Win the knight: capture with the cheapest piece first.",
          "fen": "k7/8/4p3/3n4/4P3/8/8/K2Q4 w - - 0 1",
          "line": [
            "e4d5",
            "e6d5",
            "d1d5"
          ],
          "hint": "Start with the pawn.",
          "explain": "Capture first with the piece you mind losing least. The queen then still stands for the final capture.",
          "done": "Right. Pawn first, queen last: you win a knight and a pawn, and lose only a pawn."
        }
      ]
    },
    {
      "id": "c1s5l5",
      "title": "Phases of a game",
      "goal": "Know the opening, middlegame and endgame",
      "steps": [
        {
          "type": "squares",
          "say": "The opening: tap White's knights and bishops.",
          "prompt": "Tap the four pieces to bring out in the opening.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "b1",
            "c1",
            "f1",
            "g1"
          ],
          "explain": "In the opening you bring out your knights and bishops, fight for the centre and castle. Then comes the middlegame, then the endgame.",
          "done": "Yes! Bring them out, fight for the centre, castle. Then comes the middlegame."
        },
        {
          "type": "move",
          "say": "Take the centre. Push the king's pawn two squares.",
          "prompt": "Open by taking the centre: play e2 to e4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "hint": "Push the pawn in front of the king two squares.",
          "explain": "The e4 pawn takes space in the centre and opens lines for the queen and bishop.",
          "text": "Opening rule 1: control the centre. Push the king's pawn two squares.",
          "done": "Right. The e4 pawn takes space and opens lines for the queen and bishop."
        },
        {
          "type": "move",
          "say": "You are Black. Answer in the centre with e5.",
          "prompt": "Answer in the centre: play e7 to e5.",
          "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
          "line": [
            "e7e5"
          ],
          "hint": "Push Black's king pawn two squares.",
          "explain": "Black fights for the centre in the same way.",
          "text": "You play Black. Match White's move and take your share of the centre.",
          "done": "Exactly. Black grabs a share of the centre too."
        },
        {
          "type": "move",
          "say": "Bring a knight out toward the centre. Nf3!",
          "prompt": "Develop a knight: play it to f3.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "hint": "The knight jumps from g1.",
          "explain": "Opening rule 2: bring out your knights and bishops. From f3 the knight watches the centre.",
          "text": "Opening rule 2: develop knights and bishops toward the centre. Knight to f3.",
          "done": "Nice one. From f3 the knight watches the centre."
        },
        {
          "type": "move",
          "say": "Castle kingside. Tuck the king away.",
          "prompt": "Castle to keep your king safe.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
          "line": [
            "e1g1"
          ],
          "hint": "Move the king two squares toward the h-rook.",
          "explain": "Opening rule 3: castle early. Your king is tucked away and your rook joins the game.",
          "text": "Opening rule 3: castle. Everything is ready.",
          "done": "That's it. The king is safe and the rook joins the game."
        },
        {
          "type": "squares",
          "say": "Few pieces left: the endgame. Tap the white king.",
          "prompt": "Only kings and pawns are left. Tap the white king.",
          "fen": "8/5pk1/6p1/8/8/6P1/5PK1/8 w - - 0 1",
          "targets": [
            "g2"
          ],
          "explain": "With few pieces left it is the endgame, and the king becomes an active fighter.",
          "done": "Yes! With little danger of mate, the king becomes a fighter."
        },
        {
          "type": "move",
          "say": "Endgame time. March your king toward the action.",
          "prompt": "Bring the king into the fight.",
          "fen": "8/5pk1/6p1/8/8/6P1/5PK1/8 w - - 0 1",
          "line": [
            "g2f3"
          ],
          "hint": "Step the king toward the centre.",
          "explain": "In the endgame there is little danger of checkmate, so the king is a strong piece and should go forward.",
          "text": "In the endgame the king is strong. Walk him toward the action.",
          "done": "Right. Mate is unlikely now, so your king is a strong piece."
        }
      ]
    }
  ]
};
