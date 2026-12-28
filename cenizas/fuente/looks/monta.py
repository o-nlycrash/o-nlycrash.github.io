# cabeza + peinados + barba ya encajados, para mirar
import bpy,json,sys,math
from mathutils import Matrix,Vector
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;A=json.load(open('ajuste.json'))
def trae(f,s=(1,1,1),t=(0,0,0)):
    bpy.ops.object.select_all(action='DESELECT');bpy.ops.import_scene.gltf(filepath=f);O=[o for o in bpy.context.selected_objects if o.type=='MESH'];R=[]
    for o in O:
        W=o.matrix_world.copy();o.parent=None;o.data.transform(W);o.matrix_world=Matrix()
        for v in o.data.vertices: c=v.co; v.co=Vector((c.x*s[0]+t[0],c.y*s[2]-t[2],c.z*s[1]+t[1]))
        if f.startswith('pelo2'):
            for v in o.data.vertices:
                k=max(0,min(1,(.66-v.co.z)/.5)); q=1-.50*k; v.co.y*=q; v.co.x=(v.co.x+.06)*(1-.38*k)-.06-.05*k; v.co.z-=.10*k*k
        if f.startswith('seg3'):
            for v in o.data.vertices:
                z=v.co.z; v.co.z=z if z<.80 else .80+(z-.80)*.52; v.co.z-=.052
        R.append(o)
    return R
def tinte(o,c,gris=1,g=1.0):
    m=o.data.materials[0].copy();o.data.materials.clear();o.data.materials.append(m);n=m.node_tree;im=[x for x in n.nodes if x.type=='TEX_IMAGE'][0];p=[x for x in n.nodes if x.type=='BSDF_PRINCIPLED'][0]
    bw=n.nodes.new('ShaderNodeRGBToBW');ml=n.nodes.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=g;mx=n.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;mx.inputs[7].default_value=(*c,1)
    n.links.new(im.outputs[0],bw.inputs[0]);n.links.new(bw.outputs[0],ml.inputs[0]);n.links.new(ml.outputs[0],mx.inputs[6]);n.links.new(mx.outputs[2],p.inputs['Base Color']);p.inputs['Metallic'].default_value=0;p.inputs['Roughness'].default_value=.8
def mueve(R,x,z,a):
    for o in R:o.matrix_world=Matrix.Translation((x,0,z))@Matrix.Rotation(a,4,'Z')
COL=[(.75,.16,.05),(.95,.75,.35),(.10,.07,.06),(.35,.17,.08),(.85,.85,.95)]
def cabeza():
    R=trae('cabeza2_d.glb');return R
CJ=[['pelo1'],['pelo3'],['pelo2'],['barba1'],['pelo1','barba1']]
H={'pelo2':([1.30,1.19,1.27],[-.150,.128,0]),'barba1':([.56]*3,[.165,.125,0])};H.update({k:A[k] for k in A});
try:H.update(json.load(open('mano.json')))
except Exception:pass
F={'pelo1':['seg1_tripo_part_0.glb','seg1_tripo_part_1.glb'],'pelo3':['seg3_tripo_part_0.glb'],'pelo2':['pelo2_d.glb'],'barba1':['barba1_d.glb']}
for i,c in enumerate(CJ):
    for j,a in enumerate([-math.pi/2,-math.pi/2+.9,-math.pi/2+math.pi*.5]):
        R=cabeza()
        for k in c:
            for f in F[k]:
                for o in trae(f,*H[k]): tinte(o,COL[i],g=3.2);R.append(o)
        mueve(R,i*1.15,-j*1.15,a)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.52,.58,1)
l=bpy.data.lights.new('l','SUN');l.energy=2.4;L=bpy.data.objects.new('l',l);L.rotation_euler=(.8,.2,-.5);S.collection.objects.link(L)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=5.8;C=bpy.data.objects.new('c',c);C.location=(2.3,-9,-.55);C.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(C);S.camera=C
S.render.engine='CYCLES';S.cycles.samples=10;S.cycles.use_denoising=False;S.render.resolution_x=1700;S.render.resolution_y=1020;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='JPEG';S.render.filepath='/tmp/mo.jpg';bpy.ops.render.render(write_still=True)
