haz(){ python3 /home/claude/demo/piezas/junta.py "$@" 2>&1 | grep "LISTO\|barba \|linea\|Error:\|Trace\|line"; }
cd /home/claude/demo/piezas
haz CabP1 pelo1 0 '#6b3a1e' '#6b3a1e' '#d8a988'; haz CabP2 pelo1 barba1 '#a3834f' '#84683f' '#d9ac8e'; haz CabP3 pelo1 barba1 '#b9bec4' '#a9aeb4' '#7d5a48'
mkdir -p /tmp/rm2; rm -f /tmp/rm2/*; N="CabP1 CabP2 CabP3"; for n in $N; do cp ../g16/out/$n.glb /tmp/rm2/; done
cd $(dirname $EXU); node ext.mjs /tmp/rm2/ | head -4; node extuv.mjs $N 2>&1 | tail -3; cd ../npc; python3 pincel.py $N; cd ../rel; python3 relieve.py $N; cp /tmp/at_CabP*.png /tmp/ ; for n in $N; do cp /tmp/at_$n.png /tmp/or_$n.png; done; python3 color.py $N; for n in $N; do cp nor_$n.webp col_$n.webp ../g16/out/; done

cd /home/claude/demo/piezas; python3 - <<'P'
# en la cabeza no se usa el pincel fuerte: queda el dibujo suave
import cv2,numpy as np
for n in('CabP1','CabP2','CabP3'):
    f=f'../g16/out/pin_{n}.jpg';p=cv2.imread(f);a=cv2.resize(cv2.imread(f'/tmp/at_{n}.png'),(p.shape[1],p.shape[0]),interpolation=cv2.INTER_AREA);a=cv2.bilateralFilter(a,7,28,4);w=p.shape[1];x=int(w*.72);k=int(w*.72)
    p[:,x:]=a[:,x:];p[k:,:]=a[k:,:];cv2.imwrite(f,p,[1,92])
P
