#!/bin/bash
# las tierras nuevas de v177 encima de lo publicado en v172-176 (mundo3/abajo3). Antes: copiar mundo3 a crudo en /tmp/w4 (ver LEEME)
set -e; cd /home/claude/demo/mapa; python3 tierras.py; python3 pasa4.py; LISTA=./nuevas4.mjs node rehace.mjs; cp /tmp/w/g.json /tmp/w/g2.json; python3 empacam.py; python3 mapaimg2.py
