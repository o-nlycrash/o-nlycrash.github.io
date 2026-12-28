# la cara se queda con el dibujo original (apenas suavizado): el pincel borraba ojos y bocas
import trimesh,numpy as np,cv2,sys
SUF='_b' if '-b' in sys.argv else ''
for n in [x for x in sys.argv[1:] if x!='-b']:
    s=trimesh.load(f'd_{n}.glb'); g=max(s.graph.nodes_geometry,key=lambda k:len(s.geometry[s.graph[k][1]].faces)); T,k=s.graph[g]; m=s.geometry[k].copy(); m.apply_transform(T); H=[s.graph[q][0][:3,3] for q in s.graph.nodes if str(q).endswith('Head')][0]; N=[s.graph[q][0][:3,3] for q in s.graph.nodes if str(q).endswith('Neck')][0]
    C=m.triangles_center; H=np.array(H);
    sel=(C[:,1]>H[1]-(.06 if len(sys.argv)<99 else .012))&(abs(C[:,2]-H[2])<np.where(C[:,1]>H[1]-.012,.11,.055))
    f=f'../g16/out/pin_{n}.jpg'; p=cv2.imread(f); a=np.array(m.visual.material.baseColorTexture.convert('RGB'))[:,:,::-1]; a=cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA); b=cv2.bilateralFilter(a,5,16,3); b=np.clip(b*1.0+(b-cv2.GaussianBlur(b,(0,0),2.2).astype(np.float32))*.55,0,255)
    uv=np.array(m.visual.uv)[m.faces[sel]]; M=np.zeros((1024,1024),np.uint8)
    for t in uv: cv2.fillConvexPoly(M,np.round(np.c_[t[:,0]%1.00001,1-t[:,1]%1.00001]*1024*16).astype(np.int32),255,shift=4)
    M=cv2.dilate(M,np.ones((5,5),np.uint8)); w=(M/255.)[...,None]; lum=lambda x:np.median(x[M>0].mean(1)); 
    b=b*np.clip(lum(p.astype(np.float32))/max(1,lum(b)),.8,1.25); cv2.imwrite(f.replace('.jpg',SUF+'.jpg'),np.clip(p*(1-w)+b*w,0,255).astype(np.uint8),[1,92]); print(n,int(sel.sum()),end=' ')
