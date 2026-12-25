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
          "say": "Active pieces control many squares. Tap what the knight attacks.",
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
          "explain": "A knight in the centre attacks eight squares. That is what an active piece looks like.",
          "done": "Yes! A knight in the centre attacks eight squares. That is an active piece."
        },
        {
          "type": "squares",
          "say": "Same knight, now in the corner. Tap every square it attacks.",
          "text": "Same piece, new home. Count what it controls now.",
          "prompt": "Now tap every square the knight in the corner attacks.",
          "fen": "4k3/8/8/8/8/8/8/N3K3 w - - 0 1",
          "orientation": "b",
          "targets": [
            "b3",
            "c2"
          ],
          "rule": "attacks:a1",
          "explain": "Only two squares. It is the same piece, but on a1 it hardly does anything.",
          "done": "Only two squares. Same piece, but in the corner it hardly does anything."
        },
        {
          "type": "squares",
          "say": "Tap the white bishop that is more active.",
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
          },
          "done": "Spot on. The c4 bishop has an open diagonal. The c1 bishop is shut in by its own pawns."
        },
        {
          "type": "squares",
          "say": "Rooks love open files. Tap the white rook that is doing more.",
          "prompt": "Tap the white rook that is doing more.",
          "fen": "6k1/pp3ppp/8/8/8/8/PP3PPP/R2R2K1 w - - 0 1",
          "targets": [
            "d1"
          ],
          "explain": "The d-file is open, so the rook on d1 can go all the way up. The rook on a1 is stuck behind its own a2 pawn.",
          "done": "Exactly. The d-file is open, so that rook runs up it. The a1 rook is boxed in."
        },
        {
          "type": "move",
          "say": "Develop the bishop: bring it out to an active diagonal.",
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
          "explain": "Bc4 and Bb5 both bring the bishop out onto an open diagonal where it presses on the black position.",
          "done": "Nice one. Bc4 and Bb5 both put the bishop on an open diagonal aimed at Black."
        },
        {
          "type": "move",
          "say": "A knight on the rim is dim. Bring it toward the centre.",
          "text": "A knight on the rim is dim. Move it toward the middle.",
          "prompt": "This knight is on the edge. Bring it to a useful square.",
          "fen": "4k3/p4ppp/2p5/8/8/N7/PP3PPP/4K3 w - - 0 1",
          "line": [
            "a3c4"
          ],
          "check": "legal",
          "hint": "Look for a square in the middle where it cannot be chased away.",
          "explain": "On c4 the knight stands near the centre, covers e5, d6 and b6, and no black pawn can kick it. 'A knight on the rim is dim.'",
          "done": "Yes! On c4 the knight eyes e5, d6 and b6, and no pawn can chase it away."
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
          "say": "Centre squares give pieces most power. Tap the four of them.",
          "text": "From the centre a piece reaches both wings, so it can switch from attack to defence in one move. Centralising means putting pieces on or near d4, e4, d5 and e5. Tap the four squares.",
          "prompt": "Tap the four central squares.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d4",
            "e4",
            "d5",
            "e5"
          ],
          "explain": "d4, e4, d5 and e5 are the heart of the board. Pieces placed here control the most squares.",
          "done": "Exactly. d4, e4, d5 and e5 are the centre. From there a piece reaches both wings."
        },
        {
          "type": "move",
          "say": "Develop a knight toward the centre.",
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
          "explain": "Nf3 puts the knight next to the centre, where it attacks e5 and controls d4.",
          "done": "Nice one. Nf3 attacks e5 and controls d4."
        },
        {
          "type": "move",
          "say": "This corner knight sees only two squares. Bring it out.",
          "prompt": "Bring the corner knight out toward the centre.",
          "fen": "4k3/8/8/8/8/8/8/4K2N w - - 0 1",
          "line": [
            "h1g3"
          ],
          "alt": [
            "h1f2"
          ],
          "hint": "It can only go to f2 or g3.",
          "explain": "From h1 the knight attacks only f2 and g3. A knight loses about three quarters of its power in the corner, so it should head for the centre.",
          "done": "Yes! From h1 it had just f2 and g3. In the corner a knight loses most of its power."
        },
        {
          "type": "move",
          "say": "Put the knight on a central square no black pawn can attack.",
          "text": "A central square that no enemy pawn can attack is ideal for a knight. Find it.",
          "prompt": "Put the knight on the strongest central square.",
          "fen": "r2q1rk1/pp3ppp/2p5/8/8/5N2/PPP2PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "f3e5"
          ],
          "check": "legal",
          "hint": "Which central square can no black pawn attack?",
          "explain": "On e5 the knight is in the middle, attacks d7, f7 and c6, and black has no pawn on d6 or f6 to kick it away.",
          "done": "Spot on. On e5 the knight hits d7, f7 and c6, and nothing can kick it away."
        },
        {
          "type": "move",
          "say": "Few pieces left, so the king can fight. Centralise it.",
          "text": "With few pieces left, the king stops hiding and starts fighting.",
          "prompt": "In the endgame the king is a fighting piece. Centralise it.",
          "fen": "8/pp3kpp/2p5/8/8/5K2/PP4PP/8 w - - 0 1",
          "line": [
            "f3e4"
          ],
          "hint": "Walk toward the middle of the board.",
          "explain": "With few pieces left the king is safe and strong. From e4 it helps both the queenside and kingside pawns.",
          "done": "That's it. In the endgame the king is safe and strong. From e4 it helps both wings."
        },
        {
          "type": "move",
          "say": "Rook to the open file, as high as it can go.",
          "text": "A rook wants an open file, and best of all the seventh rank.",
          "prompt": "Put the rook on the open file, as high as it can go.",
          "fen": "4k3/pp3ppp/8/8/8/8/PP3PPP/3RK3 w - - 0 1",
          "line": [
            "d1d7"
          ],
          "check": "legal",
          "hint": "A rook is active on an open file, and best of all on the seventh rank.",
          "explain": "Rd7 lands on the open d-file and the seventh rank, attacking b7 and f7. A rook should always look for open lines.",
          "done": "Beautiful. Rd7 sits on the open file and the seventh rank, hitting b7 and f7."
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
          "say": "Find your worst piece. Tap the white piece that does the least.",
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
          },
          "done": "Right. A knight on the edge attacks very few squares. It needs a better home."
        },
        {
          "type": "squares",
          "say": "Before you improve it, tap every square the a3 knight can go to.",
          "text": "Before you improve a piece, list where it can go.",
          "prompt": "Tap every square the a3 knight can legally move to.",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 w - - 0 8",
          "targets": [
            "b1",
            "b5",
            "c4"
          ],
          "rule": "moves:a3",
          "explain": "b1, b5 and c4 are free. c2 is taken by its own pawn. Choosing among these is how you improve the worst piece.",
          "done": "Yes! b1, b5 and c4 are free. Choosing among them is how you improve your worst piece."
        },
        {
          "type": "squares",
          "say": "Black has two pieces still at home. Tap them both.",
          "prompt": "Tap the two black pieces still at home.",
          "fen": "r1bq1rk1/pp3ppp/2nbpn2/2pp4/8/N2P1NP1/PPP1PPBP/R1BQ1RK1 b - - 0 8",
          "targets": [
            "a8",
            "c8"
          ],
          "explain": "The pieces on a8 and c8 are Black's least active, so they are the worst. Bringing them into play first, for example with b6 and Bb7, is the best plan.",
          "done": "Exactly. The rook on a8 and bishop on c8 are Black's worst. Bring them into play first."
        },
        {
          "type": "move",
          "say": "Reroute the rim knight to a strong square.",
          "text": "Improve the worst piece: reroute it toward the centre.",
          "prompt": "Reroute the bad knight to a strong square.",
          "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/N4N2/PPPP1PPP/R1BQKB1R w KQkq - 0 5",
          "line": [
            "a3c4"
          ],
          "check": "legal",
          "hint": "One jump brings the knight from the rim toward the centre.",
          "explain": "On c4 the knight eyes the centre (e5, d6, b6) and is no longer on the edge. Notice that no black pawn can attack it there.",
          "done": "Nice one. On c4 the knight eyes the centre and no black pawn can attack it."
        },
        {
          "type": "move",
          "say": "Bring the idle rook to the open file.",
          "text": "A rook on a1 hides at home. Put it on the open file.",
          "prompt": "Bring the idle rook to the open file.",
          "fen": "4k3/pp3ppp/8/8/8/8/P4PPP/R3K3 w - - 0 1",
          "line": [
            "a1d1"
          ],
          "check": "legal",
          "hint": "Which file would you like your rook on?",
          "explain": "A rook belongs on an open or half-open file. The d-file is open, so Rd1 brings the idle rook into play.",
          "done": "Yes! A rook belongs on an open file. The d-file is open, so Rd1 puts it to work."
        },
        {
          "type": "move",
          "say": "The bishop on c1 is still at home. Activate it.",
          "text": "Bring the last idle piece into the game.",
          "prompt": "The bishop on c1 is still at home. Activate it.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/3P1N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
          "line": [
            "c1g5"
          ],
          "check": "legal",
          "hint": "The diagonal c1-h6 is open now that the d-pawn moved.",
          "explain": "With the d-pawn out of the way the bishop can leave c1. Bg5 pins the f6 knight against the queen and puts the worst piece to work.",
          "done": "Spot on. Bg5 pins the knight to the queen and puts your worst piece to work."
        }
      ]
    },
    {
      "id": "c6s1l4",
      "title": "Trade bad for good",
      "goal": "Swap your passive pieces for their strong ones",
      "steps": [
        {
          "type": "squares",
          "say": "Trade passive for active. First tap your passive knight.",
          "prompt": "Tap your passive knight, the one hiding at home.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "targets": [
            "d2"
          ],
          "explain": "Trade your passive pieces for your opponent's active ones. The knight on d2 is passive, the knight on e4 is Black's best piece.",
          "done": "Right. The d2 knight is hiding at home. Trade it for Black's strong piece."
        },
        {
          "type": "squares",
          "say": "Now tap the black piece you would most like to trade.",
          "text": "Trade your passive pieces for their active ones. Which is their best piece?",
          "prompt": "Tap the black piece White would most like to trade.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "targets": [
            "e4"
          ],
          "explain": "The knight on e4 is black's best piece: central, safe and annoying. Removing it is worth a lot.",
          "done": "Yes! The e4 knight is central, safe and annoying. Removing it is worth a lot."
        },
        {
          "type": "move",
          "say": "Trade your passive knight for the strong one.",
          "text": "Capture the strong knight with your passive one: you remove Black's best piece and keep your structure.",
          "prompt": "Trade your passive knight for the strong one.",
          "fen": "4k3/pp3ppp/2p5/3p4/3Pn3/2P5/PP1N1PPP/4K3 w - - 0 1",
          "line": [
            "d2e4"
          ],
          "check": "legal",
          "hint": "Capture the piece that is doing the most for Black.",
          "explain": "Nxe4 removes black's best piece. Black recaptures with the d-pawn, and White's remaining pieces are no worse.",
          "done": "Exactly. Nxe4 removes Black's best piece, and White's remaining pieces are fine."
        },
        {
          "type": "move",
          "say": "White is cramped. Free the game with the c4 pawn trade.",
          "prompt": "White is cramped. Offer a pawn trade to free the game.",
          "fen": "r2q1rk1/pp3ppp/2pb1n2/3p4/3P4/2P1PN2/PP1B1PPP/R2Q1RK1 w - - 0 1",
          "line": [
            "c3c4"
          ],
          "hint": "A pawn move that challenges the d5 pawn.",
          "explain": "When you have less space, every trade gives your remaining pieces more room. c4 challenges d5 and opens lines for White's cramped pieces.",
          "done": "Right. When you are cramped, trades give your pieces room. c4 challenges d5."
        },
        {
          "type": "squares",
          "say": "White feels cramped. Tap its least active piece.",
          "text": "When cramped, trades help. First find the piece that does least.",
          "prompt": "White feels cramped. Tap White's least active piece.",
          "fen": "r2q1rk1/pp3ppp/2pb1n2/3p4/3P4/2P1PN2/PP1B1PPP/R2Q1RK1 w - - 0 1",
          "targets": [
            "d2"
          ],
          "explain": "The bishop on d2 is blocked by its own pawns on c3 and e3. Trading it, or the knight that blocks it, would free White's game.",
          "done": "Spot on. The d2 bishop is blocked by its own pawns on c3 and e3."
        },
        {
          "type": "move",
          "say": "Trade your knight for Black's centralised knight.",
          "text": "Now do it: swap your passive knight for the strong one.",
          "prompt": "Trade your knight for black's centralised knight.",
          "fen": "4k3/pp3ppp/8/3n4/8/2N2P2/PP4PP/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "check": "legal",
          "hint": "Capture the knight on d5.",
          "explain": "Nxd5 trades a piece for an equally active piece, and White's structure stays intact.",
          "done": "Nice one. Nxd5 swaps for an equally active piece and White's structure stays intact."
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
          "say": "Every move is time. Open with a centre pawn.",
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
          "explain": "A centre pawn claims space and opens lines for your pieces. It is a move with a purpose, so no tempo is wasted.",
          "done": "Yes! A centre pawn claims space and opens lines. No tempo wasted."
        },
        {
          "type": "move",
          "say": "Develop a new piece. Do not move the f3 knight again.",
          "prompt": "Develop a new piece. Do not move a developed piece again.",
          "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
          "line": [
            "b1c3"
          ],
          "alt": [
            "d2d3"
          ],
          "hint": "Bring out the knight on b1.",
          "explain": "Every move should add something new. Developing another piece, or castling, uses your time well. Moving a developed piece again, or pushing a flank pawn, wastes it.",
          "done": "Nice one. A fresh piece in play beats moving a developed one twice."
        },
        {
          "type": "move",
          "say": "Develop a piece with a threat. That wins a tempo.",
          "text": "A tempo is one move of time. Develop with a threat and the opponent must answer.",
          "prompt": "Develop a piece and attack at once (gain a tempo).",
          "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
          "line": [
            "g1f3"
          ],
          "hint": "A knight move that develops and attacks e5.",
          "explain": "Nf3 develops a piece and attacks the e5 pawn at the same time. Developing with a threat forces the opponent to respond, so you gain a tempo.",
          "done": "Exactly. Nf3 develops and attacks e5, so Black must answer."
        },
        {
          "type": "move",
          "say": "Black's queen came out early. Open the centre and hit it.",
          "text": "Chase an early queen with developing moves and you gain tempo after tempo.",
          "prompt": "Black's queen came out early. Open the centre and attack it with tempo.",
          "fen": "rnb1kbnr/pppp1ppp/5q2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
          "line": [
            "d2d4"
          ],
          "check": "legal",
          "hint": "A pawn move that threatens to open lines against the queen.",
          "explain": "d4 attacks the e5 pawn. If Black takes, Nxd4 develops with a threat on the queen. Chasing a queen with developing moves gains tempo after tempo.",
          "done": "Yes! d4 attacks e5. If Black takes, Nxd4 develops with a threat on the queen."
        },
        {
          "type": "move",
          "say": "Develop the king's knight toward the centre.",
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
          "explain": "Nf3 develops a piece, controls e5 and prepares castling. Every move should develop something.",
          "done": "Right. Nf3 develops a piece, controls e5 and prepares castling."
        },
        {
          "type": "move",
          "say": "Castle: the king is safe and the rook develops in one move.",
          "text": "Castling is the cheapest tempo: king safe and rook developed in one move.",
          "prompt": "Finish development: make the king safe and bring a rook toward the centre.",
          "fen": "r1bqk2r/ppppbppp/2n2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 2 5",
          "line": [
            "e1g1"
          ],
          "check": "legal",
          "hint": "One move does both jobs.",
          "explain": "Castling tucks the king behind its pawns and puts the rook on f1 in a single move. That is a tempo well spent.",
          "done": "Spot on. One move tucks the king away and puts the rook on f1. A tempo well spent."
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
          "say": "Take the open file with the rook, as high as it goes.",
          "text": "The d-file is open. Put the rook where it hurts most.",
          "prompt": "Take the open file with the rook.",
          "fen": "r4rk1/pp3ppp/8/8/8/8/PP3PPP/3R1RK1 w - - 0 1",
          "line": [
            "d1d7"
          ],
          "check": "legal",
          "hint": "Which file is open, and which rank is best for a rook?",
          "explain": "Rd7 puts the rook on the open file and the seventh rank. It attacks b7 and f7 and ties black's pieces to defence.",
          "done": "That's it. Rd7 hits b7 and f7 and ties Black down."
        },
        {
          "type": "squares",
          "say": "Tap the black piece that is placed worst.",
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
          },
          "done": "Right. The c8 bishop is blocked by its own pawn on e6. Improve it first."
        },
        {
          "type": "squares",
          "say": "Tap the black piece the knight on e4 attacks.",
          "text": "Count which black pieces stand on the squares the knight on e4 attacks.",
          "prompt": "Tap the black piece the knight on e4 attacks.",
          "fen": "4k3/8/2p2n2/8/4N3/8/8/4K3 w - - 0 1",
          "targets": [
            "f6"
          ],
          "explain": "From e4 the knight attacks c5, c3, d6, d2, f6, f2, g5 and g3. Only the black knight on f6 stands on one of them, so a trade is on offer.",
          "done": "Exactly. Only the f6 knight stands on a square the knight hits, so a trade is on offer."
        },
        {
          "type": "move",
          "say": "Few pieces left. Centralise the king.",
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
          "explain": "In an endgame the king is strong. Walk it to the centre before you do anything else.",
          "done": "Yes! In an endgame the king is strong. Walk it to the centre first."
        },
        {
          "type": "move",
          "say": "No threats? Improve your worst piece. Bring the knight in.",
          "prompt": "No threats? Improve your worst piece.",
          "fen": "4k3/pp3ppp/2p5/8/8/7N/PP3PP1/4K3 w - - 0 1",
          "line": [
            "h3f4"
          ],
          "alt": [
            "h3g5"
          ],
          "hint": "The knight sits on the edge. Bring it toward the middle.",
          "explain": "With nothing to attack, find your worst piece and improve it. The knight on h3 is on the rim, so Nf4 brings it into play.",
          "done": "Rd7 sits on the open file and the seventh rank, hitting b7 and f7."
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
