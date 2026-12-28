#!/bin/bash
# mapa nuevo completo a partir de lo publicado en v169
set -e; cd /home/claude/demo/mapa; python3 sacaw.py; node rehace.mjs; python3 traslada.py > /tmp/tr.txt; python3 muda_datos.py; python3 colocam.py; python3 empacam.py; python3 mapaimg2.py
