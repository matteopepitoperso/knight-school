#!/bin/zsh
# One command from merged code to a processed TestFlight build.
# Usage: scripts/release.sh <build-number> [--full]
#   1. checks you are on an up-to-date main with a clean tree
#   2. runs the regression suite (npm test, or npm run test:full with --full)
#   3. archives and uploads (scripts/testflight.sh)
#   4. waits until Apple says the build is VALID
# It does not send anything to App Review. For that, the owner says so and you run scripts/submit.sh.
set -euo pipefail
cd "$(dirname "$0")/.."

BUILD=${1:?build number required}
FULL=${2:-}

branch=$(git rev-parse --abbrev-ref HEAD)
[[ $branch == main ]] || { echo "release from main (you are on $branch)"; exit 1; }
git fetch -q origin
[[ $(git rev-parse HEAD) == $(git rev-parse origin/main) ]] || { echo "main is not up to date with origin/main: git pull"; exit 1; }
# project.yml is the one file the build number may touch
dirty=$(git status --porcelain | grep -v "App/project.yml" || true)
[[ -z $dirty ]] || { echo "uncommitted changes:\n$dirty"; exit 1; }

last=$(grep -oE 'CURRENT_PROJECT_VERSION: "[0-9]+"' App/project.yml | grep -oE '[0-9]+')
(( BUILD > last )) || { echo "build number must go up (last $last, asked $BUILD)"; exit 1; }

if [[ $FULL == --full ]]; then npm run test:full; else npm test; fi

scripts/testflight.sh "$BUILD"
git checkout -q -- App/project.yml || true
node tools/asc_wait.mjs "$BUILD"
echo "Build $BUILD is processed. Next: try it on a phone. To send it to App Review (only on the owner's go): scripts/submit.sh $BUILD"
