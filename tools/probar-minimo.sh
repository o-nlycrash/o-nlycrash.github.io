#!/bin/bash
# Solo lectura: prueba compras mínimas (redes, compañeros) de un jugador con las reglas de una rama.
# Uso: bash tools/probar-minimo.sh rama apodo
curl -sL "https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/$1/firestore.rules" > /tmp/rama.rules
python3 tools/caso-minimo.py "$2" > /tmp/min.json
python3 tools/probar-casos.py /tmp/min.json /tmp/rama.rules 2>&1 | grep -E "^(OK|FALLA)"
echo FINMIN
