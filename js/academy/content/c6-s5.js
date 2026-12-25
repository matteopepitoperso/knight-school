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
          "say": "Candidate moves: checks first. Tap where the knight checks.",
          "prompt": "Tap every square where the knight gives check.",
          "text": "Do not play the first move you see. Write down **candidate moves**, two or three real options. Start with the forcing ones: checks.",
          "fen": "4k3/8/8/3N4/8/8/8/4K3 w - - 0 1",
          "targets": [
            "c7",
            "f6"
          ],
          "explain": "From d5 the knight can jump to c7 or f6, and both attack the king on e8. Checks are always candidates.",
          "done": "Yes! From d5 the knight reaches c7 or f6, both hitting the king. Checks are candidates."
        },
        {
          "type": "squares",
          "say": "Next candidates: captures. Tap every black piece White can take.",
          "prompt": "Tap every black piece White can capture.",
          "text": "Next candidates: captures. Look at what you can take.",
          "fen": "r3k3/ppp5/8/3p1n2/4P3/5N2/PP3PPP/R3K3 w - - 0 1",
          "targets": [
            "d5",
            "f5"
          ],
          "explain": "The e4 pawn attacks both d5 and f5. Two captures, two candidates. Now compare them.",
          "done": "Exactly. The e4 pawn attacks both d5 and f5. Two captures, two candidates."
        },
        {
          "type": "move",
          "say": "Compare the two captures and play the better one.",
          "prompt": "Compare the two captures and play the better one.",
          "text": "Winning a pawn is fine, but winning a whole knight is better. Pick the capture that wins the most.",
          "fen": "r3k3/ppp5/8/3p1n2/4P3/5N2/PP3PPP/R3K3 w - - 0 1",
          "line": [
            "e4f5"
          ],
          "hint": "Which piece is worth more, a pawn or a knight?",
          "explain": "exf5 wins a knight for free. After listing candidates and comparing them, the choice is easy.",
          "done": "Spot on. exf5 wins a whole knight, not just a pawn. Compare before you choose."
        },
        {
          "type": "move",
          "say": "A check is a candidate too. Is there a mate?",
          "prompt": "A check is also a candidate. Is it mate?",
          "text": "Always test your forcing candidates first, because the best one can end the game.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
          "line": [
            "d1d8"
          ],
          "hint": "Look at the back rank.",
          "explain": "Rd8 is checkmate: the king is boxed in by its own pawns. A forcing move you did not look for would have been missed.",
          "done": "Beautiful. Rd8 is checkmate: the king is boxed in by its own pawns."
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
          "say": "Checks first! Find the check that wins the rook.",
          "prompt": "Look at your checks first. Which one wins the rook?",
          "fen": "r3k3/pp6/8/3N4/5B2/8/PPP5/4K3 w - - 0 1",
          "line": [
            "d5c7",
            "e8d7",
            "c7a8"
          ],
          "hint": "A knight check that also attacks the rook on a8.",
          "explain": "Do not play the first move you see. List two or three candidates, checks first. Nc7+ forks the king and the rook, so you win the rook next move.",
          "done": "Yes! Nc7+ forks king and rook. Looking at checks before anything else found it."
        }
      ]
    },
    {
      "id": "c6s5l2",
      "title": "Checks, captures, threats",
      "goal": "Search forcing moves in a fixed order",
      "steps": [
        {
          "type": "squares",
          "say": "Order of search: checks, captures, threats. Tap the check.",
          "text": "Use the order **checks, captures, threats**. First, checks: which squares give check right now?",
          "prompt": "Tap the square where the rook can give check.",
          "fen": "4k3/8/8/8/8/8/8/R3K3 w - - 0 1",
          "targets": [
            "a8"
          ],
          "explain": "Only a8 gives check, along the eighth rank. Look for checks first: they leave the opponent very few replies.",
          "done": "Right. Only a8 gives check. Checks leave the opponent very few replies."
        },
        {
          "type": "squares",
          "say": "Next, captures. Tap the black piece that is attacked and loose.",
          "text": "Second, captures: what can you take for free? Look for an attacked piece nobody defends.",
          "prompt": "Tap the black piece that is attacked and undefended.",
          "fen": "2b1k3/8/8/3n4/8/2N5/8/4K3 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "The knight on d5 is attacked by the white knight and no black piece defends it. The bishop on c8 is not attacked.",
          "done": "Yes! The d5 knight is attacked and nobody defends it. The bishop is not attacked."
        },
        {
          "type": "move",
          "say": "Take the free piece.",
          "text": "A free piece beats a clever idea. Take it, after checking it is really free.",
          "prompt": "Take the free piece.",
          "fen": "2b1k3/8/8/3n4/8/2N5/8/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Capture the knight with your knight.",
          "explain": "Nxd5 wins a piece for nothing. Always check for free material before looking for something fancy.",
          "done": "Nice one. Nxd5 wins a piece for nothing. Check for free material first."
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
          "type": "move",
          "say": "Checks first. Is there a check that also wins material?",
          "prompt": "Search checks first. Find a check that wins material.",
          "fen": "r3k3/8/8/8/8/8/8/Q3K3 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "The queen sees the whole a-file.",
          "explain": "Forcing moves limit your opponent's replies, so they are the easiest to calculate and the most likely to win something. Qxa8+ is a check and a capture.",
          "done": "Exactly. Qxa8+ is a check and a capture. Search checks, captures, threats in order."
        }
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
          "say": "What does your opponent want? Tap the knight's target square.",
          "text": "Before you move, ask: what does my opponent want? The knight on d4 has a nasty plan. Which square does it want?",
          "prompt": "Tap the square Black's knight wants to jump to.",
          "fen": "r3k2r/ppp2ppp/8/8/3n4/8/PPP2PPP/R3K2R w KQkq - 0 1",
          "targets": [
            "c2"
          ],
          "explain": "Nxc2+ would fork the king on e1 and the rook on a1. Seeing the opponent's idea is half of defending.",
          "done": "Yes! Nxc2+ would fork the king and the rook. Seeing their idea is half of defending."
        },
        {
          "type": "move",
          "say": "Stop the fork and hit the knight at the same time.",
          "text": "The best answer often stops the threat and attacks something. Here a pawn move does both.",
          "prompt": "Stop the fork with tempo.",
          "fen": "r3k2r/ppp2ppp/8/8/3n4/8/PPP2PPP/R3K2R w KQkq - 0 1",
          "line": [
            "c2c3"
          ],
          "check": "legal",
          "hint": "Move the pawn that is the target and attack the knight.",
          "explain": "c3 removes the c2 target and attacks the knight, so it has to move. The threat is gone and White gained a tempo.",
          "done": "Exactly. c3 removes the target and attacks the knight. You gain a tempo."
        },
        {
          "type": "move",
          "say": "Black to play. White threatens Qxf7 mate. Defend and develop.",
          "text": "Black must stop the mate. The best defences also develop a piece.",
          "prompt": "White threatens Qxf7 mate. Defend with a developing move.",
          "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 4 4",
          "orientation": "b",
          "line": [
            "g8f6"
          ],
          "hint": "A piece that blocks the f-file and develops.",
          "explain": "Nf6 defends f7 by blocking the queen's line and develops a piece. Always look for defences that also help your plan.",
          "done": "Spot on. Nf6 blocks the queen's line and develops a piece."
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
          "type": "squares",
          "say": "Black just pushed ...f4. Tap the white piece it attacks.",
          "prompt": "Black just played ...f4. Tap the white piece it attacks.",
          "fen": "4k3/8/8/8/5p2/4N3/8/4K3 w - - 0 1",
          "targets": [
            "e3"
          ],
          "explain": "Every opponent move changes something. The pawn on f4 attacks the knight on e3. Find the new threat and you will rarely be surprised.",
          "done": "Right. The pawn attacks the knight. After every opponent move, ask what it threatens."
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
          "say": "Blunder check: is anything of mine loose? Tap the hanging piece.",
          "text": "Before every move, run the **blunder check**: is anything of mine attacked and not defended? Find the loose piece.",
          "prompt": "Tap the white piece that is hanging.",
          "fen": "r3k3/8/8/1b6/8/3N4/8/4K3 w - - 0 1",
          "targets": [
            "d3"
          ],
          "explain": "The bishop on b5 attacks the knight on d3, and nothing defends it. If you do not check, you lose a piece.",
          "done": "Yes! The b5 bishop attacks the knight and nothing defends it."
        },
        {
          "type": "squares",
          "say": "Worst case: tap the square where Black mates.",
          "text": "Second part of the check: what is the worst thing my opponent can do after my move? Look for checks and mates.",
          "prompt": "Tap the square where Black threatens mate.",
          "fen": "2r3k1/5ppp/8/8/3N4/8/5PPP/6K1 w - - 0 1",
          "targets": [
            "c1"
          ],
          "explain": "Rc1 would be checkmate: the king is boxed in and nothing can block on the first rank. A blunder check finds it.",
          "done": "Right. Rc1 would be mate: the king is boxed in and nothing can block."
        },
        {
          "type": "move",
          "say": "Make luft so Rc1 is no longer mate.",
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
          "explain": "h3 gives the king a flight square on h2. After Rc1+ Kh2 the game goes on.",
          "done": "Nice one. h3 gives the king h2. After Rc1+ Kh2 the game goes on."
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
          "type": "squares",
          "say": "Scan before you move: tap the white piece that is hanging.",
          "prompt": "Run the blunder check. Tap the hanging white piece.",
          "fen": "4rk2/8/8/8/8/4B3/8/3K4 w - - 0 1",
          "targets": [
            "e3"
          ],
          "explain": "Run the blunder check before every move, even in a won position. Most games below master level are decided by blunders, not by brilliance.",
          "done": "Spot on. The rook attacks it and nothing defends it. Run this check before every move."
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
          "say": "Judge structure first. Tap White's isolated pawns.",
          "prompt": "Tap White's isolated pawns.",
          "text": "To judge a position, check four things: **material**, **king safety**, **piece activity** and **pawn structure**. Start with structure: which white pawns are isolated?",
          "fen": "4k3/pp3ppp/8/8/8/8/P1P2PPP/4K3 w - - 0 1",
          "targets": [
            "a2",
            "c2"
          ],
          "explain": "The a2 and c2 pawns have no pawn on a neighbouring file. A structure weakness counts against White.",
          "done": "Right. a2 and c2 have no pawn on a neighbouring file. Weaknesses count against White."
        },
        {
          "type": "squares",
          "say": "Now activity. Tap the more active rook.",
          "prompt": "Tap the more active rook.",
          "text": "Now activity. A rook on an open file beats a rook stuck behind its own pawn.",
          "fen": "3r2k1/pp3ppp/8/8/8/8/PP3PPP/R5K1 w - - 0 1",
          "targets": [
            "d8"
          ],
          "explain": "The black rook owns the open d-file. The white rook on a1 is shut in by its own pawns, so Black is more active.",
          "orientation": "b",
          "done": "Yes! The black rook owns the open d-file. White's rook is shut in."
        },
        {
          "type": "squares",
          "say": "Tap White's passed pawn.",
          "prompt": "Tap White's passed pawn.",
          "text": "A passed pawn is a long-term asset on your side of the evaluation.",
          "fen": "6k1/p4pp1/7p/8/3P4/8/P4PPP/6K1 w - - 0 1",
          "targets": [
            "d4"
          ],
          "explain": "No black pawn can stop d4 on the c, d or e files. That is a point for White in the evaluation.",
          "done": "Exactly. No black pawn can stop d4. That is a point for White."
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
          "type": "move",
          "say": "White's rook is idle. Make a plan: put it on an open file.",
          "prompt": "Make a plan: activate the idle rook.",
          "fen": "3r2k1/pp3ppp/8/8/8/8/PP3PPP/R5K1 w - - 0 1",
          "line": [
            "a1e1"
          ],
          "alt": [
            "a1c1"
          ],
          "hint": "Which files have no pawns?",
          "explain": "A plan should answer the main feature of the position: your weakest piece, their weakest pawn or an open file. Here the idle rook belongs on an open file.",
          "done": "Nice one. A plan should answer the main feature of the position: here, the idle rook."
        }
      ]
    },
    {
      "id": "c6s5l6",
      "title": "Test: the thinking process",
      "goal": "Run the whole process on fresh positions",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the hanging piece.",
          "text": "Blunder check: is any piece attacked and not defended?",
          "prompt": "Tap the hanging piece.",
          "fen": "r3k3/8/8/8/4b3/8/4R3/4K3 b - - 0 1",
          "orientation": "b",
          "targets": [
            "e4"
          ],
          "explain": "The bishop on e4 is attacked by the rook on e2 and not defended. Black has to move it or defend it.",
          "done": "Right. The rook on e2 attacks the bishop and nothing defends it."
        },
        {
          "type": "squares",
          "say": "What does the knight want? Tap the white piece it attacks.",
          "text": "Ask what your opponent wants. Which of your pieces does the knight attack?",
          "prompt": "Tap the white piece Black's knight attacks.",
          "fen": "4k3/8/8/8/3n4/8/2R5/4K3 w - - 0 1",
          "targets": [
            "c2"
          ],
          "explain": "The knight on d4 attacks c2, and nothing defends the rook there. White must move it or defend it, so ask what the opponent wants before you move.",
          "done": "Yes! The knight hits c2 and nothing defends the rook. Read your opponent first."
        },
        {
          "type": "move",
          "say": "Checks come first. Give mate in one.",
          "text": "Checks come first among candidate moves. Is there a mate?",
          "prompt": "Give mate in one.",
          "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
          "line": [
            "a1a8"
          ],
          "hint": "Check the back rank.",
          "explain": "Ra8 is checkmate. A forcing check is always the first candidate.",
          "done": "Beautiful. Ra8 is checkmate. A forcing check is always the first candidate."
        },
        {
          "type": "move",
          "say": "Take the free queen.",
          "text": "Free material first, but make sure it is really free.",
          "prompt": "Take the free queen, after checking it is safe.",
          "fen": "4k3/8/8/3q4/8/2N5/8/4K3 w - - 0 1",
          "line": [
            "c3d5"
          ],
          "hint": "Which piece does the knight attack?",
          "explain": "Nxd5 wins the queen for nothing. Free material first, always.",
          "done": "Spot on. Nxd5 wins the queen for nothing. Free material first."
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
      ]
    }
  ]
};
