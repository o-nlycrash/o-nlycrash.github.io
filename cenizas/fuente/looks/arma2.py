# cuerpo con cuello abierto + cabeza completa (cabezas.py): python3 arma2.py NOM cuerpo cabeza piel [mira]
import bpy,bmesh,sys,math,json,cv2,numpy as np
from mathutils import Matrix,Vector
NOM,CU,CZ,PIEL=sys.argv[1:5]; Q=json.load(open('cuerpos.json'))[CU]
J=open('junta.py').read(); cor=lambda a,b:J[J.index(a):J.index(b)]
hx=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],float)/255
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'R_{CU}_d.glb')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); arm.data.pose_position='REST'; bpy.context.view_layer.update()
for o in list(bpy.data.objects):
    if o.type=='MESH' and o is not m:bpy.data.objects.remove(o)
B={b.name.split(':')[-1]:arm.matrix_world@b.head_local for b in arm.data.bones}; hb=[x for x in arm.data.bones if x.name.endswith('Head')][0]; W=m.matrix_world.copy(); WI=W.inverted(); h0=B['Head']; hom=(B['LeftArm'].z+B['RightArm'].z)/2
exec(cor("def dib(o","AT=np.zeros"))
im=dib(m); print('dibujo',im.shape)
if CU=='cabaF':   # el reflejo azul del peto pasa a acero
    q_=cv2.resize(cv2.imread('/tmp/acero_cabaF.png',0),(im.shape[1],im.shape[0]))>0; f_=im.astype(np.float32); az=np.clip((f_[...,0]-f_[...,2]-10)/25,0,1)*q_; g_=(f_@np.array([.45,.35,.20],np.float32))[...,None]*np.array([1.22,1.12,1.06],np.float32); az=cv2.GaussianBlur(az.astype(np.float32),(0,0),1.2)[...,None]; im=np.clip(f_*(1-az)+g_*az,0,255).astype(np.uint8)
if CU=='feniM':   # el fuego del hombro no se acuesta con el brazo
    N_={g.index:g.name for g in m.vertex_groups}
    for v in m.data.vertices:
        p=W@v.co; q=max(0,min(1,(p.z-(hom+.045))/.04))*max(0,min(1,(abs(p.y-h0.y)-.10)/.03))*.85
        if q<=0: continue
        for g in list(v.groups):
            n_=N_[g.group]
            for l in('Left','Right'):
                if n_.endswith(l+'Arm') or n_.endswith(l+'ForeArm'):
                    w=g.weight; m.vertex_groups[n_].add([v.index],w*(1-q),'REPLACE'); m.vertex_groups[[x for x in N_.values() if x.endswith(l+'Shoulder')][0]].add([v.index],w*q,'ADD')
if CU in('hielF','segaF'):   # el pecho que se ve lleva la piel de la cara
    from scipy.spatial import cKDTree
    z_=np.load(f'/tmp/pz_{CU}.npz'); H_,W_=im.shape[:2]; u_=m.data.uv_layers.active.data; pz=np.zeros((H_,W_),np.uint8); T_=cKDTree(z_['c']); C_=np.array([W@f.center for f in m.data.polygons]); L_=z_['L'][T_.query(C_[:,[0,2,1]]*[1,1,-1])[1]]
    for f in m.data.polygons:
        if L_[f.index] in ((32,40,7) if CU=='hielF' else (22,)): cv2.fillConvexPoly(pz,np.array([[u_[i].uv.x%1*W_,(1-u_[i].uv.y%1)*H_] for i in f.loop_indices],np.int32),255)
    f_=cv2.GaussianBlur(im,(0,0),2).astype(np.float32); pz=cv2.dilate(pz,np.ones((5,5),np.uint8)); al_=cv2.GaussianBlur(np.clip((f_[...,2]-f_[...,0]-8)/14,0,1)*(pz>0),(0,0),1.2)[...,None]; g=im.astype(np.float32)@np.array([.2,.4,.4],np.float32); me=np.median(g[al_[...,0]>.8]); im=np.clip(im*(1-al_)+((g/me)[...,None]**.8*hx(PIEL)*.90*255)*al_,0,255).astype(np.uint8); print('piel',int((al_>.8).sum()),me)
if CU in('renaM','renaF'):   # la piel ceniza es la misma que la de la cara; las grietas se quedan encendidas
    from scipy.spatial import cKDTree
    z_=np.load(f'/tmp/pz_{CU}.npz'); H_,W_=im.shape[:2]; u_=m.data.uv_layers.active.data; pz=np.zeros((H_,W_),np.uint8); C_=np.array([W@f.center for f in m.data.polygons])[:,[0,2,1]]*[1,1,-1]; d_,i_=cKDTree(z_['c']).query(C_); print('piezas a',d_.max().round(4)); L_=z_['L'][i_]; yb=C_[L_==2][:,1].mean()
    PI=(8,10,14,16,19,21,24,26,28,35,37,40,42,49,51,62,64) if CU=='renaM' else (10,12,15,16,19,24)
    for f in m.data.polygons:
        if L_[f.index] in PI or CU=='renaF' and L_[f.index]==0 and C_[f.index][1]>yb: cv2.fillConvexPoly(pz,np.array([[u_[i].uv.x%1*W_,(1-u_[i].uv.y%1)*H_] for i in f.loop_indices],np.int32),255)
    pz=cv2.dilate(pz,np.ones((5,5),np.uint8)); f_=im.astype(np.float32); ro=np.clip((cv2.GaussianBlur(f_[...,2]-f_[...,1],(0,0),1)-20)/14,0,1); al_=cv2.GaussianBlur((pz>0).astype(np.float32),(0,0),1); g=f_@np.array([.3,.4,.3],np.float32); me=np.median(g[pz>0]); np_=((g/me)[...,None]**.75*hx(PIEL)*.92*255); np_=np_*(1-ro[...,None])+np.array([40,40,235],np.float32)*ro[...,None]; im=np.clip(f_*(1-al_[...,None])+np_*al_[...,None],0,255).astype(np.uint8); print('piel ceniza',me,int((pz>0).sum()),int((ro*(pz>0)>.5).sum()))
AT=cv2.imread(f'/tmp/cz_{CZ}.png'); CA=[(0,0,.72)]; SX,SZ=Q['sx'],Q['sz']
if Q.get('blanco'):   # el maniqui: fuera el cuello; el pecho que se ve pasa a piel
    bm=bmesh.new();bm.from_mesh(m.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6);ul=bm.loops.layers.uv.active;H_,W_=im.shape[:2]
    def co(f): return np.mean([im[int((1-l[ul].uv.y%1)*(H_-1)),int(l[ul].uv.x%1*(W_-1))] for l in f.loops],0).astype(float)
    fu=[];pi=[]
    for f in bm.faces:
        c=W@f.calc_center_median()
        if c.z<hom-.12 or abs(c.y)>.085 or abs(c.x-h0.x)>.12: continue
        k=co(f); 
        if k.min()>70 and (k.max()-k.min())/k.max()<.34 and k[2]>=k[0]-6 and math.hypot(c.x-h0.x+.0,c.y-h0.y)<.085:
            (fu if c.z>hom+.028 or CU=='magoM' and c.z>hom-.0 else pi).append(f)
    if CU[:4]=='rena':   # aqui el cuello del cuerpo se quita por pieza, no por color
        bm.faces.ensure_lookup_table(); from scipy.spatial import cKDTree as KT_; q_=KT_(z_['c']); fu=[f for f in bm.faces if (lambda c:c.z>hom+(.012 if CU=='renaM' else .020) and abs(c.y-h0.y)<.12 and z_['L'][q_.query([c.x,c.z,-c.y])[1]] in ((14,) if CU=='renaM' else (10,15)))(W@f.calc_center_median())]; pi=[]
    print('maniqui fuera',len(fu),'a piel',len(pi)); pz=np.zeros(im.shape[:2],np.uint8)
    for f in pi:
        cv2.fillConvexPoly(pz,np.array([[l[ul].uv.x%1*W_,(1-l[ul].uv.y%1)*H_] for l in f.loops],np.int32),255)
    pz=cv2.dilate(pz,np.ones((5,5),np.uint8))>0; g=G(im.astype(float)); 
    if pz.any(): im=im.copy(); im[pz]=np.clip((g[pz]/np.median(g[pz]))[:,None]**.8*hx(PIEL)*.93*255,0,255); cv2.imwrite(f'/tmp/piel_{CU}.png',(pz*255).astype(np.uint8))
    bmesh.ops.delete(bm,geom=fu,context='FACES');bm.to_mesh(m.data);bm.free()
def pone(o,im,k):
    x,y,t=CA[k]; g=2.5/2048; n=int(t*2048); AT[int(y*2048):int(y*2048)+n,int(x*2048):int(x*2048)+n]=cv2.resize(im,(n,n),interpolation=cv2.INTER_AREA)
    for l in o.data.uv_layers.active.data: u,v=l.uv.x%1.00001,1-l.uv.y%1.00001; l.uv=(x+g+u*(t-2*g),1-(y+g+v*(t-2*g)))
pone(m,im,0); m.data.uv_layers.active.name='UV'; TZ=[(m,10500)]
KX,KZ=Q['k']/SX*1.02,Q['k']/SZ   # la cabeza mide lo mismo en todos
MB=Matrix.Translation((h0.x-.016+Q['dx'],h0.y,hom+Q['dz']-.30*KZ*0))@Matrix.Diagonal((KX,KX,KZ,1))@Matrix.Translation((.05,0,0))
with bpy.data.libraries.load(f'/tmp/cz_{CZ}.blend') as (a,b): b.objects=list(a.objects)
from mathutils.bvhtree import BVHTree
_b=bmesh.new();_b.from_mesh(m.data);_b.transform(W); BT=BVHTree.FromBMesh(_b); zc=hom+Q['dz']; HOMBRE=CZ[0]!='F'
RZ=[-.34,-.12,.02,.16,.38] if HOMBRE else [-.34,-.14,-.04,.06,.15]; RC=[-.12,-.11,-.105,-.085,-.055] if HOMBRE else [-.12]*5; RX=[.24,.225,.205,.212,.236] if HOMBRE else [.25,.235,.22,.21,.20]; RY=[.27,.25,.215,.195,.180] if HOMBRE else [.245,.225,.21,.20,.196]
EX={}; _u=h0.x-.012
for i_ in range(40):   # centro del hueco del cuello a cada altura, de arriba hacia abajo
    z_=hom+.14-i_*.005; L_=[]; p_=Vector((-.3,h0.y,z_))
    while len(L_)<8:
        h_=BT.ray_cast(p_,Vector((1,0,0)))
        if h_[0] is None: break
        L_.append(h_[0].x); p_=h_[0]+Vector((.0008,0,0))
    if len(L_)>1 and L_[1]<h0.x+.02 and L_[1]>h0.x-.07: _u=L_[1]+min(.032,(L_[2]-L_[1])/2 if len(L_)>2 and L_[2]-L_[1]>.012 else .032)
    EX[i_]=_u
print('hueco',[round(EX[i_]-h0.x,3) for i_ in range(0,40,3)])
def eje_x(z): return float(np.interp((hom+.14-z)/.005,range(40),[EX[i_] for i_ in range(40)])) if Q.get('ropa') else h0.x-.012
def ajusta(o):   # el cuello queda dentro de la ropa: nunca la atraviesa
    n=0
    for v in o.data.vertices:
        c=v.co
        if HOMBRE and c.z<(.37 if c.x<.0 else .20):
            cx,rx,ry=(np.interp(c.z,RZ,r) for r in(RC,RX,RY)); r=math.hypot((c.x-cx)/rx,c.y/ry)
            if r>1: v.co=Vector((cx+(c.x-cx)/r,c.y/r,c.z))
    for v in o.data.vertices:   # por la espalda el faldon del cuello se mete, para que no asome por la ropa
        c=v.co
        if c.z<-.02 and c.x<-.12: t=min(1,(-.02-c.z)/.12); v.co=Vector((-.12+(c.x+.12)*(1-.75*t),c.y*(1-.35*t),c.z))
    o.data.transform(MB)
    for v in o.data.vertices:
        p=v.co; z=(p.z-zc)/KZ
        if z>.30: continue
        eje=Vector((eje_x(p.z),h0.y,p.z)); d=Vector((p.x-eje.x,p.y-eje.y,0)); r=d.length
        if r<1e-4: continue
        d/=r; h=BT.ray_cast(eje,d,.16)
        m_=.010+Q.get('mg',0)*(z<.12)+(.008 if z<-.05 and d.x<.3 else 0)
        if h[0] is not None and h[3]>.012 and r>h[3]-m_: v.co=eje+d*max(.004,h[3]-m_); n+=1
    o.data.transform(WI); print('cuello metido',n)
for o in sorted(b.objects,key=lambda o:o.name):
    bpy.context.scene.collection.objects.link(o); o.data.uv_layers.active.name='UV'; (ajusta(o) if o.name.startswith('p0') else o.data.transform(WI@MB)); o.matrix_world=W.copy(); o.vertex_groups.clear(); g=o.vertex_groups.new(name=hb.name); g.add(range(len(o.data.vertices)),1,'REPLACE'); TZ.append((o,int(o['n'])))
    if o.name.startswith('p0'):   # la parte baja del cuello se dobla con el pecho
        # y se mueve igual que la ropa que tiene al lado, asi no asoma al moverse
        if not Q.get('ropa'):
            g2=o.vertex_groups.new(name=[x.name for x in arm.data.bones if x.name.endswith('Spine2')][0])
            for v in o.data.vertices:
                z=((W@v.co).z-zc)/KZ; w=min(1,max(0,(.10-z)/.22))
                if w>0: g2.add([v.index],w,'REPLACE'); g.add([v.index],1-w,'REPLACE')
            continue
        KD=globals().get('KD_')
        if KD is None:
            from mathutils.kdtree import KDTree
            KD=KDTree(len(m.data.vertices)); [KD.insert(W@v.co,v.index) for v in m.data.vertices]; KD.balance(); KD_=KD
        NG_={g_.index:g_.name for g_ in m.vertex_groups}; GG={}
        for v in o.data.vertices:
            p=W@v.co; z=(p.z-zc)/KZ; w=min(1,max(0,(.12-z)/.16))
            if w<=0: continue
            AC={}
            for _,i_,d_ in KD.find_n(p,4):
                for q_ in m.data.vertices[i_].groups: AC[NG_[q_.group]]=AC.get(NG_[q_.group],0)+q_.weight/(d_+.003)
            to=sum(AC.values()); g.add([v.index],1-w,'REPLACE')
            for n_,x_ in AC.items():
                if x_/to<.02: continue
                if n_==hb.name: g.add([v.index],w*x_/to,'ADD')
                else: GG.setdefault(n_,o.vertex_groups.get(n_) or o.vertex_groups.new(name=n_)).add([v.index],w*x_/to,'REPLACE')
    if o.name.startswith('p1') and 'largo' in CZ:   # las puntas del pelo largo siguen a la espalda
        g2=o.vertex_groups.new(name=[x.name for x in arm.data.bones if x.name.endswith('Spine2')][0]); zc=hom+Q['dz']
        for v in o.data.vertices:
            z=((W@v.co).z-zc)/KZ; w=min(.85,max(0,(.22-z)/.5))
            if w>0: g2.add([v.index],w,'REPLACE'); g.add([v.index],1-w,'REPLACE')
if CU in('dragM','dragF'):   # las alas van pegadas a la espalda
    ant=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath='alasD_d.glb'); al=max((o for o in set(bpy.data.objects)-ant if o.type=='MESH'),key=lambda o:len(o.data.vertices)); al.data.transform(al.matrix_world); al.parent=None; al.matrix_world=Matrix()
    for o in list(set(bpy.data.objects)-ant):
        if o is not al: bpy.data.objects.remove(o)
    ia=dib(al); bb=[(min(v.co[i] for v in al.data.vertices),max(v.co[i] for v in al.data.vertices)) for i in range(3)]; print('alas',[[round(x,3) for x in b_] for b_ in bb])
    CA.append((.30,.72,.28)); pone(al,ia,1); an_=Q.get('ala',1.15); e_=an_/(bb[1][1]-bb[1][0]); sp=B['Spine2']; cy_=(bb[1][0]+bb[1][1])/2
    L_=[(W@v.co) for v in m.data.vertices]; atr=min(p.x for p in L_ if abs(p.y-h0.y)<.04 and abs(p.z-(hom-.06))<.03)
    al.data.transform(Matrix.Translation((atr+Q.get('alx',.02),h0.y,hom+Q.get('alz',-.05)))@Matrix.Diagonal((e_,e_,e_*SX/SZ,1))@Matrix.Translation((-bb[0][1],-cy_,-(bb[2][0]*.45+bb[2][1]*.55)))); al.data.transform(WI); al.matrix_world=W.copy(); al.vertex_groups.clear(); g_=al.vertex_groups.new(name=[x.name for x in arm.data.bones if x.name.endswith('Spine2')][0]); g_.add(range(len(al.data.vertices)),1,'REPLACE'); TZ.append((al,3200))
R=J[J.index("cv2.imwrite(f'/tmp/at_{NOM}.png',AT)"):].replace("ra.scale=(.7651,.7651,.8516)","ra.scale=(SX,SX,SZ);ra.location=(-Q.get('cx',0)*SX,-Q.get('cy',0)*SX,Q.get('base',0)*SZ)"); exec(R)
