#!/bin/bash
# junta el servidor en un solo archivo (mundo-listo.js), que es lo que se sube
cd /home/claude/demo/srv; ../g16/node_modules/.bin/esbuild mundo.js --bundle --define:__VORT__=true --format=esm --charset=utf8 --outfile=mundo-listo.js --log-level=warning
