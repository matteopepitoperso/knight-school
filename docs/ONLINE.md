# Correspondence chess (online play)

Status: server (`server/`), iOS shell bridge and web client (`js/online/`) written and tested. Not deployed. Privacy page,
review notes and the owner-gated steps below are next. Design reference for the whole family of apps: `appstore/ONLINE-PLAY.md` in the
appstore-template repo.

Decisions (owner, 2026-12-18): friends by username, share code and open seeks all at the start; 1, 3 or 7 days per
move (default 3); Apple sign-in plus email and password; the existing game rating is used (the app has only a puzzle
rating and a game rating); host `knightschool.matteomajnoni.com` on the existing VPS.

## Server

Node 20+, Express 5, `ws`, `better-sqlite3`, `chess.js`, `@parse/node-apn`. Port 3079, pm2 `knightschool-server`,
folder `/opt/knightschool-server`. Run locally: `cd server && npm install && npm start`. Tests: `npm run test:server`
(12 API tests, about 2 s). Deploy (needs the owner's go): `./server/deploy/deploy.sh`.

All routes are under `/v1`, JSON, `Authorization: Bearer <token>` except `/health` and `/auth/*`. Errors are
`{ "error": "<message for the player>" }`. CORS is open (the page runs from `app://local`).

| Route | Body | Notes |
|-------|------|-------|
| `POST /auth/register` | `{email, password (8+), username?, rating?}` | `Session = {token, user}` |
| `POST /auth/login` | `{email, password}` | 30 attempts per minute per address |
| `POST /auth/apple` | `{identityToken, rating?}` | audience `com.matteomajnoni.knightschool` |
| `GET /me`, `PUT /me/username`, `PUT /me/rating` | `{username}` / `{rating}` | rating is the app's game rating, clamped 100..3000 |
| `DELETE /me` | | resigns games, aborts early ones, cancels invitations |
| `GET /users/search?q=` | | prefix, 2+ chars |
| `POST /devices` | `{token, env: sandbox\|production}` | APNs token |
| `GET /games` | | my active games plus ones finished in the last 3 days |
| `GET /games/:id` | | |
| `POST /games` | `{opponent?, open?, color: white\|black\|random, days: 1\|3\|7, rating?}` | opponent = friend challenge; `open` = listed seek; neither = share code (returned as `code`) |
| `POST /games/:id/accept`, `/decline` | `{rating?}` | friend invite, or any open seek (accept only) |
| `GET /seeks` | | open seeks of other players, newest first |
| `GET /invites/:code`, `POST /invites/:code/accept` | | share code preview and accept |
| `POST /games/:id/move` | `{from, to, promotion?, ply}` | `ply` must equal the number of moves so far, else 409 |
| `POST /games/:id/resign`, `/abort` | | abort only before both have moved (or an unanswered invite) |
| `POST /games/:id/draw` | `{action: offer\|accept\|decline}` | crossing offers agree; a move declines an offer |

Game DTO: `id, status (invited|playing|finished|declined|cancelled), mySide (w|b|null), opponent {id, username,
rating (snapshot), wins, losses, draws}, createdByMe, open, code, creatorColor, days, moves (SAN, space separated, the
same format as the app's saved games), ply, fen, turn, yourTurn, result (1-0|0-1|1/2-1/2), reason, drawOffer
(me|them|null), deadline, myRating, createdAt, updatedAt`.

WebSocket: `GET /v1/ws?token=<token>` sends `{type: 'hello'}`, then `{type: 'game', game}` on every change to a game
you are in. Pings every 30 s. Push (APNs) goes to the player whose turn it is, always, with `{gameId, badge}`.

Rules enforced: legal moves, turn, checkmate, stalemate, insufficient material, threefold repetition and the
fifty-move rule end the game automatically. Time: a move resets the clock; one warning push in the last 24 hours;
after the deadline the player to move loses, unless fewer than two moves were played (then the game is cancelled).
Invitations expire after 7 days. Limits: 40 active games, 5 waiting invitations per player.

## Native contract (iOS shell, `App/Sources/Push.swift` and `App.swift`)

| Page to shell | Shell to page |
|---------------|---------------|
| `webkit.messageHandlers.apple.postMessage("signIn")` | `window.onAppleUser(account)` as before, then `window.onAppleToken(jwt)` with Apple's identity token (used once for `POST /v1/auth/apple`; the page decides) |
| `webkit.messageHandlers.push.postMessage("register")` asks for permission and registers with APNs | `window.onPushToken(hex, "sandbox" or "production")` (Debug builds are sandbox, TestFlight and App Store are production) |
| `push.postMessage({openGame: id or null})` | a push for the game on screen is not shown as a banner |
| `push.postMessage({badge: n})` | app icon badge = games waiting for your move |
| | tap on a push: `window.onOpenGame(id)`; `knightschool://game/ID` does the same |
| | `knightschool://join/CODE`: `window.onJoinCode(code)` |

Anything that arrives before the page is ready is replayed after load and also left in `window.__pushToken`,
`window.__pendingGame` and `window.__pendingJoinCode`. Only plain identifiers are ever put into JavaScript.

Push Notifications is enabled on the bundle id (2026-12-18, owner's go) and `App/App.entitlements` has
`aps-environment = development`; Xcode switches it to production when it signs for TestFlight and the App Store.
Check a real push on a phone before submitting (the server logs `[push] failed ... reason=` on APNs errors).

## Web client (`js/online/`)

- `api.js`: base URL (default `https://knightschool.matteomajnoni.com`, override with localStorage `ks-online-url` or
  `?server=`), token in localStorage `ks-online-session`, `request()`, WebSocket with reconnect. Offline gives one calm
  message and never breaks the app.
- `auth.js`: sign-in sheet text (what is stored), Apple (`window.onAppleToken`, only used after the person tapped the
  Apple button on the online screen), email and password, pick-a-username, rating sync (`PUT /me/rating`), delete.
- `online.js`: the Online panel (card "Play a friend online" on the Play tab), new game sheet (Friend, Share a code,
  Open seek plus Join with a code), game screen, native hooks (`onOpenGame`, `onJoinCode`, `onPushToken`, and the
  replayed `__pendingGame`, `__pendingJoinCode`, `__pushToken`).
- A finished game is counted once: `state.onlineDone` (and `gameId` in the history entry) guard it. The rating uses
  `ratingChange()` from `js/play.js` with the opponent snapshot (`opponent.rating`). Aborted, declined and cancelled
  games change nothing. History entries have `kind: "online"` and can be reviewed.
- "Delete account and data" in the app deletes the server account first (`DELETE /me`); if the server cannot be
  reached nothing is deleted and the person is told. The Online screen also has "Sign out of online play" and
  "Delete my online account".
- Push permission is requested (`push.postMessage("register")`) once a game exists, never at launch.
- Test: `tests/online.mjs` starts the real server in memory and plays through the UI with two or three browsers.
## KnightBot

A house player so that App Review (and a player with no friends yet) always has an opponent. It is an ordinary account
driven through the public API (`server/bot/bot.js`, run by pm2 as `knightschool-bot`): it accepts challenges sent to
`KnightBot`, answers a move after 4 to 20 seconds, takes open seeks that waited 30 seconds (at most 8 games at once),
accepts a draw in a long game. It plays a few plies of material search with some noise (`server/src/botplay.js`, about
800 strength, one move in six is a lesser one). The server marks it (`bot: true` on users and opponents) only when it
registers with the secret `BOT_KEY`; the app must show a "bot" tag so nobody thinks it is a person. Rating is fixed at 800.
Secrets (`BOT_KEY`, `BOT_EMAIL`, `BOT_PASSWORD`) live in `/opt/knightschool-server/.env` on the VPS, never in git.

## Release plan for online play (do in this order; each step with the owner's go where marked)

1. **Client merged and green** (`npm test`, `npm run test:server`), BACKLOG W5 updated.
2. **[OWNER GO] DNS:** A record `knightschool` to the VPS (DNS only) in the matteomajnoni.com Cloudflare zone. Never touch
   email records.
3. **[OWNER GO] Deploy:** put `BOT_KEY`, `BOT_EMAIL`, `BOT_PASSWORD` in `/opt/knightschool-server/.env` on the VPS, run
   `./server/deploy/deploy.sh`, then a production smoke test with two throwaway accounts and the bot (accounts delete
   themselves). The deploy script already checks `/v1/health`.
4. **[OWNER GO] Push capability:** enable Push Notifications on the bundle id (API) and add the `aps-environment`
   entitlement in `App/App.entitlements`; archive; check a real push on a phone (sandbox via Xcode, production via TestFlight).
5. **Privacy page:** `website/privacy.html` already has the online section (dated 18 December 2026). Publish it to
   matteomajnoni.com/knightschool/privacy through the site repo PR BEFORE the build goes to review.
6. **App Privacy answers** (App Store Connect website, by hand): add Contact Info (email), Identifiers (user ID) and
   User Content / Gameplay Content, all linked to the user, none used for tracking. Compare with the page.
7. **Review notes** (`appstore/review-notes.txt`): section 3 (how to reach online play, a demo email account created on the
   production server, KnightBot as opponent, account deletion also deletes the server account), section 4 (our own game
   server for optional online play; Apple push), section 6 (no chat, usernames only), section 1 (re-record the screen recording with
   the online flow on a device). The first screen of the app does not change.
8. **Listing text** and screenshots (an Online games screenshot). Version 1.0 is live (Ready for Sale since 2026-12-18), so
   online play is a NEW version, 1.1: create the 1.1 version record (`node tools/asc_metadata.mjs 1.1`), attach build 18 or
   later, fill "What's new", then submit it on the owner's go. There is no waiting submission to replace.

Status 2026-12-18: steps 1 to 5 done (server and bot live at https://knightschool.matteomajnoni.com, production smoke test
passed, push enabled on the bundle id, privacy page live, build 18 = version 1.1 on TestFlight). Open: a push test on a
phone and the owner's go to submit.
Done later the same day: App Privacy answers published (Email Address, User ID, Gameplay Content: App Functionality,
linked, no tracking); review notes rewritten for 1.1 with a demo account (credentials only in
`~/.appstoreconnect/knightschool-review.env`, placeholders `{{REVIEW_*}}` in the repo, filled by `scripts/submit.sh`);
no new screen recording (owner's decision; the notes offer one on request); 1.1 listing text and "What's New" written in
`appstore/metadata.json` (`asc_metadata.mjs` now sends `whatsNew` for versions after 1.0). The App Privacy label changed
before 1.1 ships, so it over-declares for a short time on the live 1.0 listing.
To submit: `scripts/submit.sh 18 1.1` (creates the 1.1 version, attaches the build, screenshots, notes, submits).

## Not decided or not built

- Blocking and reporting players (needed if chat or free-text profiles are ever added; usernames only for now).
- Live games with server clocks. A stronger bot (Stockfish on the server).
- Universal links for share codes (for now: a code the friend types, later a `knightschool://join/<code>` link).
