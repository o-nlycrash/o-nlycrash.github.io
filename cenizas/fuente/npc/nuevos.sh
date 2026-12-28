# cuerpos nuevos de vecinos: nuevos.sh X Y Z  (ya con esqueleto en ../piezas/R_X_d.glb)
cd /home/claude/demo/npc; N="$@"; rm -rf /tmp/rm2; mkdir -p /tmp/rm2
for n in $N; do cp ../piezas/R_${n}_d.glb d_$n.glb; done
echo $N | tr ' ' '\n' | xargs -P2 -I{} bash -c 'TX=1024 python3 opt8.py {} 2>&1 | grep "^OK\|Error"; cp {}.glb /tmp/rm2/; cp {}.glb ../g16/out/'
node ext.mjs /tmp/rm2/ | tail -1; node extuv.mjs $N 2>&1 | tail -1; python3 pincel.py $N; python3 caraori.py $N; cd ../rel; python3 relieve.py $N; python3 color.py $N; for n in $N; do cp nor_$n.webp col_$n.webp ../g16/out/; done
cd ../npc; echo $N | tr ' ' '\n' | xargs -P2 -I{} bash -c 'TX=256 python3 opt8.py {} 2>&1 | grep "Error"; cp {}.glb ../g16/out/'; echo LISTO
