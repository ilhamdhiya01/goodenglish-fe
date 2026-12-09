#!/usr/bin/env bash
# Lists source files that no area map (areas/*.md) covers, so a map can't
# silently go stale. Run from the FE repo root: bash areas/belum-terpeta.sh
# A map covers a file when one of its "- `path`" lines is the file or a
# folder (ending in /) above it. BE paths are written ../goodenglish-be/...
set -euo pipefail
cd "$(dirname "$0")/.."
# Only the "## Lingkup" section of each map counts.
paths=$(awk '/^## /{on=($0=="## Lingkup")} on' areas/*.md |
  grep -o '^- `[^`]*`' | sed 's/^- `//; s/`$//' | sort -u)
files=$( { find app components lib const stores e2e -type f \
  \( -name '*.ts' -o -name '*.tsx' -o -name '*.js' -o -name '*.json' -o -name '*.css' \) \
  -not -path '*/__tests__/*' -not -path 'e2e/__visual__/*' -not -path 'e2e/support/*' \
  -not -name 'index.ts' -not -name 'index.tsx' -not -name '*.d.ts' -not -name '*.test.*';
  [ -d ../goodenglish-be/src ] && find ../goodenglish-be/src -type f -name '*.ts' \
    -not -name '*.spec.ts' -not -path '*/generated/*' -not -name 'index.ts'; } | sort)
missing=0
for f in $files; do
  hit=0
  for p in $paths; do
    case "$p" in
      */) [[ "$f" == "$p"* ]] && hit=1 ;;
      *) [[ "$f" == "$p" ]] && hit=1 ;;
    esac
    [ $hit = 1 ] && break
  done
  [ $hit = 0 ] && { echo "$f"; missing=$((missing + 1)); }
done
[ $missing = 0 ] && echo "Semua file sudah masuk peta." || exit 1
