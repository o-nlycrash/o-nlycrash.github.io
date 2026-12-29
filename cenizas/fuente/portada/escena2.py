import bpy,sys,math,random
from mathutils import Vector,Matrix,Quaternion
A=dict(a.split('=') for a in sys.argv[1:]); MODO=A.get('m','a'); ESC=float(A.get('e','.3')); SA=int(A.get('s','16')); OUT=A.get('o','/tmp/por.png')
random.seed(7); R=random.random
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; V=bpy.context.view_layer
def nodo(m): m.use_nodes=True; return m.node_tree.nodes,m.node_tree.links
def emi(n,c,f):
    m=bpy.data.materials.new(n); N,L=nodo(m); N.clear(); o=N.new('ShaderNodeOutputMaterial'); e=N.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=f; L.new(e.outputs[0],o.inputs[0]); return m
def mat(n,c,ro=.7,me=0,bump=0,esc=6):
    m=bpy.data.materials.new(n); N,L=nodo(m); b=N['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=ro; b.inputs['Metallic'].default_value=me
    if bump:
        t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=esc; t.inputs['Detail'].default_value=6; r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(*[v*.35 for v in c],1); r.color_ramp.elements[1].color=(*[min(1,v*1.7) for v in c],1); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.72; L.new(t.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color']); q=N.new('ShaderNodeBump'); q.inputs[0].default_value=bump; L.new(t.outputs[0],q.inputs['Height']); L.new(q.outputs[0],b.inputs['Normal'])
    return m
# contorno de tinta: casco invertido
mt=bpy.data.materials.new('tinta'); N,L=nodo(mt); N.clear(); o=N.new('ShaderNodeOutputMaterial'); mx=N.new('ShaderNodeMixShader'); g=N.new('ShaderNodeNewGeometry'); tr=N.new('ShaderNodeBsdfTransparent'); e=N.new('ShaderNodeEmission'); e.inputs[0].default_value=(.006,.004,.005,1); lp=N.new('ShaderNodeLightPath'); mu=N.new('ShaderNodeMath'); mu.operation='SUBTRACT'; mu.inputs[0].default_value=1; L.new(lp.outputs['Is Camera Ray'],mu.inputs[1]); mm=N.new('ShaderNodeMath'); mm.operation='MAXIMUM'; L.new(g.outputs['Backfacing'],mm.inputs[0]); L.new(mu.outputs[0],mm.inputs[1]); L.new(mm.outputs[0],mx.inputs[0]); L.new(e.outputs[0],mx.inputs[1]); L.new(tr.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o.inputs[0])
def tinta(ob,g):
    ob.data.materials.append(mt); k=len(ob.data.materials)-1; m=ob.modifiers.new('t','SOLIDIFY'); m.thickness=g; m.offset=1; m.use_flip_normals=True; m.use_rim=False; m.material_offset=k; m.material_offset_rim=k
def malla(n,vs,fs,m,liso=False):
    d=bpy.data.meshes.new(n); d.from_pydata(vs,[],fs); d.update(); o=bpy.data.objects.new(n,d); S.collection.objects.link(o); d.materials.append(m)
    if liso:
        for p in d.polygons:p.use_smooth=True
    return o
class P:
    def __init__(s,f,x,y,z,gi,al,ink=.006,emis=0):
        b=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); N=[o for o in bpy.data.objects if o not in b]
        for o in list(N):
            if o.name.startswith('Icosphere'): N.remove(o); bpy.data.objects.remove(o)
        s.a=[o for o in N if o.type=='ARMATURE'][0]; s.m=[o for o in N if o.type=='MESH']; s.a.animation_data_clear()
        r=bpy.data.objects.new('r',None); S.collection.objects.link(r)
        for o in N:
            if o.parent is None:o.parent=r
        r.scale=(al,)*3; r.location=(x,y,z); r.rotation_euler=(0,0,gi); V.update(); s.r=r; s.al=al
        for o in s.m:
            for ms in o.data.materials:
                NN,LL=nodo(ms); b=NN.get('Principled BSDF'); b.inputs['Roughness'].default_value=.62; b.inputs['Metallic'].default_value=0
                if emis:
                    t=[q for q in NN if q.type=='TEX_IMAGE'][0]; sp=NN.new('ShaderNodeSeparateColor'); LL.new(t.outputs[0],sp.inputs[0]); a=NN.new('ShaderNodeMath'); a.operation='SUBTRACT'; LL.new(sp.outputs[0],a.inputs[0]); LL.new(sp.outputs[2],a.inputs[1]); k=NN.new('ShaderNodeMapRange'); k.inputs[1].default_value=.42; k.inputs[2].default_value=.75; k.inputs[4].default_value=emis; LL.new(a.outputs[0],k.inputs[0]); LL.new(t.outputs[0],b.inputs['Emission Color']); LL.new(k.outputs[0],b.inputs['Emission Strength'])
            tinta(o,ink)
    def h(s,k):
        for q in s.a.pose.bones:
            if q.name.endswith(':'+k):return q
    def w(s,k): return s.a.matrix_world@s.h(k).head
    def ap(s,k,ch,d):  # apunta el hueso hacia d (mundo)
        pb=s.h(k); c=s.h(ch); V.update(); I=s.a.matrix_world.to_3x3().inverted(); u=(c.head-pb.head).normalized(); v=(I@Vector(d)).normalized(); q=u.rotation_difference(v); T=Matrix.Translation(pb.head); pb.matrix=T@q.to_matrix().to_4x4()@T.inverted()@pb.matrix; V.update()
    def gira(s,k,ax,an):
        pb=s.h(k); V.update(); I=s.a.matrix_world.to_3x3().inverted(); q=Quaternion((I@Vector(ax)).normalized(),math.radians(an)); T=Matrix.Translation(pb.head); pb.matrix=T@q.to_matrix().to_4x4()@T.inverted()@pb.matrix; V.update()
def orienta(o,p,d,roll=0,s=1):
    q=Vector(d).normalized().to_track_quat('Z','X'); o.matrix_world=Matrix.Translation(p)@q.to_matrix().to_4x4()@Matrix.Rotation(math.radians(roll),4,'Z')@Matrix.Scale(s,4)
acero=mat('acero',(.55,.60,.66),.28,.85); oro=mat('oro',(.75,.48,.14),.35,.8); cuero=mat('cuero',(.12,.06,.03),.8); mad=mat('mad',(.16,.085,.04),.75,0,.3,9)
def espada(m,l=1.1,w=.055,ink=.006):
    e=.012; vs=[];pr=[(0,w),(l*.86,w*.92),(l,0)]
    vs=[(w,0,0),(0,e,0),(-w,0,0),(0,-e,0),(w*.9,0,l*.85),(0,e,l*.85),(-w*.9,0,l*.85),(0,-e,l*.85),(0,0,l)]
    f=[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,8),(5,6,8),(6,7,8),(7,4,8)]; h=malla('hoja',vs,f,m); tinta(h,ink)
    G=[h]
    for(dx,z,sx,sz,mm)in[(0,0,.16,.028,oro),(0,-.12,.022,.10,cuero),(0,-.24,.035,.035,oro)]:
        c=malla('g',[(a*sx,b*.026,z+q*sz) for a in(-1,1) for b in(-1,1) for q in(-1,1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],mm); tinta(c,ink); c.parent=h; G.append(c)
    return h
def tubo(p,q,r0,r1,m,n=10,ink=.006):
    p,q=Vector(p),Vector(q); d=(q-p); L=d.length; vs=[];f=[]
    for z,r in((0,r0),(L,r1)):
        for k in range(n):vs.append((math.cos(k/n*6.283)*r,math.sin(k/n*6.283)*r,z))
    f=[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)]+[tuple(range(n))[::-1],tuple(range(n,2*n))]; o=malla('t',vs,f,m,True); orienta(o,p,d)
    if ink:tinta(o,ink)
    return o
# llama: gota ondulada con degradado
def mllama(f=1,frio=0):
    m=bpy.data.materials.new('llama'); N,L=nodo(m); N.clear(); o=N.new('ShaderNodeOutputMaterial'); e=N.new('ShaderNodeEmission'); t=N.new('ShaderNodeTexCoord'); s=N.new('ShaderNodeSeparateXYZ'); L.new(t.outputs['Generated'],s.inputs[0]); r=N.new('ShaderNodeValToRGB'); E=r.color_ramp.elements; C=[(0,(1,.75,.30)),(.35,(1,.36,.05)),(.72,(.85,.10,.015)),(1,(.30,.02,.01))] if not frio else [(0,(.75,.95,1)),(.4,(.25,.65,1)),(1,(.05,.2,.7))]
    E[0].position,E[0].color=C[0][0],(*C[0][1],1); E[1].position,E[1].color=C[-1][0],(*C[-1][1],1)
    for p,c in C[1:-1]: x=E.new(p); x.color=(*c,1)
    L.new(s.outputs[2],r.inputs[0]); L.new(r.outputs[0],e.inputs[0]); e.inputs[1].default_value=f; L.new(e.outputs[0],o.inputs[0]); return m
ML=[mllama(2.6),mllama(4.5)]
def llama(p,h,w,m=0,inc=0):
    n=9;K=11;vs=[];f=[];a=R()*6;ro=R()*3
    for j in range(K):
        u=j/(K-1); r=w*(math.sin(min(1,u*2.6+.04)*1.5708)*(1-u)**.8)*(1 if u<.99 else 0); sx=math.sin(u*4.2+a)*w*.55*u+inc*u*h; sy=math.cos(u*3.7+a)*w*.35*u
        for k in range(n):vs.append((sx+math.cos(k/n*6.283)*r,sy+math.sin(k/n*6.283)*r*.7,u*h))
    f=[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k) for j in range(K-1) for k in range(n)]; o=malla('ll',vs,f,ML[m],True); o.location=p; o.visible_shadow=False; o.visible_diffuse=False; return o
def fuego(p,h,n=7,ab=1):
    for k in range(n):llama((p[0]+(R()-.5)*ab,p[1]+(R()-.5)*ab*1.3,p[2]-.1),h*(.45+R()*.6),h*(.13+R()*.10),k%3==0)
def luz(p,c,e,r=.5,t='POINT',**k):
    l=bpy.data.lights.new('l',t); l.color=c; l.energy=e
    if t in('POINT','SPOT'):l.shadow_soft_size=r
    if t=='AREA':l.size=r
    o=bpy.data.objects.new('l',l); S.collection.objects.link(o); o.location=p
    if 'a' in k:o.rotation_euler=(Vector(k['a'])-Vector(p)).to_track_quat('-Z','Y').to_euler()
    return o
G='/home/claude/demo/g16/out/'

import json
FU={}; HER=[]
C=float(A.get('cy','-1.9')) if MODO=='a' else -.9
def her(f,x,y,z,g,al): q=P(G+f+'.glb',x,y+C,z,math.radians(180+g),al); HER.append(q); return q
def pies(q,s=1):
    q.ap('LeftUpLeg','LeftLeg',(-.10,-.24*s,-1)); q.ap('RightUpLeg','RightLeg',(.06,.24*s,-1))
# mirando a camara: la derecha del heroe queda a la izquierda de la pantalla (+y)
if MODO=='a': PO=dict(cab=(-2.3,0,0),ren=(-1.45,.98,.0),mon=(-1.55,-1.12,.0),mag=(-.2,1.95,.12),pal=(-.2,-2.2,.12),inv=(.85,.55,.62),dru=(.85,-.95,.62))
else: PO=dict(cab=(-1.6,0,0),ren=(-.9,.80,.0),mon=(-1.0,-.92,.0),mag=(.3,1.35,.25),pal=(.3,-1.40,.25),inv=(1.2,.52,.75),dru=(1.2,-.56,.75))
cab=her('CabK',*PO['cab'],0,1.95); ren=her('RenK',*PO['ren'],-12,1.88); mon=her('MonK',*PO['mon'],14,1.82); mag=her('MagK',*PO['mag'],-16,1.9); pal=her('PalK',*PO['pal'],16,1.92); inv=her('InvK',*PO['inv'],-6,1.88); dru=her('DruK',*PO['dru'],8,1.9)
for q in HER: pies(q)
# caballero: espada en alto delante y escudo
cab.ap('RightArm','RightForeArm',(-.35,.62,-.70)); cab.ap('RightForeArm','RightHand',(-.70,.30,.35)); cab.ap('LeftArm','LeftForeArm',(-.25,-.45,-.80)); cab.ap('LeftForeArm','LeftHand',(-.75,.10,-.05))
e=espada(acero,1.30,.07); orienta(e,cab.w('RightHand')+Vector((-.05,.02,.0)),(-.12,.42,1),80)
# escudo
def escudo(p,d,r):
    n=22; vs=[(0,0,.10)]+[(math.cos(k/n*6.283)*r*.62,math.sin(k/n*6.283)*r*.62,.075) for k in range(n)]+[(math.cos(k/n*6.283)*r,math.sin(k/n*6.283)*r,0) for k in range(n)]; f=[(0,1+k,1+(k+1)%n) for k in range(n)]+[(1+k,1+n+k,1+n+(k+1)%n,1+(k+1)%n) for k in range(n)]; o=malla('es',vs,f,mat('esc',(.035,.07,.19),.45,.4),True); orienta(o,p,d); sm=o.modifiers.new('s','SOLIDIFY'); sm.thickness=-.04; tinta(o,.008); 
    a=malla('ar',[(math.cos(k/n*6.283)*r*z,math.sin(k/n*6.283)*r*z,h) for z,h in((1.03,-.02),(1.03,.035),(.86,.05)) for k in range(n)],[(j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k) for j in range(2) for k in range(n)],oro,True); a.parent=o

def escudo2(p,d,r_):
    escudo(p,d,r_); o=[q for q in bpy.data.objects if q.name.startswith('es') and q.type=='MESH' and not q.name.startswith('esp')][-1]
    b=malla('bo',[(0,0,.17)]+[(math.cos(k/14*6.283)*r_*.24,math.sin(k/14*6.283)*r_*.24,.09) for k in range(14)],[(0,1+k,1+(k+1)%14) for k in range(14)],oro,True); b.parent=o
    for k in range(8):
        a=k/8*6.283; u=(math.cos(a),math.sin(a)); v=(-u[1],u[0]); l=.80 if k%2==0 else .60; w=.10
        b=malla('ra',[(u[0]*r_*.2+v[0]*r_*w,u[1]*r_*.2+v[1]*r_*w,.13),(u[0]*r_*.2-v[0]*r_*w,u[1]*r_*.2-v[1]*r_*w,.13),(u[0]*r_*l,u[1]*r_*l,.088),(u[0]*r_*.25,u[1]*r_*.25,.17)],[(0,3,2),(3,1,2)],oro); b.parent=o
escudo2(cab.w('LeftForeArm')+Vector((-.24,-.06,-.02)),(-.86,-.62,.06),.36)
# renacido: garras de sangre
rj=emi('sangre',(1,.03,.04),5)
ren.ap('RightArm','RightForeArm',(-.30,.75,-.45)); ren.ap('RightForeArm','RightHand',(-.75,.35,.45)); ren.ap('LeftArm','LeftForeArm',(-.15,-.45,-.85)); ren.ap('LeftForeArm','LeftHand',(-.75,.10,-.25))
FU['ren']=ren.w('RightHand')+Vector((-.12,.02,.12)); luz(FU['ren']+Vector((-.1,0,.1)),(1,.06,.06),16,.12)
# monje: guardia de puños
mon.ap('RightArm','RightForeArm',(-.55,.35,-.60)); mon.ap('RightForeArm','RightHand',(-.55,-.15,.80)); mon.ap('LeftArm','LeftForeArm',(-.45,-.65,-.35)); mon.ap('LeftForeArm','LeftHand',(-.85,.20,.45))
FU['mon']=mon.w('LeftHand')+Vector((-.1,0,.05)); luz(FU['mon']+Vector((-.2,0,.1)),(1,.75,.25),10,.12)
def baston(p,h,l0,l1,m,frio):
    tubo(p-h*l0,p+h*l1,.026,.034,mad); t=p+h*l1
    if frio:
        for k,(a,s) in enumerate(((0,.30),(.5,.19),(-.55,.17),(1.1,.12))): c=malla('cr',[(.06*s*3,0,0),(0,.06*s*3,0),(-.06*s*3,0,0),(0,-.06*s*3,0),(0,0,s),(0,0,-s*.35)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(1,0,5),(2,1,5),(3,2,5),(0,3,5)],emi('hielo',(.25,.7,1),5)); orienta(c,t+Vector((0,math.sin(a)*.05,.04)),(0,math.sin(a),math.cos(a)))
        luz(t+Vector((-.25,0,.15)),(.35,.75,1),26,.15)
    else:
        for s in(-1,1): tubo(t,t+Vector((0,s*.10,.10)),.02,.012,oro,7,.003)
        FU['mago']=t+Vector((0,0,.05)); luz(t+Vector((-.3,0,.25)),(1,.5,.15),30,.15)

mag.ap('RightArm','RightForeArm',(-.35,.70,.05)); mag.ap('RightForeArm','RightHand',(-.40,.25,.90)); mag.ap('LeftArm','LeftForeArm',(-.35,-.55,-.65)); mag.ap('LeftForeArm','LeftHand',(-.75,.05,.25))
baston(mag.w('RightHand'),Vector((-.05,.10,1)).normalized(),1.15,.62,0,0)
dru.ap('LeftArm','LeftForeArm',(-.35,-.70,-.10)); dru.ap('LeftForeArm','LeftHand',(-.45,-.20,.85)); dru.ap('RightArm','RightForeArm',(-.3,.5,-.7)); dru.ap('RightForeArm','RightHand',(-.8,0,.1))
_h=Vector((-.04,-.08,1)).normalized(); baston(dru.w('LeftHand'),_h,1.15,.66,0,1); FU['dru']=dru.w('LeftHand')+_h*.80
inv.ap('RightArm','RightForeArm',(-.35,.72,-.10)); inv.ap('RightForeArm','RightHand',(-.55,.20,.75)); inv.ap('LeftArm','LeftForeArm',(-.40,-.55,-.60)); inv.ap('LeftForeArm','LeftHand',(-.7,.1,.4))
FU['inv']=inv.w('RightHand')+Vector((-.08,0,.22)); luz(FU['inv']+Vector((-.1,0,.1)),(.1,1,.75),22,.15)
# paladin: ballesta al frente
pal.ap('RightArm','RightForeArm',(-.40,.15,-.80)); pal.ap('RightForeArm','RightHand',(-.70,-.55,.40)); pal.ap('LeftArm','LeftForeArm',(-.45,-.40,-.70)); pal.ap('LeftForeArm','LeftHand',(-.75,.35,.45))
b0=pal.w('RightHand')+Vector((-.04,.0,.0)); bd=Vector((-.35,-.55,.75)).normalized(); tubo(b0-bd*.25,b0+bd*.62,.034,.028,mad); q=b0+bd*.56; up=bd.cross(Vector((1,0,.2))).normalized()
for s_ in(-1,1):
    c=q
    for k in range(5): d=(up*s_*(1-.05*k)-bd*(.10+.16*k)).normalized()*.11; tubo(c,c+d,.026-.002*k,.024-.002*k,acero,8,.004); c=c+d
    tubo(c,b0+bd*.2,.005,.005,oro,5,0)
for q in HER: q.gira('Head',(0,1,0),4)
_p=mat('grada',(.075,.066,.072),.8,0,.4,5); _x,_z=(PO['inv'][0],PO['inv'][2])
OH=set(bpy.data.objects)
for k in range(3):
    zz=_z*(3-k)/3-.03; xx=_x-.55-k*.34; c=malla('gr',[(a,b,q) for a in(xx,xx+2.6) for b in(C-1.75-k*.18,C+1.35+k*.18) for q in(-.2,zz)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],_p); bv=c.modifiers.new('b','BEVEL'); bv.width=.03; tinta(c,.012)
HOB=[o for o in OH if o.type=='MESH']
# ---------- el Señor de las Cenizas
CX=17.5; CY=(C-.3)*2.0 if MODO=='a' else -1.0; T=13.5
sen=P(G+'senor.glb',CX,CY,-2.6 if MODO=='a' else -3.6,math.radians(180),T,.05/T,9)
sen.gira('Spine',(0,1,0),-14); sen.gira('Neck',(0,1,0),-12); sen.gira('Head',(0,1,0),-10)
if MODO=='a': sen.ap('RightArm','RightForeArm',(-.25,.72,.62)); sen.ap('RightForeArm','RightHand',(-.35,-.10,.95)); ed=Vector((-.30,-.95,.03)).normalized()
else: sen.ap('RightArm','RightForeArm',(-.25,.86,.42)); sen.ap('RightForeArm','RightHand',(-.35,-.02,.95)); ed=Vector((-.34,-.94,.13)).normalized()
sen.ap('LeftArm','LeftForeArm',(-.45,-.80,-.30)); sen.ap('LeftForeArm','LeftHand',(-.90,-.15,.25))
esm=mat('neg',(.05,.035,.03),.45,.6); hr=sen.w('RightHand'); _g=[b for b in sen.a.pose.bones if 'RightHand' in b.name]; print('HUESOS',[b.name for b in _g]); _hd=(sen.a.matrix_world.to_3x3()@(sen.h('RightHand').tail-sen.h('RightHand').head)).normalized(); hr=hr+_hd*float(A.get('gm','.95'))+Vector((-.18,0,0)); s=espada(esm,1.25,.085,.004); orienta(s,hr,ed,70,5.8)
for k in range(9): FU['esp%d'%k]=hr+ed*(1.0+k*.78)
for k in range(5): luz(hr+ed*(1.4+k*1.4)+Vector((-.9,0,.35)),(1,.36,.07),330,.5)
FU['pecho']=sen.w('Spine2')+Vector((-1.7,0,.2)); FU['cara']=sen.w('Head')+Vector((-1,0,.7)); FU['mano']=sen.w('LeftHand')+Vector((-.5,0,.3)); FU['corona']=sen.w('Head')+Vector((0,0,2.0))
luz(sen.w('Spine2')+Vector((-2.6,0,.3)),(1,.36,.06),1100,.7); luz(sen.w('Head')+Vector((-2.0,0,.6)),(1,.45,.12),210,.3); luz(FU['mano']+Vector((-.6,0,.3)),(1,.4,.08),500,.4)
# ---------- pueblo en llamas
def casa(x,y,g,s,z=0):
    b=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath='/home/claude/demo/casa/casa_puerto.glb'); N=[o for o in bpy.data.objects if o not in b]; r=bpy.data.objects.new('c',None); S.collection.objects.link(r)
    for o in list(N):
        if o.name.startswith('Icosphere'): N.remove(o); bpy.data.objects.remove(o); continue
        if o.parent is None:o.parent=r
    for o in N:
        if o.type!='MESH':continue
        for ms in o.data.materials:
            if ms.get('osc'):continue
            ms['osc']=1; NN,LL=nodo(ms); b_=NN.get('Principled BSDF'); q=b_.inputs['Base Color']; b_.inputs['Roughness'].default_value=.95
            for l in list(b_.inputs['Roughness'].links)+list(b_.inputs['Metallic'].links):LL.remove(l)
            b_.inputs['Specular IOR Level'].default_value=.1
            if q.links:
                f0=q.links[0].from_socket; hs=NN.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.55; hs.inputs['Value'].default_value=.42; LL.new(f0,hs.inputs['Color']); LL.new(hs.outputs[0],q)
    r.location=(x,y,z); r.rotation_euler=(0,0,math.radians(g)); r.scale=(s,)*3; V.update(); z1=max((o.matrix_world@Vector(c)).z for o in N if o.type=='MESH' for c in o.bound_box); return z1

b0y=CY
CS=[(12.5,7.6,-60,.50),(9.5,-8.6,60,.50),(17,12.5,-80,.58),(15.0,-14.6,85,.56),(24,21,-60,.70),(24,-22,70,.70),(8.0,12.0,-40,.44),(6.2,-13.2,40,.46)] if MODO=='a' else [(10.5,5.4,-60,.46),(10.5,-6.6,60,.46),(15,9,-75,.55),(15,-10.5,80,.55)]
if A.get('casas')=='0': CS=[]
for i,(x,y,g_,s) in enumerate(CS):
    z=casa(x,y,g_,s); FU['casa%d'%i]=Vector((x-1.2,y,z*.62)); luz((x-2.4,y*.86,z*.7),(1,.40,.09),520,.8)
# castillo al fondo, a contraluz
pm.node_tree.nodes  if 0 else None
cas=mat('cast',(.030,.020,.026),.95); ven=emi('ven',(1,.42,.10),3.2); tej=mat('tejc',(.022,.018,.032),.9)
def torre(x,y,h,r):
    r*=.72
    tubo((x,y,-3),(x,y,h),r,r*.92,cas,14,0); tubo((x,y,h),(x,y,h+r*.7),r*1.18,r*1.2,cas,14,0); tubo((x,y,h+r*.7),(x,y,h+r*1.1),r*1.02,r*1.0,cas,14,0); tubo((x,y,h+r*1.1),(x,y,h+r*5.2),r*1.12,.02,tej,14,0)
    for k in range(4):
        if R()<.75: a=malla('v',[(x-r*1.02,y+dy*r*.10+(R()-.5)*0,h*(.45+k*.14)+dz*r*.22) for dy,dz in((-1,-1),(1,-1),(1,1),(-1,1))],[(0,1,2,3)],ven)
for y,h,r in((-26,15,2.0),(-21,20,1.7),(-15.5,13,2.2),(9.5,13,2.2),(15,21,1.8),(20,15,2.2),(25,24,2.0),(31,16,2.6),(-32,22,2.4)): torre(36+R()*4,y+CY*.6,h,r)
for a_,b_,h in((-34,-14,9),(8,34,10)): malla('m',[(39,a_,-3),(39,b_,-3),(39,b_,h),(39,a_,h)],[(0,1,2,3)],cas)
# dragon volando
if A.get('drag','0')=='1':
    dg=P(G+'dragon.glb',0,0,0,math.radians(150),1,.004,0)
    dg.r.scale=(5.5,)*3; dg.r.location=(27,CY+(11.5 if MODO=='a' else 6.0),13.5 if MODO=='a' else 17.5); dg.r.rotation_euler=(math.radians(18),math.radians(-14),math.radians(128))
# suelo
sm=mat('suelo',(.014,.011,.012),.9,0,.7,1.6); g=80; n=70; vs=[];f=[]
for i in range(n):
    for j in range(n):
        x=-12+i*.62; y=(j-n/2)*.62; vs.append((x,y,-.02+(R()-.5)*.05+(.0 if abs(y)<4 or x<4 else (R()*.3))))
f=[(i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1) for i in range(n-1) for j in range(n-1)]; malla('su',vs,f,sm,True)
pm=mat('piedra',(.060,.054,.060),.8,0,.4,5)
def piedra(x,y,s,z=0):
    vs=[Vector((math.cos(a)*math.cos(b),math.sin(a)*math.cos(b),math.sin(b)))*(.75+R()*.4) for b in(-.6,.15,.75) for a in[k*1.0472 for k in range(6)]]+[Vector((0,0,.95))]; f=[(r*6+k,r*6+(k+1)%6,r*6+6+(k+1)%6,r*6+6+k) for r in range(2) for k in range(6)]+[(12+k,12+(k+1)%6,18) for k in range(6)]; o=malla('p',[tuple(v) for v in vs],f,pm); o.scale=(s*(1+R()*.6),s*(1+R()*.6),s*(.5+R()*.4)); o.location=(x,y,z); o.rotation_euler=(0,0,R()*6); tinta(o,.02)
# losas del camino
for i in range(-9,16):
    for j in range(-4,5):
        x=i*.72+(j%2)*.36+(R()-.5)*.1; y=j*.62+(R()-.5)*.1
        if R()<.12+abs(j)*.05:continue
        a,b=.31+R()*.04,.26+R()*.04; z=.02+R()*.045; c=malla('l',[(sx*a*(1-.12*t),sy*b*(1-.12*t),t*.10) for t in(0,1) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))],[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],pm); c.location=(x,y,z-.07); c.rotation_euler=((R()-.5)*.08,(R()-.5)*.08,(R()-.5)*.2); tinta(c,.012)
for k in range(46):
    y=(3.0+R()*8)*(1 if R()<.5 else -1); piedra(-3+R()*13,y,.10+R()*.34)

for i,(x,y) in enumerate(((2.6,4.4),(3.4,-6.8),(5.5,3.0),(5.8,-5.6)) if MODO=='a' else ((3.6,2.9),(3.6,-4.4))): FU['hog%d'%i]=Vector((x,y,.05)); luz((x-.4,y,.9),(1,.42,.10),70,.25); [piedra(x+math.cos(a)*.34,y+math.sin(a)*.34,.11) for a in(0,1,2,3,4,5,6)]
# cielo pintado: humo, resplandor y luna
sk=bpy.data.materials.new('cielo'); N,L=nodo(sk); N.clear(); o=N.new('ShaderNodeOutputMaterial'); e=N.new('ShaderNodeEmission'); tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],sp.inputs[0]); r=N.new('ShaderNodeValToRGB'); E=r.color_ramp.elements; E[0].position=.0;E[0].color=(.95,.24,.035,1);E[1].position=1;E[1].color=(.006,.009,.026,1)
for p,c in((.13,(.55,.10,.022)),(.27,(.15,.032,.034)),(.46,(.036,.018,.046))): q=E.new(p); q.color=(*c,1)
no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=3.2; no.inputs['Detail'].default_value=9; no.inputs['Distortion'].default_value=1.1; mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,1.9,2.7); L.new(tc.outputs['Generated'],mp.inputs[0]); L.new(mp.outputs[0],no.inputs[0]); a=N.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=.55; L.new(no.outputs[0],a.inputs[0]); b_=N.new('ShaderNodeMath'); b_.operation='ADD'; b_.inputs[1].default_value=-.27; L.new(sp.outputs[2],b_.inputs[0]); L.new(b_.outputs[0],a.inputs[2]); L.new(a.outputs[0],r.inputs[0]); L.new(r.outputs[0],e.inputs[0]); e.inputs[1].default_value=1.25; L.new(e.outputs[0],o.inputs[0])
c=malla('ci',[(76,-125,-6),(76,125,-6),(76,125,76),(76,-125,76)],[(0,1,2,3)],sk); c.visible_diffuse=False

# corona de fuego detras del rey
def disco(y,z,r,col,f,x=44):
    m=bpy.data.materials.new('dis'); N,L=nodo(m); N.clear(); o=N.new('ShaderNodeOutputMaterial'); mx=N.new('ShaderNodeAddShader'); t=N.new('ShaderNodeBsdfTransparent'); e=N.new('ShaderNodeEmission'); g=N.new('ShaderNodeTexGradient'); g.gradient_type='SPHERICAL'; tc=N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'],g.inputs[0]); p=N.new('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2.2; L.new(g.outputs[1],p.inputs[0]); k=N.new('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=f; L.new(p.outputs[0],k.inputs[0]); L.new(k.outputs[0],e.inputs[1]); e.inputs[0].default_value=(*col,1); L.new(t.outputs[0],mx.inputs[0]); L.new(e.outputs[0],mx.inputs[1]); L.new(mx.outputs[0],o.inputs[0])
    d=malla('d',[(0,-1,-1),(0,1,-1),(0,1,1),(0,-1,1)],[(0,1,2,3)],m); d.location=(x,y,z); d.scale=(1,r,r); d.visible_diffuse=False; d.visible_shadow=False
zc=11 if MODO=='a' else 13
FU['sol']=sen.w('Head')+Vector((1,0,.6))
# ---------- luces
luz((-8,3+C,6),(.55,.66,1),300,3,'AREA',a=(-1,C,1)); luz((-6.5,C-3,2.2),(1,.62,.35),170,3,'AREA',a=(-1,C,1.1)); luz((4.5,C+3.5,5),(1,.36,.08),900,3,'AREA',a=(-1,C,1.2)); luz((4.5,C-3.8,5),(1,.36,.08),900,3,'AREA',a=(-1,C,1.2))
luz((27,CY+9,11),(1,.33,.07),11000,6,'AREA',a=(17,CY,9)); luz((27,CY-10,12),(1,.33,.07),12000,6,'AREA',a=(17,CY,9)); luz((11.5,CY+2,1.5),(1,.40,.10),420,2,'AREA',a=(18,CY,9)); luz((1,12,17),(.40,.52,1),4200,6,'AREA',a=(17,CY,9))
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.03,.035,.07,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
cm=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cm); S.collection.objects.link(co); S.camera=co
if MODO=='a': co.location=(-7.4,C+1.0,1.05); cm.lens=29; ob=(6,C+1.0,2.6); cm.shift_x=-.07; cm.shift_y=.050; S.render.resolution_x,S.render.resolution_y=2200,1238
else: co.location=(-7.6,C,1.35); cm.lens=33; cm.sensor_fit='HORIZONTAL'; cm.sensor_width=24; ob=(6,C,3.4); cm.shift_y=-.335; S.render.resolution_x,S.render.resolution_y=1080,2160
co.rotation_euler=(Vector(ob)-co.location).to_track_quat('-Z','Y').to_euler(); V.update()
from bpy_extras.object_utils import world_to_camera_view as wc
J={}
for k,p in FU.items():
    a=wc(S,co,Vector(p)); b_=wc(S,co,Vector(p)+Vector((0,0,1))); J[k]=[round(a.x,4),round(1-a.y,4),round(b_.y-a.y,4)]
json.dump(J,open(OUT.replace('.png','.json'),'w')); print('J',J)
S.render.resolution_percentage=int(ESC*100); S.render.engine='CYCLES'; S.cycles.samples=SA; S.cycles.use_denoising=True; S.cycles.max_bounces=4; S.cycles.transparent_max_bounces=24; S.view_settings.view_transform='Standard'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'
if A.get('rec'): S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=[float(q) for q in A['rec'].split(',')]
def saca(n): S.render.filepath=OUT.replace('.png',n+'.png'); bpy.ops.render.render(write_still=True)
if A.get('capas','1')=='1':
    for o in HOB:o.visible_camera=False
    saca('_f')
    for o in bpy.data.objects:
        if o.type=='MESH':o.visible_camera=o in HOB
    S.render.film_transparent=True; saca('_h')
    for o in bpy.data.objects:
        if o.type=='MESH':o.visible_camera=o not in HOB
    S.render.film_transparent=False
else: saca('')
# distancia del fondo
md=bpy.data.materials.new('dist'); N,L=nodo(md); N.clear(); o=N.new('ShaderNodeOutputMaterial'); e=N.new('ShaderNodeEmission'); cd=N.new('ShaderNodeCameraData'); k=N.new('ShaderNodeMapRange'); k.inputs[1].default_value=6; k.inputs[2].default_value=80; L.new(cd.outputs['View Distance'],k.inputs[0]); L.new(k.outputs[0],e.inputs[0]); L.new(e.outputs[0],o.inputs[0])
for ob_ in bpy.data.objects:
    for m in list(ob_.modifiers):
        if m.type=='SOLIDIFY': ob_.modifiers.remove(m)
    if ob_.type=='LIGHT' or ob_.name.startswith('d') and ob_.name.split('.')[0]=='d': ob_.hide_render=True
V.material_override=md; S.cycles.samples=4; S.view_settings.view_transform='Raw'; saca('_d')
