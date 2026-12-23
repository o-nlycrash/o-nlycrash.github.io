# parte cada traje en piezas por sus bordes (color + pliegues), parte de la zona que ya tenia y deja corregir pieza por pieza
from base import *
import sys,ctypes,pickle,os
from scipy.spatial import cKDTree
C=ctypes.CDLL('./parte.so'); ZC=np.array([[95,95,95],[60,60,235],[235,140,40],[70,210,70],[40,210,240]],np.float32)
def arma(f,K=26.,mi=90,R=2):
    m,P,Q,T,H=mapa(f); src=f'/tmp/bak33/pin_{f}.jpg' if f[:6]=='Dragon' else D+f'pin_{f}.jpg'; t=cv2.imread(src); s0=slice(R//2,None,R); P2,Q2,T2,t2=[a[s0,s0] for a in (P,Q,T,cv2.GaussianBlur(t,(0,0),.7))]; k=T2>=0; p=P2[k]; q=Q2[k]; q/=np.linalg.norm(q,axis=1)[:,None]+1e-9
    lab=cv2.cvtColor(np.clip(t2[k].astype(np.float32)*1.35+4,0,255).astype(np.uint8)[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32); n=len(p); d,j=cKDTree(np.hstack([p,q*.012])).query(np.hstack([p,q*.012]),9); i=np.repeat(np.arange(n),8); j=j[:,1:].ravel()
    w=np.linalg.norm((lab[i]-lab[j])*[.55,1.5,1.5],axis=1)+22*np.clip(1-(q[i]*q[j]).sum(1)-.05,0,1)+1200*np.clip(d[:,1:].ravel()-.008,0,1); w=w.astype(np.float32); i=i.astype(np.int32); j=j.astype(np.int32); o=np.zeros(n,np.int32); g=lambda a:a.ctypes.data_as(ctypes.c_void_p)
    C.parte(n,len(w),g(i),g(j),g(w),ctypes.c_float(K*40),mi,g(o)); u,s=np.unique(o,return_inverse=True); c=np.bincount(s); orden=np.argsort(-c); r=np.empty(len(u),int); r[orden]=np.arange(len(u)); s=r[s]
    z=cv2.imread((f'/tmp/bak33/' if f[:6]=='Dragon' else D)+f'zon_{f}.webp').astype(int); W=np.dstack([z[:,:512,2],z[:,:512,1],z[:,:512,0],z[:,512:,2]]); h=np.where(W.sum(2)<128,0,W.argmax(2)+1)[k] ; v=np.zeros((len(u),5)); np.add.at(v,(s,h),1)
    pickle.dump(dict(k=k,s=s,v=v,h=h,p=p,q=q,i=i,j=j),open(f'/tmp/pz_{f}.pk','wb')); print(f,len(u),'piezas; pureza',round(v.max(1).sum()/v.sum(),3)); return m,P,Q,T,t
RA=ctypes.CDLL('./ras.so'); g_=lambda a:a.ctypes.data_as(ctypes.c_void_p)
def mira(m,ang,S,cx=0,cy=None,alto=None,el=0):   # texel visible en cada pixel
    P=m['pos']; h=P[:,1].max(); alto=alto or h*1.06; cy=h*.5 if cy is None else cy*h; ca,sa=np.cos(ang),np.sin(ang); x=P[:,0]*ca+P[:,2]*sa; z=-P[:,0]*sa+P[:,2]*ca; y=P[:,1]; y,z=y*np.cos(el)-z*np.sin(el)+0,y*np.sin(el)+z*np.cos(el); q=np.ascontiguousarray(np.stack([x,y,z],1)); o=np.zeros((S,S),np.int32); Z=np.zeros((S,S),np.float32); e=S/alto; RA.ras(len(m['ix']),g_(q),g_(np.ascontiguousarray(m['uv'])),g_(np.ascontiguousarray(m['ix'].astype(np.int32))),S,ctypes.c_double(cx-S/2/e),ctypes.c_double(cy+S/2/e),ctypes.c_double(e),g_(o),g_(Z)); return o
def llena(o):   # datos cada 2 texeles -> 1024, extendido fuera de cada isla
    from scipy.ndimage import distance_transform_edt as edt
    b=np.repeat(np.repeat(o,2,0),2,1); _,(y,x)=edt(b<0,return_indices=True); return b[y,x]
FR=np.pi/2   # el frente mira a +x
def hoja(m,t,z,s,k,S=900,vs=(FR,),num=True,mn=70,**kw):
    A=[];Z=np.full(k.shape,-1);Z[k]=z;G=np.full(k.shape,-1);G[k]=s;Z=llena(Z).ravel();G=llena(G).ravel(); tt=np.clip(t.astype(np.float32)*1.7+25,0,255).reshape(-1,3); gr=np.clip(tt.mean(1)/150,.5,1.15)[:,None]; co=ZC[Z]*gr
    for a in vs:
        o=mira(m,a,S,**kw); b=o<0; I=tt[np.maximum(o,0)]; I[b]=40; J=co[np.maximum(o,0)]; J[b]=40; gi=np.where(b,-1,G[np.maximum(o,0)]); e=(gi!=np.roll(gi,1,0))|(gi!=np.roll(gi,1,1)); J[e&~b]*=.35; I=I.clip(0,255).astype(np.uint8);J=J.clip(0,255).astype(np.uint8)
        if num:
            for l in np.unique(gi[gi>=0]):
                M=(gi==l).astype(np.uint8)
                if M.sum()<mn: continue
                D_=cv2.distanceTransform(M,cv2.DIST_L2,3); y,x=np.unravel_index(D_.argmax(),D_.shape); s_=str(l); pt=(x-4*len(s_),y+5); cv2.putText(J,s_,pt,0,.42,(255,255,255),3,cv2.LINE_AA); cv2.putText(J,s_,pt,0,.42,(0,0,0),1,cv2.LINE_AA)
        A+=[I,J]
    return A
def par(f,z=None,vs=(FR-.35,FR+np.pi+.35),out=None,**kw):
    o=pickle.load(open(f'/tmp/pz_{f}.pk','rb')); m=glb(D+f'{f}.glb'); src=f'/tmp/bak33/pin_{f}.jpg' if f[:6]=='Dragon' else D+f'pin_{f}.jpg'; t=cv2.imread(src); z=o['v'].argmax(1) if z is None else z; A=hoja(m,t,z[o['s']],o['s'],o['k'],vs=vs,**kw)
    w=[x.shape[1] for x in A]; c=[slice(None)]*len(A); im=np.vstack([np.hstack(A[i:i+2]) for i in range(0,len(A),2)]); return im
def final(f):   # zona de cada punto: la pieza manda si era casi toda de una zona; si no, se conserva el detalle; encima, lo corregido a mano
    import importlib,arregla; o=pickle.load(open(f'/tmp/pz_{f}.pk','rb')); v,s=o['v'],o['s']; pur=v.max(1)/v.sum(1); z=np.where(pur[s]>.8,v.argmax(1)[s],o['h'])
    for l,L in arregla.FIX.get(f,{}).items(): z[np.isin(s,L)]=l
    m=glb(D+f'{f}.glb'); luz=np.clip(cv2.imread(f'/tmp/bak33/pin_{f}.jpg' if f[:6]=='Dragon' else D+f'pin_{f}.jpg').mean(2)*1.7+25,0,255)
    for a,pts,l,de,lm in getattr(arregla,'POL',{}).get(f,[]):   # poligono sobre la hoja de 900 px: angulo, puntos, zona nueva, zonas que cambia
        t=mira(m,a,900); M=np.zeros((900,900),np.uint8); cv2.fillPoly(M,[np.array(pts,np.int32)],1); q=t[(M>0)&(t>=0)]; B=np.zeros((1024,1024),bool); B[q//1024,q%1024]=True; B=cv2.dilate(B.astype(np.uint8),np.ones((3,3),np.uint8)); b=(B[1::2,1::2][o['k']]>0)&(luz[1::2,1::2][o['k']]>=lm); z[b&(np.isin(z,de) if de else True)]=l
    for _ in range(3): V=np.zeros((len(z),5)); np.add.at(V,(o['i'],z[o['j']]),1); V[np.arange(len(z)),z]+=1.5; z=V.argmax(1)
    return o,m,z
AT,FT=FR-.35+np.pi+.35-FR,0
def hojaf(f,vs=(FR-.35,FR+np.pi+.35),**kw):
    o,m,z=final(f); t=cv2.imread(f'/tmp/bak33/pin_{f}.jpg' if f[:6]=='Dragon' else D+f'pin_{f}.jpg'); A=hoja(m,t,z,o['s'],o['k'],vs=vs,**kw); return np.vstack([np.hstack(A[i:i+2]) for i in range(0,len(A),2)])
from arregla import F as F_,B as B_
if __name__=='__main__':
    for f in sys.argv[1:]:
        if not os.path.exists(f'/tmp/pz_{f}.pk') or 'h' not in pickle.load(open(f'/tmp/pz_{f}.pk','rb')): arma(f,K=6.,mi=45)
        A=hojaf(f,vs=(F_,B_,F_+1.4,F_-1.4),S=640,num=False); h=A.shape[0]//4; q=[A[i*h:(i+1)*h] for i in range(4)]; c=lambda x:np.hstack([x[:,70:570],x[:,710:1210]]); cv2.imwrite(f'/tmp/P_{f}.jpg',np.hstack([c(x) for x in q]),[1,90])
