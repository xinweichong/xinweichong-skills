#!/usr/bin/env bash
# Compile a to-cheatsheet .tex file and report pass/fail, page count, overfull warnings.
# Usage: compile.sh path/to/cheatsheet.tex
set -uo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: $0 path/to/cheatsheet.tex" >&2
  exit 2
fi

TEX_PATH="$1"
DIR=$(dirname "$TEX_PATH")
BASE=$(basename "$TEX_PATH" .tex)
LOG="$DIR/$BASE.compile.log"

if [ ! -f "$TEX_PATH" ]; then
  echo "No such file: $TEX_PATH" >&2
  exit 2
fi

# Run twice so any cross-references settle; harmless if there are none.
for pass in 1 2; do
  (cd "$DIR" && pdflatex -interaction=nonstopmode -halt-on-error "$BASE.tex") > "$LOG" 2>&1
  STATUS=$?
  if [ $STATUS -ne 0 ]; then
    echo "COMPILE FAILED on pass $pass. Last 40 lines of $LOG:"
    tail -n 40 "$LOG"
    exit 1
  fi
done

PAGES=$(grep -oE "Output written on .*\([0-9]+ pages?" "$LOG" | grep -oE "[0-9]+ pages?" | grep -oE "[0-9]+")
OVERFULL=$(grep -c "Overfull \\\\hbox" "$LOG" || true)

echo "Compiled OK: $DIR/$BASE.pdf"
echo "Pages: ${PAGES:-unknown}"
echo "Overfull hbox warnings: ${OVERFULL:-0} (content may be tight/clipped in a column if > 0)"
