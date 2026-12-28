# deja una cabeza completa (piel, pelo, gorro, barba) en coordenadas de cabeza (x al frente, z arriba, base 0) + su cuadro de dibujo
# python3 cabezas.py SALIDA h|m pelo barba colPelo colBarba piel   -> /tmp/cz_SALIDA.blend y .png
import bpy,bmesh,sys,math,json,cv2,numpy as np
from mathutils import Matrix,Vector
NOM,SEX,PELO,BARBA,CP,CB,PIEL=sys.argv[1:8]; hx=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],float)/255
J=open('junta.py').read(); cor=lambda a,b:J[J.index(a):J.index(b)]
exec(cor("s=open('monta.py')","bpy.ops.import_scene.gltf(filepath='CabM2_d.glb')"))
exec(cor("def dib(o","pone(m,dib(m),0)")); exec(cor("def aplasta(o","def coloca(o)").replace("if d.z<-.10: continue","if d.z<-.34: continue").replace("if q>1.04: v.co=C_+d*((1.04+(q-1.04)*k)/q)","t_=min(1,max(0,(d.z+.34)/.34)); t_=t_*t_*(3-2*t_)\n        if q>1.04: v.co=C_+d*((1-t_)+t_*(1.04+(q-1.04)*k)/q)"))
def coloca(o): pass
OBJ={}
def empuja(o,b):   # el pelo de atras nunca queda dentro del craneo
    from mathutils.bvhtree import BVHTree
    b0=bmesh.new();b0.from_mesh(b); bt=BVHTree.FromBMesh(b0)
    for v in o.data.vertices:
        p=v.co
        if p.z<.36 or p.x>.02: continue
        q_,n_,_,d_=bt.find_nearest(p)
        if q_ is None or d_>.16: continue
        d=(p-q_).dot(n_)
        if d<.045: v.co=q_+n_*(.020+.025*math.exp((d-.045)/.05))
    b0.free()
if SEX=='h':
    exec(cor("c=trae('cabeza_d.glb')","cv2.imwrite(f'/tmp/at_{NOM}.png'").replace("aplasta(o); HL+=","aplasta(o); PELO=='pelo2' and empuja(o,base_); HL+="))
    OBJ={f'p{i}':o for i,(o,_) in enumerate(TZ)}; NT=[n for _,n in TZ]
else:
    E=json.load(open('encajes.json')); M_={'largo':'peloFlargo','corto':'peloFcorto','coleta':'peloFcoleta'}[PELO] if PELO!='0' else 0
    AJ={'peloFlargo':dict(tx=.062,ty=-.030,s=1.0),'peloFcorto':dict(tx=.083,ty=-.040,s=1.07),'peloFcoleta':dict(tx=.072,ty=-.030,s=1.03)}
    def traeF(f,p=None):
        bpy.ops.object.select_all(action='DESELECT');bpy.ops.import_scene.gltf(filepath=f+'_d.glb');o=[o for o in bpy.context.selected_objects if o.type=='MESH'][0];o.data.transform(o.matrix_world);o.parent=None;o.matrix_world=Matrix();z=min(v.co.z for v in o.data.vertices)
        for v in o.data.vertices:
            x,y,h=v.co.x,-v.co.y,v.co.z-z
            if p: s,sy,a,tx,ty=p;k=AJ[f];s*=k['s'];sy/=k['s'];c_,d=math.cos(a),math.sin(a);x,y,h=(c_*x+d*y)*s+tx+k['tx'],(-d*x+c_*y)*s,h*s*sy+ty+k['ty']
            v.co=(x,-y,h)
        return o
    c=traeF('cabezaF'); im=dib(c)
    bm=bmesh.new();bm.from_mesh(c.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6)
    bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.125),plane_no=(0,0,-1),clear_outer=True);bm.to_mesh(c.data);bm.free()
    base_=c.data.copy(); pone(c,piel_(im,media(c,im),hx(PIEL)),1)
    bm=bmesh.new();bm.from_mesh(c.data);ul=bm.loops.layers.uv.active; pv=min(bm.verts,key=lambda v:(v.co-Vector((-.16,0,.25))).length); uvp=pv.link_loops[0][ul].uv.copy()
    b_=[v.co for v in bm.verts if v.co.z<.16]; x0,x1=min(v.x for v in b_),max(v.x for v in b_); y1=max(abs(v.y) for v in b_); print('cuello',round(x0,3),round(x1,3),round(y1,3)); cx=(x0+x1)/2;rx=(x1-x0)/2; aro=[]
    for z,k in [(.15,.96),(.06,1.0),(-.04,1.05),(-.14,1.12),(-.34,1.2)]: aro.append([bm.verts.new((cx+rx*k*math.cos(q*math.pi/12),y1*k*.98*math.sin(q*math.pi/12),z)) for q in range(24)])
    for A_,B_ in zip(aro,aro[1:]):
        for q in range(24):
            f=bm.faces.new((A_[q],B_[q],B_[(q+1)%24],A_[(q+1)%24]))
            for l in f.loops:l[ul].uv=uvp
    # linea del pelo: alta al centro de la frente, baja por la sien, patilla corta delante de la oreja
    ang=lambda p:abs(math.atan2(p.y,p.x+.03))
    LX=[0,.35,.62,.85,1.05,1.22,1.42,1.62,1.75,2.0,2.5,3.2]; LZ=[.812,.806,.785,.74,.665,.56,.50,.60,.52,.40,.33,.30]
    ond=lambda p:.006*math.sin(ang(p)*31+(p.y>0)*2)+.005*math.sin(ang(p)*67+1)
    lin=lambda p,e=0:p.z>np.interp(ang(p),LX,LZ)+e+(ond(p) if e==0 else 0)
    for v in bm.verts:
        if PELO!='0' and lin(v.co,.05): v.co-=(v.co-Vector((-.03,0,.55))).normalized()*.020*min(1,(v.co.z-np.interp(ang(v.co),LX,LZ)-.05)/.05)
    bm.to_mesh(c.data);bm.free(); OBJ['p0']=c; NT=[2800]
    if PELO!='0':
        o=traeF(M_,E[M_]); im=dib(o); pone(o,pelo_(im,media(o,im),hx(CP)),2)
        bm=bmesh.new();bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=2e-4)
        vis=set();isl=[]
        for v in bm.verts:
            if v in vis:continue
            p=[v];vis.add(v);L_=[]
            while p:
                a=p.pop();L_.append(a)
                for e in a.link_edges:
                    b=e.other_vert(a)
                    if b not in vis:vis.add(b);p.append(b)
            isl.append(L_)
        big=max(map(len,isl)); print('islas',len(isl),big); bmesh.ops.delete(bm,geom=[v for L_ in isl if len(L_)<big*.012 for v in L_],context='VERTS')
        if PELO=='largo':   # fuera bolitas: alisa donde sobresale en chiquito
            for it in range(26): bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.55,use_axis_x=True,use_axis_y=True,use_axis_z=True)
        from mathutils.bvhtree import BVHTree
        b0=bmesh.new();b0.from_mesh(base_); bt=BVHTree.FromBMesh(b0)
        for v in bm.verts:
            p=v.co; v.tag=False
            if p.z<.36 or p.x>.30: continue
            q_,n_,_,d_=bt.find_nearest(p)
            if q_ is None or d_>.16 or q_.z<.34: continue
            d=(p-q_).dot(n_); 
            if d<.040: v.tag=True; v.co=q_+n_*(.017+.023*math.exp((d-.040)/.05))
        b0.free(); S_=[v for v in bm.verts if v.tag]
        for _ in range(5): bmesh.ops.smooth_vert(bm,verts=S_,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
        # nada de pelo dentro de la cara
        fu=[f for f in bm.faces if (lambda q:q.x>(.10 if PELO=='coleta' else .20) and abs(q.y)<(.19+.012*math.sin(q.z*40)) and q.z<.755)(f.calc_center_median())]; bmesh.ops.delete(bm,geom=fu,context='FACES')
        bm.to_mesh(o.data);bm.free(); OBJ['p1']=o; NT.append(4300 if PELO=='corto' else 3300)
        g_=bpy.data.objects.new('gorro',base_); bpy.context.scene.collection.objects.link(g_); bm=bmesh.new();bm.from_mesh(base_)
        bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if abs(e.verts[0].co.z-np.interp(ang(e.verts[0].co),LX,LZ))<.05],cuts=2); bm.normal_update()
        oreja=lambda p:1.30<ang(p)<2.1 and p.z<.69 and abs(p.y)>.222
        bmesh.ops.delete(bm,geom=[f for f in bm.faces if not lin(f.calc_center_median()) or oreja(f.calc_center_median())],context='FACES')
        ul=bm.loops.layers.uv.active; x,y,t=CA[2]
        for v in bm.verts: k=min(1,max(0,(v.co.z-np.interp(ang(v.co),LX,LZ))/.035)); v.co+=v.normal*(.001+.013*k)
        n_=int(t*2048); mc=AT[int(y*2048):int(y*2048)+n_,int(x*2048):int(x*2048)+n_].reshape(-1,3).astype(float); lu_=mc.mean(1); tz=lu_[lu_>18]; bs=np.median(mc[(lu_>np.quantile(tz,.40))&(lu_<np.quantile(tz,.75))],0)
        gw=gh=int(.14*2048); gx,gy=.73,.85; rn=np.random.default_rng(7).random((1,gw)); me2=cv2.GaussianBlur(np.repeat(rn,gh,0),(0,0),2.2); me2=(me2-me2.mean())/me2.std(); AT[int(gy*2048):int(gy*2048)+gh,int(gx*2048):int(gx*2048)+gw]=np.clip(bs*(1+.27*me2[...,None]),0,255)
        for f in bm.faces:
            qa=[(math.atan2(l.vert.co.y,l.vert.co.z-.45)/(2*math.pi)+.5)%1 for l in f.loops]   # mechones que van de la frente hacia atras
            if max(qa)-min(qa)>.5: qa=[q_ if q_>.5 else q_+1 for q_ in qa]
            for l,q_ in zip(f.loops,qa): l[ul].uv=(gx+.004+.132*min(1,q_),1-(gy+.004+.132*max(0,min(1,(l.vert.co.x+.4)/.75))))
        bm.to_mesh(base_);bm.free(); OBJ['p2']=g_; NT.append(1000)
cv2.imwrite(f'/tmp/cz_{NOM}.png',AT)
i=bpy.data.images.load(f'/tmp/cz_{NOM}.png'); mt=bpy.data.materials.new('hd');mt.use_nodes=True;t=mt.node_tree;ti=t.nodes.new('ShaderNodeTexImage');ti.image=i;b=t.nodes['Principled BSDF'];t.links.new(ti.outputs[0],b.inputs['Base Color']);b.inputs['Metallic'].default_value=0;b.inputs['Roughness'].default_value=.8
for (k,o),n in zip(OBJ.items(),NT):
    o.name=k;o['n']=n;o.data.materials.clear();o.data.materials.append(mt)
    for p in o.data.polygons:p.use_smooth=True;p.material_index=0
for o in list(bpy.data.objects):
    if o not in OBJ.values():bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=f'/tmp/cz_{NOM}.blend'); print('CABEZA',NOM,[(k,len(o.data.polygons)) for k,o in OBJ.items()])
