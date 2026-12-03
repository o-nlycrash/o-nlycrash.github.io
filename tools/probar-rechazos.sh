#!/bin/bash
# Solo lectura: prueba los guardados rechazados reales con las reglas anteriores y con las de ahora, y todos los casos guardados.
# Uso: bash tools/probar-rechazos.sh [dias] [texto]
cd ~/o-nlycrash.github.io
git show HEAD~${R:-1}:firestore.rules > /tmp/old.rules
python3 tools/casos-de-reportes.py ${1:-3} ${2:-coins} > /tmp/cr.json
echo "== reales con reglas VIEJAS"; python3 tools/probar-casos.py /tmp/cr.json /tmp/old.rules 2>&1 | grep -E '^(OK|FALLA|ERR)|  L[0-9]' | head -12
echo "== reales con reglas NUEVAS"; python3 tools/probar-casos.py /tmp/cr.json firestore.rules 2>&1 | grep -E '^(OK|FALLA|ERR)|  L[0-9]' | head -24
for f in tools/casos/*.json; do echo "== $f"; python3 tools/probar-casos.py "$f" firestore.rules 2>&1 | grep -E '^(OK|FALLA|ERR)' | tail -3; done
echo FIN
