A2_=[o for o in(A_,)]
def mk_agua():
    m=bpy.data.materials.new('agua'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; A=N.new('ShaderNodeAttribute'); A.attribute_name='col'; L.new(A.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.20; b.inputs['Specular IOR Level'].default_value=.62
    g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.9,1); L.new(g.outputs['Position'],mp.inputs['Vector']); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.5; n.inputs['Detail'].default_value=3; n.inputs['Distortion'].default_value=.6; L.new(mp.outputs[0],n.inputs['Vector'])
    u=N.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.5; u.inputs['Distance'].default_value=.10; L.new(n.outputs['Fac'],u.inputs['Height']); L.new(u.outputs[0],b.inputs['Normal']); return m
FIL=0; paint=mk('paint'); magua=mk_agua()
def setm(m,ma=None): W_.data.materials.clear(); W_.data.materials.append(m); A_.data.materials.clear(); A_.data.materials.append(ma or m)
setm(paint,magua)
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO=13
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; c.clip_end=200
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el)))
S.render.engine='CYCLES'; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
try:
    _p=bpy.context.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices(); ok=any(d.type=='OPTIX' for d in _p.devices)
    for d in _p.devices: d.use=d.type=='OPTIX'
    if ok: S.cycles.device='GPU'; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.denoising_use_gpu=True
except Exception as e: print('CPU',e)
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.22,.27,1)
CRI=[]; json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':CRI,'runa':(cx_,cy_)},open(sys.argv[4]+'/m.json','w')); print('caras',len(F),flush=True)
if MODO=='json': sys.exit()
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB=[],[]
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=.66;s.color=(.38,.72,.86);s.angle=.3; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(30),0,math.radians(-30)); S.collection.objects.link(so)
for k,p in P.items():
    x,y,z=p
    if k[0]=='t' : LA.append(lt((x,y-.15,z+.15),70,.1))
    elif k[0]=='b': LB.append(lt((x,y,z+.6),210,.15))
    elif k[0]=='v': LA.append(lt((x,y-.08,z+.18),17,.06,(1,.5,.18)))
    elif k[0]=='l': LA.append(lt((x,y-.2,z),95,.1,(1,.55,.2)))
    elif k[0]=='h': LA.append(lt((x,y-.15,z+.25),26,.15,(.12,.62,1)))
LA+=[lt((sx,sy-1.0,1.5),75,.4,(.35,.6,1)),lt((cx_,cy_,.8),80,.6,(.16,.62,1))]
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.62 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    for l in LA: l.hide_render=k!='a'
    for l in LB: l.hide_render=k!='b'
def dibuja(n):
    global FIL
    q=int(n)-41; FIL=q//2; tg2=tgt+Vector((WM*(CO+q%2),0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler()
    S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.use_denoising=True; S.cycles.samples=SMP; S.cycles.max_bounces=3; S.render.filter_size=1.5; S.view_settings.view_transform='Standard'; S.cycles.pixel_filter_type='BLACKMAN_HARRIS'; setm(paint,magua)
    for k in 'mab': capa(k); rn('L'+k+n+'.png')
    if PX<60: return
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+n+'.png')
import time; q=time.time()
for n in ('41,42,43,44' if MODO=='todo' else MODO).split(','): dibuja(n); print(n,round(time.time()-q,1),flush=True)
print('FIN',flush=True)
