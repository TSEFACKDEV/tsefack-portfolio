#!/usr/bin/env bash
# Regenerates public/cv.pdf (EN) and public/cv-fr.pdf (FR) from the
# print-ready ATS sources in scripts/cv.html and scripts/cv-fr.html.
# Requires Google Chrome (or Chromium) and a POSIX shell.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BROWSER="${BROWSER:-google-chrome}"

"$BROWSER" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --print-to-pdf="$ROOT/public/cv.pdf" \
  "file://$ROOT/scripts/cv.html"

echo "Wrote $ROOT/public/cv.pdf"

"$BROWSER" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --print-to-pdf="$ROOT/public/cv-fr.pdf" \
  "file://$ROOT/scripts/cv-fr.html"

echo "Wrote $ROOT/public/cv-fr.pdf"
