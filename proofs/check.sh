#!/bin/sh
# Lean reads every proof again. No library is needed, only Lean 4.37.
cd "$(dirname "$0")" || exit 1
for f in *.lean numbers/*.lean; do
  if grep -nE '\b(sorry|admit|native_decide|axiom)\b' "$f" | grep -v '#print axioms'; then echo "$f skips a proof"; exit 1; fi
  if out=$(lean "$f" 2>&1); then echo "ok    $f"; else echo "FAIL  $f"; echo "$out" | head -20; exit 1; fi
done
