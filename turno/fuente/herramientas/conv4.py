import bpy,glob,os,shutil
from mathutils import Vector,Matrix
R='/home/claude/cc0/';O='/mnt/user-data/outputs/u/T/'
# nombre: (modelo, prefijos de objetos o None, max tri)
J={'mono':('plastic_monobloc_chair_01',None,1100),'mesa':('round_wooden_table_01',None,900),'estante':('steel_frame_shelves_01',None,1600),'carrito':('CoffeeCart_01',None,5000),'destapa':('plunger',None,500),'diablo':('hand_truck',None,2000),'sillarueda':('wheelchair_01',None,4500),'banco':('metal_stool_01',None,900),'micro':('vintage_microwave',None,1200)}
tex=set()
for n,(m,ob,mx) in J.items():
    f=glob.glob(R+'polyhaven-models-*/'+m+'/1k/*.gltf')[0]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f)
    M=[x for x in bpy.data.objects if x.type=='MESH']; K=[x for x in M if ob is None or x.name in ob]
    if not K: print('SIN',n,[x.name for x in M][:120]); continue
    for x in M:
        if x not in K: bpy.data.objects.remove(x)
    bpy.ops.object.select_all(action='DESELECT')
    for x in K: x.select_set(True); x.data=x.data.copy()
    bpy.context.view_layer.objects.active=K[0]; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(K)>1: bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if m.startswith(('modular_pipes','modular_airduct','modular_electric','mounted_fl')) or n=='basurero' or n=='escalera':
        c=[Vector(v) for v in o.bound_box]; mi=Vector((min(v[i] for v in c) for i in range(3))); ma=Vector((max(v[i] for v in c) for i in range(3))); q=(mi+ma)/2; q.z=mi.z if n in('basurero','escalera') else q.z; o.data.transform(Matrix.Translation(-q))
    t=sum(len(p.vertices)-2 for p in o.data.polygons)
    if t>mx: d=o.modifiers.new('d','DECIMATE'); d.ratio=mx/t; bpy.ops.object.modifier_apply(modifier='d')
    for s in o.material_slots:
        a=s.material; im={}
        for nd in a.node_tree.nodes:
            if nd.type=='TEX_IMAGE' and nd.image: 
                p=bpy.path.abspath(nd.image.filepath)
                for k,l in(('_diff','c'),('_nor_gl','n'),('_arm','a')):
                    if k in p: im[l]=p
                if '_rough' in p and 'a' not in im: im['r']=p
        key='x_'+a.name.lower().replace(' ','_').replace('.','_')
        for l,p in im.items():
            if l in 'cna': shutil.copy(p,O+key+'_'+l+'.jpg'); tex.add(key)
        if 'c' not in im: print('  mat raro',n,a.name,im,[ (i.type) for i in a.node_tree.nodes])
        a.name=key
    o.name=n; o.data.name=n
    bpy.ops.export_scene.fbx(filepath=O+n+'.fbx',use_selection=True,apply_scale_options='FBX_SCALE_ALL',axis_forward='-Z',axis_up='Y',bake_space_transform=True,path_mode='STRIP',mesh_smooth_type='OFF',use_tspace=False)
    print('@',n,t,'->',sum(len(p.vertices)-2 for p in o.data.polygons),[round(k,2) for k in o.dimensions],[s.material.name for s in o.material_slots])
