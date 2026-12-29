# tierras nuevas (v177): baja el agua del 62 % a un tercio. Lee /tmp/w4 (lo publicado en v172: mundo3/abajo3) y escribe /tmp/w/*2. Nada de lo que ya existe se mueve.
import numpy as np,cv2,json,re,heapq,sys
A='/tmp/w4/'; W='/tmp/w/'; N=2048; ter,reg,fl=[np.fromfile(A+n+'.bin',np.uint8).reshape(N,N).copy() for n in('ter','reg','fl')]; bt=np.fromfile(A+'b.bin',np.uint8).reshape(1024,N).copy(); g=json.load(open(A+'g.json')); rng=np.random.RandomState(177)
DM=open('../g16/datos.mjs').read(); S={k:i for i,k in enumerate(re.search(r"SUELOS=\[([^\]]+)\]",DM)[1].replace("'",'').split(','))}
from tierras_datos import ZON,BIOS,PUE,DOC,ESC,CVN
PZ=json.load(open('../g16/out/m/piezas4.json')); PZ.update(json.load(open('../kit/tf/info.json'))); PZ.update(json.load(open('../kit/tg/info.json')))
ORG=ter.copy(); vie=ter!=0; yy,xx=np.mgrid[0:N,0:N].astype(np.float32); ix,iy=xx.astype(np.int64),yy.astype(np.int64)
# ---------- el mismo ruido de gen.mjs
def hs(x,y,k):
    M=0xFFFFFFFF; h=((x*374761393)&M)^((y*668265263)&M)^((k*1274126177)&M); h=((h^(h>>13))*1274126177)&M; return ((h^(h>>16))&M)/4294967296
def vn(x,y,k):
    i=np.floor(x).astype(np.int64); j=np.floor(y).astype(np.int64); u=x-i; v=y-j; a=u*u*(3-2*u); b=v*v*(3-2*v); return (hs(i,j,k)*(1-a)+hs(i+1,j,k)*a)*(1-b)+(hs(i,j+1,k)*(1-a)+hs(i+1,j+1,k)*a)*b
def fb(x,y,k,o=4):
    s=0;w=0;a=1.
    for i in range(o): s=s+vn(x,y,k+i*17)*a; w+=a; a*=.5; x=x*2.03; y=y*2.03
    return s/w
C1=fb(xx/52.,yy/52.,701,4); C1=(C1-C1.mean())/C1.std(); C2=fb(xx/15.,yy/15.,733,3); C2=(C2-C2.mean())/C2.std(); C0=fb(xx/120.,yy/120.,757,2); C0=(C0-C0.mean())/C0.std()
# ---------- 1. donde puede haber tierra: lejos de la vieja (queda un canal), del borde y de los muelles
dv=cv2.distanceTransform((~vie).astype(np.uint8),cv2.DIST_L2,5); bor=np.minimum(np.minimum(xx,N-1-xx),np.minimum(yy,N-1-yy))
cam=(dv>18+C1*4.5+C2*1.6)&(bor>np.maximum(24,44+C1*15+C2*3))&(C0+C1*.25<1.72)
for x,y in [c['muelle'][:2] for c in g['CI'] if 'muelle' in c]+[(e['x'],e['y']) for e in g['EMB']]: cam&=np.hypot(xx-x,yy-y)>50+C1*6+C2*2
# ---------- 2. a que zona toca cada punto (con el borde torcido por ruido); entre tierras distintas corre un canal
wx=xx+(fb(xx/60,yy/60,31,3)-.5)*90; wy=yy+(fb(xx/60,yy/60,41,3)-.5)*90; L=sorted({z['t'] for z in ZON}); LI={k:i for i,k in enumerate(L)}
D=np.stack([np.hypot(wx-z['x'],wy-z['y'])-z['r'] for z in ZON]); za=D.argmin(0); la=np.array([LI[z['t']] for z in ZON])[za]
DL=np.stack([np.min([D[i] for i,z in enumerate(ZON) if z['t']==k],0) for k in L]); o=np.sort(DL,0); sep=o[1]-o[0]; cam&=sep>28+C1*8+C2*2; cam&=o[0]<100+C1*20
cam=cv2.morphologyEx(cam.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19)))>0
cam=cv2.morphologyEx(cam.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))>0
n,l,st,_=cv2.connectedComponentsWithStats(cam.astype(np.uint8),connectivity=4)
for i in range(1,n):
    if st[i,4]<5200: cam[l==i]=False
for k in range(len(L)):      # cada tierra queda de una sola pieza
    q=cam&(la==k); n,l,st,_=cv2.connectedComponentsWithStats(q.astype(np.uint8),connectivity=4); m=1+int(st[1:,4].argmax()); print(' ',L[k],[int(v) for v in sorted(st[1:,4])[::-1][:4]]); cam[q&(l!=m)]=False
nu=cam&~vie; R0=len(re.findall(r"^ ?\[?'",'')) ; NR=re.findall(r"\['([^']+)',(\d+),(\d+),(\d+),'(\w+)',(\d+),\[",DM); VR=[r for r in NR if r[0] not in {z['n'] for z in ZON}]; B0=len(VR); print('regiones viejas',B0,'nuevas',len(ZON),'agua queda',round(1-(vie|nu).mean(),4))
reg[nu]=(B0+za)[nu]; fl[nu]=0
# ---------- 3. suelo, playa y riscos
dm=cv2.distanceTransform((vie|nu).astype(np.uint8),cv2.DIST_L2,5); p17=fb(xx/17,yy/17,61,3); q38=np.abs(fb(xx/38,yy/38,81,4)-.5)*2; z95=fb(xx/95,yy/95,91,2)
for i,z in enumerate(ZON):
    m=nu&(za==i); b=BIOS[z['b']]; ter[m]=S[b['s']]; m2=m&(p17>(.60 if b['s2']=='pantano' else .60)); ter[m2]=S[b['s2']]
    if b['s2']=='pantano': m3=m2&(dm>7); ter[m2&~m3]=S[b['s']]; fl[m3]=8
    if b['s'] not in('nieve','hielo','ceniza'): ter[m&(dm<4.2+C2*.8)]=S['playa']
    if b['md']: fl[m&(dm>7)&(q38<b['md']*.62*(z95*1.5+.2))&(fl==0)]=1
FO=re.compile(r'^(roble|arb\d|arb[snob]$|mata|helecho|seta\d|pino|elfico\d|otono|seco|selva|palma|cactus|roca_|zarza|juncos|tocon|tronco|huesos$|flores|flors|florg|purp|cerezo|petalos|bambu|coral|termita)')
def huella(p):
    i=PZ.get(p)
    if not i: return None
    q=[*(i.get('caj') or []),*[[c[0]-c[2],c[0]+c[2],c[1]-c[2],c[1]+c[2]] for c in (i.get('cir') or [])]]
    if not q: return None
    q=np.array(q,float); return q[:,0].min(),q[:,1].max(),q[:,2].min(),q[:,3].max()
def limpia(m,r=1.2): g['OB']=[o for o in g['OB'] if not(FO.match(o[0]) and m[max(0,int(o[2]-r)):int(o[2]+r)+1,max(0,int(o[1]-r)):int(o[1]+r)+1].any())]
pon=lambda p,x,y:(g['OB'].append([p,round(float(x),2),round(float(y),2)]) if p in PZ else sys.exit('falta '+p))
# ---------- 4. puentes de madera a la tierra vieja: el cruce recto mas corto cerca del punto dado
FIN={}; CV=(fl&16)>0; _n,_l=cv2.connectedComponents((vie&(((fl&9)==0)|CV)).astype(np.uint8),connectivity=4); _s=np.bincount(_l.ravel()); VP=np.isin(_l,[i for i in np.unique(_l[CV&vie]) if i and _s[i]>3000]); CV=CV&VP
def puente(k,x,y,r,dirs='hv'):      # k tierra nueva; busca cerca de (x,y)
    nk=nu&(la==LI[k]); m=None
    for d in dirs:
        for c in range(-r,r+1):
            f=(y if d=='h' else x)+c
            if not 4<f<N-4: continue
            lin=lambda M,s:(M[int(f)+s] if d=='h' else M[:,int(f)+s]); a0=int((x if d=='h' else y)-r-40); a1=int((x if d=='h' else y)+r+40); a0,a1=max(2,a0),min(N-2,a1)
            va=np.all([lin(VP,s)[a0:a1] for s in range(-2,3)],0); na=np.all([lin(nk,s)[a0:a1] for s in range(-2,3)],0); ag=lin(~vie&~nu,0)[a0:a1]
            i=0; T=len(va); ul=None
            for i in range(T):
                t=1 if va[i] else 2 if na[i] else 0
                if t:
                    if ul and ul[1]!=t and i-ul[0]>3:
                        L_=i-ul[0]; me=ag[ul[0]+1:i].mean(); 
                        if me>.7 and L_<90 and (m is None or L_+abs(c)*.12<m[0]): m=(L_+abs(c)*.12,d,f,a0+ul[0],a0+i,ul[1])
                    ul=(i,t)
    assert m,('puente',k,x,y); _,d,f,a,b,t0=m; f=int(f); a-=3; b+=3
    for q in range(a,b+1):
        for s in range(-2,3):
            u,v=(q,f+s) if d=='h' else (f+s,q)
            if ter[v,u]==0 or abs(s)<2: ter[v,u]=S['madera']; fl[v,u]=26 if ORG[v,u]==0 and not nu[v,u] else 18
            if reg[v,u]==255: reg[v,u]=B0+[i for i,z in enumerate(ZON) if z['t']==k][0]
    for q in np.arange(a+3,b-2,3.9):
        for s in(-2.1,3.1): (pon('baranda',q+.5,f+s) if d=='h' else pon('barandav',f+s,q+.5))
    e0,e1=(a,f),(b,f)
    if d=='v': e0,e1=(f,a),(f,b)
    vi,ne=(e0,e1) if t0==1 else (e1,e0); s=np.sign(np.array(ne)-np.array(vi)); print('puente',k,'largo',b-a,'viejo',vi,'nuevo',ne); FIN.setdefault(k,[]).append((tuple(np.array(ne)+s*4),tuple(np.array(vi)-s*4)))
for q in PUE: puente(*q)
# ---------- 5. muelles
yv=~vie&~nu; marl=cv2.connectedComponents(((ter==0)).astype(np.uint8),connectivity=4)[1]; mar=marl==marl[0,0]
def muelle(n_,k,x,y,r):
    nk=nu&(la==LI[k]); me=None; ys,xs=np.nonzero(nk&(dm<6)&(np.hypot(xx-x,yy-y)<r))
    for i in rng.permutation(len(xs))[:4000]:
        a,b=int(xs[i]),int(ys[i])
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            ok=True
            for q in range(1,24):
                for s in(-6,0,8):
                    u,v=a+dx*q+(s if dy else 0),b+dy*q+(s if dx else 0)
                    if not(3<u<N-3 and 3<v<N-3) or (q>5 and not mar[v,u]): ok=False;break
                if not ok: break
            if ok and all(nk[b-dy*q,a-dx*q] and not fl[b-dy*q,a-dx*q]&1 for q in range(1,9)):
                e=np.hypot(a-x,b-y)
                if me is None or e<me[0]: me=(e,a,b,dx,dy)
    assert me,('muelle',n_); _,x,y,dx,dy=me
    while not mar[y,x]: x+=dx;y+=dy
    Q=14
    for q in range(-4,Q+1):
        for s in(-2,-1,0,1): u,v=(x+dx*q,y+s) if dx else (x+s,y+dy*q); ter[v,u]=S['madera']; fl[v,u]=18; reg[v,u]=reg[y-dy*6,x-dx*6]
    fx,fy=x+dx*(Q-2),y+dy*(Q-2)
    for q in np.arange(0,Q,3.4):
        for s in(-1,1): pon('pilote',x+dx*q+(s*2.1 if dy else 0),y+dy*q+(s*2.05 if dx else 0))
    pon('barco',x+dx*(Q-5) if dx else x+9.2,y+5.4 if dx else y+dy*(Q-4)); pon('farola',x+dx*1.5+(1.4 if dy else 0),y+dy*1.5+(1.4 if dx else 0)); g['EMB'].append({'n':n_,'x':fx,'y':fy,'r':[z['ni'] for z in ZON if z['t']==k][0],'cap':[fx-dx*1.5+(1 if dy else 0),fy-dy*1.5+(1 if dx else 0)]}); print('muelle',n_,fx,fy); FIN.setdefault(k,[]).append(((x-dx*7,y-dy*7),None))
for q in DOC: muelle(*q)
# ---------- 6. caminos
def ruta(a,b,solo,CC=None):            # de a al camino mas cercano (b None) o a b, en casillas de 2 m
    Q=2; n=N//Q; mal=((fl&9)>0)&~((fl&16)>0)|(ter==0); mal|=~solo; mal=mal.reshape(n,Q,n,Q).any((1,3)); ob=cv2.distanceTransform((~mal).astype(np.uint8),cv2.DIST_L2,5); co=np.where(ob<1.0,999,1+4/np.maximum(ob,1)); co=co+fb(xx[::Q,::Q]/11,yy[::Q,::Q]/11,55,2)*3.2; ca=(((fl&16)>0) if CC is None else CC).reshape(n,Q,n,Q).any((1,3)); co[ca&(co<900)]=.6
    s=(int(a[0]//Q),int(a[1]//Q)); f=ob.copy(); 
    if ob[s[1],s[0]]<1.0:
        j,i=np.unravel_index(np.where(ob>=1.5,np.hypot(np.arange(n)[None]-s[0],np.arange(n)[:,None]-s[1]),1e9).argmin(),ob.shape); s=(int(i),int(j))
    if b is not None: 
        t=(int(b[0]//Q),int(b[1]//Q)); j,i=np.unravel_index(np.where(ob>=1.0,np.hypot(np.arange(n)[None]-t[0],np.arange(n)[:,None]-t[1]),1e9).argmin(),ob.shape); t=(int(i),int(j))
    D={s:0};P={};H=[(0,0,s)]; u=None
    while H:
        _,d,u=heapq.heappop(H)
        if d>D[u]: continue
        if (b is None and ca[u[1],u[0]] and d>3) or (b is not None and u==t): break
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            v=(u[0]+dx,u[1]+dy)
            if not(0<=v[0]<n and 0<=v[1]<n) or co[v[1],v[0]]>900: continue
            e=d+co[v[1],v[0]]*(1.414 if dx and dy else 1)
            if e<D.get(v,1e18): D[v]=e;P[v]=u;heapq.heappush(H,(e+(np.hypot(v[0]-t[0],v[1]-t[1])*.6 if b is not None else 0),e,v))
    else: return None
    L=[u]
    while u in P: u=P[u];L.append(u)
    L=np.array(L[::-1],float)*Q+1; k=4
    if len(L)>k*2: L2=np.stack([np.convolve(np.pad(L[:,i],k,mode='edge'),np.ones(2*k+1)/(2*k+1),'valid') for i in(0,1)],1); L=np.vstack([L[:1],L2,L[-1:]])
    return L
def pinta(L,an=3):
    m=np.zeros((N,N),np.uint8); cv2.polylines(m,[np.round(L*8).astype(np.int32)],False,1,int(an),shift=3); m=(m>0)&(ter!=0)&((fl&4)==0)&(ter!=S['madera'])&((fl&8)==0); ar=np.isin(ter,[S['arena'],S['playa'],S['arena_roja'],S['estepa']]); ter[m&ar]=S['arenisca']; ter[m&~ar]=S['tierra']; fl[m]=18; an2=cv2.dilate(m.astype(np.uint8),np.ones((5,5)))>0; q=an2&~m&((fl&1)>0)&nu; fl[q]=2; fl[an2&~m&(fl==0)&nu]=2
def centro(i,dd=8):           # punto despejado de la zona i mas cercano a su centro
    li=nu&(za==i)&((fl&9)==0)&(ter!=0); d=cv2.distanceTransform(li.astype(np.uint8),cv2.DIST_L2,5); q=d>dd
    if not q.any(): q=d>d.max()*.8
    j,a=np.unravel_index(np.where(q,np.hypot(xx-ZON[i]['x'],yy-ZON[i]['y']),1e9).argmin(),d.shape); return int(a),int(j)
CEN=[centro(i) for i in range(len(ZON))]
def une(a,b,t,an=3):
    so=nu&(la==LI[t])|((fl&16)>0)&~vie; R=ruta(a,b,so)
    if R is None:      # abre paso por los riscos si no hay por donde
        fl[so&((fl&1)>0)&(cv2.distanceTransform((~so).astype(np.uint8),cv2.DIST_L2,5)>=0)&(np.minimum(np.hypot(xx-a[0],yy-a[1]),0 if b is None else np.hypot(xx-b[0],yy-b[1]))<60)]=0; R=ruta(a,b,so)
    if R is None: print('  SIN CAMINO',t,a,b); return False
    pinta(R,an); return True
for t in L:
    Z=[i for i,z in enumerate(ZON) if z['t']==t]; F=FIN.get(t,[]); assert F,('tierra sin entrada',t); a=F[0][0]; une(a,CEN[min(Z,key=lambda i:np.hypot(CEN[i][0]-a[0],CEN[i][1]-a[1]))],t)
    for f in F[1:]: une(f[0],None,t)
    for i in sorted(Z,key=lambda i:np.hypot(CEN[i][0]-a[0],CEN[i][1]-a[1])): 
        if not (fl[CEN[i][1]-2:CEN[i][1]+3,CEN[i][0]-2:CEN[i][0]+3]&16).any(): une(CEN[i],None,t)
# el lado viejo de cada puente se junta con lo que habia
def ruta_v(a): return ruta(a,None,vie|((fl&16)>0))
for t in FIN:
    for ne,vi in FIN[t]:
        if vi: 
            R=ruta(vi,None,VP,CV)
            if R is None: print('  lado viejo sin camino',t,vi)
            else: m0=nu.copy(); nu|=vie; pinta(R,3); nu=m0
np.save('/tmp/w/nu.npy',nu); np.save('/tmp/w/za.npy',za)
# ---------- 7. claros con cosas, cuevas y hallazgos
OCU=[]
def pasos(): 
    ba=((ter==0)|((fl&9)>0)&((fl&16)==0)).astype(np.uint8); n,l=cv2.connectedComponents(1-ba,connectivity=4); ok=set()
    for f in FIN.values():
        for ne,_ in f: w=l[int(ne[1])-3:int(ne[1])+4,int(ne[0])-3:int(ne[0])+4]; ok|=set(np.unique(w))-{0}
    big=np.bincount(l.ravel()); ok={i for i in ok if big[i]>900}; return np.isin(l,list(ok))
OK=pasos(); print('pisable de lo nuevo',round(float((OK&nu).sum()/(nu&((fl&9)==0)).sum()),4))
# lo que quedo encerrado entre riscos se abre o se vuelve risco
enc=nu&((fl&9)==0)&~OK; fl[enc]=1
PRO=((ter==0)|((fl&(1|4|8|16))>0)|~nu).astype(np.uint8)
def lugar(i,r,cam=None,cer=None,sep=6):
    pr=PRO.copy()
    for a,b,q in OCU: cv2.circle(pr,(int(a),int(b)),int(q+sep),1,-1)
    d=cv2.distanceTransform(1-pr,cv2.DIST_L2,5); q=(d>r+.7)&(za==i)
    if cam: c=cv2.distanceTransform((~((fl&16)>0)).astype(np.uint8),cv2.DIST_L2,5); q&=(c>r+1)&(c<r+cam)
    if not q.any(): return None
    if cer: e=np.where(q,np.hypot(xx-cer[0],yy-cer[1]),1e9); j,a=np.unravel_index(e.argmin(),e.shape)
    else: ys,xs=np.nonzero(q); w=rng.randint(len(xs)); j,a=ys[w],xs[w]
    OCU.append((int(a),int(j),r)); return int(a),int(j)
def claro(x,y,r,su=None,ry=.85):
    d=np.hypot(xx-x,(yy-y)/ry)+C2*.5; m=(d<r+1.6)&((fl&(4|8|16))==0)&nu; fl[m]=2
    if su: ter[(d<r)&((fl&(4|8|16))==0)&nu]=S[su]
U=lambda a,b:a+(b-a)*rng.rand()
def anillo(n,r,f):
    for k in range(n): a=k/n*6.283+.3; f(np.cos(a)*r,np.sin(a)*r*.85,k)
from tierras_datos import LUGAR
nl=0
for i,z in enumerate(ZON):
    ar=int((nu&(za==i)).sum()); T=z.get('lu') or BIOS[z['b']]['lu']; n=max(3,round(ar/7800)); z['ar']=ar
    for k in range(n):
        t=T[k%len(T)]; r,su,f=LUGAR[t]; p=(lugar(i,r,7,CEN[i]) if k==0 else lugar(i,r,9 if k%2 else 24)) or lugar(i,r)
        if not p: continue
        claro(*p,r,su); f(lambda q,a,b:pon(q,p[0]+a,p[1]+b),anillo,U); nl+=1
print('lugares',nl)
# cuevas: boca pegada a un camino corto; los pisos se excavan despues con rehace.mjs
HUE=[(x,y) for y in range(616,1000,48) for x in range(8,1980,72) if (bt[y:y+48,x:x+64]==255).all()]; print('huecos abajo',len(HUE)); NU={}
MOC={'gris':'gris','arena':'arena','roja':'roja','nieve':'nieve','hielo':'hielo','negra':'negra','morada':'morada'}
for i,z in enumerate(ZON):
    for k,(te,fa,np_) in enumerate(z['cv']):
        p=lugar(i,5.2,30,sep=10) or lugar(i,5.2); assert p,('cueva',z['n']); x,y=p; gr=MOC[BIOS[z['b']]['mo']]; claro(x,y-1,4.6)
        g['OB']+=[['boca_'+gr,x,round(y+.35,2)],['monte_'+gr+'0',x,round(y+2.85,2)],['monte_'+gr+'1',x-4.3,round(y+2.0,2)],['monte_'+gr+'0',x+4.3,round(y+2.1,2)]]; c=len(g['CUE']); ni=round(z['ni']*fa); q=len(g['PIS']); C={'x':x,'y':round(y+.25,2),'r':B0+i,'te':te,'ni':ni,'pi':np_,'pisos':[q+j for j in range(np_)]}
        if (z['n'],k) in CVN: C['nom']=CVN[(z['n'],k)]
        g['CUE'].append(C)
        for j in range(np_):
            cx,cy=HUE.pop(0); g['PIS'].append({'c':c,'p':j,'te':te,'ni':round(ni*(1+j*.22)),'ini':[cx+30,cy+20],'caja':[cx,cy,cx+64,cy+44],'mob':[],**({'jefe':[0,0]} if j==np_-1 else {})}); NU[q+j]={'n':C.get('nom')}
        so=nu&(la==LI[z['t']])|((fl&16)>0); R=ruta((x,y-3.2),None,so)
        if R is None: print('  cueva sin camino',z['n'],p)
        else: pinta(R,2)
json.dump(NU,open('/tmp/w/nuevos.json','w')); print('cuevas',len(g['CUE']),'pisos',len(g['PIS']))
SIT={}
for k,(zn,su,r,E,pr) in ESC.items():
    i=[j for j,z in enumerate(ZON) if z['n']==zn][0]; p=lugar(i,r,12,CEN[i]) or lugar(i,r,None,CEN[i]); assert p,k; claro(*p,r,su)
    for q,a,b in E: pon(q,p[0]+a,p[1]+b)
    SIT[k]=[round(p[0]+pr[0],2),p[1],round(p[1]+pr[1],2),ZON[i]['ni'],B0+i]
    R=ruta((p[0]+pr[0],p[1]-r*.85-1.4),None,nu&(la==LI[ZON[i]['t']])|((fl&16)>0)); R is not None and pinta(R,2)
s=open('../g16/hallazgos-sitios.js').read(); V=json.loads(re.search(r'SITIO=(\{.*\});',s)[1]); V.update(SIT); open('../g16/hallazgos-sitios.js','w').write('// lo escribe mapa/campo.py y tierras.py: [x,y,frente,nivel,region]\nexport const SITIO='+json.dumps(V,separators=(',',':'))+';\n')
fl[(ter==0)&((fl&8)==0)]|=8
json.dump(g,open(W+'g2.json','w'),separators=(',',':')); json.dump(g,open(W+'g.json','w'),separators=(',',':')); bt.tofile(W+'b.bin')
for n_,a in(('ter',ter),('reg',reg),('fl',fl)): a.tofile(W+n_+'2.bin'); a.tofile(W+n_+'.bin')
print('agua final',round(float((ter==0).mean()),4)); json.dump([[z['n'],*CEN[i],round(np.sqrt(max(1,z['ar'])/3.14)),z['b'],z['ni'],z['m'],z['ar']] for i,z in enumerate(ZON)],open('/tmp/w/zon.json','w'),ensure_ascii=False)
for n_,q in(('reg',reg),):
    m=nu&(q==255); print('sin region',int(m.sum()))
