import cv2,numpy as np,shutil,os
os.chdir('/home/claude/demo/p3')
for k,e in(('Lm',1),('La',1),('Lb',1),('id',2),('nor',2),('dep',2)):
    f=f'r/{k}5.png'; o=f'r/orig_{k}5.png'
    if not os.path.exists(o): shutil.copy(f,o)
    a=cv2.imread(o,-1); p=cv2.imread(f'a/p/{k}5.png',-1); h,w=p.shape[:2]; best=None
    for dx in range(900*e-2,900*e+3):
        for dy in range(-2,3):
            y=a.shape[0]-h+dy
            if y+h-10>a.shape[0]: pass
            q=a[y:y+h,dx:dx+w][:h-4]; d=np.median(np.abs(q[:40*e].astype(int)-p[:q.shape[0]][:40*e].astype(int))); d=np.abs(q.astype(float)-p[:q.shape[0]]).mean()
            if best is None or d<best[0]: best=(d,dx,y)
    d,x,y=best; print(k,best); hh=min(h,a.shape[0]-y)
    m=np.ones((hh,w),np.float32)
    if e==1:
        for i in range(12): m[i]=np.minimum(m[i],i/12); m[:,i]=np.minimum(m[:,i],i/12); m[:,-1-i]=np.minimum(m[:,-1-i],i/12)
    m=m[...,None]; a[y:y+hh,x:x+w]=(a[y:y+hh,x:x+w]*(1-m)+p[:hh]*m+.5*(e==1)).astype(a.dtype)
    cv2.imwrite(f,a)
