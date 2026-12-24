cd /home/claude/demo/mapa && node gen.mjs | grep -E "fallas|caminable|pisos" && node arregla.mjs "$1" && python3 - <<'P'
import numpy as np,cv2,json
a=np.fromfile('g.bin',np.uint8).reshape(3,2048,2048); b=np.fromfile('b.bin',np.uint8).reshape(1024,2048); O='/home/claude/demo/g16/out/m/'
cv2.imwrite(O+'mundo.png',np.dstack([a[2],a[1],a[0]])); cv2.imwrite(O+'abajo.png',b); g=json.load(open('g.json')); g.pop('LUG'); json.dump(g,open(O+'mundo.json','w'),separators=(',',':'))
P
cp datos.mjs ../g16/
# despues: node avmapa.mjs && node /tmp/avgen.mjs && (cd /tmp/avm && node /home/claude/demo/mapa/arregla.mjs) && node avjunta.mjs
