cd /home/claude/demo/g16; R=/home/claude/o-nlycrash.github.io/cenizas
[ -e out/Caballero.glb ] || (cd out; for f in $R/*; do b=$(basename $f); [ -e $b ] || ln -s $f $b; done)
npx esbuild main.js --bundle --minify --format=iife --define:__PRUEBA__=${1:-true} --define:__VORT__=true --define:__DEMO__=true --outfile=out/poderes-juego.js --log-level=warning
python3 gen-poderes.py >/dev/null; sed "s/__V__/$(date +%s)/" poderes.html > out/poderes.html
echo '<!DOCTYPE html><meta charset=utf-8><title>Prueba de poderes</title><script>location.replace("poderes.html")</script>' > out/vortice.html
