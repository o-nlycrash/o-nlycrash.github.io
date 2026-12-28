import trimesh,numpy as np,cv2,sys
def malla(f):
    s=trimesh.load(f); best=max(s.graph.nodes_geometry,key=lambda n:len(s.geometry[s.graph[n][1]].faces)); T,g=s.graph[best]; m=s.geometry[g].copy(); m.apply_transform(T); return m,s
H=[]
for X in sys.argv[2:]:
    m,s=malla(X+'_d.glb'); p,f=trimesh.sample.sample_surface(m,400000,seed=1); im=np.array(m.visual.material.baseColorTexture.convert('RGB')); uv=np.array(m.visual.uv)[m.faces].mean(1)[f]; h,w=im.shape[:2]; c=im[((1-uv[:,1]%1)*(h-1)).astype(int),(uv[:,0]%1*(w-1)).astype(int)][:,::-1]*1.6+30
    y0=m.bounds[0][1]; x0=np.mean(m.bounds[:,2]); A=np.full((720,700,3),235,np.uint8); B=np.full((720,300,3),235,np.uint8)
    for I,h_,d,cx in((A,p[:,2]*-1,p[:,0],350),(B,p[:,0],p[:,2],150)):
        o=np.argsort(d); u=(cx+h_[o]*650).astype(int).clip(0,I.shape[1]-1); v=(700-(p[o,1]-y0)*650).astype(int).clip(0,719); I[v,u]=c[o].clip(0,255)
        for k in range(0,11): cv2.line(I,(0,700-65*k),(I.shape[1],700-65*k),(0,0,200) if k%5==0 else (170,170,170),1)
        for k in range(-5,6): cv2.line(I,(cx+65*k,0),(cx+65*k,720),(0,0,200) if k%5==0 else (170,170,170),1)
    if 'R_' in X:
        for n in s.graph.nodes:
            if n.startswith('mixamorig') and not any(q in n for q in('Index','Thumb','Middle','Ring','Pinky')):
                q=s.graph[n][0][:3,3]; cv2.circle(A,(int(350-q[2]*650),int(700-(q[1]-y0)*650)),4,(0,0,255),-1); cv2.circle(B,(int(150+q[0]*650),int(700-(q[1]-y0)*650)),4,(0,0,255),-1)
    cv2.putText(A,X,(5,20),0,.6,(0,0,0),2); H.append(np.hstack([A,B]))
if len(H)%2: H.append(H[0]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(H[i:i+2]) for i in range(0,len(H),2)]))
