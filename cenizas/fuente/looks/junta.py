# arma un personaje completo por piezas: fino (d_X.glb) y del juego (X.glb), con un solo dibujo donde cada pieza tiene su cuadro
import bpy,bmesh,sys,math,json,cv2,numpy as np
from mathutils import Matrix,Vector
NOM,PELO,BARBA,CP,CB,PIEL=sys.argv[1:7]; K=float(sys.argv[7]) if len(sys.argv)>7 else .232
hx=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],float)/255   # bgr
s=open('monta.py').read(); s=s[:s.index('w=bpy.data.worlds')]; s=s[:s.index('for i,c in enumerate(CJ)')]
s=s.replace("        R.append(o)\n    return R","        if not f.startswith('cabeza'):\n            q,w=json.load(open('a_seria.json'))\n            for v in o.data.vertices: c=v.co; v.co=Vector((c.x*q[0]+w[0],c.y*q[2]-w[2],c.z*q[1]+w[1]))\n        R.append(o)\n    return R",1); exec(s)
H['pelo2']=([1.34,1.19,1.27],[-.185,.128,0])
bpy.ops.import_scene.gltf(filepath='CabM2_d.glb'); arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); arm.data.pose_position='REST'; bpy.context.view_layer.update()
for o in list(bpy.data.objects):
    if o.type=='MESH' and o is not m:bpy.data.objects.remove(o)
hb=[x for x in arm.data.bones if x.name.endswith('Head')][0]; W=m.matrix_world; h0=arm.matrix_world@hb.head_local
bm=bmesh.new();bm.from_mesh(m.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6)
# fuera la cabeza y el cuello viejos: lo de arriba entero, y dentro del cuello de acero solo la piel
_im=[n for n in m.data.materials[0].node_tree.nodes if n.type=='TEX_IMAGE'][0].image; _a=np.array(_im.pixels[:],np.float32).reshape(_im.size[1],_im.size[0],4); _ul=bm.loops.layers.uv.active; WI=W.inverted()
def _k(f): return np.mean([_a[int(l[_ul].uv.y%1*(_a.shape[0]-1)),int(l[_ul].uv.x%1*(_a.shape[1]-1)),:3] for l in f.loops],0)
fu=[]
for f in bm.faces:
    c=W@f.calc_center_median(); r=math.hypot(c.x-h0.x,c.y-h0.y)
    re=math.hypot((c.x-h0.x+.008)/.103,(c.y-h0.y)/.095)
    if c.z>h0.z-.100 and re<1.0 or c.z>h0.z-.002 and r<.125: fu.append(f)
bmesh.ops.delete(bm,geom=fu,context='FACES')
# y los pedacitos sueltos que queden dentro
bm.verts.ensure_lookup_table(); vis=set(); fuera=[]
for v in bm.verts:
    if v in vis: continue
    P_=[v];vis.add(v);q=0
    while q<len(P_):
        for e in P_[q].link_edges:
            w=e.other_vert(P_[q])
            if w not in vis:vis.add(w);P_.append(w)
        q+=1
    if len(P_)<260:
        c=W@(sum((x.co for x in P_),Vector())/len(P_))
        if math.hypot(c.x-h0.x,c.y-h0.y)<.095 and c.z>h0.z-.13: fuera+=P_
bmesh.ops.delete(bm,geom=fuera,context='VERTS');bm.to_mesh(m.data);bm.free();print('quitadas',len(fu),len(fuera))
def dib(o,k=0):
    n=[n for n in o.data.materials[k].node_tree.nodes if n.type=='TEX_IMAGE'][0].image; a=np.array(n.pixels[:],np.float32).reshape(n.size[1],n.size[0],4)[::-1,:,2::-1]; return (np.clip(a,0,1)*255).astype(np.uint8)
def media(o,im):   # color medio de lo que de verdad usa la pieza
    u=np.zeros(len(o.data.loops)*2,np.float32);o.data.uv_layers.active.data.foreach_get('uv',u);u=u.reshape(-1,2)%1;h,w=im.shape[:2];return im[((1-u[:,1])*(h-1)).astype(int),(u[:,0]*(w-1)).astype(int)].astype(float).mean(0)
G=lambda a:a@np.array([.11,.59,.30])
def pelo_(im,M,c): l=G(im.astype(float)); l=np.clip(.62+(l-G(M))/255*1.15,.16,1.05); return np.clip(l[...,None]*c*1.32*255,0,255).astype(np.uint8)
def piel_(im,M,c):
    a=cv2.bilateralFilter(im,9,30,6).astype(float); l=G(a)/G(M); l=np.where(l<1,1-(1-l)*.72,1+(l-1)*.45); a=l[...,None]*.80+a/M*.20; return np.clip(a**.9*c*255,0,255).astype(np.uint8)
AT=np.zeros((2048,2048,3),np.uint8); CA=[(0,0,.72),(.72,0,.28),(.72,.28,.28),(.72,.56,.28),(0,.72,.28)]; TZ=[]
def pone(o,im,k):
    x,y,t=CA[k]; g=2.5/2048; n=int(t*2048); AT[int(y*2048):int(y*2048)+n,int(x*2048):int(x*2048)+n]=cv2.resize(im,(n,n),interpolation=cv2.INTER_AREA)
    for l in o.data.uv_layers.active.data: u,v=l.uv.x%1.00001,1-l.uv.y%1.00001; l.uv=(x+g+u*(t-2*g),1-(y+g+v*(t-2*g)))
pone(m,dib(m),0); TZ.append((m,9500))
# cuello de acero nuevo, entero: aro con grosor, borde dorado y remaches
def tira(w,h):   # el dibujo del aro: de abajo hacia arriba
    y=np.linspace(0,1,h)[:,None]; g=np.random.default_rng(4); n1=cv2.GaussianBlur(g.random((h,w)),(0,0),26,sigmaY=11); n1=(n1-n1.mean())/n1.std(); n2=cv2.GaussianBlur(g.random((h,w)),(0,0),7,sigmaY=20); n2=(n2-n2.mean())/n2.std()
    v=.235+.075*np.round(np.clip(n1,-1.6,1.6)*1.6)/1.6+.030*n2+.05*(y-.4); pl=(np.arange(w)[None]*8/w)%1; v=v*np.where((pl<.018)|(pl>.985),.40,1)*np.where((pl>.02)&(pl<.045),1.45,1)
    a=np.stack([v*.98,v*.96,v*1.03],2); oro=(y[:,0]>.80)&(y[:,0]<.95); a[oro]=np.array([.12,.27,.40])*(.72+1.25*v[oro][...,None]); a[(y[:,0]>.765)&(y[:,0]<=.80)]*=.30; a=(np.clip(a,0,1)*255).astype(np.uint8).copy()
    for k in range(16):
        c_=(int((k+.5)*w/16),int(.62*h)); cv2.circle(a,(c_[0]+2,c_[1]-2),9,(16,15,16),-1,cv2.LINE_AA);cv2.circle(a,c_,7,(34,66,98),-1,cv2.LINE_AA);cv2.circle(a,(c_[0]-2,c_[1]+2),3,(88,135,170),-1,cv2.LINE_AA)
    return a[::-1]
TX,TY,TW,TH=.30,.75,.40,.15; AT[int(TY*2048):int(TY*2048)+int(TH*2048),int(TX*2048):int(TX*2048)+int(TW*2048)]=tira(int(TW*2048),int(TH*2048))
def tela(h,w):
    x=(np.arange(w)[None]*24/w)%1; y=np.linspace(0,1,h)[:,None]; g=np.random.default_rng(9); n=cv2.GaussianBlur(g.random((h,w)),(0,0),3); n=(n-n.mean())/n.std()
    v=(.55+.45*np.sin(np.pi*x)**.6)*(.62+.38*np.sin(np.pi*np.clip(y*1.05,0,1))**.5)*(1+.05*n); return np.clip(v[...,None]*np.array([98,62,50]),0,255).astype(np.uint8)
OY=.93; AT[int(OY*2048):int(.99*2048),int(TX*2048):int((TX+TW)*2048)]=tela(int(.99*2048)-int(OY*2048),int((TX+TW)*2048)-int(TX*2048))   # tela acolchada que cierra el hueco
go=bmesh.new(); ug=go.loops.layers.uv.new('UV'); NA=40; PR=[(.013,-.128,0),(.010,-.095,.25),(.005,-.060,.55),(.000,-.016,.78),(.006,-.013,.82),(.008,-.004,.88),(.002,.003,.93),(-.007,.001,.95),(-.011,-.010,None),(-.012,-.009,1.02),(-.022,.004,1.3),(-.040,.003,1.6),(-.058,-.012,1.85),(-.074,-.040,1.98)]; ar=[]
for dr,dz,tv in PR:
    L_=[]
    for k_ in range(NA):
        q=k_*2*math.pi/NA+math.pi; top=h0.z-.030-.022*math.cos(q); zz=top+dz if dz>-.05 else h0.z-.030-.022*math.cos(q)*(1+dz/.13 if dz<-.09 else 1)+dz; rr=.098-.006*abs(math.sin(q)); L_.append(go.verts.new((h0.x-.008+(rr+dr)*math.cos(q),h0.y+(rr+dr-.004)*math.sin(q),zz)))
    ar.append((L_,tv))
for (A_,t0_),(B_,t1_) in zip(ar,ar[1:]):
    for q in range(NA):
        f=go.faces.new((A_[q],A_[(q+1)%NA],B_[(q+1)%NA],B_[q]))
        for l,(uu,vv) in zip(f.loops,[(q,t0_),(q+1,t0_),(q+1,t1_),(q,t1_)]):
            l[ug].uv=(TX+TW*(uu/NA),1-(TY+TH*(1-vv))) if t0_ is not None and t1_ is not None and t1_<=1 else (TX+TW*(uu/NA),1-(OY+.002+.055*((vv or 1.02)-1)))
me_=bpy.data.meshes.new('gola'); go.to_mesh(me_);go.free(); gola=bpy.data.objects.new('gola',me_);bpy.context.scene.collection.objects.link(gola); gola.data.materials.append(m.data.materials[0]); me_.transform(WI); gola.matrix_world=W.copy()
g=gola.vertex_groups.new(name=[x.name for x in arm.data.bones if x.name.endswith('Spine2')][0]); g.add(range(len(me_.vertices)),1,'REPLACE'); TZ.append((gola,900))
MB=Matrix.Translation((h0.x-.016,h0.y,h0.z-.345*K))@Matrix.Diagonal((K*1.06,K*1.06,K*.98,1))@Matrix.Translation((.05,0,0))
def aplasta(o,k=.50,alto=.34):
    if PELO=='pelo2':
        bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.10),plane_no=(0,0,-1),clear_outer=True);[setattr(v,'co',Vector((v.co.x+.145*((.32-v.co.z)/.22),v.co.y*(1-.20*((.32-v.co.z)/.22)),v.co.z+.055*math.sin(math.atan2(v.co.y,v.co.x+.1)*17)*((.32-v.co.z)/.22)))) for v in bm.verts if v.co.z<.32];bm.to_mesh(o.data);bm.free()
    C_=Vector((-.06,0,.66))
    for v in o.data.vertices:
        d=v.co-C_; 
        if d.z<-.10: continue
        q=math.sqrt((d.x/.33)**2+(d.y/.27)**2+(d.z/alto)**2)
        if q>1.04: v.co=C_+d*((1.04+(q-1.04)*k)/q)
def peina(o):   # barba: fuera pedacitos sueltos y patillas; los lados pegados a la quijada
    bm=bmesh.new();bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); vis=set(); isl=[]
    for v in bm.verts:
        if v in vis: continue
        p=[v];vis.add(v);L_=[]
        while p:
            a=p.pop();L_.append(a)
            for e in a.link_edges:
                b=e.other_vert(a)
                if b not in vis: vis.add(b);p.append(b)
        isl.append(L_)
    big=max(map(len,isl)); print('barba',len(isl),big,[round(f(getattr(v.co,q) for v in bm.verts),3) for q in 'xyz' for f in (min,max)])
    bmesh.ops.delete(bm,geom=[v for L_ in isl if len(L_)<big*.05 for v in L_],context='VERTS')
    ym=max(abs(v.co.y) for v in bm.verts); zs=sorted(v.co.z for v in bm.verts); zt=zs[int(len(zs)*.985)]
    for v in bm.verts:
        y=abs(v.co.y); k=.62*ym
        if y>k: v.co.y=math.copysign(k+(y-k)*.42,v.co.y)
        if v.co.z>zt: v.co.z=zt+(v.co.z-zt)*.15
    bm.to_mesh(o.data);bm.free()
def coloca(o):
    o.data.transform(WI@MB); o.matrix_world=W.copy(); o.vertex_groups.clear(); g=o.vertex_groups.new(name=hb.name); g.add(range(len(o.data.vertices)),1,'REPLACE')
c=trae('cabeza_d.glb')[0]; base_=c.data.copy(); im=dib(c); pone(c,piel_(im,media(c,im),hx(PIEL)),1)
bm=bmesh.new();bm.from_mesh(c.data);ul=bm.loops.layers.uv.active; pv=min(bm.verts,key=lambda v:(v.co-Vector((-.20,0,.35))).length); uvp=pv.link_loops[0][ul].uv.copy(); aro=[]
for z,cx_,rx,ry in [(.315,-.062,.212,.180),(.16,-.085,.218,.195),(.02,-.14,.215,.225),(-.12,-.15,.275,.285),(-.34,-.16,.30,.31)]: aro.append([bm.verts.new((cx_+rx*math.cos(q*math.pi/12),ry*math.sin(q*math.pi/12),z)) for q in range(24)])
for A_,B_ in zip(aro,aro[1:]):
    for q in range(24):
        f=bm.faces.new((A_[q],B_[q],B_[(q+1)%24],A_[(q+1)%24]))
        for l in f.loops:l[ul].uv=uvp
for v in bm.verts:
    if PELO!='0' and v.co.z>.70 and v.co.x<.30: v.co-=(v.co-Vector((-.03,0,.55))).normalized()*.022*min(1,(v.co.z-.70)/.05)
bm.to_mesh(c.data);bm.free();coloca(c);TZ.append((c,2600))
k=2; HL=[]
if PELO!='0':
    L=F[PELO]
    for f in L:
        o=trae(f,*H[PELO])[0]; im=dib(o); pone(o,pelo_(im,media(o,im),hx(CP)),k); aplasta(o); HL+=[tuple(v.co) for v in o.data.vertices if v.co.x>.10]; coloca(o); TZ.append((o,2900//len(L))); k+=1
if PELO!='0':
    g_=bpy.data.objects.new('gorro',base_); bpy.context.scene.collection.objects.link(g_); bm=bmesh.new();bm.from_mesh(base_);bm.normal_update()
    lin=lambda p:(p.z>.56 and p.x<-.17) or (p.z>.70 and p.x<.02) or (p.z>.80 and p.x<(.10 if PELO=='pelo2' else .16)) or (p.z>.43 and p.x<-.26)
    HL_=np.array(HL); by=np.arange(-.20,.201,.02); mz=np.array([HL_[abs(HL_[:,1]-b)<.016][:,2].min() if (abs(HL_[:,1]-b)<.016).any() else np.nan for b in by]); ok=~np.isnan(mz); mz=np.interp(by,by[ok],mz[ok]); mz=np.convolve(np.pad(mz,2,'edge'),[.1,.2,.4,.2,.1],'valid'); print('linea',mz.round(2))
    lin0=lin; lin=lambda p:lin0(p) or (p.x>=.02 and abs(p.y)<.19 and p.z>max(.70,np.interp(p.y,by,mz)+.012))
    bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if e.verts[0].co.z>.66 and e.verts[0].co.x>.0],cuts=1)
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if not lin(f.calc_center_median())],context='FACES')
    ul=bm.loops.layers.uv.active; x,y,t=CA[2]
    for v in bm.verts: v.co+=v.normal*.010
    n_=int(t*2048); Q_=AT[int(y*2048):int(y*2048)+n_,int(x*2048):int(x*2048)+n_].astype(float).mean(2); tz=Q_[Q_>18]; ob=np.quantile(tz,.38); B_=cv2.blur(np.abs(Q_-ob),(9,9)); yy,xx=np.unravel_index(np.argmin(B_[8:-8,8:-8]),(n_-16,n_-16)); UU=(x+(xx+8)/2048,1-(y+(yy+8)/2048))
    gw,gh=int(.14*2048),int(.14*2048); gx,gy=.73,.85; mc=AT[int(y*2048):int(y*2048)+n_,int(x*2048):int(x*2048)+n_].reshape(-1,3).astype(float); lu_=mc.mean(1); bs=np.median(mc[(lu_>np.quantile(tz,.45))&(lu_<np.quantile(tz,.80))],0)
    rn=np.random.default_rng(7).random((1,gw)); me2=cv2.GaussianBlur(np.repeat(rn,gh,0),(0,0),2.2); me2=(me2-me2.mean())/me2.std(); AT[int(gy*2048):int(gy*2048)+gh,int(gx*2048):int(gx*2048)+gw]=np.clip(bs*(1+.17*me2[...,None]),0,255)
    for f in bm.faces:
        qa=[(math.atan2(l.vert.co.y,l.vert.co.x+.06)/(2*math.pi))%1 for l in f.loops]
        if max(qa)-min(qa)>.5: qa=[q_ if q_>.5 else q_+1 for q_ in qa]
        for l,q_ in zip(f.loops,qa): l[ul].uv=(gx+.004+.132*min(1,q_),1-(gy+.004+.132*max(0,min(1,(l.vert.co.z-.4)/.65))))
    bm.to_mesh(base_);bm.free(); coloca(g_); TZ.append((g_,900))
if BARBA!='0': o=trae(F[BARBA][0],*H[BARBA])[0]; im=dib(o); pone(o,pelo_(im,media(o,im),hx(CB)),4); peina(o); coloca(o); TZ.append((o,1700))
cv2.imwrite(f'/tmp/at_{NOM}.png',AT); cv2.imwrite(f'/tmp/or_{NOM}.png',AT)
i=bpy.data.images.load(f'/tmp/at_{NOM}.png'); i.pack(); mt=bpy.data.materials.new(NOM);mt.use_nodes=True;t=mt.node_tree;ti=t.nodes.new('ShaderNodeTexImage');ti.image=i;b=t.nodes['Principled BSDF'];t.links.new(ti.outputs[0],b.inputs['Base Color']);b.inputs['Metallic'].default_value=0
def une(L,nom):
    bpy.ops.object.select_all(action='DESELECT')
    for o in L:
        o.data.materials.clear();o.data.materials.append(mt);o.data.uv_layers.active.name='UV'
        for p in o.data.polygons:p.use_smooth=True;p.material_index=0
        o.select_set(True)
    bpy.context.view_layer.objects.active=L[0]; bpy.ops.object.join(); L[0].name=nom; return L[0]
act={x.name.split('|')[-1].split('_Arm')[0].split(':')[-1]:x for x in bpy.data.actions}
for q,x in act.items():x.name=q
if arm.animation_data:arm.animation_data.action=None
copia=[(o.copy(),n) for o,n in TZ]
for (c_,n),(o,_) in zip(copia,TZ): c_.data=o.data.copy(); bpy.context.scene.collection.objects.link(c_)
fino=une([o for o,_ in TZ],'fino')
for md in list(fino.modifiers):fino.modifiers.remove(md)
fino.parent=None;fino.matrix_world=W
bpy.ops.object.select_all(action='DESELECT');fino.select_set(True);bpy.ops.export_scene.gltf(filepath=f'/home/claude/demo/npc/d_{NOM}.glb',use_selection=True,export_animations=False,export_skins=False)
bpy.data.objects.remove(fino)
for o,n in copia:
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.remove_doubles(threshold=1e-6);bpy.ops.object.mode_set(mode='OBJECT')
    if len(o.data.polygons)>n:
        d=o.modifiers.new('d','DECIMATE');d.ratio=n/len(o.data.polygons);bpy.ops.object.modifier_move_to_index(modifier='d',index=0);bpy.ops.object.modifier_apply(modifier='d')
lo=une([o for o,_ in copia],NOM); vgs=lo.vertex_groups
for s_ in('Left','Right'):
    h=[g for g in vgs if g.name.endswith(s_+'Hand')][0]; ids={g.index for g in vgs if g.name.startswith(h.name) and g.name!=h.name}
    for v in lo.data.vertices:
        w=sum(g.weight for g in v.groups if g.group in ids)
        if w>0:h.add([v.index],w,'ADD')
for g in list(vgs):
    if 'Hand' in g.name and not g.name.endswith('Hand') or g.name.endswith('_End'):vgs.remove(g)
bpy.ops.object.select_all(action='DESELECT');lo.select_set(True);bpy.context.view_layer.objects.active=lo;bpy.ops.object.vertex_group_limit_total(limit=4);bpy.ops.object.vertex_group_normalize_all(lock_active=False)
bpy.context.view_layer.objects.active=arm;bpy.ops.object.mode_set(mode='EDIT')
for q in list(arm.data.edit_bones):
    if 'Hand' in q.name and not q.name.endswith('Hand') or q.name.endswith('_End'):arm.data.edit_bones.remove(q)
bpy.ops.object.mode_set(mode='OBJECT');arm.data.pose_position='POSE';i.scale(1024,1024)
ra=bpy.data.objects.new('raiz',None);bpy.context.scene.collection.objects.link(ra);w0=arm.matrix_world.copy();top=arm;arm.parent=ra;ra.scale=(.7651,.7651,.8516)
bpy.ops.object.select_all(action='DESELECT');lo.select_set(True);arm.select_set(True);ra.select_set(True)
bpy.ops.export_scene.gltf(filepath=f'/home/claude/demo/g16/out/{NOM}.glb',use_selection=True,export_animations=True,export_animation_mode='ACTIONS',export_frame_step=3,export_force_sampling=True,export_image_format='JPEG',export_jpeg_quality=82)
print('LISTO',NOM,len(lo.data.polygons),[x.name for x in bpy.data.actions])
