# Knight School Academy: how lessons are written

The Academy is a free, unlimited, Duolingo-style course: **chapters > sections > lessons > steps**.
No energy, no paywall. A wrong answer explains itself and lets you try again. Stars (1 to 3) come from how few
mistakes you made. Everything is open; the app only marks a "recommended next" lesson.

Content lives in `js/academy/content/`. One file per chapter, `cN.js`, `export default` a chapter object.
A chapter file may import section files (`cN-sM.js`) to stay readable. Validate with:

```
node tools/academy-validate.mjs js/academy/content/c3.js          # one chapter, with Stockfish checks
node tools/academy-validate.mjs js/academy/content/c3.js --fast   # structure and legality only
```

Stockfish searches use a fixed depth of 16, so a run gives the same answer on every machine. For every `move`
step that is judged `"best"`, the validator checks each player move, the opponent's replies in the line, and every
`alt` move: it must be the engine's best move or within 0.30 pawns, or be a forced mate when the engine finds mate.

## Shape

```js
export default {
  id: "c3",                 // c1 .. c6
  number: 3,
  title: "Tactics",
  subtitle: "Win material by force",
  color: "#5b8cff",         // chapter accent
  icon: "bolt",             // board | crown | bolt | flag | book | compass
  sections: [
    {
      id: "c3s1",           // chapter id + "s" + number
      title: "Forks",
      blurb: "One piece, two targets.",
      lessons: [
        {
          id: "c3s1l1",     // section id + "l" + number. Globally unique, never reuse or renumber after release.
          title: "Knight forks",
          goal: "Win a piece with a knight fork",   // one short line shown on the lesson card
          steps: [ /* 6 to 10 steps */ ],
        },
      ],
    },
  ],
};
```

Size target for a real school: **every chapter has 5 to 6 sections, every section 4 to 6 lessons, every lesson
6 to 10 steps.** A lesson takes about 3 minutes. Order lessons from easy to hard; the first lesson of a section
teaches the idea, the last one is a mixed "test" (all `move` or `puzzles` steps, no explanations first).

## Step types

All text is plain text; `**bold**` is allowed. Every step except `puzzles` may carry `text` (the coach's line above the board). Keep `text` under about 300 characters, `prompt` under 90.
Write for a smart adult: short, concrete, friendly, no jargon without explanation. No em dashes or long dashes.
Never use an emoji.

### `learn`: teach something, nothing to answer
```js
{ type: "learn", title: "The knight jumps", text: "It moves in an L: two squares one way, one square sideways. It is the only piece that can jump over others.",
  fen: "8/8/8/8/3N4/8/8/8 w - - 0 1",
  marks: { squares: [{ sq: "e6", color: "green" }], arrows: [{ from: "d4", to: "e6", color: "gold" }] } }
```
`fen` is optional (omit for a text-only card). `marks.squares[].color`: `gold | green | red | blue`.
`marks.arrows[].color` same. `orientation: "b"` flips the board (default: the side to move).

### `move`: find a move, or a short forced line
```js
{ type: "move", prompt: "Fork the king and queen.", fen: "...", line: ["c7e6"],
  hint: "A knight move that attacks two pieces.", explain: "Ne6+ checks the king and hits the queen, so you win her next move." }
```
- The side to move in `fen` is the player.
- `line` is UCI moves: player move, opponent reply, player move, ... The app plays the replies itself.
  The line must end on a player move (an odd number of moves), so lines have length 1, 3 or 5.
- `alt` (optional): other first moves that also count (UCI strings). Only when they really are equally good;
  the validator judges every alt with the same limit as the move.
- `hint` shown after a first miss. `explain` shown on success (and why the move works). Always write both.
- Promotions in UCI: `e7e8q`.
- `check` (optional): how the validator judges the moves.
  `"best"` (default for chapters 2 to 6): every player move and every opponent reply must be Stockfish's best
  move, or within 0.30 pawns of it, or be a forced mate when the engine finds mate. `"legal"` (default for
  chapter 1): only legality. An explicit `check: "legal"` is an error in chapters 2 to 6.
  `"trap"` (c5s6 only): checks every player move like `"best"` and requires a `blunder` field with the SAN of
  the one deliberate opponent blunder (for example `"blunder": "Bxd1"` in Legall's mate). The validator skips
  only that reply and checks every other opponent reply like `"best"`. Opening lines are checked like other
  chapters; fix the line, add `alt` moves, or use `"trap"` only for a real trap.

### `choose`: multiple choice
```js
{ type: "choose", prompt: "Which piece is pinned?", fen: "...", options: ["The knight", "The bishop", "The queen"], answer: 0,
  explain: "The knight cannot move without exposing the king.", marks: { squares: [{ sq: "e4", color: "blue" }] } }
```
2 to 4 options. `fen` optional. Make wrong options plausible. Vary the position of the right answer.

### `squares`: tap all the right squares
```js
{ type: "squares", prompt: "Tap every square the knight can move to.", fen: "8/8/8/8/3N4/8/8/8 w - - 0 1",
  targets: ["b3","b5","c2","c6","e2","e6","f3","f5"], explain: "A knight in the centre reaches eight squares." }
```
The validator can recompute `targets` for the two common cases: set `rule: "moves:d4"` (legal destinations of the
piece on d4, for the side to move) or `rule: "attacks:d4"` (squares that piece attacks, even if occupied by own
pieces); then `targets` is checked against it. Always supply `targets` as well.

### `puzzles`: real puzzles from the Lichess puzzle set
```js
{ type: "puzzles", theme: "fork", count: 3, minRating: 900, maxRating: 1300 }
```
`theme` is one of the puzzle themes in `data/puzzles/index.json` (for example `mateIn1 mateIn2 mateIn3 fork pin skewer
discoveredAttack discoveredCheck doubleCheck deflection attraction sacrifice hangingPiece trappedPiece backRankMate
smotheredMate quietMove intermezzo xRayAttack clearance interference capturingDefender advancedPawn promotion
endgame`). The library has about 25,000 puzzles, ratings 500 to 2800.
Use these for practice at the end of a lesson, and as the "test" step of a lesson. `count` 2 to 4.

### `play`: play out a position against the engine
```js
{ type: "play", prompt: "Checkmate with king and queen.", fen: "8/8/8/4k3/8/8/4Q3/4K3 w - - 0 1", goal: "mate", maxMoves: 10,
  hint: "Use the queen to shrink the box.", explain: "Cut the king off, bring your king, then mate." }
```
`goal`: `"mate"` (deliver checkmate within `maxMoves` of your own moves) or `"promote"` (promote a pawn within `maxMoves`).
The engine plays the other side at full strength. The player moves first in the position (it must be the player's turn).
`maxMoves` must be generous: the validator checks the `mate` goal (a forced mate within `maxMoves`) and the `promote`
goal (the player has a pawn that can reach promotion within `maxMoves` and the engine sees a winning position), then
you get 3 extra moves of slack in the app. Use `play` for endgames only (king and queen, king and rook, pawn races,
the opposition).

## Teaching rules: learn by doing

The Academy believes in learning by doing. A lesson is a series of things to DO on a board, not pages to read.

1. **At least 80% of the steps in a lesson are interactive, and at least 60% are `move`, `play`, `squares` or
   `puzzles` steps.** Reading and multiple choice are the exception, not the method.
2. **At most one `learn` card per lesson** (an optional opener, two sentences at most), and at most one `choose`
   step. Put the teaching on the step the learner must do: any step may carry a `text` (the coach's sentence, up to
   about 260 characters) shown above the board. Teach in the moment: "Knights jump. Move this one to f3."
3. Even rules lessons are made of moves: "castle kingside", "capture the free pawn", "get out of check three ways",
   "promote the pawn", "tap every square the bishop attacks". Prefer `move` (use `check: "legal"` in chapter 1;
   in c5s6 traps use `check: "trap"` with the named `blunder`), `squares` and `play` over explaining.
4. One idea per lesson: do it once simply, then in a harder position, then in a position where it is hidden, then
   a mixed "test" with `puzzles` steps.
5. Every interactive step has an `explain` (why the answer is right) and every `move` or `play` step a `hint`.
6. Facts must be correct. If unsure about a chess fact, leave it out. Positions must be legal and real.
7. Difficulty rises inside a chapter. Chapter 1 assumes nothing. Chapters 2 to 6 assume chapter 1.
8. Use standard algebraic names (Nf3, Bb5+) sparingly; explain notation before using it (chapter 1).
9. Spread the answer positions: vary squares, colours and `orientation`.
10. Lesson and section ids are permanent. Do not renumber after release.

## Homework: lessons feed the Puzzles tab

Give every lesson that teaches a tactical or checkmate pattern a `themes` list of pattern themes from the puzzle
theme list above, for example `themes: ["fork"]` or `themes: ["mateIn2", "sacrifice"]`. Use pattern themes only
(fork, pin, skewer, mateIn1, sacrifice and so on), not the phase labels `opening`, `middlegame` and `endgame`:
those are puzzle-set labels and send Homework to generic positions. When a learner finishes the lesson, those
themes become "homework": the Puzzles tab offers more real puzzles on exactly what they studied. Lessons with no
matching pattern (rules, openings, strategy, endgames) omit `themes`. `puzzles` steps already add their theme
automatically.
