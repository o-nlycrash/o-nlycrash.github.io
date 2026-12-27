# texturas propias, hechas con calculo: color en rgb y altura en alfa. Todas se repiten sin costura.
import numpy as np, cv2, math
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
N=512; rng=np.random.default_rng(5); yy,xx=np.mgrid[0:N,0:N]/N
fr=np.fft.fftfreq(N)*N; FX,FY=np.meshgrid(fr,fr); FR=np.hypot(FX,FY)+1e-6
def nz(a,b,p=1.6,ex=1,ey=1):   # ruido que se repite, entre las frecuencias a y b
    f=np.hypot(FX*ex,FY*ey)+1e-6; w=f**(-p)*(f>=a)*(f<=b); q=np.fft.ifft2(np.fft.fft2(rng.normal(size=(N,N)))*w).real; q-=q.mean(); return q/q.std()
def n01(q): return np.clip((q-np.percentile(q,1))/(np.percentile(q,99)-np.percentile(q,1)),0,1)
def tuerce(im,k,a=2,b=8): dx,dy=nz(a,b)*k,nz(a,b)*k; return map_coordinates(im,[(yy*N+dy)%N,(xx*N+dx)%N],order=1,mode='wrap')
def vor(n,ani=1,k=2):
    p=rng.random((n,2)); t=cKDTree(p,boxsize=1); wx=(xx+nz(2,10)*.012)%1; wy=(yy+nz(2,10)*.012)%1; d,i=t.query(np.stack([wx.ravel(),wy.ravel()],1),k=k); return d.reshape(N,N,k),i.reshape(N,N,k)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def mz(cs,h): 
    h=np.clip(h,0,1)*(len(cs)-1); i=np.clip(h.astype(int),0,len(cs)-2); f=(h-i)[...,None]; c=np.array(cs,float); return c[i]*(1-f)+c[i+1]*f
def sombra(c,h,k=3): # hueco oscuro, borde claro
    g=cv2.GaussianBlur(np.tile(h,(3,3)).astype(np.float32),(0,0),9)[N:2*N,N:2*N]; return c*np.clip(1+(h-g)*k,.35,1.6)[...,None]
O=[]
def mete(c,h): O.append(np.dstack([np.clip(c,0,1)*255,n01(h)*255]).astype(np.uint8))
def briznas(n,l,cs,base,anc=1):
    im=(base*255).astype(np.uint8).copy(); h=np.zeros((N,N),np.uint8)
    for k in range(n):
        x,y=rng.random(2)*N; a=rng.uniform(0,6.28); L=l*rng.uniform(.5,1.2); b=rng.uniform(-.8,.8); q=np.array([[x+math.cos(a+b*t)*L*t,y+math.sin(a+b*t)*L*t] for t in np.linspace(0,1,6)]); c=np.array(cs[rng.integers(len(cs))])*rng.uniform(.6,1.25)*(0.55+.6*k/n)
        for ox in(-N,0,N):
            for oy in(-N,0,N):
                w=q+[ox,oy]
                if w.max()<-2 or w.min()>N+2: continue
                p=np.round(w*16).astype(np.int32); cv2.polylines(im,[p],False,tuple(float(v)*255 for v in c),anc,cv2.LINE_AA,4); cv2.polylines(h,[p],False,60+150*k/n,anc,cv2.LINE_AA,4)
    return im/255.,h/255.
# 0 pasto
b=mz([(.05,.06,.03),(.09,.10,.045)],n01(nz(2,60))); c,h=briznas(5200,34,[(.13,.19,.07),(.17,.22,.08),(.10,.16,.07),(.22,.21,.10)],b,2); mete(c*(.75+.5*n01(nz(1,6)))[...,None],h+.2*n01(nz(2,20)))
# 1 tierra del camino con piedritas
e=n01(nz(2,200,1.3)); d,i=vor(420); r=rng.random(420)**2.2*.75+.10; pi=ss(.0,.35,1-d[...,0]/(.022*r[i[...,0]]+.004)); v=rng.random(420)[i[...,0]]; c=mz([(.10,.070,.045),(.20,.145,.095),(.29,.22,.15)],e); cp=mz([(.15,.12,.095),(.25,.215,.18)],v)*(.75+.5*n01(nz(8,120)))[...,None]; h=e*.35+pi*.65; c=c*(1-pi[...,None])+cp*pi[...,None]; mete(sombra(c,h,1.6),h)
# 2 roca de risco: capas y grietas
g=tuerce(nz(2,30,1.5,.35,1.6),10); f=n01(nz(2,180,1.35)); d,_=vor(38); gr=ss(.0,.035,d[...,1]-d[...,0]); d,_=vor(190); g2=ss(.0,.012,d[...,1]-d[...,0]); h=.45*n01(g)+.35*f+.25*gr+.10*g2; c=mz([(.12,.12,.13),(.27,.265,.26),(.42,.40,.37)],n01(h+.12*nz(1,5))); mu=ss(.55,.85,n01(nz(2,24,1.4)))[...,None]; c=c*(1-.55*mu)+np.array([.15,.19,.09])*.55*mu; mete(sombra(c,n01(h),2.2),h)
# 3 empedrado
p=[]; F=13
for j in range(F):
    m=[11,12,10][j%3]; o=rng.random()
    for k in range(m): p.append(((k+o+rng.uniform(-.16,.16))/m%1,(j+.5+rng.uniform(-.13,.13))/F))
p=np.array(p); t=cKDTree(p%1,boxsize=1); wx,wy=(xx+nz(3,14)*.005)%1,(yy+nz(3,14)*.005)%1; d,i=t.query(np.stack([wx.ravel(),wy.ravel()],1),k=2); d=d.reshape(N,N,2);i=i.reshape(N,N,2); q=ss(.004,.024,d[...,1]-d[...,0]); v=rng.random(len(p))[i[...,0]]; f=n01(nz(4,200,1.2)); c=mz([(.22,.205,.19),(.33,.31,.285),(.42,.385,.34)],v)*(.72+.5*f)[...,None]; ju=mz([(.05,.05,.035),(.11,.115,.06)],f); c=ju*(1-q[...,None])+c*q[...,None]; h=q*(.72+.10*v)+.18*f; mete(sombra(c,h,1.0),h)
# 4 roca de cueva: capas gastadas, humeda
f=n01(nz(2,200,1.45)); a=tuerce(np.abs(nz(1,7,1.3,.6,1.3)),22,2,9); g=n01(-a); b=n01(tuerce(np.abs(nz(4,22,1.3)),10)); h=.42*f+.34*(1-g**3)+.24*b; c=mz([(.115,.105,.105),(.225,.210,.205),(.33,.31,.29)],n01(h)); mete(sombra(c,n01(h),1.5),h)
# 5 madera, veta a lo largo de u
ve=tuerce(nz(1,150,.9,6,.30),3); ta=np.zeros((N,N)); h=n01(ve)
nu=np.zeros((N,N))
for _ in range(5):
    x,y=rng.random(2); dx=np.minimum(abs(xx-x),1-abs(xx-x)); dy=np.minimum(abs(yy-y),1-abs(yy-y)); r=np.hypot(dx*.6,dy); nu=np.maximum(nu,np.exp(-(r/.022)**2))
c=mz([(.36,.33,.30),(.62,.58,.54),(.80,.77,.72)],h)*(1-.6*nu)[...,None]; mete(sombra(c,h,.7),h*.8+.2*(1-nu))
# 6 rugoso para revoques y tela
f=n01(nz(3,220,1.15)); g=n01(nz(1,9,1.2)); h=.7*f+.3*g; mete(mz([(.46,.45,.44),(.64,.63,.61),(.74,.73,.71)],h),h)
# 7 piedra labrada
f=n01(nz(3,220,1.05)); pi=ss(.72,.95,n01(nz(20,120,.6))); d,_=vor(60); gr=ss(0,.008,d[...,1]-d[...,0]); h=.6*f-.4*pi+.12*gr; c=mz([(.38,.38,.38),(.61,.60,.59),(.78,.76,.74)],n01(h)); mete(sombra(c,n01(h),.9),h)
A=np.concatenate(O,0); print([tuple(np.round((o[...,:3].reshape(-1,3).mean(0)/255),3)) for o in O]); cv2.imwrite('/tmp/tex.png',np.concatenate([np.concatenate(O[:4],1),np.concatenate(O[4:],1)],0)[...,2::-1])
cv2.imwrite('out/tex_c.webp',A[...,2::-1],[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('out/tex_h.webp',np.dstack([A[...,3]]*3),[cv2.IMWRITE_WEBP_QUALITY,84])
# ---- ramas y hojas (con transparencia), a doble tamaño y reducidas
def capa(W,H): return np.zeros((H*2,W*2,3),np.uint8),np.zeros((H*2,W*2),np.uint8)
def lin(I,p,c,w): 
    q=np.round(np.array(p)*2*16).astype(np.int32); cv2.polylines(I[0],[q],False,tuple(float(max(0,min(1,v)))*255 for v in c),w,cv2.LINE_AA,4); cv2.polylines(I[1],[q],False,255,w,cv2.LINE_AA,4)
def pol(I,p,c): q=np.round(np.array(p)*2*16).astype(np.int32); cv2.fillPoly(I[0],[q],tuple(float(max(0,min(1,v)))*255 for v in c),cv2.LINE_AA,4); cv2.fillPoly(I[1],[q],255,cv2.LINE_AA,4)
# rama de pino: nace abajo (v=0) y crece hacia arriba
I=capa(256,512)
def ramita(x,y,a,L,g,cap):
    pts=[(x+math.cos(a+.0*t)*L*t,y+math.sin(a)*L*t+g*t*t*L) for t in np.linspace(0,1,8)]; lin(I,pts,(.17,.11,.07),3 if L>150 else 2); n=int(L*1.15)
    for k in range(n):
        t=(k+rng.random())/n; px=np.interp(t,np.linspace(0,1,8),[q[0] for q in pts]); py=np.interp(t,np.linspace(0,1,8),[q[1] for q in pts]); s=rng.choice([-1,1]); b=a+s*rng.uniform(.5,1.05)*(1-.35*t); l=rng.uniform(11,21)*(1-.45*t)*(1 if L<200 else 1.05); m=rng.uniform(.65,1.35)*(.75+.5*t); c=np.array([.13,.215,.13])*m if rng.random()<.82 else np.array([.20,.26,.13])*m; lin(I,[(px,py),(px+math.cos(b)*l,py+math.sin(b)*l)],c,2)
for k in range(26):
    t=.10+.86*k/26; s=1 if k%2 else -1; L=(128*(1-t)**.75+16)*rng.uniform(.85,1.1); ramita(128,500-480*t,-math.pi/2+s*rng.uniform(.75,1.0),L,.10*0,0)
ramita(128,508,-math.pi/2,490,0,0)
def cierra(I,W,H):
    a=I[1].astype(np.float32)/255; c=I[0].astype(np.float32); k=a>0.02; b=cv2.GaussianBlur(c*k[...,None],(0,0),9); w=cv2.GaussianBlur(k.astype(np.float32),(0,0),9); re=b/np.maximum(w,1e-3)[...,None]; re=np.where(w[...,None]<1e-3,np.array([30,45,28.]),re); c=c*a[...,None]+re*(1-a[...,None]); im=np.dstack([c,a*255]); return cv2.resize(np.clip(im,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA)
A1=cierra(I,256,512)
# manojo de hojas
I=capa(256,512)
for k in range(9): a=-math.pi/2+rng.uniform(-.9,.9); lin(I,[(128,505),(128+math.cos(a)*90,505+math.sin(a)*170),(128+math.cos(a*1.0)*190*rng.uniform(.5,.8),505+math.sin(a)*rng.uniform(260,430))],(.16,.11,.075),4)
for k in range(520):
    r=rng.random()**.6; a=rng.uniform(0,6.28); x=128+math.cos(a)*r*112; y=236+math.sin(a)*r*205; b=rng.uniform(0,6.28); l=rng.uniform(13,22); w=l*.36; m=rng.uniform(.55,1.3)*(.55+.6*k/520); c=np.array([(.30,.20,.075),(.36,.17,.06),(.24,.22,.09)][rng.integers(3)])*m; u=np.array([math.cos(b),math.sin(b)]); v=np.array([-u[1],u[0]]); o=np.array([x,y]); pol(I,[o-u*l*.5,o-u*l*.1+v*w*.5,o+u*l*.2+v*w*.42,o+u*l*.55,o+u*l*.2-v*w*.42,o-u*l*.1-v*w*.5],c); lin(I,[o-u*l*.6,o+u*l*.45],c*.7,1)
A2=cierra(I,256,512)
# corteza y helecho
bz=n01(tuerce(nz(2,120,1.0,.35,3.2)[:,:],8))[:512,:256]; cz=mz([(.07,.05,.04),(.20,.15,.115),(.31,.25,.20)],bz); A3=np.dstack([cz*255,np.full((512,256),255)]).astype(np.uint8)
I=capa(256,512); lin(I,[(128,508),(128,20)],(.16,.20,.08),4)
for k in range(30):
    t=k/30; L=112*(1-t)**.8+8
    for s in(-1,1):
        x,y=128,500-478*t; a=-math.pi/2+s*1.12; e=(x+math.cos(a)*L,y+math.sin(a)*L); lin(I,[(x,y),e],(.13,.20,.07),2)
        for q in range(int(L/6)):
            f=(q+1)/(L/6+1); px,py=x+(e[0]-x)*f,y+(e[1]-y)*f
            for z in(-1,1): b=a+z*.9; l=12*(1-f)+4; m=rng.uniform(.7,1.3); pol(I,[(px,py),(px+math.cos(b-.25)*l*.6,py+math.sin(b-.25)*l*.6),(px+math.cos(b)*l,py+math.sin(b)*l),(px+math.cos(b+.25)*l*.6,py+math.sin(b+.25)*l*.6)],np.array([.17,.27,.09])*m)
A4=cierra(I,256,512)
H=np.concatenate([A1,A2,A3,A4],1); cv2.imwrite('out/hojas.webp',H[...,[2,1,0,3]],[cv2.IMWRITE_WEBP_QUALITY,90]); f=H[...,:3]*(H[...,3:]/255.)+90*(1-H[...,3:]/255.); cv2.imwrite('/tmp/hojas.png',np.clip(f[...,::-1]*1.8,0,255))
