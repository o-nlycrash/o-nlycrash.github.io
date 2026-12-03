#!/bin/bash
# Solo lectura: prueba las reglas de una rama (sin publicar) con la compra de un jugador, todos los casos guardados y anti-trampas.
# Uso: bash tools/probar-reglas-rama.sh rama apodo
curl -sL "https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/$1/firestore.rules" > /tmp/rama.rules; wc -l /tmp/rama.rules
bash tools/probar-compra.sh "$2" >/dev/null 2>&1
echo "== compra real de $2 con reglas nuevas"; python3 tools/probar-casos.py /tmp/caso.json /tmp/rama.rules 2>&1 | grep -E "^(OK|FALLA)"
for f in tools/casos/*.json; do echo "== $f"; python3 tools/probar-casos.py "$f" /tmp/rama.rules 2>&1 | grep -E "^(OK|FALLA)" | tail -3; done
echo FINR2
