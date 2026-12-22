import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
os.chdir('/home/claude/demo/p8'); random.seed(23)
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
P['b1']=brazier(5.4,-1.05);P['b2']=brazier(8.6,-1.05)
def cofre(x,y): newgrp(); box(x-.36,x+.36,y-.22,y+.22,.05,.38,col(PLK)); box(x-.39,x+.39,y-.25,y+.25,.38,.52,col((.36,.20,.095)),0,.05); [box(x+s-.035,x+s+.035,y-.27,y+.26,.05,.53,IRON,0,.01) for s in(-.24,.24)]; box(x-.07,x+.07,y-.29,y-.25,.28,.44,ORO,0,.01)
CAJ=[];CIR=[]
MAPA="""
###########################
########...........########
#......#...........#......#
#......#...........#......#
#......#...........#......#
#......#...........#......#
#......#...........#......#
#......#...........#......#
#......#...........#......#
#......#####...#####......#
###..#######...#######..###
###..#######...#######..###
###..#######...#######..###
#.......##.......##.......#
#.......##.......##.......#
#.......##.......##.......#
#.........................#
#.........................#
#.......##.......##.......#
#.......##.......##.......#
#.......##.......##.......#
############...############
############...############
############...############
############...############
#.....##...........##.....#
#.....##...........##.....#
#.....##...........##.....#
#.........................#
#.........................#
#.....##...........##.....#
#.....##...........##.....#
#.....##...........##.....#
###########################
""".strip().split('\n')
NC,NR=27,34; assert len(MAPA)==NR and all(len(q)==NC for q in MAPA)
X0,Y0=68.1,8.5; A=2.2; B_=.42
fl=lambda i,r: 0<=i<NC and 0<=r<NR and MAPA[r][i]=='.'
X_=lambda i:X0+i; YT=lambda r:Y0-r        # borde norte de la fila r
baja_=lambda i,r: not fl(i,r) and (fl(i,r-1) or fl(i,r-2)) and not fl(i,r+1)
NEG=(.016,.018,.024); S3=(.215,.225,.24); S4=(.155,.165,.185); SU=(.165,.17,.18); SU2=(.135,.14,.155)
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
    if L_>=3 and (r,i)!=(24,8):
        q=.7
        while q<L_-1.1:
            if random.random()<.62: ho.append((q,q+.95,.72,1.24))
            q+=random.choice((1.7,2.2,2.6))
    if (r,i)==(24,8): ho=[(1.05,2.75,0,1.85)]
    if (r,i)==(0,8): ho=[(8.55,10.25,0,1.85)]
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
    if (r,i) in((24,8),(0,8)): continue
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
# entrada: escalera al pueblo
sx=X0+8+1.9; sy=YT(25); newgrp()
for k in range(6): box(sx-.8,sx+.8,sy-.16-.0+k*.0+.0-.02*0+(-.28*(5-k))*0+(.02+k*.045)-.05,sy+.6,.0+k*.0,.16+k*.27,col(tuple(v*(1.0-.05*k) for v in STONE2),.05),0,.02) if False else None
for k in range(5): box(sx-.82,sx+.82,sy-1.05+k*.26,sy+.30,.0,.15*(k+1),col(STONE2,.07),0,.025)
newgrp(); box(sx-.82,sx+.82,sy+.02,sy+.04,.7,1.85,(.12,.42,.97),0,0)
for s in(-1,1): newgrp(); box(sx+s*1.0-.14,sx+s*1.0+.14,sy-.20,sy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(sx-1.22,sx+1.22,sy-.24,sy+.02,1.95,2.2,col(STONE2),0,.04); P['sal']=(sx,sy-1.35,0); CAJ.append((round(sx-.98,2),round(sx+.98,2),round(sy-1.05,2),round(sy+.5,2)))
antor(X_(16)+.5,YT(25),'ta'); antor(X_(18)+.45,YT(25),'tb') if False else None
bras(X_(8)+.8,yk(31)+.1,'ba'); bras(X_(18)+.2,yk(31)+.1,'bb'); columna(X_(10)+.6,yk(28)-.1); columna(X_(16)+.4,yk(28)-.1); pila(X_(17)+.7,yk(25)+.05,.8,4); escom(X_(9)+.3,yk(32)+.2,7,.4); vela(X_(12)+.2,YT(25)-.30,'va'); vela(X_(14)+.8,YT(25)-.30,'vb')
# suroeste: osario de ratas
sarco(X_(1)+.9,yk(26)-.3); sarco(X_(3)+.6,yk(26)-.3,1); pila(X_(1)+.7,yk(31),1.1,7); pila(X_(4)+.8,yk(32)+.35,.7,3); antor(X_(2)+.72,YT(25),'tc'); escom(X_(5)+.3,yk(25),5,.3); tela(X_(1)+.05,YT(25)-.10,2.15,.8,1); vela(X_(5)+.6,yk(31)+.2,'vc')
# sureste
[barr for barr in ()]
sarco(X_(24)+.9,yk(26)-.3,0); pila(X_(22)+.4,yk(25)-.05,.9,5); antor(X_(23)+.6,YT(25),'td'); columna(X_(22)+.2,yk(31)+.1,rota=True); pila(X_(25)+.3,yk(31)+.1,1.0,6); cristal(X_(21)+.5,yk(32)+.3,.8); tela(X_(26)-.05,YT(25)-.10,2.15,.8,-1)
# sala central
for a in(11,15):
    for b in(14,19): columna(X_(a)+.5,yk(b))
alfo(X_(12)+.6,X_(14)+.4,YT(21)+.1,YT(13)-.35,(.17,.035,.04)); bras(X_(12)+.0,yk(13)-.15,'bc'); bras(X_(15)+.0,yk(13)-.15,'bd'); bras(X_(10)+.6,yk(20)+.1,'be'); bras(X_(16)+.4,yk(20)+.1,'bf')
# oeste: sarcofagos en fila
for q in(1.3,3.35,5.5): sarco(X_(1)+q-.3,yk(14)-.25,1 if q==3.35 else 0)
sarco(X_(2)+.6,yk(19)-.1,0,False); sarco(X_(5)+.8,yk(19)-.1,0,False); antor(X_(2)+.45,YT(13),'te'); antor(X_(6)+.5,YT(13),'tf'); vela(X_(7)+.35,yk(20)+.1,'vd'); pila(X_(1)+.55,yk(17)+.4,.7,3); tela(X_(1)+.05,YT(13)-.10,2.15,.8,1)
# este: biblioteca hundida y cristales
cristal(X_(19)+.7,yk(13)-.1,1.05); cristal(X_(25)+.3,yk(19),1.15); sarco(X_(24)+.4,yk(14)-.25,1); sarco(X_(21)+.6,yk(19)-.1,0,False); columna(X_(22)+.3,yk(14),rota=True); antor(X_(21)+.2,YT(13),'tg'); escom(X_(24)+.2,yk(20)+.2,8,.6); pila(X_(19)+.6,yk(20)+.2,.8,4)
# noroeste: osario
for a,b,s in((1.75,2.7,1.25),(5.9,2.8,1.0),(1.6,8.5,1.1),(6.1,8.4,.9)): pila(X0+a,Y0-b-.1,s,int(8*s))
sarco(X_(3)+.95,yk(5)+.1,1); antor(X_(2)+.8,YT(2),'th'); antor(X_(5)+.2,YT(2),'ti'); vela(X_(2)+.6,yk(6),'ve'); vela(X_(5)+.6,yk(6),'vf')
# noreste: tesoro
cofre(X_(22)+1.0,YT(2)-.55); CAJ.append((round(X_(22)+.6,2),round(X_(22)+1.4,2),round(YT(2)-.8,2),round(YT(2),2))); P['cofre']=(X_(23),YT(2)-.55,0); cristal(X_(20)+.6,yk(3)+.3,1.0); cristal(X_(25)+.4,yk(3)+.3,.9); alfo(X_(21)+.7,X_(24)+.3,YT(2)-3.0,YT(2)-1.0,(.05,.10,.17)); columna(X_(20)+.9,yk(7)); columna(X_(25)+.1,yk(7)); bras(X_(21)+.6,yk(9)+.1,'bg') if False else None
newgrp()
for _ in range(46): a=U(0,6.28); d=abs(random.gauss(0,.5)); cyl(X_(23)+math.cos(a)*d*1.1,YT(2)-1.15+math.sin(a)*d*.35,.07,.09,.045,.045,col((.72,.50,.13),.15),7)
vela(X_(21)+.9,YT(2)-.35,'vg'); vela(X_(24)+.1,YT(2)-.35,'vh')
# guardian: trono, runas y fuego frio
tx,ty=X_(13)+.5,YT(1); alfo(tx-1.0,tx+1.0,YT(9)+.05,ty-1.9,(.05,.13,.15)); newgrp(); box(tx-1.9,tx+1.9,ty-1.55,ty,0,.18,col(STONE2,.05),0,.03); newgrp(); box(tx-1.5,tx+1.5,ty-1.25,ty,.18,.36,col(S3,.05),0,.03)
newgrp(); box(tx-.62,tx+.62,ty-.95,ty-.1,.36,.82,col(S4),0,.05); box(tx-.62,tx+.62,ty-.30,ty-.06,.82,2.25,col(S4),0,.05); [box(tx+s*.62-.13,tx+s*.62+.13,ty-1.0,ty-.1,.36,1.15,col(STONE2),0,.04) for s in(-1,1)]; [prism([(-.12,0),(.12,0),(0,.6)],-.10,.10,col(STONE2),plane((tx+s*.48,ty-.18,2.25),(1,0,0),(0,0,1)),.02) for s in(-1,1)]; craneo(tx,ty-.33,1.75,1.7); [craneo(tx+s*.62,ty-1.0,1.15,.95) for s in(-1,1)]
CAJ.append((round(tx-.8,2),round(tx+.8,2),round(ty-1.05,2),round(ty,2)))
cx_,cy_=tx,YT(6)+.35; newgrp()
for R0,R1 in((1.62,1.72),(1.20,1.26)):
    for k in range(28): a,b=k*6.2832/28+.02,(k+1)*6.2832/28-.02; prism([(R0*math.cos(a),R0*math.sin(a)),(R1*math.cos(a),R1*math.sin(a)),(R1*math.cos(b),R1*math.sin(b)),(R0*math.cos(b),R0*math.sin(b))],.055,.078,(.08,.50,.97),Matrix.Translation((cx_,cy_,0)),.002)
for k in range(8):
    a=k*math.pi/4+.39; M=Matrix.Translation((cx_+1.43*math.cos(a),cy_+1.43*math.sin(a),0))@Matrix.Rotation(a-1.57,4,'Z'); [box(p,q,s_,t_,.055,.078,(.08,.50,.97),0,.002,M) for p,q,s_,t_ in random.choice((((-.10,-.07,-.11,.11),(-.10,.08,.08,.11),(-.02,.01,-.11,.05)),((-.015,.015,-.11,.11),(-.09,.09,-.015,.015)),((-.09,-.06,-.11,.11),(.06,.09,-.11,.11),(-.09,.09,-.02,.01))))]
for a in(9,17): columna(X_(a)+.5,yk(3)+.2,2.7); columna(X_(a)+.5,yk(7)+.1,2.7)
bras(X_(11)+.2,yk(2)+.3,'za',CIAN); bras(X_(15)+.8,yk(2)+.3,'zb',CIAN); bras(X_(11)+.4,yk(8)+.05,'bh'); bras(X_(15)+.6,yk(8)+.05,'bi'); pila(X_(8)+.7,yk(8)+.1,.9,5); pila(X_(18)+.35,yk(8)+.1,.9,5); pila(X_(8)+.65,yk(1),.8,4)
# bajada al piso 2, con reja
gx=X_(8)+9.4; gy=YT(1); newgrp()
for k in range(4): box(gx-.8,gx+.8,gy+.0+k*.10,gy+.3,.0,.05+.01*k,col(tuple(v*(1-.2*k) for v in STONE2),.05),0,.01)
box(gx-.84,gx+.84,gy-.005,gy+.0,0,1.85,(.012,.014,.02),0,0); newgrp()
for i in range(8): q=gx-.70+i*.2; beam((q,gy-.10,.03),(q,gy-.10,1.85),.045,.045,IRON)
for z in(.3,1.0,1.65): beam((gx-.82,gy-.12,z),(gx+.82,gy-.12,z),.05,.05,IRON)
for s in(-1,1): newgrp(); box(gx+s*1.0-.14,gx+s*1.0+.14,gy-.22,gy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(gx-1.22,gx+1.22,gy-.26,gy+.02,1.95,2.2,col(STONE2),0,.04); craneo(gx,gy-.30,2.0,1.0); P['piso2']=(gx,gy-.5,0)
# pasillos
antor(X_(3)+1.0,YT(10)-.0,'tj') if False else None
for x,y in((13.5,11),(13.5,23)): escom(X0+x+1.0,Y0-y-.5,5,.35)
hueso(X_(9)+.5,yk(17)+.3,.03,.4,.5); craneo(X_(18)+.4,yk(16)+.2,.03,1,.4); hueso(X_(18)+.7,yk(16)-.1,.03,.4,1.2); vela(X_(12)+.25,yk(10),'vi'); vela(X_(14)+.75,yk(22),'vj'); vela(X_(3)+.2,yk(11),'vk'); vela(X_(23)+.8,yk(11),'vl')
# grietas y musgo
newgrp()
for _ in range(150):
    i,r=random.randrange(NC),random.randrange(NR)
    if not fl(i,r): continue
    x,y=X_(i)+U(.1,.9),YT(r)-U(.1,.9); [add([Vector((x-.02,y,.04)),Vector((x+.02,y,.04)),Vector((x+U(-.09,.09),y+U(-.05,.05),U(.12,.2)))],[(0,1,2)],col((.09,.15,.09),.25)) for _ in range(3)]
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
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO,FIL=3,int(MODO[1])
paint=mk('paint')
def setm(m): W_.data.materials.clear(); W_.data.materials.append(m)
setm(paint)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el))); tg2=tgt+Vector((WM*CO,0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler(); c.clip_end=200
S.render.engine='CYCLES'; S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.19,.34,1)
CRI=P.pop('_cri'); json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':CRI,'runa':(cx_,cy_)},open(sys.argv[4]+'/m.json','w'))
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
    elif k[0]=='z': LA.append(lt((x,y,z+.6),190,.15,(.16,.62,1)))
for x,y,z in CRI: LA.append(lt((x,y,z),46,.15,(.16,.55,1)))
LA+=[lt((sx,sy-1.0,1.5),75,.4,(.35,.6,1)),lt((cx_,cy_,.7),60,.6,(.16,.6,1))]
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
import time; q=time.time(); n=str(14+FIL); print('caras',len(F),flush=True)
for k in 'mab': capa(k); rn('L'+k+n+'.png'); print(k,time.time()-q,flush=True)
aux(n); print('FIN',flush=True)
