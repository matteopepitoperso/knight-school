# Knight School: iOS and TestFlight

The iOS app is a small native shell that shows the web app. Everything else is the same code.

| Item | Value |
|---|---|
| Bundle id | `com.matteopepitoperso.knightschool` |
| Display name | Knight School |
| Team ID | `PHMYT9RVCR` |
| Site the app loads | `AppURL` in `App/project.yml` |
| Xcode project | generated from `App/project.yml` by XcodeGen |

The full runbook is `appstore/PLAYBOOK.md`. This page is the short path for TestFlight.

## What runs where

- This repository does **not** build the app. It needs macOS with Xcode and XcodeGen.
- The App Store Connect key must sit on that Mac at
  `~/.appstoreconnect/private_keys/AuthKey_94BHS8Z6V5.p8`. See `appstore/KEYS.md`.

## Steps on the Mac

1. Get the repo and the tools.

```bash
git clone https://github.com/matteopepitoperso/knight-school.git
cd knight-school
cd tools && npm install && cd ..
brew install xcodegen
```

2. Check the key works. A JSON list of apps means yes.

```bash
node tools/asc.mjs GET /v1/apps
```

3. Register the bundle id, once.

```bash
node tools/asc.mjs POST /v1/bundleIds '{"data":{"type":"bundleIds","attributes":{"identifier":"com.matteopepitoperso.knightschool","name":"Knight School","platform":"IOS"}}}'
```

4. Create the app record in the App Store Connect website. The API refuses this call.
   My Apps, then +, then name `Knight School`, primary language English (U.S.), the bundle id above,
   SKU `knightschool`. Copy the 10 digit app id and put it in `tools/asc_lib.mjs` as `APP_ID`,
   or `export ASC_APP_ID=<id>` in the shell.

5. Build and upload. This is the only build command.

```bash
scripts/testflight.sh 1
```

6. Watch the build turn `VALID`, about 5 to 15 minutes.

```bash
node tools/asc.mjs GET "/v1/builds?filter[app]=<app-id>&fields[builds]=version,processingState"
```

7. In the website, open the app, TestFlight tab, then Internal Testing. Create a group, add your
   App Store Connect email, and the build appears on your phone in a few minutes.

## Before a real App Store submission

- Publish `website/` at `matteomajnoni.com/knightschool` (support, privacy, landing).
- Add "delete my account" inside the app. Apple requires it when accounts exist.
- Fill the App Privacy answers in App Store Connect.
- Then follow `appstore/PLAYBOOK.md` from section 3: listing, release settings, screenshots, review
  notes, submit.

## When the public site goes live

Change `AppURL` in `App/project.yml` to the production URL, then upload a higher build number.
