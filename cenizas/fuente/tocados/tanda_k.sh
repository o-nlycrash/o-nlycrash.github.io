N="CabK MagK DruK InvK InvKF DraK VacK VacKF"
rm -rf /tmp/rm2; mkdir -p /tmp/rm2; for n in $N; do cp ../g16/out/$n.glb /tmp/rm2/; done
cd ../npc; node ext.mjs /tmp/rm2/ | tail -1; node extuv.mjs $N 2>&1 | tail -1; python3 pincel.py $N; cd ../rel; python3 relieve.py $N; for n in $N; do cp /tmp/at_$n.png /tmp/or_$n.png; done; python3 color.py $N; for n in $N; do cp nor_$n.webp col_$n.webp ../g16/out/; done; cd ../piezas
python3 - $N <<'P'
import cv2,sys
for n in sys.argv[1:]:
    f=f'../g16/out/pin_{n}.jpg';p=cv2.imread(f);A=cv2.imread(f'/tmp/at_{n}.png');a=cv2.resize(A,(p.shape[1],p.shape[0]),interpolation=cv2.INTER_AREA);a=cv2.bilateralFilter(a,7,28,4);k=int(p.shape[1]*.72);p[:,k:]=a[:,k:];p[k:,:]=a[k:,:];cv2.imwrite(f,p,[1,92])
    cv2.imwrite(f'../g16/out/vis_{n}.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84])
P
python3 zonas2.py MagK,magoM,1 DruK,druidaM,1 InvK,invocM,1 InvKF,invocF,0 DraK,dragM,0 VacK,vaciM,0 VacKF,vaciF,0; python3 zonas_k.py; echo TANDA
