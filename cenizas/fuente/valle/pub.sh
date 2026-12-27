set -e; cd /home/claude/demo/valle; P=${2:-true}; sed -i -E "s/juego\.js\?v=[0-9]+/juego.js?v=$1/" index.html
npx esbuild main.js --bundle --minify --format=iife --define:VER="'$1'" --define:PRUEBA=$P --loader:.json=json --outfile=out/juego.js --log-level=warning; cp index.html out/; ls -la out/juego.js
