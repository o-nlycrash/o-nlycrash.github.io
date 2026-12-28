# a que pieza cortada por Tripo pertenece cada cara del cuerpo, y el color medio de cada pieza
import trimesh,numpy as np,sys,cv2,json,os
from scipy.spatial import cKDTree
def carga(f):
    s=trimesh.load(f); G=[]
    for n in sorted(s.graph.nodes_geometry,key=lambda n:int(''.join(c for c in n.split('part_')[-1] if c.isdigit()) or 0)):
        T,g=s.graph[n]; m=s.geometry[g].copy(); m.apply_transform(T); G.append(m)
    return G
def cuerpo(c):
    s=trimesh.load(f'{"" if os.path.exists(f"/tmp/warp_{c}.npz") else "R_"}{c}_d.glb'); best=max(s.graph.nodes_geometry,key=lambda n:len(s.geometry[s.graph[n][1]].faces)); T,g=s.graph[best]; m=s.geometry[g].copy(); m.apply_transform(T); return m
def une(c):
    m=cuerpo(c); G=carga(f'S_{c}_d.glb'); a=np.min([g.bounds[0] for g in G],0);b=np.max([g.bounds[1] for g in G],0); k=np.ptp(m.bounds,0)[1]/(b-a)[1]; t=m.bounds[0]-a*k
    P=[];N=[];I=[]
    for i,g in enumerate(G):
        p,f=trimesh.sample.sample_surface(g,int(1500+g.area*160000),seed=1); P.append(p*k+t);N.append(g.face_normals[f]);I.append(np.full(len(p),i))
    P=np.concatenate(P);N=np.concatenate(N);I=np.concatenate(I); d,i=cKDTree(P).query(m.triangles_center,k=8); co=d+.01*(1-(N[i]*m.face_normals[:,None]).sum(2)); L=I[i[np.arange(len(i)),co.argmin(1)]]
    print(c,'escala %.3f'%k,'error medio %.4f max %.3f'%(d[:,0].mean(),d[:,0].max()),(np.ptp(m.bounds,0)/((b-a)*k)).round(3)); return m,L,len(G)
if __name__=='__main__':
    for c in sys.argv[1:]:
        m,L,n=une(c); uv=np.array(m.visual.uv)[m.faces].mean(1); im=np.array(m.visual.material.baseColorTexture.convert('RGB')); h,w=im.shape[:2]; col=im[np.clip(((1-uv[:,1]%1)*(h-1)).astype(int),0,h-1),(uv[:,0]%1*(w-1)).astype(int)]
        cc_=m.triangles_center
        if os.path.exists(f'/tmp/warp_{c}.npz'): wp=np.load(f'/tmp/warp_{c}.npz'); cc_=cc_+(wp['o'].min(0)-cc_.min(0)); dd,ii=cKDTree(wp['o']).query(cc_); print('casa',dd.max().round(5)); cc_=wp['n'][ii]
        np.savez(f'/tmp/pz_{c}.npz',L=L,col=col,c=cc_); A=m.area_faces; C=m.triangles_center; T={}
        for i in range(n):
            q=L==i
            if q.any(): T[i]=(np.median(col[q],0).astype(int).tolist(),np.average(C[q],axis=0,weights=A[q]).round(2).tolist(),round(A[q].sum()*1000))
        json.dump(T,open(f'/tmp/pz_{c}.json','w'))
        # foto: textura a la izquierda, piezas numeradas a la derecha
        H=[]
        for modo in(0,1):
            for lado in(1,-1):
                X=np.full((1000,900,3),235,np.uint8);Z=np.full((1000,900),-9.);p,fi=trimesh.sample.sample_surface(m,900000,seed=2);u=(450-lado*p[:,2]*850).astype(int).clip(0,899);v=(985-(p[:,1]-m.bounds[0][1])*960).astype(int).clip(0,999);d=p[:,0]*lado;nn=m.face_normals[fi][:,0]*lado
                o=np.lexsort((d,));u,v,d,fi,nn=u[o],v[o],d[o],fi[o],nn[o]
                K=np.array([cv2.cvtColor(np.uint8([[[(i*67)%180,150+(i%3)*35,140+(i*53)%110]]]),cv2.COLOR_HSV2BGR)[0,0] for i in range(n)],float); cc=(col[fi][:,::-1] if not modo else K[L[fi]])*(.55+.45*np.clip(nn,0,1))[:,None]; X[v,u]=cc.clip(0,255); vis=np.zeros((1000,900),int)-1; vis[v,u]=L[fi]
                if modo:
                    for i in range(n):
                        yy,xx=np.where(vis==i)
                        if len(yy)>90:
                            j=np.argmin((yy-np.median(yy))**2+(xx-np.median(xx))**2); cv2.putText(X,str(i),(xx[j]-9,yy[j]+5),0,.5,(255,255,255),4,16);cv2.putText(X,str(i),(xx[j]-9,yy[j]+5),0,.5,(0,0,0),1,16)
                H.append(X)
        cv2.imwrite(f'/tmp/pz_{c}.jpg',np.hstack([H[0],H[1],H[2],H[3]]))
