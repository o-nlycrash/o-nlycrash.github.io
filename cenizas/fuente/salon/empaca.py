# arma las piezas del Salon: calle (lamina 9, solo los pedazos que cambian -> t50_i) e interior (t51_i)
import cv2,numpy as np,json,struct,os,sys
O='/home/claude/demo/g16/out/'; V='../p5/r/'; R='r/'
rd=lambda f:cv2.imread(f,-1)[:,:,:3]
def diff(a):
    d=np.zeros(a.shape[:2],np.float32); dx=np.abs(a[:,1:]-a[:,:-1]);dy=np.abs(a[1:]-a[:-1]); dx=dx.max(2) if a.ndim==3 else dx; dy=dy.max(2) if a.ndim==3 else dy
    d[:,1:]=dx; d[1:]=np.maximum(d[1:],dy); return d
def tinta(I,N,Dr,r):
    W,H=I.shape[1]//2,I.shape[0]//2; I,N,D=I.astype(np.float32)/65535,N.astype(np.float32)/65535,Dr.astype(np.float32)/65535*30
    g=diff(I[:,:,2:3])>.004; p=diff(I[:,:,1:2])>.004; n=diff(N)>.33; dd=diff(D); nk=cv2.erode((I[:,:,2]>.995).astype(np.uint8),np.ones((3,3),np.uint8))
    big=(dd>.38).astype(np.uint8); mid=((g&(dd>.05))|(dd>.16)).astype(np.uint8)&(1-nk); thin=(p|n).astype(np.uint8)&(1-nk)
    k_=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q)); ln=lambda a,q:cv2.resize(cv2.dilate(a,k_(q)).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)
    ink=np.maximum.reduce([ln(big,6),ln(mid,4)*.95,ln(thin,2)*.62]); hl=np.roll(ln(thin,2),(2,1),(0,1))*(1-ink); hl=cv2.GaussianBlur(hl,(0,0),.7)
    if r>0:
        so=cv2.erode(cv2.resize((I[:,:,2]>.995).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA),np.ones((1,3),np.uint8)); q=so[max(0,r-5):r+6]>0; ink[max(0,r-5):r+6][q]=0; hl[max(0,r-5):r+6][q]=0
    d=(np.minimum(Dr[::2,::2][:H,:W].astype(np.int32)+8,65535)//16*16).astype(np.uint16)
    return (np.dstack([hl*0,hl,ink])*255).astype(np.uint8),np.dstack([np.zeros_like(d,np.uint8),(d&255).astype(np.uint8),(d>>8).astype(np.uint8)])
def guarda(f,lay,x0,y0,x1,y1):
    b=[]
    for k in 'mabkd':
        P=cv2.copyMakeBorder(lay[k],2,2,2,2,cv2.BORDER_REPLICATE)[y0:y1+4,x0:x1+4]; b.append(cv2.imencode('.png' if k=='d' else '.webp',P,[] if k=='d' else [cv2.IMWRITE_WEBP_QUALITY,91 if k!='k' else 92])[1].tobytes())
    open(O+f,'wb').write(struct.pack('<5I',*[len(q) for q in b])+b''.join(b)); print(f,x1-x0,y1-y0,sum(map(len,b))//1000,'KB')
def lee(f):
    b=open(O+f,'rb').read(); L=struct.unpack('<5I',b[:20]);o=20;r={}
    for k,l in zip('mabkd',L): r[k]=cv2.imdecode(np.frombuffer(b[o:o+l],np.uint8),1)[2:-2,2:-2];o+=l
    return r
T=json.load(open(O+'mundo.json'))['T']['9']
def pz(t,W,H): return round(t[0]*W),round((1-t[3])*H),round(t[2]*W),round((1-t[1])*H)
# base = lo publicado (tiene la muralla del oeste, que se agrego despues); encima va lo nuevo, solo de la muralla (x>90 px) hasta antes de los espantajos (fila 905)
rx=json.load(open(R+'rx.json')); W,H=2808,1456; lay={k:np.zeros((H,W,3),np.uint8) for k in 'mabkd'}
for i,t in enumerate(T):
    x0,y0,x1,y1=pz(t,W,H); q=lee(f't9_{i}.bin')
    for k in q: lay[k][y0:y1,x0:x1]=q[k]
ver=lambda L,f:cv2.imwrite(f,(np.clip(L['a']*1.3+L['b']*.8+L['m']*1.0,0,255)*(1-(L['k'][:,:,2:]/255*.9))).astype(np.uint8))
ver(lay,'/tmp/viejo9.png'); np.savez('/tmp/viejo9.npz',**lay)
Y1,X0,X1=905,88,rx[1]; yy,xx=np.mgrid[0:Y1,0:X1].astype(np.float32); rampa=lambda d,n:np.clip(d/n,0,1)
luz=np.minimum.reduce([rampa(xx-X0,12),rampa(X1-1-xx,40),rampa(Y1-1-yy,55)])[:,:,None]; duro=(np.minimum.reduce([rampa(xx-X0,12),rampa(X1-1-xx,40),rampa(Y1-1-yy,55)])>.5)[:,:,None]
N9={k:cv2.convertScaleAbs(rd(R+f'L{k}9.png'),alpha=1/257) for k in 'mab'}; D9=rd(R+'dep9.png').copy(); D9[D9[:,:,0]==0]=65535; N9['k'],N9['d']=tinta(rd(R+'id9.png'),rd(R+'nor9.png'),D9[:,:,0],180)
# la sombra que la muralla del oeste echa en el suelo (lo publicado contra el dibujo sin muralla)
s_=lambda A:cv2.blur(A.astype(np.float32).sum(2),(9,9)); q=cv2.medianBlur(np.clip(s_(lay['m'])/(s_(cv2.convertScaleAbs(rd(V+'Lm9.png'),alpha=1/257))+1)*1.04,.3,1).astype(np.float32),5); q=cv2.GaussianBlur(np.where(q>.86,1,np.minimum(q,.45)).astype(np.float32),(0,0),1.6); q[:,330:]=1
SO=np.ones((H,W),np.float32); SO[668:]=q[668:]; SI=SO.copy(); SO[:27]=q[:27]; SO[27:500,:123]=.42; SO[500:668,:167]=.42; SI[:50]=q[:50]; SI[50:668,:167]=.42; SI[45:55,:167]=.42
N9['m']=(N9['m']*SO[:N9['m'].shape[0],:N9['m'].shape[1],None]).astype(np.uint8)
for k in 'mab': lay[k][:Y1,:X1]=(lay[k][:Y1,:X1]*(1-luz)+N9[k][:Y1,:X1]*luz+.5).astype(np.uint8)
for k in 'kd': lay[k][:Y1,:X1]=np.where(duro,N9[k][:Y1,:X1],lay[k][:Y1,:X1])
no=[]
for i,t in enumerate(T):
    x0,y0,x1,y1=pz(t,W,H)
    if x0<X1 and y0<Y1: guarda(f't50_{i}.bin',lay,x0,y0,x1,y1); no.append(i)
ver=lambda L,f:cv2.imwrite(f,(np.clip(L['a']*1.3+L['b']*.8+L['m']*1.0,0,255)*(1-(L['k'][:,:,2:]/255*.9))).astype(np.uint8))
ver(lay,'/tmp/sal9.png'); np.savez('/tmp/sal9.npz',**lay)
# interior
BB=json.load(open(R+'m.json'))['BB']['H']; L={k:cv2.convertScaleAbs(rd(R+f'L{k}51.png'),alpha=1/257) for k in 'mab'}; D=rd(R+'dep51.png').copy(); D[D[:,:,0]==0]=65535
L['m']=(L['m']*SI[H-BB[3]:H-BB[1],BB[0]:BB[2],None]).astype(np.uint8)
L['k'],L['d']=tinta(rd(R+'id51.png'),rd(R+'nor51.png'),D[:,:,0],180-(1456-BB[3])); h,w=L['m'].shape[:2]; assert (w,h)==(BB[2]-BB[0],BB[3]-BB[1]),(w,h,BB); t=[]
for i in range(3):
    a,b=w*i//3,w*(i+1)//3; guarda(f't51_{i}.bin',L,a,0,b,h); t.append([a/w,0,b/w,1,b-a,h])
ver(L,'/tmp/sal51.png')
m=json.load(open(O+'mundo.json')); s=m['W']/2808
open('../g16/salon-datos.js','w').write('// recuadro del interior en la lamina, sus pedazos, y cuales pedazos de la calle se volvieron a dibujar (sale de fuente/salon/empaca.py)\nexport const SALON='+json.dumps({'r':[round(q*s) for q in BB],'t':t,'n':no},separators=(',',':'))+';\n'); print(open('../g16/salon-datos.js').read()[-300:])
