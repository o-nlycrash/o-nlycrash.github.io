# ================= LISTA DE PIEZAS
def _mov(f,x,y):
    i,j,k,l=len(Vx),len(CAJ),len(CIR),len(LUZ); f()
    for q in range(i,len(Vx)): Vx[q]=Vx[q]+Vector((x,y,0))
    for q in range(j,len(CAJ)): a,b,c,d=CAJ[q]; CAJ[q]=(round(a+x,2),round(b+x,2),round(c+y,2),round(d+y,2))
    for q in range(k,len(CIR)): a,b,r=CIR[q]; CIR[q]=(round(a+x,2),round(b+y,2),r)
    for q in range(l,len(LUZ)): a=LUZ[q]; LUZ[q]=(a[0]+x,a[1]+y,*a[2:])
PZ={}
def pz(n,f): PZ[n]=f
VD=(.070,.135,.055); NIV=(.075,.155,.12)
for i in range(3): pz(f'roble{i}',lambda i=i:roble(U(.92,1.18)))
for i in range(3): pz(f'pino{i}',lambda i=i:pinoc((1.2,1.0,.8)[i]))
for i in range(3): pz(f'pinon{i}',lambda i=i:pinoc((1.2,1.0,.8)[i],(.055,.12,.115),1))
for i in range(3): pz(f'otono{i}',lambda i=i:roble(U(.9,1.15),((.36,.12,.03),(.44,.22,.04),(.27,.07,.035))[i]))
for i in range(3): pz(f'palma{i}',lambda i=i:palmera((1.15,1.0,.85)[i],(.55,-.5,.15)[i]))
for i in range(3): pz(f'selva{i}',lambda i=i:selva_g((1.0,.86,.92)[i]) if i<2 else roble(1.15,(.040,.120,.055)))
for i in range(2): pz(f'purp{i}',lambda i=i:roble(1.05,((.17,.06,.24),(.10,.07,.26))[i],t=(.10,.075,.10)))
for i in range(3): pz(f'seco{i}',lambda i=i:gris_arbol((1.25,1.0,.8)[i]))
for i in range(3): pz(f'cactus{i}',lambda i=i:cactus((1.1,.9,.8)[i],i))
for i in range(2): pz(f'elfico{i}',lambda i=i:roble(1.45,((.085,.20,.085),(.13,.21,.07))[i],1.9,((0,0,3.0,1.25),(-1.0,.05,2.5,.95),(1.0,-.05,2.55,.95),(.2,-.5,2.3,.85),(-.1,.4,3.6,.85))))
pz('arb0',lambda:arbusto()); pz('arb1',lambda:arbusto(.8,(.075,.14,.05),(.50,.09,.10))); pz('arbs',lambda:arbusto(.9,(.20,.17,.07))); pz('arbn',lambda:arbusto(.85,(.40,.46,.54))); pz('arbo',lambda:arbusto(.85,(.34,.13,.04)))
pz('mata0',lambda:mata_(1.1)); pz('mata1',lambda:mata_(.85)); pz('helecho0',lambda:helecho(1.1)); pz('helecho1',lambda:helecho(.8)); pz('seta0',lambda:seta(1)); pz('seta1',lambda:seta(2.0,(.10,.34,.50),3,(.16,.62,1))); pz('seta2',lambda:seta(1.7,(.36,.14,.48),3,(.62,.22,1)))
for n,c,v in(('gris',STONE,0),('arena',(.36,.265,.16),0),('roja',(.30,.14,.075),0),('nieve',(.27,.31,.36),1),('negra',(.075,.068,.078),0),('hielo',(.32,.46,.60),0),('cueva',(.13,.115,.10),0),('morada',(.13,.09,.17),0)):
    pz(f'roca_{n}0',lambda c=c,v=v:roca_g(1.0,c,1.5,5,v)); pz(f'roca_{n}1',lambda c=c,v=v:roca_g(.62,c,1.1,4,v))
    for i in range(2): pz(f'monte_{n}{i}',lambda c=c,v=v,i=i:montana(4+i,c,(3.4,2.6)[i],5,v,tuple(q*1.25 for q in c) if n in('arena','roja') else None))
    pz(f'boca_{n}',lambda c=c:boca(c))
for n,c in(('tierra',(.125,.105,.088)),('piedra',(.135,.14,.145)),('fuego',(.085,.07,.072)),('hielo',(.26,.37,.48)),('musgo',(.10,.125,.10)),('arena',(.30,.22,.135)),('morada',(.105,.08,.14))):
    for i in range(2): pz(f'cv_{n}{i}',lambda c=c,i=i:pared_cueva(2.0,c,(2.3,2.0)[i]))
    pz(f'esta_{n}',lambda c=c:estalagmita(1.05,tuple(q*1.25 for q in c)))
for n,c in(('gris',(.20,.205,.20)),('arena',(.36,.265,.16)),('negra',(.085,.08,.105)),('ladrillo',(.20,.11,.08)),('hielo',(.28,.38,.48))): pz(f'mz_{n}',lambda c=c:muro_maz(c)); pz(f'col_{n}',lambda c=c:ruina_col(False,tuple(q*1.3 for q in c))); pz(f'colr_{n}',lambda c=c:ruina_col(True,tuple(q*1.3 for q in c)))
pz('cri_azul',lambda:cristales()); pz('cri_rojo',lambda:cristales(1,(.98,.16,.08),(1,.25,.08))); pz('cri_morado',lambda:cristales(1,(.62,.14,.98),(.62,.22,1))); pz('cri_verde',lambda:cristales(.9,(.12,.98,.40),(.2,1,.4)))
pz('lava',lava_c); pz('juncos',juncos); pz('nenufar',nenufar); pz('tocon',tocon); pz('tronco',tronco_c); pz('zarza',espinas_)
pz('ruina0',lambda:muro_roto(STONE)); pz('ruina1',lambda:muro_roto((.36,.265,.16))); pz('ruina2',lambda:muro_roto((.09,.085,.11)))
pz('obelisco',obelisco); pz('esfinge',esfinge); pz('piramide',lambda:piramide()); pz('piramide1',lambda:piramide(6.5)); pz('estatua',lambda:estatua(0,0)); pz('trono',trono); pz('sarco',lambda:sarco(0,0,0)); pz('sarcoa',lambda:sarco(0,0,1)); pz('jaula',lambda:jaula(0,0)); pz('huesos',lambda:pila(0,0,1)); pz('huesosg',huesos_g); pz('nido',huevo_n); pz('capullo',lambda:(capullo(0,0),cir(0,0,.3)))
for i in range(3): pz(f'tumba{i}',lambda i=i:tumba(i))
pz('pozo',pozo); pz('fuente',fuente); pz('carreta',carreta); pz('pajar',pajar); pz('espanta',espanta); pz('yurta0',yurta); pz('yurta1',lambda:yurta((.30,.12,.08))); pz('tienda0',lambda:tienda_c((.34,.26,.17))); pz('tienda1',lambda:tienda_c((.26,.07,.055))); pz('tienda2',lambda:tienda_c((.09,.15,.24)))
for i,(c,o) in enumerate((((.34,.05,.05),0),((.07,.14,.34),0),((.08,.24,.11),0),((.26,.10,.34),0))): pz(f'bandera{i}',lambda c=c:estandarte_(c))
pz('fogata',fogata); pz('farola',farola); pz('brasero',brasero_); pz('barril',barril_); pz('cajon',caja__); pz('monton',montonc); pz('cofre',cofre_)
for i,(a,b,q) in enumerate((((.34,.06,.05),(.42,.38,.30),('fruta','verde','pan')),((.07,.15,.32),(.42,.38,.30),('pez','pez','pan')),((.09,.25,.11),(.42,.38,.30),('verde','fruta','verde')),((.40,.24,.06),(.24,.07,.05),('pan','fruta','fruta')))): pz(f'puesto{i}',lambda a=a,b=b,q=q:puesto_(a,b,q))
pz('cerca',cerca_); pz('cercav',cerca_v); pz('barco',lambda:barco_(0)); pz('bote',lambda:barco_(1)); pz('pilote',pilote_); pz('escalera',escal_sube)
for n,c in MUR.items(): pz(f'mu_{n}',lambda c=c:muro_ew(c)); pz(f'mv_{n}',lambda c=c:muro_ns(c)); pz(f'to_{n}',lambda c=c:torre_(c)); pz(f'pu_{n}',lambda c=c:puerta_(c))
pz('mu_palo',lambda:empalizada(4)); pz('mv_palo',lambda:empalizada_v(4)); pz('faro',lambda:(torre_((.40,.39,.36),1.5,6.5,(.30,.07,.05)),newgrp(),cyl(0,-.1,6.55,6.9,1.45,1.45,(1,.62,.22),12),LUZ.append((0,-1.6,3,11,(1,.6,.25)))))
for n_ in 'cama arcon arcong libros frascos mesa banquete silla sillon trono piel candil armero maniqui trofeo reloj globo pecera tonel espejo camag alquimia cartel'.split(): pz('h_'+n_,globals()['h_'+n_])
for n_,c in(('r',(.27,.045,.04)),('a',(.05,.13,.27)),('v',(.06,.19,.09)),('m',(.19,.06,.25))): pz('h_alf'+n_,lambda c=c:h_alf(c))
pz('h_hoja',lambda:h_planta('hoja',(.08,.24,.08))); pz('h_cactus',lambda:h_planta('cactus',(.1,.24,.1))); pz('h_flor',lambda:h_planta('flor',(.08,.22,.08),((.60,.10,.14),(.66,.46,.10),(.50,.20,.55))))
for n_ in('esp','esc','bal','mag'): pz('h_e_'+n_,lambda n_=n_:h_estatua(n_))
pz('rot_ti',rot_ti); pz('rot_he',rot_he); pz('rot_tp',rot_tp); pz('rot_ma',rot_ma); pz('rot_te',rot_te); pz('rot_tep',rot_tep); pz('rot_de',rot_de); pz('rot_dep',rot_dep)
CASAS_={}
for e in [q for q in EST if q not in('valdob','valdoc','lirienp','edrathp','darzp','salon','valdvado','choza','cascote','darz7')]:
    for n,w,d,r in(('c1',4.6,4.2,'casa'),('c2',6.2,4.6,'casa'),('c3',8.4,5.4,'casa'),('ti',7.0,5.0,'tienda'),('de',11.4,6.4,'depot'),('te',8.2,6.8,'templo')): PZ[f'{e}_{n}']=lambda e=e,w=w,d=d,r=r:edificio(e,w,d,r); CASAS_[f'{e}_{n}']=(w,d,r)
pz('reloj',reloj); pz('forja',forja); pz('seto',seto); pz('setov',lambda:seto(2.4,1)); pz('flores0',lambda:flores_([(.60,.08,.07),(.62,.44,.08),(.60,.55,.45)])); pz('flores1',lambda:flores_([(.34,.14,.55),(.10,.24,.55),(.60,.55,.45)])); pz('banco_',banco_); pz('tended',tended); pz('huerto',huerto); pz('lena',lena); pz('baranda',baranda); pz('barandav',lambda:baranda(1)); pz('cartel',cartel); pz('abreva',abreva)
for n,f in(('d_hiedra',lambda:enreda((.07,.17,.07))),('d_florida',lambda:enreda((.09,.22,.10),((.52,.20,.55),(.60,.50,.58)))),('d_selva',lambda:enreda((.07,.22,.08),((.62,.16,.08),(.62,.44,.08)),2.4,.7,95)),('d_seca',lambda:enreda((.17,.13,.07),(),2.2,.6,70,1)),('d_mhoja',lambda:maceta('hoja',(.07,.22,.08))),('d_mflor',lambda:maceta('flor',(.07,.18,.07),((.60,.10,.08),(.62,.46,.10),(.58,.52,.50)))),('d_mcactus',lambda:maceta('cactus',None)),('d_nieve',lambda:monton_s((.60,.66,.74))),('d_nieve2',lambda:monton_s((.60,.66,.74),2.2,.55)),('d_hielo',carambano),('d_pala',palan),('d_arena',lambda:monton_s((.42,.31,.17),1.7,.36,3)),('d_ceniza',lambda:monton_s((.12,.11,.115),1.4,.26,3)),('d_red',redp),('d_remos',remos),('d_vasijas',vasijas),('d_alf0',lambda:alfombrac((.32,.06,.05),(.10,.20,.34))),('d_alf1',lambda:alfombrac((.10,.24,.30),(.42,.30,.12))),('d_picos',picos),('d_tubos',tubov),('d_musgo',musgop),('d_nasa',nasa),('d_setas',setasp)): pz(n,f)
def ca_(n,w,d,r,f): PZ[n]=f; CASAS_[n]=(w,d,r)
ca_('valdoria_c4',5.8,4.8,'casa',lambda:edificio('valdoria',5.8,4.8,'casa',2)); ca_('valdob_c4',5.8,4.8,'casa',lambda:edificio('valdob',5.8,4.8,'casa',2)); ca_('valdob_c1',4.6,4.2,'casa',lambda:edificio('valdob',4.6,4.2)); ca_('valdob_c2',6.2,4.6,'casa',lambda:edificio('valdob',6.2,4.6)); ca_('valdob_c5',7.6,5.2,'casa',lambda:edificio('valdob',7.6,5.2,'casa',2)); ca_('valdoria_tab',10.0,6.2,'taberna',lambda:edificio('valdob',10.0,6.2,'taberna',2)); ca_('valdoria_cas',15.0,8.2,'castillo',castillo); ca_('valdoria_mol',6.2,4.6,'casa',molino)
for n,f in(('arbolcasa',lambda:arbolcasa()),('arbolm',lambda:arbolcasa(1.35,0,(.10,.23,.10))),('pilono',pilono),('coloso',coloso),('minarete',lambda:(torre_c((.45,.35,.22),1.0,5.6,(.10,.27,.38),1),cir(0,0,1.05))),('minaretes',lambda:(torre_c((.42,.25,.15),1.0,5.6,(.09,.20,.40),1),cir(0,0,1.05))),('muneco',muneco),('torrev',torrev),('totem',totem),('naufragio',naufragio),('runap',runap),('casar0',lambda:casar(0)),('casar1',lambda:casar(1)),('riel',riel),('rielv',lambda:riel(1)),('vagoneta',vagoneta),('grua',grua),('chimenea',chimenea),('caldera',caldera),('tubo',tubo),('yunque',yunque),('solp',solp),('fraguag',fraguag),('farole',farole),('antorcha',antorcha),('botem',botem),('toldo0',lambda:toldo(0)),('toldo1',lambda:toldo(1)),('toldo2',lambda:toldo(2))): pz(n,f)
for n,w,d,r,f in(('lirien_cas',14.0,8.2,'castillo',lirien_cas),('edrath_cas',15.0,8.2,'castillo',edrath_cas),('darzahir_cas',14.0,8.2,'castillo',darz_cas),('skarnheim_cas',12.0,8.2,'castillo',salon),('corsaria_tab',10.0,6.2,'taberna',lambda:edificio('corsaria',10.0,6.2,'taberna',2)),('edrath_c4',5.8,4.8,'casa',lambda:edificio('edrath',5.8,4.8,'casa',2)),('corsaria_c4',5.8,4.8,'casa',lambda:edificio('corsaria',5.8,4.8,'casa',2)),('rathmoor_c4',5.8,4.8,'casa',lambda:edificio('rathmoor',5.8,4.8,'casa',2)),('lirien_c4',5.8,4.8,'casa',lambda:edificio('lirien',5.8,4.8,'casa',2))): ca_(n,w,d,r,f)
for e in ['valdoria','lirien','khazgar','aelunor','vadoscuro','darzahir','sekhara','edrath','puertoselva','corsaria','skarnheim','yelmar','minaferro','rathmoor','issara']:
    ca_(f'{e}_c6',4.8,4.4,'casa',lambda e=e:casa6(e)); ca_(f'{e}_c7',*MED7[e],'casa',UNICA.get(e,lambda e=e:casa7(e)))
# ================= DIBUJO
import zlib,struct,hashlib
def png(f,a):
    a=np.ascontiguousarray(a.astype(np.uint8)); h,w=a.shape[:2]; ch=1 if a.ndim==2 else a.shape[2]; raw=np.zeros((h,1+w*ch),np.uint8); b=a.reshape(h,w*ch); raw[:,1:]=b; raw[1:,0]=2; raw[1:,1:]=b[1:]-b[:-1]
    c=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)); open(f,'wb').write(b'\x89PNG\r\n\x1a\n'+c(b'IHDR',struct.pack('>IIBBBBB',w,h,8,{1:0,3:2,4:6}[ch],0,0,0))+c(b'IDAT',zlib.compress(raw.tobytes(),5))+c(b'IEND',b''))
def lee(f):
    im=bpy.data.images.load(f,check_existing=False); im.colorspace_settings.name='Non-Color'; w,h=im.size; a=np.empty(w*h*im.channels,np.float32); im.pixels.foreach_get(a); a=a.reshape(h,w,im.channels)[::-1,:,:3].copy(); bpy.data.images.remove(im); return a
A_=sys.argv[sys.argv.index('--')+1:]; BASE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(BASE,A_[0]); TMP=os.path.join(BASE,'tmp_'+A_[0]); os.makedirs(OUT,exist_ok=True); os.makedirs(TMP,exist_ok=True); SMP=int(A_[1]); QUE=A_[2] if len(A_)>2 else 'todo'; GPU='cpu' not in A_
PX=103.2; el=math.radians(49); v_=Vector((0,CE,-SE)); UP=Vector((0,SE,CE))
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mk(kind,per=False):
    m=bpy.data.materials.new(kind); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; N.clear(); out=N.new('ShaderNodeOutputMaterial'); A=N.new('ShaderNodeAttribute')
    if kind in('paint','alb'):
        A.attribute_name='col'; g=N.new('ShaderNodeNewGeometry'); hv=N.new('ShaderNodeHueSaturation'); ns=[]
        for sc,de,di in((3.2,5,1.2),(17,3,2.0)):
            n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=de; n.inputs['Distortion'].default_value=di; ns.append(n)
            if per:       # ruido que se repite cada baldosa
                n.noise_dimensions='4D'; sp=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],sp.inputs[0]); cb=N.new('ShaderNodeCombineXYZ'); k=0
                for ax,T_ in((0,TX),(1,TY)):
                    for op in('COSINE','SINE'):
                        a=N.new('ShaderNodeMath'); a.operation='MULTIPLY'; a.inputs[1].default_value=2*math.pi/T_; L.new(sp.outputs[ax],a.inputs[0]); b=N.new('ShaderNodeMath'); b.operation=op; L.new(a.outputs[0],b.inputs[0]); d=N.new('ShaderNodeMath'); d.operation='MULTIPLY'; d.inputs[1].default_value=T_/(2*math.pi); L.new(b.outputs[0],d.inputs[0]); L.new(d.outputs[0],cb.inputs[k] if k<3 else n.inputs['W']); k+=1
                L.new(cb.outputs[0],n.inputs['Vector'])
            else: L.new(g.outputs['Position'],n.inputs['Vector'])
        mx=N.new('ShaderNodeMath'); mx.operation='MULTIPLY_ADD'; L.new(ns[0].outputs['Fac'],mx.inputs[0]); mx.inputs[1].default_value=1.0; L.new(ns[1].outputs['Fac'],mx.inputs[2])
        r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.62;r.inputs['From Max'].default_value=1.38;r.inputs['To Min'].default_value=.5;r.inputs['To Max'].default_value=.625; L.new(mx.outputs[0],r.inputs['Value']); L.new(A.outputs['Color'],hv.inputs['Color']); L.new(r.outputs[0],hv.inputs['Value'])
        if kind=='alb': e=N.new('ShaderNodeEmission'); L.new(hv.outputs[0],e.inputs[0]); L.new(e.outputs[0],out.inputs[0])
        else: b=N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value=.72; b.inputs['Specular IOR Level'].default_value=.35; L.new(hv.outputs[0],b.inputs['Base Color']); L.new(b.outputs[0],out.inputs[0])
    else:
        e=N.new('ShaderNodeEmission'); L.new(e.outputs[0],out.inputs[0])
        if kind=='id': A.attribute_name='pid'; L.new(A.outputs['Color'],e.inputs[0])
        elif kind=='nor': g=N.new('ShaderNodeNewGeometry'); v=N.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=(.5,.5,.5);v.inputs[2].default_value=(.5,.5,.5); L.new(g.outputs['Normal'],v.inputs[0]); L.new(v.outputs[0],e.inputs[0])
        else: c=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=20;r.inputs['From Max'].default_value=50; L.new(c.outputs['View Z Depth'],r.inputs[0]); L.new(r.outputs[0],e.inputs[0])
    return m
MAT={k:mk(k) for k in('paint','alb','id','nor','dep')}; MPER={k:mk(k,True) for k in('paint','alb')}
S.render.engine='CYCLES'; S.cycles.max_bounces=3
if GPU:
    _p=bpy.context.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices()
    for _d in _p.devices: _d.use=_d.type=='OPTIX'
    S.cycles.device='GPU'; S.cycles.denoising_use_gpu=True
S.cycles.denoiser='OPENIMAGEDENOISE'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=False
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.13,.18,.31,1); bg.inputs[1].default_value=.90
s=bpy.data.lights.new('m','SUN'); s.energy=1.45;s.color=(.42,.62,1);s.angle=.05; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.clip_end=200; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; co.rotation_euler=v_.to_track_quat('-Z','Y').to_euler()
def malla(name,V,fs,FCa,FIa):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(q) for q in V],[],[F[i] for i in fs]); o=bpy.data.objects.new(name,me); S.collection.objects.link(o); cnt=np.array([len(F[i]) for i in fs])
    for n,D in(('col',FCa),('pid',FIa)): a=me.attributes.new(n,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.c_[D[fs],np.ones(len(fs))],cnt,0).astype(np.float32).ravel())
    return o
def rn(f,W,H,smp,crudo):
    S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.samples=smp; S.cycles.use_denoising=not crudo; S.view_settings.view_transform='Raw' if crudo==1 else 'Standard'; S.cycles.pixel_filter_type='BOX' if crudo==1 else 'BLACKMAN_HARRIS'; S.render.filter_size=.01 if crudo==1 else 1.5; S.cycles.max_bounces=0 if crudo else 3; so.hide_render=bool(crudo)
    p=os.path.join(TMP,f); S.render.filepath=p; bpy.ops.render.render(write_still=True); return lee(p)
def dil(a,q):
    r=q/2; o=a.copy(); R_=int(r)
    for dy in range(-R_,R_+1):
        for dx in range(-R_,R_+1):
            if (dx or dy) and dx*dx+dy*dy<=r*r+.3: o|=np.roll(a,(dy,dx),(0,1))
    return o
def med(a): return a[:a.shape[0]//2*2,:a.shape[1]//2*2].reshape(a.shape[0]//2,2,a.shape[1]//2,2,*a.shape[2:]).mean((1,3))
def difu(a):
    d=np.zeros(a.shape[:2],np.float32); dx=np.abs(a[:,1:]-a[:,:-1]);dy=np.abs(a[1:]-a[:-1]); dx=dx.max(2) if a.ndim==3 else dx; dy=dy.max(2) if a.ndim==3 else dy; d[:,1:]=dx; d[1:]=np.maximum(d[1:],dy); return d
def capas(objs,cx,cy,W,H,suelo,mats):
    """cx,cy: centro en el plano de la imagen"""
    def setm(m): [ (o.data.materials.clear(),o.data.materials.append(m)) for o in objs]
    tg=Vector((cx,0,0))+UP*cy; co.location=tg-v_*34; c.ortho_scale=max(W,H)/PX
    setm(mats['paint']); M=rn('M.png',W,H,SMP,0); setm(mats['alb']); C=rn('C.png',W,H,16,2); setm(MAT['id']); I=rn('I.png',W*2,H*2,1,1); setm(MAT['nor']); N=rn('N.png',W*2,H*2,1,1)*2-1; setm(MAT['dep']); D=rn('D.png',W*2,H*2,1,1)[:,:,0]*30+20
    yy=(H-.5*(np.arange(H*2)+.5))/PX-H/PX/2; Dg=(34+(cy+yy)*CE/SE)[:,None]; dz=Dg-D
    g=difu(I[:,:,2:3])>.004; p=difu(I[:,:,1:2])>.004; n=difu(N/2)>.33; dd=difu(D); e=I[:,:,2]>.995; nk=e&np.roll(e,1,0)&np.roll(e,-1,0)&np.roll(e,1,1)&np.roll(e,-1,1); og=difu(I[:,:,:1])>.004
    big=(dd>.38)&(~nk if suelo==0 else True); mid=((g&(dd>.05))|(dd>.16))&~nk; thin=(p|n)&~nk
    ink=np.maximum.reduce([med(dil(big,6).astype(np.float32)),med(dil(mid,4).astype(np.float32))*.95,med(dil(thin,2).astype(np.float32))*.62]); hl=np.roll(med(dil(thin,2).astype(np.float32))*.62,(2,1),(0,1))*(1-ink)
    al=med((I[:,:,0]<.99).astype(np.float32)); return M,C,med(N.astype(np.float32)),ink,hl,al,dz,(I[:,:,0]<.99)
def relleno(a,m,n=10):   # extiende el color hacia afuera para que el borde no traiga el fondo
    a=a*m[...,None]; w=m.astype(np.float32).copy()
    for _ in range(n):
        s=np.zeros_like(a); t=np.zeros_like(w)
        for d in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)): s+=np.roll(a,d,(0,1)); t+=np.roll(w,d,(0,1))
        q=(w<=0)&(t>0); a[q]=(s[q]/t[q][:,None]); w[q]=1
    return a
def guarda(n,M,C,N,ink,hl,al,dz,ms,sombra):
    b=(np.clip(al,0,1)); ext=np.maximum(b,(ink>.35)*np.minimum(1,ink*1.1)*dil(b>.5,5)); fir=b>.97
    M2=relleno(M,fir); C2=relleno(C,fir); N2=relleno(N,fir); d2=dz.reshape(dz.shape[0]//2,2,dz.shape[1]//2,2).transpose(0,2,1,3).reshape(dz.shape[0]//2,dz.shape[1]//2,4); m2=ms.reshape(d2.shape[0],2,d2.shape[1],2).transpose(0,2,1,3).reshape(d2.shape); d=np.where(m2,d2,-9).max(2); d=relleno(np.where(d>-5,d,0)[...,None],(d>-5),4)[...,0]
    q=np.clip((d+1)/16*65535,0,65535).astype(np.uint32); em=((C.max(2)>.97)&(C.min(2)<.75)&fir)
    png(f'{OUT}/{n}_m.png',np.dstack([M2*255+.5,ext*255]).clip(0,255)); png(f'{OUT}/{n}_c.png',(C2*255+.5).clip(0,255)); png(f'{OUT}/{n}_n.png',np.dstack([(N2[:,:,:2]*.5+.5)*255,em*255]).clip(0,255)); png(f'{OUT}/{n}_k.png',np.dstack([ink*255,hl*255,(sombra if sombra is not None else ink*0+1)*255]).clip(0,255)); png(f'{OUT}/{n}_d.png',np.dstack([q>>8,q&255,q*0]))
INFO=json.load(open(f'{OUT}/info.json')) if os.path.exists(f'{OUT}/info.json') else {}
def borra(): [bpy.data.objects.remove(o,do_unlink=True) for o in list(bpy.data.objects) if o.type=='MESH']; [bpy.data.meshes.remove(m) for m in list(bpy.data.meshes)]
def arr():
    FIa=np.array(FI,np.float64); FIa[:,0]=FIa[:,0]*.98; FIa[:,2]*=.98
    for a,b in NIF: FIa[a:b,2]=1.0
    return np.array(FC,np.float64),FIa
def suelo_(n):
    random.seed(int(hashlib.md5(n.encode()).hexdigest()[:8],16)); limpia(); borra(); SUELOS[n](); FCa,FIa=arr(); V=[tuple(q) for q in Vx]; ob=malla(n,V,range(len(F)),FCa,FIa); obs=[ob]
    for i in(-1,0,1):
        for j in(-1,0,1):
            if i or j: o=bpy.data.objects.new('r',ob.data); o.location=(i*TX,j*TY,0); S.collection.objects.link(o); obs.append(o)
    W=722; bpy.context.view_layer.update(); mats={**MAT,**MPER}; M,C,N,ink,hl,al,dz,ms=capas([ob],3.5,3.5,W,W,0,mats); guarda('s_'+n,M,C,N,ink,hl,al*0+1,dz,ms|True,None); INFO['s_'+n]={'c':[round(float(q),4) for q in M.mean((0,1))]}
def pieza(n):
    random.seed(int(hashlib.md5(n.encode()).hexdigest()[:8],16)); limpia(); RO.clear(); borra(); PZ[n](); FCa,FIa=arr(); VA=np.array([tuple(q) for q in Vx]); info={'caj':CAJ[:],'cir':CIR[:],'luz':[[round(float(q),2) for q in (*l[:4],*l[4])] for l in LUZ],'P':{k:[round(float(q),2) for q in p] for k,p in P.items() if k!='_hw'},'lock':[[round(float(q),2) for q in l] for l in LOCK]}
    sx=VA[:,0]; sy=VA[:,1]*SE+VA[:,2]*CE; hz=np.maximum(VA[:,2],0); shx=VA[:,0]+hz*.523; shy=(VA[:,1]+hz*.580)*SE; m=.14
    x0,x1=min(sx.min(),shx.min())-m,max(sx.max(),shx.max())+m+.1; y0,y1=min(sy.min(),shy.min())-m,max(sy.max(),shy.max())+m+.1; W=int(math.ceil((x1-x0)*PX/2)*2); H=int(math.ceil((y1-y0)*PX/2)*2)
    fs=np.arange(len(F)); casa=n in CASAS_; roof=np.zeros(len(F),bool)
    if casa:
        for a,b in RO: roof[a:b]=True
        cen=np.array([VA[list(f)].mean(0) for f in F]); roof|=((cen[:,1]<.32)&(cen[:,2]>.86)&((np.abs(cen[:,0])<6.3) if n in('valdoria_cas','lirien_cas','edrath_cas') else (np.abs(cen[:,0])<5.75) if n=='darzahir_cas' else (np.abs(cen[:,0])<6.0) if n=='skarnheim_cas' else True))
    A=malla('a',VA,fs[~roof],FCa,FIa); obs=[A]
    if casa: B=malla('b',VA,fs[roof],FCa,FIa); obs.append(B)
    ax,ay=(x0+x1)/2,(y0+y1)/2/SE; me=bpy.data.meshes.new('p'); me.from_pydata([(-40,-40,-.002),(40,-40,-.002),(40,40,-.002),(-40,40,-.002)],[],[(0,1,2,3)]); pl=bpy.data.objects.new('p',me); S.collection.objects.link(pl)
    for nm,cc in(('col',(.2,.2,.2,1)),('pid',(1,1,1,1))): a=me.attributes.new(nm,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.tile(cc,4).astype(np.float32))
    for v,vis in(((('_i',[A]),) if 'vacia' in sys.argv else (('',obs),('_i',[A]))) if casa else (('',obs),)):
        if casa: B.hide_render=v=='_i'
        M,C,N,ink,hl,al,dz,ms=capas([*obs,pl],(x0+x1)/2,(y0+y1)/2,W,H,1,MAT); lum=np.clip(M,0,1)**2.2; lum=lum.mean(2); ref=np.percentile(lum[al<.01],92) if (al<.01).sum()>50 else 1; sh=np.clip(lum/ref,0,1); sh=np.where(al<.01,sh,1); 
        for _ in range(2): sh=(sh+np.roll(sh,1,0)+np.roll(sh,-1,0)+np.roll(sh,1,1)+np.roll(sh,-1,1))/5
        sh[0]=sh[-1]=1; sh[:,0]=sh[:,-1]=1; guarda(n+v,M,C,N,ink,hl,al,dz,ms,sh)
    info.update(w=W,h=H,x=round(float(x0),4),y=round(float(y0),4),casa=CASAS_.get(n)); INFO[n]=info
t0=time.time(); LI=['s_'+k for k in SUELOS]+list(PZ); 
if QUE!='todo': LI=[k for k in LI if any(q==k or (q.endswith('*') and k.startswith(q[:-1])) for q in QUE.split(','))]
for i,n in enumerate(LI):
    if os.path.exists(f'{OUT}/{n}_d.png') and 'otra' not in A_ and (n not in CASAS_ or os.path.exists(f'{OUT}/{n}_i_d.png')) and n in INFO: continue
    try: (suelo_(n[2:]) if n.startswith('s_') else pieza(n))
    except Exception as e:
        import traceback; open(f'{OUT}/error.txt','a').write(n+'\n'+traceback.format_exc()+'\n'); print('ERR',n,e,flush=True)
    json.dump(INFO,open(f'{OUT}/info.json','w')); open(f'{OUT}/avance.txt','w').write(f'{i+1}/{len(LI)} {n} {time.time()-t0:.0f}s')
open(f'{OUT}/fin.txt','w').write(f'{len(LI)} {time.time()-t0:.0f}s'); print('FIN',len(LI),time.time()-t0,flush=True)
