# lleva las zonas revisadas a la textura completa (1024) siguiendo los bordes de color del dibujo, y permite corregir de cerca
from piezas import *
import importlib,arregla
def tex(f): return cv2.imread(f'/tmp/bak33/pin_{f}.jpg' if f[:6]=='Dragon' else D+f'pin_{f}.jpg')
def carga(f):
    c=f'/tmp/mp_{f}.npz'
    if not os.path.exists(c):
        m,P,Q,T,H=mapa(f); np.savez(c,P=P,Q=Q,T=T,H=H)
    q=np.load(c); return glb(D+f'{f}.glb'),q['P'],q['Q'],q['T'],q['H']
def fino(f):
    o,m,z=final(f); m,P,Q,T,H=carga(f); t=tex(f); K=T>=0; p=P[K]; q=Q[K]; q=q/(np.linalg.norm(q,axis=1)[:,None]+1e-9); lab=cv2.cvtColor(np.clip(t[K].astype(np.float32)*1.35+4,0,255).astype(np.uint8)[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32); h=p[:,1].max()
    tt=cv2.GaussianBlur(t,(0,0),.7)[1::2,1::2][o['k']]; l2=cv2.cvtColor(np.clip(tt.astype(np.float32)*1.35+4,0,255).astype(np.uint8)[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32); W=np.array([.0004,.0008,.0008])*h; q2=o['q']
    A=np.hstack([o['p'],q2*.010*h,l2*W]); B=np.hstack([p,q*.010*h,lab*W]); d,j=cKDTree(A).query(B,9,workers=-1); w=np.exp(-(d/(.006*h))**2)+1e-7; V=np.zeros((len(p),9),np.float32); r=np.arange(len(p))
    for i in range(9): np.add.at(V,(r,z[j[:,i]]),w[:,i])
    Z=np.full((1024,1024),-1,np.int16); Z[K]=V.argmax(1); return m,P,K,t,Z,H,p,q
def corrige(f,m,t,Z,P):
    importlib.reload(arregla); X=cv2.cvtColor(np.clip(t.astype(np.float32)*1.7+25,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(int); H=m['pos'][:,1].max(); e=dict(h=X[...,0],s=X[...,1],v=X[...,2],y=P[...,1]/H,x=P[...,0]/H,az=np.abs(P[...,2])/H)
    for co,l in getattr(arregla,'REG',{}).get(f,[]): Z[eval(co,dict(e,z=Z))&(Z>=0)]=l
    for a,cx,cy,al,pts,l,de,co in arregla.CERCA.get(f,[])+getattr(arregla,'MAS',{}).get(f,[]):
        o=mira(m,a,700,cx=cx,cy=cy,alto=al*H); M=np.zeros((700,700),np.uint8); cv2.fillPoly(M,[np.array(pts,np.float32).round().astype(np.int32)],1); q=o[(M>0)&(o>=0)]; B=np.zeros((1024,1024),np.uint8); B[q//1024,q%1024]=1; B=cv2.morphologyEx(B,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))>0; B&=Z>=0
        if de: B&=np.isin(Z,de)
        if co: B&=eval(co,dict(e,z=Z))
        Z[B]=l
    # motas: manchitas sueltas de menos de 14 puntos pasan a la zona de alrededor
    for l in range(7):
        n,L,S,_=cv2.connectedComponentsWithStats((Z==l).astype(np.uint8),connectivity=8); ch=np.where(S[:,4]<14)[0]
        for i in ch[ch>0]:
            x,y,w,h_=S[i,:4]; r=(slice(max(0,y-2),y+h_+2),slice(max(0,x-2),x+w+2)); M=L[r]==i; ar=cv2.dilate(M.astype(np.uint8),np.ones((3,3),np.uint8))>0; k=Z[r][ar&~M]; k=k[k>=0]
            if len(k)>=4 and not (l==4 and f[:6]=='Dragon'): Z[r][M]=np.bincount(k).argmax()
    return Z
ZC=np.array([[95,95,95],[60,60,235],[235,140,40],[70,210,70],[40,210,240],[220,60,220],[230,230,60]],np.float32)
def ext(Z):
    from scipy.ndimage import distance_transform_edt as edt
    _,(y,x)=edt(Z<0,return_indices=True); return Z[y,x]
def ve(m,t,Z,a,cx,cy,al,S=900,rej=True):
    o=mira(m,a,S,cx=cx,cy=cy,alto=al); b=o<0; i=np.maximum(o,0); tt=np.clip(t.astype(np.float32)*1.7+25,0,255).reshape(-1,3); E=ext(Z).ravel(); I=tt[i];I[b]=40; g=np.clip(tt.mean(1)/140,.4,1.15)[:,None]; J=(ZC[E]*g)[i]; J[b]=40; R=np.hstack([I,J]).clip(0,255).astype(np.uint8)
    if rej:
        for k in range(0,S,100):
            for off in (0,S): cv2.line(R,(off+k,0),(off+k,S),(150,150,150) if k%500 else (0,0,255),1) if 0 else None; cv2.putText(R,str(k),(off+k,10),0,.35,(200,200,200),1); cv2.putText(R,str(k),(off,k+12),0,.35,(200,200,200),1)
            for q in range(0,S,100): R[k:k+1,q:q+6]=220; R[k:k+6,q:q+1]=220; R[k:k+1,S+q:S+q+6]=255;R[k:k+6,S+q:S+q+1]=255
    return R
