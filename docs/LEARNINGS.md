# Knight School: learnings

What we learned building and shipping this app to TestFlight. General lessons for any new app are
also in the `appstore-template` repo (`appstore/LEARNINGS.md`).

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

## Open items

- Last write wins when two devices change progress while offline.
- Run on a real iPhone: the Apple sheet and iCloud sync are not tested on a device yet.
- Before the App Store: App Privacy answers, real support email, screen recording and review notes
  (see `appstore/PLAYBOOK.md`).
