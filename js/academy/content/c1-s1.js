// Chapter 1, section 1: The board. Learn by doing: text sits on the step the learner must do.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));
const file = (f) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => f + r);
const rank = (r) => ["a", "b", "c", "d", "e", "f", "g", "h"].map((f) => f + r);

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const KINGS = "4k3/8/8/8/8/8/8/4K3 w - - 0 1";
const CORNER_KINGS = "k7/8/8/8/8/8/8/7K w - - 0 1";

export default {
  id: "c1s1",
  title: "The board",
  blurb: "64 squares, and a name for each one.",
  lessons: [
    {
      id: "c1s1l1",
      title: "Meet the board",
      goal: "Know the board, the armies and who starts",
      steps: [
        S("Tap the white king.", START, ["e1"], "The white king starts on e1, next to his queen on d1.", { text: "Chess is played on 8 by 8 squares, 64 in all, light and dark. Each player has 16 pieces and White starts at the bottom. Begin with the most important piece: find the white king." }),
        S("Tap the four corner squares.", KINGS, ["a1", "a8", "h1", "h8"], "The corners are a1, a8, h1 and h8. That is where the rooks start.", { text: "The board has 4 corners. Tap them all." }),
        S("Tap both white knights.", START, ["b1", "g1"], "The knights stand next to the rooks, on b1 and g1.", { text: "White has 2 knights, 2 bishops, 2 rooks, 1 queen, 1 king and 8 pawns. Find the knights." }),
        S("Tap all eight white pawns.", START, rank(2), "White's pawns fill the whole 2nd rank, from a2 to h2. Eight pawns in a row.", { text: "The pawns stand in front of the other pieces." }),
        S("Tap the black king.", START, ["e8"], "The black king starts on e8, facing the white king on e1.", { orientation: "b", text: "Now you see the board from Black's side, so Black's army is at the bottom." }),
        C("Which colour always moves first?", ["White", "Black", "Whoever is older"], 0, "White always moves first. After that, the players take turns, one move each, and nobody may pass.", START, { text: "Think of the board: the army at the bottom, White, goes first." }),
        S("Tap both black bishops.", START, ["c8", "f8"], "Black's bishops start on c8 and f8, next to the king and queen.", { orientation: "b", text: "Each side has two bishops. Find Black's." }),
        S("Tap the white queen.", START, ["d1"], "The white queen starts on d1, right next to her king.", { text: "Last one: find the most powerful piece, the queen." }),
      ],
    },
    {
      id: "c1s1l2",
      title: "Files and ranks",
      goal: "Tell columns (files) from rows (ranks)",
      steps: [
        L("Files and ranks", "The columns are called **files** and are named a to h from left to right. The rows are called **ranks** and are numbered 1 to 8 from White's side.", CORNER_KINGS, { marks: { squares: sq("gold", ...file("d")) } }),
        S("Tap every square on the d-file.", CORNER_KINGS, file("d"), "The d-file is the whole column d, from d1 to d8: 8 squares.", { text: "A file is a column. It goes up and down." }),
        S("Tap every square on the 5th rank.", CORNER_KINGS, rank(5), "The 5th rank is a5, b5, c5, d5, e5, f5, g5 and h5.", { text: "A rank is a row. It goes side to side." }),
        S("Tap every square on the g-file.", CORNER_KINGS, file("g"), "The g-file is the seventh column. Seen from Black's side it looks different, but it keeps its name.", { orientation: "b", text: "The board is flipped now, but files keep their letters." }),
        C("What is the highlighted line called?", ["The long diagonal", "The 6th rank", "The f-file"], 1, "It is a row of squares all numbered 6, so it is the 6th rank.", CORNER_KINGS, { text: "Look at the highlighted row. What do all its squares have in common?", marks: { squares: sq("green", ...rank(6)) } }),
        S("Tap every square on the 7th rank.", CORNER_KINGS, rank(7), "The 7th rank is the row where Black's pawns start.", { orientation: "b", text: "Black's pawns start on the 7th rank. Tap the whole rank." }),
        S("Tap every square on the h-file.", CORNER_KINGS, file("h"), "The h-file is the last column on the right.", { text: "Last one: the file at the right edge, for White." }),
      ],
    },
    {
      id: "c1s1l3",
      title: "Naming squares",
      goal: "Find any square from its name, like e4",
      steps: [
        S("Tap the square e4.", KINGS, ["e4"], "Go to the e-file, then climb to the 4th rank: that is e4.", { text: "A square's name is its file letter, then its rank number. Tap e4." }),
        S("Tap the square f3.", KINGS, ["f3"], "f-file, 3rd rank: f3. Always say the letter first.", { text: "Letter first, then number. Find f3." }),
        S("Tap the square c7.", KINGS, ["c7"], "c-file, 7th rank. The board is flipped, but the name is the same for both players.", { orientation: "b", text: "The board is flipped, but the names stay the same. Find c7." }),
        S("Tap both squares: b8 and g2.", KINGS, ["b8", "g2"], "b8 is on the b-file at the top. g2 is on the g-file, second row from the bottom.", { text: "Two squares this time." }),
        C("Which of these cannot be a square name?", ["h8", "a1", "i3"], 2, "Files only go from a to h, so there is no i-file. There are exactly 64 valid names, from a1 to h8.", KINGS, { text: "Files are the letters a to h and ranks are the numbers 1 to 8. Which name breaks that rule?" }),
        S("Tap the square d5.", KINGS, ["d5"], "d-file, 5th rank: d5.", { orientation: "b", text: "Flipped board again. Find d5." }),
        S("Tap these three squares: a6, d1 and g8.", KINGS, ["a6", "d1", "g8"], "a6 is far left, d1 is on White's back rank, g8 is near Black's corner.", { text: "Three squares. Take your time." }),
      ],
    },
    {
      id: "c1s1l4",
      title: "Light and dark squares",
      goal: "Know which squares are light and which are dark",
      steps: [
        L("Light on the right", "The golden rule: when you sit down to play, the square in your **bottom-right** corner is **light**. For White that is h1, so a1 is dark.", START, { marks: { squares: [{ sq: "h1", color: "gold" }, { sq: "a1", color: "blue" }] } }),
        S("Tap the two light corner squares.", KINGS, ["a8", "h1"], "a8 and h1 are light. The other two corners, a1 and h8, are dark.", { text: "Light square on the right: h1 is light. Which other corner is light too?" }),
        S("Tap every light square on the 4th rank.", KINGS, ["a4", "c4", "e4", "g4"], "The colours alternate along a rank, so every second square is light: a4, c4, e4, g4.", { text: "Colours alternate. Trick: turn the letter into a number (a=1 ... h=8) and add the rank. Odd means light." }),
        S("Tap every dark square on the 1st rank.", CORNER_KINGS, ["a1", "c1", "e1", "g1"], "a1 is dark, so every second square after it is dark too: a1, c1, e1, g1.", { text: "a1 is dark. Which others on this rank are dark? Even total means dark." }),
        S("Tap every square on the long diagonal from a1 to h8.", CORNER_KINGS, ["a1", "b2", "c3", "d4", "e5", "f6", "g7", "h8"], "A diagonal never changes colour. This one is made only of dark squares.", { text: "A diagonal moves one file and one rank at a time, so it keeps its colour." }),
        C("Is the square c3 light or dark?", ["Dark", "Light"], 0, "c = 3, and 3 + 3 = 6. Even means dark. It is on the long diagonal you just tapped.", KINGS, { text: "Use the trick: turn the letter into a number (c is 3), add the rank, and ask if the total is odd (light) or even (dark).", marks: { squares: sq("gold", "c3") } }),
        S("Tap every light square on the b-file.", CORNER_KINGS, ["b1", "b3", "b5", "b7"], "b = 2, so on the b-file an odd rank gives an odd total: b1, b3, b5, b7 are light.", { orientation: "b", text: "Use the trick: b is 2, add the rank. Odd means light." }),
      ],
    },
    {
      id: "c1s1l5",
      title: "Setting up the pieces",
      goal: "Place every piece on its starting square",
      steps: [
        L("The starting position", "Rooks go in the corners, then knights, then bishops, then queen and king; pawns stand in front. The queen stands on her own colour: the white queen on a light square, the black queen on a dark one.", START),
        S("Tap both white rooks.", START, ["a1", "h1"], "Rooks guard the corners.", { text: "Rooks go in the corners. Find the white ones." }),
        S("Tap the white queen.", START, ["d1"], "The white queen starts on d1, a light square. The king is on e1.", { text: "The queen stands on her own colour: white queen, light square. Find her." }),
        S("Tap the black queen.", START, ["d8"], "The black queen starts on d8, a dark square, on her own colour. The black king is on e8.", { orientation: "b", text: "The black queen stands on a dark square. Find her." }),
        C("What colour is the square the white queen starts on?", ["Dark", "Light"], 1, "d1 is light (4 + 1 = 5, odd). The white queen stands on a light square.", START, { text: "The queen stands on her own colour. Is d1 light or dark?", marks: { squares: sq("gold", "d1") } }),
        S("Tap all eight black pawns.", START, rank(7), "Black's pawns fill the whole 7th rank.", { orientation: "b", text: "Black's pawns stand on the 7th rank." }),
        S("Tap both white bishops.", START, ["c1", "f1"], "The bishops stand next to the king and queen, on c1 and f1.", { text: "The bishops stand next to the royal couple." }),
        S("Tap both kings.", START, ["e1", "e8"], "The kings face each other on the e-file: e1 and e8.", { text: "Finish the setup: find both kings." }),
      ],
    },
    {
      id: "c1s1l6",
      title: "Board test",
      goal: "Check that the board has no secrets left",
      steps: [
        S("Tap the square f6.", KINGS, ["f6"], "f-file, 6th rank: f6.", { text: "Quick check of everything so far." }),
        C("Is the square f1 light or dark?", ["Light", "Dark"], 0, "f = 6, and 6 + 1 = 7. Odd means light.", KINGS, { text: "Same trick: f is 6, add the rank 1. Odd means light, even means dark.", marks: { squares: sq("gold", "f1") } }),
        S("Tap every square on the 1st rank.", KINGS, rank(1), "The 1st rank is the row at White's edge: a1 to h1.", { text: "The board is flipped, but the 1st rank is still White's home row.", orientation: "b" }),
        S("Tap both black rooks.", START, ["a8", "h8"], "Black's rooks start in the two top corners, a8 and h8.", { text: "Black's rooks stand in Black's two corners.", orientation: "b" }),
        S("Tap the four light squares on the 1st rank.", CORNER_KINGS, ["b1", "d1", "f1", "h1"], "On rank 1 the light squares are b1, d1, f1 and h1. b = 2, 2 + 1 = 3, odd means light.", { text: "Colours alternate along a rank. h1 is light, so count back by twos." }),
        S("Tap every dark square on the h-file.", CORNER_KINGS, ["h2", "h4", "h6", "h8"], "h = 8, so even ranks give an even total: h2, h4, h6 and h8 are dark.", { text: "h is 8, so an even rank gives an even total: dark. Tap those ranks.", orientation: "b" }),
        S("Tap the white queen and the black queen.", START, ["d1", "d8"], "d1 (light) and d8 (dark): each queen stands on her own colour.", { text: "Each queen stands on her own colour, on the d-file." }),
      ],
    },
  ],
};
