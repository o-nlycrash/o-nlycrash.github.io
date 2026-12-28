# hoja del pueblo (8 px por metro) con el Salon nuevo: mapa0b.webp. Las luces se mezclan como en la hoja que ya habia (minimos cuadrados sobre lo viejo)
import cv2,numpy as np
O='/home/claude/demo/g16/out/'; M=cv2.imread(O+'mapa0.webp'); x,y=0,224
def e(f):
    L=np.load(f); t=1-L['k'][:,:,2:].astype(np.float32)/255*.9; return [cv2.resize(L[k].astype(np.float32)*t,(216,112),interpolation=cv2.INTER_AREA) for k in 'mab']
A,B=e('/tmp/viejo9.npz'),e('/tmp/sal9.npz'); p=M[y:y+112,x:x+216].astype(np.float32); n=np.zeros_like(p); su=[cv2.GaussianBlur(q,(0,0),1.2) for q in A]; ps=cv2.GaussianBlur(p,(0,0),1.2); ok=(ps.max(2)<190)
for c in range(3):
    X=lambda L:np.dstack([np.ones((112,216),np.float32)]+[q[:,:,c] for q in L]); w,*_=np.linalg.lstsq(X(su)[ok],ps[:,:,c][ok],rcond=None); n[:,:,c]=X(B)@w; print(c,w.round(2))
d=np.maximum.reduce([np.abs(i-j).max(2) for i,j in zip(A,B)]); q=cv2.GaussianBlur(cv2.dilate((d>6).astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32),(0,0),.8)[:,:,None]
M[y:y+112,x:x+216]=np.clip(p*(1-q)+n*q,0,255); cv2.imwrite(O+'mapa0b.webp',M,[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite('/tmp/mb.png',cv2.resize(M[y-60:y+130,x:x+300],None,fx=4,fy=4,interpolation=cv2.INTER_CUBIC))
