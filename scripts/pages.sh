#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
export NEXT_PUBLIC_BASE_PATH=/abdul-razzak-portfolio
export NEXT_PUBLIC_SITE_URL="https://abdulrazzakr28.github.io$NEXT_PUBLIC_BASE_PATH/"
npm run build
test -f out/index.html
mkdir -p docs
rsync -a --delete out/ docs/
touch docs/.nojekyll
