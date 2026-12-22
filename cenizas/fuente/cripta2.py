import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
os.chdir('/home/claude/demo/p9'); random.seed(41)
SMP,PX,MODO=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
U=random.uniform
Vx=[];F=[];FC=[];FI=[]; grp=[0]
def newgrp(): grp[0]+=1
def col(c,v=.12,h=.04):
    k=1+U(-v,v); return tuple(max(0,min(1,x*k*(1+U(-h,h)))) for x in c)
def add(vs,fs,c,part=None):
    n=len(Vx); Vx.extend(vs); p=part if part is not None else random.random()
    for f in fs: F.append(tuple(n+i for i in f)); FC.append(c); FI.append((grp[0]*.6180339%1,p,(grp[0]*.37)%1))
def prism(poly,h0,h1,c,M=Matrix(),inset=.03,ch=None):
    ch=inset if ch is None else ch; cx=sum(p[0] for p in poly)/len(poly); cy=sum(p[1] for p in poly)/len(poly); n=len(poly)
    ins=[]
    for x,y in poly:
        d=math.hypot(x-cx,y-cy) or 1; k=max(0,(d-inset*1.35)/d); ins.append((cx+(x-cx)*k,cy+(y-cy)*k))
    v=[M@Vector((x,y,h0)) for x,y in poly]+[M@Vector((x,y,h1-ch)) for x,y in poly]+[M@Vector((x,y,h1)) for x,y in ins]
    f=[tuple(range(n))[::-1],tuple(range(2*n,3*n))]
    for i in range(n):
        j=(i+1)%n; f+=[(i,j,n+j,n+i),(n+i,n+j,2*n+j,2*n+i)]
    add(v,f,c)
def rect(x0,x1,y0,y1,j=0): return [(x0+U(-j,j),y0+U(-j,j)),(x1+U(-j,j),y0+U(-j,j)),(x1+U(-j,j),y1+U(-j,j)),(x0+U(-j,j),y1+U(-j,j))]
def box(x0,x1,y0,y1,z0,z1,c,j=0,i=.025,M=Matrix()): prism(rect(x0,x1,y0,y1,j),z0,z1,c,M,i)
def beam(a,b,w,d,c,roll=0):
    a,b=Vector(a),Vector(b); z=(b-a); L=z.length; q=z.to_track_quat('Z','Y').to_matrix().to_4x4(); M=Matrix.Translation(a)@q@Matrix.Rotation(roll,4,'Z')
    prism(rect(-w/2,w/2,-d/2,d/2,.008),0,L,c,M,.02)
def cyl(x,y,z0,z1,r0,r1,c,n=12,M=Matrix(),part=None):
    v=[];f=[]
    for z,r in((z0,r0),(z1,r1)): v+=[M@Vector((x+r*math.cos(a*2*math.pi/n),y+r*math.sin(a*2*math.pi/n),z)) for a in range(n)]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]; add(v,f,c,part)
STONE=(.22,.23,.225);STONE2=(.29,.28,.26);PAVE=(.205,.21,.20);WOOD=(.24,.125,.06);DWOOD=(.13,.07,.04);PLK=(.30,.17,.085);PLAST=(.52,.43,.31);SLATE=(.085,.105,.155);IRON=(.07,.075,.09);STEEL=(.42,.45,.5)
def masonry(L,Hh,M,holes=(),c=STONE,rh=(.22,.34),t=.12):
    """muro en plano local x=largo y=alto, sale hacia +z"""
    y=0
    while y<Hh-.05:
        h=min(U(*rh),Hh-y); 
        if Hh-y-h<.12:h=Hh-y
        x=-U(0,.3)
        while x<L:
            w=U(.28,.62); a,b=max(0,x),min(L,x+w)
            x+=w
            segs=[(a,b)]
            for hx0,hx1,hy0,hy1 in holes:
                if y+h>hy0+.04 and y<hy1-.04:
                    ns=[]
                    for p,q in segs:
                        if q<=hx0 or p>=hx1: ns.append((p,q))
                        else:
                            if p<hx0: ns.append((p,hx0))
                            if q>hx1: ns.append((hx1,q))
                    segs=ns
            for p,q in segs:
                if q-p<.07: continue
                g=.014; prism([(p+g+U(0,.02),y+g+U(0,.02)),(q-g-U(0,.02),y+g+U(0,.02)),(q-g,y+h-g-U(0,.02)),(p+g,y+h-g-U(0,.02))],0,t+U(-.03,.035),col(c,.24,.05),M,.035)
        y+=h
def plane(o,x,y):   # matriz local
    o,x,y=Vector(o),Vector(x).normalized(),Vector(y).normalized(); z=x.cross(y); return Matrix(((x.x,y.x,z.x,o.x),(x.y,y.y,z.y,o.y),(x.z,y.z,z.z,o.z),(0,0,0,1)))
def shingles(L,S,M,c=SLATE,r=.27,moss=.05):
    prism(rect(0,L,0,S),-.08,-.01,DWOOD,M,.01)
    n=int(S/r); r=S/n
    for k in range(n):
        x=-U(.05,.25); y=k*r
        while x<L:
            w=U(.2,.34); a,b=max(-.02,x),min(L+.02,x+w-.012); x+=w
            if b-a<.06: continue
            d=U(-.03,.02); q=.05; cc=col((.10,.15,.07) if random.random()<moss else c,.3,.08)
            T=M@Matrix.Translation((0,y,0))@Matrix.Rotation(-.10,4,'X')
            prism([(a+q,d-.03),(b-q,d-.03),(b,d+.03),(b,r+.07),(a,r+.07),(a,d+.03)],.03,.075+U(0,.02),cc,T,.015)
P={}; ORO=(.55,.38,.12); HUESO=(.50,.46,.37); CIAN=(.25,.85,1.0)
def pave(test,x0,x1,y0,y1,c=PAVE,rh=(.42,.62),ww=(.4,.95),z=0):
    y=y0
    while y<y1:
        h=U(*rh); x=x0-U(0,.5)
        while x<x1:
            w=U(*ww)
            if test(x+w/2,y+h/2) and random.random()>.012:
                g=.02;j=.035; zz=z+U(-.018,.022)
                prism([(x+g+.05+U(0,j),y+g),(x+w-g-.05,y+g+U(0,j)),(x+w-g,y+g+.06),(x+w-g-U(0,j),y+h-g-.05),(x+w-g-.05,y+h-g),(x+g+.05,y+h-g-U(0,j)),(x+g,y+h-g-.06),(x+g+U(0,j),y+g+.06)],-.1,.05+zz,col(c,.2,.05),Matrix(),.04)
            x+=w
        y+=h
def brazier(x,y):
    newgrp()
    for k in range(3): a=k*2*math.pi/3+.5; beam((x+.36*math.cos(a),y+.36*math.sin(a),0),(x+.2*math.cos(a),y+.2*math.sin(a),.75),.06,.06,IRON)
    cyl(x,y,.52,.86,.2,.40,(.10,.10,.115),12); cyl(x,y,.84,.92,.43,.43,(.15,.15,.17),12); cyl(x,y,.92,.93,.35,.35,(.7,.13,.02),12)
    for i in range(4): a=U(0,6.3); beam((x-.27*math.cos(a),y-.27*math.sin(a),.93),(x+.27*math.cos(a),y+.27*math.sin(a),1.0),.09,.09,col((.12,.05,.03)))
    return(x,y,1.0)
def cofre(x,y): newgrp(); box(x-.36,x+.36,y-.22,y+.22,.05,.38,col(PLK)); box(x-.39,x+.39,y-.25,y+.25,.38,.52,col((.36,.20,.095)),0,.05); [box(x+s-.035,x+s+.035,y-.27,y+.26,.05,.53,IRON,0,.01) for s in(-.24,.24)]; box(x-.07,x+.07,y-.29,y-.25,.28,.44,ORO,0,.01)
CAJ=[];CIR=[]
G_=[['#']*27 for _ in range(34)]
for c0,c1,r0,r1 in((1,7,2,8),(10,25,1,7),(8,9,5,6),(1,9,12,19),(3,4,9,11),(13,25,11,17),(18,19,8,10),(10,12,14,15),(7,19,23,32),(8,9,20,22),(17,18,18,22),(1,4,24,30),(5,6,27,28),(22,25,22,30),(24,25,18,21),(20,21,27,28)):
    for a in range(r0,r1+1):
        for b in range(c0,c1+1): G_[a][b]='.'
MAPA=[''.join(q) for q in G_]
NC,NR=27,34; assert len(MAPA)==NR and all(len(q)==NC for q in MAPA)
X0,Y0=122.1,8.5; A=2.2; B_=.42
fl=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]=='.'
X_=lambda i:X0+i; YT=lambda r:Y0-r        # borde norte de la fila r
baja_=lambda i,r: not fl(i,r) and (fl(i,r-1) or fl(i,r-2)) and not fl(i,r+1)
NEG=(.020,.017,.020); S3=(.215,.195,.195); S4=(.150,.135,.142); SU=(.165,.150,.152); SU2=(.135,.12,.125); LAVA=(1.0,.27,.03); ROJO=(.24,.035,.03); CARB=(.055,.045,.045)
# suelo de losas gastadas
newgrp(); pave(lambda x,y: fl(int(x-X0),int(Y0-y)),X0,X0+NC,Y0-NR,Y0,SU,(.55,.8),(.6,1.0),-.02)
box(X0,X0+NC,Y0-NR,Y0,-.25,-.06,(.05,.052,.06),0,0); box(X0-12,X0+NC+12,Y0-NR-12,Y0+14,-.6,-.4,NEG,0,0)
# macizos: base oscura y corona de piedra solo en los bordes
newgrp()
for r in range(NR):
    for i in range(NC):
        if fl(i,r): continue
        h=B_ if baja_(i,r) else A; x,y=X_(i),YT(r); box(x,x+1.001,y-1.001,y,0,h,NEG,0,0)
for r in range(NR):
    for i in range(NC):
        if fl(i,r): continue
        cerca=any(fl(i+a,r+b) for a in(-1,0,1) for b in(-1,0,1))
        if not cerca: continue
        h=B_ if baja_(i,r) else A; x,y=X_(i),YT(r); c=S4 if h==A else S3
        if fl(i,r+1) or fl(i,r-1):
            q=x
            while q<x+.98: w=min(U(.32,.6),x+1-q); w=w if x+1-q-w>.15 else x+1-q; m=y-.5+U(-.1,.1); [box(q+.012,q+w-.012,a+.012,b-.012,h,h+.09+U(-.015,.02),col(c,.16),.008,.03) for a,b in((y-1,m),(m,y))]; q+=w
        else:
            q=y-1
            while q<y-.02: w=min(U(.35,.6),y-q); w=w if y-q-w>.15 else y-q; m=x+.5+U(-.1,.1); [box(a+.012,b-.012,q+.012,q+w-.012,h,h+.09+U(-.015,.02),col(c,.16),.008,.03) for a,b in((x,m),(m,x+1))]; q+=w
# caras de los muros que miran al sur
HU_={}      # huecos por tramo: (r,i0) -> lista
TR=[]
for r in range(NR-1):
    i=0
    while i<NC:
        if not fl(i,r) and fl(i,r+1):
            j=i
            while j<NC and not fl(j,r) and fl(j,r+1): j+=1
            TR.append((r,i,j)); i=j
        else: i+=1
def craneo(x,y,z,s=1,a=0):
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(a,4,'Z')@Matrix.Scale(s,4); c=col(HUESO,.1); cyl(0,0,0,.08,.075,.115,c,9,M); cyl(0,0,.08,.17,.115,.115,c,9,M); cyl(0,0,.17,.23,.115,.05,c,9,M)
    for q in(-1,1): box(q*.045-.026,q*.045+.026,-.122,-.10,.075,.128,(.02,.02,.022),0,.004,M)
    box(-.014,.014,-.122,-.10,.04,.066,(.02,.02,.022),0,.002,M)
def hueso(x,y,z,l,a,r=.026):
    M=Matrix.Translation((x,y,z))@Matrix.Rotation(a,4,'Z'); c=col(HUESO,.12); box(-l/2,l/2,-r,r,0,r*2,c,0,.008,M); [box(q*l/2-.035,q*l/2+.035,-.045,.045,-.004,.062,c,0,.012,M) for q in(-1,1)]
def pila(x,y,s=1,n=7,solida=True):
    newgrp()
    for k in range(int(n*1.8)): a=U(0,6.28); d=U(0,.42)*s; hueso(x+math.cos(a)*d,y+math.sin(a)*d*.8,U(.05,.10+.16*(1-d/(.42*s))),U(.26,.44),U(0,3.14))
    for k in range(n): a=U(0,6.28); d=U(0,.32)*s; craneo(x+math.cos(a)*d,y+math.sin(a)*d*.8,.08+.24*(1-d/(.36*s)),U(.8,1.05),U(-.7,.7))
    if solida: CIR.append((round(x,2),round(y,2),round(.36*s,2)))
random.seed(5)
for r,i,j in TR:
    L_=j-i; x0=X_(i); y=YT(r+1); ho=[]
    if L_>=3 and (r,i) not in((22,10),(1,1)):
        q=.7
        while q<L_-1.1:
            if random.random()<.62: ho.append((q,q+.95,.72,1.24))
            q+=random.choice((1.7,2.2,2.6))
    if (r,i)==(1,1): ho=[(2.65,4.35,0,1.85)]
    HU_[(r,i)]=ho
    newgrp(); masonry(L_,A,plane((x0,y+.04,0),(1,0,0),(0,0,1)),ho,S3,(.26,.40),.10)
    if ho and ho[0][2]>.1:
        for a,b,c_,d_ in ho:
            newgrp(); box(x0+a-.05,x0+b+.05,y-.13,y+.02,c_-.09,c_,col(STONE2),0,.02); box(x0+a-.05,x0+b+.05,y-.13,y+.02,d_,d_+.10,col(STONE2),0,.02)
            box(x0+a,x0+b,y-.02,y+.0,c_,d_,(.022,.024,.032),0,0); newgrp()
            if random.random()<.6: [craneo(x0+a+.2+k*.27,y-.10,c_,.95,U(-.3,.3)) for k in range(3) if random.random()<.8]
            else: craneo(x0+a+.18,y-.10,c_,.95,.3); [hueso(x0+a+.58,y-.09,c_+.05*k,.5,U(-.06,.06)) for k in range(3)]
# sombra al pie: rodapie de piedra
for r,i,j in TR:
    if (r,i)==(1,1): continue
    newgrp(); q=X_(i)
    while q<X_(j)-.05: w=min(U(.5,.9),X_(j)-q); box(q+.01,q+w-.01,YT(r+1)-.17,YT(r+1)+.02,0,.16+U(0,.04),col(S4,.12),0,.03); q+=w
def antor(x,yf,k):
    newgrp(); box(x-.07,x+.07,yf-.12,yf-.04,1.22,1.52,IRON,0,.01); beam((x,yf-.10,1.38),(x,yf-.26,1.62),.06,.06,col(WOOD)); cyl(x,yf-.27,1.58,1.72,.06,.09,IRON,8); P[k]=(x,yf-.27,1.70)
def columna(x,y,h=2.55,rota=False):
    newgrp(); box(x-.40,x+.40,y-.40,y+.40,0,.26,col(STONE2),0,.05); hh=h if not rota else U(.7,1.2); z=.26
    while z<hh-.05: d=min(.46,hh-z); cyl(x,y,z+.008,z+d-.008,.285,.28,col(S3,.1),12); z+=d
    if not rota: box(x-.37,x+.37,y-.37,y+.37,hh,hh+.22,col(STONE2),0,.05)
    else: [rocon(x+U(-.7,.7),y+U(-.6,-.35),U(.12,.2)) for _ in range(4)]
    CAJ.append((round(x-.36,2),round(x+.36,2),round(y-.36,2),round(y+.36,2)))
def rocon(x,y,r):
    n=random.choice((5,6,7)); a0=U(0,6); prism([(r*U(.8,1.1)*math.cos(a0+k*6.283/n),r*U(.7,1)*math.sin(a0+k*6.283/n)) for k in range(n)],0,r*U(.8,1.2),col(S3,.15),Matrix.Translation((x,y,0)),r*.3)
def bras(x,y,k,c=(1,.35,.06)):
    newgrp(); cyl(x,y,0,.12,.30,.27,col(STONE2),10); cyl(x,y,.12,.72,.15,.12,col(S3),10); cyl(x,y,.72,.92,.15,.36,(.10,.10,.115),12); cyl(x,y,.92,.98,.39,.39,(.15,.15,.17),12); cyl(x,y,.98,.99,.32,.32,(.7,.13,.02) if c[0]>.9 else (.03,.35,.5),12); P[k]=(x,y,1.02); CIR.append((round(x,2),round(y,2),.30))
def vela(x,y,k,z=0):
    newgrp(); [cyl(x+a,y+b,z,z+h,.055,.048,(.55,.50,.38),8) for a,b,h in((0,0,.24),(.14,-.05,.15),(-.12,-.07,.11))]; cyl(x,y,z,z+.02,.24,.24,(.42,.38,.29),10); P[k]=(x,y,z+.24)
def sarco(x,y,abierto=0,vert=True):
    w,l=(.48,1.02) if vert else (1.02,.48); newgrp(); box(x-w-.08,x+w+.08,y-l-.08,y+l+.08,0,.12,col(S4),0,.03); box(x-w,x+w,y-l,y+l,.12,.62,col(S3,.08),0,.03)
    [box(x+a-.05,x+a+.05,y-l-.03,y-l,.18,.56,col(STONE2),0,.01) for a in((-.3,0,.3) if vert else (-.8,-.4,0,.4,.8))]
    if abierto:
        box(x-w+.1,x+w-.1,y-l+.1,y+l-.1,.60,.63,(.015,.016,.02),0,0); newgrp()
        if vert: M=Matrix.Translation((x+.62,y-.12,.16))@Matrix.Rotation(.16,4,'Z')@Matrix.Rotation(.62,4,'Y'); box(-.5,.5,-1.0,1.0,0,.13,col(STONE2),0,.04,M); craneo(x-.1,y+.55,.56,1.0,.2); [hueso(x-.1+U(-.1,.1),y+q,.585,.4,U(-.3,.3)) for q in(.2,0,-.25,-.5)]
    else:
        newgrp(); box(x-w-.05,x+w+.05,y-l-.05,y+l+.05,.62,.76,col(STONE2),0,.05)
        if vert: prism([(-.06,-.62),(.06,-.62),(.06,.22),(.24,.22),(.24,.36),(.06,.36),(.06,.66),(-.06,.66),(-.06,.36),(-.24,.36),(-.24,.22),(-.06,.22)],.75,.80,col(S3),Matrix.Translation((x,y,0)),.012)
    CAJ.append((round(x-w-.02,2),round(x+w+(.45 if abierto else .02),2),round(y-l-.02,2),round(y+l+.02,2)))
def cristal(x,y,s=1):
    newgrp()
    for a,b,h,t in((0,0,.85,.05),(.22,.05,.55,.35),(-.20,-.02,.6,-.3),(.07,-.2,.4,.1),(-.1,.18,.7,-.1)): beam((x+a*s,y+b*s,-.02),(x+a*s+math.sin(t)*h*s*.6,y+b*s,h*s),.15*s,.13*s,(.10,.55,.98),.5)
    [rocon(x+U(-.35,.35)*s,y+U(-.3,.3)*s,.12*s) for _ in range(5)]; CIR.append((round(x,2),round(y,2),round(.3*s,2))); P.setdefault('_cri',[]).append((x,y-.35,.7*s))
def tela(x,y,z,s,lado):      # telarana en esquina
    newgrp(); M=plane((x,y,z),(lado,0,0),(0,0,-1)); g=(.42,.44,.46)
    for k in range(4): a=k*math.pi/6; prism([(0,0),(s*math.cos(a)-.006,s*math.sin(a)),(s*math.cos(a)+.006,s*math.sin(a)+.008)],0,.006,g,M,.001)
    for q in(.4,.7,.95):
        for k in range(3): a,b=k*math.pi/6,(k+1)*math.pi/6; p1=(s*q*math.cos(a),s*q*math.sin(a)); p2=(s*q*math.cos(b),s*q*math.sin(b)); m=((p1[0]+p2[0])/2*.93,(p1[1]+p2[1])/2*.93); prism([p1,m,p2,(m[0]*1.03,m[1]*1.03)],0,.005,g,M,.001)
def escom(x,y,n,s): newgrp(); [rocon(x+U(-s,s),y+U(-s*.7,s*.7),U(.07,.2)) for _ in range(n)]
def alfo(x0,x1,y0,y1,c): newgrp(); box(x0,x1,y0,y1,.05,.062,(.30,.21,.08),0,.005); box(x0+.1,x1-.1,y0+.1,y1-.1,.062,.07,c,0,.004)
# ---------- salas
random.seed(77)
yk=lambda r:Y0-r-.5; xk=lambda i:X0+i+.5
def grieta(x,y,l,a,w=.075,ram=2):       # brasa entre las losas
    newgrp(); p=(x,y); an=a; pts=[p]
    for k in range(max(3,int(l/.3))): an=a+U(-.75,.75); p=(p[0]+.3*math.cos(an),p[1]+.3*math.sin(an)); pts.append(p)
    n=len(pts)-1
    for k in range(n):
        if not all(fl(int(q[0]-X0),int(Y0-q[1])) for q in(pts[k],pts[k+1])): break
        (ax,ay),(bx,by)=pts[k],pts[k+1]; d=math.hypot(bx-ax,by-ay); nx,ny=-(by-ay)/d,(bx-ax)/d; f=lambda i:w*(1-abs(2*i/n-1)**2)+.012; u,v=f(k),f(k+1)
        prism([(ax+nx*u*1.9,ay+ny*u*1.9),(ax-nx*u*1.9,ay-ny*u*1.9),(bx-nx*v*1.9,by-ny*v*1.9),(bx+nx*v*1.9,by+ny*v*1.9)],.05,.066,CARB,Matrix(),.004)
        prism([(ax+nx*u,ay+ny*u),(ax-nx*u,ay-ny*u),(bx-nx*v,by-ny*v),(bx+nx*v,by+ny*v)],.05,.076,LAVA,Matrix(),.002)
        if ram and k in(n//3,2*n//3): grieta(ax,ay,l*.35,an+random.choice((-1,1))*U(.7,1.2),w*.6,0)
NM=[0]
def lava(x0,x1,y0,y1):                    # foso de brasas con borde de piedra
    newgrp(); box(x0,x1,y0,y1,.02,.07,LAVA,0,0)
    for _ in range(int((x1-x0)*(y1-y0)*5.5)):
        newgrp(); x,y,q=U(x0+.12,x1-.12),U(y0+.12,y1-.12),U(.12,.30); n=random.choice((5,6,7)); a0=U(0,6); prism([(q*U(.75,1.1)*math.cos(a0+k*6.283/n),q*U(.6,.9)*math.sin(a0+k*6.283/n)) for k in range(n)],.06,.115+U(0,.03),col((.075,.05,.045),.25),Matrix.Translation((x,y,0)),.03)
    newgrp()
    for (a,b,yy) in((x0,x1,y0),(x0,x1,y1)):
        q=a-.18
        while q<b+.16: w=min(U(.32,.55),b+.18-q); w=max(w,.08); box(q+.01,q+w-.01,yy-.15,yy+.15,0,.24+U(-.03,.04),col(S3,.12),.01,.04); q+=w
    for xx in(x0,x1):
        q=y0+.15
        while q<y1-.17: w=min(U(.32,.55),y1-.15-q); box(xx-.15,xx+.15,q+.01,q+w-.01,0,.24+U(-.03,.04),col(S3,.12),.01,.04); q+=w
    m=max(1,round((x1-x0)/2.2))
    for k in range(m): NM[0]+=1; P['m%d'%NM[0]]=(x0+(x1-x0)*(k+.5)/m,(y0+y1)/2,.15)
    CAJ.append((round(x0-.12,2),round(x1+.12,2),round(y0-.12,2),round(y1+.12,2)))
def ceniza(x,y,s=1):
    newgrp()
    for k,(a,b) in enumerate(((1,.10),(.72,.18),(.42,.25))): prism([(a*s*U(.85,1.1)*.55*math.cos(q*.7854),a*s*U(.85,1.1)*.40*math.sin(q*.7854)) for q in range(8)],.03,b*s,col((.23,.215,.21),.1),Matrix.Translation((x,y,0)),.06*s)
    for _ in range(3): rocon(x+U(-.5,.5)*s,y+U(-.4,.4)*s,.06)
def estante(x0,x1,yf,h=1.85):             # librero quemado contra el muro norte
    newgrp(); D_=.42; W1=(.105,.062,.04); box(x0,x1,yf-.06,yf,0,h,col(CARB),0,.01)
    for x in(x0,x1): box(x-.05,x+.05,yf-D_,yf,0,h+U(-.12,.12),col(W1),0,.02)
    for k in range(4):
        z=.06+k*(h-.1)/3; box(x0,x1,yf-D_,yf,z-.03,z+.03,col(W1),0,.01)
        if k<3:
            x=x0+.09
            while x<x1-.12:
                w=U(.05,.10); newgrp()
                if random.random()<.74: hh=U(.26,.42); box(x,x+w-.008,yf-D_+.05+U(0,.05),yf-.1,z+.03,z+.03+hh,col(random.choice(((.20,.045,.035),(.10,.075,.055),(.07,.085,.12),(.16,.11,.05),CARB)),.2),0,.008)
                x+=w
    CAJ.append((round(x0-.05,2),round(x1+.05,2),round(yf-D_,2),round(yf,2)))
def estandarte(x,yf,z=1.95,l=1.45,w=.36):
    newgrp(); beam((x-w-.1,yf-.12,z),(x+w+.1,yf-.12,z),.05,.05,IRON); M=plane((x,yf-.10,z),(1,0,0),(0,0,1)); newgrp(); prism([(-w,0),(-w,-l*.82),(-w*.62,-l),(-w*.3,-l*.84),(0,-l*1.02),(w*.34,-l*.86),(w*.66,-l*.98),(w,-l*.8),(w,0)],0,.025,col(ROJO,.1),M,.008); newgrp()
    prism([(0,-l*.62),(-.13,-l*.44),(-.07,-l*.40),(-.10,-l*.22),(0,-l*.33),(.10,-l*.22),(.07,-l*.40),(.13,-l*.44)],.025,.04,ORO,M,.004)
def estatua(x,y):                          # guerrero de piedra con espada
    newgrp(); box(x-.42,x+.42,y-.38,y+.38,0,.34,col(STONE2),0,.05); c=col(S3,.06); [box(x+q*.15-.10,x+q*.15+.10,y-.12,y+.12,.34,.98,c,0,.03) for q in(-1,1)]; newgrp(); box(x-.27,x+.27,y-.17,y+.17,.98,1.55,c,0,.06); newgrp(); [box(x+q*.36-.12,x+q*.36+.12,y-.15,y+.15,1.28,1.60,c,0,.05) for q in(-1,1)]; [box(x+q*.34-.07,x+q*.34+.07,y-.26,y+.02,.98,1.30,c,0,.03) for q in(-1,1)]; newgrp(); cyl(x,y,1.55,1.86,.13,.15,c,9); cyl(x,y,1.86,1.98,.15,.05,c,9); box(x-.10,x+.10,y-.165,y-.13,1.70,1.745,(.02,.015,.015),0,.004); newgrp(); box(x-.05,x+.05,y-.33,y-.29,.36,1.12,col(STEEL),0,.01); box(x-.18,x+.18,y-.35,y-.27,1.12,1.19,col(ORO),0,.01); box(x-.03,x+.03,y-.34,y-.28,1.19,1.40,col(DWOOD),0,.01)
    CAJ.append((round(x-.40,2),round(x+.40,2),round(y-.36,2),round(y+.36,2)))
def jaula(x,y):
    newgrp(); cyl(x,y,.0,.10,.46,.46,IRON,12); cyl(x,y,1.42,1.50,.46,.40,IRON,12); [beam((x+.42*math.cos(a*.6283),y+.42*math.sin(a*.6283),.1),(x+.42*math.cos(a*.6283),y+.42*math.sin(a*.6283),1.42),.04,.04,IRON) for a in range(10)]; cyl(x,y,.72,.77,.45,.45,IRON,12); newgrp(); craneo(x+.05,y-.05,.12,1,.4); hueso(x-.1,y+.1,.12,.4,.6); hueso(x+.1,y-.2,.12,.35,2); CIR.append((round(x,2),round(y,2),.44))
def cadenas(x,yf):
    newgrp()
    for q in(-.28,.28):
        for k in range(6): box(x+q-.028,x+q+.028,yf-.10,yf-.05,1.5-k*.12,1.59-k*.12,IRON if k%2 else (.12,.12,.14),0,.01)
        cyl(x+q,yf-.10,.72,.84,.07,.07,IRON,8)
def leña(x,y): newgrp(); [beam((x-.42+U(-.05,.05),y+k*.13-.2,.09),(x+.42+U(-.05,.05),y+k*.13-.2+U(-.05,.05),.09),.12,.12,col(CARB,.25)) for k in range(4)]
# --- llegada (noroeste)
sx=X0+1+3.5; sy=YT(2); newgrp()
for k in range(5): box(sx-.82,sx+.82,sy-1.05+k*.26,sy+.30,.0,.15*(k+1),col(STONE2,.07),0,.025)
newgrp(); box(sx-.82,sx+.82,sy+.02,sy+.04,.7,1.85,(.12,.42,.97),0,0)
for s in(-1,1): newgrp(); box(sx+s*1.0-.14,sx+s*1.0+.14,sy-.20,sy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(sx-1.22,sx+1.22,sy-.24,sy+.02,1.95,2.2,col(STONE2),0,.04); P['sal']=(sx,sy-1.35,0); CAJ.append((round(sx-.98,2),round(sx+.98,2),round(sy-1.05,2),round(sy+.5,2)))
antor(X0+2.0,YT(2),'ta'); antor(X0+7.2,YT(2),'tb'); bras(X0+1.7,yk(7),'ba'); columna(X0+7.3,yk(7)+.1,rota=True); pila(X0+1.7,yk(3)-.1,.8,4); vela(X0+6.7,yk(3)-.3,'va'); grieta(X0+3.6,yk(6)+.2,2.6,-.5); ceniza(X0+6.6,yk(8)+.3,.9); escom(X0+2.4,yk(5),6,.4)
# --- galeria de los caidos (norte)
for q in(12.0,15.2,20.6,23.8): estatua(X0+q,yk(1)-.05)
for q in(13.6,22.2): estandarte(X0+q,YT(1))
antor(X0+10.7,YT(1),'tc'); antor(X0+18.0,YT(1),'td'); antor(X0+25.3,YT(1),'te'); estandarte(X0+16.6,YT(1)); estandarte(X0+19.3,YT(1))
lava(X0+13.0,X0+17.0,YT(6)-.1,YT(4)-.1); lava(X0+21.0,X0+24.4,YT(6)-.1,YT(4)-.1); grieta(X0+17.6,yk(5),1.9,.5); grieta(X0+11,yk(6),2,-.1); ceniza(X0+25.2,yk(3),.9); pila(X0+25.2,yk(7)+.1,.8,4); jaula(X0+10.8,yk(7)+.15) if False else None; bras(X0+19.6,yk(6)+.1,'bb')
# --- pozo de brasas (oeste)
lava(X0+3.2,X0+7.4,YT(17)-.1,YT(14)-.4); grieta(X0+2.8,yk(18),2.4,.1); grieta(X0+8.0,yk(14),1.7,1.2); antor(X0+2.0,YT(12),'tf'); antor(X0+7.6,YT(12),'tg'); cadenas(X0+6.2,YT(12)); jaula(X0+1.75,yk(13)-.2); jaula(X0+9.1,yk(18)+.1); sarco(X0+1.7,yk(18)+.1,0); pila(X0+9.2,yk(12)-.1,.8,4); leña(X0+5.4,yk(18)+.0); ceniza(X0+3.0,yk(19)+.3,.9); escom(X0+7.7,yk(18),6,.4)
# --- biblioteca quemada (este)
estante(X0+13.4,X0+15.2,YT(11)); estante(X0+15.5,X0+17.3,YT(11)); estante(X0+20.4,X0+22.2,YT(11)); estante(X0+22.5,X0+24.3,YT(11)); antor(X0+25.3,YT(11),'th'); antor(X0+17.65,YT(11),'ti') if False else None
newgrp()
for tx_,ty_ in((X0+16.0,yk(15)+.2),(X0+22.4,yk(14))):
    newgrp(); box(tx_-.9,tx_+.9,ty_-.45,ty_+.45,.62,.72,col((.13,.08,.05)),.01,.03); [box(tx_+a*.78-.06,tx_+a*.78+.06,ty_+b*.34-.06,ty_+b*.34+.06,0,.62,col(CARB),0,.01) for a in(-1,1) for b in(-1,1)]; CAJ.append((round(tx_-.88,2),round(tx_+.88,2),round(ty_-.43,2),round(ty_+.43,2)))
    for k in range(5): newgrp(); M=Matrix.Translation((tx_+U(-.7,.7),ty_+U(-.3,.3),.72))@Matrix.Rotation(U(0,3),4,'Z'); box(-.13,.13,-.09,.09,0,.05,col(random.choice(((.22,.05,.04),(.09,.10,.14),(.18,.12,.055)))),0,.008,M); box(-.12,.12,-.085,.085,.05,.058,(.45,.40,.30),0,.002,M) if k%2 else None
vela(X0+16.5,yk(15)+.3,'vb',.72); vela(X0+21.9,yk(14)+.1,'vc',.72); bras(X0+13.7,yk(17)+.1,'bc'); columna(X0+19.7,yk(16),rota=True); grieta(X0+18.4,yk(13),2.6,-.9); grieta(X0+21.2,yk(16),2.2,.2); ceniza(X0+14.6,yk(12)-.2,.8); ceniza(X0+24.7,yk(15),1.0); pila(X0+25.2,yk(13),.8,3); escom(X0+21.5,yk(17)+.2,7,.5)
for _ in range(16): newgrp(); M=Matrix.Translation((X0+U(13.5,25),yk(12)-U(.1,4.4),.05))@Matrix.Rotation(U(0,3),4,'Z'); box(-.12,.12,-.085,.085,0,.045,col(random.choice(((.20,.05,.04),(.08,.09,.13),(.16,.11,.05),CARB))),0,.008,M)
# --- cripta del tesoro (suroeste)
cofre(X0+2.6,YT(24)-.55); CAJ.append((round(X0+2.2,2),round(X0+3.0,2),round(YT(24)-.8,2),round(YT(24),2))); vela(X0+1.6,YT(24)-.35,'vd'); vela(X0+3.7,YT(24)-.35,'ve'); newgrp()
for _ in range(46): a=U(0,6.28); d=abs(random.gauss(0,.5)); cyl(X0+2.6+math.cos(a)*d*1.0,YT(24)-1.15+math.sin(a)*d*.35,.07,.09,.045,.045,col((.72,.50,.13),.15),7)
alfo(X0+1.6,X0+3.8,YT(26)-.6,YT(25)-.35,(.17,.035,.04)); columna(X0+1.7,yk(29)); sarco(X0+3.7,yk(29)-.1,1) if False else None; pila(X0+4.2,yk(30)+.1,.8,4); bras(X0+4.25,yk(25)-.2,'bd')
# --- osario (sureste)
sarco(X0+22.9,yk(23)-.3,1); antor(X0+22.7,YT(22),'tj'); pila(X0+25.1,yk(25),1.0,6); pila(X0+22.8,yk(30)+.1,1.0,6); grieta(X0+23.6,yk(26),2.3,-1.2); columna(X0+25.1,yk(29)+.2,rota=True); vela(X0+25.3,yk(27)+.2,'vf'); ceniza(X0+23.2,yk(25)-.1,.8); jaula(X0+25.0,yk(23)-.1) if False else None
# --- trono del senor de las cenizas (sur)
tx,ty=X0+13.5,YT(23); alfo(tx-1.0,tx+1.0,YT(33)+.35,ty-1.9,ROJO); newgrp(); box(tx-1.9,tx+1.9,ty-1.55,ty,0,.18,col(STONE2,.05),0,.03); newgrp(); box(tx-1.5,tx+1.5,ty-1.25,ty,.18,.36,col(S3,.05),0,.03)
newgrp(); box(tx-.62,tx+.62,ty-.95,ty-.1,.36,.82,col(CARB),0,.05); box(tx-.62,tx+.62,ty-.30,ty-.06,.82,2.15,col(CARB),0,.05); [box(tx+s*.62-.13,tx+s*.62+.13,ty-1.0,ty-.1,.36,1.15,col(S4),0,.04) for s in(-1,1)]
for k in range(-3,4): newgrp(); prism([(-.09,0),(.09,0),(k*.05,.85-.13*abs(k))],-.07,.07,col((.10,.085,.085)),plane((tx+k*.19,ty-.18,2.12),(1,0,0),(0,0,1)),.015)
newgrp(); craneo(tx,ty-.33,1.62,1.7); [craneo(tx+s*.62,ty-1.0,1.15,.95) for s in(-1,1)]; box(tx-.07,tx+.07,ty-.32,ty-.30,.95,1.55,LAVA,0,.004)
CAJ.append((round(tx-.8,2),round(tx+.8,2),round(ty-1.05,2),round(ty,2))); estandarte(X0+11.0,YT(23)); estandarte(X0+16.0,YT(23))
cx_,cy_=tx,YT(28)+.25; newgrp()
for R0,R1 in((1.72,1.83),(1.26,1.33)):
    for k in range(28): a,b=k*6.2832/28+.02,(k+1)*6.2832/28-.02; prism([(R0*math.cos(a),R0*math.sin(a)),(R1*math.cos(a),R1*math.sin(a)),(R1*math.cos(b),R1*math.sin(b)),(R0*math.cos(b),R0*math.sin(b))],.062,.088,LAVA,Matrix.Translation((cx_,cy_,0)),.002)
for k in range(8):
    a=k*math.pi/4+.39; M=Matrix.Translation((cx_+1.525*math.cos(a),cy_+1.525*math.sin(a),0))@Matrix.Rotation(a-1.57,4,'Z'); [box(p,q,s_,t_,.062,.088,LAVA,0,.002,M) for p,q,s_,t_ in (((-.10,-.07,-.12,.12),(-.10,.08,.09,.12),(-.02,.01,-.12,.05)),((-.015,.015,-.12,.12),(-.09,.09,-.015,.015)),((-.09,-.06,-.12,.12),(.06,.09,-.12,.12),(-.09,.09,-.02,.01)))[k%3]]
for k in range(4): a=k*math.pi/2+.785; M=Matrix.Translation((cx_,cy_,0))@Matrix.Rotation(a,4,'Z'); prism([(.30,-.05),(1.10,0),(.30,.05)],.062,.088,LAVA,M,.002)
cyl(cx_,cy_,.062,.088,.17,.17,LAVA,8)
lava(X0+7.5,X0+10.0,YT(32)-.6,YT(30)-.1); lava(X0+17.0,X0+19.5,YT(32)-.6,YT(30)-.1)
for a in(10.6,16.4):
    for b in(25,30): columna(X0+a,yk(b)+.1,2.7)
bras(X0+11.4,yk(23)-.2,'be'); bras(X0+15.6,yk(23)-.2,'bf'); bras(X0+7.7,yk(25)+.1,'bg'); bras(X0+19.3,yk(25)+.1,'bh'); grieta(X0+11.4,yk(28),2.2,3.0); grieta(X0+15.6,yk(28),2.2,.2); grieta(X0+13.4,yk(31)+.3,1.6,-2.2); ceniza(X0+12.0,yk(32)+.2,1.0); pila(X0+15.6,yk(32)+.2,.9,5); escom(X0+8.4,yk(28),6,.4)
# pasillos
vela(X0+3.25,yk(10),'vg'); vela(X0+18.25,yk(9),'vh'); vela(X0+9.75,yk(21),'vi'); vela(X0+17.2,yk(20),'vj'); vela(X0+25.75,yk(20),'vk') if False else None; grieta(X0+10.3,yk(14)-.4,2.0,.0); hueso(X0+24.4,yk(19),.03,.4,.5); craneo(X0+24.6,yk(20),.03,1,.4); vela(X0+24.2,yk(18)+.1,'vl')
newgrp()
for _ in range(260):          # pavesas y piedritas
    i,q=random.randrange(NC),random.randrange(NR)
    if not fl(i,q): continue
    x,y=X_(i)+U(.1,.9),YT(q)-U(.1,.9); rocon(x,y,U(.02,.045)) if random.random()<.8 else box(x-.018,x+.018,y-.018,y+.018,.05,.085,LAVA,0,.003)
# muros para el juego
for r in range(NR):
    i=0
    while i<NC:
        if not fl(i,r) and any(fl(i+a,r+b) for a in(-1,0,1) for b in(-1,0,1)):
            j=i
            while j<NC and not fl(j,r) and any(fl(j+a,r+b) for a in(-1,0,1) for b in(-1,0,1)): j+=1
            CAJ.append((round(X_(i),2),round(X_(j),2),round(YT(r)-1,2),round(YT(r),2))); i=j
        else: i+=1
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); FIa=np.array(FI); FIa[:,0]=FIa[:,0]*.98
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mkobj(mask,name):
    fs=np.where(mask)[0]; me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[F[i] for i in fs]); o=bpy.data.objects.new(name,me); S.collection.objects.link(o)
    for n,D in(('col',np.array(FC,float)),('pid',FIa)):
        a=me.attributes.new(n,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.c_[D[fs],np.ones(len(fs))],cnt[fs],0).astype(np.float32).ravel())
    return o
W_=mkobj(np.ones(len(F),bool),'cripta')
def mk(kind):
    m=bpy.data.materials.new(kind); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; N.clear(); out=N.new('ShaderNodeOutputMaterial'); A=N.new('ShaderNodeAttribute')
    if kind=='paint':
        A.attribute_name='col'; g=N.new('ShaderNodeNewGeometry'); hv=N.new('ShaderNodeHueSaturation')
        n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=3.2;n1.inputs['Detail'].default_value=5; n1.inputs['Distortion'].default_value=1.2; L.new(g.outputs['Position'],n1.inputs['Vector'])
        n2=N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=17;n2.inputs['Detail'].default_value=3;n2.inputs['Distortion'].default_value=2.0; L.new(g.outputs['Position'],n2.inputs['Vector'])
        mx=N.new('ShaderNodeMath'); mx.operation='MULTIPLY_ADD'; L.new(n1.outputs['Fac'],mx.inputs[0]); mx.inputs[1].default_value=1.0; L.new(n2.outputs['Fac'],mx.inputs[2])
        r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.62;r.inputs['From Max'].default_value=1.38;r.inputs['To Min'].default_value=.5;r.inputs['To Max'].default_value=.625; L.new(mx.outputs[0],r.inputs['Value'])
        L.new(A.outputs['Color'],hv.inputs['Color']); L.new(r.outputs[0],hv.inputs['Value']); b=N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value=.72; b.inputs['Specular IOR Level'].default_value=.35; L.new(hv.outputs[0],b.inputs['Base Color'])
        # brillo propio: solo colores muy anaranjados (ventanas, brasas, farol)
        sp=N.new('ShaderNodeSeparateColor'); L.new(A.outputs['Color'],sp.inputs[0]); gt=N.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.95; mxx=N.new('ShaderNodeMath'); mxx.operation='MAXIMUM'; L.new(sp.outputs[0],mxx.inputs[0]); L.new(sp.outputs[2],mxx.inputs[1]); L.new(mxx.outputs[0],gt.inputs[0]); ml=N.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.62; ml.name='EM'; L.new(gt.outputs[0],ml.inputs[0]); L.new(A.outputs['Color'],b.inputs['Emission Color']); L.new(ml.outputs[0],b.inputs['Emission Strength']); L.new(b.outputs[0],out.inputs[0])
    else:
        e=N.new('ShaderNodeEmission'); L.new(e.outputs[0],out.inputs[0])
        if kind=='id': A.attribute_name='pid'; L.new(A.outputs['Color'],e.inputs[0])
        else:
            g=N.new('ShaderNodeNewGeometry'); v=N.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=(.5,.5,.5);v.inputs[2].default_value=(.5,.5,.5); src=g.outputs['Normal']
            if kind=='nor': L.new(src,v.inputs[0]); L.new(v.outputs[0],e.inputs[0])
            else: c=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=20-12*FIL;r.inputs['From Max'].default_value=50-12*FIL; L.new(c.outputs['View Z Depth'],r.inputs[0]); L.new(r.outputs[0],e.inputs[0])
    return m
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO,FIL=5,int(MODO[1])
paint=mk('paint')
def setm(m): W_.data.materials.clear(); W_.data.materials.append(m)
setm(paint)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el))); tg2=tgt+Vector((WM*CO,0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler(); c.clip_end=200
S.render.engine='CYCLES'; S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.13,.18,.31,1)
CRI=P.pop('_cri',[]); json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':CRI,'runa':(cx_,cy_)},open(sys.argv[4]+'/m.json','w'))
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB=[],[]
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=.62;s.color=(.42,.62,1);s.angle=.3; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(30),0,math.radians(-30)); S.collection.objects.link(so)
for k,p in P.items():
    x,y,z=p
    if k[0]=='t' : LA.append(lt((x,y-.15,z+.15),70,.1))
    elif k[0]=='b': LB.append(lt((x,y,z+.6),210,.15))
    elif k[0]=='v': LA.append(lt((x,y-.08,z+.18),17,.06,(1,.5,.18)))
    elif k[0]=='m': LA.append(lt((x,y,z+.45),95,.35,(1,.30,.06)))
    elif k[0]=='z': LA.append(lt((x,y,z+.6),190,.15,(.16,.62,1)))
for x,y,z in CRI: LA.append(lt((x,y,z),46,.15,(.16,.55,1)))
LA+=[lt((sx,sy-1.0,1.5),75,.4,(.35,.6,1)),lt((cx_,cy_,.7),70,.6,(1,.30,.06))]
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.62 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    ya,yb=(-9,12) if FIL==0 else (-28,-5)
    for L_,q in((LA,'a'),(LB,'b')):
        for l in L_: d=l.data.energy; y=l.location.y; l.hide_render=k!=q or max(ya-y,0,y-yb)>1+.4*math.sqrt(d)
def aux(t):
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+t+'.png')
import time; q=time.time(); n=str(16+FIL); print('caras',len(F),flush=True)
for k in 'mab': capa(k); rn('L'+k+n+'.png'); print(k,time.time()-q,flush=True)
aux(n); print('FIN',flush=True)
