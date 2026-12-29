# vida en el campo: caminos y cuevas de las tierras nuevas, los hallazgos, el puente roto y dos maravillas con mas aire. Lee /tmp/w3/*2 (publicado v171) -> /tmp/w/*2
import numpy as np,cv2,json,re,heapq,shutil
A='/tmp/w3/'; W='/tmp/w/'; N=2048; ter,reg,fl=[np.fromfile(A+n+'2.bin',np.uint8).reshape(N,N).copy() for n in('ter','reg','fl')]; bt=np.fromfile(A+'b.bin',np.uint8).reshape(1024,N).copy(); g=json.load(open(A+'g2.json')); rng=np.random.RandomState(172)
S={k:i for i,k in enumerate(re.search(r"SUELOS=\[([^\]]+)\]",open('datos.mjs').read())[1].replace("'",'').split(','))}
PZ=json.load(open('../g16/out/m/piezas2.json')); PZ.update({k:v for k,v in json.load(open('../kit/cb/info.json')).items() if k.startswith('en_')})
RG=[(a,int(b)) for a,b in re.findall(r"\['([^']+)',\d+,\d+,\d+,'\w+',(\d+)",open('datos.mjs').read())]
FO=re.compile(r'^(roble|arb\d|arb[snob]$|mata|helecho|seta|pino|elfico\d|otono|seco|selva|palma|cactus|roca_|zarza|juncos|tocon|tronco|huesos$|flores|purp)')
PAG=[(float(a)-1000,float(b)) for a,b in re.findall(r'x:(\d{4}(?:\.\d+)?),y:([\d.]+)',open('../g16/historia-datos.js').read())]
def huella(p):
    i=PZ.get(p)
    if not i: return None
    q=[*(i.get('caj') or []),*[[c[0]-c[2],c[0]+c[2],c[1]-c[2],c[1]+c[2]] for c in (i.get('cir') or [])]]
    if not q: return None
    q=np.array(q,float); return q[:,0].min(),q[:,1].max(),q[:,2].min(),q[:,3].max()
yy,xx=np.mgrid[0:N,0:N]
# ---------- caminos
def ruta(a,b,evita=()):       # de a al punto mas cercano de camino o a b, en casillas de 2 m
    Q=2; n=N//Q; mal=((ter==0)|((fl&9)>0)).reshape(n,Q,n,Q).any((1,3)); ob=cv2.distanceTransform((~mal).astype(np.uint8),cv2.DIST_L2,5); co=np.where(ob<1.1,999,1+4/np.maximum(ob,1)); ru=np.random.RandomState(5).rand(n//8+2,n//8+2).astype(np.float32); co=co+cv2.resize(ru,(n,n),interpolation=cv2.INTER_CUBIC)*2.2
    for o in g['OB']:
        if not FO.match(o[0]):
            i,j=int(o[1]/Q),int(o[2]/Q); co[max(0,j-1):j+2,max(0,i-1):i+2]+=60
    s=(int(a[0]//Q),int(a[1]//Q)); cam=((fl&16)>0).reshape(n,Q,n,Q).any((1,3)); D={s:0};P={};H=[(0,s)]
    while H:
        d,u=heapq.heappop(H)
        if d>D[u]: continue
        if (b is None and cam[u[1],u[0]]) or (b is not None and abs(u[0]*Q-b[0])<4 and abs(u[1]*Q-b[1])<4): break
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            v=(u[0]+dx,u[1]+dy)
            if not(0<=v[0]<n and 0<=v[1]<n) or co[v[1],v[0]]>900: continue
            e=d+co[v[1],v[0]]*(1.414 if dx and dy else 1)
            if e<D.get(v,1e18): D[v]=e;P[v]=u;heapq.heappush(H,(e,v))
    else: raise SystemExit(f'sin ruta {a} {b}')
    L=[u]
    while u in P: u=P[u];L.append(u)
    L=np.array(L[::-1],float)*Q+1; k=5
    if len(L)>k*2: L2=np.stack([np.convolve(np.pad(L[:,i],k,mode='edge'),np.ones(2*k+1)/(2*k+1),'valid') for i in(0,1)],1); L=np.vstack([L[:1],L2,L[-1:]])
    return L
def pinta(L,an=3.4,su=None):
    m=np.zeros((N,N),np.uint8); cv2.polylines(m,[np.round(L*8).astype(np.int32)],False,1,int(an),shift=3); m=(m>0)&(ter!=0)&((fl&5)==0); 
    if su is None: a=reg[int(L[-1][1]),int(L[-1][0])]; su=S['arenisca'] if ter[int(L[len(L)//2][1]),int(L[len(L)//2][0])] in(S['arena'],S['playa'],S['arena_roja']) else S['tierra']
    ter[m]=su; fl[m]=18; limpia(m); return m
def limpia(m,r=1.2):
    g['OB']=[o for o in g['OB'] if not(FO.match(o[0]) and m[max(0,int(o[2]-r)):int(o[2]+r)+1,max(0,int(o[1]-r)):int(o[1]+r)+1].any())]
# ---------- ocupado
def pasos():                  # hasta donde se llega caminando desde ciudades y muelles
    ba=((ter==0)|((fl&1)>0)).astype(np.uint8)
    for p,x,y in g['OB']:
        f=huella(p)
        if f is not None and f[1]-f[0]>1.5: ba[max(0,int(y+f[2])):int(y+f[3])+1,max(0,int(x+f[0])):int(x+f[1])+1]=1
    n,l=cv2.connectedComponents(1-ba,connectivity=4); ok=set()
    for x,y in [c['plaza'][:2] for c in g['CI']]+[c['muelle'][:2] for c in g['CI'] if 'muelle' in c]+[(e['x'],e['y']) for e in g['EMB']]:
        w=l[int(y)-2:int(y)+3,int(x)-2:int(x)+3]; ok|=set(np.unique(w))-{0}
    big=np.bincount(l.ravel()); ok={i for i in ok if big[i]>400}; return np.isin(l,list(ok))
OCU=[]                        # sitios ya tomados (x,y,r)
def sitio(x,y,r,cam=(1.5,11),lej=260,ok=None):   # el hueco libre mas cercano a (x,y)
    pro=((ter==0)|((fl&(1|4|8|16))>0)).astype(np.uint8)
    for p,a,b in g['OB']:
        if abs(a-x)<lej+20 and abs(b-y)<lej+20 and not FO.match(p):
            f=huella(p) or(-.5,.5,-.5,.5); pro[max(0,int(b+f[2]-1)):int(b+f[3])+2,max(0,int(a+f[0]-1)):int(a+f[1])+2]=1
    for a,b,q in [(*p,3) for p in PAG]+[(c['x'],c['y'],9) for c in g['CUE'] if c['x']>0]+[(e['x'],e['y'],8) for e in g['EMB']]+OCU: cv2.circle(pro,(int(a),int(b)),int(q),1,-1)
    d=cv2.distanceTransform(1-pro,cv2.DIST_L2,5); c=cv2.distanceTransform((~((fl&16)>0)).astype(np.uint8),cv2.DIST_L2,5); q=(d>r+.7)&ok&(np.hypot(xx-x,yy-y)<lej)
    if cam: q&=(c>r+cam[0])&(c<r+cam[1])
    q&=np.roll(ok,int(r+1),0)   # el frente (al sur) tambien se pisa
    if not q.any(): return None
    e=np.where(q,np.hypot(xx-x,yy-y),1e9); j,i=np.unravel_index(e.argmin(),e.shape); OCU.append((i,j,r+14)); return float(i),float(j)
def pon(k,x,y,L,r,su=None,ry=.8):
    m=np.hypot((xx-x),(yy-y)/ry)<r+.6; m|=(abs(xx-x)<r)&(yy<y)&(yy>y-r*ry-5.5); limpia(m,.8); fl[m&((fl&16)==0)]|=2
    if su: q=(np.hypot((xx-x),(yy-y)/ry)<(r-.4)*(1+.10*np.sin(np.arctan2(yy-y,xx-x)*5+x)))&((fl&16)==0); ter[q]=S[su]
    for p,a,b in L: assert p in PZ,p; g['OB'].append([p,round(x+a,2),round(y+b,2)])
SIT={}
def halla(k,pri,x,y,ni=None): # pri = desplazamiento del frente de la pieza principal
    rr=int(reg[int(y),int(x)]); SIT[k]=[round(x+pri[0],2),round(y,2),round(y+pri[1],2),ni or RG[rr][1],rr]
# ---------- 1. tierras nuevas: camino, pieza grande y cueva
def boca(x,y,te,ni,nom,r):
    i=len(g['CUE']); gr={'piedra':'gris','musgo':'gris','tierra':'gris','fuego':'negra'}[te]; m=np.hypot(xx-x,(yy-y-1)/1.0)<4.6; limpia(m,1); fl[m&((fl&16)==0)]|=2
    g['OB']+= [['boca_'+gr,x,round(y+.35,2)],['monte_'+gr+'0',x,round(y+2.85,2)]]; q=len(g['PIS']); g['CUE'].append({'x':x,'y':y,'r':r,'te':te,'ni':ni,'pi':1,'pisos':[q],'nom':nom})
    cx,cy=HUE.pop(0); g['PIS'].append({'c':i,'p':0,'te':te,'ni':ni,'ini':[cx+30,cy+20],'caja':[cx,cy,cx+64,cy+44],'mob':[],'jefe':[0,0]}); OCU.append((x,y,10))
HUE=[(x,568) for x in range(1304,1960,72)]
for cx,cy in HUE: assert (bt[cy:cy+48,cx:cx+64]==255).all(),(cx,cy)
ok=pasos()
TN=[('gaviota',(392,800),(415,806),'piedra',13,'La Gruta de la Gaviota',4.8,'playa'),('atalaya',(438,1450),(452,1418),'piedra',34,'El Ojo del Vigía',4.6,None),('gigante',(1032,1446),(1050,1408),'musgo',38,'La Huella del Gigante',6,None),('globo',(1300,1392),(1262,1372),'tierra',44,'El Nido del Viento',5.4,None),('dragon',(1318,668),(1282,716),'fuego',52,'La Última Llama',6,'ceniza')]
ESC={'gaviota':([['naufragio',.2,1.0],['tienda1',-6.2,.8],['fogata',-4.0,-1.9],['barril',4.4,-.2],['cajon',5.1,.7],['monton',2.4,-1.8],['tronco',-6.3,-2.0]],(0,-.7)),
 'atalaya':([['en_torre',0,.4],['roca_gris0',3.4,-.4],['roca_gris1',-3.4,.8],['bandera0',2.7,1.8]],(0,-1.2)),
 'gigante':([['en_gigante',0,.4],['helecho0',-5.0,1.2],['seta0',4.9,-1.4],['helecho1',-3.6,-3.0]],(0,-1.9)),
 'globo':([['en_globo',0,.3],['cajon',-4.6,.6],['h_globo',-3.7,-2.0],['d_alf0',-2.2,-2.6]],(-1.6,-1.0)),
 'dragon':([['en_dragon',0,.4],['roca_negra0',4.9,1.8],['roca_negra1',-5.2,1.4],['cri_rojo',4.3,-1.6],['nido',-1.0,3.4]],(-1,-1.2))}
for k,(x,y),(u,v),te,ni,nom,r,su in TN:
    p=sitio(x,y,r,None,70,ok); assert p,k; L,pr=ESC[k]; OCU[-1]=(*p,r+3); c=sitio(u,v,4.6,None,60,ok); assert c,('cueva',k); OCU.pop(); reg_=int(reg[int(c[1]),int(c[0])])
    pon(k,*p,L,r,su); halla(k,pr,*p,ni if k!='gaviota' else 12); boca(c[0],round(c[1]+.25,2),te,ni,nom,reg_)
    R=ruta((p[0]+pr[0],p[1]-r*.8-1.2),None); pinta(R,3); R2=ruta((c[0],c[1]-2.2),None); pinta(R2,3); print(k,p,'cueva',c,'region',RG[reg_],'camino',len(R)*2,len(R2)*2)
# ---------- 3. el puente que se trago el mar
def puente(cx,y0,s,yf,arco,pil,k):   # s=-1 hacia el sur, 1 al norte
    for y in range(min(y0,yf),max(y0,yf)+1):
        for x in range(int(cx-2),int(cx+3)):
            q=abs(yf-y)
            if q<5 and (x*7+y*13)%11<5-q or q==0 and x%2: continue
            fl[y,x]=(fl[y,x]&8)|18 if ter[y,x] else 26; ter[y,x]=S['adoquin']
            if fl[y,x]==26 or reg[y,x]==255: reg[y,x]=REGP[k]
    m=(abs(xx-cx)<4.2)&(yy>=min(y0,yf)-1)&(yy<=max(y0,yf)+1); limpia(m,1); fl[m&(ter!=0)&((fl&17)==1)]&=254
    g['OB'].append(['en_arco',cx+.5,arco]); 
    y=arco+s*3
    while (yf-y)*s>4.5: g['OB']+= [['barandav',cx-1.9,round(y,1)],['barandav',cx+2.9,round(y,1)]]; y+=s*4.2
    for i,py in enumerate(pil): g['OB'].append(['en_pilar',cx+.5+(.5,-.6,.3)[i],py])
    SIT[k]=[cx+.5,arco,arco-1.0,{'puente_s':36,'puente_n':50}[k],REGP[k]]; OCU.append((cx,(y0+yf)/2,24))
REGP={'puente_s':18,'puente_n':21}
puente(143,731,-1,705,726.5,(698.5,691.5,684),'puente_s'); puente(1505,1938,1,1964,1943,(1970.5,1977.5,1985),'puente_n')
# ---------- 2. los hallazgos
E={}
E['molino']=((690,790),4.6,None,[['en_molino',0,.6],['cerca',-4.0,-2.0],['espanta',4.2,-1.4],['pajar',4.0,1.6],['carreta',-4.0,1.6]],(0,-1.3))
E['cartas']=((850,1230),4,None,[['en_cartas',0,.6],['banco_',-3.0,-.8],['flores0',2.8,-1.2],['flores1',-2.6,1.8]],(0,-.7))
E['caravana']=((1035,935),5.4,None,[['carreta',-3.2,.8],['carreta',1.0,1.4],['carreta',4.4,-.4],['cajon',-1.2,-.4],['barril',-.5,.1],['monton',2.4,-1.5],['huesos',-3.6,-1.6],['bandera2',-.9,2.6]],(-.6,-1))
E['portal']=((1815,1450),4.4,None,[['en_portal',0,.4],['farole',-3.6,-1.2],['farole',3.6,-1.2],['ruina0',-3.6,2.2],['ruina1',3.4,2.4]],(0,-.8))
E['nieve']=((870,470),5.4,None,[['en_nieve',a,b] for a,b in((-3.6,1.6),(-1.2,2.0),(1.2,1.8),(3.6,2.0),(-2.5,-.1),(0,.1),(2.5,-.1),(-3.9,-1.6),(-1.3,-1.8),(1.4,-1.7),(4.0,-1.4))]+[['bandera1',0,3.4]],(0,-2.6))
E['jaulas']=((1625,440),5,None,[['jaula',-3.4,.8],['jaula',-1.2,1.6],['jaula',1.2,1.4],['jaula',3.5,.7],['jaula',-2.4,-1.4],['huesos',.4,-.9],['huesos',2.5,-1.3],['cajon',4.2,-1.0],['farole',0,3.0]],(0,-1.2))
E['totems']=((1060,1800),5.2,None,[['totem',-3.6,.2],['totem',3.6,.2],['totem',-2.0,2.8],['totem',2.0,2.8],['runap',0,.6],['antorcha',-2.4,-2.2],['antorcha',2.4,-2.2]],(0,-.8))
E['mesa']=((1400,1190),5.4,'adoquin',[['h_banquete',a,0] for a in(-3.6,-1.2,1.2,3.6)]+[['h_silla',a,1.7] for a in(-4.0,-2.8,-1.6,-.4,.8,2.0,3.2)]+[['h_trono',0,3.1],['farole',-4.6,2.2],['farole',4.6,2.2]],(0,-.8))
E['mercado']=((1600,860),6.4,None,[['toldo0',-4.0,1.2],['toldo1',0,1.8],['toldo2',4.0,1.2],['barril',-2.0,-1.0],['cajon',2.1,-1.2],['monton',4.6,-1.8],['farole',-5.6,-1.0],['farole',5.8,-.2],['d_vasijas',-4.4,-1.6]],(0,.2))
E['biblioteca']=((300,1800),5,'adoquin',[['h_libros',-3.4,2.0],['h_libros',0,2.4],['h_libros',3.4,2.0],['h_libros',-3.8,-.4],['h_sillon',.2,-.2],['h_mesa',2.6,-.6],['h_candil',1.6,.6],['h_globo',4.2,.2],['colr_gris',-1.8,-2.2],['colr_gris',4.4,-2.2]],(0,-.8))
E['baile']=((1760,1694),5.4,'musgo',[['estatua',3.7*np.cos(a),.5+2.6*np.sin(a)] for a in np.linspace(np.pi/2,np.pi*2.5,7,endpoint=False)]+[['flores0',0,.5],['seta1',-4.9,2.6],['seta1',4.9,2.4]],(0,-.6))
E['trono']=((170,210),4.6,'playa',[['h_trono',0,1.0],['bote',-3.4,1.6],['barril',1.6,.8],['barril',-1.6,.9],['cofre',2.7,-.2],['bandera3',2.2,2.4],['fogata',0,-2.0],['palma1',3.8,2.2]],(0,.4))
E['espejos']=((1820,960),5,None,[['h_espejo',a,b] for a,b in((-3.8,.4),(-2.4,2.0),(0,2.7),(2.4,2.0),(3.8,.4))]+[['cri_morado',-3.4,-1.8],['cri_morado',3.4,-1.8],['runap',0,.4]],(0,-.8))
E['yunque']=((205,1275),4.4,None,[['yunque',0,.4],['cri_azul',-3.0,.8],['cri_azul',3.0,1.0],['roca_negra0',-2.4,2.6],['roca_negra0',2.4,2.8],['obelisco',0,3.0]],(0,-.7))
E['nidos']=((170,520),5,None,[['nido',0,.6],['nido',-3.0,1.6],['nido',2.9,1.8],['huesosg',3.4,-1.4],['huesos',-1.8,-1.4],['helecho0',-4.2,-.6],['capullo',1.4,2.9]],(0,-.7))
E['faro']=((1280,138),4.8,None,[['tumba2',0,1.6]]+[['tumba'+str(i%2),a,b] for i,(a,b) in enumerate(((-3.3,1.2),(-1.7,1.4),(1.7,1.4),(3.3,1.2),(-1.0,-.6),(1.0,-.6)))]+[['farole',-4.2,-.4],['flores1',2.7,-.9]],(0,-1.2))
ok=pasos()
for k,((x,y),r,su,L,pr) in E.items():
    p=sitio(x,y,r,(1,9),170,ok) or sitio(x,y,r,None,120,ok); assert p,('sin sitio',k); 
    if k=='mesa': pass
    pon(k,*p,[[q,float(a),float(b)] for q,a,b in L],r,su); halla(k,pr,*p); print(k,p,RG[SIT[k][4]],'a',round(float(np.hypot(p[0]-x,p[1]-y))))
json.dump(g,open(W+'g2.json','w'),separators=(',',':')); json.dump(g,open(W+'g.json','w'),separators=(',',':')); bt.tofile(W+'b.bin')
for n_,a in(('ter',ter),('reg',reg),('fl',fl)): a.tofile(W+n_+'2.bin'); a.tofile(W+n_+'.bin')
open('../g16/hallazgos-sitios.js','w').write('// lo escribe mapa/campo.py: [x,y,frente,nivel,region]\nexport const SITIO='+json.dumps(SIT,separators=(',',':'))+';\n')
