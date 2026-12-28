import bpy,math
from mathutils import Vector,Quaternion,Matrix
O='/mnt/user-data/outputs/u/T/'; B=[]; bb={}
def v(s): return tuple(float(k) for k in s.split(','))
for l in open('geo.txt'):
    p=l.strip().split('|')
    if p[0]=='C': c,s=v(p[2]),v(p[3]); B.append(('c',[c[i]-s[i]/2 for i in range(3)],[c[i]+s[i]/2 for i in range(3)]))
    if p[0]=='K':
        if p[1] not in bb:
            bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=O+p[1]); o=[q for q in bpy.data.objects if q.type=='MESH'][0]; bb[p[1]]=[(-(w:=o.matrix_world@q.co)[0],w[2],-w[1]) for q in o.data.vertices]
        t,r,s=v(p[2]),v(p[3]),v(p[4]); q=Quaternion((r[3],r[0],r[1],r[2])); P=[q@Vector([a*b for a,b in zip(x,s)])+Vector(t) for x in bb[p[1]]]; B.append((p[1],[min(x[i] for x in P) for i in range(3)],[max(x[i] for x in P) for i in range(3)]))
    if p[0]=='F' and p[1].startswith(('m_',)): c=v(p[2]); B.append(('man',[c[0]-.2,0,c[2]-.2],[c[0]+.2,1.7,c[2]+.2]))
B=[b for b in B if b[2][1]>.18 and b[1][1]<1.7]
def cl(x,z):
    m=9;n=''
    for k,a,b in B:
        d=math.hypot(max(a[0]-x,0,x-b[0]),max(a[2]-z,0,z-b[2]))
        if d<m: m=d;n=(k,[round(q,2) for q in a],[round(q,2) for q in b])
    return m,n
R=[(-.75,-2.35),(-.55,-1.35),(.6,-1.6),(1.25,-.95),(1.2,1.2),(.1,13),(-.6,19),(-1.2,22.7),(-3.95,22.8),(-3.95,25.2),(-6.2,26.1),(-4.4,25.6),(-3.95,24.4),(-3.95,22.8),(-6.6,22.7),(-8.6,22.2),(-13,21.9),(-13.9,22.8),(-13,21.9),(-8.6,22.4),(-4,22.7),(-1.4,21.5),(-1.2,19),(1.6,21.5),(3.2,21.4),(6,22.7),(3.4,21.45),(1.2,21.45),(-.6,24),(-1.2,27.6)]
for a,b in zip(R,R[1:]):
    w=min((cl(a[0]+(b[0]-a[0])*i/60,a[1]+(b[1]-a[1])*i/60) for i in range(61)),key=lambda q:q[0]); print(a,b,round(w[0],2),'' if w[0]>.3 else w[1])
for n,x,z in(('reint bodega',6.2,23.0),('escondite',-.4,-1.9),('enchufe',-14.4,22.9),('fusible',6.2,22.9)): print(n,cl(x,z))
