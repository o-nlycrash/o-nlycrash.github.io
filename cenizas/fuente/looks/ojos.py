# ojos encendidos: python3 ojos.py cabeza [pinta]  (deja /tmp/oj_X.png para mirar)
import bpy,sys,numpy as np,cv2
X=sys.argv[1]; bpy.ops.wm.read_factory_settings(use_empty=True)
with bpy.data.libraries.load(f'/tmp/cz_{X}.blend') as (a,b): b.objects=['p0']
o=b.objects[0]; im=cv2.imread(f'/tmp/cz_{X}.png'); H=im.shape[0]; u=o.data.uv_layers.active.data; V=np.array([v.co for v in o.data.vertices])
def texeles(dentro):
    pos=np.zeros((H,H,3),np.float32); ok=np.zeros((H,H),bool)
    for f in o.data.polygons:
        c=f.center
        if not dentro(c): continue
        L=list(f.loop_indices); 
        for k in range(1,len(L)-1):
            t=np.array([[u[L[i]].uv.x*H,(1-u[L[i]].uv.y)*H] for i in(0,k,k+1)]); P=V[[o.data.loops[L[i]].vertex_index for i in(0,k,k+1)]]
            x0,y0=np.floor(t.min(0)).astype(int)-1; x1,y1=np.ceil(t.max(0)).astype(int)+2; gx,gy=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1)); d=(t[1,1]-t[2,1])*(t[0,0]-t[2,0])+(t[2,0]-t[1,0])*(t[0,1]-t[2,1])
            if abs(d)<1e-9: continue
            px,py=gx+.5,gy+.5; w0=((t[1,1]-t[2,1])*(px-t[2,0])+(t[2,0]-t[1,0])*(py-t[2,1]))/d; w1=((t[2,1]-t[0,1])*(px-t[2,0])+(t[0,0]-t[2,0])*(py-t[2,1]))/d; w2=1-w0-w1; s=(w0>-.05)&(w1>-.05)&(w2>-.05)
            pos[gy[s],gx[s]]=(w0[s][:,None]*P[0]+w1[s][:,None]*P[1]+w2[s][:,None]*P[2]); ok[gy[s],gx[s]]=True
    return pos,ok
pos,ok=texeles(lambda c:c.x>.08 and abs(c.y)<.2 and .36<c.z<.72)
yy,xx=np.where(ok); p=pos[yy,xx]; print('texeles',len(yy))
OJ={'M':[],'F':[]}
import json,os
if len(sys.argv)>2:
    q=json.load(open('ojos.json'))['F' if X[0]=='F' else 'M']; r=np.zeros(len(yy),np.float32)
    for s in(1,-1): r=np.maximum(r,np.clip(1.45-np.sqrt(((p[:,1]-s*q[0])/q[2])**2+((p[:,2]-q[1]-(np.abs(p[:,1])-q[0])*q[4])/q[3])**2)*1.0,0,1))
    c=im[yy,xx].astype(np.float32); al=np.clip(r*1.6,0,1)[:,None]; ce=np.clip((r-.75)/.25,0,1)[:,None]; col=np.array([30,30,235],np.float32)*(1-ce)+np.array([120,150,255],np.float32)*ce; im[yy,xx]=np.clip(c*(1-al)+col*al,0,255); 
    if X[0]!='F':   # la nuca traia una franja oscura
        P2,k2=texeles(lambda c:c.x<.02 and c.z<.34); a=im[k2].astype(np.float32); l=a.mean(1); me=np.median(l[l>np.percentile(l,45)]); print('nuca',int(k2.sum()),l.min(),me); f=np.clip(np.maximum(l,1)/me,.90,1.08)/(np.maximum(l,1)/me); im[k2]=np.clip(a*f[:,None],0,255)
    cv2.imwrite(f'/tmp/cz_{X}.png',im)
A=np.zeros((720,800,3),np.uint8); A[np.clip(((.72-p[:,2])*2000).astype(int),0,719),np.clip((400+p[:,1]*2000).astype(int),0,799)]=np.maximum(im[yy,xx],1)
for it in range(9):
    D=cv2.dilate(A,np.ones((3,3),np.uint8)); A=np.where(A.max(2,keepdims=True)==0,D,A)
for i in range(-3,4): cv2.putText(A,f'{i*.05:.2f}',(400+i*100-15,12),0,.4,(0,255,255),1); cv2.line(A,(400+i*100,0),(400+i*100,720),(0,120,120),1)
for i in range(0,8): cv2.putText(A,f'{.72-i*.05:.2f}',(0,i*100+12),0,.4,(0,255,255),1); cv2.line(A,(0,i*100),(800,i*100),(0,120,120),1)
cv2.imwrite(f'/tmp/oj_{X}.png',A)
