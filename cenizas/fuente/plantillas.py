# escribe zon_X.webp: izquierda zonas 1-3 en RGB; derecha R = zona 4, G = sombreado limpio (1 = 128), sin el color ni los degradados del dibujo original
from piezas import *
for f in sys.argv[1:]:
    o,m,z=final(f); k,p=o['k'],o['p']; dr=f[:6]=='Dragon'; t=cv2.imread(f'/tmp/bak33/pin_{f}.jpg' if dr else D+f'pin_{f}.jpg'); l=cv2.GaussianBlur(t.astype(np.float32)@np.array([.114,.587,.299],np.float32)/255,(0,0),.6)[1::2,1::2][k]+.012; h=p[:,1].max(); sh=np.ones(len(p),np.float32)
    for q in range(1,5):
        M=np.where(z==q)[0]
        if len(M)<30: continue
        c=np.floor(p[M]/(.02*h)).astype(int); u,iv=np.unique(c,axis=0,return_inverse=True); iv=iv.ravel(); n=np.bincount(iv); L=np.log(l[M]); mu=np.bincount(iv,L)/n; ce=np.stack([np.bincount(iv,p[M][:,a])/n for a in range(3)],1); d,j=cKDTree(ce).query(ce,min(40,len(ce))); w=np.exp(-(d/(.055*h))**2)*n[j]; lo=(w*mu[j]).sum(1)/w.sum(1); g=np.percentile(L,60)
        sh[M]=np.exp(L-(.82*lo[iv]+.18*g))
    sh=np.clip(sh,.18,1.6)**.85; S=np.full(k.shape,-1.);S[k]=sh; Z=np.full(k.shape,-1);Z[k]=z; from scipy.ndimage import distance_transform_edt as edt
    _,(y,x)=edt(Z<0,return_indices=True); Z=Z[y,x];S=S[y,x].astype(np.float32); ov=[cv2.GaussianBlur((Z==q).astype(np.float32),(0,0),.55) for q in (1,2,3,4)]
    im=np.zeros((512,1024,3),np.uint8); im[:,:512]=(np.dstack([ov[2],ov[1],ov[0]])*255+.5).astype(np.uint8); im[:,512:,2]=(ov[3]*255+.5).astype(np.uint8); im[:,512:,1]=np.clip(S*128,0,255).astype(np.uint8); cv2.imwrite(D+f'zon_{f}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101])
    if dr: cv2.imwrite(f'/tmp/bak33/zon_{f}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101])
    print(f,np.bincount(z,minlength=5))
