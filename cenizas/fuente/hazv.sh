cd /home/claude/demo/g16; R=/home/claude/o-nlycrash.github.io/cenizas
[ -e out/Caballero.glb ] || (cd out; for f in $R/*; do b=$(basename $f); [ -e $b ] || ln -s $f $b; done)
npx esbuild main.js --bundle --minify --format=iife --define:__PRUEBA__=${1:-true} --define:__VORT__=true --outfile=out/vortice-juego.js --log-level=warning
sed "s/__V__/$(date +%s)/" vortice.html > out/vortice.html
