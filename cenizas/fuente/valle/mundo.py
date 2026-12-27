# el valle de la muestra 3D: terreno con altura, montaña con cueva de roca, aldea y cosas. Deja todo listo para hornear la luz.
import numpy as np, json, math, pickle
from skimage import measure
rng=np.random.default_rng(7)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def h3(i,j,k,s): 
    n=(i*374761393+j*668265263+k*2147483647+s*1274126177).astype(np.int64)&0xffffffff; n=((n^(n>>13))*1274126177)&0xffffffff; return ((n^(n>>16))&0xffff)/65535.
def ns(x,y,z=None,s=0):
    x=np.asarray(x,float); y=np.asarray(y,float); z=np.zeros_like(x+y) if z is None else np.asarray(z,float); x,y,z=np.broadcast_arrays(x,y,z); i,j,k=[np.floor(q).astype(np.int64) for q in(x,y,z)]; u,v,w=x-i,y-j,z-k; u,v,w=[q*q*(3-2*q) for q in(u,v,w)]; r=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): r=r+h3(i+a,j+b,k+c,s)*(u if a else 1-u)*(v if b else 1-v)*(w if c else 1-w)
    return r*2-1
def fbm(x,y,z=None,s=0,o=4): return sum(ns(x*2**q,y*2**q,None if z is None else z*2**q,s+q)*.5**q for q in range(o))
cx=lambda y: ss(22,40,y)*(1-ss(86,99,y))*8*np.sin((y-22)/12.5)
yr=lambda x: 66+2.6*np.sin(x/9.)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def dval(x,y):   # <0 dentro del valle
    a=np.hypot(x,y)-25; w=10.5+2.0*np.sin(y/7.)+5.5*np.exp(-((y-48)/8)**2)+6*np.exp(-((y-82)/8)**2); b=np.where(y<12,99,np.abs(x-cx(y))-w); b=np.where(y>108,b+(y-108)*2,b)
    return smin(a,b,5)+1.5*fbm(x/9,y/9,s=3,o=3)
def Hsu(x,y):
    x=np.asarray(x,float);y=np.asarray(y,float); d=dval(x,y); r=np.hypot(x,y); s=np.maximum(d,0)
    dr=np.exp(-((y-yr(x))/7.5)**2)*(1-ss(24,20,y)); hill=11*ss(0,15,s)*(1-.86*dr)+s*.16+2.2*fbm(x/11,y/11,s=9)*ss(1,10,s)
    cam=np.abs(x-cx(y)); on=.85*fbm(x/15,y/15,s=21,o=3)*ss(17,27,r)*(.35+.65*ss(1.5,5,cam))+.5*ss(24,34,y)+.7*np.sin(np.maximum(y-24,0)/13)*ss(24,34,y); on=on*(1-ss(92,99,y))+ .3*ss(92,99,y)
    return hill+on-3.0*np.exp(-((y-yr(x))/2.9)**2)
AGUA=-1.35
# ---- cueva
FZ=[(98,.3),(112,-1.4),(134,-2.0),(147,-4.2),(195,-4.6)]
Hf=lambda y: np.interp(y,[a for a,_ in FZ],[b for _,b in FZ])
def cap(x,y,z,a,b,ra,rb):
    a,b=np.array(a,float),np.array(b,float); d=b-a; t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/(d@d),0,1); return np.sqrt((x-a[0]-d[0]*t)**2+(y-a[1]-d[1]*t)**2+((z-a[2]-d[2]*t)*.92)**2)-(ra+(rb-ra)*t)
def eli(x,y,z,c,r): q=np.sqrt(((x-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2); return (q-1)*min(r)
LAVA=[(-15.5,160,3.6),(12.5,157,3.2),(13,177,3.8)]; TIRO=(4,171)
def aire(x,y,z):
    d=cap(x,y,z,(0,94,3.2),(1,112,2.2),5.4,5.0); d=smin(d,eli(x,y,z,(0,122,.2),(14.5,13,8.6)),4); d=smin(d,cap(x,y,z,(3,132,1),(0,148,-1),4.8,5.2),3); d=smin(d,eli(x,y,z,(-1,166,-2),(21,20,14)),4)
    d=smin(d,cap(x,y,z,(TIRO[0],TIRO[1],6),(TIRO[0]+4,TIRO[1]+2,34),3.4,3.0),2.5)
    d=d+1.5*fbm(x/6.5,y/6.5,z/5.,s=31,o=4)
    # columnas y colmillos de piedra
    for c in COLU: 
        q=np.hypot(x-c[0],y-c[1])-(c[2]*(1+.55*((z-Hf(c[1])-4.2)/4.5)**2))+.35*fbm(x/1.6,y/1.6,z/1.6,s=5,o=2); d=np.maximum(d,-q)
    for c in COLM: 
        t=np.clip((z-c[2])/c[4],0,1.6); q=np.hypot(x-c[0],y-c[1])-c[3]*t; q=np.where(z<c[2],3.,q); d=np.maximum(d,-q)
    return d
COLU=[(-8,117,1.0),(8.5,128,1.1),(-13,151.5,1.3),(11.5,167,1.4),(-15,172,1.3)]
COLM=[]; 
for _ in range(60):
    c=rng.random(4); y=112+c[0]*72; X=rng.uniform(-15,15); COLM.append((X,y,float(Hf(y))+5.2+c[2]*4.5+(2.5 if y>150 else 0),.35+.5*c[3],3+4*c[1]))
def suelo_cue(x,y): 
    h=Hf(y)+.22*fbm(x/4,y/4,s=44,o=3)
    for a,b,r in LAVA: h=h-1.5*(1-ss(r*.75,r*1.25,np.hypot(x-a,y-b)))
    return h
def mont(x,y,z):
    top=17+7*fbm(x/16,y/22,s=61,o=4)+.10*np.maximum(y-104,0)-.012*np.abs(x)**1.6*0; f=(101.5+3.2*fbm(x/8,z/6,s=71,o=4)+.24*z+.020*np.abs(x)**1.55*-1*0)-y; return np.maximum(f*.9,(z-top)*.7)
G=.55; xs=np.arange(-46,46,G); ys=np.arange(95,194,G); zs=np.arange(-9,33,G); X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij'); A=aire(X,Y,Z); A=np.maximum(A,suelo_cue(X,Y)-Z); M=np.maximum(mont(X,Y,Z),-A)
M[0]=M[-1]=1;M[:,-1]=1
V,F,_,_=measure.marching_cubes(M.astype(np.float32),0,spacing=(G,G,G)); V=V+np.array([xs[0],ys[0],zs[0]]); F=F[:,::-1]
a=V[F]; n=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); c=a.mean(1); q=M  # orientacion: hacia el aire
e=.4*n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); p=c+e; Ap=np.maximum(aire(p[:,0],p[:,1],p[:,2]),suelo_cue(p[:,0],p[:,1])-p[:,2]); f_=np.maximum(mont(p[:,0],p[:,1],p[:,2]),-Ap); print('afuera',(f_>0).mean())
if (f_>0).mean()<.5: F=F[:,::-1]
en=np.maximum(aire(c[:,0],c[:,1],c[:,2]),suelo_cue(c[:,0],c[:,1])-c[:,2])<.9; ve=(en&(c[:,2]<24))|((c[:,1]<116)&(c[:,2]>-1.5)); F=F[ve]; u,inv=np.unique(F,return_inverse=True); V=V[u]; F=inv.reshape(-1,3); print('roca',len(V),len(F))
# ---- terreno
T=.62; tx=np.arange(-52,52.1,T); ty=np.arange(-40,107,T); TX,TY=np.meshgrid(tx,ty,indexing='ij'); TZ=Hsu(TX,TY); TV=np.stack([TX,TY,TZ],-1).reshape(-1,3); nx,ny=TX.shape; I=np.arange(nx*ny).reshape(nx,ny); TF=np.concatenate([np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,3)])
# lo que queda dentro de la montaña o de la boca no se dibuja
tc=TV[TF].mean(1); fu=~((tc[:,1]>99.5)&(np.abs(tc[:,0])<7.5)); fu&=~(mont(tc[:,0],tc[:,1],tc[:,2]+.6)<-1.6); TF=TF[fu]; u,inv=np.unique(TF,return_inverse=True); TV=TV[u]; TF=inv.reshape(-1,3); print('terreno',len(TV),len(TF))
# ---- cosas: nombre,x,y,giro,escala,z extra
COS=[]; OBS=[]; LUZ=[]
def hz(x,y): return float(Hsu(x,y)) if y<100 else float(suelo_cue(x,y))
def pon(n,x,y,a=0,e=1.,dz=0,ob=0,alto=0): COS.append([n,round(x,2),round(y,2),round(hz(x,y)+dz,3),round(a,3),e]); ob and OBS.append([x,y,ob,alto])
CAJ=[]   # casas: centro, medio ancho, medio fondo, giro
for n,t,r,w,d,e in(('valdoria_de',270,15.5,11.4,6.4,1.22),('valdoria_te',-38,17.5,8.2,6.8,1.22),('valdoria_ti',6,17.5,7,5,1.28),('lirien_c3',45,18.0,8.4,5.4,1.2),('valdoria_c4',135,18,5.8,4.8,1.28),('lirien_c4' ,176,17,5.8,4.8,1.28),('valdoria_c3',218,17.5,8.4,5.4,1.22)):
    t=math.radians(t); x,y=r*math.cos(t),r*math.sin(t); f=math.atan2(-math.cos(t),math.sin(t)); pon(n,x,y,f,e,-.05); s,c_=math.sin(f),math.cos(f); D=d*e/2; CAJ.append([x-s*D,y+c_*D,w*e/2+.35,D+.3,f,4.6])
pon('fuente',0,0,0,1.25,0,2.2,1.2)
for k in range(4): t=math.radians(45+90*k); pon('brasero',7*math.cos(t),7*math.sin(t),0,1.15,0,.5,1); 
for k,(x,y,a) in enumerate(((-6,8.5,.5),(6.5,8,-.5),(-9.5,-5,1.3))): pon('puesto%d'%k,x,y,a,1.1,0,1.4,2.4)
for x,y,a in((3.4,-6,0),(-3.4,-6,0),(8.3,1.5,1.5),(-8.3,1.5,-1.5)): pon('banco',x,y,a+math.pi,1.05,0,.6,.9)
for x,y in((4.6,17.5),(-4.6,17.5),(12,-11),(-12.5,-9.5),(4,32),(-3,41)): pon('farola',x+float(cx(y))*(y>20),y,0,1.15,0,.3,2)
for x,y,n in((11,8.5,'barril'),(11.8,9.2,'cajon'),(-11.5,8,'monton'),(-12,-3,'barril'),(9.8,-9,'lena'),(-6.5,-10,'carreta')): pon(n,x,y,rng.uniform(-.4,.4),1.1,0,.8,1)
pon('roble0',-9.5,3.6,0,1.35,0,.7,6); pon('roble1',10.5,-4,1,1.25,0,.7,6)
# empalizada y puerta
N=40
for k in range(N):
    t=math.radians(360*k/N); x,y=24.2*math.cos(t),24.2*math.sin(t)
    if abs(math.degrees(t)-90)<14: continue
    pon('mu_palo',x,y,t+math.pi/2,1.0,-.25); OBS.append([x,y,1.0,2.4]); OBS.append([x-1.2*math.sin(t),y+1.2*math.cos(t),.9,2.4]); OBS.append([x+1.2*math.sin(t),y-1.2*math.cos(t),.9,2.4])
for s in(-1,1): pon('bandera%d'%(1 if s>0 else 0),s*4.2,23,0,1.5,0,.4,3); pon('brasero',s*4.4,25.4,0,1.2,0,.5,1)
# campamento de los muertos
kx=float(cx(48)); 
for x,y,n,a,e in((kx+10,50,'tienda1',-.7,1.25),(kx+8.5,43.5,'tienda2',-1.6,1.25),(kx-10,45,'tienda0',1.2,1.2)): pon(n,x,y,a,e,0,1.7,2)
pon('fogata',kx+4,47,0,1.3,0,.8,.5); pon('espanta',kx-7,51,.4,1.1,0,.4,1.6)
for x,y in((kx+11.5,46),(kx-11,50)): pon('huesosg',x,y,rng.uniform(0,6),1.1,0,1.2,1.4)
# ruinas junto al rio y puente
for n,x,y,a in(('ruina0',float(cx(58))-9.5,57,.4),('ruina1',float(cx(59))+9.5,58,-.5),('colr_gris',float(cx(60))-5.5,61,0),('col_gris',float(cx(60))+5.5,61,0),('col_gris',float(cx(72))-5,72.5,0),('colr_gris',float(cx(72))+5,72.5,0)): pon(n,x,y,a,1.25,0,.9 if 'col' in n else 1.6,2.5)
# circulo de piedras con el cofre
ox=float(cx(82))-8.5
for k in range(7): t=2*math.pi*k/7+.3; pon('obelisco' if k%3==0 else 'runap',ox+5.2*math.cos(t),82+5.2*math.sin(t),t,1.1,0,.7,2.5)
COFRE=[ox,82.]
# boca de la cueva
for s in(-1,1): pon('estatua',s*7.4,96.2,0,1.5,0,1.1,3); pon('brasero',s*5.2,97.6,0,1.35,0,.6,1)
# cueva
for n,x,y,e in(('cri_azul',-10.5,121,2.0),('cri_azul',10.8,120,1.7),('cri_morado',4,133.5,1.5),('cri_azul',-4,111.5,1.2),('cri_morado',-11,127,1.6),('cri_rojo',-17.5,168,2.0),('cri_rojo',17,166,2.0),('cri_morado',5,146,1.3)): pon(n,x,y,rng.uniform(0,6),e,-.1,.9*e*.6,1.5)
for x,y in((-6,152),(5.5,153),(-9,180),(8,181)): pon('brasero',x,y,0,1.4,0,.6,1)
pon('trono',-1,183.5,0,1.9,0,1.6,3.5)
for x,y in((-6,125),(7,117),(9,173),(-12,178),(-9,157)): pon('huesosg',x,y,rng.uniform(0,6),1.2,0,1.1,1.2)
for _ in range(16): 
    y=rng.uniform(112,184); x=rng.uniform(-12,12); pon('seta1' if y<140 else 'huesos',x,y,rng.uniform(0,6),1.2)
# bosque
PT=[]
def libre_(x,y,r): return all((x-a)**2+(y-b)**2>(r+c)**2 for a,b,c in PT)
i=0
while i<14000 and len(PT)<430:
    i+=1; x=rng.uniform(-50,50); y=rng.uniform(-38,103); d=float(dval(x,y))
    if d<1.8 or abs(y-float(yr(x)))<4.4 and d<20 or y>97 and abs(x)<12: continue
    if y>92 and float(mont(np.array(x),np.array(y),np.array(hz(x,y)+1.5)))<1.2: continue
    r=1.5 if d<9 else 2.2
    if not libre_(x,y,r): continue
    PT.append((x,y,r)); n=('pino%d'%rng.integers(0,3)) if rng.random()<.86 else 'roble2'; pon(n,x,y,rng.uniform(0,6.28),float(round(rng.uniform(1.25,2.0) if n[0]=='p' else rng.uniform(1.1,1.4),2)),-.15,.55 if d<4 else 0,0)
PED=[]
for _ in range(1500):
    x=rng.uniform(-46,46); y=rng.uniform(24,101); d=float(dval(x,y))
    if not -1.2<d<7 or len(PED)>105: continue
    e=float(rng.uniform(.5,1.9))*(1 if d>.5 else .6); PED.append([round(x,2),round(y,2),round(hz(x,y)-.25*e,2),round(float(rng.uniform(0,6.28)),2),round(e,2),int(rng.integers(0,3))]); d<2.5 and OBS.append([x,y,e*.85,e])
for y in np.arange(63.6,69,.9):
    for s in(-1,1): 
        x=float(rng.uniform(4,17))*s; PED.append([round(x,2),round(float(yr(x))+float(rng.uniform(-2.6,2.6)),2),round(AGUA-.35,2),1.,round(float(rng.uniform(.4,.8)),2),1])
n=0
while n<120:
    x=rng.uniform(-24,24); y=rng.uniform(26,96); d=float(dval(x,y)); cam=abs(x-float(cx(y)))
    if d>4 or cam<2.6 or abs(y-float(yr(x)))<4: continue
    n+=1; pon(['arb0','helecho0','mata0','arb1','flores0','mata1'][int(rng.integers(0,6))],x,y,rng.uniform(0,6),float(round(rng.uniform(.9,1.5),2)))
json.dump({'COS':COS,'OBS':OBS,'CAJ':CAJ,'PED':PED,'LAVA':LAVA,'COFRE':COFRE,'AGUA':AGUA,'TIRO':TIRO},open('valle.json','w')); print('cosas',len(COS),'arboles',len(PT),'piedras',len(PED))
# ---- donde se camina y hasta donde se ve
R=.25; X0,Y0,NX,NY=-30,-28,240,872; gx=X0+(np.arange(NX)+.5)*R; gy=Y0+(np.arange(NY)+.5)*R; GX,GY=np.meshgrid(gx,gy,indexing='xy'); H=np.where(GY<99,Hsu(GX,GY),suelo_cue(GX,GY)); m=ss(97,100,GY); H=np.where((GY>96)&(GY<101),Hsu(GX,GY)*(1-m)+suelo_cue(GX,GY)*m,H)
L=np.where(GY<98.5,dval(GX,GY)<.9,aire(GX,GY,suelo_cue(GX,GY)+1.2)<-.75); L&=~((GY>95)&(GY<104)&(np.abs(GX)>4.4))
ag=(np.abs(GY-yr(GX))<3.1)&(GY<90); bx=float(cx(66)); pu=(np.abs(GX-bx)<1.95)&(np.abs(GY-yr(bx))<5.4); L&=~ag|pu; dk=.95+.55*(1-((GY-yr(bx))/5.4)**2); H=np.where(pu,np.maximum(H,dk-.35+hz(bx,60)*.35),H); PUE=[bx,float(yr(bx))]
for a,b,r in LAVA: L&=np.hypot(GX-a,GY-b)>r+.35
AL=np.zeros_like(H)
for a,b,r,al in OBS: q=np.hypot(GX-a,GY-b)<r; L&=~q; AL=np.where(q,np.maximum(AL,al if al>=2 else 0),AL)
for a,b,w,d,f,al in CAJ: s,c_=math.sin(f),math.cos(f); u=(GX-a)*c_+(GY-b)*s; v=-(GX-a)*s+(GY-b)*c_; q=(np.abs(u)<w)&(np.abs(v)<d); L&=~q; AL=np.where(q,al,AL)
import collections; vis=np.zeros_like(L); Q=collections.deque([(int((9-Y0)/R),int((3-X0)/R))]); vis[Q[0]]=1
while Q:
    y,x=Q.popleft()
    for a,b in((1,0),(-1,0),(0,1),(0,-1)):
        v,u=y+a,x+b
        if 0<=v<NY and 0<=u<NX and L[v,u] and not vis[v,u]: vis[v,u]=1; Q.append((v,u))
print('camina',vis.mean(),'jefe',vis[int((170-Y0)/R),int((0-X0)/R)],'cofre',vis[int((82-Y0)/R),int((ox+2-X0)/R)])
Rv=1.; vx,vy,vz=np.arange(-24,24.1,Rv),np.arange(96,190.1,Rv),np.arange(-7,22.1,Rv); a,b,c=np.meshgrid(vx,vy,vz,indexing='ij'); SD=np.maximum(aire(a,b,c),suelo_cue(a,b)-c); SD=np.minimum(SD,np.where(b<101,-mont(a,b,c),99)); SD8=np.clip(SD*24,-127,127).astype(np.int8)
pickle.dump(dict(V=V,F=F,TV=TV,TF=TF,H=H,vis=vis,AL=AL,g=[X0,Y0,R,NX,NY],SD=SD8,sg=[-24,96,-7,len(vx),len(vy),len(vz)],PUE=PUE),open('valle.pkl','wb'))
import cv2; im=np.zeros((NY,NX,3),np.uint8); im[...,1]=vis*140; im[...,2]=np.clip(AL*50,0,255); im[...,0]=np.clip((H+5)*16,0,255); cv2.imwrite('/tmp/mapa.png',im[::-1])
