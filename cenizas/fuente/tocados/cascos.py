# cabeza con tocado (casco, capucha, sombrero, corona) hecho en Tripo: cascos.py CUAL -> /tmp/cz_K<largo?>CUAL.blend/.png
# cuadros del dibujo: 1 piel, 2 pelo o tocado, 3 lo que va aparte (pluma, astas, craneo, pelo corto), 4 barba
import bpy,bmesh,sys,math,json,cv2,numpy as np
from mathutils import Matrix,Vector
K=sys.argv[1]; Q=json.load(open('cascos.json'))[K]; NOM=Q['sale']
J=open('junta.py').read(); exec(J[J.index("def dib(o"):J.index("def media(o")])
bpy.ops.wm.read_factory_settings(use_empty=True); AT=cv2.imread(f"/tmp/cz_{Q['base']}.png"); CA=[(0,0,.72),(.72,0,.28),(.72,.28,.28),(.72,.56,.28),(0,.72,.28)]
with bpy.data.libraries.load(f"/tmp/cz_{Q['base']}.blend") as (a,b): b.objects=list(a.objects)
OB={o.name[:2]:o for o in b.objects}; [bpy.context.scene.collection.objects.link(o) for o in OB.values()]
for k in Q.get('fuera',[]): bpy.data.objects.remove(OB.pop(k))
def corta(o,z,sobre=True,cond=None):
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[f for f in bm.faces if (cond(f.calc_center_median()) if cond else (f.calc_center_median().z>z)==sobre)],context='FACES');bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(o.data);bm.free()
for k,z in Q.get('corta',{}).items(): corta(OB[k],z)
s,tx,tz,rot=Q['s'],Q['x'],Q['z'],math.radians(Q.get('rot',0))
bpy.ops.import_scene.gltf(filepath=f"cas_{Q.get('archivo',K)}_d.glb"); o=[o for o in bpy.context.selected_objects if o.type=='MESH'][0]; im=dib(o); o.data.transform(o.matrix_world); o.parent=None; o.matrix_world=Matrix()
bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
vis=set();I=[]
for v in bm.verts:
    if v in vis: continue
    p=[v];vis.add(v);L=[]
    while p:
        a=p.pop();L.append(a)
        for e in a.link_edges:
            w=e.other_vert(a)
            if w not in vis:vis.add(w);p.append(w)
    I.append(L)
big=max(map(len,I)); bmesh.ops.delete(bm,geom=[v for L in I if len(L)<(big if Q.get('uno') else big*.02) for v in L],context='VERTS')
cy=(min(v.co.y for v in bm.verts)+max(v.co.y for v in bm.verts))/2 if Q.get('uno') else 0
M=Matrix.Translation((tx,0,tz))@Matrix.Rotation(rot,4,'Y')@Matrix.Diagonal((s*Q.get('sx',1),s*Q.get('sy',1),s,1))@Matrix.Translation((-Q.get('cx',0),-cy,-Q.get('cz',0))); bm.transform(M)
if 'bajo' in Q: bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,Q['bajo']),plane_no=(0,0,-1),clear_outer=True)
bm.to_mesh(o.data);bm.free()
# lo que va aparte (se elige por lugar y material, y se limpia en bloque)
ap=None
if Q.get('aparte'):
    me=o.data; uv=me.uv_layers.active.data; h,w=im.shape[:2]; bl=cv2.GaussianBlur(im,(0,0),2).astype(float); C=np.array([bl[int((1-np.mean([uv[l].uv.y for l in p.loop_indices])%1)*(h-1)),int(np.mean([uv[l].uv.x for l in p.loop_indices])%1*(w-1))] for p in me.polygons]); P=np.array([p.center for p in me.polygons]); b_,g_,r_=C.T; x,y,z=P.T; x_=eval(Q['aparte']).astype(float)
    from scipy.sparse import coo_matrix; E={}
    for i,p in enumerate(me.polygons):
        for e in p.edge_keys: E.setdefault(e,[]).append(i)
    A=np.array([e for e in E.values() if len(e)==2]); n=len(P); N=coo_matrix((np.ones(len(A)*2),(np.r_[A[:,0],A[:,1]],np.r_[A[:,1],A[:,0]])),shape=(n,n)).tocsr()
    for _ in range(12): x_=((N@x_+x_*1.01)/(np.asarray(N.sum(1)).ravel()+1.01)>.5).astype(float)
    from scipy.sparse.csgraph import connected_components
    for val in(1,0):   # islas chicas pasan al otro lado
        q=x_[A[:,0]]==x_[A[:,1]]; c_,lab=connected_components(coo_matrix((np.ones(q.sum()),(A[q,0],A[q,1])),shape=(n,n)),directed=False); T=np.bincount(lab); x_[(T[lab]<n*.02)&(x_==val)]=1-val
    print('aparte',int(x_.sum()),'de',n); ap=o.copy(); ap.data=o.data.copy(); bpy.context.scene.collection.objects.link(ap)
    for ob,val in((o,1),(ap,0)):
        bm=bmesh.new();bm.from_mesh(ob.data);bm.faces.ensure_lookup_table();bmesh.ops.delete(bm,geom=[bm.faces[i] for i in np.nonzero(x_==val)[0]],context='FACES');bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(ob.data);bm.free()
def pone(o,im,k):
    x,y,t=CA[k]; g=2.5/2048; n=int(t*2048); AT[int(y*2048):int(y*2048)+n,int(x*2048):int(x*2048)+n]=cv2.resize(im,(n,n),interpolation=cv2.INTER_AREA)
    for l in o.data.uv_layers.active.data: u,v=l.uv.x%1.00001,1-l.uv.y%1.00001; l.uv=(x+g+u*(t-2*g),1-(y+g+v*(t-2*g)))
im=np.clip(im.astype(float)*Q.get('luz',1),0,255).astype(np.uint8)
if Q.get('mueve'):   # el pelo corto pasa al cuadro 3 para dejar el 2 al tocado
    for k in Q['mueve']:
        if k in OB:
            x0,y0,t=CA[2];x1,y1,_=CA[3]
            for l in OB[k].data.uv_layers.active.data:
                u,v=l.uv.x,1-l.uv.y
                if v<.56 and v>=.28: l.uv=(u,1-(v+.28))
    n=int(.28*2048); AT[int(.56*2048):int(.56*2048)+n,int(.72*2048):int(.72*2048)+n]=AT[int(.28*2048):int(.28*2048)+n,int(.72*2048):int(.72*2048)+n]
pone(o,im,Q.get('cuadro',2)); OB['p5' if 'p1' in OB or 'largo' not in NOM else 'p1']=o; o['n']=Q.get('n',4600)
if ap: pone(ap,im,Q.get('cuadro2',3)); OB['p6']=ap; ap['n']=Q.get('n2',1500)
if 'calva' in Q:   # lo que queda debajo del tocado se mete para que nunca asome
    for v in OB['p0'].data.vertices:
        c=v.co; a=max(0,min(1,(c.z-Q['calva']-.10*(c.x>.12))/.08)) if c.x>.02 else max(0,min(1,(c.z-.30)/.12)); d=c-Vector((-.05,0,.60))
        if a>0: v.co=c-d*(.16*a)
if Q.get('nuca'): corta(OB['p0'],0,cond=lambda c:c.z>.30 and c.x<-.03+.10*(c.z>.78))
if Q.get('sincara'): corta(OB['p0'],0,cond=lambda c:c.z>.40 and c.x>.0)
if Q.get('sinfrente'): corta(OB['p2'],0,cond=lambda c:c.x>.08)
if Q.get('cerrado'):   # la cara no se ve: se encoge para que nunca asome
    for v in OB['p0'].data.vertices:
        if v.co.z>.25: k=min(1,(v.co.z-.25)/.15); c=Vector((-.05,0,.62)); v.co=c+(v.co-c)*(1-.22*k)
if Q.get('oscuro'): n=int(.28*2048); AT[:n,int(.72*2048):]=(26,22,22)   # dentro del casco cerrado no se ve piel: tela oscura
cv2.imwrite(f'/tmp/cz_{NOM}.png',AT); i=bpy.data.images.load(f'/tmp/cz_{NOM}.png'); mt=bpy.data.materials.new('hd');mt.use_nodes=True;t=mt.node_tree;ti=t.nodes.new('ShaderNodeTexImage');ti.image=i;b=t.nodes['Principled BSDF'];t.links.new(ti.outputs[0],b.inputs['Base Color']);b.inputs['Metallic'].default_value=0;b.inputs['Roughness'].default_value=.8
for k,o in OB.items():
    o.name=k;o.data.name=k;o.data.uv_layers.active.name='UV';o.data.materials.clear();o.data.materials.append(mt)
    for p in o.data.polygons:p.use_smooth=True;p.material_index=0
for o in list(bpy.data.objects):
    if o not in OB.values():bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=f'/tmp/cz_{NOM}.blend'); bpy.ops.export_scene.gltf(filepath=f'/tmp/k_{K}.glb',export_image_format='JPEG'); print('TOCADO',K,[(k,len(o.data.polygons)) for k,o in OB.items()])
