// Chapter 6, section 5: The thinking process.
export default {
  "id": "c6s5",
  "title": "The thinking process",
  "blurb": "A method for every move.",
  "lessons": [
    {
      "id": "c6s5l1",
      "title": "Candidate moves",
      "goal": "List a few moves before you choose one",
      "steps": [
        {
          "type": "squares",
          "prompt": "Tap every square where the knight gives check.",
          "text": "Do not play the first move you see. Write down **candidate moves**, two or three real options. Start with the forcing ones: checks.",
          "fen": "4k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
          "targets": [
            "c7",
            "f6"
          ],
          "explain": "From d5 the knight can jump to c7 or f6, and both attack the king on e8. Checks are always candidates."
        },
        {
          "type": "squares",
          "prompt": "Tap every black piece White can capture.",
          "text": "Next candidates: captures. Look at what you can take.",
          "fen": "r3k3/ppp5/8/3p1n2/4P3/5N2/PP3PPP/R3K3 w - - 0 1",
          "targets": [
            "d5",
            "f5"
          ],
          "explain": "The e4 pawn attacks both d5 and f5. Two captures, two candidates. Now compare them."
        },
        {
          "type": "move",
          "prompt": "Compare the two captures and play the better one.",
          "text": "Winning a pawn is fine, but winning a whole knight is better. Pick the capture that wins the most.",
          "fen": "r3k3/ppp5/8/3p1n2/4P3/5N2/PP3PPP/R3K3 w - - 0 1",
          "line": [
            "e4f5"
          ],
          "hint": "Which piece is worth more, a pawn or a knight?",
          "explain": "exf5 wins a knight for free. After listing candidates and comparing them, the choice is easy."
        },
        {
          "type": "move",
          "prompt": "A check is also a candidate. Is it mate?",
          "text": "Always test your forcing candidates first, because the best one can end the game.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Look at the back rank.",
          "explain": "Rd8 is checkmate: the king is boxed in by its own pawns. A forcing move you did not look for would have been missed."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "choose",
          "prompt": "How many candidate moves should you look at before playing?",
          "text": "A simple habit of strong players.",
          "fen": "4k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
          "options": [
            "At least two or three",
            "Only the first one you see",
            "All of them, every time"
          ],
          "answer": 0,
          "explain": "Two or three real candidates is enough. The first move that comes to mind is often not the best one."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s5l2",
      "title": "Checks, captures, threats",
      "goal": "Search forcing moves in a fixed order",
      "steps": [
        {
          "type": "squares",
          "text": "Use the order **checks, captures, threats**. First, checks: which squares give check right now?",
          "prompt": "Tap the square where the rook can give check.",
          "fen": "4k3/8/8/8/8/8/8/R3K3 w - - 0 1",
          "targets": [
            "a8"
          ],
          "explain": "Only a8 gives check, along the eighth rank. Look for checks first: they leave the opponent very few replies."
        },
        {
          "type": "squares",
          "text": "Second, captures: what can you take for free? Look for an attacked piece nobody defends.",
          "prompt": "Tap the black piece that is attacked and undefended.",
          "fen": "2b1k3/8/8/3n4/8/2N5/8/4K3 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "The knight on d5 is attacked by the white knight and no black piece defends it. The bishop on c8 is not attacked."
        },
        {
          "type": "move",
          "text": "A free piece beats a clever idea. Take it, after checking it is really free.",
          "prompt": "Take the free piece.",
          "fen": "2b1k3/8/8/3n4/8/2N5/8/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Capture the knight with your knight.",
          "explain": "Nxd5 wins a piece for nothing. Always check for free material before looking for something fancy."
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "text": "Forcing moves narrow the position fastest.",
          "prompt": "In which order do you search for a good move?",
          "fen": "2b1k3/8/8/3n4/8/2N5/8/4K3 w - - 0 1",
          "options": [
            "Quiet moves, then captures, then checks",
            "Checks, captures, threats",
            "Pawn moves first"
          ],
          "answer": 1,
          "explain": "Forcing moves limit your opponent's replies, so they are the easiest to calculate and the most likely to win something."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s5l3",
      "title": "What does my opponent want?",
      "goal": "Find your opponent's threat before you move",
      "themes": [
        "fork"
      ],
      "steps": [
        {
          "type": "squares",
          "text": "Before you move, ask: what does my opponent want? The knight on d4 has a nasty plan. Which square does it want?",
          "prompt": "Tap the square Black's knight wants to jump to.",
          "fen": "r3k2r/ppp2ppp/8/8/3n4/2N5/PPP2PPP/R3K2R w KQkq - 0 1",
          "targets": [
            "c2"
          ],
          "explain": "Nxc2+ would fork the king on e1 and the rook on a1. Seeing the opponent's idea is half of defending."
        },
        {
          "type": "move",
          "text": "The best answer often stops the threat and saves a piece. Here castling or moving the rook does both.",
          "prompt": "Stop the fork. Save the king and rook.",
          "fen": "r3k2r/ppp2ppp/8/8/3n4/2N5/PPP2PPP/R3K2R w KQkq - 0 1",
          "line": [
            "e1c1"
          ],
          "hint": "Castle queenside, or move the a1 rook.",
          "explain": "O-O-O moves the king and rook off the fork squares, so Nc2 is no longer a fork. Rc1 does the same: after Nc2+ the rook takes the knight. Pushing c3 fails, because Nc2+ still forks the king and the rook.",
          "alt": [
            "a1c1"
          ]
        },
        {
          "type": "move",
          "text": "Black must stop the mate. The best defences also develop a piece.",
          "prompt": "White threatens Qxf7 mate. Defend with a developing move.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 4 4",
          "orientation": "b",
          "line": [
            "g8f6"
          ],
          "hint": "A piece that blocks the f-file and develops.",
          "explain": "Nf6 defends f7 by blocking the queen's line and develops a piece. Always look for defences that also help your plan."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "trappedPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "text": "Part of every move is reading what your opponent just did.",
          "prompt": "What should you check right after your opponent moves?",
          "fen": "r3k2r/ppp2ppp/8/8/3n4/2N5/PPP2PPP/R3K2R w KQkq - 0 1",
          "options": [
            "How many pawns are left",
            "Whether it is time to resign",
            "What threat did the last move create?"
          ],
          "answer": 2,
          "explain": "Every opponent's move changes something. Find the new threat, and you will rarely be surprised."
        }
      ]
    },
    {
      "id": "c6s5l4",
      "title": "The blunder check",
      "goal": "Check your move is safe before you play it",
      "themes": [
        "hangingPiece"
      ],
      "steps": [
        {
          "type": "squares",
          "text": "Before every move, run the **blunder check**: is anything of mine attacked and not defended? Find the loose piece.",
          "prompt": "Tap the white piece that is hanging.",
          "fen": "r3k3/8/8/1b6/8/3N4/8/4K3 w - - 0 1",
          "targets": [
            "d3"
          ],
          "explain": "The bishop on b5 attacks the knight on d3, and nothing defends it. If you do not check, you lose a piece."
        },
        {
          "type": "squares",
          "text": "Second part of the check: what is the worst thing my opponent can do after my move? Look for checks and mates.",
          "prompt": "Tap the square where Black threatens mate.",
          "fen": "2r3k1/5ppp/8/8/3N4/8/5PPP/6K1 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "Rc1 would be checkmate: the king is boxed in and nothing can block on the first rank. A blunder check finds it."
        },
        {
          "type": "move",
          "text": "Fix the weakness before it becomes a loss. Give the king a flight square.",
          "prompt": "Make luft so that Rc1 is no longer mate.",
          "fen": "2r3k1/5ppp/8/8/3N4/8/5PPP/6K1 w - - 0 1",
          "line": [
            "h2h3"
          ],
          "alt": [
            "g2g3"
          ],
          "hint": "A pawn move next to the king.",
          "explain": "h3 gives the king a flight square on h2. After Rc1+ Kh2 the game goes on."
        },
        {
          "type": "puzzles",
          "theme": "hangingPiece",
          "count": 2,
          "minRating": 900,
          "maxRating": 1300
        },
        {
          "type": "puzzles",
          "theme": "discoveredAttack",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "text": "A habit worth more than any opening.",
          "prompt": "When do you run the blunder check?",
          "fen": "r3k3/8/8/1b6/8/3N4/8/4K3 w - - 0 1",
          "options": [
            "Before every single move",
            "Only in lost positions",
            "Only when you are short of time"
          ],
          "answer": 0,
          "explain": "Every move, even in a won position. Most games below master level are decided by blunders, not by brilliance."
        }
      ]
    },
    {
      "id": "c6s5l5",
      "title": "Evaluating a position",
      "goal": "Weigh material, king, activity and structure",
      "steps": [
        {
          "type": "squares",
          "prompt": "Tap White's isolated pawns.",
          "text": "To judge a position, check four things: **material**, **king safety**, **piece activity** and **pawn structure**. Start with structure: which white pawns are isolated?",
          "fen": "4k3/pp3ppp/8/8/8/8/P1P2PPP/4K3 w - - 0 1",
          "targets": [
            "a2",
            "c2"
          ],
          "explain": "The a2 and c2 pawns have no pawn on a neighbouring file. A structure weakness counts against White."
        },
        {
          "type": "squares",
          "prompt": "Tap the more active rook.",
          "text": "Now activity. A rook on an open file beats a rook stuck behind its own pawn.",
          "fen": "3r2k1/pp3ppp/8/8/8/8/PP3PPP/R5K1 w - - 0 1",
          "targets": [
            "d8"
          ],
          "explain": "The black rook owns the open d-file. The white rook on a1 is shut in by its own pawns, so Black is more active.",
          "orientation": "b"
        },
        {
          "type": "squares",
          "prompt": "Tap White's passed pawn.",
          "text": "A passed pawn is a long-term asset on your side of the evaluation.",
          "fen": "6k1/p4pp1/7p/8/3P4/8/P4PPP/6K1 w - - 0 1",
          "targets": [
            "d4"
          ],
          "explain": "No black pawn can stop d4 on the c, d or e files. That is a point for White in the evaluation."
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
          "theme": "skewer",
          "count": 2,
          "minRating": 900,
          "maxRating": 1400
        },
        {
          "type": "choose",
          "prompt": "You see two plans. How do you choose between them?",
          "text": "Evaluate each plan the same way, then compare.",
          "fen": "3r2k1/pp3ppp/8/8/8/8/PP3PPP/R5K1 w - - 0 1",
          "options": [
            "Pick the flashiest",
            "The one that fixes a weakness or uses an asset",
            "Toss a coin"
          ],
          "answer": 1,
          "explain": "A plan should answer the main feature of the position: your weakest piece, their weakest pawn, or an open file."
        }
      ],
      "themes": [
        "middlegame"
      ]
    },
    {
      "id": "c6s5l6",
      "title": "Test: the thinking process",
      "goal": "Run the whole process on fresh positions",
      "steps": [
        {
          "type": "squares",
          "text": "Blunder check: is any piece attacked and not defended?",
          "prompt": "Tap the hanging piece.",
          "fen": "r3k3/8/8/8/4b3/8/4R3/4K3 b - - 0 1",
          "orientation": "b",
          "targets": [
            "e4"
          ],
          "explain": "The bishop on e4 is attacked by the rook on e2 and not defended. Black has to move it or defend it."
        },
        {
          "type": "squares",
          "text": "Ask what your opponent wants. Which of your pieces does the knight attack?",
          "prompt": "Tap the white piece Black's knight attacks.",
          "fen": "4k3/8/8/8/3n4/8/2R5/4K3 w - - 0 1",
          "targets": [
            "c2"
          ],
          "explain": "The knight on d4 attacks c2, and nothing defends the rook there. White must move it or defend it, so ask what the opponent wants before you move."
        },
        {
          "type": "move",
          "text": "Checks come first among candidate moves. Is there a mate?",
          "prompt": "Give mate in one.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check the back rank.",
          "explain": "Ra8 is checkmate. A forcing check is always the first candidate."
        },
        {
          "type": "move",
          "text": "Free material first, but make sure it is really free.",
          "prompt": "Take the free queen, after checking it is safe.",
          "fen": "4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Which piece does the knight attack?",
          "explain": "Nxd5 wins the queen for nothing. Free material first, always."
        },
        {
          "type": "puzzles",
          "theme": "mateIn2",
          "count": 2,
          "minRating": 900,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "fork",
          "count": 2,
          "minRating": 900,
          "maxRating": 1500
        },
        {
          "type": "puzzles",
          "theme": "pin",
          "count": 2,
          "minRating": 900,
          "maxRating": 1500
        }
      ],
      "themes": [
        "middlegame"
      ]
    }
  ]
};
