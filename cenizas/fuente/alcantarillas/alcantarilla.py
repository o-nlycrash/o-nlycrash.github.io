import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
random.seed(61)
if '--' in sys.argv: sys.argv=sys.argv[sys.argv.index('--'):]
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
G_=[['#']*54 for _ in range(34)]
def sala(c0,c1,r0,r1,q='.'):
    for a in range(r0,r1+1):
        for b in range(c0,c1+1): G_[a][b]=q
for q in((2,9,2,8),(10,12,7,8),(13,34,2,9),(35,37,3,4),(38,51,2,11),(4,5,9,13),(2,12,14,21),(13,16,17,18),(17,31,13,20),(23,24,10,12),(36,52,15,21),(50,51,12,14),(32,35,19,20),(7,8,22,24),(3,13,25,32),(20,38,24,32),(24,25,21,23),(43,52,25,32),(47,48,22,24)): sala(*q)
for q in((13,34,5,6),(42,47,5,8),(36,52,17,18),(3,6,28,30),(20,22,27,31),(36,38,27,31),(45,49,28,30)): sala(*q,'~')
PUEN=((18,19,5,6),(28,29,5,6),(43,44,17,18))          # puentes: se camina sobre el agua
PTE=lambda i,r: any(a<=i<=b and c<=r<=d for a,b,c,d in PUEN)
ESC=(1,2); ESCX=4.0
MAPA=[''.join(q) for q in G_]
NC,NR=54,34; assert len(MAPA)==NR and all(len(q)==NC for q in MAPA)
X0,Y0=338.1,8.5; A=2.2; B_=.42
fl=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]!='#'
ag=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]=='~'
X_=lambda i:X0+i; YT=lambda r:Y0-r        # borde norte de la fila r
baja_=lambda i,r: not fl(i,r) and (fl(i,r-1) or fl(i,r-2)) and not fl(i,r+1)
NEG=(.012,.018,.020); S3=(.175,.205,.190); S4=(.115,.142,.138); SU=(.150,.172,.158); SU2=(.12,.14,.13); MUS=(.085,.150,.060); ZA=-.55; AGUA=[]; LAVA=(1.0,.27,.03); ROJO=(.24,.035,.03); CARB=(.055,.045,.045)
# suelo de losas gastadas
newgrp(); pave(lambda x,y: fl(int(x-X0),int(Y0-y)) and not ag(int(x-X0),int(Y0-y)),X0,X0+NC,Y0-NR,Y0,SU,(.55,.8),(.6,1.0),-.02)
[box(X_(i),X_(i)+1.001,YT(q)-1.001,YT(q),-1.0,-.06,(.045,.056,.054),0,0) for q in range(NR) for i in range(NC) if not ag(i,q)]; box(X0-12,X0+NC+12,Y0-NR-12,Y0+14,-1.4,-1.2,NEG,0,0)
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
    if (r,i)==ESC: ho=[(ESCX-.85,ESCX+.85,0,1.85)]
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
    if ag(i,r+1): continue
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
random.seed(77)
yk=lambda r:Y0-r-.5; xk=lambda i:X0+i+.5; CI=(.10,.62,.98); VERDE=(.05,.17,.11)
# ---------- agua, sillares de la orilla y bordes
newgrp(); _i0=len(F)
for r in range(NR):
    for i in range(NC):
        if ag(i,r): x,y=X_(i),YT(r); add([Vector((x,y-1,ZA)),Vector((x+1,y-1,ZA)),Vector((x+1,y,ZA)),Vector((x,y,ZA))],[(0,1,2,3)],(.012,.055,.046),.5)
AGUA.append((_i0,len(F)))
tierra=lambda i,r: fl(i,r) and not ag(i,r)
def corre(cond,n):                      # tramos seguidos
    i=0
    while i<n:
        if cond(i):
            j=i
            while j<n and cond(j): j+=1
            yield i,j; i=j
        else: i+=1
for r in range(NR):
    for a,b in corre(lambda i: ag(i,r) and not ag(i,r-1),NC):       # pared norte del canal (la que se ve)
        newgrp(); masonry(b-a,.62,plane((X_(a),YT(r)+.02,-.62),(1,0,0),(0,0,1)),(),(.10,.135,.115),(.18,.24),.07)
        newgrp(); q=X_(a)
        while q<X_(b)-.03: w=min(U(.45,.8),X_(b)-q); box(q+.01,q+w-.01,YT(r)-.05,YT(r)+.24,-.02,.11+U(0,.025),col(S3,.12),0,.03); q+=w
    for a,b in corre(lambda i: ag(i,r) and not ag(i,r+1),NC):
        newgrp(); q=X_(a)
        while q<X_(b)-.03: w=min(U(.45,.8),X_(b)-q); box(q+.01,q+w-.01,YT(r+1)-.24,YT(r+1)+.05,-.62,.11+U(0,.025),col(S3,.12),0,.03); q+=w
for i in range(NC):
    for s in(-1,1):
        for a,b in corre(lambda r: ag(i,r) and not ag(i+s,r),NR):
            newgrp(); x=X_(i)+(1 if s>0 else 0); q=YT(b)
            while q<YT(a)-.03: w=min(U(.45,.8),YT(a)-q); box(x-(.05 if s>0 else .24),x+(.24 if s>0 else .05),q+.01,q+w-.01,-.62,.11+U(0,.025),col(S3,.12),0,.03); q+=w
def puente(a,b,c,d):
    x0,x1,y1,y0=X_(a)+.05,X_(b+1)-.05,YT(c)+.22,YT(d+1)-.22; newgrp(); [box(x-.08,x+.08,y0,y1,-.12,.05,col(DWOOD),0,.02) for x in(x0+.25,(x0+x1)/2,x1-.25)]
    y=y0
    while y<y1-.05: w=min(U(.20,.28),y1-y); newgrp(); box(x0+U(-.06,.05),x1+U(-.05,.06),y+.012,y+w-.012,.05,.115+U(0,.02),col((.19,.115,.065),.2),.008,.015); y+=w
    for x in(x0-.02,x1+.02):
        newgrp(); [box(x-.055,x+.055,y-.055,y+.055,-.5,.62,col(DWOOD),0,.015) for y in(y0+.12,y1-.12)]; beam((x,y0+.12,.52),(x,y1-.12,.52),.05,.05,col((.36,.28,.16)))
    for x in(x0-.02,x1+.02): CAJ.append((round(x-.07,2),round(x+.07,2),round(YT(d+1),2),round(YT(c),2),1))
for q in PUEN: puente(*q)
# ---------- piezas
def musgo(x,y,s=1):
    newgrp()
    for _ in range(int(7*s)): a,d,q=U(0,6.28),U(0,.45)*s,U(.06,.17); xx,yy=x+math.cos(a)*d,y+math.sin(a)*d*.7; n=7; prism([(q*U(.7,1.15)*math.cos(k*6.283/n),q*U(.55,.9)*math.sin(k*6.283/n)) for k in range(n)],.04,.072+U(0,.018),col(MUS,.22,.1),Matrix.Translation((xx,yy,0)),.02) if tierra(int(xx-X0),int(Y0-yy)) else None
def musgom(x,yf,z,s=1):               # musgo que cuelga del muro
    newgrp()
    for k in range(int(6*s)): xx=x+U(-.4,.4)*s; w=U(.05,.11); prism([(-w,0),(w,0),(w*.5,-U(.18,.5)),(-w*.4,-U(.12,.4))],0,.03,col(MUS,.22,.1),plane((xx,yf-.10,z+U(-.05,.05)),(1,0,0),(0,0,1)),.01)
def tubo(x,yf,z=1.05,R=.30,chorro=True):   # boca de desague
    newgrp(); M=Matrix.Translation((x,yf-.08,z))@Matrix.Rotation(math.pi/2,4,'X'); cyl(0,0,-.05,.30,R+.05,R+.05,(.16,.105,.07),16,M); cyl(0,0,.22,.34,R+.10,R+.10,col((.20,.12,.07)),16,M); newgrp(); cyl(0,0,.34,.345,R,R,(.012,.018,.018),16,M)
    if chorro:
        newgrp(); q=R*.62; zb=ZA if ag(int(x-X0),int(Y0-yf+.5)) else .06
        for k in range(5): a=x-q+k*q*.5; box(a-.0,a+q*.44,yf-.52-.03*(k%2),yf-.45,zb,z-R*.45+U(-.03,.03),col((.055,.20,.17),.16),0,.01)
        if zb>0: newgrp(); prism([(U(.42,.52)*math.cos(k*.5236),U(.30,.36)*math.sin(k*.5236)) for k in range(12)],.05,.07,(.03,.12,.10),Matrix.Translation((x,yf-.62,0)),.01)
def rejam(x,yf,w=.62,h=.72,z=.45):      # reja en el muro
    newgrp(); box(x-w-.10,x+w+.10,yf-.13,yf,z-.12,z,col(STONE2),0,.02); box(x-w-.10,x+w+.10,yf-.13,yf,z+h,z+h+.13,col(STONE2),0,.02); [box(x+s*(w+.05)-.05,x+s*(w+.05)+.05,yf-.13,yf,z,z+h,col(STONE2),0,.02) for s in(-1,1)]; newgrp(); box(x-w,x+w,yf-.09,yf-.07,z,z+h,(.010,.016,.016),0,0); newgrp(); n=5; [box(x-w+2*w*(k+.5)/n-.028,x-w+2*w*(k+.5)/n+.028,yf-.15,yf-.10,z,z+h,IRON,0,.008) for k in range(n)]; box(x-w,x+w,yf-.155,yf-.11,z+h*.5-.03,z+h*.5+.03,IRON,0,.008)
def setas(x,y,k,s=1):
    newgrp()
    for a,b,h,r_ in((0,0,.30,.15),(.19,-.06,.20,.11),(-.17,-.05,.24,.12),(.05,-.20,.14,.08)): cyl(x+a*s,y+b*s,.02,h*s,.032*s,.026*s,(.42,.46,.40),7); cyl(x+a*s,y+b*s,h*s,(h+.045)*s,r_*s,r_*.95*s,(.06,.44,.62),10); cyl(x+a*s,y+b*s,(h+.045)*s,(h+.12)*s,r_*.95*s,r_*.35*s,CI if r_>.1 else (.08,.52,.97),10)
    P[k]=(x,y-.05,.32*s)
def barril(x,y,s=1,caido=False):
    newgrp(); c=col((.21,.12,.065)); M=Matrix.Translation((x,y,.26*s))@Matrix.Rotation(math.pi/2,4,'Y')@Matrix.Translation((0,0,-.36*s)) if caido else Matrix.Translation((x,y,0))
    cyl(0,0,0,.36*s,.24*s,.29*s,c,12,M); cyl(0,0,.36*s,.72*s,.29*s,.24*s,c,12,M); [cyl(0,0,z*s,(z+.055)*s,r_*s,r_*s,IRON,12,M) for z,r_ in((.09,.272),(.57,.275))]; cyl(0,0,.72*s,.725*s,.21*s,.21*s,col((.27,.16,.09)),12,M); CIR.append((round(x,2),round(y,2),round((.36 if caido else .27)*s,2)))
def cajon(x,y,w=.36,h=.52,c=(.24,.145,.08)):
    newgrp(); box(x-w,x+w,y-w*.8,y+w*.8,0,h,col(c),0,.02); newgrp(); [box(x+a*(w-.05)-.05,x+a*(w-.05)+.05,y-w*.8-.03,y-w*.8,0,h,col(DWOOD),0,.01) for a in(-1,1)]; box(x-w,x+w,y-w*.8-.03,y-w*.8,h-.09,h,col(DWOOD),0,.01); box(x-w,x+w,y-w*.8-.03,y-w*.8,0,.09,col(DWOOD),0,.01); [box(x-w,x+w,y-w*.8+k*w*.4+.01,y-w*.8+(k+1)*w*.4-.01,h,h+.03,col(c,.15),0,.008) for k in range(4)]; CAJ.append((round(x-w,2),round(x+w,2),round(y-w*.8,2),round(y+w*.8,2)))
def farol(x,y,k,h=.0):                  # farol sobre un poste corto
    newgrp(); box(x-.07,x+.07,y-.07,y+.07,0,1.25+h,col(DWOOD),0,.015); box(x-.20,x+.20,y-.05,y+.05,1.25+h,1.34+h,col(DWOOD),0,.015); newgrp(); cyl(x+.0,y-.16,.86+h,1.12+h,.10,.10,(1.0,.60,.18),8); cyl(x,y-.16,1.12+h,1.22+h,.13,.03,IRON,8); cyl(x,y-.16,.80+h,.86+h,.13,.13,IRON,8); P[k]=(x,y-.18,1.0+h); CIR.append((round(x,2),round(y,2),.14))
def valvula(x,yf,k):                    # rueda roja sobre un tubo vertical
    newgrp(); cyl(x,yf-.32,0,.10,.34,.34,col(STONE2),12); cyl(x,yf-.32,.10,.86,.15,.15,(.17,.11,.07),12); cyl(x,yf-.32,.78,.90,.20,.20,col((.21,.13,.08)),12); cyl(x,yf-.32,.30,.38,.20,.20,col((.21,.13,.08)),12); cyl(x-.62,yf-.12,.2,1.5,.09,.09,(.16,.10,.065),10); beam((x-.62,yf-.14,.62),(x,yf-.32,.62),.15,.15,(.16,.10,.065))
    P['w%d'%k]=(x,yf-.32,.98); CAJ.append((round(x-.35,2),round(x+.35,2),round(yf-.62,2),round(yf,2)))
def red(x,yf,z=1.75,w=.9,l=1.0):          # red de pesca colgada
    newgrp(); M=plane((x,yf-.10,z),(1,0,0),(0,0,1)); c=(.30,.27,.19); n=7
    for k in range(n+1): a=-w+2*w*k/n; prism([(a-.012,0),(a+.012,0),(a*.86+.012,-l+.16*abs(math.sin(k*1.7))),(a*.86-.012,-l+.16*abs(math.sin(k*1.7)))],0,.015,c,M,.003)
    for k in range(5): b=-l*(k+.4)/5.4; prism([(-w*(1-.03*k),b-.012),(w*(1-.03*k),b-.012),(w*(1-.03*k),b+.012),(-w*(1-.03*k),b+.012)],.012,.026,c,M,.003)
def charco(x,y,s=1): newgrp(); n=11; prism([(s*U(.75,1.1)*.55*math.cos(k*6.283/n),s*U(.75,1.05)*.36*math.sin(k*6.283/n)) for k in range(n)],.045,.064,(.035,.105,.090),Matrix.Translation((x,y,0)),.008)
def catre(x,y,c): newgrp(); box(x-.95,x+.95,y-.42,y+.42,.0,.22,col(DWOOD),0,.03); newgrp(); box(x-.90,x+.90,y-.38,y+.38,.22,.34,col((.36,.32,.24)),0,.05); newgrp(); box(x-.30,x+.92,y-.40,y+.40,.33,.39,col(c),0,.03); newgrp(); box(x-.86,x-.48,y-.24,y+.24,.34,.44,col((.45,.41,.32)),0,.06); CAJ.append((round(x-.93,2),round(x+.93,2),round(y-.40,2),round(y+.40,2)))
def mesa(x,y,w=.95,d=.48):
    newgrp(); box(x-w,x+w,y-d,y+d,.62,.72,col((.21,.125,.07)),.01,.03); [box(x+a*(w-.12)-.06,x+a*(w-.12)+.06,y+b*(d-.1)-.06,y+b*(d-.1)+.06,0,.62,col(DWOOD),0,.01) for a in(-1,1) for b in(-1,1)]; CAJ.append((round(x-w,2),round(x+w,2),round(y-d,2),round(y+d,2)))
def costillar(x,y,s=1):                 # huesos de algo muy grande
    newgrp(); c=(.44,.42,.34); [box(x-1.3*s+k*.36*s,x-1.02*s+k*.36*s,y-.10*s,y+.10*s,.04,.26*s,col(c),0,.03) for k in range(8)]
    for k in range(6):
        xx=x-.95*s+k*.36*s; h=(1-.10*abs(k-2.2))*s
        for q in(-1,1): newgrp(); pts=[(xx+.10*s*math.sin(a),y+q*(.08+.62*math.sin(a))*h,(.10+.40*(1-math.cos(a)))*h) for a in(0,.45,.9,1.35,1.8,2.3)]; cc=col(c,.06); [beam(pts[j],pts[j+1],.10*s*(1-.09*j),.10*s*(1-.09*j),cc) for j in range(5)]
    newgrp(); craneo(x+1.75*s,y,.02,2.3*s,-1.2)
    CAJ.append((round(x-1.3*s,2),round(x+1.9*s,2),round(y-.55*s,2),round(y+.55*s,2),1))
# ---------- entrada (noroeste)
sx=X0+ESCX+1.5-1.5+2.0; sy=YT(2); newgrp()
for k in range(5): box(sx-.82,sx+.82,sy-1.05+k*.26,sy+.30,.0,.15*(k+1),col(STONE2,.07),0,.025)
newgrp(); box(sx-.82,sx+.82,sy+.02,sy+.04,.7,1.85,(.12,.42,.97),0,0)
for s in(-1,1): newgrp(); box(sx+s*1.0-.14,sx+s*1.0+.14,sy-.20,sy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(sx-1.22,sx+1.22,sy-.24,sy+.02,1.95,2.2,col(STONE2),0,.04); P['sal']=(sx,sy-1.35,0); CAJ.append((round(sx-.98,2),round(sx+.98,2),round(sy-1.05,2),round(sy+.5,2)))
antor(X0+3.2,YT(2),'ta'); antor(X0+8.8,YT(2),'tb'); barril(X0+2.6,yk(2)-.1); barril(X0+3.2,yk(3)+.1,.9); cajon(X0+9.35,yk(3)+.1); musgo(X0+3.0,yk(7),1.6); charco(X0+7.0,yk(6),1.2); setas(X0+2.6,yk(8)+.2,'ha'); musgo(X0+8.6,yk(5),1.2); escom(X0+8.8,yk(7)+.2,5,.35)
# ---------- galeria del canal (norte)
for q in(15.2,22.6,31.6): tubo(X0+q,YT(2),1.05,.30,False)
for q in(18.9,26.6): rejam(X0+q,YT(2))
antor(X0+17.0,YT(2),'tc'); antor(X0+24.6,YT(2),'td'); antor(X0+29.6,YT(2),'te'); musgom(X0+20.8,YT(2),1.9,1.4); musgom(X0+33.4,YT(2),1.7,1.2); musgom(X0+13.8,YT(2),1.8,1)
for q in(14.0,21.4,33.6): columna(X0+q,yk(4)+.05 if q!=21.4 else yk(8)-.2,rota=q==21.4)
musgo(X0+16.2,yk(3),1.8); musgo(X0+26,yk(8),1.8); musgo(X0+31.2,yk(9)+.2,1.3); charco(X0+23.4,yk(3),1.3); charco(X0+15.6,yk(8),1.1); setas(X0+33.9,yk(9)+.2,'hb'); setas(X0+13.6,yk(9)+.2,'hc',.9); farol(X0+26.6,yk(9)+.1,'la'); barril(X0+30.8,yk(8),1,True); cajon(X0+32.4,yk(8)-.1); escom(X0+20,yk(9)+.2,5,.4); pila(X0+27.4,yk(2)-.2,.8,3)
# ---------- cisterna (noreste)
for a in(40.6,49.4):
    for b in(4,9): columna(X0+a,yk(b),2.7)
antor(X0+39.6,YT(2),'tf'); antor(X0+46.3,YT(2),'tg'); antor(X0+50.6,YT(2),'th'); tubo(X0+42.2,YT(2),1.05,.34); tubo(X0+47.8,YT(2),1.05,.34); valvula(X0+50.8,YT(2)-1.6+1.6,1) if False else None; bras(X0+39.0,yk(11)+.2,'ba'); bras(X0+48.4,yk(11)+.2,'bb'); musgo(X0+44,yk(10),2.0); musgo(X0+39.4,yk(6),1.6); musgo(X0+50.6,yk(7),1.6); setas(X0+38.7,yk(2)-.3,'hd'); setas(X0+45.0,yk(10)+.1,'he',.8); charco(X0+41,yk(11),1.2)
valvula(X0+45.0,YT(2),0); musgom(X0+40.8,YT(2),1.9,1.2)
# ---------- nido (oeste)
antor(X0+3.4,YT(14),'ti'); antor(X0+10.6,YT(14),'tj'); rejam(X0+8.0,YT(14)); musgom(X0+6.6,YT(14),1.8,1.2); pila(X0+3.0,yk(16),1.1,5); pila(X0+10.8,yk(20)+.2,1.1,5); costillar(X0+6.8,yk(19)+.1,.95)
for a,b in((2.8,20),(11.6,15)):     # nidos de trapo y paja
    newgrp(); [beam((X0+a+.52*math.cos(k*.42+U(-.1,.1)),yk(b)+.36*math.sin(k*.42),.05+.03*(k%3)),(X0+a+.52*math.cos(k*.42+.9),yk(b)+.36*math.sin(k*.42+.9),.10+.03*(k%3)),.05,.05,col((.30,.23,.11),.25)) for k in range(30)]
setas(X0+12.2,yk(20)+.1,'hf'); musgo(X0+5,yk(17),1.6); musgo(X0+9.6,yk(17),1.4); charco(X0+4.4,yk(15)-.2,1.1); escom(X0+9.4,yk(15),6,.4)
# ---------- mercado de contrabandistas (centro)
antor(X0+18.4,YT(13),'tk'); antor(X0+27.4,YT(13),'tl'); red(X0+20.2,YT(13)); red(X0+29.6,YT(13),1.75,1.0,1.1); mesa(X0+21.0,yk(15)+.2); vela(X0+20.5,yk(15)+.3,'va',.72)
for k in range(7): newgrp(); cyl(X0+21.0+U(-.1,.75),yk(15)+.2+U(-.3,.3),.72,.75,.05,.05,col((.72,.50,.13),.15),7)
cajon(X0+17.7,yk(14)+.1); cajon(X0+18.5,yk(14)+.15,.30,.42); cajon(X0+17.8,yk(15)+.1,.32,.45); barril(X0+30.9,yk(14)+.1); barril(X0+30.2,yk(14)+.2,.9); barril(X0+31.3,yk(15)+.1,.92); catre(X0+28.3,yk(15)-.1,(.25,.06,.05)); catre(X0+18.4,yk(20)+.2,(.09,.14,.24)); alfo(X0+22.6,X0+26.4,yk(18)-.6,yk(16)+.3,(.21,.05,.045)); bras(X0+24.5,yk(17)-.1,'bc') if False else None; farol(X0+22.4,yk(20)+.1,'lb'); farol(X0+31.2,yk(18),'lc'); cofre(X0+26.0,YT(13)-.55); CAJ.append((round(X0+25.6,2),round(X0+26.4,2),round(YT(13)-.8,2),round(YT(13),2))); cajon(X0+29.6,yk(20)+.2); barril(X0+27.4,yk(20)+.1,1,True); musgo(X0+20.6,yk(18),1.2)
# ---------- tunel ahogado (este)
antor(X0+38.4,YT(15),'tm'); antor(X0+45.8,YT(15),'tn'); tubo(X0+41.4,YT(15),1.05,.34,False); rejam(X0+48.4,YT(15)); musgom(X0+43.4,YT(15),1.9,1.4); musgom(X0+37,YT(15),1.8,1); musgo(X0+38,yk(16)+.1,1.5); musgo(X0+50.6,yk(20),1.7); musgo(X0+41,yk(20),1.5); charco(X0+47.6,yk(20),1.3); setas(X0+52.2,yk(15)-.1,'hg'); setas(X0+36.6,yk(20)-.2,'hh'); columna(X0+40.2,yk(20)-.3,rota=True); farol(X0+45.8,yk(21)+.2,'ld'); barril(X0+51.8,yk(21)+.1,1,True); pila(X0+43.4,yk(21)+.1,.9,4)
# ---------- camara de bombas (suroeste)
antor(X0+4.4,YT(25),'to'); antor(X0+11.6,YT(25),'tp'); valvula(X0+9.8,YT(25),1); tubo(X0+5.8,YT(25),1.1,.34); musgom(X0+3.4,YT(25),1.7,1); bras(X0+12.9,yk(29),'bd'); musgo(X0+9,yk(30),1.8); musgo(X0+4.5,yk(32)+.2,1.4); charco(X0+8.4,yk(27),1.4); setas(X0+3.6,yk(27)+.1,'hi'); setas(X0+13.1,yk(32)+.2,'hj',.9); columna(X0+8.6,yk(31)+.2,2.6); escom(X0+11.2,yk(31),6,.4); pila(X0+12.8,yk(26)-.1,.8,3)
# ---------- osario inundado (sureste)
antor(X0+44.4,YT(25),'tq'); antor(X0+51.4,YT(25),'tr'); valvula(X0+50.0,YT(25),2); tubo(X0+45.8,YT(25),1.1,.30,False); costillar(X0+46.8,yk(32)+.35,.8); pila(X0+52.0,yk(31),1.1,6); pila(X0+43.9,yk(27),1.0,5); musgo(X0+51,yk(27),1.5); musgo(X0+44,yk(31),1.4); setas(X0+43.6,yk(32)+.2,'hk'); setas(X0+52.3,yk(26)-.1,'hl',.9); bras(X0+51.9,yk(29),'be'); charco(X0+48.6,yk(26)-.2,1.2)
# ---------- garganta de la marea (sur, jefe)
antor(X0+22.2,YT(24),'ts'); antor(X0+36.6,YT(24),'tt'); tubo(X0+27.6,YT(24),1.15,.42); tubo(X0+33.8,YT(24),1.15,.42); musgom(X0+30.7,YT(24),2.0,2); musgom(X0+21,YT(24),1.8,1)
for a in(24.4,34.6): bras(X0+a,yk(26)+.1,'b'+('f' if a<30 else 'g')); bras(X0+a,yk(31)-.1,'b'+('h' if a<30 else 'i'))
costillar(X0+30.8,yk(25)-.05,1.0) if False else None
cx_,cy_=X0+29.5,yk(28)-.1; newgrp()
for R0,R1 in((1.95,2.06),(1.42,1.49)):
    for k in range(30): a,b=k*6.2832/30+.02,(k+1)*6.2832/30-.02; prism([(R0*math.cos(a),R0*math.sin(a)),(R1*math.cos(a),R1*math.sin(a)),(R1*math.cos(b),R1*math.sin(b)),(R0*math.cos(b),R0*math.sin(b))],.062,.088,CI,Matrix.Translation((cx_,cy_,0)),.002)
for k in range(9):          # olas talladas
    a=k*6.2832/9; M=Matrix.Translation((cx_+1.72*math.cos(a),cy_+1.72*math.sin(a),0))@Matrix.Rotation(a-1.57,4,'Z'); [box(p,q,s_,t_,.062,.088,CI,0,.002,M) for p,q,s_,t_ in((-.16,-.04,-.06,-.03),(-.05,-.02,-.06,.08),(-.05,.10,.06,.09),(.08,.11,-.02,.09))]
newgrp(); cyl(cx_,cy_,.05,.10,.78,.78,col(STONE2),18); newgrp(); cyl(cx_,cy_,.10,.105,.66,.66,(.010,.016,.018),18); newgrp(); [box(cx_-.64*math.cos(math.asin(min(1,abs(k*.2)/.66))),cx_+.64*math.cos(math.asin(min(1,abs(k*.2)/.66))),cy_+k*.2-.03,cy_+k*.2+.03,.105,.14,IRON,0,.008) for k in(-3,-2,-1,0,1,2,3)]; [box(cx_+k*.3-.03,cx_+k*.3+.03,cy_-.58,cy_+.58,.10,.13,IRON,0,.008) for k in(-1,0,1)]
musgo(X0+26,yk(29),1.6); musgo(X0+33,yk(30),1.6); charco(X0+27.6,yk(31),1.4); charco(X0+31.6,yk(26)-.2,1.3); pila(X0+23.8,yk(32)+.2,1.0,5); pila(X0+35.2,yk(32)+.2,1.0,5); setas(X0+35.6,yk(25)-.1,'hm'); setas(X0+23.6,yk(25)-.1,'hn'); escom(X0+31,yk(32)+.1,6,.5)
# compuerta: solo el marco; la reja se mueve en el juego
gx=X0+25.0; gy=YT(22)-.45; P['x']=(gx,gy,0); newgrp(); [box(gx+s*1.0-.16,gx+s*1.0+.02 if s<0 else gx+s*1.0+.16,gy-.22,gy+.22,0,.62,col(STONE2),0,.04) for s in(-1,1)]
# pasillos
vela(X0+11.6,yk(7)+.3,'vb'); vela(X0+36.2,yk(3)+.25,'vc'); vela(X0+4.3,yk(11),'vd'); vela(X0+23.35,yk(11),'ve'); vela(X0+14.6,yk(17)+.3,'vf'); vela(X0+33.6,yk(19)+.3,'vg'); vela(X0+51.7,yk(13),'vh'); vela(X0+8.7,yk(23),'vi'); vela(X0+48.7,yk(23),'vj'); musgo(X0+5,yk(10),1); musgo(X0+24.4,yk(11),1); musgo(X0+50.8,yk(12),1)
newgrp()
for _ in range(420):
    i,q=random.randrange(NC),random.randrange(NR)
    if not tierra(i,q): continue
    x,y=X_(i)+U(.2,.8),YT(q)-U(.2,.8); rocon(x,y,U(.02,.045)) if random.random()<.72 else musgo(x,y,.4)
# muros para el juego
for r in range(NR):
    i=0
    while i<NC:
        if not fl(i,r) and any(fl(i+a,r+b) for a in(-1,0,1) for b in(-1,0,1)):
            j=i
            while j<NC and not fl(j,r) and any(fl(j+a,r+b) for a in(-1,0,1) for b in(-1,0,1)): j+=1
            CAJ.append((round(X_(i),2),round(X_(j),2),round(YT(r)-1,2),round(YT(r),2))); i=j
        else: i+=1
    i=0
    while i<NC:      # agua: no se camina, pero se ve y se dispara por encima
        if ag(i,r) and not PTE(i,r):
            j=i
            while j<NC and ag(j,r) and not PTE(j,r): j+=1
            CAJ.append((round(X_(i)+.12,2),round(X_(j)-.12,2),round(YT(r)-(1 if ag(i,r+1) else .88),2),round(YT(r)-(0 if ag(i,r-1) else .12),2),1)); i=j
        else: i+=1
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); FIa=np.array(FI); FIa[:,0]=FIa[:,0]*.98; agua=np.zeros(len(F),bool)
for a,b in AGUA: agua[a:b]=True
FIa[:,2]*=.98; FIa[agua]=(.5,.5,1.0)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mkobj(mask,name):
    fs=np.where(mask)[0]; me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[F[i] for i in fs]); o=bpy.data.objects.new(name,me); S.collection.objects.link(o)
    for n,D in(('col',np.array(FC,float)),('pid',FIa)):
        a=me.attributes.new(n,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.c_[D[fs],np.ones(len(fs))],cnt[fs],0).astype(np.float32).ravel())
    return o
W_=mkobj(~agua,'alc'); A_=mkobj(agua,'agua')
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
A2_=[o for o in(A_,)]
def mk_agua():
    m=bpy.data.materials.new('agua'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; A=N.new('ShaderNodeAttribute'); A.attribute_name='col'; L.new(A.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.20; b.inputs['Specular IOR Level'].default_value=.62
    g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.9,1); L.new(g.outputs['Position'],mp.inputs['Vector']); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.5; n.inputs['Detail'].default_value=3; n.inputs['Distortion'].default_value=.6; L.new(mp.outputs[0],n.inputs['Vector'])
    u=N.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.5; u.inputs['Distance'].default_value=.10; L.new(n.outputs['Fac'],u.inputs['Height']); L.new(u.outputs[0],b.inputs['Normal']); return m
FIL=0; paint=mk('paint'); magua=mk_agua()
def setm(m,ma=None): W_.data.materials.clear(); W_.data.materials.append(m); A_.data.materials.clear(); A_.data.materials.append(ma or m)
setm(paint,magua)
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO=13
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; c.clip_end=200
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el)))
S.render.engine='CYCLES'; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
try:
    _p=bpy.context.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices(); ok=any(d.type=='OPTIX' for d in _p.devices)
    for d in _p.devices: d.use=d.type=='OPTIX'
    if ok: S.cycles.device='GPU'; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.denoising_use_gpu=True
except Exception as e: print('CPU',e)
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.22,.27,1)
CRI=[]; json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':CRI,'runa':(cx_,cy_)},open(sys.argv[4]+'/m.json','w')); print('caras',len(F),flush=True)
if MODO=='json': sys.exit()
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB=[],[]
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=.66;s.color=(.38,.72,.86);s.angle=.3; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(30),0,math.radians(-30)); S.collection.objects.link(so)
for k,p in P.items():
    x,y,z=p
    if k[0]=='t' : LA.append(lt((x,y-.15,z+.15),70,.1))
    elif k[0]=='b': LB.append(lt((x,y,z+.6),210,.15))
    elif k[0]=='v': LA.append(lt((x,y-.08,z+.18),17,.06,(1,.5,.18)))
    elif k[0]=='l': LA.append(lt((x,y-.2,z),95,.1,(1,.55,.2)))
    elif k[0]=='h': LA.append(lt((x,y-.15,z+.25),26,.15,(.12,.62,1)))
LA+=[lt((sx,sy-1.0,1.5),75,.4,(.35,.6,1)),lt((cx_,cy_,.8),80,.6,(.16,.62,1))]
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.62 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    for l in LA: l.hide_render=k!='a'
    for l in LB: l.hide_render=k!='b'
def dibuja(n):
    global FIL
    q=int(n)-41; FIL=q//2; tg2=tgt+Vector((WM*(CO+q%2),0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler()
    S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.use_denoising=True; S.cycles.samples=SMP; S.cycles.max_bounces=3; S.render.filter_size=1.5; S.view_settings.view_transform='Standard'; S.cycles.pixel_filter_type='BLACKMAN_HARRIS'; setm(paint,magua)
    for k in 'mab': capa(k); rn('L'+k+n+'.png')
    if PX<60: return
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+n+'.png')
import time; q=time.time()
for n in ('41,42,43,44' if MODO=='todo' else MODO).split(','): dibuja(n); print(n,round(time.time()-q,1),flush=True)
print('FIN',flush=True)
