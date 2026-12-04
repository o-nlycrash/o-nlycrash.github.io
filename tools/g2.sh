#!/bin/bash
# Solo lectura: prueba los últimos guardados rechazados contra las reglas de esta carpeta (sin publicar) y luego los casos guardados.
python3 tools/caso-guardado2.py > /tmp/g2.json
NODET=1 python3 tools/probar-casos.py /tmp/g2.json firestore.rules 2>&1 | grep -E "^(FALLA|OK)"
for f in tools/casos/*.json; do echo "== $f"; NODET=1 python3 tools/probar-casos.py "$f" firestore.rules 2>&1 | grep -E "^(FALLA|OK)" | tail -3; done
echo FING2
