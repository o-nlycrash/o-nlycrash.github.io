#!/bin/bash
# prueba las reglas con las cuentas más grandes: muestra solo lo que falla (FAILURE) o se pasa del límite
clear
python3 tools/top.py ${1:-10} | while read U N; do
  R=$(timeout 200 python3 tools/rules-test.py $U 2>&1)
  F=$(echo "$R" | grep -E "^== .*FAILURE" | cut -c1-110)
  echo "## $N: $(echo "$R" | grep -c '^== ') casos, $(echo "$F" | grep -c FAILURE) fallan"
  [ -n "$F" ] && echo "$F" | head -8
done
echo FIN
