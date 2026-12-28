# cabeza un poco mas grande y mas arriba, para que se lea desde la camara del juego: python3 cabe.py cuerpo escala subir
import bpy,sys,numpy as np,shutil,os
X,s,u=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
if not os.path.exists(f'sincab/{X}.glb'): shutil.copy(f'R_{X}_d.glb',f'sincab/{X}.glb')
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'sincab/{X}.glb')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); arm.data.pose_position='REST'
b=[b for b in arm.data.bones if b.name.split(':')[-1]=='Head'][0]; H=np.array(arm.matrix_world@b.head_local); W=np.array(m.matrix_world); Wi=np.linalg.inv(W)
gs={g.index for g in m.vertex_groups if g.name.split(':')[-1] in('Head','HeadTop_End')}; n=len(m.data.vertices); w=np.zeros(n)
for v in m.data.vertices:
    for g in v.groups:
        if g.group in gs: w[v.index]+=g.weight
P=np.array([v.co for v in m.data.vertices]); Q=(W@np.c_[P,np.ones(n)].T).T[:,:3]; w=w*w*(3-2*w); Q=Q+((Q-H)*(s-1)+np.array([0,0,u]))*w[:,None]
R=(Wi@np.c_[Q,np.ones(n)].T).T[:,:3]; m.data.vertices.foreach_set('co',R.ravel().astype(np.float32)); m.data.update()
for o in list(bpy.data.objects):
    if o.type=='MESH' and o is not m: bpy.data.objects.remove(o)
arm.data.pose_position='POSE'; bpy.ops.export_scene.gltf(filepath=f'R_{X}_d.glb',export_image_format='AUTO',export_animations=True,export_animation_mode='ACTIONS'); print('ok',X,(w>.5).sum())
