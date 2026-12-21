#!/bin/sh
# Build for Cloudflare Pages: copy only what the site serves into dist/.
# Tests, tools, notes and the history stay in the (private) repository.
set -e
cd "$(dirname "$0")/.."
rm -rf dist
mkdir dist
cp index.html ./*.js sources.csv dist/
cp -r img dist/
# every branch but the live one gets its own address; keep those out of search engines
if [ "${CF_PAGES_BRANCH:-main}" != "main" ]; then
  printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > dist/_headers
fi
echo "built $(ls dist | wc -l) entries for branch ${CF_PAGES_BRANCH:-main}"
