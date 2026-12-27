# pagina de prueba de la 3ra persona: el juego entero, con la cuenta de cada uno, sin tocar el publicado. uso: hazt.sh NUMERO
cd /home/claude/demo/g16; N=$1
sed -i -E "s#V='\?t=[0-9]+'#V='?t=$N'#" tres.js
npx esbuild main.js --define:__PRUEBA__=false --define:__VORT__=false --define:__TRES__=true --bundle --minify --format=iife --outfile=out/juego3.js --log-level=warning
sed "s/'juego\.js'+V/'juego3.js?v=$N'/g" inicio.js > _ini3.js; npx esbuild _ini3.js --bundle --minify --format=iife --target=es2020 --outfile=out/inicio3.js --log-level=warning; rm _ini3.js
sed -E "s/inicio\.js(\?v=[0-9]+)?/inicio3.js?v=$N/g" index.html > out/tres.html
grep -c "juego3.js" out/inicio3.js; grep -c "inicio3.js" out/tres.html; grep -c "window.G=" out/juego3.js
