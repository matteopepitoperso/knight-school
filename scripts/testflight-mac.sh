#!/bin/zsh
# Archive the native Mac app and upload it to App Store Connect (TestFlight and the Mac App Store) with the API key.
# Same bundle id as the iPhone and iPad app: one App Store record, universal purchase.
# Usage: scripts/testflight-mac.sh <build-number> [--no-upload]
set -euo pipefail
cd "$(dirname "$0")/.."

BUILD=${1:?build number required}
KEY_ID=94BHS8Z6V5
ISSUER=cc9b6eb7-13b8-495f-9a52-13ce619401f1
KEY_PATH=$HOME/.appstoreconnect/private_keys/AuthKey_$KEY_ID.p8
[[ -f $KEY_PATH ]] || { echo "missing API key: $KEY_PATH"; exit 1; }
AUTH=(-allowProvisioningUpdates -authenticationKeyPath "$KEY_PATH" -authenticationKeyID $KEY_ID -authenticationKeyIssuerID $ISSUER)
OUT=build/release-mac

scripts/sync-web.sh
cd App
sed -i '' -E "s/CURRENT_PROJECT_VERSION: \"[0-9]+\"/CURRENT_PROJECT_VERSION: \"$BUILD\"/" project.yml
xcodegen generate
cd ..

rm -rf $OUT/AppMac.xcarchive $OUT/export
xcodebuild -project App/App.xcodeproj -scheme AppMac -configuration Release \
  -destination 'generic/platform=macOS' -derivedDataPath $OUT/dd -archivePath $OUT/AppMac.xcarchive \
  "${AUTH[@]}" archive

DEST=upload
[[ "${2:-}" == "--no-upload" ]] && DEST=export
mkdir -p $OUT
cat > $OUT/ExportOptions.plist <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>$DEST</string>
  <key>teamID</key><string>PHMYT9RVCR</string>
  <key>signingStyle</key><string>automatic</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
PLIST
xcodebuild -exportArchive -archivePath $OUT/AppMac.xcarchive -exportPath $OUT/export \
  -exportOptionsPlist $OUT/ExportOptions.plist "${AUTH[@]}"
echo "Done: Mac build $BUILD ($DEST). It turns VALID in a few minutes: node tools/asc_wait.mjs $BUILD"
