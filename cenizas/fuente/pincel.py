# deja la textura como pintada, isla por isla para que no se vean las costuras
import cv2,numpy as np,sys,os
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.ndimage import distance_transform_edt
OUT=os.environ.get('OUT','/home/claude/demo/g16/out/'); N=1024
def isla(a,sr):
    a=cv2.pyrMeanShiftFiltering(a,16,sr,maxLevel=2)
    a=cv2.edgePreservingFilter(a,flags=1,sigma_s=16,sigma_r=.30)
    lab=cv2.cvtColor(a,cv2.COLOR_BGR2LAB).astype(np.float32); q=lab[...,0]/255*8; f=np.floor(q); r=np.clip((q-f-.5)*2.6+.5,0,1)
    lab[...,0]=np.clip((.30*q+.70*(f+r))/8*255,0,255); return cv2.cvtColor(lab.astype(np.uint8),cv2.COLOR_LAB2BGR)
def surcos(a):
    g=cv2.cvtColor(cv2.bilateralFilter(a,11,40,5),cv2.COLOR_BGR2GRAY).astype(np.float32); d=cv2.GaussianBlur(g,(0,0),8)-cv2.GaussianBlur(g,(0,0),2.4)
    k=np.clip((d-7)/12,0,1); n,l,st,_=cv2.connectedComponentsWithStats((k>.25).astype(np.uint8)); chicos=(np.maximum(st[:,2],st[:,3])<30)|(st[:,4]<120); chicos[0]=False; k[chicos[l]]=0; return k   # fuera los puntitos sueltos
def pinta(n,sr=32,linea=.70):
    im=cv2.imread(f'/tmp/tx/{n}.img')
    if im.shape[0]!=N: im=cv2.resize(im,(N,N),interpolation=cv2.INTER_CUBIC)
    uv=np.fromfile(f'/tmp/tx/{n}.uv',np.float32).reshape(-1,2); ix=np.fromfile(f'/tmp/tx/{n}.ix',np.uint32).reshape(-1,3).astype(int)
    _,q=np.unique(np.round(uv*8192).astype(int),axis=0,return_inverse=True); q=q.ravel()[ix]; m=q.max()+1
    k,lab=connected_components(coo_matrix((np.ones(len(q)*2),(np.r_[q[:,0],q[:,1]],np.r_[q[:,1],q[:,2]])),(m,m)),directed=False); fl=lab[q[:,0]]
    idm=np.zeros((N,N),np.int32); P=np.round(uv*N*16-8).astype(np.int32)
    for t,i in zip(ix,fl): cv2.fillConvexPoly(idm,P[t],int(i)+1,shift=4)
    # cada pixel libre pertenece a la isla mas cercana (margen)
    dist,(yy,xx)=distance_transform_edt(idm==0,return_indices=True); due=idm[yy,xx]
    out=im.copy(); 
    for i in np.unique(due):
        M=due==i; ys,xs=np.where(M&(idm==i)); 
        if len(ys)==0: continue
        ya,yb=np.where(M.any(1))[0][[0,-1]]; xa,xb=np.where(M.any(0))[0][[0,-1]]; a0,a1,b0,b1=max(0,ya-12),min(N,yb+13),max(0,xa-12),min(N,xb+13)
        c=im[a0:a1,b0:b1]; mm=idm[a0:a1,b0:b1]==i; _,(cy,cx)=distance_transform_edt(~mm,return_indices=True); c=cv2.medianBlur(c[cy,cx].copy(),9)
        if min(c.shape[:2])<8: continue
        s=surcos(c); o=isla(c,sr).astype(np.float32)*(1-linea*cv2.GaussianBlur(s,(0,0),.7))[...,None]
        w=M[a0:a1,b0:b1]; out[a0:a1,b0:b1][w]=np.clip(o,0,255).astype(np.uint8)[w]
    if n=='Druida':   # hojas y barba menos vivas
        h=cv2.cvtColor(out,cv2.COLOR_BGR2HSV).astype(np.float32); m=np.clip(1-np.abs(h[...,0]-44)/20,0,1); h[...,1]*=1-.28*m; h[...,2]*=1-.30*m; b=np.clip(1-np.abs(h[...,0]-9)/7,0,1)*(h[...,1]>150); h[...,1]*=1-.22*b; h[...,2]*=1-.18*b; out=cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
    if n=='Paladin': out=(out*np.array([.84,.87,.90])).clip(0,255).astype(np.uint8)
    if n=='maldito':
        h=cv2.cvtColor(out,cv2.COLOR_BGR2HSV).astype(np.float32); m=np.clip(1-np.abs(h[...,0]-48)/26,0,1); h[...,1]*=1-.42*m; h[...,2]*=1-.38*m; h[...,0]-=5*m; out=cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR)
    cv2.imwrite(f'{OUT}pin_{n}.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,90,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,0x111111]); print(n,k)
if __name__=='__main__':
    for n in sys.argv[1:]: pinta(n)
