# hoja de piezas sueltas (3 vistas): verco.py salida archivos...
import bpy,sys,math
from mathutils import Matrix
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
for i,f in enumerate(sys.argv[2:]):
    bpy.ops.object.select_all(action='DESELECT');bpy.ops.import_scene.gltf(filepath=f);O=[o for o in bpy.context.selected_objects if o.type=='MESH']
    P=[o.matrix_world@v.co for o in O for v in o.data.vertices];lo=[min(p[k] for p in P) for k in range(3)];hi=[max(p[k] for p in P) for k in range(3)];s=1/max(b-a for a,b in zip(lo,hi));print(f,[round(v,3) for v in lo+hi],len(P))
    for j,a in enumerate((0,-.9,math.pi/2)):
        for o in O:
            n=o.copy();S.collection.objects.link(n);n.parent=None;n.matrix_world=Matrix.Translation((i*1.1,0,-j*1.1))@Matrix.Rotation(a,4,'Z')@Matrix.Scale(s,4)@Matrix.Translation([-(x+y)/2 for x,y in zip(lo,hi)])@o.matrix_world
    for o in O: o.hide_render=True
N=len(sys.argv)-2
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.9,.95,1)
l=bpy.data.lights.new('l','SUN');l.energy=2.4;L=bpy.data.objects.new('l',l);L.rotation_euler=(.8,.2,-.5);S.collection.objects.link(L)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(N*1.1,3.3);C=bpy.data.objects.new('c',c);C.location=((N-1)*.55,-9,-1.1);C.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(C);S.camera=C
S.render.engine='CYCLES';S.cycles.samples=8;S.cycles.use_denoising=False;S.render.resolution_x=N*250;S.render.resolution_y=750;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='JPEG';S.render.filepath=sys.argv[1];bpy.ops.render.render(write_still=True)
