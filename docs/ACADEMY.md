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

All text is plain text; `**bold**` is allowed. Keep `prompt` under 90 characters. `text` is optional background for authors and is not shown.
Write for a smart adult: short, concrete, friendly, no jargon without explanation. No em dashes or long dashes.
Never use an emoji.

### Every step speaks: `say` and `done`

A lesson is gameplay only: no text cards and no multiple choice. A friendly master talks in a speech bubble at the top
of the screen, like Duolingo's chess coach. Every step except `puzzles` carries his two lines:

- `say` (max 90 characters, aim 25 to 55): the short instruction while the step is open. One spoken sentence, warm
  and confident: "Tap the white king." "Black threatens mate. Make luft!" "Fork the king and queen."
  The old long `text` is not shown any more, so `say` must be enough on its own, and the first time a term appears
  in a lesson it explains itself in a few words.
- `done` (max 130 characters, aim 40 to 90): his reaction after a right answer: a short approving word plus the one
  key idea. Vary the opener ("Yes!", "Spot on.", "Exactly.", "Nice one.").
- `hint` (existing field) is what he says when the learner misses or taps Hint. Keep it under about 80 characters.

`explain` stays as the longer reason (it is not shown in the lesson). The runner falls back to `prompt` and `explain`
when `say` or `done` is missing. `node tools/academy-validate.mjs` requires both. `puzzles` steps get theirs from the app.

### `move`: find a move, or a short forced line
```js
{ type: "move", prompt: "Fork the king and queen.", fen: "...", line: ["c7e6"],
  hint: "A knight move that attacks two pieces.", explain: "Ne6+ checks the king and hits the queen, so you win her next move." }
```
- The side to move in `fen` is the player.
- `line` is UCI moves: player move, opponent reply, player move, ... The app plays the replies itself.
  The line must end on a player move (an odd number of moves), so lines have length 1, 3 or 5.
- `alt` (optional): other first moves that also count (UCI strings). Only when they really are equally good.
- `hint` shown after a first miss. `explain` shown on success (and why the move works). Always write both.
- Promotions in UCI: `e7e8q`.
- `check` (optional): how the validator judges the first move.
  `"best"` (default for chapters 2, 3, 4, 6): it must be Stockfish's best move, or within 0.30 pawns of it,
  or be a forced mate when the engine finds mate. `"legal"` (default for chapters 1 and 5): only legality.
  Opening lines are judged `"legal"`: a theory line can be playable without being engine best.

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
`maxMoves` must be generous: the validator checks the engine can win within `maxMoves` for you, then you get 3 extra
moves of slack in the app. Use `play` for endgames only (king and queen, king and rook, pawn races, the opposition).

## Teaching rules: learn by doing

The Academy believes in learning by doing. A lesson is a series of things to DO on a board, not pages to read.

1. **Every step is something to DO on the board**: `move`, `squares`, `play` or `puzzles`. There are no `learn` cards
   and no `choose` (multiple choice) steps. Put the teaching in the master's `say` and `done` lines on the step the
   learner must do: "Knights jump. Move this one to f3."
2. A concept that used to be a question becomes an action: "Which colour moves first?" becomes "Tap the king of the
   side that moves first". "Is it mate?" becomes "Find the mate".
3. Even rules lessons are made of moves: "castle kingside", "capture the free pawn", "get out of check three ways",
   "promote the pawn", "tap every square the bishop attacks". Prefer `move` (use `check: "legal"` in chapters 1
   and 5), `squares` and `play` over explaining.
4. One idea per lesson: do it once simply, then in a harder position, then in a position where it is hidden, then
   a mixed "test" with `puzzles` steps.
5. Every step has `say` and `done`, an `explain` (why the answer is right) and every `move` or `play` step a `hint`.
6. Facts must be correct. If unsure about a chess fact, leave it out. Positions must be legal and real.
7. Difficulty rises inside a chapter. Chapter 1 assumes nothing. Chapters 2 to 6 assume chapter 1.
8. Use standard algebraic names (Nf3, Bb5+) sparingly; explain notation before using it (chapter 1).
9. Spread the answer positions: vary squares, colours and `orientation`.
10. Lesson and section ids are permanent. Do not renumber after release.

## Homework: lessons feed the Puzzles tab

Give every lesson that teaches a tactical or checkmate idea a `themes` list (values from the puzzle theme list
above), for example `themes: ["fork"]`. When a learner finishes the lesson, those themes become "homework": the
Puzzles tab offers more real puzzles on exactly what they studied. Lessons with no matching theme (rules,
openings, strategy) can omit `themes`. `puzzles` steps already add their theme automatically.
