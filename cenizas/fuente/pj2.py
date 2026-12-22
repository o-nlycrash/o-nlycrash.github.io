import bpy,sys,os
D='/mnt/user-data/uploads/Personajes'; n=sys.argv[1]; NF=9000
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f'{D}/{n}.fbx')
m=[o for o in bpy.data.objects if o.type=='MESH'][0]; a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
bpy.context.view_layer.objects.active=m; m.select_set(True)
d=m.modifiers.new('d','DECIMATE'); d.ratio=NF/len(m.data.polygons)
bpy.ops.object.modifier_move_to_index(modifier='d',index=0); bpy.ops.object.modifier_apply(modifier='d')
# dedos -> mano (menos huesos)
vg=m.vertex_groups
for s in('Left','Right'):
    h=vg.get(f'mixamorig:{s}Hand') or vg.new(name=f'mixamorig:{s}Hand')
    ids={g.index for g in vg if g.name.startswith(f'mixamorig:{s}Hand') and g.name!=h.name}
    for v in m.data.vertices:
        w=sum(g.weight for g in v.groups if g.group in ids)
        if w>0: h.add([v.index],w,'ADD')
for g in list(vg):
    if 'Hand' in g.name and not g.name.endswith('Hand'): vg.remove(g)
bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all(lock_active=False)
bpy.context.view_layer.objects.active=a; bpy.ops.object.mode_set(mode='EDIT')
for b in list(a.data.edit_bones):
    if ('Hand' in b.name and not b.name.endswith('Hand')) or b.name.endswith('_End'): a.data.edit_bones.remove(b)
bpy.ops.object.mode_set(mode='OBJECT')
for p in m.data.polygons: p.use_smooth=True
im=bpy.data.images.load(f'{D}/Tex_{n}/{n}_basecolor.jpg'); im.scale(512,512)
mt=bpy.data.materials.new(n); mt.use_nodes=True; t=mt.node_tree; i=t.nodes.new('ShaderNodeTexImage'); i.image=im; b=t.nodes['Principled BSDF']; t.links.new(i.outputs[0],b.inputs['Base Color']); b.inputs['Metallic'].default_value=0
m.data.materials.clear(); m.data.materials.append(mt)
bones={b.name for b in a.data.bones}
for act in bpy.data.actions: act.name=act.name.split('|')[-1]
print('OK',n,len(m.data.polygons),len(bones))
bpy.ops.export_scene.gltf(filepath=f'/home/claude/demo/pj/{n}.glb',export_animations=True,export_animation_mode='ACTIONS',export_frame_step=3,export_force_sampling=True,export_image_format='JPEG',export_jpeg_quality=82,export_optimize_animation_size=True)
S=bpy.context.scene; bpy.ops.object.select_all(action='DESELECT')
S.render.engine='CYCLES'; S.cycles.samples=12; S.render.resolution_x=300; S.render.resolution_y=420; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.6,.6,.65,1)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=1.25; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; co.location=(0,-5,.5); co.rotation_euler=(1.5708,0,0)
l=bpy.data.lights.new('s','SUN'); l.energy=2; lo=bpy.data.objects.new('s',l); lo.rotation_euler=(.8,0,-.5); S.collection.objects.link(lo)
W=[x for x in bpy.data.actions if x.name.startswith('walk')][0]; a.animation_data_create(); a.animation_data.action=W
try: a.animation_data.action_slot=W.slots[0]
except Exception as e: print(e)
S.frame_set(14); S.render.filepath=f'/home/claude/demo/pj/{n}.png'; bpy.ops.render.render(write_still=True)
