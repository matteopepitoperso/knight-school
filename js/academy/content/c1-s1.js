// Chapter 1, section 1: The board. Learn by doing: text sits on the step the learner must do.
export default {
  "id": "c1s1",
  "title": "The board",
  "blurb": "64 squares, and a name for each one.",
  "lessons": [
    {
      "id": "c1s1l1",
      "title": "Meet the board",
      "goal": "Know the board, the armies and who starts",
      "steps": [
        {
          "type": "squares",
          "say": "Tap the white king. White is the army at the bottom.",
          "prompt": "Tap the white king.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "e1"
          ],
          "explain": "The white king starts on e1, next to his queen on d1.",
          "text": "Chess is played on 8 by 8 squares, 64 in all, light and dark. Each player has 16 pieces and White starts at the bottom. Begin with the most important piece: find the white king.",
          "done": "Yes! The white king starts on e1, right beside his queen on d1."
        },
        {
          "type": "squares",
          "say": "The board has four corners. Tap them all.",
          "prompt": "Tap the four corner squares.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a1",
            "a8",
            "h1",
            "h8"
          ],
          "explain": "The corners are a1, a8, h1 and h8. That is where the rooks start.",
          "text": "The board has 4 corners. Tap them all.",
          "done": "Exactly. The corners are a1, a8, h1 and h8. That is where the rooks start."
        },
        {
          "type": "squares",
          "say": "Each side has two knights. Tap both white ones.",
          "prompt": "Tap both white knights.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "b1",
            "g1"
          ],
          "explain": "The knights stand next to the rooks, on b1 and g1.",
          "text": "White has 2 knights, 2 bishops, 2 rooks, 1 queen, 1 king and 8 pawns. Find the knights.",
          "done": "Nice one. The knights stand next to the rooks, on b1 and g1."
        },
        {
          "type": "squares",
          "say": "Tap all eight white pawns.",
          "prompt": "Tap all eight white pawns.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "a2",
            "b2",
            "c2",
            "d2",
            "e2",
            "f2",
            "g2",
            "h2"
          ],
          "explain": "White's pawns fill the whole 2nd rank, from a2 to h2. Eight pawns in a row.",
          "text": "The pawns stand in front of the other pieces.",
          "done": "Spot on. Eight pawns fill the whole 2nd row, from a2 to h2."
        },
        {
          "type": "squares",
          "say": "The board is flipped. Tap the black king.",
          "prompt": "Tap the black king.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "e8"
          ],
          "explain": "The black king starts on e8, facing the white king on e1.",
          "orientation": "b",
          "text": "Now you see the board from Black's side, so Black's army is at the bottom.",
          "done": "Right. The black king starts on e8, facing the white king on e1."
        },
        {
          "type": "move",
          "say": "White always moves first. Play a pawn two squares to e4.",
          "prompt": "White moves first. Play the pawn to e4.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "line": [
            "e2e4"
          ],
          "hint": "The pawn in front of the king goes two squares.",
          "explain": "White always moves first. After that, the players take turns, one move each, and nobody may pass.",
          "done": "Yes! White always moves first, then you take turns. Nobody may pass."
        },
        {
          "type": "squares",
          "say": "Each side has two bishops. Tap Black's.",
          "prompt": "Tap both black bishops.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "c8",
            "f8"
          ],
          "explain": "Black's bishops start on c8 and f8, next to the king and queen.",
          "orientation": "b",
          "text": "Each side has two bishops. Find Black's.",
          "done": "That's it. Black's bishops start on c8 and f8, beside the king and queen."
        },
        {
          "type": "squares",
          "say": "Last one. Tap the white queen, the most powerful piece.",
          "prompt": "Tap the white queen.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d1"
          ],
          "explain": "The white queen starts on d1, right next to her king.",
          "text": "Last one: find the most powerful piece, the queen.",
          "done": "Beautiful. The white queen starts on d1, right next to her king."
        }
      ]
    },
    {
      "id": "c1s1l2",
      "title": "Files and ranks",
      "goal": "Tell columns (files) from rows (ranks)",
      "steps": [
        {
          "type": "squares",
          "say": "Columns are called files. Tap every square on the a-file.",
          "prompt": "Tap every square on the a-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "a1",
            "a2",
            "a3",
            "a4",
            "a5",
            "a6",
            "a7",
            "a8"
          ],
          "explain": "Columns are called files and are named a to h from left to right. The a-file is the whole column a, from a1 to a8.",
          "done": "Yes! A file is a column, named a to h from left to right. The a-file is the far left."
        },
        {
          "type": "squares",
          "say": "Now the d-file. A file is a column.",
          "prompt": "Tap every square on the d-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "d1",
            "d2",
            "d3",
            "d4",
            "d5",
            "d6",
            "d7",
            "d8"
          ],
          "explain": "The d-file is the whole column d, from d1 to d8: 8 squares.",
          "text": "A file is a column. It goes up and down.",
          "done": "Exactly. The d-file is the whole column, d1 to d8."
        },
        {
          "type": "squares",
          "say": "Rows are called ranks. Tap every square on the 5th rank.",
          "prompt": "Tap every square on the 5th rank.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "a5",
            "b5",
            "c5",
            "d5",
            "e5",
            "f5",
            "g5",
            "h5"
          ],
          "explain": "The 5th rank is a5, b5, c5, d5, e5, f5, g5 and h5.",
          "text": "A rank is a row. It goes side to side.",
          "done": "Spot on. Ranks are numbered 1 to 8 from White's side. The 5th is a5 to h5."
        },
        {
          "type": "squares",
          "say": "Flipped board, same letters. Tap every square on the g-file.",
          "prompt": "Tap every square on the g-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "g1",
            "g2",
            "g3",
            "g4",
            "g5",
            "g6",
            "g7",
            "g8"
          ],
          "explain": "The g-file is the seventh column. Seen from Black's side it looks different, but it keeps its name.",
          "orientation": "b",
          "text": "The board is flipped now, but files keep their letters.",
          "done": "Right. Seen from Black's side it looks different, but the g-file keeps its name."
        },
        {
          "type": "squares",
          "say": "The green row is the 6th rank. Tap its c and f squares.",
          "prompt": "Tap the c-file and f-file squares of the green rank.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "c6",
            "f6"
          ],
          "marks": {
            "squares": [
              {
                "sq": "a6",
                "color": "green"
              },
              {
                "sq": "b6",
                "color": "green"
              },
              {
                "sq": "c6",
                "color": "green"
              },
              {
                "sq": "d6",
                "color": "green"
              },
              {
                "sq": "e6",
                "color": "green"
              },
              {
                "sq": "f6",
                "color": "green"
              },
              {
                "sq": "g6",
                "color": "green"
              },
              {
                "sq": "h6",
                "color": "green"
              }
            ]
          },
          "explain": "The green row is the 6th rank, all squares numbered 6. It crosses the c-file at c6 and the f-file at f6.",
          "done": "Nice one. Files go up, ranks go across. c6 and f6 are where they cross."
        },
        {
          "type": "squares",
          "say": "Black's pawns start here. Tap the whole 7th rank.",
          "prompt": "Tap every square on the 7th rank.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "a7",
            "b7",
            "c7",
            "d7",
            "e7",
            "f7",
            "g7",
            "h7"
          ],
          "explain": "The 7th rank is the row where Black's pawns start.",
          "orientation": "b",
          "text": "Black's pawns start on the 7th rank. Tap the whole rank.",
          "done": "Yes! The 7th rank, a7 to h7, is where Black's pawns begin."
        },
        {
          "type": "squares",
          "say": "Last one. Tap every square on the h-file.",
          "prompt": "Tap every square on the h-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "h7",
            "h8"
          ],
          "explain": "The h-file is the last column on the right.",
          "text": "Last one: the file at the right edge, for White.",
          "done": "That's it. The h-file is the last column on the right."
        }
      ]
    },
    {
      "id": "c1s1l3",
      "title": "Naming squares",
      "goal": "Find any square from its name, like e4",
      "steps": [
        {
          "type": "squares",
          "say": "A name is a file letter, then a rank number. Tap e4.",
          "prompt": "Tap the square e4.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "e4"
          ],
          "explain": "Go to the e-file, then climb to the 4th rank: that is e4.",
          "text": "A square's name is its file letter, then its rank number. Tap e4.",
          "done": "Yes! Go to the e-file, climb to the 4th rank: e4."
        },
        {
          "type": "squares",
          "say": "Letter first, then number. Tap f3.",
          "prompt": "Tap the square f3.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "f3"
          ],
          "explain": "f-file, 3rd rank: f3. Always say the letter first.",
          "text": "Letter first, then number. Find f3.",
          "done": "Exactly. f-file, 3rd rank: f3. Always say the letter first."
        },
        {
          "type": "squares",
          "say": "The board is flipped, but names stay put. Tap c7.",
          "prompt": "Tap the square c7.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "c7"
          ],
          "explain": "c-file, 7th rank. The board is flipped, but the name is the same for both players.",
          "orientation": "b",
          "text": "The board is flipped, but the names stay the same. Find c7.",
          "done": "Spot on. c-file, 7th rank. Both players use the same names."
        },
        {
          "type": "squares",
          "say": "Two squares this time. Tap b8 and g2.",
          "prompt": "Tap both squares: b8 and g2.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "b8",
            "g2"
          ],
          "explain": "b8 is on the b-file at the top. g2 is on the g-file, second row from the bottom.",
          "text": "Two squares this time.",
          "done": "Nice one. b8 is at the top, g2 is second row from the bottom."
        },
        {
          "type": "squares",
          "say": "Names run from the first to the last square. Tap a1 and h8.",
          "prompt": "Tap the first and last square names: a1 and h8.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a1",
            "h8"
          ],
          "explain": "Files only go from a to h and ranks from 1 to 8. So there are exactly 64 square names, from a1 to h8.",
          "done": "Yes! Files go a to h, ranks 1 to 8, so there are 64 names, a1 to h8. No i3!"
        },
        {
          "type": "squares",
          "say": "Flipped again. Tap d5.",
          "prompt": "Tap the square d5.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "d5"
          ],
          "explain": "d-file, 5th rank: d5.",
          "orientation": "b",
          "text": "Flipped board again. Find d5.",
          "done": "Right. d-file, 5th rank: d5."
        },
        {
          "type": "squares",
          "say": "Three squares. Tap a6, d1 and g8.",
          "prompt": "Tap these three squares: a6, d1 and g8.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a6",
            "d1",
            "g8"
          ],
          "explain": "a6 is far left, d1 is on White's back rank, g8 is near Black's corner.",
          "text": "Three squares. Take your time.",
          "done": "Beautiful. a6 is far left, d1 is White's back row, g8 is Black's corner."
        }
      ]
    },
    {
      "id": "c1s1l4",
      "title": "Light and dark squares",
      "goal": "Know which squares are light and which are dark",
      "steps": [
        {
          "type": "squares",
          "say": "Light on the right. Tap White's bottom-right corner.",
          "prompt": "Tap the light square in White's bottom-right corner.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "h1"
          ],
          "explain": "The golden rule: the bottom-right corner is light. For White that is h1, so a1 is dark.",
          "done": "Yes! h1 is light. Remember: bottom-right is always light, so a1 is dark."
        },
        {
          "type": "squares",
          "say": "Which other corner is light, like h1? Tap both.",
          "prompt": "Tap the two light corner squares.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a8",
            "h1"
          ],
          "explain": "a8 and h1 are light. The other two corners, a1 and h8, are dark.",
          "text": "Light square on the right: h1 is light. Which other corner is light too?",
          "done": "Spot on. a8 and h1 are light. The other two corners are dark."
        },
        {
          "type": "squares",
          "say": "Colours alternate. Tap every light square on the 4th rank.",
          "prompt": "Tap every light square on the 4th rank.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a4",
            "c4",
            "e4",
            "g4"
          ],
          "explain": "The colours alternate along a rank, so every second square is light: a4, c4, e4, g4.",
          "text": "Colours alternate. Trick: turn the letter into a number (a=1 ... h=8) and add the rank. Odd means light.",
          "done": "That's it. Every second square is light: a4, c4, e4, g4."
        },
        {
          "type": "squares",
          "say": "a1 is dark. Tap every dark square on the 1st rank.",
          "prompt": "Tap every dark square on the 1st rank.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "a1",
            "c1",
            "e1",
            "g1"
          ],
          "explain": "a1 is dark, so every second square after it is dark too: a1, c1, e1, g1.",
          "text": "a1 is dark. Which others on this rank are dark? Even total means dark.",
          "done": "Exactly. Colours alternate, so a1, c1, e1 and g1 are dark."
        },
        {
          "type": "squares",
          "say": "Tap every square on the long diagonal from a1 to h8.",
          "prompt": "Tap every square on the long diagonal from a1 to h8.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "a1",
            "b2",
            "c3",
            "d4",
            "e5",
            "f6",
            "g7",
            "h8"
          ],
          "explain": "A diagonal never changes colour. This one is made only of dark squares.",
          "text": "A diagonal moves one file and one rank at a time, so it keeps its colour.",
          "done": "Nice one. A diagonal never changes colour. This one is all dark."
        },
        {
          "type": "squares",
          "say": "Letter as number plus rank: odd is light. Tap the dark two.",
          "prompt": "Tap the two dark squares.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "c3",
            "d4"
          ],
          "marks": {
            "squares": [
              {
                "sq": "c3",
                "color": "gold"
              },
              {
                "sq": "c4",
                "color": "gold"
              },
              {
                "sq": "d3",
                "color": "gold"
              },
              {
                "sq": "d4",
                "color": "gold"
              }
            ]
          },
          "explain": "Turn the letter into a number (c=3, d=4) and add the rank. Odd means light, even means dark: c3 is 6 and d4 is 8, so both are dark.",
          "done": "Yes! c3 is 3+3=6 and d4 is 4+4=8. Even means dark."
        },
        {
          "type": "squares",
          "say": "Tap every light square on the b-file. Odd total is light.",
          "prompt": "Tap every light square on the b-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "b1",
            "b3",
            "b5",
            "b7"
          ],
          "explain": "b = 2, so on the b-file an odd rank gives an odd total: b1, b3, b5, b7 are light.",
          "orientation": "b",
          "text": "Use the trick: b is 2, add the rank. Odd means light.",
          "done": "Right. b is 2, so odd ranks are light: b1, b3, b5, b7."
        }
      ]
    },
    {
      "id": "c1s1l5",
      "title": "Setting up the pieces",
      "goal": "Place every piece on its starting square",
      "steps": [
        {
          "type": "squares",
          "say": "Rook, knight, bishop, queen, king. Tap White's back row.",
          "prompt": "Tap White's whole back row, behind the pawns.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "a1",
            "b1",
            "c1",
            "d1",
            "e1",
            "f1",
            "g1",
            "h1"
          ],
          "explain": "Rooks go in the corners, then knights, bishops, queen and king, with the pawns in front.",
          "done": "Yes! Rooks in the corners, then knights, bishops, queen and king."
        },
        {
          "type": "squares",
          "say": "Tap both white rooks. They guard the corners.",
          "prompt": "Tap both white rooks.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "a1",
            "h1"
          ],
          "explain": "Rooks guard the corners.",
          "text": "Rooks go in the corners. Find the white ones.",
          "done": "Spot on. The rooks stand on a1 and h1."
        },
        {
          "type": "squares",
          "say": "The queen stands on her own colour. Tap the white queen.",
          "prompt": "Tap the white queen.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d1"
          ],
          "explain": "The white queen starts on d1, a light square. The king is on e1.",
          "text": "The queen stands on her own colour: white queen, light square. Find her.",
          "done": "Exactly. The white queen is on d1, a light square. The king is on e1."
        },
        {
          "type": "squares",
          "say": "Now the black queen. She stands on a dark square.",
          "prompt": "Tap the black queen.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d8"
          ],
          "explain": "The black queen starts on d8, a dark square, on her own colour. The black king is on e8.",
          "orientation": "b",
          "text": "The black queen stands on a dark square. Find her.",
          "done": "Right. The black queen is on d8, a dark square. The black king is on e8."
        },
        {
          "type": "squares",
          "say": "Tap the white bishop standing on a light square.",
          "prompt": "Tap the white bishop that stands on a light square.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "f1"
          ],
          "explain": "Add up letter number and rank: f1 is 6+1=7, odd, so light. The bishop on c1 is on a dark square.",
          "done": "Yes! f1 is light (6+1=7, odd). The other bishop, on c1, is dark."
        },
        {
          "type": "squares",
          "say": "Tap all eight black pawns, on the 7th rank.",
          "prompt": "Tap all eight black pawns.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "a7",
            "b7",
            "c7",
            "d7",
            "e7",
            "f7",
            "g7",
            "h7"
          ],
          "explain": "Black's pawns fill the whole 7th rank.",
          "orientation": "b",
          "text": "Black's pawns stand on the 7th rank.",
          "done": "That's it. Black's pawns fill the whole 7th rank."
        },
        {
          "type": "squares",
          "say": "Bishops stand next to the royal couple. Tap both white ones.",
          "prompt": "Tap both white bishops.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "c1",
            "f1"
          ],
          "explain": "The bishops stand next to the king and queen, on c1 and f1.",
          "text": "The bishops stand next to the royal couple.",
          "done": "Nice one. The bishops stand on c1 and f1, beside king and queen."
        },
        {
          "type": "squares",
          "say": "Finish the set-up. Tap both kings.",
          "prompt": "Tap both kings.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "e1",
            "e8"
          ],
          "explain": "The kings face each other on the e-file: e1 and e8.",
          "text": "Finish the setup: find both kings.",
          "done": "Beautiful. The kings face each other on the e-file, e1 and e8."
        }
      ]
    },
    {
      "id": "c1s1l6",
      "title": "Board test",
      "goal": "Check that the board has no secrets left",
      "steps": [
        {
          "type": "squares",
          "say": "Quick check of everything so far. Tap f6.",
          "prompt": "Tap the square f6.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "f6"
          ],
          "explain": "f-file, 6th rank: f6.",
          "text": "Quick check of everything so far.",
          "done": "Right. f-file, 6th rank: f6."
        },
        {
          "type": "squares",
          "say": "Add letter number and rank: odd is light. Tap the light square.",
          "prompt": "Tap the light square.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "f1"
          ],
          "marks": {
            "squares": [
              {
                "sq": "f1",
                "color": "gold"
              },
              {
                "sq": "g1",
                "color": "gold"
              }
            ]
          },
          "explain": "f = 6, and 6 + 1 = 7. Odd means light. g1 is 7 + 1 = 8, even, so dark.",
          "done": "Yes! f is 6, and 6+1=7. Odd means light, so f1 is light."
        },
        {
          "type": "squares",
          "say": "Flipped board. Tap every square on the 1st rank.",
          "prompt": "Tap every square on the 1st rank.",
          "fen": "4k3/8/8/8/8/8/8/4K3 w - - 0 1",
          "targets": [
            "a1",
            "b1",
            "c1",
            "d1",
            "e1",
            "f1",
            "g1",
            "h1"
          ],
          "explain": "The 1st rank is the row at White's edge: a1 to h1.",
          "text": "The board is flipped, but the 1st rank is still White's home row.",
          "orientation": "b",
          "done": "Spot on. The 1st rank runs from a1 to h1."
        },
        {
          "type": "squares",
          "say": "Tap both black rooks. Flipped board!",
          "prompt": "Tap both black rooks.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "a8",
            "h8"
          ],
          "explain": "Black's rooks start in the two top corners, a8 and h8.",
          "text": "Black's rooks stand in Black's two corners.",
          "orientation": "b",
          "done": "Exactly. Black's rooks start in the top corners, a8 and h8."
        },
        {
          "type": "squares",
          "say": "h1 is light. Count back by twos and tap the light squares.",
          "prompt": "Tap the four light squares on the 1st rank.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "b1",
            "d1",
            "f1",
            "h1"
          ],
          "explain": "On rank 1 the light squares are b1, d1, f1 and h1. b = 2, 2 + 1 = 3, odd means light.",
          "text": "Colours alternate along a rank. h1 is light, so count back by twos.",
          "done": "That's it. b1, d1, f1 and h1 are light."
        },
        {
          "type": "squares",
          "say": "h is 8, so even ranks are dark. Tap the dark h-file squares.",
          "prompt": "Tap every dark square on the h-file.",
          "fen": "k7/8/8/8/8/8/8/7K w - - 0 1",
          "targets": [
            "h2",
            "h4",
            "h6",
            "h8"
          ],
          "explain": "h = 8, so even ranks give an even total: h2, h4, h6 and h8 are dark.",
          "text": "h is 8, so an even rank gives an even total: dark. Tap those ranks.",
          "orientation": "b",
          "done": "Nice one. h2, h4, h6 and h8 are dark."
        },
        {
          "type": "squares",
          "say": "Last one. Tap both queens.",
          "prompt": "Tap the white queen and the black queen.",
          "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
          "targets": [
            "d1",
            "d8"
          ],
          "explain": "d1 (light) and d8 (dark): each queen stands on her own colour.",
          "text": "Each queen stands on her own colour, on the d-file.",
          "done": "Beautiful. d1 is light, d8 is dark: each queen stands on her own colour."
        }
      ]
    }
  ]
};
