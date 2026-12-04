#!/bin/bash
# prueba las reglas con las cuentas más grandes: muestra solo lo que falla (sin las variantes +200/+400/+600)
clear
python3 tools/top.py ${1:-10} | while read U N; do
  R=$(timeout 200 python3 tools/rules-test.py $U 2>&1)
  F=$(echo "$R" | grep -E "^== .*FAILURE" | grep -v "+[246]00 " | cut -c1-120)
  echo "## $N: $(echo "$F" | grep -c FAILURE) fallan · con margen +400: $(echo "$R" | grep -E '^== .*\+400 .*FAILURE' | wc -l)"
  [ -n "$F" ] && echo "$F" | head -10
done
echo FIN
