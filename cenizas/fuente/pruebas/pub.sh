#!/bin/bash
# uso: pub.sh VERSION "mensaje"
set -e; cd /home/claude/demo/g16; sed -i -E "s/\?v=[0-9]+/?v=$1/g" main.js index.html inicio.js vista.js depot.js iconos-mue.js 2>/dev/null || true
P=true; [ "$2" ] && P=false
npx esbuild main.js --define:__PRUEBA__=$P --define:__VORT__=false --bundle --minify --format=iife --outfile=out/juego.js --log-level=warning; [ -f inicio.js ] && npx esbuild inicio.js --bundle --minify --format=iife --target=es2020 --outfile=out/inicio.js --log-level=warning || true; npx esbuild vista.js --bundle --minify --format=iife --outfile=out/vista.js --log-level=warning; cp index.html out/
EN(){ node en/saca.mjs >/dev/null; node en/junta.mjs >/dev/null; node en/hace.mjs $1 > /tmp/en.log 2>&1; local r=$?; head -c 1500 /tmp/en.log; return $r; }
[ "$2" ] || { EN; exit 0; }
EN publica || { echo "FALTA INGLES"; exit 1; }
R=/home/claude/o-nlycrash.github.io; cp -r out/. $R/cenizas/
# los dibujos y modelos llevan su propio numero: solo cambia si alguno que ya existia se modifico, para que nadie los baje otra vez por gusto
CAM=$(cd $R; git status --porcelain cenizas | grep '^ M' | grep -v fuente/ | grep -E '\.(bin|glb|jpg|png|json|webp)$' | grep -v 'cenizas/ico' || true); if [ "$CAM" ]; then echo "cambiaron dibujos:"; echo "$CAM" | head -5; sed -i -E "s/\?a=[0-9]+/?a=$1/g" main.js inicio.js vista.js depot.js; P=false; npx esbuild main.js --define:__PRUEBA__=$P --define:__VORT__=false --bundle --minify --format=iife --outfile=out/juego.js --log-level=warning; npx esbuild inicio.js --bundle --minify --format=iife --target=es2020 --outfile=out/inicio.js --log-level=warning; npx esbuild vista.js --bundle --minify --format=iife --outfile=out/vista.js --log-level=warning; EN publica; cp -r out/. $R/cenizas/; fi
 cp *.js datos.mjs index.html ../s/arco.py $R/cenizas/fuente/; cp -r en $R/cenizas/fuente/; mkdir -p $R/cenizas/fuente/mapa $R/cenizas/fuente/piezas; cp ../mapa/{gen,ciudades,planos,cavar,arregla,genmis}.mjs ../mapa/mapaimg.py ../mapa/hace.sh $R/cenizas/fuente/mapa/; mkdir -p $R/cenizas/fuente/servidor; ../srv/arma.sh; cp ../srv/{mundo,econ,tabla,mundo-listo}.js $R/cenizas/fuente/servidor/; cp ../kit/{cab,nuevo,muebles,render,junta,empaca,empacav}.py $R/cenizas/fuente/piezas/; cd $R; if grep -rIilE "$(echo dGliaWF8XGJ0ZXNvXGI= | base64 -d)" cenizas; then echo NOMBRE; exit 1; fi
if grep -q "window.G=" cenizas/juego.js cenizas/en/juego.js; then echo PRUEBAS; exit 1; fi
git add --sparse cenizas cenizas-pagos; git commit -qm "Cenizas v$1: $2" -m "Co-Authored-By: Claude <noreply@anthropic.com>"; for i in 1 2 3 4 5; do git pull -q --rebase && git push -q && break; sleep 3; done; git log --oneline -1
