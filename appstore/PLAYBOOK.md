# App Store playbook: new app to App Store

One file for every new app. It merges what we learned shipping Stratteo, Invasion, Dump and PaceNotes.
Use it in order. Tick the checklists at the end.

- Steps marked **[API]** run from a script with the App Store Connect key.
- Steps marked **[WEB]** happen in the App Store Connect website. The API cannot do them.
- Steps marked **[MATTEO]** only you can do: agreements, privacy answers, the device recording, the app record.

Facts that never change:

| Item | Value |
|---|---|
| Team ID | `PHMYT9RVCR` |
| ASC key ID | `94BHS8Z6V5` (one key per team, works for every app) |
| Issuer ID | `cc9b6eb7-13b8-495f-9a52-13ce619401f1` |
| Key file | `~/.appstoreconnect/private_keys/AuthKey_94BHS8Z6V5.p8` (never in a repo) |
| APNs key `.p8` | Team-wide. One key serves every app. Topic = bundle id. |
| API base | `https://api.appstoreconnect.apple.com` |

## 0. What to copy into the new repo

This file ships with the template repo `appstore-template`. Copy the four folders into the new app repo, then change the app id in `tools/asc_lib.mjs`, the bundle id and the copy. Install the tools once: `cd tools && npm install`.

```
appstore/
  PLAYBOOK.md            # this file
  metadata.json          # listing, one block per locale
  review-notes.txt       # the 6 answers Apple asks for on a first submission
  RELEASE-CHECKLIST.md   # the routine for every release after the first (template)
scripts/
  testflight.sh          # archive + upload, no Xcode login
  release.sh             # checks, tests, upload, wait until VALID (one command per build)
  submit.sh              # swap the build in App Review, screenshots, listing, notes, submit (owner's go only)
tools/
  package.json           # the one dependency, jose: cd tools && npm install
  asc_lib.mjs            # shared API client (template below)
  asc.mjs                # one-off probe: node tools/asc.mjs GET /v1/apps
  asc_metadata.mjs       # listing: name, subtitle, keywords, description, URLs
  asc_release.mjs        # content rights, category, age rating, price, availability, build
  asc_screenshots.mjs    # upload screenshots per display size
  asc_review.mjs         # review notes + attachment (device recording)
  asc_submit.mjs         # review submission
  asc_territory.mjs      # turn territories on or off
  iap_setup.mjs          # create a non-consumable in-app purchase
website/                 # index.html, privacy.html, support.html, style.css
                         # publish at matteomajnoni.com/<app>
README.md                # how the template works
```

Tools live in `stratteo/tools/` and work for any app after you change `APP_ID`. Dump's one-off scripts
(`aso.mjs`, `submit14.mjs`, `swap13.mjs`) stayed in a temp folder and are lost. Use the files above
instead.

## 1. Before the first build

Decide these first. Each needs a yes or no before code exists.

1. **Name and subtitle.** 30 characters each. The name is the strongest search field, so put the
   search words there or in the subtitle. Present them as a pair: one gives the feeling, one gives the
   search terms.
2. **Accounts?** If users can create an account, App Review requires account deletion inside the app.
   Add a UI test for sign-up → delete account.
3. **Paid content?** If yes, the Paid Apps Agreement must be active (**[MATTEO]**) or products never load.
4. **Third-party content or audio?** If yes, change `contentRightsDeclaration` in `asc_release.mjs`, keep
   licences in `docs/AUDIO_CREDITS.md`, and answer Apple's question about it.
5. **Territories.** Games need a publishing approval number in mainland China and a licence in Vietnam.
   Leave both off.
6. **Backend?** A server needs its own subdomain, nginx site, certificate, process and folder.
7. **Price.** Almost always free with in-app purchases.

Add these to `Info.plist` on day one:

- `ITSAppUsesNonExemptEncryption` = `false`. This skips the export compliance question on every upload.
- The usage strings you need (`NSSpeechRecognitionUsageDescription`, `NSMicrophoneUsageDescription`,
  and so on). A missing string is a crash and a rejection.
- `CFBundleDisplayName`, `LSApplicationCategoryType` (Mac only).

## 2. TestFlight by API

### 2.1 Register the bundle id and capabilities **[API]**

POST `/v1/bundleIds` with `identifier` = bundle id, `platform` = `IOS` or `MAC_OS`,
`name` = the app name. Then POST `/v1/bundleIdCapabilities` for each need:

- `PUSH_NOTIFICATIONS`
- `APPLE_ID_AUTH` (also needs the `APPLE_ID_AUTH_APP_CONSENT` setting on the identifier)
- `ICLOUD` (and the container, which is **[WEB]**)

### 2.2 Create the app record **[WEB] [MATTEO]**

The API returns 403 on `POST /v1/apps`. Create the app in the website: My Apps → + → name, primary
language, bundle id, SKU. Programmatic select values are ignored in some browsers; use the keyboard on
the native select. Write the app id (the 10-digit number) into every tool.

An iCloud container is also web-only: Certificates, Identifiers & Profiles → iCloud Containers.

### 2.3 Archive and upload **[API]**

`scripts/testflight.sh <build-number>`:

1. Rewrites `CURRENT_PROJECT_VERSION` in `project.yml`.

```zsh
#!/bin/zsh
# Archive APP and upload to TestFlight with the ASC API key (no Xcode login).
# Usage: scripts/testflight.sh <build-number> [--no-upload]
set -euo pipefail
cd "$(dirname "$0")/../App"

BUILD=${1:?build number required}
KEY_ID=94BHS8Z6V5
ISSUER=cc9b6eb7-13b8-495f-9a52-13ce619401f1
KEY_PATH=$HOME/.appstoreconnect/private_keys/AuthKey_$KEY_ID.p8
AUTH=(-allowProvisioningUpdates -authenticationKeyPath "$KEY_PATH" -authenticationKeyID $KEY_ID -authenticationKeyIssuerID $ISSUER)
OUT=../build/release

sed -i '' -E "s/CURRENT_PROJECT_VERSION: \"[0-9]+\"/CURRENT_PROJECT_VERSION: \"$BUILD\"/" project.yml
xcodegen generate

rm -rf $OUT/App.xcarchive $OUT/export
xcodebuild -project App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' -archivePath $OUT/App.xcarchive \
  "${AUTH[@]}" archive

DEST=upload
[[ "${2:-}" == "--no-upload" ]] && DEST=export
mkdir -p $OUT
cat > $OUT/ExportOptions.plist <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>$DEST</string>
  <key>teamID</key><string>PHMYT9RVCR</string>
  <key>signingStyle</key><string>automatic</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
EOF
xcodebuild -exportArchive -archivePath $OUT/App.xcarchive -exportPath $OUT/export \
  -exportOptionsPlist $OUT/ExportOptions.plist "${AUTH[@]}"
echo "Done: build $BUILD ($DEST)"
```

Rules learned:

- Automatic signing creates the profiles itself with `-allowProvisioningUpdates`.
- Use a private `-derivedDataPath` when the Mac runs other jobs.
- zsh does not word-split `$VAR`. Pass the auth flags as an array (as above).
- Check the fix is inside the archive, not only in the source. Grep the built bundle. Delete a stale
  archive; never export it. A stale upload burns a build number.
- Every upload needs a higher build number. Bump it in a tiny PR after the feature PR.
- The build reaches `VALID` in about 5 to 15 minutes. Poll
  `/v1/builds?filter[app]=<id>&filter[version]=<build>&fields[builds]=version,processingState`.
- Check the live version before you bump the marketing version (see 9.5).

### 2.4 Testers **[API]**

- Internal: POST `/v1/betaGroups` with `isInternalGroup: true`, `hasAccessToAllBuilds: true`. Then
  POST `/v1/betaTesters` with your App Store Connect account email.
- External: needs "Test Information" filled in **[WEB]** and a Beta App Review (about one day) for the
  first external build.
- Ask before you create a public link or invite external testers. It is an outward-facing step.

## 3. Store listing

Write `appstore/metadata.json`. One block per locale. Limits: name 30, subtitle 30, keywords 100,
promotional text 170, description 4000.

```json
{
  "_comment": "App Store listing. Apply with: node tools/asc_metadata.mjs [--dry-run].",
  "en-US": {
    "name": "AppName",
    "subtitle": "Four or five search words",
    "keywords": "board,game,tactics,army,bluff,chess,military,hidden,napoleon,multiplayer",
    "promotionalText": "One sentence, 170 characters, editable without review.",
    "description": "First line says what the app does, in search words.\n\nSECTION\n• benefit\n• benefit",
    "supportUrl": "https://matteomajnoni.com/appname",
    "marketingUrl": "https://matteomajnoni.com/appname",
    "privacyPolicyUrl": "https://matteomajnoni.com/appname/privacy"
  },
  "fr-FR": {
    "name": "AppName",
    "subtitle": "Quatre ou cinq mots de recherche",
    "keywords": "jeu,plateau,tactique,armée,bluff,échecs,militaire,guerre,napoléon",
    "promotionalText": "Une phrase.",
    "description": "Première ligne : ce que fait l'app.\n\nSECTION\n• bénéfice",
    "supportUrl": "https://matteomajnoni.com/appname",
    "marketingUrl": "https://matteomajnoni.com/appname",
    "privacyPolicyUrl": "https://matteomajnoni.com/appname/privacy"
  }
}
```

Search rules (from Dump and Stratteo):

- Never repeat a word that is already in the name or subtitle. Apple combines all three fields, so the
  repeat is wasted.
- Use singular forms. Separate keywords with commas, no spaces.
- Never put a competitor's trademark in the name, keywords or description. That is a rejection.
- The description is not indexed, but it decides the install. Lead with what the app does, in search words.
- A second localization of the same language adds keyword space (en-US and en-GB can differ).
  Screenshots fall back to the primary language.
- "Dump" alone wasted 26 of 30 characters. "Dump: Think It, Send It" with subtitle "Speak or type, send
  anywhere" was the fix. Keep a name that carries the feeling plus search words.

Apply it:

```bash
node tools/asc_metadata.mjs --dry-run     # checks lengths, spaces, repeated words; exits 1 on a problem
node tools/asc_metadata.mjs 1.0           # creates the version if missing, then applies the listing
```

An `appInfoLocalization` carries name, subtitle and privacy URL. An `appStoreVersionLocalization`
carries description, keywords, promo text and the two URLs. Creating an app info localization creates the
version localization too, so create first, then patch.

## 4. Release settings **[API]**

`node tools/asc_release.mjs <version> <build-number>` does these in order. It is idempotent.

1. **Content rights** on `/v1/apps/{id}`: `DOES_NOT_USE_THIRD_PARTY_CONTENT`, unless you use licensed
   material.
2. **Categories** on the editable app info: for a game, `GAMES` + `GAMES_STRATEGY` + `GAMES_BOARD`.
3. **Age rating** on `/v1/appInfoLocalizations` → `ageRatingDeclaration`. Sentiment fields take
   `NONE` / `INFREQUENT_OR_MILD`, switches take `true` / `false`. Send every new question
   (`socialMedia`, `ageAssurance`, `gunsOrOtherWeapons`, ...) or the PATCH returns 409. Keep the retry
   loop that drops a question the server does not know yet.
4. **Price.** A schedule that exists with no manual price is not free. Set an explicit free price point.
5. **Availability.** All territories, then remove China and Vietnam with `asc_territory.mjs` (see 6).
6. **Version.** Copyright string, `releaseType: AFTER_APPROVAL`, attach the build. The build must be
   `VALID` first.
7. **Review contact.** Read from environment variables (`REVIEW_FIRST`, `REVIEW_LAST`, `REVIEW_PHONE`,
   `REVIEW_EMAIL`). Never commit them.

## 5. Screenshots

| Slot | Size | Where |
|---|---|---|
| `APP_IPHONE_67` (6.9") | 1320 x 2868 | iPhone 17 Pro Max simulator, required |
| `APP_IPAD_PRO_3GEN_129` (13") | 2064 x 2752 | iPad Pro 13 simulator, required if the build runs on iPad |
| `APP_DESKTOP` | 2880 x 1800 | Mac App Store |
| Watch | 422 x 514 | required if the build contains a watch app |

Capture rules:

- Use a dedicated simulator per app ("AppName Shots 6.9", "AppName Shots iPad"). Other jobs share
  CoreSimulator and can hang your `simctl` calls for 10 or more minutes.
- Put a watchdog on every `simctl` call. Use `launch --terminate-running-process`, not `terminate`.
- Boot and warm the app first. The first launch on a fresh simulator is slow, and async thumbnails are
  blank.
- Drive the app with DEBUG launch arguments (`-demo -theme X -open Y`). Then look at every shot.
- A stray system alert survives a reinstall. Reboot the simulator if it appears in every shot.
- For a battle or an animation, take a burst and pick the frame with the right content on screen.
- Frame the shots with captions in a headless-Chrome HTML template, then upload with
  `node tools/asc_screenshots.mjs <version> <dir>`.

## 6. Territories **[API]**

```bash
node tools/asc_territory.mjs off CHN VNM
```

Games need a publishing approval number in mainland China and a licence in Vietnam. Removing China also
clears the two compliance forms (security assessment, AI-generated content) that otherwise block a
`reviewSubmissionItem` with 409. Set availability before you try to submit.

## 7. In-app purchases **[API] + [WEB]**

App-side rules (StoreKit 2):

- Read `Transaction.currentEntitlements` and listen to `Transaction.updates`.
- Offer `AppStore.sync()` as "Restore purchases". App Review requires it.
- Store no ownership locally. A product no longer owned falls back to the free default at launch.

Create the product without the website:

```bash
node tools/iap_setup.mjs <productId> <price> <review-screenshot.png>
```

- Localization descriptions are 55 characters maximum.
- Base territory is FRA; Apple derives every other price.
- Availability is all territories. The review screenshot is required.
- State moves `MISSING_METADATA` → `READY_TO_SUBMIT` once the screenshot is processed.
- Purchases in TestFlight are free sandbox purchases.

Two hard rules:

- Products do not load until the **Paid Apps Agreement** is active (banking and tax). **[MATTEO]**
- The first non-consumable cannot be submitted alone. It returns
  `FIRST_NON_CONSUMABLE_MUST_BE_SUBMITTED_ON_VERSION`. It goes in with an app version.

The API could not attach the purchases to the submission (it sent the version without them, and the
submission was cancelled). Do the last step **[WEB]**: each IAP page → Add for Review (same draft), then
the version page → Add for Review, then Submit for Review (all items).

## 8. Review notes and the device recording

Apple asks every new app for this under Guideline 2.1 "Information Needed". Send it with the FIRST
submission, not after a rejection.

Template for `appstore/review-notes.txt`. Keep it under 4000 characters.

```
1. SCREEN RECORDING
A screen recording captured on an iPhone running the latest iOS is attached to this submission. It starts
at app launch and shows: account creation, <main feature>, <paid content and Restore purchases>,
account deletion (<path in the app>).

2. PURPOSE AND AUDIENCE
<What the app is. Who it is for. What value it gives. State that all art and code were made for this app.>

3. HOW TO ACCESS THE MAIN FEATURES
- No demo account is needed: <first screen, how to create or skip an account>.
- <Feature 1>: <path>.
- <Feature 2>: <path>.
- In-app purchases: <product names, price, path, where Restore purchases is>.
- Account deletion: <path>.

4. EXTERNAL SERVICES
- Apple: <Sign in with Apple, StoreKit, APNs...>.
- Our own server: <host and what it does>.
- No third-party SDKs, no analytics, no advertising, no AI services. <Or list them.>

5. REGIONAL DIFFERENCES
The app works the same in every region where it is available. It is not offered in mainland China or
Vietnam (<reason>). Interface in English and French.

6. REGULATED INDUSTRY / THIRD-PARTY MATERIAL
Not applicable: <no gambling, health, finance>. No protected third-party material: <all original>.
User-generated content is limited to <username>; there is no chat.
```

Recording rules:

- Record on a physical iPhone, from launch. Simulator videos do not count.
- Cover: launch, sign-up, login, account deletion, paid content plus restore, UGC reporting if you have UGC.
- Use a throwaway account. The recording ends with account deletion.
- Re-encode iPhone HEVC to H.264. 212 MB went to 24 MB.
- App Review accepts **one** attachment. Join several clips into one file and give timestamps in the notes.
- Upload both with `node tools/asc_review.mjs <version> appstore/review-notes.txt demo.mp4`.
  The tool also writes the notes and `demoAccountRequired: false`.

## 9. Submit

### 9.1 First submission **[API] then [WEB] for IAP**

```bash
node tools/asc_submit.mjs 1.0            # version only
node tools/asc_submit.mjs 1.0 <iapId>    # version + in-app purchases
```

The tool reuses an open draft submission, adds the version, adds the purchases, then sets
`submitted: true`. If the purchases do not attach, finish in the website (section 7). This happened once
and the submission was cancelled rather than sent incomplete.

### 9.2 "Version is not ready to be submitted yet"

After you edit a version (build, notes, attachment), the API refuses `submitted: true`. In the website,
open the version → **Update Review**, then open the submission → **Resubmit to App Review**.

### 9.3 Replacing a version that is waiting for review

Cancel the submission (`canceled: true`). This needs an explicit go from you. Wait for
`DEVELOPER_REJECTED`, rename the version, attach the new build, set "What's New", then create a new
submission. The queue position restarts.

### 9.4 A later version

A new version copies the previous localizations, screenshots and review details. Only "What's New" and
the build are new. The first release of a platform cannot have "What's New" (409).

### 9.5 The build train closes when a version is approved

Uploading to an approved version fails with "The train version '1.3' is closed". Bump
`MARKETING_VERSION` before the next upload, and check the version state first. A train stays open while
its version is in review on another platform, so check both.

## 10. Steps only Matteo can do

| Step | Why only you | Where |
|---|---|---|
| Paid Apps Agreement (banking + tax) | Account holder, legal and bank data | Business → Agreements, Tax, and Banking |
| App Privacy answers | Legal statement about data collection | App → App Privacy |
| Create the app record | API returns 403 | My Apps → + |
| Create the iCloud container and deploy the CloudKit schema | Signed in to iCloud on your Mac | CloudKit Console → Deploy Schema Changes |
| Record the review video on a physical iPhone | Simulator videos are rejected | Your phone, then `asc_review.mjs` |
| Reproduce a crash or a bug you reported | Only you saw it | Your device |
| Two China compliance forms (security, AI content) | Legal filings, games only | App → availability, before submission |
| DNS records (Cloudflare) | Dashboard writes are refused by API here | Cloudflare dashboard |
| Approve a submission, or cancel one in review | An outward-facing action | App version page |
| Prod SSH for a deploy | Access rule | Your authorization |

## 11. Errors we hit, and the fix

| Error or symptom | Cause | Fix |
|---|---|---|
| `403` on `POST /v1/apps` | API cannot create apps | Create the record in the website |
| `409` on age rating | A new question was not sent | Send every field; retry and drop unknown ones |
| App is not free | A price schedule exists with no manual price | Set an explicit free price point |
| `FIRST_NON_CONSUMABLE_MUST_BE_SUBMITTED_ON_VERSION` | First IAP sent alone | Submit it with a version, in the website |
| IAP stuck in `MISSING_METADATA` | Review screenshot missing or unprocessed | Upload the screenshot, wait, re-run |
| Products do not load | Paid Apps Agreement inactive | Matteo activates it |
| `409` on a review submission item | App Privacy or a China form is empty | Finish the web forms first |
| "Version is not ready to be submitted yet" | Version edited after the submission | Website: Update Review → Resubmit |
| "The train version 'X' is closed" | Version already approved | Bump `MARKETING_VERSION` |
| `409` "cannot be edited at this time" on "What's New" | First release of a platform | Leave "What's New" empty |
| Build not `VALID` | Still processing | Wait 5 to 15 minutes, then attach |
| `simctl` hung for 10+ minutes | CoreSimulator shared with another job | Wait, or kill only your own calls |
| Health check says the server is up but it is not | SPA catch-all answered 200 | Require the server's own JSON |
| Product not visible in TestFlight | Build number reused | Upload a higher build number |

## 12. Tools: the shared client

`tools/asc_lib.mjs`. Put the real values in, or set them as environment variables.

```js
// Shared App Store Connect client for every tool in tools/.
// Install once: cd tools && npm install   (the only dependency is jose).
import { readFileSync } from 'fs';
import { homedir } from 'os';
import * as jose from 'jose';

export const APP_ID = process.env.ASC_APP_ID || '0000000000';   // change per app
const KEY_ID = process.env.ASC_KEY_ID || '94BHS8Z6V5';
const ISSUER = process.env.ASC_ISSUER || 'cc9b6eb7-13b8-495f-9a52-13ce619401f1';
const KEY_PATH = `${homedir()}/.appstoreconnect/private_keys/AuthKey_${KEY_ID}.p8`;

async function token() {
  const key = await jose.importPKCS8(readFileSync(KEY_PATH, 'utf8'), 'ES256');
  return new jose.SignJWT({}).setProtectedHeader({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' })
    .setIssuer(ISSUER).setAudience('appstoreconnect-v1').setIssuedAt().setExpirationTime('20m').sign(key);
}

export async function api(method, path, body) {
  const jwt = await token();
  const res = await fetch(`https://api.appstoreconnect.apple.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 1500)}`);
  return text ? JSON.parse(text) : {};
}

// Follow pagination: pass the page, then pass this back until it returns null.
export const nextPage = (page) =>
  page.links?.next ? page.links.next.replace('https://api.appstoreconnect.apple.com', '') : null;
```

Each tool then does one job:

| Tool | Command | What it changes |
|---|---|---|
| `asc_metadata.mjs` | `[--dry-run] [version]` | Name, subtitle, keywords, promo, description, URLs |
| `asc_release.mjs` | `<version> <build>` | Content rights, category, age rating, price, availability, copyright, review contact, build |
| `asc_screenshots.mjs` | `<version> <dir>` | Screenshots per display type |
| `asc_review.mjs` | `<version> <notes.txt> [file]` | Review notes + one attachment |
| `asc_submit.mjs` | `<version> [iapId ...]` | Review submission |
| `asc_territory.mjs` | `off\|on <CODES>` | Territory availability |
| `iap_setup.mjs` | `<productId> <price> <png>` | Non-consumable product, localizations, price, screenshot |

Keep every tool idempotent. Re-running must be safe; a half-finished run is normal.

## 13. Supply chain of a release

1. Feature branches, one theme each, merge when checks pass.
2. Read the review comment, not only the green check.
3. Bump the build number, run `scripts/testflight.sh <n>`, open a tiny PR with the bump.
4. Wait for `VALID`, test with internal testers.
5. One round of notes = one PR = one new build.
6. Only on an explicit go: prepare the version and submit.

## 14. Checklist

**Every release after the first: `appstore/RELEASE-CHECKLIST.md`** (`scripts/release.sh <build>` to get a VALID
TestFlight build, `scripts/submit.sh <build>` to put it in App Review). Tools it uses: `tools/asc_wait.mjs`,
`tools/asc_swap.mjs`.

### First day of a new app

- [ ] Name and subtitle chosen, 30 characters each, search words placed
- [ ] Accounts? Then account deletion exists and a UI test covers sign-up → delete
- [ ] Paid content? Then the Paid Apps Agreement is active (Matteo)
- [ ] `Info.plist`: `ITSAppUsesNonExemptEncryption = false`, every usage string present
- [ ] `appstore/`, `scripts/`, `tools/`, `website/` copied and `APP_ID` changed
- [ ] Bundle id and capabilities registered
- [ ] App record created in the website (Matteo)
- [ ] `testflight.sh <1>` uploads and the build turns `VALID`

### First submission

- [ ] `node tools/asc_metadata.mjs --dry-run` passes, then apply it
- [ ] `asc_release.mjs <version> <build>` finished: category, age rating, price, copyright, build
- [ ] Territories: CHN and VNM off
- [ ] Screenshots uploaded for every display type the build supports
- [ ] Privacy policy and support pages live and reachable
- [ ] App Privacy answers filled (Matteo)
- [ ] China compliance forms done, if the app is a game and China is on
- [ ] In-app purchases created, with a review screenshot
- [ ] `review-notes.txt` filled: 6 sections, under 4000 characters
- [ ] Device recording made, H.264, under about 25 MB
- [ ] `asc_review.mjs <version> appstore/review-notes.txt demo.mp4`
- [ ] Review contact set from environment variables, never committed
- [ ] Submit: version and first purchases in one draft
- [ ] TestFlight "Test Information" filled, if external testers exist

### Every later version

- [ ] Live version checked; `MARKETING_VERSION` bumped if the last version is approved
- [ ] Build number higher than every earlier upload
- [ ] Build `VALID` and attached
- [ ] "What's New" written for each locale (skip it on a platform's first release)
- [ ] Screenshots updated if the UI changed
- [ ] Review notes updated if features or paid content changed
- [ ] Submitted only on an explicit go
