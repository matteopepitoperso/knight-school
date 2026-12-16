#!/bin/zsh
# Copies the web app into App/Web so that it ships inside the iOS app (see App/Sources/AppSchemeHandler.swift).
# testflight.sh runs this before every build. App/Web is generated and not committed.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf App/Web
mkdir -p App/Web
cp index.html styles.css app.js App/Web/
for dir in js vendor assets data; do
  cp -R "$dir" "App/Web/$dir"
done
# One minified file instead of 33 requests (see scripts/bundle.mjs).
node scripts/bundle.mjs
find App/Web -name '.DS_Store' -delete
echo "Web app copied into App/Web ($(du -sh App/Web | cut -f1))"
