import bpy,sys,numpy as np,cv2
R=[]
for X in sys.argv[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'R_{X}_d.glb')
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); me=m.data
    a=[x for x in bpy.data.actions if 'walk' in x.name][0]; 
    im=[n.image for n in me.materials[0].node_tree.nodes if n.type=='TEX_IMAGE'][0]; w,h=im.size; px=(np.array(im.pixels[:]).reshape(h,w,4)[:,:,[2,1,0]]**.8*255)
    uv=np.zeros(len(me.loops)*2); me.uv_layers.active.data.foreach_get('uv',uv); uv=uv.reshape(-1,3,2); F=np.zeros(len(me.loops),int); me.loops.foreach_get('vertex_index',F); F=F.reshape(-1,3)
    c=uv.mean(1); col=px[(c[:,1]%1*(h-1)).astype(int),(c[:,0]%1*(w-1)).astype(int)]; H=[]
    arm.animation_data_create(); arm.animation_data.action=a
    try: arm.animation_data.action_slot=a.slots[0]
    except Exception: pass
    for lado,t in ((0,0),(0,.25),(0,.5),(1,0),(1,.25),(1,.5),(2,.12),(2,.62)):
        bpy.context.scene.frame_set(int(a.frame_range[0]+t*(a.frame_range[1]-a.frame_range[0]))); e=m.evaluated_get(bpy.context.evaluated_depsgraph_get()); q=e.to_mesh(); V=np.zeros(len(q.vertices)*3); q.vertices.foreach_get('co',V); V=V.reshape(-1,3); M=np.array(e.matrix_world); V=V@M[:3,:3].T+M[:3,3]; V[:,2]+=0
        an={0:0.,1:np.pi/2,2:np.pi*.8}[lado]; ca,sa=np.cos(an),np.sin(an); x,y=V[:,0]*ca-V[:,1]*sa,V[:,0]*sa+V[:,1]*ca; z=V[:,2]
        u=np.stack([130+y*330,365-(z+ (0.0))*330],1); T=u[F]; n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; nx=n[:,0]*ca-n[:,1]*sa; I=np.full((390,260,3),225,np.uint8); o=np.argsort(x[F].mean(1)); C=(col*(.55+.6*np.clip(abs(nx)*.6+n[:,2]*.4,0,1))[:,None]).clip(0,255)
        for k in o: 
            if nx[k]>-.2: cv2.fillConvexPoly(I,np.round(T[k]*16).astype(np.int32),C[k].tolist(),8,4)
        H.append(I)
    cv2.putText(H[0],X,(4,16),0,.5,(0,0,0),1); R.append(np.hstack(H))
cv2.imwrite(sys.argv[1],np.vstack(R))
