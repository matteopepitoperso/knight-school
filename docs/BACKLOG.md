# Knight School backlog

The single source of truth for what is left to do. It comes from an independent audit of build 14 (2026-12-16),
followed by the owner's decision on every finding. **Any agent or session working on Knight School reads this file
first, and updates the status of an item in the same PR that works on it.** Do not rely on chat memory.

How to read it: `ID`, what is wrong, severity, the owner's decision, the planned solution (with where to look), and a
status. Statuses: `todo`, `doing`, `done` (put the PR number), `declined` (owner said no, do not redo),
`parked` (agreed, later), `owner` (the owner does it).

## Working rules for this backlog

- Work in batches, one PR per batch, name the item ids in the PR title. Every batch ends with: headless tests (small
  phone 375x667, large phone 440x956), a TestFlight build, and a line in `docs/LEARNINGS.md`.
- Build 14 is in App Review. Changing what Apple reviews means cancel and resubmit (the queue restarts): only on the
  owner's explicit go. Never submit or replace a submission on your own.
- Downloading a large file (for example the Lichess puzzle database for B-PUZ) needs the owner's yes first.
- No em dashes anywhere. Personal project: nothing goes to the Defacto harness.
- Test sizes: 375x667 (iPhone SE, the tightest), 440x956, and 820x1180 for iPad-width sanity. Headless Chromium via
  `tools/store/capture.mjs` style scripts; sound, haptics, speed and battery can only be checked on a phone.

## Suggested order

- **Batch A - first-use bugs:** A1, A2, A3, A4, A10, A19, A20, A24.
- **Batch B - progress and feel:** A13, A14, A15, A23, A26, A28, A29, W1, W2, W3.
- **Batch C - data and content (agents):** A16, A18.
- **Batch D - platform and safety:** A6, A7, A11, A21, A22, then A27 (later).

## The findings (A = audit finding)

| ID | Finding | Sev | Decision | Status |
|---|---|---|---|---|
| A1 | Lesson footer covers the board on small phones | High | OK | done (batch A) |
| A2 | Onboarding Continue overlaps the third choice | High | OK | done (batch A) |
| A3 | Welcome screen clipped on small phones | High | OK | done (batch A) |
| A4 | "My lesson" arrow stays visible on other tabs | High | OK | done (batch A) |
| A5 | Resign has no confirmation, costs rating | High | **No** | declined |
| A6 | Cross-device sync overwrites the whole save | High | OK | done (batch D) |
| A7 | Privacy policy says "no photos" but a photo can be chosen | High | OK | done in repo; site publish by agent, owner rechecks App Privacy |
| A8 | French listing with an English-only app | High | **No** | declined |
| A9 | Sound unproven on a device | High | Owner will test | owner |
| A10 | The board blocks page scrolling | Med | Yes | done (batch A) |
| A11 | Review hangs forever on an invalid saved move | Med | OK | done (batch D) |
| A12 | Review time unknown | Med | "?" see below | done (batch E): the board is usable while the analysis runs; measure speed on a phone |
| A13 | Daily goal and XP are inconsistent | Med | OK | done (batch B) |
| A14 | The header is confusing | Med | OK | done (batch B) |
| A15 | First-visit tip cards are big, say "click" | Med | OK | done (batch B) |
| A16 | Lesson content gaps (templated, no text, few themes) | Med | **Yes, big: use agents** | done (all six chapters rewritten, validated, robot-tested) |
| A17 | League is simulated but not labelled | Med | **No** | declined |
| A18 | Finite puzzles (2,053, 900-1899 only) | Med | **Yes, big: use agents** | done: 25,304 puzzles in data/puzzles, wired in (batch B) |
| A19 | Tap targets under 44 points | Med | OK | done (batch A) |
| A20 | Faint text contrast too low | Med | OK | done (batch A) |
| A21 | Accessibility is thin | Med | OK | doing: Dynamic Type, dashed arrows, label scan done; VoiceOver pass is the owner's |
| A22 | 33 module requests, blank until JS runs | Med | OK | done (batch D): scripts/bundle.mjs, splash |
| A23 | Ratings are harsh, no provisional period | Med | OK | done (batch B) |
| A24 | No-clock games show a confusing "0:00" | Med | Keep the clock, show elapsed time | done (batch A) |
| A25 | Evaluation bar in league games | Med | **Keep it** | declined |
| A26 | Haptics only on success and error | Low | Yes | done in code (batch B), feel to check on a phone |
| A27 | iPhone only, tab bar stretches on iPad | Low | OK, later | parked |
| A28 | Evaluation bar costs battery | Low | My call, compromise | done (batch B), Low Power Mode needs a phone check |
| A29 | Rematch is thin | Low | OK | done (batch B) |
| A30 | Lesson audit fixes (2026-12-18): c6 blunders, Greek gift text, validator and prompts | High | Owner said fix | done (PR #39, not merged yet) |
| A31 | Old multi-move prompts that name a square or move (10 in c3s4l1; 146 of 264 overall, 136 are chapter 5 opening prompts) | Med | Owner found | todo |
| A32 | Choose distractors: check that wrong options are still plausible (the rotation is mechanical) | Med | Owner call, human review | todo |
| A33 | Play the Academy lessons on a phone before release | Med | Owner call, human review | todo |
| W1 | Daily puzzle | Wish | Wanted ("we do not have one?") | done (batch B) |
| W2 | Review of lessons scored 1 or 2 stars | Wish | Yes | done (batch B) |
| W3 | Rate-the-app prompt | Wish | Yes | done in code (batch B), only a phone shows the sheet |
| W4 | Tools (analysis board, PGN archive, timed puzzles) | Wish | Later | parked |

## Details and planned solutions

### A1 Lesson footer covers the board (High, done in batch A)
Seen at 375x667: a hint, error or "Correct" banner makes `#lessonFoot` taller and the board's bottom ranks (your own
king) end up under it. The footer is in the flex flow, so the scroll area shrinks and the board is cut.
**Fix:** size the lesson board to the space that is really left. A `fitLessonBoard()` in `js/academy/lesson.js` sets the
board width to `min(width, bodyHeight - promptAndTextHeight - gaps)` (a multiple of 8) after every step render and
every banner change (use a `ResizeObserver` on `#lessonFoot` and `#lessonBody`). Clamp long explanations to about four
lines with a "More" toggle. Test with the longest `explain` and `text` in `js/academy/content`.

### A2 Onboarding Continue overlaps the third choice (High, done in batch A)
`#onboardGo` is `position: sticky` inside `.onboard` (`styles.css`). At 375x667 it sits on top of "I want to get much
better". **Fix:** put it in the normal flow with a bottom margin that clears the tab bar, or hide the tab bar while the
level question is open (`body.onboarding .tabbar {display:none}`), and keep the three rows above the fold.

### A3 Welcome screen clipped (High, done in batch A)
`.welcome` uses `align-items: center` with `overflow-y: auto`, so content taller than the screen overflows equally at
the top and bottom and the top is unreachable: the logo is cut off and the legal text cannot be read.
**Fix:** `align-items: flex-start` on `.welcome` and `margin: auto` on `.welcome-inner`; shrink the logo, spacing and
the four bullet cards under 700 px of height (`@media (max-height: 700px)`).

### A4 "My lesson" arrow shows on other tabs (High, done in batch A)
`updateJump()` in `js/academy/academy.js` only runs on scroll, resize and render, so switching to Puzzles leaves the
button on screen over the board. **Fix:** export `academyView.updateJump` and call it from `setView` in `app.js`; also
hide it when any sheet or overlay is open.

### A5 Resign without confirmation (declined)
The owner does not want a confirmation (nor a free abort). Leave as is. Do not raise it again.

### A6 Sync overwrites the whole save (High, todo)
`startSync()` in `app.js` takes the newest whole state (`updatedAt`). Two devices lose each other's progress.
**Fix:** a pure `mergeStates(local, cloud)` in `js/store.js`: `academy.xp` max, `academy.lessons` union with the best
stars and the larger `plays`, `history` union by `id` (newest 60), `ratingLog` union by `at`, `ongoing` union by `id`
(newest `at`), ratings and counts from the state with the larger `games` (or max), `profile` from the newest,
`daily` from the one with the later `last` (union of `days`). Unit-test the merge in node with fixtures; keep the
"Another device changed the progress" listener (`app.js`) but merge instead of replace.

### A7 Privacy policy says "no photos" (High, todo)
`website/privacy.html` line about "no photos" is now wrong: the user can pick a profile photo, stored on the device
and in the user's own iCloud, never sent to us. **Fix:** rewrite that sentence and list the Academy progress; update
the support copy; publish through the site repo (see `appstore/PLAYBOOK.md`, the site is `public/knightschool/` in
`matteopepitoperso/matteomajnoni.com`). The owner rechecks the App Privacy answers in App Store Connect (owner task).

### A8 French listing (declined)
Keep the fr-FR listing. Known risk, accepted by the owner: French users see an English interface. Revisit only if the
owner asks (the cheap alternative is to translate the UI strings later).

### A9 Sound (owner)
The owner tests the audio fix on a phone (silent switch on and off). If it is still silent: add a "Test sound" button
in Profile and read the AudioContext state back to the screen.

### A10 The board blocks page scrolling (todo)
`.board, .board .sq { touch-action: none }` (added for drag) stops page scroll for any swipe that starts on the board,
and on Puzzles the board is about 60 percent of the screen.
**Fix:** default `touch-action: pan-y` on the board; start a drag only after a short hold (about 120 ms) or a mostly
horizontal first move, and from then on call `preventDefault()` in a non-passive `touchmove` listener so the page does
not scroll during the drag (`bindBoard` in `js/board.js`). Re-test drag on all four boards and scrolling by swiping on
the board.

### A11 Review hangs on an invalid saved move (todo)
`open()` in `js/review.js` calls `chess.move(san)`, which throws for an invalid move in chess.js 1.x. The review stays on
"Getting ready" forever. **Fix:** wrap the replay in try/catch, stop at the bad ply, show "This game could not be fully
read" with the part that works, and add a Cancel button during analysis. Also validate history entries when they come
from iCloud.

### A12 Review time unknown (todo, owner asked "?")
The review analyses every position with Stockfish (`sfTime: 300`, about 0.4 s a position): about 15 to 30 seconds for a
40-move game, estimated, not measured. It shows a progress bar but cannot be cancelled and blocks the board.
**Plan:** measure on a real phone; show "about N seconds" from the measured pace; let the player browse the board and
the moves while the analysis continues (fill in grades as they arrive); add Cancel (see A11).

### A13 Daily goal and XP (todo)
The ring counts puzzles only (5 a day), the streak counts any activity, lessons do not move the ring, and XP comes only
from lessons. **Fix:** one XP system. Lessons keep their XP; a puzzle earns 5 XP on the first try and 2 after a miss;
a game earns 10 for a win, 6 for a draw, 4 for a loss (casual games half). The ring is the daily XP goal (default 50,
settable in Profile: 20, 50, 100). Levels use total XP (`js/academy/levels.js`, key `academy.xp`; migrate nothing, new
XP just adds). Show the day's XP on the Learn hero and in the header.

### A14 The header (todo)
It shows "1200 PUZZLE RATING" with a bronze "B" shield that means league division. **Fix:** the header shows the level
piece (`pieceSrc`), the streak and the daily XP ring. Puzzle rating moves to the top of the Puzzles tab, play rating to
the top of the Play tab, league division stays in League. Header taps still open the Profile.

### A15 Tip cards (todo)
They take about a third of a small screen on first visit and still say "Click a piece, then click the square".
**Fix:** one-line dismissible tips (a short banner, not a card), and a copy audit for "click" to "tap" in `index.html`
and `js/`. Drag is now supported, mention "or drag".

### A16 Lesson content gaps (Yes, big: spawn agents, todo)
Facts from the audit: 1,263 steps; about 40 mate-in-two explanations are templated ("X+ gives check and Y is the only
reply. Then Z# is..."), about 30 "X# is checkmate: the queen gives check..." repeats; 205 interactive steps have no
`text`; `themes` (homework) exist only on chapters 2 and 3 (0 on chapter 4 and 6, 2 on chapter 1, 1 on chapter 5); the
first lesson for "casual" starts with a text card and a clumsy sentence ("A king in check that cannot move to a safe
square, capture the attacker or block the check is checkmated").
**Plan:** one agent per chapter pair (1+2, 3+4, 5+6), same brief style as `docs/ACADEMY.md`, validator as referee
(`node tools/academy-validate.mjs js/academy/content/cN.js`): rewrite templated explanations so each says what makes
that position special; add a `text` coaching line to every interactive step; add `themes` to every lesson that matches a
puzzle theme (and see A18: the new themes); replace the opening text card of lessons 1 of each section with a doing
step when possible; fix the c2 first-lesson sentence. Keep ids stable (progress is keyed by lesson id). Run the
validator and the robot test (`tools/` style, see LEARNINGS "Testing a course through the UI").

### A17 League is simulated (declined)
Keep the name and copy. Do not relabel.

### A18 More puzzles (Yes, big: spawn agents, todo)
Today: `data/puzzles.json`, 2,053 puzzles, ratings 900 to 1899, repeats after about 600 to 1,000 solved; players above
about 1900 have nothing. **Plan:** (needs the owner's yes before downloading) take the CC0 Lichess puzzle database
(database.lichess.org, about 250 MB compressed). Build an offline script `tools/build-puzzles.mjs` that selects a
balanced set: ratings 500 to 2800, all themes we teach plus mateIn1, endgame, opening, middlegame, short, long; popularity
and play-count filters for quality; about 20,000 to 50,000 puzzles; shard by rating band and load lazily
(`data/puzzles-NNN.json`, about 3 to 6 MB total, check the app size). Update `THEMES` and the chips in `js/puzzles.js`,
the selection near the player's rating, the Academy `puzzles` steps (their rating ranges), the validator's puzzle checks,
and the "never runs out" copy. Keep the old file working until the new set is verified. An agent builds the script and
the shards; verify with a headless run that every theme has enough puzzles at every band.

### A19 Tap targets (todo)
Header rank 42x142, flame chip 36 tall, daily ring 38, move step buttons 34 tall. **Fix:** at least 44x44 (invisible
padding if the look must stay), checked by the script in the audit (any visible button under 44).

### A20 Contrast (todo)
`--faint` (#5f6d89) is 3.1 to 3.5:1 on the surfaces and is used for 11 px legal and credit text; `--muted` on
`--surface-3` is 4.1:1. **Fix:** raise `--faint` to at least 4.5:1 on `--bg` and `--surface`, and `--muted` to 4.5:1 on
`--surface-3`; re-check the screenshots.

### A21 Accessibility (todo)
Fixed pixel fonts ignore Dynamic Type; the review arrows differ only by red and green. **Fix:** font sizes in `rem` with
`clamp`, root size from the system text size (`-apple-system-body`); arrows get a second cue (dashed for "your move",
solid for "better") and the legend names them; a VoiceOver pass on every tab (labels on icon buttons, board squares
already have labels); keep `prefers-reduced-motion`.

### A22 Loading (todo)
33 module requests and a blank page until scripts run. `esbuild` is already a dev dependency. **Fix:** a build step in
`scripts/sync-web.sh` that bundles `app.js` and its imports into one minified file (content chapters lazy-loaded as a
second file), and a static splash (logo) in `index.html` that the app removes once ready. Keep source maps off in the
bundle, keep the dev server on the unbundled files.

### A23 Ratings (todo)
A loss to a 350 bot costs 31, K is always 32, no provisional period. **Fix:** K = 40 for the first 10 games, 24 after 30
games; for built-in levels (rated with an uncertainty of about 150) scale the change by 0.7; never lose more than 15
points against a bot rated 300 or more below you. Casual games unchanged (no rating). Update the copy in the game result.

### A24 Clocks in no-clock games (todo)
Keep the clocks visible, show elapsed time. Today the opponent shows "0:00" because the bot answers instantly.
**Fix:** label the pair "time used", count the bot's thinking time plus the artificial pause, and use the same style as a
real clock. Do not hide anything.

### A25 Evaluation bar in league (declined)
Keep it in league games.

### A26 Haptics (todo)
Today only success and error. **Fix:** through the existing `haptic` bridge add `light` (piece placed), `medium`
(capture), `rigid` (check), `success` (win, lesson done), `error` (wrong); a Profile switch "Haptics"; extend
`App/Sources/Haptics.swift` and `js/sound.js`/`moveSound` call sites. Test on a phone.

### A27 iPad (parked)
Device family is iPhone only. Later: allow iPad, centre the content column, cap the tab bar width, landscape.

### A28 Evaluation bar versus battery (todo, my decision)
Compromise the owner asked for: the evaluation bar stays on by default but is cheap. After the player's move run depth 10
with a 150 ms cap (not 300); after the bot's move do not search at all, reuse the position evaluation from the bot's own
search; skip entirely while the app is in the background; ask native for Low Power Mode
(`ProcessInfo.processInfo.isLowPowerModeEnabled`) through a small message handler and, when on, turn the bar off with a
note. Hints and the review keep full strength. Measure by counting engine calls per game before and after.

### A29 Rematch (todo)
"Play again" keeps the same colour. **Fix:** "Rematch" swaps colours and keeps the same rules and opponent
(`lastSetup` in `js/play.js`); "New opponent" stays.

### W1 Daily puzzle (todo)
There is none (the ring is a goal, not a daily puzzle). **Plan:** the same puzzle for everyone each day, chosen offline
from the date (a seeded index into a curated list of well-liked puzzles of medium difficulty), a card at the top of the
Puzzles tab, solved state, bonus XP (see A13), counts for the streak. Works offline. Needs A18's larger set to be good.

### W2 Review of weak lessons (todo)
Lessons finished with 1 or 2 stars. **Plan:** a "Practice" button on the Learn hero and a section of the path listing
lessons below 3 stars (oldest first); the player repeats them; spaced repetition intervals 1, 3, 7, 14 days from
`academy.lessons[id].at`; a lesson stays "due" until replayed with 3 stars. Replays give the small repeat XP.

### W3 Rate-the-app prompt (todo)
Through a native message handler calling `SKStoreReviewController.requestReview(in:)`. **Rules:** only after a happy moment
(a win, or a 3-star lesson) with a streak of at least 3 days or 5 finished lessons, at most once per 120 days, never during a
game or a lesson, never after a loss. Store `profile.rateAskedAt`.

### W4 Tools (parked)
An analysis board (set up any position, play against the engine), a searchable game archive with PGN export, timed
puzzle modes. Later, in that order. Also parked and not yet decided: streak freeze, weekly goal, widgets and lock screen,
share cards, an opening trainer with spaced repetition, an in-app feedback link, more languages.

## Change log

- 2026-12-18: PR review fixes (A30). Made chapter 5 engine-checked like chapters 2 to 6 and added `check: "trap"`
  for deliberate opponent blunders in c5s6. Each trap step names its one blunder reply in `blunder` (SAN); the
  validator skips only that reply and engine-checks the other replies. Three trap steps remain in c5s6 (`c5s6l2`
  step 2 `Bxd1`, `c5s6l4` step 1 `Nxf7`, `c5s6l5` step 3 `Qd5`). Fixed the other replies found this way: `c5s6l4`
  step 1 now stops after `...Qxg2` (`Rf1` lost 114 cp), and step 4 uses `...Bb4 Bd2 ...Qxa1` (`Qd2` lost 127 cp)
  and is now engine-checked. Also fixed `c5s6l3` step 2 (`Nc3`, `Bb3` instead of `Nxd5`, which lost 238 cp).
  Removed the 83 phase themes `opening`, `middlegame` and `endgame`: Homework now uses pattern themes only (103
  lessons themed in chapters 2 to 6, 58 omit `themes`). Accepted trade-off: chapters 5 and 6 feed Homework from
  only 5 and 7 themed lessons, so Homework comes mostly from chapters 2 and 3 (64 of the 103 themed lessons).
  Recorded A31 (old prompts that name moves), A32 (choose distractors need human review) and A33 (Academy phone
  review).
- 2026-12-18: lesson audit fixes (A30). Fixed the c6 blunders and the Greek gift text, removed every `check: "legal"`
  from chapter 6, fixed the other confirmed content errors across chapters 1 to 5, made the validator use a fixed
  depth 16 and check replies and `alt` moves, added the promote-goal check, named every player move in the 136
  multi-move chapter 5 prompts and balanced the `choose` answer positions (37/37/37). Added `tests/academy.mjs` to
  the fast suite. Lesson and section ids are unchanged.
- 2026-12-16: regression suite (sixteenth round). `tests/` holds the headless robots and `npm test` / `npm run test:full` run them (see `tests/README.md`). Done.
- 2026-12-16 (batch E, owner answers to the next-steps list): every game is kept for good on the device (only the puzzle
  log is capped at 60) and sync sends the newest 200 games; the Profile history lists 20 at a time with "Show more".
  A12 review browse-while-analysing done. New "Course progress" card and sheet on the Learn tab (all lessons done, stars,
  per chapter and per section, with counts on each section title). Milestone celebration when a lesson finishes a
  section or a chapter (bigger confetti, gold card with lessons and stars). Store screenshots rebuilt without the
  web-only "Sign in with Freebuff" link (the shipped app already hides it) and with the new Learn header; capture script
  is `tools/store/capture.mjs`. Regression suite: handed to an agent (own PR). Parked by the owner: sound test on a
  phone (his), VoiceOver pass (his), new screen recording (his). Asked what a widget and the opening trainer are: a
  Home Screen tile with streak and daily puzzle, and a drill that repeats opening lines you get wrong (not decided).
- 2026-12-16: owner feedback on build 15: 24 theme pills were hard to reach. Replaced by one Focus button and a grouped sheet (Checkmates, Win material, Clever ideas, Endgames and pawns). Done.
- 2026-12-16: batch B (A13 unified XP and daily goal with a header ring, A14 header with the level piece, A15 compact
  tips, A23 ratings, A26 haptics, A28 cheaper evaluation bar and Low Power Mode, A29 rematch with swapped colours,
  W1 daily puzzle, W2 weak-spot practice, W3 rate prompt), A18 integrated (puzzle library with lazy shards), A22 done
  (one bundled file plus a splash). Content rewrite A16 done for all six chapters (about 40 percent of explanations rewritten, a coaching line on every interactive step, themes on more lessons, learn cards replaced by doing steps).
- 2026-12-16: written from the audit and the owner's replies. All items `todo` except where marked.
- 2026-12-16: batch D part 1 (A6 merge sync with tools/test-merge.mjs, A7 privacy text, A11 review guard and Cancel, A12 ETA, A21 Dynamic Type via --ts and dashed arrows). A22 (bundling) still to do at the end.
- 2026-12-16: puzzle dataset for A18 built: 25,304 puzzles in data/puzzles/ (4.5 MB, 12 shards, index.json); integration in the app still to do.
- 2026-12-16: batch A done (A1, A2, A3, A4, A10, A19, A20, A24). Headless-tested at 375x667.
