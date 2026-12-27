import bpy,sys,math,json,pickle,gzip,struct,time,numpy as np
from mathutils import Matrix,Vector
sys.path.insert(0,'/home/claude/demo/valle')
SPP=int(sys.argv[1]) if len(sys.argv)>1 else 48
J=json.load(open('valle.json')); D=pickle.load(open('valle.pkl','rb')); PZ=pickle.load(open('/home/claude/demo/tres/piezas3d.pkl','rb')); rng=np.random.default_rng(3)
exec(open('mundo.py').read().split("G=.55;")[0].split("rng=np.random.default_rng(7)")[1])   # funciones de altura y roca
rng=np.random.default_rng(3)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=SPP; S.cycles.max_bounces=3; S.cycles.diffuse_bounces=2; S.cycles.use_adaptive_sampling=False
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.13,.20,.38,1); w.node_tree.nodes['Background'].inputs[1].default_value=.62
def mat(c):
    m=bpy.data.materials.new('m'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0; return m
MB=mat((.45,.42,.38)); MV=mat((.10,.13,.07)); MR=mat((.30,.28,.27))
LU=Vector((-.62,.50,.60)).normalized(); s=bpy.data.lights.new('l','SUN'); s.energy=3.0; s.color=(.60,.75,1); s.angle=.035; o=bpy.data.objects.new('l',s); o.rotation_euler=LU.to_track_quat('Z','Y').to_euler(); S.collection.objects.link(o)
LAMP=[]
def lamp(x,y,z,p,c,r=.12): 
    l=bpy.data.lights.new('p','POINT'); l.energy=p; l.color=c; l.shadow_soft_size=r; q=bpy.data.objects.new('p',l); q.location=(x,y,z); S.collection.objects.link(q); LAMP.append([round(float(v),2) for v in (x,y,z,p,*c)])
def obj(n,V,F,m,sm=False):
    me=bpy.data.meshes.new(n); me.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(map(int,f)) for f in F]); me.materials.append(m); q=bpy.data.objects.new(n,me); S.collection.objects.link(q)
    if sm: me.shade_smooth()
    return q
# ---------- cosas: todo en una sola malla de caras planas
VV=[];FF=[];CC=[];EM=[];nv=0; LLAMA=[]; RES=[]
def junta(V,F,C,M=None,em=None):
    global nv
    V=np.asarray(V,float)
    if M is not None: V=np.c_[V,np.ones(len(V))]@np.array(M).T; V=V[:,:3]
    VV.append(V); FF.extend([tuple(i+nv for i in f) for f in F]); CC.extend([tuple(c) if len(c)==4 else (*tuple(c),0) for c in C]); nv+=len(V)
def fino(V,F,C,mx=1.1):   # parte las caras grandes para que la luz quede fina
    V=[np.array(v,float) for v in V];F2=[];C2=[]
    for f,c in zip(F,C):
        if len(f)!=4: F2.append(f);C2.append(c);continue
        v=[V[i] for i in f]; a=max(np.linalg.norm(v[1]-v[0]),np.linalg.norm(v[2]-v[3])); b=max(np.linalg.norm(v[3]-v[0]),np.linalg.norm(v[2]-v[1])); na,nb=max(1,round(a/mx)),max(1,round(b/mx))
        if na*nb==1: F2.append(f);C2.append(c);continue
        k=len(V)
        for y in range(nb+1):
            for x in range(na+1): u,t=x/na,y/nb; V.append((v[0]*(1-u)+v[1]*u)*(1-t)+(v[3]*(1-u)+v[2]*u)*t)
        for y in range(nb):
            for x in range(na): q=k+y*(na+1)+x; F2.append((q,q+1,q+na+2,q+na+1));C2.append(c)
    return np.array(V),F2,C2
TREES=[];PLANTAS=[]
# ---------- piezas propias, torneadas y con curvas
def torno(pr,n,x,y,z,col,ov=1,a0=0,rui=0,incl=(0,0)):   # pr: (radio, altura)
    V=[];F=[];C=[];m=len(pr); c0=np.array(col[0] if isinstance(col[0],(tuple,list)) else col)
    for j,(r,h) in enumerate(pr):
        for i in range(n): t=a0+2*math.pi*i/n; q=r*(1+rui*(rng.random()-.5)); V.append((x+math.cos(t)*q+incl[0]*h,y+math.sin(t)*q*ov+incl[1]*h,z+h))
    for j in range(m-1):
        cc=np.array(col[j]) if isinstance(col[0],(tuple,list)) else c0
        for i in range(n): k=(i+1)%n; F.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i)); C.append(tuple(cc*rng.uniform(.94,1.06)))
    F.append(tuple(range((m-1)*n,m*n))); C.append(tuple(np.array(col[-1]) if isinstance(col[0],(tuple,list)) else c0)); junta(V,F,C)
def tubo(ps,rs,n,col,es=1):   # tubo por una curva
    ps=[np.array(p,float) for p in ps];V=[];F=[];C=[]
    for j,p in enumerate(ps):
        d=ps[min(j+1,len(ps)-1)]-ps[max(j-1,0)]; d/=np.linalg.norm(d); u=np.cross(d,(0,0,1) if abs(d[2])<.9 else (1,0,0)); u/=np.linalg.norm(u); w=np.cross(d,u)
        for i in range(n): t=2*math.pi*i/n; V.append(p+(u*math.cos(t)+w*math.sin(t)*es)*rs[j])
    for j in range(len(ps)-1):
        for i in range(n): k=(i+1)%n; F.append((j*n+i,(j+1)*n+i,(j+1)*n+k,j*n+k)[::-1]); C.append(tuple(np.array(col)*rng.uniform(.93,1.07)))
    F.append(tuple(range((len(ps)-1)*n,len(ps)*n)));C.append(col); junta(V,F,C)
def hongo(x,y,z,a,e):
    for k in range(int(rng.integers(3,6))):
        s=e*[1.0,.62,.45,.55,.34][k]*rng.uniform(.8,1.2); q=a+k*1.9; d=0 if k==0 else .42*e*rng.uniform(.8,1.3); X,Y=x+math.cos(q)*d,y+math.sin(q)*d; h=s*rng.uniform(.75,1.15); inc=(rng.uniform(-.12,.12),rng.uniform(-.12,.12)); R=s*rng.uniform(.40,.52)
        torno([(s*.11,-.1),(s*.085,h*.3),(s*.07,h*.7),(s*.075,h)],14,X,Y,z,(.42,.40,.36),incl=inc)
        pr=[(s*.07,h-.02*s),(R*.80,h-.015*s),(R,h+.0*s)]+[(R*math.cos(t),h+.02*s+R*.72*math.sin(t)) for t in np.linspace(.1,1.42,9)]
        torno(pr,26,X,Y,z,[(.25,.75,.95),(.30,.85,1.0)]+[(.10+.10*(j%3==0),.30+.08*j/9,.44+.1*j/9) for j in range(10)],incl=inc); 
    lamp(x,y,z+.45*e,44*e*e,(.22,.68,1),.2); RES.append([x,y,z+.6*e,1.5*e,.2,.6,1])
CR={'cri_azul':(.16,.55,1),'cri_morado':(.52,.22,1),'cri_rojo':(1,.26,.07)}
def cristal(n):
    def f_(x,y,z,a,e):
        for k in range(9):
            s=e*(.95 if k==0 else rng.uniform(.28,.72)); t=a+k*2.4; el=0.12 if k==0 else rng.uniform(.35,.95); d=np.array((math.cos(t)*math.sin(el),math.sin(t)*math.sin(el),math.cos(el))); p=np.array((x,y,z-.12))+np.array((math.cos(t),math.sin(t),0))*(0 if k==0 else .20*e); r=s*rng.uniform(.13,.18); u=np.cross(d,(0,1,0));u/=np.linalg.norm(u);w=np.cross(d,u);V=[];F=[]
            off=rng.uniform(-.25,.25,2)*r
            for h,q in((0,.8),(s*.78,1.0)): V+=[p+d*h+(u*math.cos(i*math.pi/3)+w*math.sin(i*math.pi/3))*r*q for i in range(6)]
            V.append(p+d*s*1.12+u*off[0]+w*off[1]); F=[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)]+[(6+i,6+(i+1)%6,12) for i in range(6)]
            junta(V,F,[(CR[n][0],CR[n][1],CR[n][2],9)]*12)
        lamp(x,y,z+.9*e,70*e*e,CR[n],.35); RES.append([x,y,z+.55*e,2.3*e,*CR[n]])
    return f_
def costillar(x,y,z,a,e):
    H=(.78,.72,.60); M=lambda p:(x+(math.cos(a)*p[0]-math.sin(a)*p[1])*e,y+(math.sin(a)*p[0]+math.cos(a)*p[1])*e,z+p[2]*e)
    tubo([M((0,-1.5+k*.375,.95+.35*math.sin(k/8*math.pi)-.12*k/8)) for k in range(9)],[.05+.05*math.sin(k/8*math.pi)*e for k in range(9)],9,H)
    for k in range(6):
        yy=-1.0+k*.38; R=.62+.28*math.sin((k+.7)/6*math.pi); top=1.05+.3*math.sin((k+1)/7*math.pi)
        for s in(-1,1): tubo([M((s*R*math.sin(t)*1.1,yy+.10*t*t*.4,top-R*(1-math.cos(t))*.78)) for t in np.linspace(0,2.35 if k%4 else 1.7,9)],[.050*e*(1-.65*j/8) for j in range(9)],8,H)
    # craneo
    p=M((0,1.75,.30)); torno([(.05*e,-.28*e),(.17*e,-.22*e),(.26*e,-.05*e),(.30*e,.12*e),(.25*e,.27*e),(.13*e,.35*e),(.02*e,.37*e)],16,*p,H,1.18,a)
    for s in(-1,1): q=M((s*.12,1.75+.29,.34)); torno([(.02*e,-.07*e),(.075*e,-.03*e),(.08*e,.02*e),(.05*e,.06*e),(.01*e,.07*e)],10,*q,(.03,.025,.02))
def columna(rota):
    def f_(x,y,z,a,e):
        h=(1.5+rng.random()*.6 if rota else 3.3)*e/1.25; G_=(.36,.35,.33); torno([(.72,-.3),(.72,.12),(.66,.16),(.66,.26),(.56,.34)],24,x,y,z,G_)
        V=[];F=[];C=[];n=32;m=9
        for j in range(m):
            u=j/(m-1)
            for i in range(n): t=2*math.pi*i/n; r=(.47-.07*u)*(1-.07*(i%2)); V.append((x+math.cos(t)*r,y+math.sin(t)*r,z+.34+h*u*(1-(.22*(1+math.sin(t*2+x))*(rota)*(j==m-1)))))
        for j in range(m-1):
            for i in range(n): k=(i+1)%n; F.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i));C.append(tuple(np.array(G_)*rng.uniform(.93,1.07)))
        F.append(tuple(range((m-1)*n,m*n)));C.append(G_);junta(V,F,C)
        if not rota: torno([(.42,0),(.58,.16),(.62,.22),(.62,.36)],24,x,y,z+.34+h,G_)
    return f_
PROP={'seta1':hongo,'huesosg':costillar,'col_gris':columna(0),'colr_gris':columna(1),**{k:cristal(k) for k in CR}}
SAL={'pino0','pino1','pino2','roble0','roble1','roble2'}
for n,x,y,z,a,e in J['COS']:
    if n in SAL: TREES.append([0 if n[0]=='p' else 1,x,y,z,a,e]); continue
    if n[:3] in('arb','hel','mat','flo'): PLANTAS.append([{'a':0,'h':1,'m':1,'f':2}[n[0]],x,y,z,a,e]); continue
    if n in('estatua','obelisco','runap','huesos','monton'): continue
    if n in PROP: PROP[n](x,y,z,a,e); continue
    n={'banco':'banco_'}.get(n,n)
    if n not in PZ: print('falta',n); continue
    V,F,C,L,_=PZ[n]; M=Matrix.Translation((x,y,z))@Matrix.Rotation(a,4,'Z')@Matrix.Scale(e,4)
    if n=='trono' or n in('fuente',): pass
    junta(V,F,[tuple(c)[:3] for c in C],M)
    casa=n.split('_')[0] in('valdoria','lirien') and '_' in n
    for q in(L or []):
        p=M@Vector(q[:3]); r=q[3]*e; c=q[4]
        if n[:3]=='cri': lamp(p.x,p.y,p.z+.3,r*r*9,c,.3); RES.append([p.x,p.y,p.z,r*.5,*c]); continue
        if n in('brasero','fogata'): lamp(p.x,p.y,p.z+.25,520 if y>100 else 330,(1,.48,.16),.15); LLAMA.append([p.x,p.y,p.z-.62*e if n=='brasero' else z+.15,.75*e,1.25*e]); continue
        if n[:4]=='faro': lamp(p.x,p.y,p.z,150,(1,.62,.28),.1); RES.append([p.x,p.y,p.z,1.7,1,.62,.28]); continue
        if casa:
            if q[1]<.3 : lamp(p.x,p.y,p.z,r*r*4.5,(1,.58,.24),.12)
            continue
        lamp(p.x,p.y,p.z,r*r*5,c,.12)
# puente de tablas
bx,by=D['PUE']; hb=float(Hsu(bx,60))*.35-.35; dk=lambda y: .95+.55*(1-((y-by)/5.4)**2)+hb
def caja(p,a,b,c,ax,ay,az,col):   # centro, medidas, ejes; canto un poco irregular
    P=[]; 
    for sz in(-1,1):
        for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1)): P.append(np.array(p)+np.array(ax)*sx*a*rng.uniform(.96,1.02)+np.array(ay)*sy*b*rng.uniform(.95,1.03)+np.array(az)*sz*c*rng.uniform(.9,1.05))
    F=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]; V,F,C=fino(P,F,[tuple(np.array(col)*rng.uniform(.85,1.15)) for _ in F]); junta(V,F,C)
W=(.21,.135,.08); y=by-5.5
while y<by+5.5:
    t=math.atan((dk(y+.1)-dk(y-.1))/.2); r=rng.normal(0,.012); caja((bx+rng.uniform(-.05,.05),y,dk(y)-.06),2.12*rng.uniform(.97,1.03),.13,.045,(math.cos(r),math.sin(r),0),(-math.sin(r)*math.cos(t),math.cos(t),math.sin(t)),(0,-math.sin(t),math.cos(t)),np.array(W)*rng.uniform(.7,1.35)); y+=.285
for s_ in(-1,1):
    X=bx+s_*2.0; ys=np.linspace(by-5.5,by+5.5,7)
    for q in ys: caja((X,q,dk(q)+.35),.085,.085,.78,(1,0,0),(0,1,0),(0,0,1),W)
    for A,B in zip(ys[:-1],ys[1:]):
        for h in(.55,1.02): p,q=np.array((X,A,dk(A)+h)),np.array((X,B,dk(B)+h)); d=q-p; l=np.linalg.norm(d); d/=l; caja((p+q)/2,l/2+.06,.055,.065,d,(1,0,0),np.cross(d,(1,0,0)),np.array(W)*1.1)
    caja((bx+s_*1.6,by,by*0+dk(by)-.35-.12),5.6,.13,.13,(0,1,0),(1,0,0),(0,0,1),np.array(W)*.8)
for s_ in(-1,1): torno([(1.32,-.5),(1.32,.22),(1.20,.28),(1.05,.34),(1.0,.80),(1.12,.88),(1.12,1.0)],28,s_*7.4,96.2,float(Hsu(s_*7.4,96.2)),(.34,.33,.31))
# el cofre va aparte en vivo
CV,CF,CCo,_,_=PZ['cofre']
V=np.concatenate(VV); print('caras',len(FF),'verts',len(V))
sys.path.insert(0,'/home/claude/demo/tercera'); from copla import separa
V0=V; MVs=separa(V,FF,None,range(len(FF)))
P=[];F2=[];k=0
for i,f in enumerate(FF):
    p=V[list(f)]; p=p+MVs[i] if i in MVs else p; P.append(p); F2.append(tuple(range(k,k+len(f)))); k+=len(f)
P=np.concatenate(P); oc=obj('cosas',P,F2,MB)
# ---------- piedras: esferas deformadas con ruido, lisas
import bmesh
def piedra(sd,ex=(1,.85,.7),sub=3,am=.32):
    b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=sub,radius=1); v=np.array([q.co[:] for q in b.verts]); f=np.array([[q.index for q in t.verts] for t in b.faces]); b.free()
    # planos de corte: roca partida, no bola
    r=np.random.default_rng(sd); 
    for _ in range(9): n=r.normal(size=3); n/=np.linalg.norm(n); h=r.uniform(.55,.82); d=v@n; v=v-np.maximum(d-h,0)[:,None]*n*.93
    v=v*(1+am*.42*fbm(v[:,0]*1.7+sd,v[:,1]*1.7,v[:,2]*1.7,s=sd,o=4))[:,None]; return v*np.array(ex),f
SP=[piedra(1),piedra(2,(1.1,.8,.62)),piedra(3,(.9,1,.85))]; PV=[];PF=[];n_=0;PM=[]
def ponp(v,f,x,y,z,a,e,m=0):
    global n_
    c,s_=math.cos(a),math.sin(a); q=v*e; PV.append(np.c_[q[:,0]*c-q[:,1]*s_+x,q[:,0]*s_+q[:,1]*c+y,q[:,2]+z]); PF.append(f+n_); n_+=len(v); PM.append(np.full(len(v),m))
chica=[piedra(k+1,((1,.85,.7),(1.1,.8,.62),(.9,1,.85))[k],2) for k in range(3)]
for x,y,z,a,e,k in J['PED']: ponp(*(SP[k] if e>1.0 else chica[k]),x,y,z,a,e)
ox,oy=J['COFRE']
for k in range(7):
    t=2*math.pi*k/7+.3; x,y=ox+5.2*math.cos(t),oy+5.2*math.sin(t); h=[2.3,1.5,1.9,2.4,1.3,2.0,1.7][k]; v,f=piedra(20+k,(.62,.36,h),3,.22); v=v+np.array([0,0,1])*0; v[:,0]+=v[:,2]*.06*(-1)**k; ponp(v,f,x,y,float(Hsu(x,y))+h*.55,t+math.pi/2,1)
v,f=piedra(40,(1.15,.85,.38),3,.15); ponp(v,f,ox,oy,float(Hsu(ox,oy))-.02,.3,1)
for k in range(46):   # escombros de la cueva pegados a las paredes
    for _ in range(60):
        y=rng.uniform(108,184); x=rng.uniform(-20,20); d=float(aire(np.array(x),np.array(y),np.array(float(suelo_cue(x,y))+.5)))
        if -1.5<d<-.35: ponp(*SP[k%3],x,y,float(suelo_cue(x,y))-.1,rng.uniform(0,6),float(rng.uniform(.35,.95)),1); break
# estatuas de guerrero: el modelo del juego en piedra
def estatua(gl,x,y,a,e,ped=.7):
    a0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=gl); nu=[q for q in bpy.data.objects if q not in a0]; S.frame_set(1); dg=bpy.context.evaluated_depsgraph_get(); z=float(Hsu(x,y))
    for q in nu:
        if q.type!='MESH' or len(q.data.vertices)<200: continue
        m=q.modifiers.new('d','DECIMATE'); T_=sum(len(p.vertices)-2 for p in q.data.polygons); m.ratio=min(1,9000/T_); dg=bpy.context.evaluated_depsgraph_get(); ev=q.evaluated_get(dg); me=ev.to_mesh(); me.calc_loop_triangles(); v=np.array([(ev.matrix_world@p.co)[:] for p in me.vertices]); f=np.array([t.vertices[:] for t in me.loop_triangles])
        # soldar vertices repetidos
        k,ix,inv=np.unique(np.round(v,4),axis=0,return_index=True,return_inverse=True); v=v[ix]; f=inv.ravel()[f]; f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]; h=np.ptp(v[:,2]); v=(v-[v[:,0].mean(),v[:,1].mean(),v[:,2].min()])*e/h; print('estatua',len(v),len(f)); ponp(v,f,x,y,z+.98,a,1,2)
    for q in nu: bpy.data.objects.remove(q)

for s_ in(-1,1): estatua('out/Caballero.glb',s_*7.4,96.2,0 if s_ else 0,3.6)
PV=np.concatenate(PV);PF=np.concatenate(PF);PM=np.concatenate(PM); print('piedras',len(PV),len(PF))
op=obj('piedras',PV,PF,MR,True)
orr=obj('roca',D['V'],D['F'],MR,True); ot=obj('terreno',D['TV'],D['TF'],MV,True)
# ---------- sombras de arboles: conos sueltos
v=[];f=[];
for t,x,y,z,a,e in TREES:
    if t==0:
        H_=6.4*e
        for q in range(4):
            r=(1.75-.38*q)*e*.8; z0=z+H_*(.13+.2*q); k=len(v); v+=[(x+r*math.cos(i*1.257+q+a),y+r*math.sin(i*1.257+q+a),z0) for i in range(5)]+[(x,y,z0+H_*.27)]; f+=[(k+i,k+(i+1)%5,k+5) for i in range(5)]
    else:
        for q in range(9): r=.75*e; c=np.array([x+rng.uniform(-1.3,1.3)*e,y+rng.uniform(-1.3,1.3)*e,z+rng.uniform(2.6,4.6)*e]); k=len(v); u=rng.normal(size=(4,3)); v+=[tuple(c+r*q_/np.linalg.norm(q_)) for q_ in u]; f+=[(k,k+1,k+2),(k,k+2,k+3)]
obj('arboles',v,f,MV)
# lava, rayo de luna y cristales
for a,b,r in J['LAVA']: 
    z=float(suelo_cue(a,b))
    for q in range(5): t=q*1.257; lamp(a+math.cos(t)*r*.55,b+math.sin(t)*r*.55,z+1.3,260*r/3.5,(1,.30,.07),.8)
tx,ty=J['TIRO']; l=bpy.data.lights.new('s','SPOT'); l.energy=26000; l.color=(.62,.78,1); l.spot_size=.36; l.spot_blend=.5; l.shadow_soft_size=.5; q=bpy.data.objects.new('s',l); q.location=(tx+1.6,ty+.8,17); q.rotation_euler=(Vector((tx+1.6,ty+.8,17))-Vector((tx-1,ty-2,-4))).to_track_quat('Z','Y').to_euler(); S.collection.objects.link(q)
for x,y,z in((0,122,5.2),(0,103,4.0),(-1,163,6.5),(1,142,2.5)): lamp(x,y,z,280 if y<150 else 420,(.55,.62,1),1.2)   # aire azulado para que la cueva se lea
ZL=float(Hsu(ox,oy)); lamp(ox,oy,ZL+1.6,160,(.45,.8,1),.4)
# ---------- hornear
t0=time.time(); bk=S.render.bake; bk.use_pass_color=False; bk.use_pass_direct=True; bk.use_pass_indirect=True; bk.margin=0
def horv(o,spp):
    S.cycles.samples=spp; me=o.data; ca=me.color_attributes.new('lu','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=ca
    for q in S.objects: q.select_set(False)
    o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type='DIFFUSE',target='VERTEX_COLORS'); a=np.zeros(len(me.loops)*4,np.float32); ca.data.foreach_get('color',a); print(o.name,'horneado',round(time.time()-t0)); sys.stdout.flush(); return a.reshape(-1,4)[:,:3]
Lc=horv(oc,SPP)
# caras que miran al reves: se voltean y se hornean aparte
ma=[i for i,f in enumerate(F2) if Lc[f[0]:f[-1]+1].max()<.004 and not(CC[i][3]>8 or CC[i][0]>.95)]; ms=set(ma); print('al reves',len(ma))
bpy.data.objects.remove(oc); oc=obj('cosas1',P,[f for i,f in enumerate(F2) if i not in ms],MB); o2=obj('cosas2',P,[F2[i][::-1] for i in ma],MB); L2=horv(o2,SPP); k=0
for i in ma:
    f=F2[i]; Lc[f[0]:f[-1]+1]=L2[k:k+len(f)][::-1]; k+=len(f)
def porv(o,L,n): li=np.zeros(len(o.data.loops),np.int32); o.data.loops.foreach_get('vertex_index',li); a=np.zeros((n,3)); c=np.zeros(n); np.add.at(a,li,L); np.add.at(c,li,1); nn=np.zeros(n*3,np.float32); o.data.vertices.foreach_get('normal',nn); return a/np.maximum(c,1)[:,None],nn.reshape(-1,3)
Lp,Np=porv(op,horv(op,max(12,SPP//3)),len(PV)); Lr,Nr=porv(orr,horv(orr,max(12,SPP//3)),len(D['V']))
# terreno a imagen
TW,TH=1040,1470; me=ot.data; uv=me.uv_layers.new(name='u'); li=np.zeros(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',li); q=D['TV'][li]; uv.data.foreach_set('uv',np.stack([(q[:,0]+52)/104,(q[:,1]+40)/147],1).astype(np.float32).ravel())
im=bpy.data.images.new('t',TW,TH,float_buffer=True); nt=MV.node_tree; no=nt.nodes.new('ShaderNodeTexImage'); no.image=im; nt.nodes.active=no; S.cycles.samples=max(16,int(SPP*1.6))
for q in S.objects: q.select_set(False)
ot.select_set(True); bpy.context.view_layer.objects.active=ot; bpy.ops.object.bake(type='DIFFUSE',target='IMAGE_TEXTURES'); a=np.zeros(TW*TH*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(TH,TW,4)[...,:3]; print('terreno horneado',round(time.time()-t0))
_,Nt=porv(ot,np.zeros((len(li),3)),len(D['TV']))
pickle.dump(dict(P=P,F=F2,C=np.array(CC),Lc=Lc,PV=PV,PF=PF,PM=PM,Lp=Lp,Np=Np,Lr=Lr,Nr=Nr,Lt=a,Nt=Nt,TREES=TREES,PLANTAS=PLANTAS,LAMP=LAMP,LLAMA=LLAMA,RES=RES,CV=CV,CF=CF,CCo=CCo),open('luz.pkl','wb')); print('listo')
