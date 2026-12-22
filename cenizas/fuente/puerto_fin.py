# ================= ENSAMBLE Y RENDER =================
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); FIa=np.array(FI); FIa[:,0]=FIa[:,0]*.98; FIa[:,2]*=.98; FIa[list(NI),2]=1.0
idx=np.concatenate([np.array(f) for f in F]); st=np.r_[0,np.cumsum(cnt)[:-1]]; cen=np.add.reduceat(V[idx],st)/cnt[:,None]; X_,Y_,Z_=cen.T; IX=np.arange(len(F))
agua=np.zeros(len(F),bool)
for a,b in AGUA: agua[a:b]=True
FIa[agua]=(.5,.5,1.0)
roof={}
for q in EDI:
    x0,x1,y0,y1,hw=q['x0'],q['x1'],q['y0'],q['y1'],q['hw']; R_=(IX>=q['i0'])&(IX<q['i1'])
    if q.get('dep'):
        X,Y=X_-ddx,Y_-ddy; m=R_&(Y>-1.95)&((Z_>DHW-.1)|((Y<.22)&(Y>-.5)&(Z_>.86))|(((X<DX0-.18)|(X>DX1+.18))&(Z_>1.7)&(Y>-.7))|(((Y>DY1+.12)|((Y<-.22)&(Y>-.75)))&(Z_>1.75))|((abs(X-DXM)<2.95)&(Y<-.3)&(Z_>.31)&~((abs(X-DXM)>2.42)&(Z_<1.8)&(Y<-.8))))
    else: m=R_&((Z_>hw-.1)|((Y_<y0+.22)&(Z_>.86))|(((X_<x0-.18)|(X_>x1+.18))&(Z_>1.7))|((Y_>y1+.1)&(Z_>1.7)))
    if 'ex' in q: m|=(IX>=q['ex'][0])&(IX<q['ex'][1])
    roof[q['k']]=m
FILA=[0]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
#MKOBJ#
al=np.zeros(len(F),bool)
for m in roof.values(): al|=m
W_=mkobj(~al&~agua,'puerto'); A_=mkobj(agua,'agua'); T_={k:mkobj(m,'techo_'+k) for k,m in roof.items()}; TODO=[W_]+list(T_.values())
#MK#
paint=mk('paint')
def mk_agua():
    m=bpy.data.materials.new('agua'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; A=N.new('ShaderNodeAttribute'); A.attribute_name='col'; L.new(A.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.20; b.inputs['Specular IOR Level'].default_value=.62
    g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.9,1); L.new(g.outputs['Position'],mp.inputs['Vector']); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.5; n.inputs['Detail'].default_value=3; n.inputs['Distortion'].default_value=.6; L.new(mp.outputs[0],n.inputs['Vector'])
    u=N.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.55; u.inputs['Distance'].default_value=.12; L.new(n.outputs['Fac'],u.inputs['Height']); L.new(u.outputs[0],b.inputs['Normal']); return m
magua=mk_agua()
def setm(m,ma=None):
    for o in TODO+[A_]: o.data.materials.clear(); o.data.materials.append(ma if (o is A_ and ma) else m)
setm(paint,magua)
WM,HM=27.0,14.0; C0=10; el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el)))
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.sensor_fit='HORIZONTAL'; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; c.clip_end=200
S.render.engine='CYCLES'; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
try:
    _p=bpy.context.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices(); ok=any(d.type=='OPTIX' for d in _p.devices)
    for d in _p.devices: d.use=d.type=='OPTIX'
    if ok: S.cycles.device='GPU'; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.denoising_use_gpu=True
except Exception as e: print('CPU',e)
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.13,.18,.31,1)
sx=lambda x:x-tgt.x; sy=lambda y,z:(y-tgt.y)*math.sin(el)+(z-tgt.z)*math.cos(el)
VEN={}                                                   # ventanas de dibujo en metros de pantalla
gx=lambda m:round((m+WM/2)*104)/104-WM/2; gy=lambda m:round((m-HM/2)*104)/104+HM/2
for k in range(3):
    for i in range(2): VEN['%d'%(22+i+2*k)]=(WM*(C0+i-.5),-HM/2-HM*k,WM*(C0+i+.5),HM/2-HM*k,k,None)
CASJ=[]
for i,q in enumerate(EDI):
    d=2.15 if q.get('dep') else 1.0; ym=(q['y0']+q['y1'])/2; a=gx(sx(q['x0']-.62)); b=gy(sy(q['y0']-d,0)); e=gx(sx(q['x1']+.62)); f=gy(max(sy(q['y1']+.6,q['hw']+.35),sy(ym,q['alto']+.25),sy(q['y1']-.9,q['alto']+.3),sy(q['y1']+.45,q['alto']-.32) if CAS.get(q['k'],' '*9)[7]=='y' else -99)); k=round(-(b+f)/2/HM); VEN[str(28+i)]=(a,b,e,f,k,q['k'])
    CASJ.append(dict(k=q['k'],n=q['n'],t=28+i,r=[a,b,e,f],z=[q['x0']+.1,q['x1']-.1,q['y0']-.12,q['y1']],p=[q['pu'][0]-.05,q['pu'][1]+.05,q['y0']-.95-(.35 if q.get('dep') else 0),q['y0']+.5]))
Q4=4; GN,GR=54*Q4,56*Q4
AB=[''.join('1' if paso((i+.5)/Q4,(r+.5)/Q4) else '2' if (r+.5)/Q4>QF-.4 or (r+.5)/Q4<3.4 else '1' for i in range(GN)) for r in range(GR)]
json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':[],'u0':UM,'f0':FM,'abierto':AB,'casas':CASJ,'lock':LOCK,'win':WIN,'faro':list(P['luzfaro'])},open(sys.argv[4]+'/m.json','w'))
print('caras',len(F),{k:int(m.sum()) for k,m in roof.items()},flush=True)
if MODO=='json': sys.exit()
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB,LI=[],[],{}
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=1.45;s.color=(.42,.62,1);s.angle=.05; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
for k,(x,y,z) in P.items():
    t=k[0]
    if k=='luzfaro': LA+=[lt((x,y-1.25,z+.1),520,.5,(1,.62,.28)),lt((x,y-1.0,z-3.0),0.01)]
    elif k in('puerta','pasarela','faro','reja','buzon'): pass
    elif t=='l' and k[:2]=='ll': LA.append(lt((x,y-.3,z),150,.1,(1,.55,.2)))
    elif t=='l': LA.append(lt((x,y-.2,z),125,.1,(1,.55,.2)))
    elif k[:2] in('b1','b2','db'): LB.append(lt((x,y,z+.6),230,.15))
    elif t=='e': LA.append(lt((x,y-.12,z+.15),45,.1))
    elif t=='c': LI.setdefault(k[1],[]).append(lt((x,y-.08,z+.14),22,.07))
    elif t=='h': LI.setdefault(k[1],[]).append(lt((x,y-.3,z+.45),66,.14))
    elif k[:2]=='da': LI.setdefault('D',[]).append(lt((x,y-.15,z+.12),45,.1))
LA+=[lt((a,b-.35,z),10,.12,(1,.52,.2)) for a,b,z in WIN]
for q in EDI: LA.append(lt(((q['pu'][0]+q['pu'][1])/2,q['y0']-.45,1.75),60 if not q.get('dep') else 120,.3,(1,.6,.28)))
DS={q['k']:LA[-len(EDI)+i] for i,q in enumerate(EDI)}
for k,v in IL.items(): LI.setdefault(k,[]).extend(lt((a,b,z),e,.35,(1,.60,.32)) for a,b,z,e in v)
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k,ca):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.90 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    for l in LA: l.hide_render=k!='a'
    for l in LB: l.hide_render=k!='b'
    for q,L_ in LI.items():
        for l in L_: l.hide_render=not(k=='a' and q==ca)
    if ca: DS[ca].hide_render=True
def dibuja(n):
    a,b,e,f,fil,ca=VEN[n]; FILA[0]=fil; W,H=round((e-a)*PX),round((f-b)*PX); S.render.resolution_x,S.render.resolution_y=W,H; c.ortho_scale=(e-a) if 1 else 0
    t2=tgt+Vector(((a+e)/2,0,0))+UPV*((b+f)/2); co.location=t2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(t2-co.location).to_track_quat('-Z','Y').to_euler()
    for k,o in T_.items(): o.visible_camera=k!=ca
    S.cycles.use_denoising=True; S.cycles.samples=SMP; S.cycles.max_bounces=3; S.render.filter_size=1.5; S.view_settings.view_transform='Standard'; S.cycles.pixel_filter_type='BLACKMAN_HARRIS'; setm(paint,magua)
    for k in 'mab': capa(k,ca); rn('L'+k+n+'.png')
    if SOLO: return
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+n+'.png')
import time; q=time.time(); SOLO=PX<60
for n in (list(VEN) if MODO=='todo' else MODO.split(',')): dibuja(n); print(n,round(time.time()-q,1),flush=True)
print('FIN',flush=True)
