# saca cada pieza del mundo en 3D (con espalda, interior y techo aparte) y le hornea su sombra. uso: python3 saca3d.py -- N total [filtro]
import re,sys,os
K='/home/claude/demo/kit/todo.py'; s=open(K).read()
def rep(a,b,n=1):
    global s
    assert a in s,a[:60]; s=s.replace(a,b,n)
# cajas sin bisel: la mitad de caras
rep("""    v=[M@Vector((x,y,h0)) for x,y in poly]+[M@Vector((x,y,h1-ch)) for x,y in poly]+[M@Vector((x,y,h1)) for x,y in ins]
    f=[tuple(range(n))[::-1],tuple(range(2*n,3*n))]
    for i in range(n):
        j=(i+1)%n; f+=[(i,j,n+j,n+i),(n+i,n+j,2*n+j,2*n+i)]
    add(v,f,c)""","""    v=[M@Vector((x,y,h0)) for x,y in poly]+[M@Vector((x,y,h1)) for x,y in poly]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    add(v,f,c)""")
rep("    moble(rol,x0,x1,y0,y1,hw)\n    vs=","    _q0=len(F); moble(rol,x0,x1,y0,y1,hw); INR.append((_q0,len(F)))\n    vs=")
rep("    for xx in(x0,x1):\n        s=1 if xx==x0 else -1","    espalda_(x0,x1,y0,y1,w,hw,st,wd)\n    for xx in(x0,x1):\n        s=1 if xx==x0 else -1")
rep("    techo(st,x0-(.26 if pisos==2 else 0),x1+(.26 if pisos==2 else 0),y0-(.3 if pisos==2 else 0),y1,hw,ri)","    techo(st,x0-(.26 if pisos==2 else 0),x1+(.26 if pisos==2 else 0),y0-(.3 if pisos==2 else 0),y1,hw,ri); fronton_(st,x0-(.26 if pisos==2 else 0),x1+(.26 if pisos==2 else 0),y1,hw,ri)")
rep("def edificio(est","""INR=[]
def espalda_(x0,x1,y0,y1,w,hw,st,wd):
    rs=random.getstate(); random.seed(int(w*100)+7); vb=[0.0] if w<5 else [-w*.25,w*.25] if w<9 else [-w*.33,0,w*.33]; newgrp()
    muro_(w,hw,plane((x1,y1-.02,0),(-1,0,0),(0,0,1)),[(w/2+a-.3,w/2+a+.3,.95,1.65) for a in vb],st)
    for xx in(x0,x1): newgrp(); beam((xx,y1+.03,0),(xx,y1+.03,hw+.05),.26,.26,col(wd) if st['m'][0]!='p' else col(tuple(q*1.2 for q in st['m'][1])))
    for a in vb:
        newgrp(); box(a-.3,a+.3,y1-.03,y1+.05,.95,1.65,(1,.50,.15),0,.005)
        for s in(-1,1): beam((a+s*.32,y1+.12,.9),(a+s*.32,y1+.12,1.7),.09,.13,col(wd))
        for z in(.92,1.68): beam((a-.38,y1+.12,z),(a+.38,y1+.12,z),.1,.14,col(wd))
        beam((a,y1+.1,.95),(a,y1+.1,1.65),.045,.05,DWOOD); beam((a-.3,y1+.1,1.3),(a+.3,y1+.1,1.3),.045,.05,DWOOD)
    random.setstate(rs)
def fronton_(st,x0,x1,y1,hw,ri):
    if st['t'][0]!='g': return
    rs=random.getstate(); random.seed(5); w=x1-x0; xm=(x0+x1)/2; wd=st['w']; newgrp(); prism([(0,0),(w,0),(w/2,ri)],-.05,.05,st['y'],plane((x1,y1+.02,hw),(-1,0,0),(0,0,1)),.0)
    beam((x0-.18,y1+.12,hw),(x1+.18,y1+.12,hw),.2,.22,col(wd)); beam((xm,y1+.12,hw),(xm,y1+.12,hw+ri-.1),.15,.17,col(wd)); beam((x0+w*.2,y1+.11,hw+ri*.38),(x1-w*.2,y1+.11,hw+ri*.38),.15,.15,col(wd)); oh=.42; ux=(w/2)/math.hypot(w/2,ri); uz=ri/math.hypot(w/2,ri)
    for s in(-1,1): beam((xm+s*w*.30,y1+.1,hw+.05),(xm+s*.06,y1+.1,hw+ri*.36),.12,.12,col(wd)); beam((xm+s*(w/2+.4*ux),y1+oh+.05,hw-.4*uz+.02),(xm,y1+oh+.05,hw+ri+.03),.1,.24,col(wd))
    random.setstate(rs)
def edificio(est""")
i=s.rindex("t0=time.time(); LI="); s=s[:i]
s=s.replace("os.path.dirname(os.path.abspath(__file__))","'/tmp/tres3d'").replace("S.cycles.device='GPU'","S.cycles.device='CPU'")
s+=r'''
sys.path.insert(0,'/home/claude/demo/tercera'); from copla import separa
import gzip,re
DST='/home/claude/demo/tres/p3/'; os.makedirs(DST,exist_ok=True)
sys.argv_=sys.argv
def sube_c(n):
    # bajo tierra los muros suben hasta perderse en lo oscuro
    q=CAJ[0]; zt=max(v[2] for v in Vx); c0=np.median(np.array([tuple(c)[:3] for c in FC]),0); a,b,c,d=q; z=zt*.62;k=0
    while z<5.0:
        h=.62; m=max(1,round((b-a)/.8)); w=(b-a)/m; o=.0 if n[0]=='m' else U(-.05,.05)
        for i in range(m): newgrp(); e=U(0,.05) if n[0]=='m' else U(-.03,.13); box(a+i*w-e*.4,a+(i+1)*w+e*.4,c-e,d+e,z+.01,z+h-.01,tuple(max(0,x*U(.8,1.15)*(1-.06*k)) for x in c0),.0 if n[0]=='m' else .05)
        z+=h;k+=1
def geo(n,vacia=False):
    random.seed(int(hashlib.md5(n.encode()).hexdigest()[:8],16)); limpia(); RO.clear(); INR.clear(); borra()
    if vacia: sys.argv.append('vacia')
    try: PZ[n]()
    finally:
        if vacia: sys.argv.remove('vacia')
    if n[:3] in('cv_','mz_'): sube_c(n)
    V=np.array([tuple(q) for q in Vx],np.float64); Fs=[tuple(f) for f in F]; C=np.array([tuple(c)[:3] for c in FC],np.float64); casa=n in CASAS_; g=np.zeros(len(Fs),np.uint8)
    if casa:
        for a,b in RO: g[a:b]=2
        cen=np.array([V[list(f)].mean(0) for f in Fs]); r=((cen[:,1]<.32)&(cen[:,2]>.86)&((np.abs(cen[:,0])<6.3) if n in('valdoria_cas','lirien_cas','edrath_cas') else (np.abs(cen[:,0])<5.75) if n=='darzahir_cas' else (np.abs(cen[:,0])<6.0) if n=='skarnheim_cas' else True))
        g[r&(g==0)]=3   # fachada de arriba: se quita junto con el techo solo si la camara mira de frente
        for a,b in INR: g[a:b]=1
    return V,Fs,C,g
PISO0=[1]
def parte(V,Fs,C,g,mx=1.15):
    V=[tuple(v) for v in V]; F2=[];C2=[];G2=[];MID={}
    def tri(a,b,c,k,q,d=0):
        A,B,D=(np.array(V[i]) for i in(a,b,c)); L=[np.linalg.norm(A-B),np.linalg.norm(B-D),np.linalg.norm(D-A)]; m=max(L)
        if m<mx*1.25 or d>5: F2.append((a,b,c));C2.append(k);G2.append(q);return
        i=L.index(m); p,r,t=((a,b,c),(b,c,a),(c,a,b))[i]; key=(min(p,r),max(p,r)); j=MID.get(key)
        if j is None: j=MID[key]=len(V); V.append(tuple((np.array(V[p])+np.array(V[r]))/2))
        tri(p,j,t,k,q,d+1); tri(j,r,t,k,q,d+1)
    for f,k,q in zip(Fs,C,g):
        v=[np.array(V[i]) for i in f]
        if PISO0[0] and max(x[2] for x in v)<.004: continue
        if len(f)==4:
            a,b=max(np.linalg.norm(v[1]-v[0]),np.linalg.norm(v[2]-v[3])),max(np.linalg.norm(v[3]-v[0]),np.linalg.norm(v[2]-v[1])); na,nb=max(1,round(a/mx)),max(1,round(b/mx))
            if na*nb==1: F2.append(f);C2.append(k);G2.append(q);continue
            I=[[0]*(na+1) for _ in range(nb+1)]
            for y in range(nb+1):
                for x in range(na+1):
                    if x in(0,na) and y in(0,nb): I[y][x]=f[{(0,0):0,(1,0):1,(1,1):2,(0,1):3}[(x//na,y//nb)]];continue
                    u,w=x/na,y/nb; I[y][x]=len(V); V.append(tuple((v[0]*(1-u)+v[1]*u)*(1-w)+(v[3]*(1-u)+v[2]*u)*w))
            for y in range(nb):
                for x in range(na): F2.append((I[y][x],I[y][x+1],I[y+1][x+1],I[y+1][x]));C2.append(k);G2.append(q)
        elif max(np.linalg.norm(p-q_) for p in v for q_ in v[:3])<mx*1.3: F2.append(f);C2.append(k);G2.append(q)
        else:
            for t in range(1,len(f)-1): tri(f[0],f[t],f[t+1],k,q)
    return np.array(V),F2,np.array(C2),np.array(G2)
wm=bpy.data.materials.new('blanco'); wm.use_nodes=True; b_=wm.node_tree.nodes['Principled BSDF']; b_.inputs['Base Color'].default_value=(.55,.55,.55,1); b_.inputs['Roughness'].default_value=1; b_.inputs['Specular IOR Level'].default_value=0
s.energy=1.35; s.angle=.03; so.rotation_euler=(math.radians(38),0,math.radians(-42)); so.hide_render=False; bg.inputs[0].default_value=(.10,.17,.34,1); bg.inputs[1].default_value=.75
def hornea(V,Fs):
    borra(); me=bpy.data.meshes.new('p'); me.from_pydata([tuple(v) for v in V],[],Fs); o=bpy.data.objects.new('p',me); S.collection.objects.link(o); me.materials.append(wm); ca=me.color_attributes.new('luz','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=ca
    if len(me.polygons)!=len(Fs): raise Exception('caras %d %d'%(len(me.polygons),len(Fs)))
    p=bpy.data.meshes.new('s'); p.from_pydata([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[],[(0,1,2,3)]); p.materials.append(wm); S.collection.objects.link(bpy.data.objects.new('s',p))
    S.cycles.samples=SMP; S.cycles.max_bounces=2; S.cycles.device='CPU'; S.render.bake.target='VERTEX_COLORS'; S.render.bake.use_pass_direct=S.render.bake.use_pass_indirect=True; S.render.bake.use_pass_color=False
    bpy.context.view_layer.objects.active=o; [q.select_set(False) for q in S.objects]; o.select_set(True); bpy.ops.object.bake(type='DIFFUSE'); L=np.zeros(len(me.loops)*4,np.float32); ca.data.foreach_get('color',L); return L.reshape(-1,4)[:,:3]
def empaca(V,Fs,C,L,mov):
    off=np.cumsum([0]+[len(f) for f in Fs]); out=[]
    def bloque(ids):
        P=[];Q=[];A=[];I=[];n0=0
        for i in ids:
            f=Fs[i]; m=len(f); p=V[list(f)]+(mov[i] if i in mov else 0); l=L[off[i]:off[i+1]].mean(1); c=C[i]; e=c.max()>.97 and c.min()<.75
            gm=np.median(l); l=np.where(l<.12*gm,gm*.35,l)
            P.append(p); A.append(l); Q.append(np.tile(np.r_[np.sqrt(np.clip(c,0,1))*255,255*e],(m,1)))
            for t in range(1,m-1): I+=[n0,n0+t,n0+t+1]
            n0+=m
        if not P: return None
        P=np.concatenate(P); A=np.concatenate(A); Q=np.concatenate(Q).round().astype(np.uint8); ps=np.zeros((len(P),4),np.int16); ps[:,:3]=np.round(P*1000).clip(-32767,32767) if np.abs(P).max()<32 else np.round(P*1000/ESC(P)); ps[:,3]=np.round(np.sqrt(np.clip(A/1.2,0,1))*32767)
        big=len(P)>65535; I=np.array(I,np.uint32 if big else np.uint16); return ps,Q,I,ESC(P)
    return bloque
ESC=lambda P: max(1,math.ceil(np.abs(P).max()/32))
N0,NT=int(A_[2]),int(A_[3]); FIL=A_[4] if len(A_)>4 else ''; LI=[n for n in PZ if not FIL or re.search(FIL,n)][N0::NT]; J=json.load(open('/home/claude/o-nlycrash.github.io/cenizas/m/piezas.json')); t0=time.time(); tot=0; DESDE=float(os.environ.get('DESDE','0'))
def hecho(n,V,Fs,C,g,sub):
    V,Fs,C,g=parte(V,Fs,C,g,.62 if n in CASAS_ and not sub else 1.15); L=hornea(V,Fs); mov=separa(V,Fs,C,range(len(Fs))); B=empaca(V,Fs,C,L,mov); hd={'r':[]}; bl=b''
    for k in range(4):
        q=B([i for i in range(len(Fs)) if g[i]==k and (not sub or k==1)])
        if q is None: hd['r'].append(0); continue
        ps,Q,I,e=q; a=ps.tobytes()+Q.tobytes()+I.tobytes(); a+=b'\0'*(-len(a)%4); hd['r'].append([len(ps),len(I),len(bl),I.dtype.itemsize,e]); bl+=a
    h=json.dumps(hd).encode(); h+=b' '*(-len(h)%4); open(DST+n+sub+'.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+bl,9)); return sum(len(f)-2 for f in Fs)
import builtins; pr=builtins.print
for i,n in enumerate(LI):
    try:
        if n not in J: pr('sin ficha',n); continue
        if os.path.exists(DST+n+'.bin') and os.path.getmtime(DST+n+'.bin')>DESDE: continue
        builtins.print=lambda*a,**k:0
        V,Fs,C,g=geo(n); tr=hecho(n,V,Fs,C,g,'')
        if J[n].get('v'):
            V,Fs,C,g=geo(n,True); k=[i for i in range(len(Fs)) if g[i]==1]
            if k: hecho(n,V,Fs,C,g,'_v')
        builtins.print=pr; tot+=tr
        if i%20==0: pr(i,len(LI),n,tr,'%.0fs'%(time.time()-t0),flush=True)
    except Exception as e:
        builtins.print=pr; import traceback; pr('ERR',n,traceback.format_exc()[-500:],flush=True)
pr('FIN',N0,len(LI),tot,'%.0fs'%(time.time()-t0),flush=True)
'''
open('/tmp/_s3.py','w').write(s)
