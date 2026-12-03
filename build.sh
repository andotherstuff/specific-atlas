#!/usr/bin/env bash
#
# Copy the files the site serves into dist/ for Cloudflare.
#
# There is no compile step. This only picks out the public files so that
# package.json, tools/, AGENTS.md and the rest of the repo are never uploaded.
# If you add a file the page loads, add it here too.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist/src
cp index.html styles.css dist/
cp src/*.js dist/src/

echo "Built dist/ ($(find dist -type f | wc -l | tr -d ' ') files)"
