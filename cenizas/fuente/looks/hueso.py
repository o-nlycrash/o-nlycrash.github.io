# esqueleto + animaciones de un cuerpo que ya sirve -> cuerpo nuevo: python3 hueso.py NUEVO DONANTE
import bpy,sys,numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
X,D=sys.argv[1:3]
# hombro codo muneca punta | cuello(y) cadera(y) pierna rodilla tobillo | fondo: hombro cadera cuello
PT={'enano':[(250, 200), (190, 255), (115, 285), (40, 320), 165, 375, (303, 400), (288, 545), (270, 650), 835, 850, 850],
'enana':[(272, 215), (190, 232), (100, 228), (35, 228), 165, 350, (308, 385), (240, 535), (195, 645), 842, 852, 862],
'elfa':[(285, 188), (205, 200), (120, 202), (60, 198), 155, 335, (312, 360), (258, 505), (215, 640), 848, 855, 855],
'elfoN':[(275, 190), (225, 250), (155, 310), (110, 360), 145, 330, (312, 360), (260, 530), (222, 640), 845, 850, 858],
'mercader':[(275, 195), (205, 235), (125, 240), (68, 237), 165, 345, (308, 380), (255, 540), (228, 655), 845, 850, 858],
'especiera':[(278, 200), (218, 235), (145, 265), (80, 285), 155, 320, (315, 360), (285, 520), (268, 640), 840, 850, 855],
'chaman':[(275, 250), (200, 300), (130, 320), (65, 340), 225, 390, (318, 415), (292, 555), (268, 655), 840, 850, 850],
'nordica':[(275, 195), (225, 260), (155, 310), (105, 345), 155, 335, (312, 375), (262, 540), (225, 645), 840, 850, 860],
'nordico':[(268, 222), (205, 255), (130, 237), (50, 222), 180, 385, (318, 405), (300, 560), (288, 665), 852, 862, 860],
'capitana':[(288, 180), (205, 198), (125, 200), (62, 207), 148, 325, (318, 360), (275, 520), (240, 645), 835, 850, 850],
'guardiana':[(288, 165), (195, 178), (105, 170), (58, 168), 140, 318, (318, 350), (290, 500), (258, 640), 840, 850, 852],
'sacerdotisa':[(285, 180), (200, 180), (115, 172), (50, 172), 148, 320, (318, 360), (290, 520), (262, 650), 842, 852, 852],
'rey':[(285,168),(195,175),(110,170),(45,172),145,315,(315,350),(285,525),(250,650),848,855,860],
'florista':[(288, 195), (205, 215), (120, 222), (68, 228), 155, 310, (325, 350), (320, 510), (312, 650), 842, 850, 855],
'granjero':[(278, 215), (190, 232), (110, 225), (45, 228), 180, 370, (315, 390), (275, 530), (255, 650), 838, 850, 852],
'renaM':[(262,150),(185,190),(98,208),(38,238),92,318,(312,330),(272,515),(245,655),832,850,836],
'renaF':[(275,195),(238,272),(208,350),(180,395),160,345,(318,362),(292,515),(278,655),832,852,836],
'segaM':[(270,145),(187,228),(128,310),(110,365),112,330,(318,343),(245,515),(212,648),845,857,848],
'segaF':[(283,140),(198,222),(140,278),(116,325),105,330,(316,333),(280,488),(262,640),845,860,848],
'feniF':[(290,180),(212,235),(122,275),(80,315),158,345,(315,350),(253,500),(208,645),848,853,846],
'hielF':[(283,128),(190,138),(115,150),(40,175),105,322,(316,327),(262,490),(212,635),850,860,848],
'dragF':[(283,138),(200,212),(145,300),(125,365),100,330,(314,335),(272,495),(240,645),845,858,850]}[X]
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'R_{D}_d.glb')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; md=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); arm.data.pose_position='REST'; bpy.context.view_layer.update()
old=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{X}_d.glb'); mt=max((o for o in set(bpy.data.objects)-old if o.type=='MESH'),key=lambda o:len(o.data.vertices))
def V(o): a=np.array([o.matrix_world@v.co for v in o.data.vertices]); return a
vd,vt=V(md),V(mt); vd0=vd.copy(); vt[:,2]-=vt[:,2].min()
nm=[b.name for b in arm.data.bones]; cor=lambda n:n.split(':')[-1]; J={cor(b.name):np.array(arm.matrix_world@b.head_local) for b in arm.data.bones}; TL={cor(b.name):np.array(arm.matrix_world@b.tail_local) for b in arm.data.bones}
gi={g.index:g.name for g in md.vertex_groups}; ix={n:i for i,n in enumerate(nm)}; Wd=np.zeros((len(vd),len(nm)))
for v in md.data.vertices:
    for g in v.groups:
        if gi[g.group] in ix: Wd[v.index,ix[gi[g.group]]]=g.weight
Wd/=np.maximum(Wd.sum(1,keepdims=True),1e-9)
cyd=(vd[:,1].min()+vd[:,1].max())/2; cyt=(vt[:,1].min()+vt[:,1].max())/2; vt[:,1]-=cyt
# en pantalla: derecha = +y de blender (z de trimesh negado)
def P(p,f,l): return np.array([(f-850)/650,(p[0]-350)/650*(1 if l=='R' else -1),(700-p[1])/650])
L_=J['LeftArm'][1]; sR=-1 if L_>0 else 1   # lado de pantalla de cada brazo
def lado(l): return 'R' if (J[l+'Arm'][1]<0) else 'L'
Tn={}
def fondo(V_,q,r=.05): s=(abs(V_[:,1]-q[1])<r*.7)&(abs(V_[:,2]-q[2])<r*.7); return (np.percentile(V_[s,0],10)+np.percentile(V_[s,0],90))/2
for l in('Left','Right'):
    s=lado(l); a=P(PT[0],PT[9],s); Tn[l+'Arm']=a
    for n,k in(('ForeArm',1),('Hand',2)): q=P(PT[k],850,s); q[0]=fondo(vt,q)+J[l+n][0]-fondo(vd,J[l+n]); Tn[l+n]=q
    q=P(PT[3],850,s); q[0]=Tn[l+'Hand'][0]+.02; Tn[l+'Tip']=q
    Tn[l+'UpLeg']=P(PT[6],PT[10],s)
    for n,k in(('Leg',7),('Foot',8)): q=P(PT[k],850,s); q[0]=fondo(vt,q)+J[l+n][0]-fondo(vd,J[l+n]); Tn[l+n]=q
Tn['Hips']=P((350,PT[5]),PT[10],'R'); Tn['Neck']=P((350,PT[4]),PT[11],'R'); jh,jn=J['Hips'],J['Neck']
for n in('Spine','Spine1','Spine2','LeftShoulder','RightShoulder'):
    u=(J[n][2]-jh[2])/(jn[2]-jh[2]); b=Tn['Hips']*(1-u)+Tn['Neck']*u; b0=jh*(1-u)+jn*u; Tn[n]=b+(J[n]-b0)*np.array([1,1,0])
print(X,{k:v.round(3).tolist() for k,v in Tn.items() if k in('LeftArm','LeftForeArm','LeftHand','LeftUpLeg','LeftLeg','LeftFoot','Neck','Hips')})
s=((Tn['Neck']-Tn['LeftFoot'])[2])/((J['Neck']-J['LeftFoot'])[2]); print('escala',round(s,3))
def rot(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
M=np.zeros((len(nm),3,4)); par={cor(b.name):cor(b.parent.name) if b.parent else None for b in arm.data.bones}
def pon(n,h0,h1,d0=None,d1=None):
    if d0 is None: A=np.eye(3)*s
    else: u=d0/np.linalg.norm(d0); r=np.linalg.norm(d1)/np.linalg.norm(d0); A=rot(d0,d1)@(np.eye(3)*s+(r-s)*np.outer(u,u))
    M[[i for i,x in enumerate(nm) if cor(x)==n][0]]=np.c_[A,h1-A@h0]
tips={}
for l in('Left','Right'):
    hv=vd[(Wd[:,[i for i,x in enumerate(nm) if l+'Hand' in x]].sum(1)>.6)]; tips[l]=hv[np.argsort(hv[:,2])[:200]].mean(0)
hecho={}
for n0 in nm:   # padres primero
    n=cor(n0); l='Left' if n.startswith('Left') else 'Right'; r=n[len(l):]; a=J[n]
    if n in('Hips','Spine','Spine1','Spine2'):
        c={'Hips':'Spine','Spine':'Spine1','Spine1':'Spine2','Spine2':'Neck'}[n]; pon(n,a,Tn[n],J[c]-a,Tn[c]-Tn[n])
    elif n=='Neck' : pon(n,a,Tn[n])
    elif n.startswith(l) and r in('Shoulder','Arm','ForeArm','UpLeg','Leg'):
        c=l+{'Shoulder':'Arm','Arm':'ForeArm','ForeArm':'Hand','UpLeg':'Leg','Leg':'Foot'}[r]; pon(n,a,Tn[n],J[c]-a,Tn[c]-Tn[n])
    elif n.startswith(l) and r=='Hand': d0=tips[l]-a;d1=Tn[l+'Tip']-Tn[n]; pon(n,a,Tn[n],d0,d1/np.linalg.norm(d1)*np.linalg.norm(d0)*s)
    elif n.startswith(l) and r=='Foot': pon(n,a,Tn[n])
    else: M[ix[n0]]=M[ix[[x for x in nm if cor(x)==par[n]][0]]]
def lleva(W,v): A=np.einsum('vb,bij->vij',W,M); return A,np.einsum('vij,vj->vi',A[:,:,:3],v)+A[:,:,3]
_,vp=lleva(Wd,vd)
def norm(o,v):
    f=np.array([list(p.vertices) for p in o.data.polygons]); n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); N=np.zeros_like(v)
    for k in range(3): np.add.at(N,f[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12),f
Nd,_=norm(md,vp); Nt,ft=norm(mt,vt)
d,i=cKDTree(vp).query(vt,k=24); print('distancia media %.4f p95 %.4f'%(d[:,0].mean(),np.percentile(d[:,0],95)))
c=(d+.02*(1-(Nd[i]*Nt[:,None]).sum(2)))**2+1e-6; w=1/c**2; w/=w.sum(1,keepdims=True); Wt=np.einsum('vk,vkb->vb',w,Wd[i])
if X=='feniF':   # el fuego del hombro no se acuesta con el brazo
    q=np.clip((vt[:,2]-.80)/.03,0,1)*np.clip((abs(vt[:,1])-.085)/.02,0,1)*.8
    for l in('Left','Right'):
        for r_ in('Arm','ForeArm'):
            a_=[i_ for i_,x in enumerate(nm) if cor(x)==l+r_][0]; b_=[i_ for i_,x in enumerate(nm) if cor(x)==l+'Shoulder'][0]; t_=Wt[:,a_]*q; Wt[:,a_]-=t_; Wt[:,b_]+=t_
# alisado sobre la malla (juntando vertices repetidos)
u,inv=np.unique(np.round(vt,5),axis=0,return_inverse=True); inv=inv.ravel(); f=inv[ft]; e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); n=len(u); A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),shape=(n,n)).tocsr(); A.data[:]=1; A=diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
U=np.zeros((n,len(nm))); np.add.at(U,inv,Wt); U/=np.bincount(inv)[:,None]
for k in range(40): U=.4*U+.6*(A@U)
Wt=U[inv]; Wt[Wt<.02]=0; Wt/=Wt.sum(1,keepdims=True)
A_,_=lleva(Wt,vt); vr=np.linalg.solve(A_[:,:,:3],(vt-A_[:,:,3])[...,None])[...,0]
np.savez(f'/tmp/warp_{X}.npz',o=(vt+[0,cyt,0])[ft].mean(1)[:,[0,2,1]]*[1,1,-1]-[0,.5,0],n=vr[ft].mean(1)[:,[0,2,1]]*[1,1,-1])
from mathutils import Matrix,Vector
mt.parent=None; mt.matrix_world=md.matrix_world.copy(); wi=np.array(md.matrix_world.inverted()); co=vr@wi[:3,:3].T+wi[:3,3]; mt.data.vertices.foreach_set('co',co.ravel()); mt.data.update()
mt.vertex_groups.clear(); G=[mt.vertex_groups.new(name=n) for n in nm]
for b in range(len(nm)):
    q=np.round(Wt[:,b],3)
    for val in np.unique(q[q>0]): G[b].add(np.where(q==val)[0].tolist(),float(val),'REPLACE')
bpy.data.objects.remove(md); mt.parent=arm; mt.matrix_world=Matrix(np.linalg.inv(wi).tolist()); mo=mt.modifiers.new('a','ARMATURE'); mo.object=arm
for o in list(bpy.data.objects):
    if o not in(arm,mt) and o is not arm.parent and o.type in('EMPTY','MESH'): bpy.data.objects.remove(o)
arm.data.pose_position='POSE'
bpy.ops.export_scene.gltf(filepath=f'R_{X}_d.glb',export_image_format='AUTO',export_animations=True,export_animation_mode='ACTIONS')
print('ok',X,[a.name for a in bpy.data.actions])
