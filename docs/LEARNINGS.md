# Knight School: learnings

What we learned building and shipping this app to TestFlight. General lessons for any new app are
also in the `appstore-template` repo (`appstore/LEARNINGS.md`).

# HANDOVER: read this first (end of the 2026-12-29 to 2026-12-31 session)

Written so a brand new session can continue without the old conversation. Everything below was true when written; check `git log` and App Store Connect for anything newer.

## 1. Where things stand

| What | State |
|---|---|
| Repo / branch | `matteopepitoperso/knight-school`, branch **`ux/today-home`** (PR #49 is a **draft, unmerged**; do not merge unless Matteo says so). Work lives in the worktree `/Users/matteomajnoni/knight-school/.claude/worktrees/review` (cannot be re-entered with EnterWorktree: use the absolute path). |
| iOS 1.6.1 | **Live** (READY_FOR_SALE). |
| iOS 1.6.2 | **Waiting for Review**, build **68** (iPhone and iPad). |
| Mac 1.6.2 | **Waiting for Review**, build **69**. |
| TestFlight | iOS 68 and Mac 69 are the newest; everything below is in them. |
| Next version number | Anything new after 1.6.2 is approved needs **1.6.3** (`MARKETING_VERSION` in `App/project.yml`); builds only go up (next free: 70). |
| Not done | Real-device checks of sound, haptics and the Mac window (never opened on a Mac screen). Merging PR #49. Mac availability in App Store Connect (Pricing and Availability). The 1.6.2 "What's new" text does not mention Classic games (submitted text covers clock, haptics, Theory, tidier Learn). |

## 2. What was built in this stretch (all on `ux/today-home`)

**Learn and lessons**
- **Learn home** (`js/academy/academy.js`, `index.html #learnHome`): order is streak card (`#todayTop`), habit to fix, big "Up next" button (`#learnContinue`), practice rows (`#todayRows`: Daily puzzle, Fix this from your game, Weak spots, Your openings), then "The full course" row that opens a **sheet** (`#courseSheet`, a top-level sibling of the views: a sheet inside `<main>` renders inline, not as an overlay). The old "Practise weak spots" and "Practise game mistakes" buttons are gone (weak spots is a row; game mistakes duplicated Fix).
- **Course sheet** lists chapters 1 to 8, a "Go deeper: the theory" separator before chapter 8, "The greatest games" separator and a "Classic games" row, and "Change my starting level".
- **Leaving a lesson** returns to that lesson's chapter list (`runner.onClose(chapter)` then `openChapter(chapter, true)`), however it was started.
- **Chapter path**: the zigzag stays (Matteo likes it). Fixes only: banner not sticky, labels and stars get a `--bg` background so the dashed line stops behind them, more gap under each disc, chapter subtitle on its own line (`.chapter-blurb`), header shows only "N of M lessons done".
- **Equal buttons**: `.today-row .cta`, `.train-row .cta` are 92px wide.
- **Train sheet** is one list of identical rows; review puzzles at most one in four (`sinceReview`), first revisit 30 min.
- **History**: opponent level at the time ("Rook 950", "~" for adaptive) and "you 962"; filter chips All/Games/Puzzles. **Restart puzzle** (never changes rating). **Practise game mistakes by kind** (all, blunders, mistakes, slips), review now saves top 5 blunders/mistakes plus top 3 slips, cap 60.

**Chapter 8, Theory** (`js/academy/content/c8*.js`, 7 sections, 29 lessons, 174 steps)
- New step types `read` (title, text, optional board with arrows) and `quiz` (prompt, options, answer index, done, hint) in `js/academy/lesson.js` (`startRead`, `startQuiz`, `theoryHtml`). **Allowed only in c8** (the validator `tools/academy-validate.mjs` rejects them elsewhere). Chapters 1 to 7 stay gameplay-only on purpose.
- Helpers in `content/_theory.js`: `after("e4 e5 Nf3")` builds legal FENs from SAN, `read`, `quiz` (options are shuffled with a seed from the prompt, so the right answer is not always first).
- Sections: 1 Opening theory, 2 Middlegame ideas, 3 Endgame theory, 4 Calculation and thinking, 5 At a real board (rules, draws, clocks, Opera Game), 6 Advanced tactics (interference, clearance, desperado, counter check, underpromotion), 7 Rook endings in depth.
- Gap check against Lichess Practice is written up below in section 6.

**The greatest games** (`js/classics.js`, `js/classics-data.js`, `#gamesView`, `#gameViewer`)
- 8 games: Opera Game 1858, Immortal 1851, Evergreen 1852, Lasker-Bauer 1889, Byrne-Fischer 1956, Fischer-Spassky G6 1972 (Fischer is **White**), Deep Blue-Kasparov G6 1997, Kasparov-Topalov 1999.
- Modes: **Watch** (slow-mo 3.2 s, normal 1.5 s, fast 0.6 s per move, +2.2 s on annotated moves, `slow` piece slide in slow-mo), **Step by step**, **Play it** (you play the hero's side, the other side answers itself, green arrow = game move, wrong move refused, arrow forced after two misses, 25 XP the first time as the winner). Progress in `profile.classics[id]` ("seen"/"played").
- Layout: the viewer is a fixed flex column (`.gv`), board slot uses container query units (`.gv-slot`, `container-type: size`), caption has a fixed height with line clamp. It must **never scroll** (the test checks 375x667, 320x568, 390x844 in all three modes).

**Over the board** (`js/otb.js`, `#otbView`, card in the Play tab)
- Two players on one device. Board + clock mode is **iPad only** (`roomy()`: not `window.__isMac` and `min-width: 700px`); phones and Mac get **clock only** (two big halves, tap your half). Top player's strip is rotated 180. "Face to face" rotates Black's pieces (`.otb.face .sq img.pb`). Clock starts after White's first move, which earns no increment. Controls reuse `TIME_CONTROLS` plus 30+0. Not rated, not saved; PGN share. Bot-vs-you clocks already existed in the game sheet.

**Haptics (magnetic board)** (`js/board.js` `bindBoard`, `js/sound.js` `moveSound`, `App/Sources/Haptics.swift`)
- Soft tick on pick-up, `selection` tick when a dragged piece passes a legal target square, `rigid` click on landing, `heavy` clack on capture, two `rigid` for castling, `rigid` for check. Swift keeps primed generators. iOS and iPad only (Mac has none). **Not felt on a real device yet.**

## 3. Release and tooling facts (hard-won)

- **Scripts**: `scripts/testflight.sh <build>` (iOS archive, sign, upload; edits `App/project.yml` build number, so run `git checkout -- App/project.yml` afterwards but **never with uncommitted target edits**), `scripts/testflight-mac.sh <build>`, `tools/asc_wait.mjs <n>` (poll until VALID; loop it), `scripts/submit.sh <build> <version>` (swap waiting submission, metadata, iPhone+iPad screenshots, notes, submit), Mac: `PLATFORM=MAC_OS node tools/asc_swap.mjs <v> <build>`, `PLATFORM=MAC_OS node tools/asc_screenshots.mjs <v> build/store/raw-mac`, `node tools/asc_mac.mjs <v> <build> build/review-notes.mac.txt`, `PLATFORM=MAC_OS node tools/asc_submit.mjs <v>`.
- **BUG FIXED, remember it**: `tools/asc_swap.mjs` used to cancel *the first waiting submission of any platform*. With iOS and Mac both waiting it cancelled the Mac one while trying to swap iOS (and the iOS attach then failed with 409). It now filters by `PLATFORM`. Any new ASC script that looks up a submission must filter by platform.
- A version in review closes its TestFlight train once **approved**: new builds then fail export ("train version is closed") until `MARKETING_VERSION` is raised. While a version is merely waiting, more builds can still be uploaded to it.
- Only one version per platform can be in review. A cancelled version record (DEVELOPER_REJECTED) blocks creating a new version: **rename it** (PATCH `versionString`) or swap the build into it. The first Mac version cannot have "What's new".
- JWT tokens expire in about 20 minutes (a long screenshot upload once failed NOT_AUTHORIZED: just re-run).
- Typical build cycle: commit, push, run `scripts/testflight.sh N; scripts/testflight-mac.sh N+1`, wait for both VALID (about 10 to 25 minutes), then submit. Build numbers used this stretch: 47 to 69.
- Standing permissions from Matteo: submit to App Review **only when he says so** (he said it for 1.6, 1.6.1, 1.6.2 and this swap); after he says "deploy/submit" do every remaining step yourself; sessions do not merge PRs. Personal project: nothing goes to the Defacto Notion Harness or Linear ("Nothing logged: personal project").

## 4. Tests

- `node tests/run.mjs` runs 21 suites (about 55 s): puzzles, lessons, explain, pgn, drills, openings, palette, review, game-mistakes, screens, layout, xp-and-daily, weak-spots, low-power, theme-picker, online, polish, otb, haptics, classics, bundle. `node tests/run.mjs name ...` for some. `node tests/lessons.mjs --all c8` plays the theory chapter through the UI. `node tools/academy-validate.mjs js/academy/content/c8.js` validates a chapter (legal FENs, text limits, no long dashes, no emoji).
- Known flake pattern: tests that read ratings or timing can fail once under load (puzzles, polish). Rerun the single test before suspecting the code. The polish flake was a real test race (revealing a solution costs rating); fixed by reading the rating after the reveal finishes.
- A click right after a mouse drag is swallowed for 450 ms on purpose (`root._noClickUntil` in `bindBoard`): tests must wait 600 ms.
- Counts hard-coded in tests: `screens.mjs` expects 9 `.chapter-row2` (8 chapters + Classic games row).
- Headless screenshots are the way to check layout: write a throwaway `tests/zz-*.mjs` using `lib.mjs` (`t.newPage({viewport})`, `t.onboard(page, "casual")`, `t.seed(...)`), save into `$CLAUDE_JOB_DIR/tmp`, then delete the script. Always check 375x667 and 320x568 as well as 390x844 and 820x1180.
- `tools/sf-check.mjs "<fen or startpos>" "<SAN moves>" [ms] [multipv]` runs the bundled Stockfish through node and prints the top lines (White's view). Use it before stating any chess fact.

## 5. Design and code rules Matteo cares about

- **iPhone first.** Never break iPhone size. All iPad/desktop rules live inside `@media (min-width: 700px)`.
- Boxed cards with a clear action button, equal shapes, no flat hairline rows. Black line icons only: no emoji, nothing coloured. Breathing room without resizing things.
- No em or long dashes anywhere (use a hyphen); British spelling ("Practise"); never name bots in explanations ("your opponent"); English replies, short, titled bullets.
- **CSS class collisions bit us**: never name a new class `.turn`, `.top`, `.bottom`, `.hidden`-adjacent names; they have global styles (a pill and a circle appeared on the clock strips). Prefix new UI (`otb-`, `gv-`).
- A `position: fixed` sheet must be a top-level sibling of the views, not inside a `<main>`.
- Use `$CLAUDE_JOB_DIR/tmp` for scratch files; write files through Bash heredocs if the Write tool is blocked in that cwd. Update `docs/LEARNINGS.md` and the memory file `~/personal-agent-memory/.claude/memory/project-knight-school.md` before ending a session, push both.

## 6. Content method (how to add lessons or games without inventing facts)

- **Never state a chess fact you have not checked.** chess.js for legality, mates, castling and draw rules; `tools/sf-check.mjs` for evaluations ("draw", "wins", best move). This caught a wrong claim of mine (after 4.Qf3 Nf6 the knight blocks the f-file, so Qxf7 is impossible) and swapped colours in a famous game (Fischer was White against Spassky; legality alone would not have caught it, so also re-read player names).
- Diagrams: take them from sources that are already verified (the puzzle set `data/puzzles/*.json`, mates confirmed with chess.js; brute-force searches; the positions in c4). Lichess's puzzle tag "interference" is loose (mostly forks): do not use it as an illustration. Underpromotion example found by brute force: `8/5P1k/5K2/8/8/8/8/8 w` (f8=Q stalemates, f8=R mates in 2).
- **Lichess Practice gap check (done 2026-12-31).** Covered in chapters 1 to 7: piece checkmates, mate patterns, knight and bishop mate, pin, skewer, fork, discovered attacks, double check, overloaded pieces, zwischenzug, x-ray, deflection, attraction, undermining ("remove the guard"), Greek gift (Bxh7), zugzwang, key squares, opposition, Lucena, Philidor, queen against pawn. Added in c8 section 6 and 7: interference, clearance, desperado, counter check, underpromotion, Lucena bridge step by step, Philidor sixth rank, checks from far away, rook-ending checklist. **Still thin or missing**: "7th-rank rook pawn against queen/rook", "passive rook against rook", Vancura position, intermediate and practical rook endings as their own lessons; interference, desperado and the rook-ending pages have **no diagram** (text and quiz only) because no verified example was at hand. Good next job: engine-verified diagrams for those.
- Theory text limits (validator): read text 900 chars, quiz prompt 120, options 80, done 130, hint 140, titles 40 to 50. No long dashes, no emoji.
- Explainer honesty rules from earlier rounds still apply (see "What went wrong" and the explainer audit sections): explanations must match the engine line; `node tools/audit-explainer.mjs 320` after any wording change.

## 7. Open ideas and risks (not promised to anyone)

- Classic games: more games (Immortal Zugzwang, Capablanca, Tal, Carlsen), a "guess the move" scoring mode, eval bar in the viewer, per-game Elo of the players.
- OTB: save/resume, a move list, landscape layout for iPad with clocks left and right, sound alert at low time.
- Update the 1.6.2 store text to mention Classic games when a later version goes out (`appstore/metadata.json`, `whatsNew`).
- Sound on a real device is still unverified (Settings has a "Test sound" button that prints a diagnostic line).
- The Mac app has only been archived and uploaded, never launched from a build in a session: run it once.
- Flaky-test hygiene: any test that measures ratings or timers needs to wait for animations to finish before reading state.

## 8. Where the other memory lives

- `~/personal-agent-memory` (private repo `matteopepitoperso/personal-agent-memory`, symlinked as `~/.claude/memory`): `project-knight-school.md` (current state, kept in step with this file), `explanations-must-match-the-engine-line.md`, `asc-api-gotchas.md`, `github-push-uses-https-not-ssh.md`, `cloud-session-work-can-vanish.md`. Update and push after changes.
- Other docs in this repo: `docs/ACADEMY.md` (lesson authoring), `docs/BACKLOG.md`, `docs/BOT-RATINGS.md`, `docs/ONLINE.md`, `appstore/PLAYBOOK.md` and `appstore/NEXT-STEPS.md` (store process), `tests/README.md`.


## Architecture

| Part | Choice | Why |
|---|---|---|
| App | Static web app (`index.html`, `app.js`, `js/`) in a SwiftUI + WKWebView shell (`App/`) | One codebase for web and iOS. |
| Hosting | Static files at `matteomajnoni.com/knightschool/play/` (site repo `public/knightschool/play/`) | Permanent and free, like the other apps. Freebuff previews die with the session. |
| Account | Sign in with Apple, native in the shell | Same pattern as Dump. The Apple user ID is stable across devices. |
| Sync | iCloud key-value storage, key `state.<appleUserID>` | No server, no container to create. State is a few tens of KB, the limit is 1 MB. |
| Bridge | `apple` message handler (sign in, sign out, delete) and `cloud` handler with reply (pull, push) | The page stays plain web code and works in a browser too. |

## What went wrong, and the rule it gave us

- **The project only existed in a Freebuff web session.** Copy it to GitHub while the preview is live.
- **The app record cannot be created by the API.** Create it in the App Store Connect website.
- **"Knight School" was already taken as an app name.** Names are unique across the whole store. The
  record is "Knight School Chess Tactics". The name under the icon (`CFBundleDisplayName`) stays short.
- **The page ignored programmatic form input.** In the New App dialog, `form_input` did not register for
  the language, bundle id and SKU fields. Use a real click, then type (select-all first for a field
  that already has text) and press Return for dropdowns.
- **No email arrived for TestFlight.** A build is not shared until a beta group exists with a tester in
  it. Internal testers also need the invitation call, and they see the build in the TestFlight app.
- **Enabling a capability by API needs its settings.** `APPLE_ID_AUTH` needs
  `APPLE_ID_AUTH_APP_CONSENT: PRIMARY_APP_CONSENT`. `ICLOUD` needs `ICLOUD_VERSION: XCODE_6`.
- **A web shell loads its code from `AppURL`.** A change to the web part is invisible in the app until
  the hosted copy is updated. Publish the site first, then upload the build.
- **A worktree starts from `origin/main`.** Merge the branch that holds the unmerged work before
  building, or you build the old bundle id.

## Sign in with Apple

- Apple sends name and email only on the first sign-in. Save them in iCloud so a second device has them.
- Check `getCredentialState` when the page loads and sign out if the user revoked access in Settings.
  Only treat `.revoked` as signed out, not `.notFound`.
- Apple requires a way to delete the account inside the app. "Delete account and data" removes the
  iCloud keys, the local account and the local progress.

## Testing without a device

- Fake the bridge in a headless browser: `window.webkit.messageHandlers.apple` and `.cloud`. Cover three
  cases: signed out, signed in with progress in the cloud, signed in with an empty cloud.
- Check the signed entitlements: `codesign -d --entitlements - <archive>/Products/Applications/<App>.app`.
- SourceKit shows false errors for single files of the iOS target. Trust `xcodebuild`.

## Mobile design, as the owner saw it on TestFlight build 1

- **White bars at the top and bottom.** SwiftUI keeps a `WKWebView` inside the safe area, and the page
  background shows through. Fix: `.ignoresSafeArea()` on the web view, `contentInsetAdjustmentBehavior =
  .never`, `viewport-fit=cover` in the page, and `env(safe-area-inset-*)` padding in the CSS.
- **Hairlines between board squares.** A repeating `conic-gradient` on the board seams at fractional pixel
  sizes. Fix: every square paints its own solid colour, and JS sizes the board to a multiple of 8 pixels
  (`fitBoards` in `app.js`). Highlights are square, not rounded.
- **A blank gap in the Play tab.** The empty board and player strips showed before a game. Fix: hide the
  board with `#view-play:has(#playSetup:not(.hidden))` until a game starts.
- **Tabs.** A fixed bottom bar with line icons and 10 px labels, like Pacenotes: flat, one accent colour for the
  active tab, safe-area padding. The old top pill tabs did not fit a phone.
- **Board styles** are CSS variables set from `js/themes.js` (classic, medieval, fantasy, forest, ocean,
  midnight, candy, castle). A texture is a pseudo-element on the board, so pieces stay crisp. Pieces use
  their own colours, no grey filters.
- **Faces** are bundled SVGs from DiceBear Lorelei (CC0), generated offline with the npm packages, one file per
  character in `assets/avatars/`. No hotlinking, so they work offline.
- **Rating over time** needs data from the start: `addHistory` in `store.js` writes `ratingLog` and the daily
  streak, so puzzles, bot games and league games all count. The chart is plain SVG, no library.
- **Daily streak** counts days played in a row (not puzzles solved in a row). A missed day shows 0.
- **Reminders** are local notifications scheduled by the shell (`Reminders.swift`): 18:30, at most 3 days ahead,
  re-armed on every launch and every game. The permission prompt appears after the first puzzle or game, or when
  the switch is turned on, never at launch. Knight School has no correspondence games, so no push is needed.
- **New Swift file, old project.** XcodeGen only picks up a new file when you run `xcodegen generate`.
  `scripts/testflight.sh` does that; a plain `xcodebuild` does not.
- **The simulator had no network** in this session (even Safari hung), so the layout was checked in a
  phone-sized headless browser (440 x 900 at 2x), and the web-to-native bridge was faked.

## Before the first App Store submission

Lessons from Dump, Élysée 2027 and Pacenotes, with Knight School's status.

| Check | Why | Status |
|---|---|---|
| Launch on the newest simulator runtime | iOS 27 kills apps without the scene lifecycle at launch (Élysée build 3). SwiftUI `App` is fine. | To do (simulator run) |
| Not "just a website" (Guideline 4.2) | Web-shell apps get rejected for minimum functionality. Native Sign in with Apple and iCloud sync help; say so in the review notes. | Risk, keep in the notes |
| Offline state | A blank page on no connection fails review. | Done: "You are offline" page with retry |
| Screen recording and review notes | First submissions get 2.1 "Information Needed": record on a real device from launch, including sign-in and account deletion. Apple accepts one attachment, so join clips. | To do (`appstore/review-notes.txt`) |
| Account deletion in the app | Required once accounts exist. Test on a device. | Built, untested on device |
| App Privacy answers | No API. Fill in the website. | To do |
| Support email and URLs | Must be real, no placeholder. | Done: `hello@matteomajnoni.com` (confirm it receives mail) |
| Export compliance | `ITSAppUsesNonExemptEncryption` is false in `Info.plist`. | Done |
| Version train | Once a version is approved its train closes: bump `MARKETING_VERSION` for the next upload. Only one version can be in review. | n/a yet |
| TestFlight first | Submit to App Review only when the owner says so. | Rule |

## Submission tooling and process

- **`asc_metadata.mjs` created the French listing twice.** Creating an `appInfoLocalization` also creates the
  version localization, so the second POST fails with 409. The tool now re-reads the version localizations
  before deciding to create or update (fixed here and worth copying into the template).
- **Store screenshots without a simulator.** A phone-sized headless browser (viewport 440 x 956 at 3x gives exactly
  1320 x 2868) captures the real web app with seeded data, then a second page frames each shot with a caption and
  a dark phone border. Only the 6.9" slot is needed because the app targets iPhone only. Look at every shot.
  `playwright-core` from npm plus the browser Playwright already cached avoids a browser download.
- **Review contact.** `asc_release.mjs` needs a first name, last name, phone and email. Reuse them from another
  app's `appStoreReviewDetail` of the same owner, through the API, into environment variables. Never print the phone.
- **A new build can take over ten minutes to appear in `/v1/builds`**, not only to become VALID: an empty list
  means processing, not failure. Poll with the version filter.
- **The Cloudflare check on a site PR shows failure for preview builds.** The build on `main` after the merge
  succeeds, and the live site stays on the old version if it fails. Judge by `main`, then curl the new files.
- **Stacked PRs.** Merge the first with a merge commit (not squash), retarget the second to `main`, then merge it.
- **Harness limits that cost time.** In a worktree session, git commands that `cd` or use `-C` into another repo
  are refused, and so are some heredocs. Use a subagent for git work in other repos, and write files with the
  file tool, then `cat` them where they need to go.
- **Own the simulator.** Create a dedicated one, shut it down and delete it when done. Network inside it can hang
  for a whole session; do not block the release on it.

## Review submission, onboarding and delete (second round)

- **`confirm()` does nothing in a WKWebView without a `WKUIDelegate`.** It answers "no" silently, so "Delete
  account" and every "are you sure?" button looked dead. Implement `runJavaScriptConfirmPanel...` and the alert
  version with a `UIAlertController`. Test destructive buttons on a device, not only in a browser.
- **Onboarding screen.** The first screen in the app offers Sign in with Apple and a plain "Continue without an
  account" (do not force a sign-in for an app that works without one). It comes back after sign out or delete.
  The web page shows it only when the native bridge exists, so the website stays a normal page.
- **Account actions at the top of Profile**, with a sentence saying what delete removes.
- **Submission was blocked by two China-only compliance forms** (security assessment, AI-generated content).
  The clean answer is to switch mainland China and Vietnam off in availability (`asc_territory.mjs off CHN VNM`).
- **Age rating gets new questions over time.** `gunsOrOtherWeapons` takes `"NONE"` (a string) and the API wants every
  answer in the same PATCH, so the tool's one-by-one retry never succeeds. Send the full set.
- **Content rights.** Third-party material with open licences (Lichess CC0, Cburnett CC BY-SA, DiceBear CC0) means
  `USES_THIRD_PARTY_CONTENT`. `asc_release.mjs` resets it to its default on every run, so patch it again after.
- **App Privacy** answer "No, we do not collect data" is right when nothing leaves the device except Apple's own
  sign-in and iCloud. Publish it after saving, or it stays a draft.
- **A build can sit in PROCESSING for over an hour** (build 3) while the next upload (build 5) is valid in
  minutes. Upload another build instead of waiting, and use whichever is valid first.
- **Replacing a submission:** `PATCH /v1/reviewSubmissions/<id>` with `canceled: true`, wait for
  `DEVELOPER_REJECTED`, run the release script with the new build, patch content rights, then submit again.
- **A walkthrough video can be recorded headless** (Playwright `recordVideo`, then `ffmpeg` to H.264 mp4). Say in
  the notes how it was captured and which native parts it does not show.

## Audio, animation, evaluation bar and game review (third round)

- **Sound without files.** `js/sound.js` synthesises everything with the Web Audio API (a wooden knock plus a low
  thud for moves, heavier for captures, bells, a win arpeggio, a soft buzz for a wrong puzzle move, a streak fanfare)
  and a quiet generative ambient loop (slow chords and sparse bells). No licences, nothing to download, a few KB.
  Audio only starts after a tap, so the first tap unlocks it; it stops when the app goes to the background.
  I could not listen on this Mac in the headless browser: the sounds are checked for errors, not for taste.
  Both are switches in Profile (sound effects, music). Haptics go through a `haptic` message to the shell.
- **Piece animation.** The board is rebuilt on every draw, so a slide started on the new piece was wiped by the next
  draw (the bot starts "thinking" a few ms after your move). Fix: remember the slide's start time and resume it on the
  rebuilt squares with a negative `delay`. Timing: 210 ms plus 20 ms per square (about 250 ms for a knight, 350 ms
  at most), ease-out, castling slides the rook too. Slow enough to follow, fast enough to feel smooth.
- **Who is ahead.** A bar next to the board plus one plain sentence ("You are slightly ahead"). It comes from the
  app's own alpha-beta engine (`analyze` in `js/engine.js`) in a second Web Worker, so the bot is never slowed down.
  Not Stockfish: it is strong enough to see hung pieces, captures and mates a few moves deep. Stockfish is GPL, which
  does not fit the App Store, so do not bundle it.
- **Game review.** `js/review.js` analyses every position once (about 0.3 s each, with a progress bar), grades each of
  your moves by centipawns lost (best, good, inaccuracy, mistake, blunder), shows an accuracy score, a graph of who was
  ahead, the three biggest turning points with the recommended move and a reason (allows a mate, allows a capture,
  misses a mate), and lets you step through the game. Games keep their moves and your colour, so History rows are
  tappable to review older games.
- **Rebuilding the DOM kills running animations.** Any feature that animates elements which are re-rendered needs a
  way to resume the animation. Check with `element.getAnimations()` right after the action.

## Offline first, Stockfish and honest bot ratings (fourth round)

- **The owner wants to play on a plane.** So the web app ships inside the iOS app: `scripts/sync-web.sh` copies
  it to `App/Web` (git-ignored) before every build, and `AppSchemeHandler.swift` serves it under `app://local/`.
  A custom scheme, not `file://`, because the page uses ES modules, `fetch` and Web Workers. Opening the app, puzzles,
  bots, the engines and the review all work with no connection. Only Sign in with Apple and iCloud need a network, and
  iCloud key-value storage queues writes and syncs by itself later, so progress and the streak catch up when the phone
  is back online. Side effect: the page origin changed from `https://matteomajnoni.com` to `app://local`, so
  `localStorage` starts empty once (progress for signed-in users comes back from iCloud).
- **Proving offline without a screen.** The simulator in this session had no network and could not paint web
  content (even its Safari showed a blank page), so screenshots were useless. A `#if DEBUG` probe in the shell now logs
  what the page really contains after load (`KS-PROBE`: URL, title, tab bar present, onboarding visible, script
  errors) and runs a Stockfish search through `callAsyncJavaScript` (`KS-SF`). Read them with
  `xcrun simctl spawn <udid> log show --last 3m --predicate 'eventMessage CONTAINS "KS-"'`. Result: it loads from
  `app://local/`, no script errors, Stockfish answers in about 380 ms.
- **Stockfish 19 (lite, single thread)** from the npm package `stockfish`: about 1.8 MB of WASM plus a 28 KB loader,
  no special headers needed (the multi-threaded builds need cross-origin isolation). `js/stockfish.js` speaks UCI to it
  in a worker; `js/analysis.js` uses it for the evaluation bar, hints and review and falls back to the built-in engine.
  GPL-3.0, so the repository carries `LICENSE` and `NOTICE.md`, the app credits it, and the source must be public.
- **Bot strength must not depend on the device.** The engine searched for a wall-clock budget, so a slower phone played
  weaker. Levels now have a node cap (`nodes`) and the clock is only a safety net.
- **Measure, do not label.** `tools/calibrate-bots.mjs` plays each bot against Stockfish at fixed Elo
  (UCI_LimitStrength, minimum 1320) and against the next bot, and `tools/calibrate-summary.mjs` turns the scores into
  ratings. The bot labels come from those measurements, not from a guess. Caveat: Stockfish's Elo scale is anchored to
  engine rating lists (CCRL), which is not the same pool as human online ratings.
- **Run long jobs with a real throttle.** `jobs -r | wc -l` inside a `cat | while` loop sees nothing, so every match
  started at once and the Mac crawled. Use `xargs -P 3` and `nice -n 15`.

## An app-like design (fifth round)

- **The brief.** "Very app-like, not a bunch of text and squares. Not too childish, but game enough." So: a dark navy
  theme with gold for the main action (not neon green and cartoon), icons instead of words, characters instead of
  rows, and motion with meaning.
- **What changed.** One dark stylesheet with colour tokens (no hard-coded light colours left). A header with the
  league crest, the streak flame and a daily-goal ring. A floating tab dock. A full-width board with round icon buttons
  (flip, hint, take back, resign) and a coach bubble instead of text cards. Opponents as portrait cards in three
  groups with difficulty dots, the adaptive coach as a gold hero card. A face-to-face versus card in the league. A
  collapsible moves tray. Streak, chart and review restyled for dark. Press states and a short fade on every view.
- **Keep the element ids when you restyle.** The scripts find elements by id, so the markup was rebuilt around the
  same ids and only a few scripts changed (header, opponent cards, league status). Run the headless tests after.
- **Native side follows the page.** `preferredColorScheme(.dark)` for a light status bar, the same background colour
  in SwiftUI, and a dark offline page.
- **Going public (GPL).** Stockfish is GPL-3.0, so the app's source must be public while the app ships with it: the
  repository was made public on the owner's explicit go, after scanning the files and the history for secrets
  (none; the team, key and issuer ids are identifiers, not secrets). Making it private again while the app is on the
  App Store would break the licence's source offer (it must stay available for at least three years after the last
  distribution), and forks already made stay public. To close it later: ship a version without Stockfish first.

## Game rules and first-run tips (sixth round)

- **The owner asked: is it understandable, and can I set the rules?** Honest audit: nothing explained puzzles or
  the league, tapping a bot started a game at once, the colour was random, "clocks" only counted up, and hints
  were always on.
- **New game sheet.** Tapping an opponent opens a bottom sheet: colour (white, random, black), clock (no clock,
  bullet 1+0 and 2+1, blitz 3+2 and 5+0, rapid 10+0 and 15+10) and help (hints and take backs, the evaluation
  bar). It remembers the last choice in `profile.game`. League games keep fixed rules.
- **A real clock.** Countdown per side, increment added after each move, tenths of a second under ten seconds,
  red when low, the side to move outlined. A flag fall ends the game. The bot thinks for about 1/30 of its remaining
  time, so a one-minute game stays fast (own engine: `budget`; Stockfish: `movetime`).
  Test it by making `performance.now` run 40 times faster in the page, not by waiting a minute.
- **Rated or casual.** Using a hint or a take back marks the game casual: it counts in the record, not the rating.
  The sheet says so, and the player strip shows "casual".
- **Tips.** A short card on Puzzles, Play and League the first time, dismissed with "Got it" (`profile.tips`),
  brought back from Profile.
- **Hidden help really hides.** With help off the hint and take back buttons are removed, and with the evaluation bar
  off the board takes the full width (the width helper ignores hidden bars).

## Owner feedback after build 10 (seventh round)

- **Header is a shortcut.** The shield, rating, streak and daily ring are buttons that open Profile, where the
  rating graph and streak live. Anything that looks like a stat on a phone gets tapped.
- **No zoom on an app.** Viewport `maximum-scale=1, user-scalable=no`, `touch-action: manipulation`, no text
  selection or callout, `gesturestart` and `dblclick` prevented. Do NOT block a second `touchend` within 350 ms:
  it swallows fast legitimate taps on the board (select piece, tap target).
- **Legal and credit text lives in Profile**, not under the main screen. Footnotes about ratings ("~ is
  measured") are noise: remove them, keep the `~` only where a number is an estimate.
- **A label over a face is invisible.** The Stockfish tag was an absolutely positioned `::after` hidden by the
  avatar. Put labels in the flow, next to the name.
- **Profile picture.** Preset faces plus a photo: crop square, draw to a 160 px canvas, `toDataURL("image/jpeg",
  .82)` (about 8 KB), stored in `profile.avatar` so it syncs. The iOS file input offers "Take Photo", which crashes
  without `NSCameraUsageDescription` (and add `NSPhotoLibraryUsageDescription`): set both in `project.yml`.
- **Ongoing games.** Every game is saved after each move (`state.ongoing`: SAN moves, colour, clock, rules, opponent
  and level object, never just a level id, because Stockfish levels are built on the fly). The Play tab lists them,
  Resume replays the moves. League games carry `round` and `season`, so a stale one is hidden and the league
  button reads "Resume round N". A game with no move yet is not saved. "Play again" must not carry the `resume`
  field. State is loaded after the views are built, so render lists from the subscribe/updateAll path, not only at
  construction.

## Owner feedback after build 11 (eighth round)

- **A floating tab bar shows the page through the gaps.** Make the bar solid, full width, flush with the bottom and
  padded by the safe area. It reads as native and nothing leaks behind it.
- **Let a wrong move play out.** In a puzzle, put the wrong move on the board, let the engine answer it (Stockfish,
  about 220 ms), hold for a beat, then take both back and buzz. The player sees why it fails. Lock the board during
  it and bail out if the puzzle changed meanwhile.
- **Hints in steps.** After the first miss the piece to move glows; after the second, its target square too.
  A "Solution" button stays for the rest.
- **Name is editable in place.** Tap the name on Profile, type, Enter. A name you set beats the Apple or sign-in
  name. Capped at 20 characters.

## Replacing the build in review (ninth round)

- **Swap without the release script.** `asc_release.mjs` needs the review contact in env vars and resets content
  rights. To swap a build on a version that is waiting: PATCH the review submission `canceled: true`, wait until
  the version is `DEVELOPER_REJECTED` (about 20 s), PATCH `/relationships/build`, run `asc_screenshots.mjs`,
  delete the old review attachment (Apple keeps one) and run `asc_review.mjs <ver> <notes> <mp4>`, then
  `asc_submit.mjs <ver>`. Contact details and content rights stay as they were.
- **Screenshots from headless Chrome.** A 440x956 viewport at device scale 3 gives exactly 1320x2868 (the 6.9"
  slot). Dismiss tip cards and wait out toasts and confetti before each shot; browser-only buttons (a web sign-in)
  must not appear, scroll past them.
- **The owner's phone recording**: 1126x2436 HEVC, 79 MB, compressed to 3 MB with
  `ffmpeg -vf scale=720:-2 -c:v libx264 -crf 27 -c:a aac -b:a 96k -movflags +faststart`. Check a contact sheet
  (`fps=1/5,tile`) for personal details first. Say in the notes if it starts already signed in.
- **macOS file names** can contain a narrow no-break space before AM/PM; find the file with `ls | grep`.

## The Academy (tenth round)

- **What it is.** A free, unlimited, Duolingo-style course in a new first tab, Learn: 6 chapters, 36 sections,
  about 190 lessons, 1,260 steps (`js/academy/content/c1.js` to `c6.js`, format in `docs/ACADEMY.md`). No energy, no
  lives, no paywall: a wrong answer explains itself and you retry. Everything is open; the app only marks a
  recommended next lesson from your chosen level (complete beginner, casual, advanced).
- **Learning by doing.** The owner's rule: everything is a puzzle or a series of moves. At least 80% of a lesson's
  steps are interactive, at most one text card and one multiple-choice step, and the teaching text sits on the step
  you must do (`text`). Rules lessons are made of moves too.
- **Puzzles are homework.** Lessons carry `themes`; finished lessons make those puzzle themes "Homework" in the
  Puzzles tab, plus the two themes you miss most. One tap serves real puzzles on them.
- **Content is checked by the engine.** `tools/academy-validate.mjs` checks structure, legal positions and moves,
  and that every answer is Stockfish's best move (or within 0.3 pawns), that mates exist within `maxMoves`, and that
  `squares` targets match the real moves. It caught illegal positions (chess.js accepts a position where the side
  not to move is in check, the engine rejects it) and a wrong "fork" that loses the knight. Engine scores vary a
  little between runs: when two moves both win by a wide margin, set `check: "legal"` on the teaching move.
- **Writing 1,200 steps took six parallel authors** (one chapter each, a written brief, the validator as the
  referee, about 25 to 35 minutes each). Send a design change to running authors with SendMessage; validate their
  work yourself, do not trust the report. Cap parallelism so the Mac stays responsive (`nice -n 10` for engine runs).
- **Stockfish under Node.** The bundled `assets/engine/stockfish-19-lite-single.js` runs as a UCI process if copied
  to a folder with `{"type":"commonjs"}` next to its `.wasm`. Do not send `setoption Hash` or `Threads`, the wasm
  build exits.
- **Testing a course through the UI.** A robot that answers every step from the data caught nothing the validator
  missed but proves the player: for `play` steps, let a second Stockfish choose the player's moves and mirror the
  in-app engine's reply from the highlighted squares. Mate and promotion both ended correctly.
- **Board marks.** `drawBoard` takes `marks: { squares: [{ sq, color }], arrows: [{ from, to, color }] }`;
  arrows are an SVG layer scaled to the board (squares as units).

## Owner feedback after build 13 (eleventh round)

- **Drag and drop, everywhere.** `bindBoard` in `js/board.js` now supports dragging: past 8 px the piece is picked up
  through the normal `handler(square)` (so every board and every rule keeps working), a floating copy follows the
  finger, and a drop plays `handler(target)`. The click that ends a drag is ignored for 450 ms. The board and its
  squares need `touch-action: none`, because the global `touch-action: manipulation` on buttons still lets the page
  scroll under a drag. Use window-level pointer listeners: the board is re-rendered when the piece is picked up.
- **Onboarding that looks like an app.** A logo, one question ("How well do you play?"), three rows with a real
  piece each, a radio check, and a Continue that stays disabled until you choose. Cards with a number badge and a
  tap-to-commit look like a prototype.
- **A toggle that re-opens itself is a bug.** The recommended chapter was re-opened on every render, so tapping it
  never closed it. Auto-open once, then leave the toggles to the user.
- **Levels are pieces, and they unlock things.** Pawn, Knight, Bishop, Rook, Queen, King, Grandmaster, each with the
  real piece in a badge (`js/academy/levels.js`). Each level unlocks board styles (two new ones for King and
  Grandmaster), shown in the Profile as a ladder with what is coming, as locks with the level needed in the board
  picker, and as a "Level up! Unlocked: ..." line on the lesson result. A board you already chose stays yours.
- **Sound on iOS.** Web Audio in a WKWebView is silenced by the ringer switch, and a `pointerdown` does not unlock
  it: a finished touch does. Set `AVAudioSession` to `.playback` with `.mixWithOthers` in the app's `init`, and keep
  trying to unlock on every gesture until `ctx.state === "running"` (the old code removed its listeners after the
  first event). This cannot be tested headless: ask for a phone check.
- **Confetti.** CSS keyframes with `fill: forwards` freeze the pieces at the end and the layer is then removed, which
  looks like a bug. Use one canvas with a burst, gravity, air drag, a tumble and a fade to nothing, and remove the
  canvas when the last piece is gone.
- **A long path needs a way back.** A floating "My lesson" button with an arrow up or down appears when your next
  lesson is off screen, and scrolls to it (opening its chapter first).
- **A league game is a match.** No hints and no take backs (the buttons are hidden and the functions refuse).
- **See the game you are playing.** The move list is always open as a horizontal strip of tappable moves with step
  buttons (first, back, forward, latest). Looking back locks the board and shows a "Back to the game" pill (gold when
  a new move arrived). The opponent's last move also gets an arrow.
- **Review with arrows and a graph you can use.** Your move is drawn in red and the better move in green, with a
  legend; the "who was ahead" graph is tappable and draggable, mistake dots are tappable, and there are previous
  and next mistake buttons. Arrows come from `drawBoard`'s `marks.arrows`.

## Audit batch A (twelfth round)

- **Size the board to the room that is left.** A footer that grows (hint, error, explanation) must not cover the
  board on a 375x667 phone. The lesson computes the board width from `body.clientHeight` minus what is above it and
  re-fits on every banner change (ResizeObserver on the footer). `fitBoards` skips `#lessonWrap`.
- **Centred flex plus overflow hides the top.** `align-items: center` on a scrolling flex container makes tall content
  overflow equally on both ends and the top cannot be reached. Use `align-items: flex-start` with `margin: auto` on the
  child. Add a `max-height: 700px` media query: the iPhone SE class is 667 points tall.
- **A sticky action bar over a list is a bug on short screens.** Keep the primary button in the flow.
- **Re-check floating UI on every tab change**, not only on scroll and resize.
- **Drag and scroll can coexist.** `touch-action: none` only on squares that hold a piece (`.sq:has(img)`) and only when
  the board is not locked; empty squares and locked boards still scroll the page.
- **Tap targets of 44 points** for header buttons, and the faint and muted greys at 4.5:1 or more on every surface.
- **No-clock games** show "used 2.5 s" for each side, not a bare 0:00.

## Audit batch D (thirteenth round)

- **Never replace a whole save on sync.** `mergeStates(local, remote)` in `js/store.js` keeps the best of both
  (lessons by best stars, XP and counters by max, histories united by id, streak days united) and the merged result is
  pushed back. `node tools/test-merge.mjs` is the safety net: run it after any change to the state shape.
- **chess.js throws on an illegal move**, it does not return null. Any replay of saved moves needs try/catch and a
  visible error state, plus a Cancel for long jobs.
- **Dynamic Type in a WKWebView.** A hidden element styled `font: -apple-system-body` reports the user's text size;
  publish `size / 17` as `--ts` (clamped 1 to 1.35) and write every `font-size` as `calc(Npx * var(--ts, 1))`
  (a regex over `styles.css`, 157 rules). Re-read it when the app returns to the foreground.
- **Second cue for colour.** Review arrows: your move is dashed, the better move solid, and the legend says so.
- **The Lichess puzzle CSV.** `zstd` is more tolerant than Node's built-in zstd (it rejected the file's skippable
  frame). The build script uses `zstd -dc` first.

## Audit batch B (fourteenth round)

- **One XP currency.** Lessons, puzzles (5 first try, 2 after a slip, 1 with the solution) and games (10, 6, 4; half when
  casual) all call `awardXp()` in `js/academy/levels.js`. It adds to the level XP and to `xpToday`, and toasts when the daily
  goal is reached. The header ring is today's XP over the goal (20, 50 or 100, Profile). The header shows the level piece.
- **Daily puzzle without a server.** The same puzzle for everyone: sort the rating 1000 to 1600 short puzzles by id and
  pick `hash(today) % length`. Load the whole band first so the pool is identical on every device.
- **A big library needs lazy loading.** `js/puzzle-data.js` reads `data/puzzles/index.json` and loads only the rating
  shards near the player (and the ones a lesson asks for). `puzzles.js` widens the window when a rare theme has too few
  puzzles near you. Keep the old file as a fallback until the shards are proven.
- **Rating.** K 40 for 10 games, 32 to game 30, then 24; built-in bots count 30 percent less; a loss to a bot 300 or more
  below you costs at most 15.
- **Battery.** One evaluation per move pair (after the opponent's move), depth 10 and 110 ms, nothing in the
  background, and nothing in Low Power Mode (the iOS shell sets `window.__lowPower` and calls `window.onPowerState`).
- **Native hooks added:** `haptic` kinds (light, medium, rigid, success, error, selection) and `rate`
  (`SKStoreReviewController`, asked after a win or a 3-star lesson, at most every 120 days, only for people with a
  3-day streak or 5 lessons).
- **Bundling.** `scripts/bundle.mjs` (esbuild) makes `App/Web/js/app.bundle.js` and points the bundled page at it. Put the
  bundle inside `js/` so `new URL("./engine-worker.js", import.meta.url)` still resolves. A static splash covers the
  page until `boot()` has rendered. `npm install --no-save esbuild` is needed once per checkout.
- **Dev server** `tools/serve.mjs` now serves `.wasm` with the right type; Python's `http.server` is single threaded and
  stalls a test that loads many files at once.

## Theme picker (fifteenth round)

- **Do not scroll 24 pills.** A horizontal chip row hides most options. One "Focus" button shows the current theme and
  its puzzle count and opens a bottom sheet with the themes in groups (2-column grid, counts, the current one outlined).
  Homework and All tactics sit on top. Group lists live in `THEME_GROUPS` in `js/puzzles.js`; a theme shows only if
  the library has at least 20 puzzles for it.

## Regression suite (sixteenth round)

- **One command.** `npm test` (about 20 seconds) runs the node merge test and the headless browser robots in `tests/`;
  `npm run test:full` adds all six Academy validators, the lesson robot over every chapter and the bundled build.
- **Wait for the DOM, not the clock.** The scratch robots used fixed sleeps; the suite waits for specific elements or
  state (the opponent's reply square, `#lessonFoot.good`, `#themeSheet.hidden`). That is what keeps it stable.
- **Assert behaviour, not copy.** Tests check classes, counts, geometry and saved state, never sentences, so wording
  changes do not break them. Playwright `click()` often says "not visible" here, so `tap()` clicks through the DOM.
- **Chromium.** playwright-core only; the browser is found in `~/Library/Caches/ms-playwright` (headless shell) or via
  `PLAYWRIGHT_CHROMIUM`. Each test starts its own dev server on a free port.
## Batch E (seventeenth round)

- **Keep what people made.** Games are the user's own record: never cap them locally. Cap only the cheap puzzle log (60).
  Cap what leaves the device (newest 200 games, `forSync` in `js/store.js`) because iCloud key-value storage is small.
  `trimHistory` is used both when adding and when merging, so the cap cannot be bypassed by a sync.
- **Show the board before the work is done.** The review builds the position list in a few ms, so it shows the board and
  step buttons at once and fills the evaluation in as each position is analysed (`data.pending`); the summary appears at
  the end. Every function that reads `data.evals[cur]` must cope with a missing entry.
- **A milestone is a lesson that finishes something.** `celebrate(lesson, chapter, first)` returns an object only when
  this lesson was the last unfinished one of a section or chapter; replays do not repeat it.
- **Store screenshots come from a plain browser**, so web-only UI (the Freebuff sign-in link) leaks in. The capture script
  hides it; the iOS shell already hides it in the real app.

## Release routine (eighteenth round)

- **Two commands, one human gate.** `scripts/release.sh <build>` goes from merged `main` to a VALID TestFlight build
  (clean-tree and build-number checks, `npm test`, archive, upload, wait). `scripts/submit.sh <build>` puts a build in
  App Review: it cancels the waiting submission, attaches the build, rebuilds screenshots, applies listing text and
  review notes, submits. Only the second one needs the owner's go, because each swap restarts Apple's queue; it
  refuses to touch a submission that is `IN_REVIEW`.
- **What the scripts cannot know** lives in `appstore/RELEASE-CHECKLIST.md`: listing numbers still true (puzzle and
  lesson counts), screenshots rebuilt (web-only UI leaks in from a plain browser), App Privacy answers matching what the
  app collects, phone checks, and the rules that do not bend. It is written as a template for any app; the playbook
  links to it (section 0 and 14).
- **A step done by hand twice becomes a script.** Build 14 to 17 were swapped by hand (cancel, attach, upload, submit);
  the commands are now `tools/asc_wait.mjs`, `tools/asc_swap.mjs` and `scripts/submit.sh`.

## Correspondence chess server (nineteenth round)

- **Read the earlier apps first.** STRATTEO and Invasion already solved accounts, games, WebSocket, push and deploy.
  The chess server is that design with chess.js as referee: same library in the app and on the server, so no rules
  port, no test vectors, no fog of war.
- **Three ways in, one table.** A friend challenge (named opponent), an open seek (listed for everyone) and a share
  code are all one `games` row with status `invited`; accepting fixes the seats. Colours are decided at accept time
  (random with `crypto.randomInt`), ratings are snapshotted per seat at the start.
- **The server never changes ratings.** Decision: use the app's single game rating. Each client applies its own
  change with the opponent's snapshot, so the app keeps only a puzzle rating and a game rating.
- **Push badge from unsaved state.** The badge (games waiting for you) was computed from the database before the
  move was saved and came out one short. `turnsFor(uid, current)` takes the in-memory game. Test it.
- **A failing WebSocket test hangs `node --test`** (the open socket keeps the process alive). Close sockets in `finally`.
- **Clock rules:** a move resets the deadline (days per move: 1, 3 or 7); one warning push in the last 24 hours;
  a timeout loses only after both sides have moved (otherwise the game is cancelled, no rating change);
  unanswered invitations expire after 7 days.
- **Test the pure flow with a bot, the infrastructure by smoke test:** the API tests use an in-memory database, a
  fake push collector, an injectable clock and a fake Apple verifier. The deploy script ends with a body check on
  `/v1/health`.

## Online client (twentieth round)

- **Test against the real server, not a mock.** `tests/online.mjs` loads `server/src/app.js` with `openDb(":memory:")`
  in the test process, points the page at it with localStorage `ks-online-url`, and drives two or three browser
  contexts through the UI. Server and client can no longer drift apart unnoticed.
- **`bindBoard` adds window listeners on every call.** Build the game screen once and redraw it; never rebuild the
  board element and bind again. Same for panel click handlers: one delegated listener (`data-act`) on the overlay.
- **Count a finished game exactly once.** Updates arrive twice (the HTTP reply and the WebSocket) and again after a
  reload. The guard is the game id in `state.onlineDone` plus `gameId` in the history entry; `mergeStates` unions it.
- **A "back" button that closes the panel is a test trap.** In the robot, use a helper that goes to the list from
  wherever the player is instead of tapping the close button blindly.
- **Ignore the Apple token unless asked.** `onAppleToken` is only acted on after the person tapped Apple on the online
  screen, so a normal iCloud sign-in never silently creates a game-server account.
- **Deleting must reach the server.** The in-app delete flow calls `DELETE /v1/me` first and stops if the server is
  unreachable, so nothing is half deleted (App Review 5.1.1).
- **A bot is part of shipping online play.** Apple's reviewer cannot test a two-player feature alone, and a new player
  has no friends yet. KnightBot is a normal API client (not special code in the server), marked by a secret key, and the
  app must label it. Test it end to end with the real server and tiny delays.

- **`rsync --delete` deletes server-side secrets.** The first deploy removed `/opt/knightschool-server/.env` (bot
  key and login), so the bot could not start. Exclude `.env`, `keys` and `data` from the sync, and check the bot log
  after a deploy. A bot that starts before the server listens logs one failed tick and recovers on the next poll.
- **A deploy can be half done safely:** code, pm2 and the nginx site went up before the certificate step failed on the
  missing DNS record; the script is idempotent, so it is simply run again after DNS.

- **Check the store state before planning a swap.** For three days the plan was "replace the build in review"; version
  1.0 had already been approved and released, and the upload of build 18 failed with "Invalid Pre-Release Train: the train
  version 1.0 is closed". After an approval the next build needs a higher `MARKETING_VERSION` (1.1). Run
  `node tools/ship.mjs status` (or the versions API) before every release and read the state, do not assume it.
- **Cloudflare dashboard automation:** typing into a field failed with "Cannot access a chrome-extension:// URL of
  different extension" (another extension was in the way). Reload the page, then set fields by reference with `form_input`
  and click by `ref`; the DNS record was added that way. Sign-in (Apple password and two-factor) must be done by the owner.

- **Review credentials stay out of a public repo.** The notes are a template with `{{REVIEW_*}}` placeholders; the submit
  script renders them from a local file outside the repo, and the demo account lives on the production server.
- **App Privacy wizard in Chrome:** the page is a stack of dialogs (collect: yes; pick types; then per type purposes,
  linked, tracking, Publish). Select checkboxes by reference (`find` then `click` with `ref`), use fixed coordinates only
  for the repeated Next and Publish buttons, and verify by reloading the page and reading its text.

- **Submitting 1.1 (2026-12-18): three snags.** (1) `asc_metadata.mjs` tried to edit name, subtitle and privacy URL,
  which Apple locks once a version is live (409 "can not be modified"); it now leaves them alone when locked. (2) The
  review notes limit is 4,000 characters including the demo credentials: keep the template near 3,300. (3) A new version
  needs its own screenshots, build and notes: `scripts/submit.sh 18 1.1` does all of it and ended in WAITING_FOR_REVIEW.
  `releaseType` is AFTER_APPROVAL, so 1.1 goes live by itself once approved.

## Smooth lesson and Learn tab (twenty-first round)

- **A board sized to "the room that is left" shrinks whenever something below it grows.** The lesson board was fitted
  to the space above the footer, and the footer grew when feedback appeared, so the board shrank on every answer.
  Give anything that appears later (the feedback banner) its own reserved slot, keep the button row at a fixed
  height, and size the board once per step. `tests/layout.mjs` now fails if a banner moves or resizes the board.
- **Reserve room for text that changes length** (lesson prompt, lesson line, coach card), or the board jumps
  between steps.
- **Learn tab: one loud action.** One yellow "Up next" button; weak spots is a quiet text row; progress is a plain
  row, not a second card; "Change my starting level" sits at the bottom of the page.
- This change is in the web files only. The app bundles them, so it reaches the phone with the next TestFlight build.

## Release 1.2 (build 19)

- **A live version cannot take a new build.** 1.1 was READY_FOR_SALE, so the lessons polish shipped as 1.2: bump
  `MARKETING_VERSION` in `App/project.yml`, update `whatsNew` (EN and FR) and the first lines of
  `appstore/review-notes.txt` in a PR, merge, then `scripts/release.sh 19` and `scripts/submit.sh 19 1.2`
  (the second argument is the version; it defaults to 1.0).
- **Install deps in a fresh release worktree first:** `npm install` at the root and in `server/` (the `online` test
  needs it), and symlink `tools/node_modules`, excluded through the worktree's `info/exclude` so the clean-tree check passes.
- Build 19 is on TestFlight; 1.2 with build 19 was submitted on 2026-12-24 (WAITING_FOR_REVIEW).

## Duolingo-style lessons (twenty-second round)

- **Gameplay only.** The 111 multiple-choice and 23 text-card steps became `move` or `squares` steps; every step
  (except `puzzles`) has two short lines for a master who talks in a speech bubble: `say` (the instruction, max 90
  characters) and `done` (his reaction, max 130). The old `text` and `explain` are no longer shown. The validator
  now rejects `learn` and `choose` and requires `say` and `done`.
- **One fixed layout, like Duolingo.** Master row (fixed height), board sized once per step, one bottom bar of
  fixed height. Feedback replaces the buttons in that bar and the master answers in his bubble, so nothing resizes
  or scrolls. The previous round's reserved banner slot (about 200 pt of empty footer) cropped the multiple-choice
  options on a phone: reserve space for what appears later, but keep the total small.
- **Rewrite content as data, not by hand.** `tools/academy-dump.mjs` lists a chapter compactly; agents wrote
  `{lessonId: {stepIndex: {say, done, replace?}}}` JSON per section; `tools/academy-apply.mjs <section> <json>
  [--write]` merges it and validates the section in place (`academy-validate.mjs --only=<section>`). A diff against
  `origin/main` proved the 1,123 untouched steps kept their answers (fen, line, targets, marks).
- **Pre-existing engine disagreements** on a few untouched steps still show in the Stockfish validator (for example
  c2s2l2 alt moves, c3s2l2 step 2, c4s3l1 step 3). They flicker between runs; see the PR for the list.
- **Robot:** consecutive `puzzles` steps are played in one loop; skip the second one.
- **The master is Professor Aurelius**, drawn as original ink-on-pastel SVGs (white skin, black line, lavender
  circle) to match the bot faces: `node tools/draw-master.mjs` writes `assets/master/aurelius-{ask,good,bad}.svg`.
  The lesson swaps the face with the mood (thoughtful, happy after a right answer, unhappy after a miss). An SVG
  with a repeated attribute (two `stroke-width`s) is invalid XML and silently renders nothing: validate it.

## Release 1.3 (build 20)

- 1.2 went live, so the Duolingo-style lessons shipped as 1.3 with build 20: PR (lessons) merged, version PR (bump,
  What's new, review notes) merged, `scripts/release.sh 20`, `scripts/submit.sh 20 1.3` (2026-12-25, WAITING_FOR_REVIEW).
  Same recipe as 1.2: ask ASC for the version states first; a live version cannot take a new build.

## Game review that teaches (twenty-third round)

- **Full screen, nothing scrolls.** The review is an overlay like the lesson: close and accuracy, the slips (blunders,
  mistakes, small slips) and a thin timeline at the top, the board, one fixed-height explanation card, and a nav row
  with fixed columns anchored to the bottom, so the buttons never move with the text. `tests/review.mjs` steps through
  the whole game and fails if any of them moves, or if the view needs scrolling.
- **Explain with words, not pawns.** `js/review-explain.js` turns the engine's answer into reasons: the threat you
  ignored, the piece you left hanging, the mate you allowed or missed, what the better move wins. Tested on known
  positions in `tools/test-explain.mjs`. Stockfish's whole line (`pv`) is passed through `analyzeFen`.
- **Show the better move, with the reason, and let the player carry on.** On a slip both arrows are drawn (your
  move dashed red, the better move green) and the card says why. "Play this line" plays the better move and
  continues against the engine; "Try it yourself" lets you find it with two levels of hint first (any move that
  loses under 0.7 pawns counts). Both end in a sandbox game from the improved position with take-back.
- **One screen each for Puzzles and Play.** Puzzles keep the board, the feedback and the buttons; the daily puzzle,
  homework, themes and stats moved into a "Train" sheet, and the board is sized to the height as well as the width.
  Play opens on a single "Coach Ada" choice with the other opponents behind "Choose another opponent"; the record
  moved to Profile ("Your games": win rate by colour, peak rating, streak, average length, best win).
- **Practice is the review screen again.** "Practise N mistakes from your games" (Learn, Play, Profile) opens each saved
  mistake as a puzzle that continues: find the move, then "Play on from here", then the next one.
- **Focus mode in a game.** While a game is on (`body.in-game`) the tab bar is hidden, so the board, strips, buttons and a
  one-row move list fit one screen (the board is sized to the height). The leave button saves the game ("Resume it
  from Play"); Resign sits behind a "More" menu with a confirm; clocks read 0:12; captured pieces show as small icons; the
  mover's avatar pulses; the board flashes on check. Leaving the Play tab by any other route clears the class in `setView`.
- **Learn is one button and a list of chapters.** A chapter opens as a full-screen list of its sections and lessons
  (`#chapterView`). The rank card, the progress card and the "My lesson" arrow are gone.
- **Profile has three segments** (Stats, History, Settings) done with `data-seg` attributes and one CSS rule per segment.
- **XP numbers are hidden, levels are not.** The header shows "Next: Rook"; the daily XP goal setting is gone; the header ring is Elo.
- **Chapter 7, The middlegame** (plans, attacking the king, defending, trading and converting, coordinating pieces) was
  written as five JSON files by agents and checked with `tools/academy-check-section.mjs` (the validator in its real
  position, with Stockfish under `--full`). "Positions from your own games" is the practice of your saved mistakes, shown
  at the top of chapter 7.
- **Never let a "fit the screen" safeguard read padding that is not real.** `body` reserves room for the tab bar; in focus
  mode the bar is hidden, so a "give the overflow back to the board" loop shrank the in-game board to 245 px. The page
  padding is now zero-ish in focus mode (`body.in-game`), and the loop only runs for the two one-screen layouts.
- **Class names are global.** A new full-screen view called `.review` turned the old puzzle "Review" badge (`.badge.review`)
  into a full-screen overlay that swallowed every tap. The view is now `.review-screen`.
- **Finding the better move goes straight into the playable game** (no "Play on" button); the reason shows on top of the
  card until your first move. On your own moves the review board is live: a move is a try (or a "what if" on a good move).
- **Test explanations on a labelled corpus, not on a few examples.** `tools/eval-explainer.mjs` runs the explainer over
  800 real puzzles (40 per theme: fork, pin, skewer, discovered attack, back-rank mate, ...) and counts how many get a
  generic non-explanation: 12% at first (and no concept of pin, skewer or discovery at all), 3% now. An explanation can
  be true and still empty ("wins a pawn for free" for a knight fork on the king and queen): name the mechanism, use the
  engine's line, and when a mistake walks past a winning tactic say "You missed ...". Only claim "you win it next" when the
  forking piece cannot be taken. `tools/test-explain.mjs` holds the known positions.
- **Mistakes feed practice.** The worst blunders of each reviewed game are kept (`state.gameMistakes`, synced) and
  become a short lesson ("Practise N mistakes from your games" in Learn). A fixed mistake gives 5 XP.
- **Game over is one clear choice**: a bottom sheet with Review and Back to play (and Rematch). The last game stays
  one tap away in the opponent list. Games give 30/18/12 XP (half when you used help). The header ring now shows
  your game rating (Elo), not XP today.
- **A fixed element has no `offsetParent`.** Tests that waited for `offsetParent` on a button inside a fixed sheet
  hung; test `classList` or the bounding box instead.

## Open items

- Last write wins when two devices change progress while offline.
- Run on a real iPhone: the Apple sheet and iCloud sync are not tested on a device yet.
- Before the App Store: App Privacy answers, real support email, screen recording and review notes
  (see `appstore/PLAYBOOK.md`).

- **The store capture script must follow UI changes.** Focus mode hides the tab bar, so a capture that resigned and then tapped the League tab timed out. Leave a game with the cross (`#playLeave`), which brings the tab bar back.

- **A claimed tactic must survive one reply.** "Skewers the knight, the pawn behind is taken" was true on paper but the pawn was defended: a bishop for a pawn. Pin and skewer wording now requires the piece behind to be a net win (undefended, worth more than the attacker, or the king).
- **PGN is the bridge to other apps.** `js/pgn.js` (export with names/date/result, tolerant import, side from the player name, else ask). Imported games are flagged `imported`, never counted in your record, but feed review and mistake practice.
- **Calm board = less chrome, not fewer features.** Coordinates are a setting (off by default), one slim row per player, icon-only dock, no board frame in a game; the eval strip and the "who is ahead" text stay as the pro layer.
- **Review as highlights.** One big button walks the highlights (your slips plus up to two tactics you found), then the end of the game, then closes. The pills and the timeline stay (jump anywhere, see who was ahead); the card gets a status word (Even / Slightly ahead / Way behind), the professor face, a tint by severity, and "Go deeper" (evaluation before and after, the best move, the engine line). The board is still the way to fix a mistake, so there is no Fix move button.
- **A version in App Review closes its TestFlight train.** After submitting 1.4, new builds must be 1.5 (App/project.yml MARKETING_VERSION); build numbers keep going up.
- **Never say a thing twice in the card.** "You missed X: it wins a bishop" followed by "Better: X. It wins a bishop" was the same sentence twice; the first line now only names the miss, the Better line carries the reason, and filler ("was clearly stronger", "Your turn: play the green move") is gone. Grade slips in win chances, not pawns, so a winning side is not told it blundered at +12. A move that gives material on purpose must say so and show the line, or it looks like a mistake.
- **Judge by the longer line.** A "better move" or a "threat" that looks good for one move can lose a trade two moves later. The review now searches every position deeper (depth 16, 400 ms), then re-searches the 8 worst-looking slips much deeper (depth 20, about 1.1 s; a slip that disappears is dropped), the green arrow and your "try" are checked at depth 16, and tactical or threat wording is dropped when the engine line ends with you down material.

## 1.6 round (Matteo's ticked picks)
- **Today, not a list.** Learn opens on the next lesson, then flat rows (daily puzzle, a fix from your own game, your openings, a habit to fix) and this week's streak. The seven chapters sit behind "The full course". Flat rows with hairlines instead of boxes: Matteo does not like the boxes, UI options for each page come next.
- **Header = one identity chip:** your name, your level as a ring around the piece, two quiet chips (streak, Elo).
- **Puzzles:** one meta line, a ten-puzzle session bar (the tenth is a moment), the how-to line only for the first three puzzles.
- **Moments and haptics:** `js/moments.js` (level up, streak day, ten puzzles), stars land with a tap each, professor on the lesson-complete screen, a light haptic on tabs and buttons, new native kinds (heavy, soft, warning).
- **League:** before round one the six-row table of zeros is replaced by the ladder.
- **PGN export with a filter** (all, wins, losses, draws, white, black, last 10, without imported) and **habit to fix** from saved mistakes.
- **Endgame practice** (`js/drills.js`): five positions checked with Stockfish (KQ, KR, KBB, Lucena, hold the pawn draw) against the strongest engine; no rating, no history. **Opening trainer** (`js/openings.js`): your most played lines, the engine's verdict per move, practice on the flagged ones.

## Paper theme (Matteo's UI picks)
- The whole app is Paper now: parchment, ink and oxblood, serif headings (system serif, so no font download and it works offline). Done at the CSS variable level (`:root` in styles.css; the accent keeps the name `--gold`), plus the iOS shell (light colour scheme, parchment behind the web view). There is no Night switch: it would need a native bridge.
- **Flat hairline rows were rejected as hard to read.** Matteo wants boxed cards with a visible action: icon tile, title, one line, and a solid button (Play, Fix, Open). Boxes must be the same shape and height in a row (Import and Export buttons were not).
- Chapter path: colour banner with progress, big chunky nodes, check on done, Start/Next flag.

- **Colours are tokens, and Matteo plays with them.** `js/palettes.js`: six palettes plus eight action colours, applied live from Profile > Settings > Colours and remembered (`profile.palette`, `profile.action`). Default: Mono Ink with the slate action colour from "Slate and Terracotta" (Ink navy from "Ink and Brass" is one tap away). The earlier brights (orange, blue, red tiles) were hard to read on parchment: tiles and chapters now use dark earthy colours that carry white icons.
- **Three themes, final:** Sober (default: Mono Ink, charcoal action), Rust (warm parchment, rust action) and Night (the original navy with a gold action). `js/palettes.js` sets the CSS variables and posts `{dark, bg}` to the native `theme` message handler, so the iOS shell switches its colour scheme (status bar) and the colour behind the web view (`ThemeState` in App.swift). Anything that tints a surface must use `--glow`, `--bg`, `--surface` or `--text` with `color-mix`, never a parchment literal, or Night breaks.
- **Icons stay black line icons** (Matteo: no emoji, nothing coloured). His picks (artifact answers/icons2): books (Learn), spark (Puzzles), crown (League), white flag (Resign), layers (Go deeper), calendar (Daily), wrench (Fix), branch (Openings), user-plus (Play a friend), finish flag (Endgames), circled check (lesson done), and one chess piece per chapter (pawn, king, knight, rook, bishop, queen, crossed swords). Chapter icons are keyed by chapter number in academy.js (`CHAPTER_ICONS`), not by the content files.
- **Sound** is generated by the page (Web Audio). It needs a first tap before iOS lets it play; the shell sets the playback audio category so it also plays with the silent switch on. Check with a script that calls every function in `sound` after a click.
- **Audit the explainer, do not trust it.** `node tools/audit-explainer.mjs 320` replays 320 puzzle positions, makes the explainer talk (the engine's best move, and a random bad move), and checks every checkable sentence with chess.js and Stockfish: free piece, "nothing protects it", fork, pin, skewer, threat, favourable trade, mate in N, "keeps the better position", "wins by force". First run: 555 claims, 18 wrong (3.2%), almost all "the trade comes out in your favour" said when a rook took a recapturable pawn. After the fix: 0 wrong. Run it after any change to `js/review-explain.js`. It cannot check the generic or "quiet move" lines: those say little on purpose.
- **Sound can die silently on iOS.** The web audio context can be "interrupted" (a call, Siri, another app), not only "suspended"; resume on every state that is not "running", play a one-sample silent buffer inside the gesture, set `navigator.audioSession.type = "playback"`, and reactivate the native AVAudioSession when the app becomes active and when an interruption ends. Settings has a Test sound button that reports the audio state.
- **The review opponent plays the engine's best move** (depth 20, 0.9 s), never a weakened one.

## iPad and Mac (1.6)
- The app is universal now (`TARGETED_DEVICE_FAMILY: "1,2"`, all four orientations on iPad). One clean centred column (720 px) inside `@media (min-width: 700px)`, so no iPhone rule changes; overlays (lesson, review, chapters) and bars line up with it. iPad store shots: `IPAD=1 node tools/store/capture.mjs` (2048x2732, slot APP_IPAD_PRO_3GEN_129); `scripts/submit.sh` captures and uploads them.
- **Mac** is the iPad app running on Apple silicon (Designed for iPad): same binary, TestFlight and the Mac App Store, nothing separate to submit. The ASC API does not expose that availability switch; check Pricing and Availability on the website. A native Mac app (Mac Catalyst) would be a separate platform record, Mac signing certificates, a sandbox entitlement and Mac screenshots.
- To replace a waiting submission with a newer build: `scripts/submit.sh <build> <version>` cancels the waiting one, attaches the build, redoes screenshots and notes, and resubmits. Never do it once the version is IN_REVIEW.

## Native Mac app (1.6)
- Recipe copied from the Dump repo: a second XcodeGen target `AppMac` (platform macOS, 14.0) in `App/project.yml`, **same bundle id** as the iOS app (one App Store record, universal purchase), sandboxed (`Mac/Mac.entitlements`: network client, user-selected files, Sign in with Apple, iCloud key-value). `App/Mac/KnightSchoolMac.swift` is a SwiftUI `Window` with a WKWebView that serves the bundled web app through the shared `AppSchemeHandler`, plus the shared `AppleAccount` and `CloudBridge` (Sign in with Apple and iCloud sync, so the session and progress follow you across iPhone, iPad and Mac). The page gets `window.__isMac` (reminders are hidden: they belong to the iOS shell), the `theme` message (window background and appearance) and real macOS dialogs for `confirm` and `alert`.
- `scripts/testflight-mac.sh <build>`: archive for `generic/platform=macOS` and upload with the API key; automatic signing created the Mac distribution certificate and profiles. Do not add `git checkout -- App/project.yml` to such a script: it wipes uncommitted target edits (it did once).
- ASC: the Mac version is its own `appStoreVersion` (platform MAC_OS) with its own localizations, screenshots and review submission. `tools/asc_mac.mjs <version> <mac-build> <notes>` creates it, copies the listing and review contact from the iOS version, attaches the Mac build. First Mac version cannot have "What's new". Mac shots: `MAC=1 node tools/store/capture.mjs` (2880x1800, slot APP_DESKTOP), upload with `PLATFORM=MAC_OS node tools/asc_screenshots.mjs`, submit with `PLATFORM=MAC_OS node tools/asc_submit.mjs`.
- Not verified on a Mac screen: the archive and upload work, but the window itself was not opened from a build in this session.

## Review puzzles and the Train sheet (2026-12-29)
- **Review puzzles are a seasoning**: at most one in four (`sinceReview` in puzzle state), first revisit after 30 minutes, so the rest of a session is always new puzzles. The Train sheet is one list of identical rows (icon, title, one line, one button) for Daily, Homework, Missed puzzles and Your game mistakes.

## Over the board, theory chapter, polish (2026-12-31)
- **Over the board** (`js/otb.js`, `#otbView`, entry card in Play): two people on one device. Board and clock, or clock only (for a real board). Top player's clock and buttons are rotated 180 degrees, optional "face to face" turns Black's pieces round, 30 time controls reuse `TIME_CONTROLS` plus 30+0. Clock starts after White's first move, which earns no increment. Nothing is saved or rated; PGN can be shared. Do not call a class `.turn`, `.top` or `.bottom` in new UI: they already have global styles (a pill and a circle showed up).
- **Chapter 8, Theory** (`js/academy/content/c8*.js`): the one place with text pages ("read") and short checks ("quiz"), on purpose, because Matteo asked for a theoretical track after the learning-by-doing chapters. Chapters 1 to 7 stay gameplay only (the validator rejects read/quiz outside c8). Positions come from SAN lists (`after()` in `_theory.js`) so they are always legal; quiz options are shuffled with a seed from the question. Every chess claim was checked with chess.js or Stockfish, and the check caught one of my own wrong claims (Qxf7 is blocked by the knight on f6).
- **Gap check against Lichess Practice (2026-12-31)**: chapters 1 to 7 already cover checkmates, pin, skewer, fork, discoveries, double check, overloaded, zwischenzug, x-ray, deflection, attraction, greek gift (h7 sacrifice), zugzwang, key squares, opposition, Lucena, Philidor. Missing were interference, clearance, desperado, counter check, underpromotion and deeper rook endings, now chapter 8 sections 6 and 7. Lichess's "interference" puzzle tag is loose (mostly forks), so those pages are text, not tagged puzzles. Examples come from verified sources: clearance and counter check from the puzzle set (mate confirmed with chess.js), underpromotion found by brute force (f8=Q stalemates, f8=R mates in 2, Stockfish agrees).
- **The greatest games** (`js/classics.js`, `js/classics-data.js`, row at the bottom of the course sheet): 8 real games, each replayed from SAN (the test replays every move and checks every note points at a real move). Three ways to follow one: Watch (slow motion, normal, fast; it lingers on annotated moves), Step by step, and Play it (you play the hero's side, the other side answers by itself, a green arrow shows the game move, a wrong move is refused). Check of my own memory: Fischer was White in Spassky Game 6 (my first draft had it backwards; the move list was legal either way, so legality alone does not catch swapped sides).
- **Leaving a lesson** now always returns to that lesson's chapter list (`onClose(chapter)`), even when it was started from "Up next" or Weak spots.
- Learn tab action buttons share one size (`.today-row .cta`, `.train-row .cta`: 92px wide).

## Ratings in the PGN, XP on the profile (2027-01-01)
- `toPgn` takes `opponentRating` and `ratingBefore` and writes `WhiteElo`/`BlackElo` on the right sides (omitted when unknown). Every caller passes them: in-game share (`meta.ratingBefore`, set in `finish()` before the rating moves, else the current rating), review export (`review.open({... opponentRating, ratingBefore, at})`), History export (`item.opponentRating`, `item.ratingBefore`).
- Profile level card shows your XP (top right), the level's start and the next level's XP under the bar, "N XP to go" in the sentence, and every level's XP in the ladder. XP thresholds live in `LEVELS` in `js/academy/levels.js` (0, 150, 450, 1,000, 2,000, 3,500, 6,000).
