#!/bin/zsh
# Sends a processed build to App Review, replacing the one already waiting. Run only when the owner says so:
# every swap restarts Apple's queue, and a submission Apple is already reviewing is never touched.
# Usage: scripts/submit.sh <build-number> [version]      (version defaults to 1.0)
#   1. cancels the waiting submission and attaches the build   (tools/asc_swap.mjs)
#   2. rebuilds and uploads the screenshots                     (tools/store/capture.mjs, frame.mjs, asc_screenshots.mjs)
#   3. applies the listing text and the review notes            (tools/asc_metadata.mjs, asc_review.mjs)
#   4. submits and prints the final state
# Edit appstore/metadata.json first if the listing text is out of date (see appstore/RELEASE-CHECKLIST.md).
set -euo pipefail
cd "$(dirname "$0")/.."

BUILD=${1:?build number required}
VERSION=${2:-1.0}

node tools/asc_swap.mjs "$VERSION" "$BUILD"

PORT=8099 node tools/serve.mjs >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
sleep 1
nice -n 10 node tools/store/capture.mjs
nice -n 10 node tools/store/frame.mjs
kill $SERVER 2>/dev/null || true

node tools/asc_metadata.mjs "$VERSION"
node tools/asc_screenshots.mjs "$VERSION" build/store/framed
node tools/asc_review.mjs "$VERSION" appstore/review-notes.txt
node tools/asc_submit.mjs "$VERSION"
node tools/asc.mjs GET "/v1/apps/${ASC_APP_ID:-6847509271}/appStoreVersions?fields[appStoreVersions]=appStoreState" | grep appStoreState
