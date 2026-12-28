import bpy,sys,math,os
from mathutils import Vector,Quaternion,Matrix
O='/mnt/user-data/outputs/u/T/'; bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; col=bpy.context.collection
# Unity (x,y,z) -> Blender (x,z,y): espejo; triangulos invertidos
def v(s): return tuple(float(k) for k in s.split(','))
MT={}
TX={'azulejo':('e_azulejo',1.5,(.74,.8,.76)),'muro':('e_muro',2.2,(.86,.86,.8)),'bano':('e_bano',1.6,(.72,.78,.74)),'piso':('e_piso',1.8,(.8,.8,.8)),'linoleo':('e_linoleo',1.5,(.62,.6,.58)),'cemento':('e_muro',2.4,(.4,.39,.37)),'techo':('e_techo',1.3,(.92,.91,.86)),'mancha':('e_mancha',1.6,(.8,.76,.66)),'cortina':('e_cortina',1.5,(1,1,1)),'cortina2':('e_cortina2',1.5,(1.5,1.5,1.5)),'cortinaM':('e_cortina2',1.5,(1.5,1.5,1.5)),'mampara':('e_puerta',1.7,(.42,.55,.52)),'mampara2':('e_puerta',1,(.42,.55,.52)),'laminado':('e_pintura',1.5,(.74,.7,.6)),'pintura':('e_pintura',2,(.56,.62,.57)),'puerta':('e_puerta',2.2,(.9,.95,1)),'puerta3':('e_puerta',1,(.9,.95,1))}
FL={'marco':(.03,.032,.034),'aluminio':(.3,.31,.3),'negro':(.02,.02,.02),'luna':(.6,.65,.63),'vidrio':(.2,.2,.2),'madera':(.3,.2,.1),'alfombra':(.15,.04,.04),'tubo_on':(1,1,1)}
def mat(n):
    if n in MT: return MT[n]
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.6; t=None
    if n in TX: t,esc,c=TX[n]; t=O+t+'_c.jpg'
    elif ':' in n: t=O+n.split(':')[1]; t=t+'.jpg' if os.path.exists(t+'.jpg') else t+'.png'; c=(1,1,1)
    elif os.path.exists(O+n+'_c.jpg'): t=O+n+'_c.jpg'; c=(1,1,1)
    if t:
        q=nt.nodes.new('ShaderNodeTexImage'); q.image=bpy.data.images.load(t); x=nt.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; x.inputs[7].default_value=(*[min(k,1.5)**(1 if n in TX else 1) for k in c],1); nt.links.new(q.outputs[0],x.inputs[6]); nt.links.new(x.outputs[2],b.inputs['Base Color'])
        if n.startswith('luz:'): nt.links.new(q.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1
    else: b.inputs['Base Color'].default_value=(*FL.get(n,(.5,.48,.4)),1)
    if n=='luna': b.inputs['Metallic'].default_value=1; b.inputs['Roughness'].default_value=.06
    if n=='aluminio': b.inputs['Metallic'].default_value=.6
    if n=='piso': b.inputs['Roughness'].default_value=.22
    MT[n]=m; return m
Q={};PR=[];box=[]
for l in open('/home/claude/cs/geo.txt'):
    p=l.strip().split('|')
    if p[0]=='Q': Q.setdefault(p[1],[]).append([v(k) for k in p[2:6]])
    elif p[0] in 'FKP': PR.append((p[0],p[1],v(p[2]),v(p[3]),v(p[4])))
    else: box.append((int(p[1]),v(p[2]),v(p[3])))
for n,qs in Q.items():
    V=[];U=[];F=[]
    esc=TX[n][1] if n in TX else 1
    for q in qs:
        a,b,c=map(Vector,q[:3]); nn=(b-a).cross(c-a); i=len(V); V+=[(x,z,y) for x,y,z in q]; F.append((i+3,i+2,i+1,i)); k=max(range(3),key=lambda j:abs(nn[j])); U+=[((x,z) if k==1 else (z,y) if k==0 else (x,y)) for x,y,z in q][::-1]
    m=bpy.data.meshes.new(n); m.from_pydata(V,[],F); uv=m.uv_layers.new(); 
    for i,u in enumerate(U): uv.data[i].uv=(u[0]/esc,u[1]/esc)
    m.materials.append(mat(n)); col.objects.link(bpy.data.objects.new(n,m))
MM=Matrix(((1,0,0,0),(0,0,1,0),(0,1,0,0),(0,0,0,1))); cache={}
def cubo(kind):
    if kind=='Cube': bpy.ops.mesh.primitive_cube_add(size=1)
    elif kind=='Quad': bpy.ops.mesh.primitive_plane_add(size=1); 
    else: bpy.ops.mesh.primitive_cylinder_add(radius=.5,depth=2)
    o=bpy.context.object; me=o.data; bpy.data.objects.remove(o)
    if kind=='Quad': me.transform(Matrix.Rotation(math.pi/2,4,'X')) # mira a -y (unity -z)
    return me
for t,n,p,r,s in PR:
    M=Matrix.Translation(p)@Quaternion((r[3],r[0],r[1],r[2])).to_matrix().to_4x4()@Matrix.Diagonal((*s,1)); 
    if t=='P':
        k,mt=n.split(':',1); me=cache.get(k) or cache.setdefault(k,cubo(k)); me2=me.copy(); me2.materials.clear(); me2.materials.append(mat(mt)); o=bpy.data.objects.new(n,me2); col.objects.link(o); o.matrix_world=MM@M@MM
        if k=='Quad':
            for a in me2.uv_layers[0].data: pass
    else:
        if n not in cache:
            a=set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=O+n); o=[q for q in bpy.data.objects if q not in a and q.type=='MESH']; me=o[0].data; me.transform(o[0].matrix_world); 
            for i,q in enumerate(me.materials): k=q.name.split('.')[0]; me.materials[i]=mat('x_maniqui' if n.startswith('m_') and 'hueco' not in k else k if os.path.exists(O+k+'_c.jpg') else 'negro')
            # en blender mira a -Y; en unity a +Z => girar 180
            me.transform(Matrix.Rotation(math.pi,4,'Z')); cache[n]=me
            for q in o: bpy.data.objects.remove(q)
            for q in [q for q in bpy.data.objects if q not in a]: bpy.data.objects.remove(q)
        o=bpy.data.objects.new(n,cache[n]); col.objects.link(o); o.matrix_world=MM@M@MM
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
def area(x,y,z,e,c,a,b): l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=a; l.size_y=b; l.energy=e; l.color=c; o=bpy.data.objects.new('a',l); o.location=(x,z,y); col.objects.link(o)
area(-5.2,2.75,25.8,60,(.78,1,.84),1.2,.2); area(-10.4,2.75,22.6,60,(.8,.97,.9),.2,1.2); area(4.8,2.75,21.6,50,(1,.84,.6),1.2,.2); area(0,2.75,22.5,60,(.8,.97,.9),1.2,.2)
l=bpy.data.lights.new('s','SPOT'); l.energy=300; l.color=(1,.62,.3); l.spot_size=1.36; o=bpy.data.objects.new('s',l); o.location=(-14.6,22.2,2.7); o.rotation_euler=Vector((-.28,0,-1)).to_track_quat('-Z','Y').to_euler(); col.objects.link(o)
c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); col.objects.link(c); sc.camera=c; c.data.angle=math.radians(88); fl=bpy.data.lights.new('f','SPOT'); fl.energy=120; fl.spot_size=1.2; fo=bpy.data.objects.new('f',fl); col.objects.link(fo)
sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=960; sc.render.resolution_y=540; sc.view_settings.exposure=.6
S={'banos':((-3.9,24.5),(-6.2,1.1,27.4)),'lavabos':((-4.4,26.6),(-7.4,1.0,25.4)),'comida':((-8.3,22.7),(-14,1,21.6)),'barra':((-11.6,21.6),(-12.6,1.5,26)),'caballito':((-13.0,22.9),(-15.6,.8,22.1)),'bodega':((3.0,21.6),(6,1.1,19.2)),'estantes':((4.3,20.0),(6.3,1,23.9)),'lateral':((-1,22.6),(-7,1.2,22.8)),'pasillo':((-1.4,19.8),(2.4,1.2,21.6))}
if len(sys.argv)>1 and sys.argv[1]!='todo': S={k:S[k] for k in sys.argv[1].split(',')}
for n,(p,q) in S.items():
    c.location=(p[0],p[1],1.57); d=Vector((q[0],q[2],q[1]))-c.location; c.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); fo.location=c.location+Vector((0,0,-.2)); fo.rotation_euler=c.rotation_euler; sc.render.filepath=f'/home/claude/cs/v_{n}.jpg'; sc.render.image_settings.file_format='JPEG'; bpy.ops.render.render(write_still=True)
