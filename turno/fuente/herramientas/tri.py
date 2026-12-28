import bpy,glob,cv2,numpy as np
from mathutils import Vector,Matrix
O='/mnt/user-data/outputs/u/T/'
for n,h in(('caballito',1.45),('inodoro',.86),('lavabo',.62)):
    bpy.ops.wm.read_factory_settings(use_empty=True); d='/home/claude/tri/'+n+'/'; bpy.ops.import_scene.fbx(filepath=glob.glob(d+'*.fbx')[0]); K=[x for x in bpy.data.objects if x.type=='MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for x in K: x.select_set(True)
    bpy.context.view_layer.objects.active=K[0]; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(K)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    c=[Vector(v) for v in o.bound_box]; mi=Vector((min(v[i] for v in c) for i in range(3))); ma=Vector((max(v[i] for v in c) for i in range(3))); s=h/(ma.z-mi.z); giro=Matrix.Rotation(-1.5707963 if n!='caballito' else 0,4,'Z'); q=(mi+ma)/2; q.z=mi.z; o.data.transform(giro@Matrix.Scale(s,4)@Matrix.Translation(-q))
    m=bpy.data.materials.new('x_'+n); o.data.materials.clear(); o.data.materials.append(m); o.name=o.data.name=n
    for p in o.data.polygons: p.material_index=0
    for x in [x for x in bpy.data.objects if x!=o]: bpy.data.objects.remove(x)
    o.select_set(True); bpy.ops.export_scene.fbx(filepath=O+n+'.fbx',use_selection=True,apply_scale_options='FBX_SCALE_ALL',axis_forward='-Z',axis_up='Y',bake_space_transform=True,path_mode='STRIP',mesh_smooth_type='OFF',use_tspace=False)
    f=glob.glob(d+'*.fbm/')[0]; cv2.imwrite(O+f'x_{n}_c.jpg',cv2.imread(f+'model_basecolor.jpg'),[1,91]); cv2.imwrite(O+f'x_{n}_n.jpg',cv2.imread(f+'model_normal.jpg'),[1,91]); r=cv2.imread(f+'model_roughness.jpg',0); t=cv2.imread(f+'model_metallic.jpg',0); cv2.imwrite(O+f'x_{n}_a.jpg',np.dstack([t,r,np.full_like(r,255)]),[1,91])
    print('@',n,len(o.data.polygons),[round(v,2) for v in o.dimensions],cv2.imread(O+f'x_{n}_c.jpg').shape)
