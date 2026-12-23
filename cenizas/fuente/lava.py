# grietas de lava en 3D sobre la armadura (zona 3): se pintan en la textura y pasan a la zona 4, que brilla. Correr despues de zonas.py, partiendo de los originales
import cv2,numpy as np,sys
from scipy.spatial import cKDTree
from base import mapa,D
O='/tmp/bak33/'
for f in ['DragonM','DragonF']:
    m,P,Q,T,H=mapa(f); k=T>=0; p=P[k]; rn=np.random.default_rng(7); lo,hi=np.nanmin(p,0),np.nanmax(p,0); h=hi[1]-lo[1]; print(f,h)
    def ruido(e,s):   # ruido suave por puntos
        q=np.random.default_rng(s).uniform(lo-.1,hi+.1,(int(np.prod((hi-lo+.2)/(e*h))),3)); v=np.random.default_rng(s+1).normal(size=len(q)); d,i=cKDTree(q).query(p,8); w=np.exp(-(d/(e*h*.6))**2)+1e-9; return (w*v[i]).sum(1)/w.sum(1)
    w=p+np.stack([ruido(.035,s) for s in(11,23,37)],1)*h*.012
    esp=.105*h; q=rn.uniform(lo-.1,hi+.1,(int(np.prod((hi-lo+.2)/esp)),3)); d,_=cKDTree(q).query(w,2); g=(d[:,1]-d[:,0])*.5/h      # distancia al borde entre celdas
    mz=ruido(.16,5); an=np.clip(.0012+.0034*mz,0,.0046)      # ancho: ancha en unas partes, se cierra en otras
    y=(p[:,1]-lo[1])/h; an*=np.clip((y-.03)/.1,0,1)*np.clip((.84-y)/.05,0,1)
    from fino import fino,corrige; r_=fino(f); Z_=corrige(f,r_[0],r_[3],r_[4],r_[1]); arm=(Z_[k]==3).astype(np.float32)
    nuc=np.clip((an-g)/.0022+.5,0,1)*arm*(an>.0008); hal=np.exp(-(g/(.011))**2)*np.clip(an/.005,0,1)*arm
    pin=cv2.imread(O+f'pin_{f}.jpg').astype(np.float32); c=pin[k]; hot=np.clip((an-g)/.006,0,1)[:,None]
    c=c+hal[:,None]*np.array([6,26,95.])*.75; lava=np.array([18,82,245.])*(1-hot)+np.array([90,205,255.])*hot; c=c*(1-nuc[:,None])+lava*nuc[:,None]; pin[k]=c
    N=np.zeros((1024,1024),np.float32); N[k]=nuc; print('lava',nuc.mean())
    fill=cv2.inpaint(pin.clip(0,255).astype(np.uint8),((~k)*255).astype(np.uint8),2,cv2.INPAINT_TELEA) if False else pin.clip(0,255).astype(np.uint8)
    cv2.imwrite(D+f'pin_{f}.jpg',fill,[1,90]); np.save(f'/tmp/lava_{f}.npy',N)
