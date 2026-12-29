#!/bin/bash
# lo de v172 encima de lo publicado en v171 (en /tmp/w3: sacado de mundo2/abajo2/mundo2.json)
set -e; cd /home/claude/demo/mapa; python3 campo.py; LISTA=./nuevas.mjs node rehace.mjs; cp /tmp/w/g.json /tmp/w/g2.json; python3 colocam.py issara,rathmoor; python3 empacam.py; python3 mapaimg2.py
