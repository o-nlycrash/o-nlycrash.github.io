# zon_X.webp (1024x1024): R = zona*32 (indice exacto, sin mezclas), G = sombreado limpio (1 = 128), B = 0
from fino import *
from multiprocessing import Pool
def uno(f):
    m,P,K,t,Z,H,p,q=fino(f); Z=corrige(f,m,t,Z,P); z=Z[K]; dr=f[:6]=='Dragon'; l=cv2.GaussianBlur(t.astype(np.float32)@np.array([.114,.587,.299],np.float32)/255,(0,0),.5)[K]+.012; h=p[:,1].max(); sh=np.ones(len(p),np.float32)
    for q_ in range(1,7):
        M=np.where(z==q_)[0]
        if len(M)<30: continue
        c=np.floor(p[M]/(.02*h)).astype(int); u,iv=np.unique(c,axis=0,return_inverse=True); iv=iv.ravel(); n=np.bincount(iv); L=np.log(l[M]); mu=np.bincount(iv,L)/n; ce=np.stack([np.bincount(iv,p[M][:,a])/n for a in range(3)],1); d,j=cKDTree(ce).query(ce,min(40,len(ce))); w=np.exp(-(d/(.055*h))**2)*n[j]; lo=(w*mu[j]).sum(1)/w.sum(1); g=np.percentile(L,60); sh[M]=np.exp(L-(.86*lo[iv]+.14*g))
    sh=np.clip(sh,.22,1.5)**.8; S=np.full((1024,1024),1.,np.float32); S[K]=sh; from scipy.ndimage import distance_transform_edt as edt
    _,(y,x)=edt(Z<0,return_indices=True); E=Z[y,x].astype(np.uint8); S=S[y,x]
    if dr:   # grietas de lava, ya calculadas en 3D
        la=np.load(f'/tmp/lava_{f}.npy'); E[(la>.45)&(E==3)]=4
    im=np.dstack([np.zeros_like(E),np.clip(S*128,0,255).astype(np.uint8),E*32]); cv2.imwrite(D+f'zon_{f}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101]); np.save(f'/tmp/E_{f}.npy',E); return f,np.bincount(E.ravel(),minlength=7).tolist()
if __name__=='__main__':
    with Pool(2) as p:
        for r in p.imap(uno,sys.argv[1:] or list(arregla.CAB)): print(*r)
