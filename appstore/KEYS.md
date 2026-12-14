# Keys

One key uploads the app and calls the App Store Connect API. It lives on the Mac, never in a repo.
This file says how to make it, where to put it and how to test it. Step 2.3 of the playbook uses it.

## What you need

| Item | Value for this team |
|---|---|
| Team ID | `PHMYT9RVCR` |
| Key ID | `94BHS8Z6V5` |
| Issuer ID | `cc9b6eb7-13b8-495f-9a52-13ce619401f1` |
| Key file | `~/.appstoreconnect/private_keys/AuthKey_94BHS8Z6V5.p8` |

One key serves every app in the team. A second app needs no new key.

## Make the key (once per machine)

1. Open App Store Connect, then Users and Access, then Integrations, then the App Store Connect API tab.
2. Click the plus next to Team Keys.
3. Name it `cli`. Choose the role `Admin`. `App Manager` is enough for uploads and metadata, but `Admin`
   can also create the app record and sign the agreements.
4. Click Generate, then Download. Apple lets you download the file one time only.
5. Move it to the path above and lock the permissions:

```bash
mkdir -p ~/.appstoreconnect/private_keys
mv ~/Downloads/AuthKey_94BHS8Z6V5.p8 ~/.appstoreconnect/private_keys/
chmod 600 ~/.appstoreconnect/private_keys/AuthKey_94BHS8Z6V5.p8
```

6. Save a copy in your password manager. A lost file cannot be downloaded again.
7. Keep the key ID and the issuer ID in the app repo. They are not secrets.

The signing certificate is separate. Xcode makes it on the first archive, because
`scripts/testflight.sh` passes `-allowProvisioningUpdates`. You do not download it by hand.

## Where the values go

- `tools/asc_lib.mjs`: `APP_ID`, `KEY_ID`, `ISSUER`, `KEY_PATH`.
- `scripts/testflight.sh`: `KEY_ID`, `ISSUER`, `KEY_PATH`. It reads `$HOME`, so the standard path needs
  no edit.

Four environment variables override both files for one run: `ASC_APP_ID`, `ASC_KEY_ID`, `ASC_ISSUER`,
`ASC_KEY_PATH`.

## Test the key

```bash
cd tools && npm install
node tools/asc.mjs GET /v1/apps
```

Read the answer as follows:

- A JSON list of apps: the key works.
- `401`: the key ID, the issuer ID or the file path is wrong.
- `403`: the key works and the role is too low.

## What never goes in git

The `.p8` file. Also `.p12`, `.mobileprovision` and `.env` files. Check the ignore rule before the first
commit:

```bash
git check-ignore -v AuthKey_94BHS8Z6V5.p8    # prints the .gitignore rule
```

A key in a commit is a key you must revoke, because git keeps every version of every file, and so does
GitHub.

## Revoke and rotate

1. Open the Team Keys page and click Revoke on the old key.
2. Make a new key with the same steps.
3. Put the new key ID and issuer ID in `tools/asc_lib.mjs` and `scripts/testflight.sh`.
4. Upload again. No app change and no rebuild are needed: the key signs the request, not the app.

Make one key per machine or per person, not one shared key. Each key has its own ID and its own file, so
revoking one leaves the others working.
