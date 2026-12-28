# ubica los ojos de cada cuerpo por parecido con las dos caras base -> /tmp/ojq.json
import cv2,numpy as np,json,glob,os
R={'M':('CabP1',[(121,161.5,8.6,6.6),(224.5,160.5,9.2,7.4)]),'F':('CabF2',[(116,167.5,9.6,6.2),(223,168,11,6.6)])}
O={}
for f in sorted(glob.glob('/tmp/oj/*.jpg')):
    n=os.path.basename(f)[:-4]; s='F' if n[-2] in 'MF' else 'M'; ref,E=R[s]; A=cv2.imread(f'/tmp/oj/{ref}.jpg',0); B=cv2.imread(f,0); be=None
    for(x0,x1,y0,y1)in((100,250,135,215),(125,215,165,245),(130,205,165,215)):
        T=A[y0:y1,x0:x1]
        for k in np.arange(.86,1.15,.02):
            t=cv2.resize(T,None,fx=k,fy=k); r=cv2.matchTemplate(B,t,cv2.TM_CCOEFF_NORMED); _,v,_,p=cv2.minMaxLoc(r); v-=.05*(x1-x0<100)
            if be is None or v>be[0]: be=(v,k,p[0]-x0*k,p[1]-y0*k)
    v,k,dx,dy=be; O[n]={'e':[[(x*k+dx)/360,(y*k+dy)/360,rx*k,ry*k] for x,y,rx,ry in E]}; print(n,round(v,2),round(k,2),round(dx),round(dy),end=' | ')
json.dump(O,open('/tmp/ojq.json','w'))
