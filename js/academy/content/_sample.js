// A small worked example of every step type. Not part of the course (curriculum.js does not import it).
// Validate with: node tools/academy-validate.mjs js/academy/content/_sample.js
export default {
  id: "c3",
  number: 3,
  title: "Sample",
  subtitle: "How a lesson is written",
  color: "#5b8cff",
  icon: "bolt",
  sections: [
    {
      id: "c3s1",
      title: "Forks",
      blurb: "One piece, two targets.",
      lessons: [
        {
          id: "c3s1l1",
          title: "The knight fork",
          goal: "Win a piece with a knight fork",
          steps: [
            {
              type: "learn",
              title: "One move, two attacks",
              text: "A **fork** is a move that attacks two pieces at once. The opponent can only save one. Knights are the best forkers because they attack in an L shape that is hard to see.",
              fen: "r3k3/8/8/8/3N4/8/8/4K3 w - - 0 1",
              marks: { squares: [{ sq: "b5", color: "green" }], arrows: [{ from: "d4", to: "b5", color: "gold" }] },
            },
            {
              type: "squares",
              prompt: "Tap every square this knight can move to.",
              fen: "8/8/8/8/3N4/8/8/4K2k w - - 0 1",
              targets: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
              rule: "moves:d4",
              explain: "A knight in the middle of the board reaches eight squares.",
            },
            {
              type: "choose",
              prompt: "After Nb5, which two pieces does the knight attack?",
              fen: "r3k3/8/8/8/3N4/8/8/4K3 w - - 0 1",
              options: ["The rook and the pawn", "The king and the rook", "Nothing"],
              answer: 2,
              explain: "Look closely: from b5 the knight does not hit a8 or e8. A fork needs two real targets, so check the squares before you jump.",
            },
            {
              type: "move",
              prompt: "Fork the king and the rook.",
              fen: "4k3/8/8/8/3N4/8/8/R3K3 w - - 0 1",
              line: ["d4c6"],
              check: "legal",
              hint: "Look for a square the knight reaches that is one jump from both black pieces.",
              explain: "A knight on c6 would attack e7 and a7... this is only a sample, replace with a real fork.",
            },
            { type: "puzzles", theme: "fork", count: 2, minRating: 900, maxRating: 1300 },
            {
              type: "play",
              prompt: "Checkmate with king and queen.",
              fen: "8/8/8/3k4/8/8/4Q3/4K3 w - - 0 1",
              goal: "mate",
              maxMoves: 12,
              hint: "Use the queen to shrink the box, then bring your king.",
              explain: "Cut the king off with the queen, walk your king up, then mate.",
            },
          ],
        },
      ],
    },
  ],
};
