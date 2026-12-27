# color de cada modelo con todo su detalle original: sin puntitos, con los tonos que ya tenia en el juego
import cv2,numpy as np,sys,os
G='/home/claude/demo/g16/out/'
def haz(n):
    o=cv2.imread(f'/tmp/or_{n}.png'); o=cv2.resize(o,(1024,1024),interpolation=cv2.INTER_AREA) if o.shape[0]!=1024 else o; p=cv2.imread(G+f'pin_{n}.jpg'); p=cv2.resize(p,(1024,1024))
    m=cv2.medianBlur(o,5); d=cv2.cvtColor(o,cv2.COLOR_BGR2GRAY).astype(int)-cv2.cvtColor(m,cv2.COLOR_BGR2GRAY); k=(d>38).astype(np.uint8); nn,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(k,np.ones((3,3),np.uint8))); ch=st[:,4]<60; ch[0]=False; o[ch[l]]=m[ch[l]]
    s=cv2.bilateralFilter(o,7,22,3); L=cv2.cvtColor(s,cv2.COLOR_BGR2LAB).astype(np.float32); P=cv2.cvtColor(p,cv2.COLOR_BGR2LAB).astype(np.float32)
    # contraste del dibujo a escala chica, para que se lea a la distancia del juego
    g=L[...,0]; b=cv2.bilateralFilter(g,0,34,7); L[...,0]=b+(g-b)*1.55
    for c in range(3): L[...,c]+=np.clip(P[...,c].mean()-L[...,c].mean(),-14,14)
    for c in(1,2): m=L[...,c].mean(); L[...,c]=m+(L[...,c]-m)*min(1.,P[...,c].std()/max(1e-3,L[...,c].std()))
    r=cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR); cv2.imwrite(f'col_{n}.webp',r,[cv2.IMWRITE_WEBP_QUALITY,84]); return os.path.getsize(f'col_{n}.webp')//1024
N=sys.argv[1:] or [f[4:-5] for f in sorted(os.listdir('.')) if f.startswith('nor_')]
print(sum(haz(n) for n in N)/len(N),'KB media',len(N))
