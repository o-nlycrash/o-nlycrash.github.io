# saca una zona vieja entera en 3D, en pedazos de 14 m, con interior y techo de cada casa aparte. uso: python3 zonas3d.py NOMBRE muestras
import sys,os,re,json,math,random,time,struct,gzip
import numpy as np
NOM,SMP_=sys.argv[1],int(sys.argv[2]); D='/home/claude/demo/'
FU={'pueblo':'pueblo','cripta':'s/cripta1.py','cripta2':'s/cripta2.py','bosque':'s/bosque.py','puerto':'s/puerto.py','alc':'alc/alcantarilla.py'}
MU=json.load(open('/home/claude/o-nlycrash.github.io/cenizas/mundo.json'))
if NOM=='pueblo':
    e=open(D+'trailer/pue/exp.py').read().split('\n'); s=open(D+'psala/sala.py').read().split('\n')
    e=e[:1065]+[s[1063]]+e[1065:1068]+s[1067:1100]+e[1068:]; src='\n'.join(e)
else: src=open(D+FU[NOM]).read()
i=src.index("bpy.ops.wm.read_factory_settings(use_empty=True)"); src=src[:i]
P_=re.compile(r"    v=\[M@Vector\(\(x,y,h0\)\) for x,y in poly\]\+\[M@Vector\(\(x,y,h1-ch\)\) for x,y in poly\].*?\n    add\(v,f,c\)",re.S); assert P_.search(src)
src=P_.sub("    v=[M@Vector((x,y,h0)) for x,y in poly]+[M@Vector((x,y,h1)) for x,y in poly]\n    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]\n    add(v,f,c)",src,1)
os.makedirs('/tmp/z_'+NOM,exist_ok=True); sys.argv=['x','24','104','n0','/tmp/z_'+NOM]
if NOM=='alc': sys.argv=['x','--','24','104','n0','/tmp/z_'+NOM] if "if '--'" in src else sys.argv
G={'__name__':'z','__file__':D+FU.get(NOM,'x') }; t0=time.time(); exec(compile(src,NOM,'exec'),G)
Vx,F,FC=G['Vx'],G['F'],G['FC']
if NOM in('cripta','cripta2','alc'):   # en 3ra persona los muros suben hasta perderse en lo oscuro
    from mathutils import Vector as Ve
    fl,X_,YT,NC,NR=G['fl'],G['X_'],G['YT'],G['NC'],G['NR']; RR=random.Random(4); base={'cripta':(.20,.19,.18),'cripta2':(.19,.165,.155),'alc':(.15,.17,.165)}[NOM]
    def ladr(p0,ux,uy,nx,ny,L):
        z=1.5;k=0
        while z<5.2:
            h=.46; x=-.35*(k%2)
            while x<L-.02:
                w=RR.uniform(.55,.85); a,b=max(0,x),min(L,x+w); x+=w
                if b-a<.05: continue
                j=RR.uniform(.0,.05); v=RR.uniform(.78,1.2)*(1-.10*k/8); n0=len(Vx); g=.012; P0=[(p0[0]+ux*t+nx*j,p0[1]+uy*t+ny*j) for t in(a+g,b-g)]
                Vx.extend([Ve((*P0[0],z+g)),Ve((*P0[1],z+g)),Ve((*P0[1],z+h-g)),Ve((*P0[0],z+h-g))]); F.append((n0,n0+1,n0+2,n0+3)); FC.append(tuple(c*v for c in base))
            z+=h;k+=1
        n0=len(Vx); Vx.extend([Ve((p0[0]+ux*t-nx*.02,p0[1]+uy*t-ny*.02,zz)) for t,zz in((0,1.4),(L,1.4),(L,5.2),(0,5.2))]); F.append((n0,n0+1,n0+2,n0+3)); FC.append(tuple(c*.35 for c in base))
    for r in range(-1,NR+1):
        for i in range(-1,NC+1):
            if not fl(i,r): continue
            x,y=X_(i),YT(r)
            if not fl(i,r-1): ladr((x+1,y),-1,0,0,-1,1)
            if not fl(i,r+1): ladr((x,y-1),1,0,0,1,1)
            if not fl(i-1,r): ladr((x,y),0,-1,1,0,1)
            if not fl(i+1,r): ladr((x+1,y-1),0,1,-1,0,1)
V=np.array([tuple(v) for v in Vx],np.float64); Fs=[tuple(f) for f in F]; C=np.array([tuple(c)[:3] for c in FC],np.float64); cen=np.array([V[list(f)].mean(0) for f in Fs]); print(NOM,'caras',len(Fs),'%.0fs'%(time.time()-t0),V[:,:2][V[:,2]>-5].min(0),V[:,:2][V[:,2]>-5].max(0),flush=True)
grp=np.zeros(len(Fs),np.uint8); casa=np.zeros(len(Fs),np.int16)-1
CA=[];IDX=[]
if NOM=='pueblo':
    CA=[[-5.6,-1.3,-.12,4.3],[-6.2,-1.3,-20.5,-14.4],[-11.3,-6.1,-19.6,-14.9],[15.4,38.6,0,8.2],[16.4,25.4,-20.2,-13.7],[28.4,34.8,-20.2,-15],[-11.2,-6.4,-34.6,-30.6],[-3.4,1.6,-34.6,-30.6],[9.7,13.4,-34.6,-30.6]]; IDX=[0,1,1,2,3,4,5,6,7]; rf=np.asarray(G['roof'])
elif NOM=='puerto':
    CA=[c['z'] for c in MU['puerto']['casas']]; IDX=[8+i for i in range(len(CA))]; rf=np.zeros(len(Fs),bool)
    for m in G['roof'].values(): rf|=np.asarray(m)
else: rf=None
for (a,b,c,d),k in zip(CA,IDX):
    dn=(cen[:,0]>a-1.1)&(cen[:,0]<b+1.1)&(cen[:,1]>c-1.3)&(cen[:,1]<d+1.1); q=dn&rf&(casa<0); grp[q]=2; casa[q]=k
    q=(cen[:,0]>a+.12)&(cen[:,0]<b-.12)&(cen[:,1]>c+.25)&(cen[:,1]<d-.12)&~rf&(cen[:,2]<2.6)&(cen[:,2]>.02)&(casa<0); grp[q]=1; casa[q]=k
if rf is not None: print('techo',(grp==2).sum(),'dentro',(grp==1).sum(),'techo suelto',(rf&(casa<0)).sum())
ok=cen[:,2]>-2.5; Fs=[f for f,o in zip(Fs,ok) if o]; C=C[ok]; grp=grp[ok]; casa=casa[ok]
s=open('/tmp/_s3.py').read(); a=s.index("PISO0=[1]"); b=s.index("wm=bpy.data.materials.new('blanco')"); exec(s[a:b]); PISO0[0]=0
gc=grp.astype(np.int32)*100+casa+1; mx=.85; V,Fs,C,gc=parte(V,Fs,C,gc,mx); grp=gc//100; casa=gc%100-1; print('partidas',len(Fs),sum(len(f)-2 for f in Fs),flush=True)
import bpy
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; cue=NOM in('cripta','cripta2','alc')
m=bpy.data.materials.new('b'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.55,.55,.55,1); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0
me=bpy.data.meshes.new('p'); me.from_pydata([tuple(v) for v in V],[],Fs); o=bpy.data.objects.new('p',me); S.collection.objects.link(o); me.materials.append(m); assert len(me.polygons)==len(Fs),(len(me.polygons),len(Fs)); ca=me.color_attributes.new('luz','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=ca
su=bpy.data.lights.new('s','SUN'); su.energy=1.35; su.color=(.42,.62,1); su.angle=.03; so=bpy.data.objects.new('s',su); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.17,.34,1); bg.inputs[1].default_value=.75
S.render.engine='CYCLES'; S.cycles.samples=SMP_; S.cycles.max_bounces=2; S.render.bake.target='VERTEX_COLORS'; S.render.bake.use_pass_direct=S.render.bake.use_pass_indirect=True; S.render.bake.use_pass_color=False; bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.bake(type='DIFFUSE'); L=np.zeros(len(me.loops)*4,np.float32); ca.data.foreach_get('color',L); L=L.reshape(-1,4)[:,:3].mean(1); print('horneado %.0fs'%(time.time()-t0),flush=True)
sys.path.insert(0,D+'tercera'); from copla import separa
mov=separa(V,Fs,C,range(len(Fs))); off=np.cumsum([0]+[len(f) for f in Fs]); cen=np.array([V[list(f)].mean(0) for f in Fs])
vis=cen[:,2]>-1.2; X0,Y0=[math.floor(q)-1 for q in cen[vis][:,:2].min(0)]; X1,Y1=[math.ceil(q)+1 for q in cen[vis][:,:2].max(0)]; R=.25; NX,NY=int((X1-X0)/R),int((Y1-Y0)/R); alt=np.zeros((NY,NX),np.float32)
CH={}; bl=b''; J=[]; tri=0
for i,f in enumerate(Fs):
    p=V[list(f)]+(mov[i] if i in mov else 0); l=L[off[i]:off[i+1]]; gm=np.median(l); l=np.where(l<.12*gm,gm*.35,l); c=C[i]; e=c.max()>.97 and c.min()<.75
    if p[:,2].max()>.5 and grp[i]!=1:
        n=max(2,int(np.ptp(p,0).max()/.2)+1); u=np.linspace(0,1,n); A,B=np.meshgrid(u,u); A,B=A[A+B<=1.001],B[A+B<=1.001]
        for t in range(1,len(p)-1): q=p[0]+A[:,None]*(p[t]-p[0])+B[:,None]*(p[t+1]-p[0]); gx=((q[:,0]-X0)/R).astype(int).clip(0,NX-1); gy=((q[:,1]-Y0)/R).astype(int).clip(0,NY-1); np.maximum.at(alt,(gy,gx),q[:,2])
    k=(int(cen[i][0]//14),int(cen[i][1]//14),int(grp[i]),int(casa[i])) if grp[i]==0 else (0,0,int(grp[i]),int(casa[i])); CH.setdefault(k,[]).append((p,l,np.r_[np.sqrt(np.clip(c,0,1))*255,255*e]))
for (a,b,c,d) in CA: s_=alt[int((c-Y0)/R):int((d-Y0)/R)+1,int((a-X0)/R):int((b-X0)/R)+1]; s_[:]=np.maximum(s_,2.6)
for k,fs in CH.items():
    P=np.concatenate([q[0] for q in fs]); A=np.concatenate([q[1] for q in fs]); Q=np.concatenate([np.tile(q[2],(len(q[0]),1)) for q in fs]).round().astype(np.uint8); I=[]; n0=0
    for q in fs:
        for t in range(1,len(q[0])-1): I+=[n0,n0+t,n0+t+1]
        n0+=len(q[0])
    # las posiciones van respecto a la esquina del pedazo, para no perder milimetros
    org=[round(float(P[:,0].min()),2),round(float(P[:,1].min()),2)]; P=P-np.array([*org,0]); es=max(1,math.ceil(np.abs(P).max()/32)); ps=np.zeros((len(P),4),np.int16); ps[:,:3]=np.round(P*1000/es); ps[:,3]=np.round(np.sqrt(np.clip(A/1.2,0,1))*32767); I=np.array(I,np.uint32 if len(P)>65535 else np.uint16); a=ps.tobytes()+Q.tobytes()+I.tobytes(); a+=b'\0'*(-len(a)%4); J.append({'r':[len(P),len(I),len(bl),I.dtype.itemsize,es],'g':k[2],'c':k[3],'o':org}); bl+=a; tri+=len(I)//3
h=json.dumps({'t':J,'n':len(bl),'g':[X0,Y0,R,NX,NY]}).encode(); h+=b' '*(-len(h)%4); z=gzip.compress(struct.pack('<I',len(h))+h+bl+np.clip(alt*20,0,255).astype(np.uint8).tobytes(),9); open(f'/home/claude/demo/g16/out/3d/z_{NOM}.bin','wb').write(z); print('LISTO',NOM,'tri',tri,'trozos',len(J),'MB',round(len(z)/1e6,1),'%.0fs'%(time.time()-t0),flush=True)
