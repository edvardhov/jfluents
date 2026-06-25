#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WEB="$ROOT/jfluents-web"
API_STASH="$ROOT/.pages-build-api-stash"

cd "$WEB"

export GITHUB_PAGES="${GITHUB_PAGES:-true}"
export NEXT_PUBLIC_BASE_PATH="${NEXT_PUBLIC_BASE_PATH:-/jfluents}"

restore_api() {
  if [[ -d "$API_STASH" ]]; then
    mv "$API_STASH" app/api
  fi
}

trap restore_api EXIT

if [[ -d app/api ]]; then
  rm -rf "$API_STASH"
  mv app/api "$API_STASH"
fi

rm -rf out
pnpm exec next build
touch out/.nojekyll

echo "Static export written to jfluents-web/out"
