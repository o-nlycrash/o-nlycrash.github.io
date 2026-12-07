#!/bin/bash
# Cartel de agradecimiento, paso 2: sube revisarPagos, marca compradores reales, limpia el cartel y publica las reglas
set -e
cd ~/ocg && git pull -q
bash desplegar-fn.sh revisarPagos 2>&1 | tail -4
python3 tools/compradores.py --hacer
curl -sL https://raw.githubusercontent.com/o-nlycrash/o-nlycrash.github.io/main/desplegar-reglas.sh | bash
echo FINGR2
