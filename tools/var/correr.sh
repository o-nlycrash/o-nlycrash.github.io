#!/bin/bash
# compara cuántas partidas normales fallan con cada versión de reglas
cd ~/at
curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/firestore.rules > /tmp/viejas.rules
for f in /tmp/viejas.rules firestore.rules tools/var/v1.rules tools/var/v2.rules tools/var/v3.rules; do
  echo "$f -> $(REGLAS=$f python3 tools/antitrampas-test.py ${1:-60} 2>/dev/null | grep -c 'esperaba ALLOW') fallas legales, $(REGLAS=$f python3 tools/antitrampas-test.py ${1:-60} 2>/dev/null | grep 'jugadores:')"
done
echo FIN3
