#!/bin/sh
# Lean reads every proof again. No library is needed, only Lean 4.37.
# Sums.lean also prints the sums that the page runs: they must be the ones in src/data/sums.js. With the word write, they are written there.
cd "$(dirname "$0")" || exit 1
page=../src/data/sums.js
for f in *.lean numbers/*.lean; do
  if grep -nE '\b(sorry|admit|native_decide|axiom)\b' "$f" | grep -v '#print axioms'; then echo "$f skips a proof"; exit 1; fi
  if out=$(lean "$f" 2>&1); then echo "ok    $f"; else echo "FAIL  $f"; echo "$out" | head -20; exit 1; fi
  if [ "$f" = Sums.lean ]; then
    sums=$(echo "// Written by Lean from proofs/Sums.lean. Never edit by hand: change it there, then run sh proofs/check.sh write"; echo "$out" | sed -n "/^export/,/^};/p")
    if [ "$1" = write ]; then echo "$sums" > $page; echo "wrote src/data/sums.js"; exit 0; fi
    if [ "$sums" != "$(cat $page)" ]; then echo "FAIL  the page's sums are not the ones that Lean proved: sh proofs/check.sh write"; exit 1; fi
    echo "ok    the page runs the sums that Lean proved"
  fi
done
