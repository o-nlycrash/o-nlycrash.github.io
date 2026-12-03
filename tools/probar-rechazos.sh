#!/bin/bash
# Solo lectura: compara reglas anteriores (HEAD~R) contra las de ahora con los guardados rechazados reales y todos los casos guardados.
# Uso: R=2 bash tools/probar-rechazos.sh [dias] [texto]
cd ~/o-nlycrash.github.io
git show HEAD~${R:-1}:firestore.rules > /tmp/old.rules
python3 tools/casos-de-reportes.py ${1:-3} ${2:-coins} > /tmp/cr.json
for f in /tmp/cr.json tools/casos/*.json; do
  a=$(NODET=1 python3 tools/probar-casos.py "$f" /tmp/old.rules 2>&1 | grep -E '^OK' | tail -1)
  b=$(NODET=1 python3 tools/probar-casos.py "$f" firestore.rules 2>&1 | grep -E '^(OK|ERRORES)' | tail -1)
  echo "$(basename $f): antes [$a] ahora [$b]"
done
echo "== fallan con las nuevas (reales):"; NODET=1 python3 tools/probar-casos.py /tmp/cr.json firestore.rules 2>&1 | grep -E '^FALLA'
echo FIN
