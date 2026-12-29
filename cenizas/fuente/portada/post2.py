# uso: post2.py base modo salida  -> fondo (con bruma y sol), heroes (con alfa) y plana
import cv2,numpy as np,sys,json
b,m,o=sys.argv[1:4]; J=json.load(open(b+'.json')); rd=lambda f:cv2.imread(b+f,cv2.IMREAD_UNCHANGED).astype(np.float32)/255
F=rd('_f.png')[...,:3]; h=rd('_h.png'); D=rd('_d.png')[...,0]; CI=D>.985; D=np.clip(D*74/44,0,1); H,W=D.shape; S=W/1920 if m=='a' else W/1080*.75
L=F**2.2; y,x=np.mgrid[0:H,0:W].astype(np.float32); y/=H; x/=W; ar=W/H
def ruido(c,s,k=1.5): n=cv2.resize(cv2.GaussianBlur(np.random.default_rng(s).random((int(H/c/S)+3,int(W/c/S)+3)).astype(np.float32),(0,0),k),(W,H),interpolation=cv2.INTER_CUBIC); return (n-n.min())/(n.max()-n.min())
n=.6*ruido(60,3)+.4*ruido(22,5)
# sol de ceniza detras de la corona
sx,sy,_=J['sol']; d=np.sqrt(((x-sx)*ar)**2+(y-sy)**2)*(1 if m=='a' else 1.9); lej=np.maximum(np.clip((D-.60)/.6,0,.55),CI*1.0)
ang=np.arctan2(y-sy,(x-sx)*ar); ray=.5+.5*np.sin(ang*17+2*np.sin(ang*5)); ray=.65+.35*ray*np.clip(d*3,0,1)
sol=(np.exp(-(d/.13)**2)*1.7+np.exp(-(d/.33)**1.6)*1.05*ray+np.exp(-d/.42)*.22)*(.65+.6*n)
L=L*(1-.25*lej[...,None])+sol[...,None]*(.02+.98*lej[...,None])*np.array([.035,.20,.95],np.float32)*.62
L+=np.clip(np.exp(-(d/.10)**2),0,1)[...,None]*lej[...,None]*np.array([.12,.35,.55],np.float32)*.8
# bruma con la distancia, naranja abajo y morada arriba
f=np.clip((D-.10)*.80,0,.60)*np.clip((y-.02)*2.2,.25,1)*(.50+.75*n); f=np.where(CI,np.clip(y-.40,0,1)*.6*(.5+n),f); f=np.clip(f,0,.80)[...,None]
t=np.clip((y-(.22 if m=='a' else .10))*2.0,0,1)[...,None]; C=np.array([.016,.085,.42],np.float32)*t+np.array([.075,.030,.095],np.float32)*(1-t); C=C+np.exp(-(d/.5)**2)[...,None]*np.array([.0,.02,.12],np.float32); L=L*(1-f)+C*f
bl=lambda q,s:cv2.resize(cv2.GaussianBlur(cv2.resize(q,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),s*S/4),(W,H),interpolation=cv2.INTER_LINEAR)
q=np.clip(L-.60,0,3); L+=bl(q,9)*.4+bl(q,30)*.45+bl(q,100)*.45*np.array([.4,.75,1.25],np.float32)
def tono(L): 
    L=L/(1+L*.16); G=np.clip(L,0,None)**(1/2.2); G=np.clip(G*1.12-.035,0,1); g=G.mean(2,keepdims=True); return np.clip(g+(G-g)*1.10,0,1)
v=1-.40*np.clip(((x*2-1)**2*.7+(y*2-1)**2)-.5,0,2)[...,None]; G=tono(L)*v
sue=np.clip((y-(.86 if m=='a' else .50))/(.14 if m=='a' else .10),0,1)[...,None]; G*=1-.55*sue
# heroes: mas contraste y filo de luz calida arriba/atras
a=h[...,3:4]; hl=h[...,:3]**2.2/np.maximum(a,.02)*(a>.01) if 0 else h[...,:3]**2.2
A0=a[...,0]; bo=np.clip(A0-cv2.GaussianBlur(np.roll(A0,int(5*S),0),(0,0),4*S),0,1)[...,None]
hl=hl*1.22+bo*np.array([.05,.26,.85],np.float32)*.55*(hl.mean(2,keepdims=True)*2+.25); G2=tono(hl*1.05); G2*=1-.35*sue
al=a[...,0]; al=np.clip(al,0,1)
P=G*(1-al[...,None])+G2*al[...,None]
rng=np.random.default_rng(1).normal(0,.006,(H,W,1)).astype(np.float32)
u=lambda q:(np.clip(q,0,1)*255).astype(np.uint8)
cv2.imwrite(o+'_f.png',u(G+rng)); cv2.imwrite(o+'_h.png',np.dstack([u(G2),u(al)])); cv2.imwrite(o+'_p.png',u(P+rng))
