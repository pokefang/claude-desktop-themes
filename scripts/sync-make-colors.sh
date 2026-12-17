#!/bin/sh
# Copies the shared make-colors files into every theme.
# Each theme must be self-contained, so the copy lives in each hooks folder.
# Usage: scripts/sync-make-colors.sh path/to/make-colors.js path/to/make-colors.d.ts
set -e
cd "$(dirname "$0")/.."
JS="${1:-shared/make-colors.js}"
DTS="${2:-shared/make-colors.d.ts}"
for dir in themes/*/hooks; do
  cp "$JS" "$dir/make-colors.js"
  cp "$DTS" "$dir/make-colors.d.ts"
done
echo "Synced make-colors into $(ls -d themes/*/hooks | wc -l | tr -d ' ') themes."
