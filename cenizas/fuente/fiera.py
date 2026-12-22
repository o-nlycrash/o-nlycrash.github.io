from math import sin,cos,pi
for x in list(bpy.data.actions): bpy.data.actions.remove(x)
a.animation_data_clear(); S.render.fps=24
for b in a.pose.bones: b.matrix_basis.identity(); b.rotation_mode='QUATERNION'
bpy.context.view_layer.update(); W=a.matrix_world.copy(); P=a.pose.bones; LOBO=n=='lobo'
T='tripo::' 
if n=='lobo':
    MW=m.matrix_world; G={g.index:g.name for g in m.vertex_groups}; nx=0
    for v in m.data.vertices:
        c=MW@v.co; dl=c.y<0
        for gi,wt in [(g.group,g.weight) for g in v.groups]:
            nm=G[gi]
            if (dl and '1_' in nm and 'Limb' in nm) or (not dl and '0_' in nm and 'Limb' in nm):
                m.vertex_groups[gi].remove([v.index]); k=('0_' if dl else '1_')+('Left' if c.x>0 else 'Right')+('_Limb_3' if c.z<.06 else '_Limb_2' if c.z<.15 else '_Limb_0'); m.vertex_groups[T+k].add([v.index],wt,'ADD'); nx+=1
    print('OK pesos corregidos',nx)
def nom(x): return x if x in P else T+x
if LOBO: # mira a -y
    F=Vector((0,-1,0)); L=[('0_Left_Limb_2','0_Left_Limb_3',3,0,.13),('0_Right_Limb_2','0_Right_Limb_3',3,.5,.13),('1_Left_Limb_2','1_Left_Limb_3',3,.5,.13),('1_Right_Limb_2','1_Right_Limb_3',3,0,.13)]
    A,AP,ALZ,NW,NI=.27,.50,.095,48,72
else:    # mira a +x
    F=Vector((1,0,0)); L=[('2_Right_Limb_2','2_Right_Limb_3',3,0,0),('3_Left_Limb_3','3_Left_Limb_4',4,.5,0),('0_Left_Limb_3','0_Left_Limb_4',4,.06,0),('1_Right_Limb_3','1_Right_Limb_4',4,.56,0),
       ('2_Left_Limb_2','2_Left_Limb_3',3,.5,0),('3_Right_Limb_3','3_Right_Limb_4',4,0,0),('0_Right_Limb_3','0_Right_Limb_4',4,.56,0),('bone_46','bone_47',4,.06,0)]
    A,AP,ALZ,NW,NI=.20,.58,.085,48,72
eje=F.cross(Vector((0,0,1))) # giro que levanta la punta
em=[]
for hueso,pie,c,fase,pit in L:
    hb,pb_=P[nom(hueso)],P[nom(pie)]; e=bpy.data.objects.new('e',None); S.collection.objects.link(e); e.rotation_mode='QUATERNION'
    M=W@pb_.matrix; e.matrix_world=M.normalized(); k=hb.constraints.new('IK'); k.target=e; k.chain_count=c; k.iterations=200
    q=pb_.constraints.new('COPY_ROTATION'); q.target=e; em.append((e,M.translation.copy(),M.to_quaternion(),fase,pit))
root=P[nom('Root')]; Rm=W@root.matrix
def gira(nm,ax,ang): # giro en ejes del mundo sobre su cabeza
    p=P[nom(nm)]; R=(W@p.bone.matrix_local).to_quaternion(); from mathutils import Quaternion as Q; q=Q(ax,ang); p.rotation_quaternion=R.inverted()@q@R; p.keyframe_insert('rotation_quaternion')
def raiz(z,x=0,ax=None,ang=0):
    from mathutils import Quaternion as Q
    M=Matrix.Translation(Vector((0,0,z))+F*x)@Rm
    if ang: c=Vector((0,0,.45 if LOBO else .2)); M=Matrix.Translation(c)@Q(ax,ang).to_matrix().to_4x4()@Matrix.Translation(-c)@M
    root.matrix=W.inverted()@M; root.keyframe_insert('location'); root.keyframe_insert('rotation_quaternion')
Z=Vector((0,0,1))
def cuadro(tipo,f):
    N=NW if tipo=='walk' else NI; t=f/N; w=2*pi*t
    for e,p0,q0,fase,pit in em:
        from mathutils import Quaternion as Q
        if tipo=='walk':
            u=(t+fase)%1
            if u<AP: x=A*(.5-u/AP); z=0; g=0 if u<AP*.72 else -(u/AP-.72)/.28*.55*(pit>0); z=.0+(.030*(u/AP-.72)/.28 if u>AP*.72 and pit else 0)
            else:
                v=(u-AP)/(1-AP); s_=v*v*(3-2*v); x=A*(-.5+s_); z=ALZ*sin(pi*v)**.9+(.030*(1-v)**2 if pit else 0); g=-(.55*(1-v)+.45*sin(pi*v))*(pit>0)
        else: x=z=g=0
        e.location=p0+F*x+Z*z; e.rotation_quaternion=Q(eje,g)@q0; e.keyframe_insert('location'); e.keyframe_insert('rotation_quaternion')
    if LOBO:
        if tipo=='walk':
            raiz(-.045+.014*cos(2*w),0,eje,.035*sin(2*w+.6))
            gira('Spine_1',Z,.05*sin(w)); gira('Spine_2',eje,-.03*sin(2*w+.6)); gira('Spine_3',eje,-.22+.05*sin(2*w+1.4)); gira('Head_1',eje,.10-.04*sin(2*w+1.4))
            gira('bone_23',eje,-.35+.07*sin(2*w)); 
            for i_,q in enumerate(('bone_24','bone_25','Tail_0','Tail_1')): gira(q,Z,.09*sin(w-.6*i_))
        else:
            raiz(-.022+.007*sin(w)); gira('Spine_2',eje,.012*sin(w)); gira('Spine_3',eje,-.10+.05*sin(w+.6)); gira('Head_1',Z,.16*sin(w)); gira('Head_2',eje,.05*sin(2*w))
            for i_,q in enumerate(('bone_24','bone_25','Tail_0','Tail_1')): gira(q,Z,.10*sin(w-.7*i_))
    else:
        if tipo=='walk': raiz(-.004+.010*cos(2*w),0,F,.03*sin(w))
        else: raiz(-.012+.011*sin(w),.006*sin(w+1),eje,.03*sin(w+.5))
        k_=2 if tipo=='walk' else 3
        for s_,q in((0,'bone_20'),(2.2,'bone_25')): gira(q,eje,.16*sin(k_*w+s_)); gira(q[:-1]+str(int(q[-1])+1),eje,.12*sin(k_*w+s_+.8))
RES={}
for tipo,N in(('walk',NW),('idle',NI)):
    a.animation_data_clear(); [e.animation_data_clear() for e,*_ in em]
    for p in P: p.matrix_basis.identity()
    for f in range(0,N+1): S.frame_set(f+1); cuadro(tipo,f)
    # hornear
    mats=[]
    for f in range(0,N+1): S.frame_set(f+1); bpy.context.view_layer.update(); mats.append({p.name:p.matrix.copy() for p in P})
    RES[tipo]=mats
for p in P:
    for c in list(p.constraints): p.constraints.remove(c)
for e,*_ in em: bpy.data.objects.remove(e)
a.animation_data_clear()
def base(p,M): # local desde pose
    if p.parent: return (p.parent.bone.matrix_local.inverted()@p.bone.matrix_local).inverted()@M[p.parent.name].inverted()@M[p.name]
    return p.bone.matrix_local.inverted()@M[p.name]
A={}
for tipo,mats in RES.items():
    act=bpy.data.actions.new(tipo); a.animation_data_create(); a.animation_data.action=act; ant={}
    for f,M in enumerate(mats):
        for p in P:
            l,q,s_=base(p,M).decompose(); 
            if p.name in ant and ant[p.name].dot(q)<0: q=-q
            ant[p.name]=q; p.location=l; p.rotation_quaternion=q; p.keyframe_insert('rotation_quaternion',frame=f+1)
            if p is root or f==0 : p.keyframe_insert('location',frame=f+1)
    A[tipo]=act; act.use_fake_user=True
if LOBO: a.matrix_world=Matrix.Rotation(pi/2,4,'Z')@a.matrix_world
a.animation_data.action=None
print('VEL',n,(.27 if LOBO else .20)/AP/(NW/24))
