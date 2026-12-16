// Chapter 1, section 2: How the pieces move.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, rule, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...(rule ? { rule } : {}), ...o });
const M = (prompt, fen, line, hint, explain, o = {}) => ({ type: "move", prompt, fen, line, hint, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));
const ar = (color, ...pairs) => pairs.map(([from, to]) => ({ from, to, color }));

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export default {
  id: "c1s2",
  title: "How the pieces move",
  blurb: "Rook, bishop, queen, knight, king and pawn.",
  lessons: [
    {
      id: "c1s2l1",
      title: "The rook",
      goal: "Move a rook in straight lines",
      steps: [
        M("Slide the rook up to d7.", "7k/8/8/8/3R4/8/8/K7 w - - 0 1", ["d4d7"], "Straight up the d-file, three squares.", "The rook slides straight up the file. Rooks move in straight lines, never diagonally.", {
          text: "The **rook** moves in straight lines: up, down and sideways, as far as it likes, but never diagonally. Slide this one up to d7.",
          marks: { arrows: ar("gold", ["d4", "d8"], ["d4", "d1"], ["d4", "a4"], ["d4", "h4"]) },
        }),
        S("Tap every square the rook can move to.", "7k/8/8/8/3R4/8/8/K7 w - - 0 1", ["d1", "d2", "d3", "d5", "d6", "d7", "d8", "a4", "b4", "c4", "e4", "f4", "g4", "h4"], "From the middle of an empty board a rook reaches 14 squares: the whole d-file and the whole 4th rank.", "moves:d4", { text: "Find every square this rook can reach." }),
        S("Tap every square this rook can move to.", "k7/8/3P4/8/3R2N1/8/8/7K w - - 0 1", ["d5", "d3", "d2", "d1", "c4", "b4", "a4", "e4", "f4"], "The pawn on d6 and the knight on g4 are on the rook's own team, so they block the way. The rook stops just before them.", "moves:d4", { text: "No jumping: a piece cannot go through other pieces, not even its own." }),
        M("Slide the rook up the a-file to a7.", "7k/8/8/8/8/8/8/R3K3 w - - 0 1", ["a1a7"], "The rook goes straight up, along the a-file.", "A rook slides as far as it likes in a straight line, so it can cross six squares in one move.", { text: "Now make the move yourself. Drag the rook to a7." }),
        C("Which move is NOT legal for the white rook on c3?", ["c3 to c8", "c3 to e5", "c3 to h3"], 1, "c3 to e5 is a diagonal move, which a rook cannot make. The other two are straight lines.", "7k/8/8/8/8/2R5/8/K7 w - - 0 1", { text: "Rooks only go in straight lines. Which choice is a diagonal?", marks: { squares: sq("gold", "c3") } }),
        S("Tap every square the black rook can move to.", "8/8/6r1/8/8/8/8/K6k b - - 0 1", ["g1", "g2", "g3", "g4", "g5", "g7", "g8", "a6", "b6", "c6", "d6", "e6", "f6", "h6"], "The rule is the same for Black: straight lines only. Here the rook reaches the g-file and the 6th rank.", "moves:g6", { orientation: "b", text: "Black rooks move the same way. Tap all their squares." }),
        M("Slide the rook along the 4th rank to h4.", "7k/8/8/8/3R4/8/8/K7 w - - 0 1", ["d4h4"], "Go sideways, to the right, all the way to the edge.", "The rook slides along the rank to h4, and it now stares at the king on h8.", { text: "Sideways works too. Move the rook to h4." }),
      ],
    },
    {
      id: "c1s2l2",
      title: "The bishop",
      goal: "Move a bishop on diagonals",
      steps: [
        L("Diagonals only", "The **bishop** moves along diagonals, as far as it likes, but cannot jump over pieces. A bishop always stays on the same colour of square, so each player has two: one for light squares, one for dark.", "k7/8/8/8/3B4/8/8/7K w - - 0 1", {
          marks: { arrows: ar("gold", ["d4", "h8"], ["d4", "a1"], ["d4", "a7"], ["d4", "g1"]) },
        }),
        S("Tap every square the bishop can move to.", "k7/8/8/8/3B4/8/8/7K w - - 0 1", ["a1", "b2", "c3", "e5", "f6", "g7", "h8", "a7", "b6", "c5", "e3", "f2", "g1"], "A bishop in the middle of an empty board reaches 13 squares, on its two diagonals.", "moves:d4", { text: "Find every square this bishop can reach." }),
        C("Which square can a bishop on c1 never reach?", ["e3", "d2", "d1"], 2, "A bishop always stays on the same colour. c1 is dark and d1 is light, so d1 is impossible.", "k7/8/8/8/8/8/8/2B4K w - - 0 1", { text: "A bishop never changes colour. What colour is c1, and what colour is each choice?", marks: { squares: sq("gold", "c1") } }),
        S("Tap every square this bishop can move to.", "k7/8/5P2/8/3B4/8/8/7K w - - 0 1", ["e5", "e3", "f2", "g1", "c5", "b6", "a7", "c3", "b2", "a1"], "The white pawn on f6 blocks the way to f6, g7 and h8, so the bishop can only reach e5 in that direction.", "moves:d4", { text: "Bishops cannot jump either. Watch out for the pawn." }),
        M("Slide the bishop from f1 to b5.", "7k/8/8/8/8/8/8/5B1K w - - 0 1", ["f1b5"], "Go up and to the left, along the diagonal.", "The bishop travels f1, e2, d3, c4 and lands on b5, all on one diagonal.", { text: "Make the move: bishop to b5." }),
        S("Tap every square the black bishop can move to.", "k7/8/8/4b3/8/8/8/6K1 b - - 0 1", ["a1", "b2", "c3", "d4", "f6", "g7", "h8", "b8", "c7", "d6", "f4", "g3", "h2"], "From e5 the bishop reaches 13 squares, on two diagonals. Black's bishops work exactly like White's.", "moves:e5", { orientation: "b", text: "A black bishop on e5. Tap all its squares." }),
        M("Slide the bishop from d4 to g7.", "k7/8/8/8/3B4/8/8/7K w - - 0 1", ["d4g7"], "Go up and to the right.", "d4, e5, f6, g7: one long diagonal move.", { text: "Use the long diagonal. Move the bishop to g7." }),
      ],
    },
    {
      id: "c1s2l3",
      title: "The queen",
      goal: "Use the queen: rook and bishop in one",
      steps: [
        L("The strongest piece", "The **queen** moves like a rook and a bishop combined: straight lines and diagonals, any distance, no jumping. She is the most powerful piece on the board.", "k7/8/8/8/3Q4/8/8/7K w - - 0 1", {
          marks: { arrows: ar("gold", ["d4", "d8"], ["d4", "a4"], ["d4", "h8"], ["d4", "a1"]) },
        }),
        S("Tap every square the queen can move to.", "k7/8/8/8/3Q4/8/8/7K w - - 0 1", ["d1", "d2", "d3", "d5", "d6", "d7", "d8", "a4", "b4", "c4", "e4", "f4", "g4", "h4", "a1", "b2", "c3", "e5", "f6", "g7", "h8", "a7", "b6", "c5", "e3", "f2", "g1"], "From d4 the queen reaches 27 squares: 14 like a rook plus 13 like a bishop.", "moves:d4", { text: "A queen in the middle: all 27 squares. Take your time." }),
        C("Which move is legal for the white queen on d4?", ["d4 to e6", "d4 to g7", "d4 to b5"], 1, "g7 is on the same diagonal as d4. e6 and b5 are neither in a straight line nor on a diagonal.", "k7/8/8/8/3Q4/8/8/7K w - - 0 1", { text: "The queen moves like a rook or a bishop. Which square is in line with d4?", marks: { squares: sq("gold", "d4") } }),
        S("Tap every square this queen can move to.", "k7/8/3P1N2/8/1B1Q4/8/8/7K w - - 0 1", ["d5", "d3", "d2", "d1", "c4", "e4", "f4", "g4", "h4", "e5", "c5", "b6", "a7", "e3", "f2", "g1", "c3", "b2", "a1"], "Three of her own pieces block her: the pawn on d6, the bishop on b4 and the knight on f6. Friends are in the way too.", "moves:d4", { text: "The queen cannot jump, and her own pieces block her." }),
        M("Move the queen diagonally from b3 to f7.", "k7/8/8/8/8/1Q6/8/7K w - - 0 1", ["b3f7"], "Go up and to the right, four squares.", "The queen slides b3, c4, d5, e6 and lands on f7.", { text: "Make a queen move: b3 to f7." }),
        S("Tap every square the black queen can move to.", "k7/8/8/7q/8/8/8/K7 b - - 0 1", ["h1", "h2", "h3", "h4", "h6", "h7", "h8", "a5", "b5", "c5", "d5", "e5", "f5", "g5", "g6", "f7", "e8", "g4", "f3", "e2", "d1"], "On the edge of the board the queen has fewer squares than in the middle, but still 21 here.", "moves:h5", { orientation: "b", text: "A black queen on the edge. How many squares does she see?" }),
        M("Slide the queen along the 4th rank to h4.", "k7/8/8/8/3Q4/8/8/7K w - - 0 1", ["d4h4"], "Go sideways to the right.", "Queens can slide like rooks: along the rank, all the way to the edge.", { text: "Straight like a rook: queen to h4." }),
      ],
    },
    {
      id: "c1s2l4",
      title: "The knight",
      goal: "Jump a knight in its L shape",
      steps: [
        L("The L-shaped jump", "The **knight** moves in an L: two squares in one direction, then one square sideways. It is the only piece that can **jump over** other pieces.", "k7/8/8/8/3N4/8/8/7K w - - 0 1", {
          marks: { arrows: ar("gold", ["d4", "e6"], ["d4", "f5"], ["d4", "b3"]), squares: sq("green", "e6") },
        }),
        S("Tap every square the knight can move to.", "k7/8/8/8/3N4/8/8/7K w - - 0 1", ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"], "A knight in the middle of the board has 8 possible squares.", "moves:d4", { text: "Count each L: two steps, then one. A central knight has 8 squares." }),
        S("Tap every square the knight on g1 can move to.", START, ["f3", "h3"], "The knight jumps over the pawns. It cannot land on e2, which holds its own pawn.", "moves:g1", { text: "Knights jump! Even with all the pawns in place, this knight can leave home." }),
        S("Tap every square this knight in the corner can move to.", "k7/8/8/8/8/8/8/N6K w - - 0 1", ["b3", "c2"], "In a corner the knight has only two squares. Knights are strongest in the centre.", "moves:a1", { text: "In a corner a knight has very few squares." }),
        C("Which of these is a knight move from c3?", ["c3 to c5", "c3 to e5", "c3 to e4"], 2, "c3 to e4 is two files across and one rank up: an L. The other moves are a straight line and a diagonal.", "k7/8/8/8/8/2N5/8/7K w - - 0 1", { text: "A knight move is an L: two squares one way, then one square sideways.", marks: { squares: sq("gold", "c3") } }),
        M("Jump the knight from b1 to c3.", START, ["b1c3"], "Two squares up, one square to the right.", "From b1 the knight can go to a3, c3 or d2. c3 is a good square, close to the centre.", { text: "Leap over the pawns: move the knight to c3." }),
        S("Tap every square the black knight can move to.", "k7/8/5n2/8/8/8/8/K7 b - - 0 1", ["d5", "d7", "e4", "e8", "g4", "g8", "h5", "h7"], "From f6 the knight reaches 8 squares. Count each L: two steps, then one.", "moves:f6", { orientation: "b", text: "A black knight on f6. Find all 8 squares." }),
      ],
    },
    {
      id: "c1s2l5",
      title: "The king",
      goal: "Move the king one square at a time",
      steps: [
        L("Small steps", "The **king** moves one square in any direction. He is slow, but he is the piece you must protect: if he is trapped for good, you lose the game.", "k7/8/8/8/3K4/8/8/8 w - - 0 1", {
          marks: { arrows: ar("gold", ["d4", "d5"], ["d4", "e5"], ["d4", "e4"], ["d4", "e3"]) },
        }),
        S("Tap every square the king can move to.", "k7/8/8/8/3K4/8/8/8 w - - 0 1", ["c3", "c4", "c5", "d3", "d5", "e3", "e4", "e5"], "The king steps to any of the 8 squares around him.", "moves:d4", { text: "One step in any direction. Find all the squares." }),
        S("Tap every square the king in the corner can move to.", "k7/8/8/8/8/8/8/7K w - - 0 1", ["g1", "g2", "h2"], "In a corner the king has only 3 neighbours.", "moves:h1", { text: "In a corner the king has few squares." }),
        S("Tap every square the white king can move to.", "8/8/4k3/8/4K3/8/8/8 w - - 0 1", ["d3", "e3", "f3", "d4", "f4"], "d5, e5 and f5 are next to the black king, so White cannot go there.", "moves:e4", { text: "Kings can never stand next to each other. Which squares are forbidden here?" }),
        C("How far can the king move in one turn?", ["One square", "Two squares", "Any distance"], 0, "One square only. The one exception is castling, which you will learn in the next section.", "k7/8/8/8/3K4/8/8/8 w - - 0 1", { text: "Think back to the king's small steps." }),
        M("Step the king one square forward.", "7k/8/8/8/8/8/4K3/8 w - - 0 1", ["e2e3"], "Forward means up the board for White.", "The king moves one square: e2 to e3.", { text: "Move the king one step up." }),
        S("Tap every square the black king can move to.", "8/6k1/8/8/8/8/1K6/8 b - - 0 1", ["f6", "f7", "f8", "g6", "g8", "h6", "h7", "h8"], "The black king on g7 has all 8 squares around him free.", "moves:g7", { orientation: "b", text: "The black king is far from White's king, so he has all 8 squares." }),
      ],
    },
    {
      id: "c1s2l6",
      title: "The pawn",
      goal: "Push pawns and capture on the diagonal",
      steps: [
        L("Forward only", "The **pawn** moves straight forward, one square at a time, and never backward. On its very first move it may go **two squares**.", "k7/8/8/8/8/8/4P3/K7 w - - 0 1", {
          marks: { arrows: ar("gold", ["e2", "e3"], ["e2", "e4"]) },
        }),
        S("Tap every square the pawn can move to.", "k7/8/8/8/8/8/4P3/K7 w - - 0 1", ["e3", "e4"], "On its first move the pawn can go one or two squares forward.", "moves:e2", { text: "A pawn that has not moved yet." }),
        C("The white pawn faces a black pawn. Can it move?", ["Yes, it takes the pawn", "No, it is blocked", "Yes, it jumps over"], 1, "Pawns cannot capture straight ahead and cannot jump. A pawn facing another piece is stuck.", "k7/8/8/4p3/4P3/8/8/K7 w - - 0 1", { text: "Pawns capture diagonally, never straight ahead. Can this one go anywhere?" }),
        S("Tap every square this pawn can move to.", "k7/8/8/3p1p2/4P3/8/8/K7 w - - 0 1", ["e5", "d5", "f5"], "It can step forward to e5, or capture the black pawns on d5 and f5.", "moves:e4", { text: "Pawns move straight but capture diagonally, one square forward and to the side." }),
        S("Tap every square the black pawn can move to.", "k7/3p4/8/8/8/8/8/K7 b - - 0 1", ["d6", "d5"], "Black pawns move down the board. From the 7th rank they may also go two squares.", "moves:d7", { orientation: "b", text: "Black pawns move down the board." }),
        M("Push the pawn two squares.", "k7/8/8/8/8/8/3P4/K7 w - - 0 1", ["d2d4"], "Pawns may move two squares on their first move.", "The pawn goes from d2 to d4. After this, it can only move one square at a time.", { text: "First move: go two squares." }),
        M("Capture the black pawn with your pawn.", "k7/8/8/3p4/4P3/8/8/K7 w - - 0 1", ["e4d5"], "Pawns capture diagonally, one square forward.", "The pawn on e4 takes on d5, one square forward and to the side, and lands there.", { text: "Now capture: move your pawn onto the black pawn." }),
      ],
    },
  ],
};
