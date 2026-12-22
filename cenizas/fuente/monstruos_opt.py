import bpy,sys,math
from mathutils import Matrix,Vector
n=sys.argv[-1]; NF={'rata':6000,'esqueleto':7000,'guardian':9000}[n]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'd_{n}.glb')
S=bpy.context.scene; a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type=='MESH' and o is not m: bpy.data.objects.remove(o)
if n=='herrero': print([b.name for b in a.data.bones][:12], a.matrix_world, m.dimensions[:], [x.name for x in bpy.data.actions])
bpy.context.view_layer.objects.active=m; bpy.ops.object.select_all(action='DESELECT'); m.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.object.mode_set(mode='OBJECT')
d=m.modifiers.new('d','DECIMATE'); d.ratio=NF/len(m.data.polygons); bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d')
if n=='rata':
    W=m.matrix_world; I=W.inverted(); xs=[(W@v.co) for v in m.data.vertices]; print('RATA',min(p.x for p in xs),max(p.x for p in xs),min(p.z for p in xs),max(p.z for p in xs),min(p.y for p in xs),max(p.y for p in xs))
    x0=min(p.x for p in xs); k=x0+.62*(max(p.x for p in xs)-x0)*.55
    for v,p in zip(m.data.vertices,xs):
        if p.x<k and p.z<.30: q=(k-p.x)/(k-x0); p.z+=.05+.17*q; v.co=I@p
vg=m.vertex_groups; pre=[g.name for g in vg if g.name.endswith('LeftHand')][0][:-8]
for s in('Left','Right'):
    h=vg[f'{pre}{s}Hand']; ids={g.index for g in vg if g.name.startswith(h.name) and g.name!=h.name}
    for v in m.data.vertices:
        w=sum(g.weight for g in v.groups if g.group in ids)
        if w>0: h.add([v.index],w,'ADD')
for g in list(vg):
    if 'Hand' in g.name and not g.name.endswith('Hand'): vg.remove(g)
bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all(lock_active=False)
A={x.name.split('|')[-1].split('_Arm')[0]:x for x in bpy.data.actions}
def pon(act,f):
    a.animation_data_create()
    for t in list(a.animation_data.nla_tracks): a.animation_data.nla_tracks.remove(t)
    a.animation_data.action=act
    try: a.animation_data.action_slot=act.slots[0]
    except Exception as e: print(e)
    S.frame_set(f); bpy.context.view_layer.update()
ims=m.data.materials[0].node_tree.nodes; im=[x.image for x in ims if x.type=='TEX_IMAGE'][0]; im.scale(512,512)
mt=bpy.data.materials.new(n); mt.use_nodes=True; t=mt.node_tree; i=t.nodes.new('ShaderNodeTexImage'); i.image=im; b=t.nodes['Principled BSDF']; t.links.new(i.outputs[0],b.inputs['Base Color']); b.inputs['Metallic'].default_value=0; m.data.materials.clear(); m.data.materials.append(mt)
# objeto en la mano: se coloca en la pose de reposo animada y se lleva a la pose base del hueso
def color(nom,c):
    q=bpy.data.images.new(nom,8,8); q.pixels=[*c,1]*64; q.pack(); z=bpy.data.materials.new(nom); z.use_nodes=True; u=z.node_tree; w=u.nodes.new('ShaderNodeTexImage'); w.image=q; u.links.new(w.outputs[0],u.nodes['Principled BSDF'].inputs['Base Color']); return z
def caja(c,s,mat,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,0)); o=bpy.context.object; o.data.transform(Matrix.Diagonal((*s,1))); 
    if rot: o.data.transform(rot)
    o.data.transform(Matrix.Translation(c)); o.data.materials.append(mat); return o
def en_mano(objs,lado,act):
    pon(act,1); pb=a.pose.bones[f'{pre}{lado}Hand']; b=a.data.bones[pb.name]; D=a.matrix_world@b.matrix_local@(pb.matrix.inverted())@a.matrix_world.inverted()
    for o in objs:
        o.data.transform(m.matrix_world.inverted()@D); g=o.vertex_groups.new(name=pb.name); g.add(range(len(o.data.vertices)),1,'REPLACE')
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; m.select_set(True); bpy.context.view_layer.objects.active=m; bpy.ops.object.join()
def mano(lado,act):
    pon(act,1); pb=a.pose.bones[f'{pre}{lado}Hand']; p=a.matrix_world@pb.matrix; q=p.translation; e=p.col[1].xyz.normalized(); return q+e*.045
hier,mad=color('hierro',(.13,.14,.16)),color('madera',(.20,.11,.055))
if n=='herrero':
    p=mano('Right',A['idle']); R=Matrix()
    en_mano([caja(p+Vector((.07,0,0)),(.30,.022,.022),mad),caja(p+Vector((.215,0,0)),(.055,.06,.125),hier)],'Right',A['idle'])
if n=='guardia':
    p=mano('Right',A['idle']); z=.58-p.z
    en_mano([caja(p+Vector((0,0,z)),(.02,.02,1.12),mad),caja(p+Vector((0,0,z+.60)),(.02,.066,.05),hier),caja(p+Vector((0,0,z+.645)),(.018,.048,.045),hier),caja(p+Vector((0,0,z+.685)),(.016,.028,.04),hier),caja(p+Vector((0,0,z+.715)),(.014,.012,.025),hier),caja(p+Vector((0,0,z+.53)),(.03,.03,.03),hier)],'Right',A['idle'])
bpy.context.view_layer.objects.active=a; bpy.ops.object.mode_set(mode='EDIT')
for b in list(a.data.edit_bones):
    if ('Hand' in b.name and not b.name.endswith('Hand')) or b.name.endswith('_End'): a.data.edit_bones.remove(b)
bpy.ops.object.mode_set(mode='OBJECT')
for p in m.data.polygons: p.use_smooth=True
for k,x in A.items(): x.name=k
a.animation_data.action=None
print('OK',n,len(m.data.polygons),len(a.data.bones),list(A))
bpy.ops.export_scene.gltf(filepath=f'{n}.glb',export_animations=True,export_animation_mode='ACTIONS',export_frame_step=3,export_force_sampling=True,export_image_format='JPEG',export_jpeg_quality=82,export_optimize_animation_size=True)
# hoja de poses
S.render.engine='CYCLES'; S.cycles.samples=10; S.cycles.use_denoising=True; S.render.resolution_x=260; S.render.resolution_y=360; S.view_settings.view_transform='Standard'; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.7,.7,.75,1)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=1.5; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; co.location=(5,-1.6,2.2); co.rotation_euler=(Vector((0,0,.55))-co.location).to_track_quat('-Z','Y').to_euler()
l=bpy.data.lights.new('s','SUN'); l.energy=2.2; lo=bpy.data.objects.new('s',l); lo.rotation_euler=(.5,.6,0); S.collection.objects.link(lo); j=0
for k,x in A.items():
    f0,f1=x.frame_range
    for q in((.0,) if k=='idle' else (.25,.5,.75) if k!='walk' else (.2,.6)): pon(x,int(f0+(f1-f0)*q)); S.render.filepath=f'/home/claude/demo/npc/s_{n}_{j}.png'; bpy.ops.render.render(write_still=True); j+=1
