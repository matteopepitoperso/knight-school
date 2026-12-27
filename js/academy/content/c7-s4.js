// Chapter 7, section 4: Trading and converting.
export default {
  "id": "c7s4",
  "title": "Trading and converting",
  "blurb": "Turn an advantage into a win.",
  "lessons": [
    {
      "id": "c7s4l1",
      "title": "Trade when ahead",
      "goal": "Swap pieces when you are up material",
      "steps": [
        {
          "type": "move",
          "say": "White is a knight up. Offer a queen trade: capture on d5.",
          "prompt": "Trade queens by capturing on d5.",
          "fen": "r4rk1/pp3ppp/2p5/3q4/3Q4/2P2N2/PP3PPP/R3R1K1 w - - 0 1",
          "line": [
            "d4d5"
          ],
          "hint": "Take the queen that faces yours.",
          "explain": "The black queen is guarded by the c6 pawn, so it is an even swap. The extra knight now counts for more on a thinner board.",
          "done": "Yes! When you are ahead, every trade helps: fewer pieces, bigger edge."
        },
        {
          "type": "move",
          "say": "Still a knight up. Trade a pair of rooks on d8.",
          "prompt": "Trade rooks on d8.",
          "fen": "3rr1k1/5ppp/8/8/8/2N5/5PPP/3RR1K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "A rook can capture on the open d-file.",
          "explain": "Rxd8 Rxd8 removes a pair of rooks. White keeps the extra knight and Black has less counterplay.",
          "done": "Spot on. Fewer pieces means the extra knight matters more."
        },
        {
          "type": "squares",
          "say": "Trades swap pieces. Tap the bishop and its victim.",
          "prompt": "Tap the bishop and the piece it would capture.",
          "fen": "r2q1rk1/pp3ppp/2p2n1p/4p1B1/8/2N5/PPP2PPP/R2QR1K1 w - - 0 1",
          "targets": [
            "g5",
            "f6"
          ],
          "explain": "The bishop on g5 attacks the knight on f6. Capturing it starts a trade.",
          "done": "Exactly. Bxf6 is a trade: bishop for knight, and White stays ahead."
        },
        {
          "type": "move",
          "say": "Black is a knight up. Trade queens: capture on d4.",
          "prompt": "Black is ahead. Trade queens.",
          "fen": "r3r1k1/pp3ppp/2p2n2/3q4/3Q4/2P5/PP3PPP/R4RK1 b - - 0 1",
          "line": [
            "d5d4"
          ],
          "orientation": "b",
          "hint": "Capture the queen that stares at yours.",
          "explain": "Qxd4 cxd4 is an even swap, and Black keeps the extra knight with fewer attackers to worry about.",
          "done": "Nice one. Ahead in material, you want the queens off."
        },
        {
          "type": "move",
          "say": "Black is a knight down, so no trades! Find the mate.",
          "prompt": "You are behind: do not trade. Find the mate.",
          "fen": "2r2rk1/pp3ppp/2b5/3q4/3Q4/2N1B3/PP3PPP/R4RK1 b - - 0 1",
          "line": [
            "d5g2"
          ],
          "orientation": "b",
          "hint": "Your queen and bishop line up on the long diagonal.",
          "explain": "Qxg2 is mate: the bishop guards the queen, and the king has no escape square. Trading queens would have lost slowly.",
          "done": "That's it. Behind in material, keep the pieces on and attack."
        },
        {
          "type": "move",
          "say": "Black is up a knight. Trade rooks on d1.",
          "prompt": "Trade rooks on d1.",
          "fen": "3rr1k1/5ppp/2n5/8/8/8/5PPP/3RR1K1 b - - 0 1",
          "line": [
            "d8d1"
          ],
          "orientation": "b",
          "hint": "Use the open file to capture.",
          "explain": "Rxd1 Rxd1 and Black is still a knight up with two rooks fewer on the board.",
          "done": "Right. Every pair you swap makes the extra piece count more."
        }
      ]
    },
    {
      "id": "c7s4l2",
      "title": "Trade their best piece",
      "goal": "Swap off the piece doing the most work",
      "steps": [
        {
          "type": "squares",
          "say": "Black's d5 knight can't be chased by a pawn. Tap it.",
          "prompt": "Tap Black's best-placed piece.",
          "fen": "r2q1rk1/pp2bppp/2n1p3/3n4/2B5/2N1BN2/PP3PPP/R2Q1RK1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "The d5 knight sits in the centre and no white pawn can attack it.",
          "done": "Yes. A knight nobody can chase is a monster. Trade it off."
        },
        {
          "type": "move",
          "say": "Now remove that knight. Trade it off.",
          "prompt": "Trade off the strong knight.",
          "fen": "r2q1rk1/pp2bppp/2n1p3/3n4/2B5/2N1BN2/PP3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c4d5"
          ],
          "alt": [
            "c3d5"
          ],
          "hint": "One of your pieces can capture it.",
          "explain": "Bxd5 exd5 removes the dominating knight. Nxd5 also works.",
          "done": "Spot on. Take away their best piece and the rest is easy."
        },
        {
          "type": "move",
          "say": "White's knight on d4 rules the centre. Trade it.",
          "prompt": "Trade off White's strong knight.",
          "fen": "r2q1rk1/pp3ppp/2n1bn2/2b5/3N4/2N1P3/PP2BPPP/R2Q1RK1 b - - 0 1",
          "line": [
            "c5d4"
          ],
          "alt": [
            "c6d4"
          ],
          "orientation": "b",
          "hint": "Capture the knight with a piece that is not a knight.",
          "explain": "Bxd4 exd4 removes the knight that cramped Black. Nxd4 works too.",
          "done": "Exactly. The strongest piece is the one to swap."
        },
        {
          "type": "squares",
          "say": "A black bishop eyes White's king. Tap it.",
          "prompt": "Tap the black bishop on the long diagonal.",
          "fen": "r2q1rk1/1b2bppp/p3pn2/1p6/3N4/1B2B3/PP2QPPP/R4RK1 w - - 0 1",
          "targets": [
            "b7"
          ],
          "explain": "The b7 bishop looks down the long diagonal toward g2.",
          "done": "That's it. A bishop on an open long diagonal is a prime target to trade."
        },
        {
          "type": "move",
          "say": "The knight on f3 guards White's king. Trade it off.",
          "prompt": "Trade off the knight guarding the king.",
          "fen": "r2q1rk1/pp3ppp/2n1pn2/3p4/3P2b1/2N2N2/PPP2PPP/R2QR1K1 b - - 0 1",
          "line": [
            "g4f3"
          ],
          "orientation": "b",
          "hint": "Your bishop can capture it.",
          "explain": "Bxf3 gxf3 removes a key defender and wrecks White's pawns in front of the king.",
          "done": "Nice one. Remove the defender and the king feels the draught."
        },
        {
          "type": "move",
          "say": "Black's knight on f6 guards the king. Trade it off.",
          "prompt": "Trade off the knight guarding the king.",
          "fen": "r2qr1k1/ppp2ppp/2n2n2/3p2B1/3P4/2N1PN2/PP3PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "g5f6"
          ],
          "hint": "Your bishop eyes the knight.",
          "explain": "Bxf6 gxf6 leaves Black's king with a ruined pawn shield and no knight to guard it.",
          "done": "Right. Bxf6 takes away a defender and breaks Black's pawns."
        }
      ]
    },
    {
      "id": "c7s4l3",
      "title": "Make a passed pawn",
      "goal": "Turn an edge into a pawn that runs",
      "steps": [
        {
          "type": "squares",
          "say": "A passed pawn has no enemy pawns ahead. Tap White's.",
          "prompt": "Tap the passed pawn.",
          "fen": "8/pp3kpp/8/3P4/8/5N2/PP3PPP/6K1 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "Black has no pawns on the c, d or e files, so d5 is passed.",
          "done": "Yes. Nothing can stop d5 with a pawn, so it is a long-term weapon."
        },
        {
          "type": "move",
          "say": "Push the passed pawn, with your rook behind it.",
          "prompt": "Advance the passed pawn.",
          "fen": "3r2k1/pp3ppp/8/3P4/8/8/PP3PPP/3R2K1 w - - 0 1",
          "line": [
            "d5d6"
          ],
          "hint": "Move the pawn one square forward.",
          "explain": "d6 forces Black's rook to stay and watch. The rook behind the pawn supports every step.",
          "done": "Spot on. A passed pawn with a rook behind it is hard to stop."
        },
        {
          "type": "move",
          "say": "Black has the passed pawn this time. Push it.",
          "prompt": "Advance your passed pawn.",
          "fen": "3r2k1/pp3ppp/8/8/3p4/8/PP3PPP/3R2K1 b - - 0 1",
          "line": [
            "d4d3"
          ],
          "orientation": "b",
          "hint": "Move the pawn one square forward.",
          "explain": "d3 cramps White's rook and brings the pawn closer to promotion.",
          "done": "Nice one. The further it goes, the more White must tie down."
        },
        {
          "type": "move",
          "say": "Capture to make a passed pawn: take on e6.",
          "prompt": "Capture and create a passed pawn.",
          "fen": "6k1/pp5p/4p1p1/3P4/8/5N2/PP3PPP/6K1 w - - 0 1",
          "line": [
            "d5e6"
          ],
          "hint": "A pawn can capture diagonally.",
          "explain": "dxe6 wins a pawn, and the e6 pawn has no black pawn left to stop it on the d, e or f files.",
          "done": "Exactly. The pawn on e6 is passed and Black cannot recapture."
        },
        {
          "type": "squares",
          "say": "Black to move. Which black pawn is passed? Tap it.",
          "prompt": "Tap Black's passed pawn.",
          "fen": "6k1/pp4pp/8/8/3p4/5P2/PP3KPP/8 b - - 0 1",
          "targets": [
            "d4"
          ],
          "orientation": "b",
          "explain": "White has no pawns on the c, d or e files, so d4 is passed.",
          "done": "That's it. No white pawn on the c, d or e file can stop d4."
        },
        {
          "type": "move",
          "say": "You are a knight up. Cash it in: push the passed pawn.",
          "prompt": "Push the passed pawn.",
          "fen": "r4rk1/pp3ppp/8/3P4/8/5N2/PP3PPP/2R2RK1 w - - 0 1",
          "line": [
            "d5d6"
          ],
          "hint": "Move the pawn one square forward.",
          "explain": "d6 cramps Black. The extra knight helps escort the pawn forward.",
          "done": "Right. An extra piece plus a passed pawn is a winning recipe."
        },
        {
          "type": "move",
          "say": "Hidden in the mess: one capture makes a passed pawn.",
          "prompt": "Make a passed pawn by capturing.",
          "fen": "r4rk1/pp4pp/4p3/3P4/8/2N2N2/PP3PPP/2R2RK1 w - - 0 1",
          "line": [
            "d5e6"
          ],
          "hint": "Capture toward the e-file.",
          "explain": "dxe6 wins a pawn and leaves a passed pawn on e6 that Black cannot easily stop.",
          "done": "Nice one. Look for captures that clear the pawns in front of your pawn."
        }
      ]
    },
    {
      "id": "c7s4l4",
      "title": "Convert safely",
      "goal": "Win without stalemate or blunders",
      "steps": [
        {
          "type": "move",
          "say": "Mate in one! No moves but no check is a draw.",
          "prompt": "Mate in one. Avoid stalemate.",
          "fen": "7k/5K2/8/8/8/3Q4/8/8 w - - 0 1",
          "line": [
            "d3h3"
          ],
          "hint": "Put the queen on the h-file.",
          "explain": "Qh3 is mate. Moves like Qg6 leave Black with no legal moves and no check: stalemate, a draw.",
          "done": "Yes! Always check Black still has a move or is in check before you box the king in."
        },
        {
          "type": "move",
          "say": "Another mate in one. Beware of the stalemate trap.",
          "prompt": "Mate in one. Avoid stalemate.",
          "fen": "k7/8/1K6/8/8/4Q3/8/8 w - - 0 1",
          "line": [
            "e3e8"
          ],
          "hint": "Use the back rank.",
          "explain": "Qe8 is mate. Qe5, Qf4 and Qg3 would all be stalemate.",
          "done": "Nice one. Check the king has a move left before you cage it."
        },
        {
          "type": "squares",
          "say": "Tap the white piece that nothing defends.",
          "prompt": "Tap the white piece nobody defends.",
          "fen": "r2q1rk1/pp3ppp/2n1pn2/3p4/2B1P3/2N2N2/PP3PPP/R2Q1RK1 w - - 0 1",
          "targets": [
            "c4"
          ],
          "explain": "The bishop on c4 has no defender. The other pieces are all guarded.",
          "done": "Exactly. Loose pieces get picked off in trades, so fix that first."
        },
        {
          "type": "move",
          "say": "A safe trade: swap rooks on d8.",
          "prompt": "Trade rooks on d8.",
          "fen": "r2r2k1/pp3ppp/2p2n2/8/8/2N2N2/PP3PPP/R2R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Capture on d8 with your rook.",
          "explain": "Rxd8+ Rxd8 trades a pair of rooks. Nothing of White's is left loose, so there is no trick.",
          "done": "Right. A clean swap with nothing left hanging."
        },
        {
          "type": "move",
          "say": "Black simplifies. Trade rooks on d1, safely.",
          "prompt": "Trade rooks on d1.",
          "fen": "r2r2k1/pp3ppp/2n2n2/8/8/2P2N2/PP3PPP/R2R2K1 b - - 0 1",
          "line": [
            "d8d1"
          ],
          "orientation": "b",
          "hint": "Capture on d1 with your rook.",
          "explain": "Rxd1+ Rxd1 simplifies with nothing hanging.",
          "done": "Spot on. The swap leaves no loose pieces to attack."
        },
        {
          "type": "move",
          "say": "Black has a queen. Mate in one, and do not stalemate!",
          "prompt": "Mate in one. Avoid stalemate.",
          "fen": "5q2/8/8/8/8/6k1/8/7K b - - 0 1",
          "line": [
            "f8f1"
          ],
          "orientation": "b",
          "hint": "Slide the queen to the first rank.",
          "explain": "Qf1 is mate: the king on g3 guards the queen. Moves like Qf2 or Qc5 leave White with no moves and no check: stalemate.",
          "done": "That's it. Qf1 is mate: Black's king guards the queen."
        }
      ]
    },
    {
      "id": "c7s4l5",
      "title": "Test: trading and converting",
      "goal": "Mixed test: trade, convert, finish",
      "steps": [
        {
          "type": "move",
          "say": "White is a knight up. What should the queens do?",
          "prompt": "Choose the right plan when ahead.",
          "fen": "r4rk1/ppp2ppp/4p3/3q4/3Q4/5N2/PPP2PPP/R2R2K1 w - - 0 1",
          "line": [
            "d4d5"
          ],
          "hint": "Capture the queen.",
          "explain": "Qxd5 exd5 leaves White a knight up in a simple position.",
          "done": "Yes. Ahead in material, trade queens."
        },
        {
          "type": "move",
          "say": "White is a knight down. Trade, or something better?",
          "prompt": "Find the best move.",
          "fen": "r4rk1/pp3ppp/2n1b3/3q4/3Q4/2B5/PP3PPP/2R2RK1 w - - 0 1",
          "line": [
            "d4g7"
          ],
          "hint": "Use the bishop behind your queen.",
          "explain": "Qxg7 is mate: the bishop on c3 guards the queen along the diagonal.",
          "done": "Right. Behind in material, look for a knockout."
        },
        {
          "type": "move",
          "say": "A queen up. Mate in one without stalemate.",
          "prompt": "Mate in one. Avoid stalemate.",
          "fen": "k7/2K5/8/8/8/8/8/5Q2 w - - 0 1",
          "line": [
            "f1a6"
          ],
          "alt": [
            "f1a1"
          ],
          "hint": "Use the a-file.",
          "explain": "Qa6 and Qa1 are mate. Qf2 and Qg1 would be stalemate.",
          "done": "Nice one. Check the king still has a move or is in check."
        },
        {
          "type": "move",
          "say": "Black is ahead. Make a passed pawn with a capture.",
          "prompt": "Capture and make a passed pawn.",
          "fen": "2r2rk1/pp3ppp/2n2n2/8/3p4/4P3/PP4PP/R4RK1 b - - 0 1",
          "line": [
            "d4e3"
          ],
          "orientation": "b",
          "hint": "Capture toward the e-file.",
          "explain": "dxe3 wins a pawn and leaves a passed pawn on e3 for Black to push.",
          "done": "Spot on. Dxe3 gives Black a passed pawn and wins a pawn too."
        },
        {
          "type": "move",
          "say": "White is a piece up. Trade off the knight guarding the king.",
          "prompt": "Trade a defender off the board.",
          "fen": "r1bq1rk1/ppp2ppp/2n2n2/3p2B1/3P4/2N1PN2/PP3PPP/R2QKB1R w KQ - 0 1",
          "line": [
            "g5f6"
          ],
          "hint": "Your bishop eyes the knight.",
          "explain": "Bxf6 gxf6 trades a piece and leaves Black's king with a shattered pawn shield.",
          "done": "Exactly. Bxf6 trades and breaks the king's pawn cover."
        },
        {
          "type": "move",
          "say": "Equal position. Trade Black's best-placed piece.",
          "prompt": "Trade off the strong knight.",
          "fen": "2r2rk1/pp3ppp/2n1p3/8/2PN4/1P6/P4PPP/2R2RK1 w - - 0 1",
          "line": [
            "d4c6"
          ],
          "hint": "Your knight can capture it.",
          "explain": "Nxc6 Rxc6 trades off Black's most active piece and keeps things simple.",
          "done": "Right. Remove the piece that is doing the most work."
        }
      ]
    }
  ]
};
