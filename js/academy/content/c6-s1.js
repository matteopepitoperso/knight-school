// Chapter 6, section 1: Piece activity.
export default {
  "id": "c6s1",
  "title": "Piece activity",
  "blurb": "Put every piece to work.",
  "lessons": [
    {
      "id": "c6s1l1",
      "title": "Active or passive?",
      "goal": "Tell a working piece from an idle one",
      "steps": [
        {
          "type": "squares",
          "text": "A piece is **active** when it controls many squares and points at targets, and **passive** when it is blocked in or hides at home. A knight in the centre is the model. Tap every square it attacks.",
          "prompt": "Tap every square this knight attacks.",
          "fen": "4k3/8/8/4N3/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d7",
            "f7",
            "c6",
            "g6",
            "c4",
            "g4",
            "d3",
            "f3"
          ],
          "rule": "attacks:e5",
          "explain": "A knight in the centre attacks eight squares. That is what an active piece looks like."
        },
        {
          "type": "squares",
          "text": "Same piece, new home. Count what it controls now.",
          "prompt": "Now tap every square the knight in the corner attacks.",
          "fen": "4k3/8/8/8/8/8/8/N3K3 w - - 0 1",
          "orientation": "b",
          "targets": [
            "b3",
            "c2"
          ],
          "rule": "attacks:a1",
          "explain": "Only two squares. It is the same piece, but on a1 it hardly does anything."
        },
        {
          "type": "squares",
          "text": "A passive piece is blocked in by its own pawns. An active one has open lines. Which bishop is working?",
          "prompt": "Tap the white bishop that is more active.",
          "fen": "4k3/pp3ppp/8/8/2B5/8/PPPP1PPP/2B1K3 w - - 0 1",
          "targets": [
            "c4"
          ],
          "explain": "The c4 bishop has a long open diagonal and eyes f7. The c1 bishop is shut in by its own pawns on b2 and d2.",
          "marks": {
            "arrows": [
              {
                "from": "c4",
                "to": "f7",
                "color": "gold"
              }
            ],
            "squares": [
              {
                "sq": "b2",
                "color": "red"
              },
              {
                "sq": "d2",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "choose",
          "text": "Rooks need open files. Compare the two.",
          "prompt": "Which white rook is doing more?",
          "fen": "6k1/pp3ppp/8/8/8/8/PP3PPP/R2R2K1 w - - 0 1",
          "options": [
            "The rook on a1",
            "The rook on d1"
          ],
          "answer": 1,
          "explain": "The d-file is open, so the rook on d1 can go all the way up. The rook on a1 is stuck behind its own a2 pawn.",
          "marks": {
            "arrows": [
              {
                "from": "d1",
                "to": "d8",
                "color": "green"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "Develop means bring a piece out to a square where it works. Choose a diagonal that points at Black's position.",
          "prompt": "Develop the bishop to its most active diagonal.",
          "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
          "line": [
            "f1c4"
          ],
          "alt": [
            "f1b5"
          ],
          "hint": "Pick a diagonal that points at the black king's side.",
          "explain": "Bc4 and Bb5 both bring the bishop out onto an open diagonal where it presses on the black position."
        },
        {
          "type": "move",
          "text": "A knight on the rim is dim. Move it toward the middle.",
          "prompt": "This knight is on the edge. Bring it to a useful square.",
          "fen": "4k3/p4ppp/2p5/8/8/N7/PP3PPP/4K3 w - - 0 1",
          "line": [
            "a3c4"
          ],
          "check": "legal",
          "hint": "Look for a square in the middle where it cannot be chased away.",
          "explain": "On c4 the knight stands near the centre, covers e5, d6 and b6, and no black pawn can kick it. 'A knight on the rim is dim.'"
        }
      ]
    },
    {
      "id": "c6s1l2",
      "title": "Centralise!",
      "goal": "Bring your pieces to the middle",
      "steps": [
        {
          "type": "squares",
          "text": "From the centre a piece reaches both wings, so it can switch from attack to defence in one move. Centralising means putting pieces on or near d4, e4, d5 and e5. Tap the four squares.",
          "prompt": "Tap the four central squares.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d4",
            "e4",
            "d5",
            "e5"
          ],
          "explain": "d4, e4, d5 and e5 are the heart of the board. Pieces placed here control the most squares."
        },
        {
          "type": "move",
          "text": "Knights belong near the middle. Bring one out toward the centre.",
          "prompt": "Bring a knight toward the centre.",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "alt": [
            "b1c3"
          ],
          "check": "legal",
          "hint": "A knight move that eyes e5.",
          "explain": "Nf3 puts the knight next to the centre, where it attacks e5 and controls d4."
        },
        {
          "type": "choose",
          "text": "In the corner a knight loses most of its power. Count its squares before you answer.",
          "prompt": "How many squares does a knight on h1 attack?",
          "fen": "4k3/8/8/8/8/8/8/4K2N w - - 0 1",
          "options": [
            "Two",
            "Four",
            "Eight"
          ],
          "answer": 0,
          "explain": "Only f2 and g3. A knight loses about three quarters of its power in the corner, which is why it should head for the centre.",
          "marks": {
            "squares": [
              {
                "sq": "f2",
                "color": "green"
              },
              {
                "sq": "g3",
                "color": "green"
              }
            ]
          }
        },
        {
          "type": "move",
          "text": "A central square that no enemy pawn can attack is ideal for a knight. Find it.",
          "prompt": "Put the knight on the strongest central square.",
          "fen": "r2q1rk1/pp3ppp/2p5/8/8/5N2/PPP2PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "f3e5"
          ],
          "check": "legal",
          "hint": "Which central square can no black pawn attack?",
          "explain": "On e5 the knight is in the middle, attacks d7, f7 and c6, and black has no pawn on d6 or f6 to kick it away."
        },
        {
          "type": "move",
          "text": "With few pieces left, the king stops hiding and starts fighting.",
          "prompt": "In the endgame the king is a fighting piece. Centralise it.",
          "fen": "8/pp3kpp/2p5/8/8/5K2/PP4PP/8 w - - 0 1",
          "line": [
            "f3e4"
          ],
          "hint": "Walk toward the middle of the board.",
          "explain": "With few pieces left the king is safe and strong. From e4 it helps both the queenside and kingside pawns."
        },
        {
          "type": "move",
          "text": "A rook wants an open file, and best of all the seventh rank.",
          "prompt": "Put the rook on the open file, as high as it can go.",
          "fen": "4k3/pp3ppp/8/8/8/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d7"
          ],
          "check": "legal",
          "hint": "A rook is active on an open file, and best of all on the seventh rank.",
          "explain": "Rd7 lands on the open d-file and the seventh rank, attacking b7 and f7. A rook should always look for open lines."
        }
      ]
    },
    {
      "id": "c6s1l3",
      "title": "Your worst piece",
      "goal": "Find your worst piece and improve it",
      "steps": [
        {
          "type": "squares",
          "text": "A plan that always works: find your worst-placed piece and give it a better square. Repeat until every piece is active. Which white piece does the least?",
          "prompt": "Tap the white piece that is worst placed.",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 w - - 0 8",
          "targets": [
            "a3"
          ],
          "explain": "A knight on the edge attacks very few squares. The a3 knight should look for a better square such as c4 or b5, or a route toward the centre.",
          "marks": {
            "squares": [
              {
                "sq": "a3",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "squares",
          "text": "Before you improve a piece, list where it can go.",
          "prompt": "Tap every square the a3 knight can legally move to.",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 w - - 0 8",
          "targets": [
            "b1",
            "b5",
            "c4"
          ],
          "rule": "moves:a3",
          "explain": "b1, b5 and c4 are free. c2 is taken by its own pawn. Choosing among these is how you improve the worst piece."
        },
        {
          "type": "choose",
          "text": "Black has not developed the pieces on a8 and c8 yet. Which plan makes sense?",
          "prompt": "Black's rook on a8 and bishop on c8 are still at home. What should Black do?",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 b - - 0 8",
          "options": [
            "Attack straight away",
            "Develop the idle pieces first",
            "Trade queens"
          ],
          "answer": 1,
          "explain": "The pieces on a8 and c8 are the least active, so they are the worst. Bringing them into play first, for example with b6 and Bb7, gives the best chance for any later attack."
        },
        {
          "type": "move",
          "text": "Improve the worst piece: reroute it toward the centre.",
          "prompt": "Reroute the bad knight to a strong square.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/N4N2/PPPP1PPP/R1BQKB1R w KQkq - 0 5",
          "line": [
            "a3c4"
          ],
          "check": "legal",
          "hint": "One jump brings the knight from the rim toward the centre.",
          "explain": "On c4 the knight eyes the centre (e5, d6, b6) and is no longer on the edge. Notice that no black pawn can attack it there."
        },
        {
          "type": "move",
          "text": "A rook on a1 hides at home. Put it on the open file.",
          "prompt": "Bring the idle rook to the open file.",
          "fen": "4k3/pp3ppp/8/8/8/8/P4PPP/R3K3 w - - 0 1",
          "line": [
            "a1d1"
          ],
          "check": "legal",
          "hint": "Which file would you like your rook on?",
          "explain": "A rook belongs on an open or half-open file. The d-file is open, so Rd1 brings the idle rook into play."
        },
        {
          "type": "move",
          "text": "Bring the last idle piece into the game.",
          "prompt": "The bishop on c1 is still at home. Activate it.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "c1g5"
          ],
          "check": "legal",
          "hint": "The diagonal c1-h6 is open now that the d-pawn moved.",
          "explain": "With the d-pawn out of the way the bishop can leave c1. Bg5 pins the f6 knight against the queen and puts the worst piece to work."
        }
      ]
    },
    {
      "id": "c6s1l4",
      "title": "Trade bad for good",
      "goal": "Swap your passive pieces for their strong ones",
      "steps": [
        {
          "type": "learn",
          "title": "Trades with a purpose",
          "text": "Do not trade pieces at random. Trade your **passive** pieces for your opponent's **active** ones. Then what is left on your side works well, and what is left on theirs does not.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "marks": {
            "squares": [
              {
                "sq": "e4",
                "color": "red"
              },
              {
                "sq": "d2",
                "color": "blue"
              }
            ],
            "arrows": [
              {
                "from": "d2",
                "to": "e4",
                "color": "gold"
              }
            ]
          }
        },
        {
          "type": "squares",
          "text": "Trade your passive pieces for their active ones. Which is their best piece?",
          "prompt": "Tap the black piece White would most like to trade.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "targets": [
            "e4"
          ],
          "explain": "The knight on e4 is black's best piece: central, safe and annoying. Removing it is worth a lot."
        },
        {
          "type": "move",
          "text": "Capture the strong knight with your passive one: you remove Black's best piece and keep your structure.",
          "prompt": "Trade your passive knight for the strong one.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "line": [
            "d2e4"
          ],
          "check": "legal",
          "hint": "Capture the piece that is doing the most for Black.",
          "explain": "Nxe4 removes black's best piece. Black recaptures with the d-pawn, and White's remaining pieces are no worse."
        },
        {
          "type": "choose",
          "text": "Think about what happens to your pieces when they have little room.",
          "prompt": "White has a cramped position. Which plan helps most?",
          "fen": "r2q1rk1/pp3ppp/2pb1n2/3p4/3P4/2P1PN2/PP1B1PPP/R2Q1RK1 w - - 0 1",
          "options": [
            "Keep all the pieces on",
            "Trade a pair of pieces to free the position",
            "Push the h-pawn"
          ],
          "answer": 1,
          "explain": "When you have less space, every trade gives your remaining pieces more room. The side with more space wants the opposite: keep pieces on."
        },
        {
          "type": "squares",
          "text": "When cramped, trades help. First find the piece that does least.",
          "prompt": "White feels cramped. Tap White's least active piece.",
          "fen": "r2q1rk1/pp3ppp/2pb1n2/3p4/3P4/2P1PN2/PP1B1PPP/R2Q1RK1 w - - 0 1",
          "targets": [
            "d2"
          ],
          "explain": "The bishop on d2 is blocked by its own pawns on c3 and e3. Trading it, or the knight that blocks it, would free White's game."
        },
        {
          "type": "move",
          "text": "Now do it: swap your passive knight for the strong one.",
          "prompt": "Trade your knight for black's centralised knight.",
          "fen": "4k3/pp3ppp/8/3n4/8/2N2P2/PP4PP/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "check": "legal",
          "hint": "Capture the knight on d5.",
          "explain": "Nxd5 trades a piece for an equally active piece, and White's structure stays intact."
        }
      ]
    },
    {
      "id": "c6s1l5",
      "title": "Tempo and development",
      "goal": "Do not waste moves in the opening",
      "steps": [
        {
          "type": "move",
          "text": "A **tempo** is one move of time. Every move should add something: start with a centre pawn, not a pointless edge move.",
          "prompt": "Open with a move that fights for the centre.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "alt": [
            "d2d4"
          ],
          "check": "legal",
          "hint": "A centre pawn two squares.",
          "explain": "A centre pawn claims space and opens lines for your pieces. It is a move with a purpose, so no tempo is wasted."
        },
        {
          "type": "choose",
          "text": "Both sides have developed two pieces. Think about which move adds something new: a wasted tempo helps your opponent.",
          "prompt": "Both sides have developed two pieces. What should White do next?",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "options": [
            "Castle to protect the king",
            "Move the f3 knight again",
            "Push the a-pawn"
          ],
          "answer": 0,
          "explain": "Castling develops the rook and tucks the king away in one move. Moving a developed piece again or pushing a flank pawn wastes time."
        },
        {
          "type": "move",
          "text": "A tempo is one move of time. Develop with a threat and the opponent must answer.",
          "prompt": "Develop a piece and attack at once (gain a tempo).",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "hint": "A knight move that develops and attacks e5.",
          "explain": "Nf3 develops a piece and attacks the e5 pawn at the same time. Developing with a threat forces the opponent to respond, so you gain a tempo."
        },
        {
          "type": "move",
          "text": "Chase an early queen with developing moves and you gain tempo after tempo.",
          "prompt": "Black's queen came out early. Open the centre and attack it with tempo.",
          "fen": "rnb1kbnr/pppp1ppp/5q2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "d2d4"
          ],
          "check": "legal",
          "hint": "A pawn move that threatens to open lines against the queen.",
          "explain": "d4 attacks the e5 pawn. If Black takes, Nxd4 develops with a threat on the queen. Chasing a queen with developing moves gains tempo after tempo."
        },
        {
          "type": "move",
          "text": "Knights before bishops is an old rule of thumb. Bring the king's knight out.",
          "prompt": "Develop the knight that fights for the centre.",
          "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "alt": [
            "c2c4",
            "b1c3"
          ],
          "hint": "A knight move that eyes e5.",
          "explain": "Nf3 develops a piece, controls e5 and prepares castling. Every move should develop something."
        },
        {
          "type": "move",
          "text": "Castling is the cheapest tempo: king safe and rook developed in one move.",
          "prompt": "Finish development: make the king safe and bring a rook toward the centre.",
          "fen": "r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 2 5",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "One move does both jobs.",
          "explain": "Castling tucks the king behind its pawns and puts the rook on f1 in a single move. That is a tempo well spent."
        }
      ]
    },
    {
      "id": "c6s1l6",
      "title": "Test: piece activity",
      "goal": "Use the activity ideas in real positions",
      "steps": [
        {
          "type": "move",
          "text": "The d-file is open. Put the rook where it hurts most.",
          "prompt": "Take the open file with the rook.",
          "fen": "r4rk1/pp3ppp/8/8/8/8/PP3PPP/3R1RK1 w - - 0 1",
          "line": [
            "d1d7"
          ],
          "check": "legal",
          "hint": "Which file is open, and which rank is best for a rook?",
          "explain": "Rd7 puts the rook on the open file and the seventh rank. It attacks b7 and f7 and ties black's pieces to defence."
        },
        {
          "type": "squares",
          "text": "Ask yourself which black piece does the least.",
          "prompt": "Tap the black piece that is placed worst.",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 b - - 0 8",
          "targets": [
            "c8"
          ],
          "explain": "The bishop on c8 is blocked by its own pawn on e6 and has almost no squares. It is Black's least active piece, so improve it first.",
          "marks": {
            "squares": [
              {
                "sq": "c8",
                "color": "red"
              }
            ]
          }
        },
        {
          "type": "squares",
          "text": "Count which black pieces stand on the squares the knight on e4 attacks.",
          "prompt": "Tap the black piece the knight on e4 attacks.",
          "fen": "4k3/8/2p2n2/8/4N3/8/8/4K3 w - - 0 1",
          "targets": [
            "f6"
          ],
          "explain": "From e4 the knight attacks c5, c3, d6, d2, f6, f2, g5 and g3. Only the black knight on f6 stands on one of them, so a trade is on offer."
        },
        {
          "type": "move",
          "text": "With few pieces left on the board, the king is a fighter.",
          "prompt": "Centralise the king for the endgame.",
          "fen": "8/5pk1/6p1/8/8/5K2/6PP/8 w - - 0 1",
          "line": [
            "f3e4"
          ],
          "alt": [
            "f3e3"
          ],
          "hint": "Head toward the middle of the board.",
          "explain": "In an endgame the king is strong. Walk it to the centre before you do anything else."
        },
        {
          "type": "choose",
          "text": "Think about a plan you can always follow, even with nothing to attack.",
          "prompt": "A good plan when you have no direct threats is...",
          "options": [
            "Moving pawns around randomly",
            "Improving your worst piece",
            "Offering a queen trade"
          ],
          "answer": 1,
          "explain": "Find your worst piece and bring it into play. That is a plan you can follow in almost every position."
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        }
      ]
    }
  ]
};
