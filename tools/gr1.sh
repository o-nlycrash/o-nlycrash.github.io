#!/bin/bash
# Cartel de agradecimiento, paso 1 (solo lectura): prueba las reglas nuevas y muestra quién pagó / quién sale en el cartel
gcloud config set project ciudad-onlycrash >/dev/null 2>&1
rm -rf ~/ocg && git clone -q --depth 1 https://github.com/o-nlycrash/o-nlycrash.github.io ~/ocg && cd ~/ocg && git log -1 --format=%h
python3 tools/probar-gracias.py
python3 tools/compradores.py
echo FINGR1
