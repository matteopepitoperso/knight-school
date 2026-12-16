# Release checklist (template)

Copy this file into any app's `appstore/` folder. The two scripts do the mechanical work; the checklist is what
they cannot know. For a new app change the settings at the top of `scripts/testflight.sh` and `ASC_APP_ID`.

## 0. Rules that do not bend

- TestFlight is free to repeat. **App Review only on the owner's explicit go**: every swap restarts Apple's queue.
- Never swap a submission that is `IN_REVIEW` (`tools/asc_swap.mjs` refuses). Wait for the result.
- Build numbers only go up. Version `1.0` stays until the owner decides on a new version.
- Never commit keys (`*.p8`, `.env`, profiles).

## 1. Ship a build to TestFlight

`scripts/release.sh <build>` (add `--full` before a big release). It checks you are on an up-to-date `main` with a clean
tree, runs `npm test`, archives and uploads, and waits until Apple marks the build VALID (5 to 15 minutes).

Before you run it, the work must be merged through a PR with: BACKLOG statuses updated, a LEARNINGS round added,
tests green. After it, try the build on a phone: sound with the silent switch on and off, haptics, Low Power Mode,
a fresh install (onboarding) and an update over the previous build.

## 2. Before sending to App Review (one pass, in this order)

1. **Listing text** (`appstore/metadata.json`): do the numbers still match the app (lesson count, puzzle count, new
   features)? Does it fit the limits (`node tools/asc_metadata.mjs --dry-run`)? Both languages if there are two.
2. **Screenshots**: rebuild from the current app, never reuse old ones. `node tools/store/capture.mjs` then
   `node tools/store/frame.mjs` (needs `PORT=8099 node tools/serve.mjs`). They come from a plain browser, so web-only UI
   leaks in (for example the web sign-in link): the capture script must hide it. Look at the framed images before upload.
3. **Review notes** (`appstore/review-notes.txt`): the 6 points Apple needs on a first submission, plus what changed.
   The first submission needs the device screen recording; refresh it when the first screens change much.
4. **App Privacy answers** (App Store Connect, by hand): they must match what the app collects. Any new data
   (analytics, accounts) means new answers and a privacy page update first.
5. **Support and privacy pages** live and correct (`website/`).

## 3. Send it

`scripts/submit.sh <build>`: cancels the waiting submission, attaches the build, rebuilds and uploads screenshots,
applies listing text and review notes, submits, and prints the state. Confirm it ends in `WAITING_FOR_REVIEW` with
the right build number (`node tools/asc.mjs GET "/v1/appStoreVersions/<id>?include=build&fields[builds]=version"`).

## 4. After

- `node tools/asc_stats.mjs`: installs, sessions, crashes and tester feedback per build (read only, from Apple).
  Zero installs of the new build means nobody has tried it yet.
- Update the memory or notes file with: build in review, build on TestFlight, what is still open.
- Add what went wrong to `docs/LEARNINGS.md` before reporting. A step done by hand twice belongs in a script.

## Things that bit us

- A worktree has no `tools/node_modules`: symlink the main checkout's before running `tools/asc*.mjs`.
- `scripts/testflight.sh` edits `App/project.yml` (the build number). Do not commit that change from a feature PR.
- `gh` can have two accounts: the active one must own the repo (`gh auth status`).
- A build is not visible to the API for a minute after upload; `tools/asc_wait.mjs` handles it.
