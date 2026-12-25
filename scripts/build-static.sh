#!/usr/bin/env bash
# Builds plain files into ./out for GitHub Pages. Server routes can't run there, so they are set aside during the build.
set -euo pipefail
cd "$(dirname "$0")/.."
hold=$(mktemp -d)
mv app/api "$hold/api"
trap 'mv "$hold/api" app/api' EXIT
rm -rf .next out
STATIC_EXPORT=1 npx next build
