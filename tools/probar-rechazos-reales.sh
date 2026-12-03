#!/bin/bash
# Solo lectura: los guardados rechazados más recientes, con las reglas anteriores (HEAD~R) y con las de ahora.
cd ~/o-nlycrash.github.io; git show HEAD~${R:-1}:firestore.rules > /tmp/old.rules
python3 tools/casos-de-reportes.py ${1:-1} ${2:-coins} > /tmp/cr.json
echo "ANTES:"; NODET=1 python3 tools/probar-casos.py /tmp/cr.json /tmp/old.rules 2>&1 | grep -E '^(OK|FALLA)'
echo "AHORA:"; NODET=1 python3 tools/probar-casos.py /tmp/cr.json firestore.rules 2>&1 | grep -E '^(OK|FALLA)'
echo FIN
