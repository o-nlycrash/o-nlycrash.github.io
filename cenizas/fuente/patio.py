import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
os.chdir('/home/claude/demo/p6'); random.seed(11)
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
# ================= SUELO
newgrp()
def street(x): return True
def inroad(x,y):
    e=.12*math.sin(x*2.1)+.1*math.sin(x*5.3+1); e2=.12*math.sin(y*2.3)+.1*math.sin(y*4.7)
    return (-5.35+e<y<-1.75+e) or (5.1+e2<x<8.9+e2)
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
pave(inroad,-15,16,-11,13)
newgrp(); pave(lambda x,y:-.75<x<4.15 and -.9<y<3.2,-1,4.3,-.9,3.2,(.21,.205,.215),(.55,.75),(.55,1.0),.03)
newgrp(); pave(lambda x,y:-4.0<x<-2.9 and -1.95<y<-.5,-4.1,-2.8,-1.95,.1,(.22,.21,.21),(.3,.42),(.35,.6),0)
# ================= CASA
def rug(a,b,c_,d_):
    box(a,b,c_,d_,.05,.07,(.22,.045,.035)); box(a+.1,b-.1,c_+.1,d_-.1,.07,.078,(.42,.27,.09)); box(a+.17,b-.17,c_+.17,d_-.17,.078,.086,(.24,.05,.04))
def interior(x0,x1,y0,y1,hw):
    newgrp(); masonry(x1-x0-.5,.7,plane((x0+.25,y1-.2,0),(1,0,0),(0,0,1)),(),STONE2,(.2,.28),.05)
    for x in(x0+.3,(x0+x1)/2,x1-.3): beam((x,y1-.27,0),(x,y1-.27,hw-.02),.14,.12,col(WOOD))
    # cama
    newgrp(); a,b=x0+.35,x0+1.3; c_,d_=y1-2.3,y1-.35
    box(a,b,c_,d_,.1,.34,col(WOOD)); box(a-.02,b+.02,d_-.02,d_+.08,.05,1.0,col(WOOD)); box(a-.02,b+.02,c_-.08,c_,.05,.55,col(WOOD)); box(a+.05,b-.05,c_+.05,d_-.03,.34,.48,(.42,.38,.30)); box(a+.02,b-.02,c_+.03,d_-.6,.42,.52,(.10,.14,.22)); box(a+.15,b-.15,d_-.45,d_-.08,.48,.6,(.5,.47,.4))
    # mesa y bancos
    newgrp(); mx=(x0+x1)/2; my=y0+1.9
    for i in range(3): box(mx-.6,mx+.6,my-.33+i*.22,my-.12+i*.22,.7,.78,col(PLK,.15),0,.012)
    for p in(-.5,.5):
        for q in(-.25,.25): beam((mx+p,my+q,.08),(mx+p,my+q,.7),.09,.09,col(WOOD))
    newgrp(); cyl(mx,my,.78,.8,.1,.1,IRON,10); cyl(mx,my,.8,.95,.035,.035,(.6,.55,.42),8); P['vela']=(mx,my,.95)
    cyl(mx+.35,my-.1,.78,.92,.06,.06,col(PLK),10)
    for p in(-.95,.95): newgrp(); box(mx+p-.15,mx+p+.15,my-.3,my+.3,.38,.45,col(PLK),0,.012); [beam((mx+p,my+q,.08),(mx+p,my+q,.38),.2,.07,col(WOOD)) for q in(-.22,.22)]
    # estante y cofre
    newgrp(); a,b=x1-1.65,x1-.4
    box(a,b,y1-.62,y1-.24,.05,1.5,col(DWOOD))
    for z in(.12,.58,1.04): box(a+.06,b-.06,y1-.64,y1-.62,z,z+.36,(.05,.03,.025)); 
    for z in(.12,.58,1.04):
        x=a+.1
        while x<b-.18: w=U(.07,.13); newgrp() if random.random()<.1 else None; box(x,x+w,y1-.70,y1-.62,z,z+U(.2,.32),col(random.choice([(.25,.06,.05),(.08,.15,.2),(.12,.18,.08),(.35,.24,.09)])),0,.008); x+=w+U(.01,.06)
    newgrp(); box(x1-1.05,x1-.35,y0+.55,y0+1.0,.05,.38,col(PLK)); box(x1-1.08,x1-.32,y0+.52,y0+1.03,.38,.52,col(WOOD),0,.05); box(x1-.76,x1-.64,y0+.48,y0+.52,.3,.45,(.5,.36,.1)); box(x1-1.09,x1-.31,y0+.5,y0+.52,.05,.12,IRON)
def house(x0,x1,y0,y1,hw,rise):
    newgrp(); w=x1-x0; d=y1-y0; xm=(x0+x1)/2; dc=xm; dw=.55
    # nucleo oscuro con hueco de entrada
    dk=(.17,.125,.085)
    for a,b in((x0,dc-dw),(dc+dw,x1)): box(a+.02,b-.02,y0+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,y0+.02,y0+.2,.88,hw,dk)
    box(dc-dw,dc+dw,y0+.02,y0+.2,1.75,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk);box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk);box(x0,x1,y1-.2,y1,0,hw,dk)
    for i in range(int(d/.3)): box(x0+.1,x1-.1,y0+i*.3,y0+.285+i*.3,0,.05,col(PLK,.25))
    rug(dc-.95,dc+.95,y0+1.1,y0+2.7)
    interior(x0,x1,y0,y1,hw) 
    hs=[(dc-x0-dw-.1,dc-x0+dw+.1,0,1.95),(.42,1.02,.95,1.65),(w-1.02,w-.42,.95,1.65)]
    masonry(w,hw,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),hs)
    masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1)))
    masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    # esquinas grandes
    for xx in(x0,x1):
        z=0;k=0
        while z<hw-.1:
            h=min(.36,hw-z);q=.2 if k%2 else .27; s=1 if xx==x0 else -1
            a,b=sorted((xx-s*.15,xx+s*q)); box(a,b,y0-.16,y0+.25,z+.012,z+h-.012,col(STONE2,.15),.01,.04); z+=h;k+=1
    # marco de la entrada
    newgrp()
    for s in(-1,1): beam((dc+s*(dw+.06),y0-.1,0),(dc+s*(dw+.06),y0-.1,1.85),.17,.2,col(WOOD))
    beam((dc-dw-.25,y0-.12,1.93),(dc+dw+.25,y0-.12,1.93),.24,.2,col(WOOD))
    box(dc-dw-.1,dc+dw+.1,y0-.42,y0-.02,0,.12,col(STONE2),.02,.04)
    # ventanas
    for a in(x0+.72,x1-.72):
        newgrp(); box(a-.3,a+.3,y0-.04,y0+.02,.95,1.65,(1,.50,.15),0,.005); WIN.append((a,y0-.1,1.3))
        for s in(-1,1): beam((a+s*.32,y0-.12,.9),(a+s*.32,y0-.12,1.7),.09,.13,col(DWOOD))
        for z in(.92,1.68): beam((a-.38,y0-.12,z),(a+.38,y0-.12,z),.1,.14,col(DWOOD))
        beam((a,y0-.1,.95),(a,y0-.1,1.65),.045,.05,DWOOD); beam((a-.3,y0-.1,1.3),(a+.3,y0-.1,1.3),.045,.05,DWOOD)
    # hastial
    newgrp(); M=plane((x0,y0-.02,hw),(1,0,0),(0,0,1))
    prism([(0,0),(w,0),(w/2,rise*(1))],-.05,.05,PLAST,M,.0)
    beam((x0-.18,y0-.12,hw),(x1+.18,y0-.12,hw),.2,.22,col(WOOD))
    beam((xm,y0-.12,hw),(xm,y0-.12,hw+rise-.1),.15,.17,col(WOOD))
    beam((x0+w*.2,y0-.11,hw+rise*.38),(x1-w*.2,y0-.11,hw+rise*.38),.15,.15,col(WOOD))
    for s in(-1,1): beam((xm+s*w*.30,y0-.1,hw+.05),(xm+s*.06,y0-.1,hw+rise*.36),.12,.12,col(WOOD))
    # tejado
    newgrp(); oh=.42; sl=math.hypot(w/2,rise); ux=(w/2)/sl; uz=rise/sl; ex=.4
    for s in(-1,1):
        base=Vector((xm+s*(w/2+ex*ux),0,hw-ex*uz)); 
        if s<0: M=plane((base.x,y1+oh,base.z),(0,-1,0),(ux,0,uz))
        else: M=plane((base.x,y0-oh,base.z),(0,1,0),(-ux,0,uz))
        shingles(d+2*oh,sl+ex,M)
        beam((base.x,y0-oh-.05,base.z+.02),(xm,y0-oh-.05,hw+rise+.03),.1,.24,col(WOOD),0 if 1 else 0)
    newgrp(); y=y0-oh-.1
    while y<y1+oh:
        l=U(.3,.42); 
        for s in(-1,1): prism(rect(0,l-.015,0,.2),0,.06,col((.065,.08,.12),.2),plane((xm+s*.17,y if s>0 else y+l-.015,hw+rise+.02-.06),(0,s,0),(-s*.8,0,.55)),.015)
        y+=l
    # chimenea
    newgrp(); cx,cy=xm+w*.27,y1-1.1; zt=hw+rise+.55
    box(cx-.3,cx+.3,cy-.3,cy+.3,hw,zt-.05,dk)
    masonry(.64,zt-hw,plane((cx-.32,cy-.3,hw),(1,0,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    masonry(.64,zt-hw,plane((cx+.3,cy-.32,hw),(0,1,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    for a,b,c_,d_ in((-.44,.44,-.44,-.24),(-.44,.44,.24,.44),(-.44,-.24,-.24,.24),(.24,.44,-.24,.24)): box(cx+a,cx+b,cy+c_,cy+d_,zt-.05,zt+.14,col(STONE2,.12),.01,.03)
    P['humo']=(cx,cy,zt+.2)
P={};WIN=[]
house(-5.7,-1.2,0,4.3,2.25,2.65)
# cobertizo con leña
newgrp()
for y in(.35,3.4): beam((-7.35,y,0),(-7.35,y,1.45),.15,.15,col(WOOD))
beam((-7.35,.1,1.5),(-7.35,3.7,1.5),.15,.15,col(WOOD))
L=math.hypot(1.85,.62)
for i in range(13): prism(rect(i*.29,i*.29+.275,-.02+U(-.05,.05),L+.02),.02,.075,col(PLK,.28),plane((-7.6,3.85,1.42),(0,-1,0),(1.85,0,.62)),.015)
newgrp()
for r in range(4):
    for i in range(6-r):
        x=-7.05+i*.21+r*.105; z=.12+r*.19; M=Matrix.Translation((x,.35,z))@Matrix.Rotation(math.pi/2,4,'X')
        cyl(0,0,-1,0,.1,.1,col(DWOOD),9,M); cyl(0,0,0,.02,.095,.085,col((.45,.29,.15),.12),9,M)
# ================= PATIO DE LA FORJA
newgrp(); masonry(5.1,2.0,plane((-1.0,3.35,0),(1,0,0),(0,0,1)),(),STONE,(.24,.36)); box(-1,4.1,3.36,3.7,0,2.0,(.05,.05,.055))
x=-1.1
while x<4.1: 
    w=U(.45,.75); box(x,min(4.25,x+w-.02),3.15,3.8,2.0,2.17+U(0,.04),col(STONE2,.16),.015,.04); x+=w
newgrp(); masonry(1.5,1.1,plane((4.1,3.3,0),(0,-1,0),(0,0,1)).copy(),(),STONE); 
box(3.8,4.09,1.8,3.36,0,1.1,(.05,.05,.055)); masonry(1.5,1.1,plane((3.82,3.3,0),(0,-1,0),(0,0,1)),(),STONE) if 0 else None
masonry(.42,1.1,plane((3.74,1.82,0),(1,0,0),(0,0,1)),(),STONE)
for y in(1.75,2.25,2.75): box(3.7,4.3,y,y+.48,1.1,1.26,col(STONE2,.15),.015,.04)
# hogar
newgrp(); hx=1.35
masonry(1.9,.85,plane((hx-.95,2.0,0),(1,0,0),(0,0,1)),[(.55,1.35,0,.5)],STONE2,(.2,.3)); masonry(1.3,.85,plane((hx+.95,2.0,0),(0,1,0),(0,0,1)),(),STONE2,(.2,.3)); masonry(1.3,.85,plane((hx-.95,3.3,0),(0,-1,0),(0,0,1)),(),STONE2,(.2,.3))
box(hx-.93,hx+.93,2.02,3.3,0,.8,(.03,.028,.03))
for a,b,c_,d_ in((-1.1,1.1,1.86,2.1),(-1.1,-.8,2.1,3.3),(.8,1.1,2.1,3.3)): 
    x=hx+a
    if b-a>1:
        while x<hx+b-.05: w=min(U(.4,.6),hx+b-x); box(x,x+w-.015,c_,d_,.82,1.0,col(STONE2,.14),.01,.03); x+=w
    else: box(x,hx+b,c_,d_,.82,1.0,col(STONE2,.14),.01,.03)
newgrp()
for i in range(90): 
    a,b=U(-.72,.72),U(2.2,2.95); r=U(.05,.1); hot=random.random()<.5
    M=Matrix.Translation((hx+a,b,.86+U(0,.08)))@Matrix.Rotation(U(0,3),4,(U(-1,1),U(-1,1),1)); prism([(r,0),(0,r),(-r,0),(0,-r)],-r*.6,r*.6,(1,.25,.03) if hot else (.03,.028,.03),M,.02)
# campana y chimenea
newgrp()
def ringst(z,z2,hw0,hd0,hw1,hd1,yb):
    n0=[(hx-hw0,yb-hd0*2),(hx+hw0,yb-hd0*2),(hx+hw0,yb),(hx-hw0,yb)]; n1=[(hx-hw1,yb-hd1*2),(hx+hw1,yb-hd1*2),(hx+hw1,yb),(hx-hw1,yb)]
    for k in(0,1,3):
        a,b=Vector((*n0[k],z)),Vector((*n0[(k+1)%4],z)); c_,d_=Vector((*n1[(k+1)%4],z2)),Vector((*n1[k],z2)); m=max(2,int((b-a).length/.36)); cut=sorted([0,1]+[ (i+U(-.2,.2))/m for i in range(1,m)])
        for i in range(m):
            p=[a.lerp(b,cut[i]),a.lerp(b,cut[i+1]),d_.lerp(c_,cut[i+1]),d_.lerp(c_,cut[i])]; nr=(p[1]-p[0]).cross(p[3]-p[0]).normalized(); ce=sum(p,Vector())/4
            o=[ce+(q-ce)*.95 for q in p]; t=.05+U(0,.03); q2=[ce+(q-ce)*.82+nr*t for q in p]
            add(o+q2,[(4,5,6,7)]+[(j,(j+1)%4,4+(j+1)%4,4+j) for j in range(4)],col(STONE2,.2,.05))
    add([Vector((*q,z)) for q in n0]+[Vector((*q,z2)) for q in n1],[(j,(j+1)%4,4+(j+1)%4,4+j) for j in range(4)],(.04,.04,.045))
hw0,hd0=.95,.45; z=1.95
for k in range(11):
    t=min(1,(k+1)/4); a=.95+(.42-.95)*min(1,k/4);b=.95+(.42-.95)*t; c_=.45+(.34-.45)*min(1,k/4); d_=.45+(.34-.45)*t
    ringst(z,z+.27,a,c_,b,d_,3.42); z+=.27
for s in(-1,1): beam((hx+s*.88,2.62,1.0),(hx+s*.88,2.62,1.95),.15,.15,col(IRON))
beam((hx-1.05,2.5,1.93),(hx+1.05,2.5,1.93),.16,.16,col(WOOD))
box(hx-.55,hx+.55,2.62,2.8,z,z+.16,col(STONE2,.1),.01,.03);box(hx-.55,hx+.55,3.3,3.5,z,z+.16,col(STONE2,.1),.01,.03);box(hx-.55,hx-.38,2.8,3.3,z,z+.16,col(STONE2,.1),.01,.03);box(hx+.38,hx+.55,2.8,3.3,z,z+.16,col(STONE2,.1),.01,.03)
P['humo2']=(hx,3.05,z+.2)
# yunque
newgrp(); ax,ay=1.35,.55; cyl(ax,ay,.05,.55,.33,.29,col(DWOOD),14); cyl(ax,ay,.55,.56,.27,.27,col(PLK),14)
cyl(ax,ay,.12,.18,.345,.342,IRON,14);newgrp()
SA=(.2,.215,.25)
box(ax-.2,ax+.2,ay-.13,ay+.13,.56,.64,SA);box(ax-.12,ax+.12,ay-.08,ay+.08,.64,.78,SA);box(ax-.32,ax+.3,ay-.13,ay+.13,.78,.95,(.27,.29,.33))
M=Matrix.Translation((ax-.32,ay,.88))@Matrix.Rotation(-math.pi/2,4,'Y');cyl(0,0,0,.34,.085,.012,(.27,.29,.33),10,M)
beam((ax-.02,ay-.05,.98),(ax+.55,ay+.02,.98),.045,.045,col(PLK));box(ax-.1,ax+.03,ay-.13,ay+.05,.95,1.05,STEEL)
# barriles
def barrel(x,y,s=1,water=False):
    newgrp(); n=12; pr=[(0,.27),(.2,.33),(.42,.35),(.64,.33),(.84,.27)]
    for i in range(n):
        a0,a1=i*2*math.pi/n+.03,(i+1)*2*math.pi/n-.03; c=col(PLK,.2); v=[]
        for z,r in pr: v+=[Vector((x+s*r*math.cos(a0),y+s*r*math.sin(a0),z*s+.03)),Vector((x+s*r*math.cos(a1),y+s*r*math.sin(a1),z*s+.03))]
        add(v,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(4)],c)
    cyl(x,y,.03,.83*s,.25*s,.255*s,DWOOD,12)
    for z,r in((.13,.315),(.68,.332)): cyl(x,y,z*s,(z+.07)*s,(r+.02)*s,(r+.02)*s,col(IRON),20)
    if water: cyl(x,y,.8*s,.845*s,.24*s,.24*s,(.05,.12,.17),16)
    else:
        for i in range(4): box(x-.23*s+i*.115*s,x-.12*s+i*.115*s,y-math.sqrt(max(.01,.06-(-.17+i*.115)**2))*s,y+math.sqrt(max(.01,.06-(-.17+i*.115)**2))*s,.8*s,.85*s,col(WOOD,.2))
barrel(2.75,.75,1,True);barrel(-.55,-.35);barrel(-.05,-.1,.88);barrel(-6.35,-.45,.95)
def crate(x,y,s):
    newgrp(); box(x,x+s,y,y+s,.03,s,DWOOD)
    for i in range(4): box(x+.02+i*(s-.04)/4,x+(i+1)*(s-.04)/4,y-.03,y,.05,s-.02,col(PLK,.2),0,.01); box(x+.02+i*(s-.04)/4,x+(i+1)*(s-.04)/4,y,y+s,s,s+.03,col(PLK,.2),0,.01)
    for z in(.08,s-.05): box(x-.03,x+s+.03,y-.07,y-.03,z-.04,z+.06,col(WOOD),0,.012)
    for a in(0,s): box(x+a-.05,x+a+.05,y-.075,y-.03,.03,s+.03,col(WOOD),0,.012); box(x+a-.05,x+a+.05,y-.05,y+s+.03,s+.03,s+.07,col(WOOD),0,.012)
crate(3.05,2.2,.62);crate(-7.9,-.6,.6)
# banco de trabajo y armero
newgrp(); 
for i in range(3): box(-.85,.1,1.95+i*.22,2.16+i*.22,.78,.86,col(PLK,.18),0,.012)
for x in(-.78,.02): 
    for y in(2.0,2.52): beam((x,y,.03),(x,y,.78),.1,.1,col(WOOD))
newgrp(); box(-.7,-.35,2.15,2.35,.86,.94,STEEL); beam((-.25,2.1,.89),(-.02,2.5,.89),.04,.04,(.6,.25,.08))
newgrp(); beam((2.55,3.18,1.62),(3.75,3.18,1.62),.1,.1,col(WOOD))
for i,x in enumerate((2.72,3.0,3.3,3.58)):
    newgrp()
    if i%2==0: prism([(-.045,0),(.045,0),(.045,-.62),(0,-.74),(-.045,-.62)],0,.03,(.5,.53,.6),plane((x,3.1,1.5),(1,0,0),(0,0,1)),.012); box(x-.12,x+.12,3.04,3.12,1.5,1.55,(.45,.3,.1)); beam((x,3.08,1.55),(x,3.08,1.74),.05,.05,DWOOD)
    else: beam((x,3.1,1.0),(x,3.1,1.68),.045,.045,col(PLK)); box(x-.13,x+.13,3.02,3.15,.9,1.05,STEEL)
# ================= LETRERO, FAROL, BRASEROS, CERCA
newgrp(); beam((-1.05,-.15,2.55),(-.1,-.15,2.55),.09,.09,col(WOOD)) if 0 else None
def sign(x,y):
    newgrp(); beam((x,y,0),(x,y,2.35),.15,.15,col(WOOD)); beam((x-.08,y,2.15),(x+1.05,y,2.15),.11,.11,col(WOOD)); beam((x+.05,y,1.75),(x+.42,y,2.12),.08,.08,col(WOOD))
    newgrp()
    for a in(.38,.88): beam((x+a,y,1.92),(x+a,y,2.12),.02,.02,IRON)
    for i in range(3): box(x+.22,x+1.04,y-.045,y+.03,1.32+i*.2,1.51+i*.2,col(PLK,.12),.006,.012)
    newgrp(); box(x+.45,x+.8,y-.09,y-.045,1.66,1.82,STEEL,0,.012); beam((x+.625,y-.07,1.36),(x+.625,y-.07,1.67),.06,.04,(.5,.3,.12))
    box(x-.2,x+.2,y-.2,y+.2,0,.14,col(STONE2),.03,.04)
sign(3.35,-1.0)
def lamp(x,y,s=1):
    newgrp(); beam((x,y,0),(x,y,2.6),.14,.14,col(WOOD)); beam((x-.06*s,y,2.45),(x+.62*s,y,2.45),.1,.1,col(WOOD)); beam((x+.04*s,y,2.1),(x+.32*s,y,2.42),.07,.07,col(WOOD)); box(x-.2,x+.2,y-.2,y+.2,0,.2,col(STONE2),.03,.04)
    newgrp(); lx=x+.52*s; beam((lx,y,2.2),(lx,y,2.42),.025,.025,IRON); cyl(lx,y,2.12,2.24,.15,.03,IRON,6); cyl(lx,y,1.84,2.12,.09,.1,(1,.6,.2),6); cyl(lx,y,1.78,1.84,.14,.14,IRON,6)
    for k in range(6): a=k*math.pi/3; beam((lx+.115*math.cos(a),y+.115*math.sin(a),1.82),(lx+.125*math.cos(a),y+.125*math.sin(a),2.13),.02,.02,IRON)
    return(lx,y,1.95)
P['farol']=lamp(10.4,-.3,-1)
def brazier(x,y):
    newgrp()
    for k in range(3): a=k*2*math.pi/3+.5; beam((x+.36*math.cos(a),y+.36*math.sin(a),0),(x+.2*math.cos(a),y+.2*math.sin(a),.75),.06,.06,IRON)
    cyl(x,y,.52,.86,.2,.40,(.10,.10,.115),12); cyl(x,y,.84,.92,.43,.43,(.15,.15,.17),12); cyl(x,y,.92,.93,.35,.35,(.7,.13,.02),12)
    for i in range(4): a=U(0,6.3); beam((x-.27*math.cos(a),y-.27*math.sin(a),.93),(x+.27*math.cos(a),y+.27*math.sin(a),1.0),.09,.09,col((.12,.05,.03)))
    return(x,y,1.0)
P['b1']=brazier(5.4,-1.05);P['b2']=brazier(8.6,-1.05)
P['hogar']=(hx,2.5,.95)
# antorcha de la entrada
newgrp(); tx=-2.55; beam((tx,-.2,1.45),(tx,-.32,1.85),.06,.06,col(WOOD)); cyl(tx,-.33,1.82,1.95,.06,.085,IRON,8); P['ant']=(tx,-.33,1.93)
newgrp()
def fence(pts):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        L=math.hypot(x1-x0,y1-y0); n=int(L/.27); 
        for z in(.35,.72): beam((x0,y0+.05,z),(x1,y1+.05,z),.07,.05,col(DWOOD))
        for i in range(n): 
            t=i/n; h=U(.85,1.1); prism([(-.08,0),(.08,0),(.08,h-.12),(0,h),(-.08,h-.12)],0,.06,col(WOOD,.25),plane((x0+(x1-x0)*t,y0+(y1-y0)*t,0),(1,U(-.03,.03),U(-.05,.05)),(0,0,1)),.012)
fence([(9.7,1.0),(12.5,1.0)]);fence([(-9.6,-1.0),(-8.2,-1.0)])
# ================= NATURALEZA
def pine(x,y,s=1):
    newgrp(); cyl(x,y,0,1*s,.17*s,.13*s,DWOOD,8); n=8
    for k in range(n):
        z=(.55+k*.52)*s; r=(1.45-k*.165)*s; h=.95*s; m=20; g=.75+k*.055; v=[Vector((x,y,z+h))]
        ro=U(0,1)
        for i in range(m): a=i*2*math.pi/m+ro; rr=r*(1 if i%2 else .74)*U(.9,1.08); v.append(Vector((x+rr*math.cos(a),y+rr*math.sin(a),z-(.16*s if i%2 else 0)+U(-.04,.04))))
        p=random.random()
        for i in range(m): add([v[0],v[1+i],v[1+(i+1)%m]],[(0,1,2)],col((.045*g*1.1,.115*g,.085*g),.22),p)
for x,y,s in((-9.2,3.2,1.15),(-8.3,6.2,1.2),(-5.9,7.0,1.1),(.1,5.4,1.12),(2.6,6.4,1.25),(4.35,5.4,.85),(10.9,3.2,1.2),(10.2,6.6,1.2),(-9.6,.6,.8),(12.6,-.4,.7),(-1.9,7.4,1.2),(12.4,5,1.1)): pine(x,y,s)
def rock(x,y,r):
    newgrp()
    for k in range(3):
        a=U(0,6);R_=r*(1-.28*k);n=7;cx,cy=x+U(-.3,.3)*r*k,y+U(-.3,.3)*r*k
        prism([(cx+R_*U(.8,1.1)*math.cos(i*2*math.pi/n+a),cy+R_*U(.75,1)*math.sin(i*2*math.pi/n+a)) for i in range(n)],0,r*(.45+.3*k),col(STONE,.12),Matrix(),r*.22)
for x,y,r in((9.75,.25,.36),(11.2,-.5,.25),(-8.4,.7,.36),(4.6,2.9,.3),(-8.1,-1.35,.2),(4.55,.55,.2)): rock(x,y,r)
newgrp(); masonry(17.2,.62,plane((-12.2,-6.75,0),(1,0,0),(0,0,1)),(),STONE,(.2,.3)); box(-12.2,5.0,-6.73,-6.4,0,.6,(.05,.05,.055))
x=-12.2
while x<5.0: w=U(.4,.7); box(x,min(5.0,x+w-.02),-6.9,-6.3,.6,.74+U(0,.03),col(STONE2,.16),.015,.04); x+=w
for bx in(5.05,9.1):
    newgrp(); box(bx-.3,bx+.3,-6.95,-6.25,0,.28,col(STONE2),.03,.05); box(bx-.24,bx+.24,-6.88,-6.32,.28,1.05,col(STONE,.1),.03,.05); box(bx-.32,bx+.32,-6.96,-6.24,1.05,1.2,col(STONE2),.02,.05)
newgrp(); masonry(5,.62,plane((9.3,-6.75,0),(1,0,0),(0,0,1)),(),STONE,(.2,.3)); box(9.3,14.3,-6.73,-6.4,0,.6,(.05,.05,.055))
x=9.4
while x<14.2: w=U(.4,.7); box(x,x+w-.02,-6.9,-6.3,.6,.74+U(0,.03),col(STONE2,.16),.015,.04); x+=w
for x,y,s_ in((3.4,8.6,1.2),(.9,8.9,1.15),(-4,9.4,1.2),(-7.2,9.2,1.2),(10.9,9.4,1.2),(13.4,8.2,1.2),(-11.2,5.6,1.2),(-11.6,2.6,1.1),(13.6,2.2,1.1),(4.1,10.8,1.1),(9.9,11.5,1.1),(-12.2,-.2,.8)): pine(x,y,s_)
def free(x,y):
    return not(inroad(x,y) or (-.95<x<4.35 and -1.05<y<3.9) or (-7.6<x<-1 and -.15<y<4.6) or (-4.1<x<-2.8 and y>-2 and y<.1) )
NOINK=len(F)
newgrp()
for _ in range(7000):
    x,y=U(-13,14.5),U(-9.5,10)
    if not free(x,y): continue
    if noise.noise(Vector((x*.6,y*.6,3)))<-.18 and random.random()<.85: continue
    p=random.random(); g=U(.7,1.35)
    for b in range(4):
        a=U(0,6.3); h=U(.1,.27); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022
        add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),h))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
NOINK2=len(F)
newgrp()
for _ in range(420):
    x,y=U(-13,14.5),U(-9.5,10)
    if free(x,y) and noise.noise(Vector((x*.6,y*.6,3)))<-.05: r=U(.04,.11);prism([(x+r*U(.7,1)*math.cos(i),y+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
GND=len(F)
grp[0]+=1
for gx in range(-17,18):
    for gy in range(-12,15):
        for a in(0,.5):
            for b in(0,.5): add([Vector((gx+a,gy+b,-.03)),Vector((gx+a+.5,gy+b,-.03)),Vector((gx+a+.5,gy+b+.5,-.03)),Vector((gx+a,gy+b+.5,-.03))],[(0,1,2,3)],(.062,.078,.045),.5)
NI=set(range(NOINK,NOINK2))|set(range(GND,len(F)))


# ================= LAMINA 2: PLAZA Y TABERNA
TEJA=(.25,.075,.045)
_c=np.array([sum((np.array(Vx[i]) for i in f),np.zeros(3))/len(f) for f in F]); keep=[i for i in range(len(F)) if _c[i][1]>-8.4]
F=[F[i] for i in keep]; FC=[FC[i] for i in keep]; FI=[FI[i] for i in keep]; _r={o:n for n,o in enumerate(keep)}; NI={_r[i] for i in NI if i in _r}
random.seed(29)
CX,CY=7.0,-14.0
def plaza(x,y): return ((x-CX)/5.7)**2+((y-CY)/4.9)**2<1+.05*math.sin(x*3)+.05*math.sin(y*4)
def calle(x,y):
    e=.12*math.sin(x*2.1)+.1*math.sin(x*5.3+1); e2=.12*math.sin(y*2.3)+.1*math.sin(y*4.7)
    return (5.1+e2<x<8.9+e2) or (-24.3+e<y<-21.0+e and x<9)
newgrp(); pave(lambda x,y:y<-8.8 and calle(x,y) and not plaza(x,y),-15,16,-30,-8.4)
# plaza en anillos
newgrp(); r=1.55
while r<6.2:
    dr=U(.5,.62); n=int(2*math.pi*r/.72); a0=U(0,1)
    for i in range(n):
        a,b=a0+i*2*math.pi/n+.018/r*1.2,a0+(i+1)*2*math.pi/n-.018/r*1.2; r0,r1=r+.02,r+dr-.02; sy=.86
        q=[(CX+R_*math.cos(t),CY+R_*sy*math.sin(t)) for R_,t in((r0,a),(r1,a+.02/r),(r1,b-.02/r),(r0,b))]
        mx=sum(p[0] for p in q)/4; my=sum(p[1] for p in q)/4
        if plaza(mx,my) and random.random()>.01: prism(q,-.1,.055+U(-.018,.022),col((.225,.222,.21) if int(r*2)%3 else (.27,.255,.23),.17,.05),Matrix(),.04)
    r+=dr
newgrp(); pave(lambda x,y:-4.55<x<-3.05 and -21.1<y<-20.55,-4.7,-2.9,-21.1,-20.5,(.22,.21,.21),(.3,.42),(.35,.6),0)
# fogata grande
newgrp()
for i in range(15):
    a=i*2*math.pi/15; x,y=CX+1.02*math.cos(a),CY+.88*math.sin(a); q=.23
    prism([(x+q*U(.8,1.1)*math.cos(t*2*math.pi/6+a),y+q*U(.75,1)*math.sin(t*2*math.pi/6+a)) for t in range(6)],0,U(.24,.34),col(STONE2,.18),Matrix(),.07)
cyl(CX,CY,0,.06,.85,.85,(.05,.045,.045),16)
for i in range(7): a=i*2*math.pi/7+.3; beam((CX+.62*math.cos(a),CY+.55*math.sin(a),.1),(CX-.10*math.cos(a),CY-.1*math.sin(a),.72),.17,.17,col((.14,.065,.035),.2))
for i in range(60):
    x,y=CX+U(-.6,.6),CY+U(-.5,.5); r=U(.04,.09); prism([(x+r,y),(x,y+r),(x-r,y),(x,y-r)],.05,.05+r*1.4,(1,.25,.03) if random.random()<.45 else (.03,.028,.03),Matrix(),.015)
P['fog']=(CX,CY-.1,.30)
# bancas rectas
def banca(x,y,h):
    newgrp(); w,d=(1.7,.42) if h else (.42,1.5)
    for k in range(2):
        if h: box(x-w/2,x+w/2,y-d/2+k*d/2+.01,y+k*d/2-.01,.40,.49,col(PLK,.15),0,.015)
        else: box(x-w/2+k*w/2+.01,x+k*w/2-.01,y-d/2,y+d/2,.40,.49,col(PLK,.15),0,.015)
    for s in(-1,1): (box(x+s*w*.36-.09,x+s*w*.36+.09,y-d/2+.04,y+d/2-.04,.04,.4,col(WOOD),0,.02) if h else box(x-w/2+.04,x+w/2-.04,y+s*d*.36-.09,y+s*d*.36+.09,.04,.4,col(WOOD),0,.02))
banca(CX,CY+2.5,True);banca(CX,CY-2.45,True);banca(CX-2.95,CY,False);banca(CX+2.95,CY,False)
# pozo
def pozo(x,y):
    newgrp()
    for k in range(3):
        n=11
        for i in range(n):
            a,b=(i+.5*(k%2))*2*math.pi/n+.02,(i+1+.5*(k%2))*2*math.pi/n-.02; q=[(x+R_*math.cos(t),y+R_*math.sin(t)) for R_,t in((.55,a),(.84+U(0,.03),a),(.84+U(0,.03),b),(.55,b))]; prism(q,k*.27+.01,(k+1)*.27,col(STONE2,.18),Matrix(),.03)
    cyl(x,y,0,.30,.55,.55,(.02,.035,.05),16)
    newgrp()
    for s in(-1,1): beam((x+s*.78,y,.0),(x+s*.78,y,2.05),.13,.13,col(WOOD))
    beam((x-.85,y,1.62),(x+.85,y,1.62),.12,.12,col(WOOD)); beam((x,y,1.62),(x,y,.95),.025,.025,(.4,.32,.2)); cyl(x,y,.72,.98,.12,.15,col(PLK),10); cyl(x,y,.9,.94,.16,.16,IRON,10)
    newgrp(); shingles(2.1,.86,plane((x-1.05,y-.62,1.85),(1,0,0),(0,.62,.52)),TEJA,.24); prism(rect(0,2.1,0,.86),-.08,.02,col(WOOD),plane((x+1.05,y+.62,1.85),(-1,0,0),(0,-.62,.52)),.01); beam((x-1.1,y,2.42),(x+1.1,y,2.42),.12,.1,col(WOOD))
pozo(11.1,-10.9)
P['l1']=lamp(2.3,-10.6);P['l2']=lamp(12.35,-17.2,-1);P['l3']=lamp(1.6,-20.4)
def tablon(x,y):
    newgrp()
    for s in(-1,1): beam((x+s*.62,y,0),(x+s*.62,y,1.7),.12,.12,col(WOOD)); box(x+s*.62-.16,x+s*.62+.16,y-.16,y+.16,0,.12,col(STONE2),.02,.03)
    for i in range(3): box(x-.72,x+.72,y-.07,y,.72+i*.3,1.0+i*.3,col(PLK,.12),0,.012)
    box(x-.82,x+.82,y-.2,y+.12,1.66,1.74,col(WOOD),0,.015); newgrp()
    for a,b,w,hh in((-.5,1.15,.26,.34),(-.12,.95,.3,.4),(.3,1.2,.24,.3),(.32,.82,.3,.26)): box(x+a,x+a+w,y-.09,y-.07,b,b+hh,col((.55,.48,.34),.12),0,.004)
tablon(3.0,-18.4)
# taberna: salon + ala
def salon(x0,x1,y0,y1,hw,rise):
    newgrp(); w=x1-x0; d=y1-y0; xm=(x0+x1)/2; dc=xm; dw=.75
    # nucleo oscuro con hueco de entrada
    dk=(.17,.125,.085)
    for a,b in((x0,dc-dw),(dc+dw,x1)): box(a+.02,b-.02,y0+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,y0+.02,y0+.2,.88,hw,dk)
    box(dc-dw,dc+dw,y0+.02,y0+.2,1.75,hw,dk); box(x0+.02,x0+.2,y0+.2,y0+.95,0,hw,dk);box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk);box(x0,x1,y1-.2,y1,0,hw,dk)
    for i in range(int(d/.3)): box(x0+.1,x1-.1,y0+i*.3,y0+.285+i*.3,0,.05,col(PLK,.25))
    hs=[(dc-x0-dw-.1,dc-x0+dw+.1,0,1.95),(.42,1.02,.95,1.65),(w-1.02,w-.42,.95,1.65)]
    masonry(w,hw,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),hs)
    masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1)))
    masonry(.95,hw,plane((x0+.02,y0+.95,0),(0,-1,0),(0,0,1)))
    # esquinas grandes
    for xx in(x0,x1):
        z=0;k=0
        while z<hw-.1:
            h=min(.36,hw-z);q=.2 if k%2 else .27; s=1 if xx==x0 else -1
            a,b=sorted((xx-s*.15,xx+s*q)); box(a,b,y0-.16,y0+.25,z+.012,z+h-.012,col(STONE2,.15),.01,.04); z+=h;k+=1
    # marco de la entrada
    newgrp()
    for s in(-1,1): beam((dc+s*(dw+.06),y0-.1,0),(dc+s*(dw+.06),y0-.1,1.85),.17,.2,col(WOOD))
    beam((dc-dw-.25,y0-.12,1.93),(dc+dw+.25,y0-.12,1.93),.24,.2,col(WOOD))
    box(dc-dw-.1,dc+dw+.1,y0-.42,y0-.02,0,.12,col(STONE2),.02,.04)
    # ventanas
    for a in(x0+.72,x1-.72):
        newgrp(); box(a-.3,a+.3,y0-.04,y0+.02,.95,1.65,(1,.50,.15),0,.005); WIN.append((a,y0-.1,1.3))
        for s in(-1,1): beam((a+s*.32,y0-.12,.9),(a+s*.32,y0-.12,1.7),.09,.13,col(DWOOD))
        for z in(.92,1.68): beam((a-.38,y0-.12,z),(a+.38,y0-.12,z),.1,.14,col(DWOOD))
        beam((a,y0-.1,.95),(a,y0-.1,1.65),.045,.05,DWOOD); beam((a-.3,y0-.1,1.3),(a+.3,y0-.1,1.3),.045,.05,DWOOD)
    # hastial
    newgrp(); M=plane((x0,y0-.02,hw),(1,0,0),(0,0,1))
    prism([(0,0),(w,0),(w/2,rise*(1))],-.05,.05,PLAST,M,.0)
    beam((x0-.18,y0-.12,hw),(x1+.18,y0-.12,hw),.2,.22,col(WOOD))
    beam((xm,y0-.12,hw),(xm,y0-.12,hw+rise-.1),.15,.17,col(WOOD))
    beam((x0+w*.2,y0-.11,hw+rise*.38),(x1-w*.2,y0-.11,hw+rise*.38),.15,.15,col(WOOD))
    for s in(-1,1): beam((xm+s*w*.30,y0-.1,hw+.05),(xm+s*.06,y0-.1,hw+rise*.36),.12,.12,col(WOOD))
    # tejado
    newgrp(); oh=.42; sl=math.hypot(w/2,rise); ux=(w/2)/sl; uz=rise/sl; ex=.4
    for s in(-1,1):
        base=Vector((xm+s*(w/2+ex*ux),0,hw-ex*uz)); 
        if s<0: M=plane((base.x,y1+oh,base.z),(0,-1,0),(ux,0,uz))
        else: M=plane((base.x,y0-oh,base.z),(0,1,0),(-ux,0,uz))
        shingles(d+2*oh,sl+ex,M,TEJA)
        beam((base.x,y0-oh-.05,base.z+.02),(xm,y0-oh-.05,hw+rise+.03),.1,.24,col(WOOD),0 if 1 else 0)
    newgrp(); y=y0-oh-.1
    while y<y1+oh:
        l=U(.3,.42); 
        for s in(-1,1): prism(rect(0,l-.015,0,.2),0,.06,col((.13,.05,.035),.2),plane((xm+s*.17,y if s>0 else y+l-.015,hw+rise+.02-.06),(0,s,0),(-s*.8,0,.55)),.015)
        y+=l
    # chimenea
    newgrp(); cx,cy=xm+w*.27,y1-1.1; zt=hw+rise+.55
    box(cx-.3,cx+.3,cy-.3,cy+.3,hw,zt-.05,dk)
    masonry(.64,zt-hw,plane((cx-.32,cy-.3,hw),(1,0,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    masonry(.64,zt-hw,plane((cx+.3,cy-.32,hw),(0,1,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    for a,b,c_,d_ in((-.44,.44,-.44,-.24),(-.44,.44,.24,.44),(-.44,-.24,-.24,.24),(.24,.44,-.24,.24)): box(cx+a,cx+b,cy+c_,cy+d_,zt-.05,zt+.14,col(STONE2,.12),.01,.03)
    P['humo3']=(cx,cy,zt+.2)

TX0,TX1,TY0,TY1,THW=-6.2,-1.4,-20.4,-14.4,2.65
nW=len(WIN); salon(TX0,TX1,TY0,TY1,THW,2.85)
P['t1']=(-5.05+.0,TY0-.33,2.05);P['t2']=(-2.55,TY0-.33,2.05)
newgrp()
for k in('t1','t2'): tx,ty,tz=P[k]; beam((tx,ty+.13,tz-.48),(tx,ty+.01,tz-.08),.06,.06,col(WOOD)); cyl(tx,ty,tz-.11,tz+.02,.06,.085,IRON,8)
WX0,WX1,WY0,WY1,WHW=-11.3,-6.2,-19.6,-15.0,2.15
def ala():
    x0,x1,y0,y1,hw=WX0,WX1,WY0,WY1,WHW; w=x1-x0; dk=(.17,.125,.085)
    newgrp(); box(x0,x1+.1,y0+.02,y0+.2,0,.84,dk);box(x0,x1+.1,y0+.02,y0+.2,.88,hw,dk);box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk);box(x0,x1+.1,y1-.2,y1,0,hw+.02,dk)
    for i in range(int((y1-y0)/.3)): box(x0+.1,x1+.25,y0+.1+i*.3,y0+.385+i*.3,0,.05,col(PLK,.25))
    masonry(w,.82,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),(),STONE); masonry(y1-y0,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    newgrp(); prism([(0,0),(w,0),(w,hw-.84),(0,hw-.84)],-.03,.05,PLAST,plane((x0,y0-.02,.84),(1,0,0),(0,0,1)),0.0)
    beam((x0-.1,y0-.12,.88),(x1,y0-.12,.88),.15,.17,col(WOOD)); beam((x0-.1,y0-.12,hw-.05),(x1,y0-.12,hw-.05),.17,.19,col(WOOD))
    for i in range(6): x=x0+.06+i*(w-.1)/5; beam((x,y0-.11,.9),(x,y0-.11,hw-.1),.14,.14,col(WOOD))
    for a in(x0+1.55,x0+3.58):
        newgrp(); box(a-.3,a+.3,y0-.09,y0-.07,1.1,1.7,(1,.50,.15),0,.004); WIN.append((a,y0-.14,1.4))
        for s in(-1,1): beam((a+s*.32,y0-.15,1.05),(a+s*.32,y0-.15,1.75),.08,.11,col(DWOOD))
        for z in(1.07,1.73): beam((a-.38,y0-.15,z),(a+.38,y0-.15,z),.09,.12,col(DWOOD))
        beam((a,y0-.13,1.1),(a,y0-.13,1.7),.04,.04,DWOOD);beam((a-.3,y0-.13,1.4),(a+.3,y0-.13,1.4),.04,.04,DWOOD)
    # tejado a dos aguas con la cumbre a lo largo
    ym=(y0+y1)/2; ry=1.95; sl=math.hypot(ym-y0,ry); uy=(ym-y0)/sl; uz=ry/sl; ex=.45
    newgrp(); shingles(w+.5,sl+ex,plane((x0-.45,y0-ex*uy,hw-ex*uz),(1,0,0),(0,uy,uz)),TEJA); shingles(w+.5,sl+ex,plane((x1+.05,y1+ex*uy,hw-ex*uz),(-1,0,0),(0,-uy,uz)),TEJA)
    prism([(0,0),(y1-y0,0),((y1-y0)/2,ry)],-.03,.05,PLAST,plane((x0,y1,hw),(0,-1,0),(0,0,1)),0.0)
    beam((x0-.45,y0-ex*uy-.05,hw-ex*uz+.02),(x1,y0-ex*uy-.05,hw-ex*uz+.02),.1,.16,col(WOOD))
    newgrp(); x=x0-.5
    while x<x1: l=U(.3,.42); box(x,x+l-.015,ym-.13,ym+.13,hw+ry-.02,hw+ry+.12,col((.13,.05,.035),.2),0,.04); x+=l
ala()
# letrero de la jarra
newgrp(); sx,sy=-.42,-20.8; beam((sx,sy,0),(sx,sy,2.45),.15,.15,col(WOOD)); beam((sx-.08,sy,2.25),(sx+1.1,sy,2.25),.11,.11,col(WOOD)); beam((sx+.05,sy,1.85),(sx+.42,sy,2.22),.08,.08,col(WOOD)); box(sx-.2,sx+.2,sy-.2,sy+.2,0,.14,col(STONE2),.03,.04)
newgrp()
for a in(.38,.92): beam((sx+a,sy,2.02),(sx+a,sy,2.22),.02,.02,IRON)
for i in range(3): box(sx+.22,sx+1.08,sy-.045,sy+.03,1.36+i*.22,1.57+i*.22,col(PLK,.12),.006,.012)
newgrp(); box(sx+.48,sx+.76,sy-.10,sy-.045,1.48,1.78,(.62,.40,.10),0,.012); box(sx+.46,sx+.78,sy-.11,sy-.045,1.78,1.88,(.72,.68,.58),0,.02); box(sx+.76,sx+.88,sy-.09,sy-.05,1.68,1.73,(.62,.40,.10),0,.006); box(sx+.84,sx+.89,sy-.09,sy-.05,1.55,1.73,(.62,.40,.10),0,.006); box(sx+.76,sx+.88,sy-.09,sy-.05,1.53,1.58,(.62,.40,.10),0,.006)
# interior
def interior_taberna():
    fl=.05
    for x,y in((-6.2,-19.2),(-6.2,-17.3),(-6.2,-15.4)): newgrp(); beam((x,y,0),(x,y,2.1),.2,.2,col(WOOD))
    # hogar al fondo del salon
    newgrp(); hx,hy=-3.8,-14.6
    box(hx-.85,hx+.85,hy-.55,hy,0,.22,col(STONE2)); masonry(1.8,1.75,plane((hx-.9,hy-.42,0),(1,0,0),(0,0,1)),[(.45,1.35,.2,1.05)],STONE2,(.2,.3)); box(hx-.45,hx+.45,hy-.40,hy-.36,.2,1.05,(.03,.02,.02)); beam((hx-1.05,hy-.5,1.15),(hx+1.05,hy-.5,1.15),.18,.2,col(WOOD))
    for i in range(24): x,y=hx+U(-.38,.38),hy-U(.36,.5); r=U(.03,.07); prism([(x+r,y),(x,y+r),(x-r,y),(x,y-r)],.22,.22+r*1.5,(1,.25,.03) if random.random()<.5 else (.03,.028,.03),Matrix(),.012)
    P['h2']=(hx,hy-.55,.26)
    # barra
    newgrp(); bx0,bx1,by=-10.6,-7.3,-17.0
    box(bx0,bx1,by,by+.5,.05,.98,col(WOOD))
    for i in range(11): box(bx0+i*.3,bx0+.285+i*.3,by-.04,by,.1,.95,col(PLK,.18),0,.012)
    newgrp(); box(bx0-.1,bx1+.1,by-.12,by+.55,.98,1.08,col((.34,.19,.09)),0,.02)
    for i in range(4): newgrp(); x=bx0+.45+i*.8; cyl(x,by-.62,.05,.52,.06,.06,col(DWOOD),8); cyl(x,by-.62,.52,.6,.2,.2,col(PLK),12)
    for x in(-10.2,-9.6,-8.5,-7.8): newgrp(); cyl(x,by+.12,1.08,1.27,.075,.075,col(PLK),10); cyl(x,by+.12,1.27,1.31,.07,.07,(.6,.55,.42),10)
    # barriles y estante al fondo
    for i,x in enumerate((-10.5,-9.65,-8.8)):
        newgrp(); M=Matrix.Translation((x,-15.95,.55))@Matrix.Rotation(-math.pi/2,4,'X')@Matrix.Rotation(math.pi,4,'Y'); cyl(0,0,0,.62,.36,.36,col(PLK),14,M); cyl(0,0,-.02,0,.31,.33,col(WOOD),14,M)
        for z in(.08,.45): cyl(0,0,z,z+.06,.375,.375,IRON,14,M)
        box(x-.05,x+.05,-16.62,-16.55,.36,.46,(.5,.36,.1)); box(x-.35,x+.35,-16.3,-15.5,.05,.2,col(DWOOD))
    newgrp(); box(-8.25,-6.75,-15.65,-15.25,.05,1.75,col(DWOOD))
    for z in(.15,.68,1.2):
        box(-8.18,-6.82,-15.67,-15.65,z,z+.42,(.05,.03,.025)); x=-8.12
        while x<-6.95: newgrp(); r=U(.045,.06); cyl(x+.06,-15.72,z,z+.2,r,r,col(random.choice([(.10,.22,.10),(.25,.08,.05),(.35,.22,.06),(.10,.14,.22)])),8); cyl(x+.06,-15.72,z+.2,z+.31,.02,.02,col((.3,.2,.1)),6); x+=.155
    # mesas rectas con bancas
    def mesa(x,y,k):
        newgrp()
        for i in range(3): box(x-.62,x+.62,y-.36+i*.24,y-.13+i*.24,.72,.8,col(PLK,.15),0,.012)
        for p in(-.5,.5):
            for q in(-.26,.26): beam((x+p,y+q,.05),(x+p,y+q,.72),.09,.09,col(WOOD))
        newgrp(); cyl(x,y,.8,.82,.09,.09,IRON,10); cyl(x,y,.82,.94,.03,.03,(.6,.55,.42),8); P[k]=(x,y,.94)
        for a,b in((-.38,-.14),(.36,.12)): cyl(x+a,y+b,.8,.97,.06,.06,col(PLK),10)
        for s in(-1,1): newgrp(); box(x-.6,x+.6,y+s*.68-.13,y+s*.68+.13,.4,.47,col(PLK),0,.012); [box(x+q-.05,x+q+.05,y+s*.68-.1,y+s*.68+.1,.05,.4,col(WOOD),0,.012) for q in(-.45,.45)]
    mesa(-5.0,-17.0,'c1');mesa(-2.4,-17.0,'c2');mesa(-10.1,-18.7,'c3');mesa(-7.8,-18.7,'c4')
interior_taberna()
# patio trasero: huerto, barriles, carreta, leña
newgrp()
for r in range(3):
    y=-10.2-r*.75; box(-9.6,-5.6,y-.22,y+.22,0,.12,col((.10,.06,.035)),.03,.05)
    for i in range(9): x=-9.3+i*.43; [add([Vector((x-.02,y,.1)),Vector((x+.02,y,.1)),Vector((x+U(-.16,.16),y+U(-.1,.1),U(.25,.38)))],[(0,1,2)],col((.10,.20,.06),.25),.3+r*.1) for _ in range(7)]
for i in range(8):
    newgrp(); x,y=-9.2+i*.5+U(-.1,.1),-10.2-(i%3)*.75; q=U(.12,.18); cyl(x,y,.1,.1+q,q*.85,q,(.62,.20,.03),10); cyl(x,y,.1+q,.1+q*1.7,q,q*.6,(.66,.22,.03),10); cyl(x,y,.1+q*1.7,.18+q*1.9,.02,.015,(.10,.16,.05),6)
barrel(-.6,-15.0);barrel(-.55,-15.8,.9);barrel(-.55,-19.6,.95);crate(-1.0,-13.6,.65);crate(-.25,-13.75,.5);crate(-12.5,-20.6,.6)
fence([(-10.2,-9.3),(-5.0,-9.3)]);fence([(9.9,-24.9),(12.9,-24.9)]);fence([(-12.6,-25.0),(4.2,-25.0)])
PS0=len(F)
for x,y,s_ in((-12.0,-12.2,.62),(-3.2,-11.6,.6),(-12.6,-14.2,1.0),(13.6,-13.4,1.0),(14.4,-16.0,1.1),(13.2,-20.6,1.15),(11.0,-22.8,1.05),(14.6,-24.0,1.2),(-13.6,-17.8,1.1),(-14.0,-22.0,1.0)): pine(x,y,s_)
PS1=len(F)
for x,y,r in((-11.0,-10.6,.35),(1.0,-12.0,.3),(12.9,-11.4,.35),(0.9,-19.2,.25),(10.6,-20.0,.4),(2.6,-22.0+3.2,.18)): rock(x,y,r)
def free2(x,y): return y<-8.4 and not(plaza(x,y) or calle(x,y) or (-11.6<x<-.9 and -20.9<y<-14) or (-4.7<x<-2.9 and -21.2<y<-20))
A0=len(F); newgrp()
for _ in range(6200):
    x,y=U(-13.5,15),U(-28,-8.4)
    if not free2(x,y) or (-9.8<x<-5.4 and -12.1<y<-9.8): continue
    if noise.noise(Vector((x*.6,y*.6,3)))<-.18 and random.random()<.85: continue
    p=random.random(); g=U(.7,1.35)
    for b in range(4):
        a=U(0,6.3); hh=U(.1,.27); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022
        add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
A1=len(F); newgrp()
for _ in range(420):
    x,y=U(-13,15),U(-28,-8.6)
    if free2(x,y) and noise.noise(Vector((x*.6,y*.6,3)))<-.05: r=U(.04,.11);prism([(x+r*U(.7,1)*math.cos(i),y+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
A2=len(F); grp[0]+=1
for gx in range(-34,38):
    for gy in range(-64,-17): x,y=gx/2,gy/2; add([Vector((x,y,-.03)),Vector((x+.5,y,-.03)),Vector((x+.5,y+.5,-.03)),Vector((x,y+.5,-.03))],[(0,1,2,3)],(.062,.078,.045),.5)
NI|=set(range(A0,A1))|set(range(A2,len(F)))

# ================= COLUMNA 2: DEPOT
random.seed(53); nD=len(WIN)
DX0,DX1,DY0,DY1,DHW=15.4,38.6,0.0,8.2,2.7; DR=2.9; DXM=27.0
newgrp(); pave(lambda x,y:x>16.2 and -5.35+.12*math.sin(x*2.1)+.1*math.sin(x*5.3+1)<y<-1.75+.12*math.sin(x*2.1),16.3,43,-5.9,-1.4)
newgrp(); pave(lambda x,y:24.2<x<29.8 and -1.95<y<-.1,24,30,-1.95,-.1,(.27,.255,.23),(.42,.55),(.5,.85),.0)
newgrp(); x=14.35; 
masonry(27.5,.62,plane((14.3,-6.75,0),(1,0,0),(0,0,1)),(),STONE,(.2,.3)); box(14.3,41.8,-6.73,-6.4,0,.6,(.05,.05,.055))
while x<41.8: w=U(.4,.7); box(x,x+w-.02,-6.9,-6.3,.6,.74+U(0,.03),col(STONE2,.16),.015,.04); x+=w
def deposito():
    hund=60 if MODO=='parche' else 0   # en el corte interior solo queda la base
    x0,x1,y0,y1,hw=DX0,DX1,DY0,DY1,DHW; w=x1-x0; d=y1-y0; dk=(.17,.125,.085); a,b=DXM-1.4,DXM+1.4
    newgrp()
    for p,q in((x0,a),(b,x1)): box(p+.02,q-.02,y0+.02,y0+.2,0,.84,dk); box(p+.02,q-.02,y0+.02,y0+.2,.88,hw,dk)
    box(a,b,y0+.02,y0+.2,2.25,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    # suelo de losas de 1 m, a la cuadricula
    for i in range(16,38):
        for j in range(0,8): box(i+.015,i+.985,j+.015+(.2 if j==0 else 0),j+.985,0,.05,col((.27,.235,.195) if (i+j)%2 else (.23,.20,.17),.12),.0,.02)
    for j in range(0,8): box(15.6,15.985,j+.2*(j==0),j+.985,0,.05,col((.23,.20,.17),.1),0,.02); box(38.015,38.4,j+.2*(j==0),j+.985,0,.05,col((.23,.20,.17),.1),0,.02)
    # alfombra del pasillo
    newgrp(); box(26.0,28.0,.2,7.0,.05,.07,(.20,.035,.03)); box(26.08,27.92,.28,6.92,.07,.078,(.40,.26,.08)); box(26.16,27.84,.36,6.84,.078,.086,(.23,.045,.035))
    # fachada
    wn=[x0+1.4+i*1.95 for i in range(5)]+[x1-1.4-i*1.95 for i in range(5)]
    newgrp(); masonry(w,hw,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),[(a-x0-.1,b-x0+.1,0,2.4)]+[(q-x0-.3,q-x0+.3,1.05,1.95) for q in wn],STONE,(.26,.38))
    masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1))); masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    for i in range(5):                                   # pilastras
        for q in(x0+.42+i*1.95,x1-.42-i*1.95):
            newgrp(); z=0;k=0
            while z<hw-.05: h=min(.42,hw-z); g=.2 if k%2 else .25; box(q-g,q+g,y0-.22,y0+.1,z+.01,z+h-.01,col(STONE2,.12),.008,.035); z+=h;k+=1
    for q in wn:
        newgrp(); box(q-.24,q+.24,y0-.03,y0+.02,1.05,1.95,(1,.50,.15),0,.004); WIN.append((q,y0-.1,1.5))
        for s in(-1,1): beam((q+s*.27,y0-.12,1.0),(q+s*.27,y0-.12,2.0),.09,.13,col(STONE2))
        box(q-.36,q+.36,y0-.2,y0-.02,.92,1.05,col(STONE2,.1),0,.03); box(q-.36,q+.36,y0-.2,y0-.02,1.95,2.1,col(STONE2,.1),0,.03)
        for s in(-.1,.1): beam((q+s,y0-.09,1.05),(q+s,y0-.09,1.95),.03,.03,IRON)
        beam((q-.24,y0-.09,1.5),(q+.24,y0-.09,1.5),.03,.03,IRON)
    # tejado grande de pizarra, cumbre a lo largo
    ym=(y0+y1)/2; sl=math.hypot(ym-y0,DR); uy=(ym-y0)/sl; uz=DR/sl; ex=.5
    newgrp(); shingles(w+.8,sl+ex,plane((x0-.4,y0-ex*uy,hw-ex*uz),(1,0,0),(0,uy,uz)),SLATE,.3,.03); shingles(w+.8,sl+ex,plane((x1+.4,y1+ex*uy,hw-ex*uz),(-1,0,0),(0,-uy,uz)),SLATE,.3,.03)
    for p in(x0,x1): prism([(0,0),(d,0),(d/2,DR)],-.03,.05,PLAST,plane((p,y1,hw),(0,-1,0),(0,0,1)) if p==x0 else plane((p,y0,hw),(0,1,0),(0,0,1)),0.0)
    beam((x0-.4,y0-ex*uy-.05,hw-ex*uz+.02),(x1+.4,y0-ex*uy-.05,hw-ex*uz+.02),.12,.18,col(WOOD))
    for s,p in((-1,x0-.44),(1,x1+.44)): beam((p,y0-ex*uy,hw-ex*uz+.05),(p,ym,hw+DR+.06),.1,.22,col(WOOD))
    newgrp(); q=x0-.45
    while q<x1+.4: l=U(.34,.46); box(q,q+l-.015,ym-.15,ym+.15,hw+DR-.02,hw+DR+.14,col((.065,.08,.12),.2),0,.04); q+=l
    # portico
    newgrp(); py=y0-1.25; pw=2.35; ph=2.75; pr=1.55
    for s in(-1,1):
        newgrp(); q=DXM+s*1.95; box(q-.3,q+.3,py-.3,py+.3,0,.3,col(STONE2),.01,.04)
        for k in range(4): box(q-.2,q+.2,py-.2,py+.2,.32+k*.55-hund,.3+(k+1)*.55-.015-hund,col(STONE2,.12),.006,.03)
        box(q-.28,q+.28,py-.28,py+.28,2.5-hund,2.72-hund,col(STONE2),.01,.04)
    newgrp(); beam((DXM-pw-.1,py-.05,ph+.03),(DXM+pw+.1,py-.05,ph+.03),.26,.26,col(WOOD))
    M=plane((DXM-pw,py-.02,ph+.1),(1,0,0),(0,0,1)); prism([(0,0),(2*pw,0),(pw,pr)],-.05,.05,PLAST,M,0.0)
    newgrp(); beam((DXM-pw*.62,py-.12,ph+.1+pr*.38),(DXM+pw*.62,py-.12,ph+.1+pr*.38),.13,.13,col(WOOD)) if 0 else None
    # emblema del cofre
    newgrp(); cz=ph+.32; box(DXM-.5,DXM+.5,py-.2,py-.07,cz,cz+.36,col(PLK),0,.015); box(DXM-.54,DXM+.54,py-.24,py-.07,cz+.38,cz+.66,col((.34,.19,.09)),0,.06)
    for s in(-.34,.34): box(DXM+s-.05,DXM+s+.05,py-.27,py-.07,cz-.01,cz+.67,(.55,.38,.10),0,.01)
    box(DXM-.1,DXM+.1,py-.3,py-.2,cz+.22,cz+.46,(.72,.50,.13),0,.02)
    sl2=math.hypot(pw,pr); ux=pw/sl2; u2=pr/sl2; e2=.4; dep=1.25+.45+1.8
    newgrp()
    for s in(-1,1):
        bx=DXM+s*(pw+e2*ux); bz=ph+.1-e2*u2
        if s<0: M=plane((bx,py-.4+dep,bz),(0,-1,0),(ux,0,u2))
        else: M=plane((bx,py-.4,bz),(0,1,0),(-ux,0,u2))
        shingles(dep,sl2+e2,M,SLATE,.27,.03); beam((bx,py-.45,bz+.02),(DXM,py-.45,ph+.1+pr+.05),.1,.24,col(WOOD))
    newgrp(); q=py-.5
    while q<py-.4+dep: box(DXM-.13,DXM+.13,q,q+.34,ph+pr+.1,ph+pr+.26,col((.065,.08,.12),.2),0,.05); q+=.36
    # estandartes
    for s in(-1,1):
        newgrp(); q=DXM+s*1.72; beam((q-.3,y0-.28,2.28),(q+.3,y0-.28,2.28),.05,.05,col(WOOD)) if 0 else None
    newgrp()
    for p in(a-.12,b+.12): beam((p,y0-.12,0),(p,y0-.12,2.32),.24,.24,col(WOOD))
    beam((a-.35,y0-.14,2.42),(b+.35,y0-.14,2.42),.28,.24,col(WOOD))
    for k in range(2): box(DXM-1.7+k*.12,DXM+1.7-k*.12,y0-.62+k*.3,y0-.02,0 if k==0 else .04,.04 if k==0 else .07,col(STONE2),.01,.02)
LOCK=[]
def casillero(cx,yf,alto,num):
    """cofre-locker: frente en yf, mira al sur; ocupa una casilla"""
    newgrp(); w=.44; d=.66; z0=.05
    box(cx-w-.06,cx+w+.06,yf-.02,yf+d+.04,z0,z0+.14,col(STONE2,.1),0,.03)
    for i in range(4): box(cx-w+i*w/2+.008,cx-w+(i+1)*w/2-.008,yf,yf+d,z0+.14,z0+.66,col(PLK,.14),0,.012)
    newgrp(); box(cx-w-.03,cx+w+.03,yf-.04,yf+d+.02,z0+.68,z0+.82,col((.36,.20,.095),.08),0,.02); box(cx-w+.02,cx+w-.02,yf+.05,yf+d-.05,z0+.82,z0+.94,col((.38,.21,.10),.08),0,.05)
    for s in(-.31,.31): box(cx+s-.045,cx+s+.045,yf-.06,yf+d+.03,z0+.14,z0+.84,col(IRON),0,.01); box(cx+s-.045,cx+s+.045,yf+.03,yf+d-.03,z0+.84,z0+.965,col(IRON),0,.02)
    box(cx-w-.035,cx+w+.035,yf-.055,yf,z0+.60,z0+.68,col(IRON),0,.01)
    box(cx-.10,cx+.10,yf-.10,yf-.05,z0+.46,z0+.72,(.68,.47,.12),0,.02); box(cx-.02,cx+.02,yf-.115,yf-.10,z0+.52,z0+.62,(.05,.03,.02),0,.003)
    # casilla: alfombrita roja con borde
    newgrp(); box(cx-.44,cx+.44,yf-.97,yf-.09,.05,.068,(.42,.27,.085),0,.006); box(cx-.38,cx+.38,yf-.91,yf-.15,.068,.076,(.26,.045,.035),0,.004)
    LOCK.append([cx,yf-.53])
def separador(x,yb,yf,alto):
    newgrp(); beam((x,yf,.05),(x,yf,alto),.13,.13,col(WOOD)); beam((x,yb,.05),(x,yb,alto),.13,.13,col(WOOD)); box(x-.05,x+.05,yf,yb,.3,alto-.1,col(PLK,.12),0,.015); box(x-.08,x+.08,yf-.08,yb+.08,alto-.1,alto,col(WOOD),0,.02)
def interior_deposito():
    IX=[16.5,18.5,20.5,22.5,24.5,29.5,31.5,33.5,35.5,37.5]
    for fila,(yf,alt) in enumerate(((7.05,1.0),(4.0,.86))):
        for k,cx in enumerate(IX): casillero(cx,yf,alt,fila*10+k+1)
        for q in(17.5,19.5,21.5,23.5,25.5,28.5,30.5,32.5,34.5,36.5): separador(q,yf+.62,yf-.55,alt)
        # mueble que une los cofres
        for p,q in((15.65,25.5),(28.5,38.35)):
            newgrp(); n=int((q-p)/1.0)
            box(p,q,yf+.70,yf+.86,.05,.78 if fila else 1.25,col(DWOOD,.05),0,.02)
            for i in range(n+1): 
                if p+i*1.0<q-.1: box(p+i*1.0+.01,min(q,p+(i+1)*1.0)-.01,yf+.66,yf+.90,(.78 if fila else 1.25),(.86 if fila else 1.33),col(WOOD,.15),0,.02)
    # antorchas de pared entre lockers del fondo
    for i,q in enumerate((17.5,21.5,25.5,28.5,32.5,36.5)):
        newgrp(); beam((q,7.98,1.5),(q,7.86,1.9),.06,.06,col(WOOD)); cyl(q,7.85,1.86,1.99,.06,.085,IRON,8); P['da%d'%i]=(q,7.85,1.97)
    for q in(19.5,23.5,30.5,34.5):                       # tapices
        newgrp(); beam((q-.42,7.9,2.35),(q+.42,7.9,2.35),.06,.06,col(WOOD)); prism([(-.34,0),(.34,0),(.34,-.7),(0,-.92),(-.34,-.7)],0,.03,(.24,.045,.035),plane((q,7.95,2.33),(1,0,0),(0,0,1)),.006); box(q-.14,q+.14,7.88,7.92,1.78,1.98,(.55,.38,.10),0,.01); box(q-.16,q+.16,7.88,7.92,2.0,2.1,(.62,.43,.12),0,.02)
    # mostrador del banquero al fondo del pasillo
    newgrp()
    for i in range(6): box(25.9+i*.37,25.9+(i+1)*.37-.012,6.55,6.62,.05,.92,col(PLK,.15),0,.012)
    box(25.88,28.12,6.62,7.1,.05,.92,col(WOOD)); newgrp(); box(25.75,28.25,6.45,7.2,.92,1.02,col((.36,.20,.095)),0,.025)
    for i in range(16): newgrp() if i%4==0 else None; q,r=26.2+U(0,.5),6.7+U(0,.32); cyl(q,r,1.02,1.05+U(.02,.12),.05,.05,(.72,.50,.13),10)
    newgrp(); box(27.35,27.75,6.62,6.95,1.02,1.09,col((.50,.44,.32)),0,.01); beam((27.05,6.8,1.02),(27.05,6.8,1.5),.035,.035,(.6,.42,.12)); beam((26.82,6.8,1.47),(27.28,6.8,1.47),.03,.03,(.6,.42,.12)); cyl(26.84,6.8,1.22,1.25,.11,.11,(.6,.42,.12),12); cyl(27.26,6.8,1.22,1.25,.11,.11,(.6,.42,.12),12)
    # buzon
    newgrp(); mx,my=24.6,.75; beam((mx,my,.05),(mx,my,.75),.14,.14,col(WOOD)); box(mx-.27,mx+.27,my-.2,my+.2,.72,1.12,(.24,.05,.04),0,.03); box(mx-.30,mx+.30,my-.23,my+.23,1.12,1.2,(.55,.38,.10),0,.03); box(mx-.17,mx+.17,my-.22,my-.2,.93,.98,(.03,.02,.02),0,.003); box(mx-.09,mx+.09,my-.222,my-.2,.79,.88,(.62,.43,.12),0,.004); P['buzon']=(mx,my,1)
    # mesas de intercambio: un jugador a cada lado
    for tx in(18.5,35.5):
        newgrp()
        for i in range(3): box(tx-.42+i*.28,tx-.42+(i+1)*.28-.012,1.05,2.0,.72,.80,col(PLK,.15),0,.012)
        for p in(-.34,.34):
            for q in(1.15,1.9): beam((tx+p,q,.05),(tx+p,q,.72),.1,.1,col(WOOD))
        newgrp(); box(tx-.3,tx+.3,1.2,1.85,.80,.812,(.07,.13,.22),0,.004); cyl(tx-.12,1.4,.81,.86,.05,.05,(.72,.50,.13),10); cyl(tx+.12,1.65,.81,.84,.05,.05,(.72,.50,.13),10)
        for s in(-1,1): newgrp(); box(tx+s*1.0-.44,tx+s*1.0+.44,1.08,1.96,.05,.068,(.42,.27,.085),0,.006); box(tx+s*1.0-.38,tx+s*1.0+.38,1.14,1.9,.068,.076,(.06,.12,.21),0,.004)
    for q in(15.95,38.05): newgrp(); box(q-.25,q+.25,.35,2.7,.05,.45,col(WOOD),0,.02); box(q-.28,q+.28,.32,2.73,.45,.52,col(PLK),0,.02)
deposito(); interior_deposito(); P['lock']=LOCK
P['db1']=brazier(24.05,-1.35);P['db2']=brazier(29.95,-1.35)
P['emb']=(DXM,-1.9,2.55);P['l4']=lamp(20.2,-1.15);P['l5']=lamp(34.2,-1.15,-1);P['l6']=lamp(39.6,-1.15,-1)
barrel(16.4,-.55);barrel(17.1,-.6,.9);crate(36.6,-.95,.65);crate(37.4,-.9,.5);crate(39.2,1.2,.7);barrel(39.6,2.6)
fence([(15.8,-6.0),(15.9,-6.0)]) if 0 else None
for x,y,s_ in((40.6,5.4,1.05),(41.8,2.6,1.1),(40.4,9.6,1.2),(16.6,10.9,1.1),(20.6,11.6,1.2),(25.2,11.4,1.15),(30.2,11.8,1.2),(35.2,11.2,1.15),(17.2,12.6,1.2)): pine(x,y,s_)
for x,y,r in((40.4,-.4,.3),(14.9,-.9,.3),(40.8,4.0,.34)): rock(x,y,r)
AF=len(F)
for i in range(9):
    for j in range(4): pine(17.4+i*3.05+U(-.7,.7)+(j%2)*1.4,-13.0-j*4.0+U(-.8,.8),U(1.0,1.3))
for i in range(12): rock(U(16,40),U(-24,-9),U(.2,.45))
AF2=len(F)
def free3(x,y): return x>14.6 and not(-5.75<y<-1.35 or (DX0-.3<x<DX1+.3 and -.2<y<9.2) or (24<x<30 and y>-2.1 and y<0) or -7.05<y<-6.2)
A3=len(F); newgrp()
for _ in range(9000):
    x,y=U(14.5,42),U(-28,11)
    if not free3(x,y) or (noise.noise(Vector((x*.6,y*.6,3)))<-.18 and random.random()<.85): continue
    p=random.random(); g=U(.7,1.35)
    for b in range(4):
        a=U(0,6.3); hh=U(.1,.27); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022
        add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
A4=len(F); newgrp()
for _ in range(500):
    x,y=U(14.6,42),U(-27,11)
    if free3(x,y) and noise.noise(Vector((x*.6,y*.6,3)))<-.05: r=U(.04,.11);prism([(x+r*U(.7,1)*math.cos(i),y+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
A5=len(F); grp[0]+=1
for gx in range(36,88):
    for gy in range(-64,30):
        x,y=gx/2,gy/2
        if y<-8.5 and x<19: continue
        add([Vector((x,y,-.03)),Vector((x+.5,y,-.03)),Vector((x+.5,y+.5,-.03)),Vector((x,y+.5,-.03))],[(0,1,2,3)],(.062,.078,.045),.5)
NI|=set(range(A3,A4))|set(range(A5,len(F)))

# ================= FILA 2, COLUMNA 2: TEMPLO Y TIENDA
def hundir(a,b,test):
    for i in range(a,b):
        n=len(F[i]); x=sum(Vx[j].x for j in F[i])/n; y=sum(Vx[j].y for j in F[i])/n
        if test(x,y):
            for j in F[i]:
                if Vx[j].z>-50: Vx[j]=Vector((Vx[j].x,Vx[j].y,Vx[j].z-60))
random.seed(71); nT=len(WIN)
XM=20.9; MX0,MX1,MY0,MY1,MHW,MR=16.4,25.4,-20.2,-13.7,3.3,3.0
SX0,SX1,SY0,SY1,SHW,SR=28.4,34.8,-20.2,-15.0,2.95,1.8; SD=32.9
hundir(AF,AF2,lambda x,y:True)
enst=lambda x,y:-24.55<y<-20.75
hundir(A0,A2,lambda x,y:x>8.7 and enst(x,y))
hundir(A3,A5,lambda x,y:y<-8 and (enst(x,y) or (MX0-.4<x<MX1+.4 and -21.2<y<MY1+.2) or (SX0-.3<x<SX1+.3 and -21.2<y<SY1+.2)))
hundir(PS0,PS1,lambda x,y:x>10 and y<-15 and not(12.6<x<13.6 and y>-15))
newgrp(); pave(lambda x,y:x>8.95 and -24.3+.12*math.sin(x*2.1)+.1*math.sin(x*5.3+1)<y<-21.0+.12*math.sin(x*2.1),9.0,43,-24.8,-20.7)
newgrp(); pave(lambda x,y:XM-1.9<x<XM+1.9 and -21.15<y<-20.72,XM-1.9,XM+1.9,-21.15,-20.7,(.27,.255,.23),(.4,.5),(.5,.85),.0)
newgrp(); pave(lambda x,y:SD-.8<x<SD+.8 and -21.15<y<-20.3,SD-.8,SD+.8,-21.15,-20.25,(.22,.21,.21),(.35,.45),(.4,.7),.0)
AMB=(1,.62,.20);RUB=(1,.16,.10);ORO=(.72,.50,.13)
def ojival(x,y,z0,z1,w,s=-1,marco=True):
    """ventana alta con punta; s=-1 mira al sur"""
    newgrp(); zc=z1-w*1.1; pts=[(-w,z0),(w,z0),(w,zc),(w*.72,zc+w*.62),(0,z1),(-w*.72,zc+w*.62),(-w,zc)]
    M=plane((x,y,0),(1,0,0),(0,0,1)); prism(pts,0,.02,AMB,M,.003)
    n=max(2,int((zc-z0)/.32))
    for k in range(n+1): z=z0+(zc-z0)*k/n; beam((x-w,y-.03,z),(x+w,y-.03,z),.035,.03,IRON)
    beam((x,y-.03,z0),(x,y-.03,z1),.035,.03,IRON)
    for k in range(n):
        if k%2==0:
            for q in(-1,1): z=z0+(zc-z0)*(k+.5)/n; prism([(q*w*.5+.10,z),(q*w*.5,z+.12),(q*w*.5-.10,z),(q*w*.5,z-.12)],.02,.03,RUB,M,.002)
    if marco:
        newgrp()
        for q in(-1,1): beam((x+q*(w+.06),y-.07,z0-.08),(x+q*(w+.06),y-.07,zc),.12,.16,col(STONE2)); beam((x+q*(w+.06),y-.07,zc),(x+q*w*.74,y-.07,zc+w*.7),.12,.16,col(STONE2)); beam((x+q*w*.76,y-.07,zc+w*.66),(x,y-.07,z1+.09),.12,.16,col(STONE2))
        box(x-w-.17,x+w+.17,y-.2,y+.02,z0-.16,z0-.02,col(STONE2),0,.03)
def cara(o,x,u,half,h,c):
    """cara triangular de tejas"""
    n=int(h/.27); r=h/n
    for k in range(n):
        w=half*(1-k/n)+.02; q=-w
        while q<w-.05:
            l=min(U(.2,.32),w-q); 
            if w-q-l<.1: l=w-q
            a,b=q,q+l-.012; q+=l; T=plane(o,x,u)@Matrix.Translation((0,k*r,0))@Matrix.Rotation(-.10,4,'X'); f=lambda v,m:v*(1-(r/h if m else 0))
            prism([(a,-.02),(b,-.02),(b*.97 if b>0 else b,r+.05),(a if a>0 else a*.97,r+.05)],.02,.07+U(0,.02),col((.10,.15,.07) if random.random()<.04 else SLATE,.3,.08),T,.015)
def templo():
    x0,x1,y0,y1,hw=MX0,MX1,MY0,MY1,MHW; w=x1-x0; d=y1-y0; dk=(.13,.115,.10); ty=y0-.55; TW=1.55; TZ=6.6; dr=.95
    newgrp()
    for a,b in((x0,XM-TW),(XM+TW,x1)): box(a+.02,b-.02,y0+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,y0+.02,y0+.2,.88,hw,dk)
    for s in(-1,1): a,b=sorted((XM+s*dr,XM+s*TW)); box(a+.02,b-.02,ty+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,ty+.02,y0+.2,.88,hw,dk)
    box(XM-dr,XM+dr,ty+.02,y0+.2,2.42,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    newgrp()
    for a in((x0),(XM+TW)):
        masonry(XM-TW-x0,hw,plane((a,y0+.02,0),(1,0,0),(0,0,1)),[((XM-TW-x0)/2-.36,(XM-TW-x0)/2+.36,1.05,2.75)],STONE2,(.24,.36))
    masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1))); masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    for a in(x0,XM+TW): ojival(a+(XM-TW-x0)/2,y0-.04,1.12,2.72,.29); WIN.append((a+(XM-TW-x0)/2,y0-.1,1.8))
    # contrafuertes
    for q in(x0+.18,x0+.18+.0*1,x1-.18):
        newgrp()
        for z,g,e in((0,.30,.42),(.62,.27,.36),(1.24,.27,.34),(1.86,.25,.28),(2.48,.25,.22)): box(q-g,q+g,y0-e,y0+.12,z+.01,z+.61,col(STONE,.12),.008,.04)
        prism([(0,0),(.3,0),(0,.3)],-.25,.25,col(STONE2),plane((q,y0+.05,3.08),(0,-1,0),(0,0,1)),.02)
    # fronton de piedra
    newgrp(); prism([(0,0),(w,0),(w/2,MR)],-.05,.04,dk,plane((x0,y0+.05,hw),(1,0,0),(0,0,1)),0.0); z=0
    while z<MR-.3:
        h=.29; ww=(w/2)*(1-(z+h)/MR)
        if ww>.3: masonry(2*ww,h,plane((XM-ww,y0+.02,hw+z),(1,0,0),(0,0,1)),(),STONE,(h,h))
        z+=h
    # tejado
    sl=math.hypot(w/2,MR); ux=(w/2)/sl; uz=MR/sl; ex=.4; oh=.38
    for s in(-1,1):
        newgrp(); bx=XM+s*(w/2+ex*ux); bz=hw-ex*uz
        M=plane((bx,y1+oh,bz),(0,-1,0),(ux,0,uz)) if s<0 else plane((bx,y0-oh+.2,bz),(0,1,0),(-ux,0,uz)); shingles(d+2*oh-.2,sl+ex,M,SLATE,.28,.05)
        beam((bx,y0-oh+.12,bz+.02),(XM,y0-oh+.12,hw+MR+.03),.16,.26,col(STONE2))
    newgrp(); y=y0+1.4
    while y<y1+oh-.1: l=U(.34,.46); box(XM-.15,XM+.15,y,min(y1+oh,y+l-.015),hw+MR-.02,hw+MR+.13,col((.065,.08,.12),.2),0,.04); y+=l
    # torre
    newgrp(); box(XM-TW+.02,XM+TW-.02,ty+.02,y0+1.7,hw,TZ,dk)
    arc=[(TW-1.0,TW+1.0,0,1.62),(TW-.95,TW+.95,1.62,2.02),(TW-.72,TW+.72,2.02,2.38)]
    masonry(2*TW,TZ,plane((XM-TW,ty+.02,0),(1,0,0),(0,0,1)),arc+[(TW-.72,TW+.72,3.2,4.65),(TW-.45,TW+.45,5.1,6.25)],STONE2,(.24,.36)); masonry(y0+1.7-ty,TZ-hw,plane((XM+TW-.02,ty,hw),(0,1,0),(0,0,1))); masonry(y0+1.7-ty,TZ-hw,plane((XM-TW+.02,y0+1.7,hw),(0,-1,0),(0,0,1)))
    for s in(-1,1):
        z=0;k=0; newgrp()
        while z<TZ-.1: h=min(.44,TZ-z); g=.2 if k%2 else .3; a,b=sorted((XM+s*(TW+.06),XM+s*(TW+.06-g))); box(a,b,ty-.17,ty+.2,z+.012,z+h-.012,col(STONE2,.13),.008,.04); z+=h;k+=1
    # arco de la puerta
    newgrp()
    for s in(-1,1):
        for k in range(4): box(*sorted((XM+s*.97,XM+s*1.24)),ty-.2,ty+.1,k*.37+.01,(k+1)*.37-.01,col((.33,.315,.29),.1),.006,.035)
    n=9
    for i in range(n):
        a,b=math.pi*i/n+.02,math.pi*(i+1)/n-.02; prism([(R_*math.cos(t),1.48+R_*math.sin(t)*.95) for R_,t in((.95,a),(1.26,a),(1.26,b),(.95,b))],0,.2,col((.33,.315,.29),.1),plane((XM,ty,0),(1,0,0),(0,0,1)),.03)
    # roseton
    newgrp(); M=plane((XM,ty-.02,3.93),(1,0,0),(0,0,1)); prism([(.66*math.cos(i*math.pi/12),.66*math.sin(i*math.pi/12)) for i in range(24)],0,.03,AMB,M,.003)
    for i in range(8): a=i*math.pi/4+math.pi/8; prism([(.42*math.cos(a)+.13*math.cos(t*math.pi/3),.42*math.sin(a)+.13*math.sin(t*math.pi/3)) for t in range(6)],.03,.04,RUB,M,.003)
    prism([(.15*math.cos(i*math.pi/5),.15*math.sin(i*math.pi/5)) for i in range(10)],.03,.045,RUB,M,.003)
    for i in range(8): a=i*math.pi/4; beam((XM+.16*math.cos(a),ty-.075,3.93+.16*math.sin(a)),(XM+.68*math.cos(a),ty-.075,3.93+.68*math.sin(a)),.045,.05,col(STONE2))
    newgrp()
    for i in range(16): a,b=i*math.pi/8+.015,(i+1)*math.pi/8-.015; prism([(R_*math.cos(t),R_*math.sin(t)) for R_,t in((.66,a),(.86,a),(.86,b),(.66,b))],-.02,.17,col((.33,.315,.29),.1),M,.025)
    WIN.append((XM,ty-.15,3.9))
    # campana
    newgrp(); box(XM-.45,XM+.45,ty-.03,ty+.02,5.1,6.2,(.025,.025,.03),0,.004)
    for s in(-1,1): beam((XM+s*.5,ty-.1,5.02),(XM+s*.5,ty-.1,5.85),.13,.2,col(STONE2)); beam((XM+s*.5,ty-.1,5.85),(XM,ty-.1,6.35),.13,.2,col(STONE2))
    box(XM-.62,XM+.62,ty-.24,ty+.02,4.94,5.06,col(STONE2),0,.03); beam((XM-.45,ty-.06,5.98),(XM+.45,ty-.06,5.98),.07,.07,col(WOOD))
    newgrp(); cyl(XM,ty-.1,5.38,5.5,.29,.24,(.62,.42,.11),14); cyl(XM,ty-.1,5.5,5.82,.24,.12,(.66,.45,.12),14); cyl(XM,ty-.1,5.82,5.92,.12,.05,(.62,.42,.11),14); cyl(XM,ty-.1,5.28,5.4,.06,.06,IRON,8)
    # cornisa y aguja
    newgrp(); box(XM-TW-.16,XM+TW+.16,ty-.2,y0+1.85,TZ-.02,TZ+.2,col(STONE2,.08),0,.05)
    A,B_=ty-.3,y0+1.95; ym=(A+B_)/2; hh=3.0; hx=TW+.26; hy=(B_-A)/2; newgrp()
    cara((XM,A,TZ+.2),(1,0,0),(0,hy,hh),hx,math.hypot(hy,hh),SLATE); newgrp(); cara((XM+hx,ym,TZ+.2),(0,1,0),(-hx,0,hh),hy,math.hypot(hx,hh),SLATE); newgrp(); cara((XM-hx,ym,TZ+.2),(0,-1,0),(hx,0,hh),hy,math.hypot(hx,hh),SLATE); newgrp(); cara((XM,B_,TZ+.2),(-1,0,0),(0,-hy,hh),hx,math.hypot(hy,hh),SLATE)
    add([Vector((XM-hx+.05,A+.05,TZ+.19)),Vector((XM+hx-.05,A+.05,TZ+.19)),Vector((XM+hx-.05,B_-.05,TZ+.19)),Vector((XM-hx+.05,B_-.05,TZ+.19)),Vector((XM,ym,TZ+hh+.1))],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],DWOOD)
    # remate: sol de la llama
    newgrp(); beam((XM,ym,TZ+hh+.1),(XM,ym,TZ+hh+.95),.07,.07,ORO); M=plane((XM,ym-.05,TZ+hh+1.05),(1,0,0),(0,0,1)); prism([(.17*math.cos(i*math.pi/6),.17*math.sin(i*math.pi/6)) for i in range(12)],0,.08,ORO,M,.02)
    for i in range(8): a=i*math.pi/4; prism([(.20*math.cos(a-.22),.20*math.sin(a-.22)),(.36*math.cos(a),.36*math.sin(a)),(.20*math.cos(a+.22),.20*math.sin(a+.22))],.01,.06,ORO,M,.008)
    # escalones
    newgrp()
    for k,(e,h) in enumerate(((.62,.05),(.32,.10))): box(XM-1.5+k*.2,XM+1.5-k*.2,ty-e,ty-.02,0,h,col((.30,.285,.26)),.01,.03)
B0=len(F); templo(); B1=len(F)
def losas(x0,x1,y0,y1,c1,c2):
    x=x0
    while x<x1-.05:
        X2=min(x1,math.floor(x+1.001)); y=y0
        while y<y1-.05: Y2=min(y1,math.floor(y+1.001)); box(x+.015,X2-.015,y+.015,Y2-.015,0,.05,col(c1 if (int(math.floor(x+.01))+int(math.floor(y+.01)))%2 else c2,.11),0,.02); y=Y2
        x=X2
def interior_templo():
    newgrp(); losas(MX0+.2,MX1-.2,MY0+.2,MY1-.2,(.27,.25,.225),(.20,.20,.205)); box(XM-.95,XM+.95,MY0-.55,MY0+.2,0,.05,col((.25,.235,.21)),0,.02)
    newgrp(); a,b=MY0-.35,-15.75; box(XM-.8,XM+.8,a,b,.05,.066,(.44,.29,.09),0,.006); box(XM-.72,XM+.72,a+.07,b-.07,.066,.074,(.025,.075,.24),0,.004)
    for s in(-1,1): box(XM+s*.62-.025,XM+s*.62+.025,a+.12,b-.12,.074,.080,(.44,.29,.09),0,.003)
    # circulo de renacer
    newgrp(); cx,cy=XM,-17.55; cyl(cx,cy,.074,.084,1.13,1.12,(.16,.17,.19),40)
    for R0,R1,n in((.98,1.10,24),(.62,.69,16)):
        newgrp()
        for i in range(n): p,q=i*2*math.pi/n+.02,(i+1)*2*math.pi/n-.02; prism([(cx+r_*math.cos(t),cy+r_*math.sin(t)) for r_,t in((R0,p),(R1,p),(R1,q),(R0,q))],.084,.094,ORO,Matrix(),.006)
    newgrp()
    for i in range(8):
        t=i*math.pi/4; prism([(cx+.60*math.cos(t-.16),cy+.60*math.sin(t-.16)),(cx+.97*math.cos(t),cy+.97*math.sin(t)),(cx+.60*math.cos(t+.16),cy+.60*math.sin(t+.16))],.084,.092,(.50,.34,.10),Matrix(),.006)
    prism([(cx+(.42 if i%2 else .17)*math.cos(i*math.pi/8),cy+(.42 if i%2 else .17)*math.sin(i*math.pi/8)) for i in range(16)],.084,.096,ORO,Matrix(),.006)
    P['renacer']=(cx,cy,.05)
    # tarima y altar
    newgrp(); box(XM-2.3,XM+2.3,-15.75,-13.92,.05,.16,col((.31,.295,.27),.05),0,.03); newgrp(); box(XM-1.7,XM+1.7,-15.4,-13.92,.16,.27,col((.33,.315,.285),.05),0,.03)
    newgrp(); cyl(XM,-14.72,.27,.42,.42,.36,col(STONE2),12); cyl(XM,-14.72,.42,.85,.2,.24,col(STONE2),12); newgrp(); cyl(XM,-14.72,.85,1.08,.30,.62,col((.34,.32,.29)),16); cyl(XM,-14.72,1.08,1.14,.64,.64,ORO,16); cyl(XM,-14.72,1.14,1.15,.55,.55,(1,.35,.06),16)
    for i in range(26): r=U(.04,.09); q=U(0,6.28); e=U(0,.48); X_,Y_=XM+e*math.cos(q),-14.72+e*math.sin(q); prism([(X_+r,Y_),(X_,Y_+r),(X_-r,Y_),(X_,Y_-r)],1.13,1.15+r*1.4,(1,.25,.03) if random.random()<.6 else (.03,.028,.03),Matrix(),.012)
    P['llama']=(XM,-14.95,1.18)
    # candelabros
    for i,s in enumerate((-1,1)):
        for k,(dx,yy) in enumerate(((1.35,-15.05),(3.75,-19.35))):
            newgrp(); X_=XM+s*dx; z0=.27 if k==0 else .05; cyl(X_,yy,z0,z0+.06,.17,.13,ORO,10); cyl(X_,yy,z0+.06,z0+1.02,.03,.03,ORO,8); cyl(X_,yy,z0+1.02,z0+1.08,.11,.13,ORO,10); cyl(X_,yy,z0+1.08,z0+1.24,.045,.045,(.6,.55,.42),8); P['v%d'%(i*2+k)]=(X_,yy,z0+1.24)
    # vitrales y columnas del fondo
    yb=MY1-.24
    for dx in(-3.45,-1.62,1.62,3.45): ojival(XM+dx,yb,1.25,3.0,.34)
    newgrp(); M=plane((XM,yb,2.45),(1,0,0),(0,0,1)); prism([(.34*math.cos(i*math.pi/8),.34*math.sin(i*math.pi/8)) for i in range(16)],0,.05,ORO,M,.02)
    for i in range(12): a=i*math.pi/6; prism([(.38*math.cos(a-.17),.38*math.sin(a-.17)),(.66*math.cos(a),.66*math.sin(a)),(.38*math.cos(a+.17),.38*math.sin(a+.17))],0,.04,ORO,M,.01)
    for dx in(-4.25,-2.55,2.55,4.25): newgrp(); box(XM+dx-.2,XM+dx+.2,yb-.28,yb+.02,.05,.35,col(STONE2),0,.03); box(XM+dx-.14,XM+dx+.14,yb-.21,yb+.02,.35,2.85,col(STONE2),0,.03); box(XM+dx-.2,XM+dx+.2,yb-.28,yb+.02,2.85,3.18,col(STONE2),0,.03)
    # guardianes de piedra
    for s in(-1,1):
        newgrp(); X_=XM+s*3.35; Y_=-14.7; g=(.36,.35,.335); box(X_-.42,X_+.42,Y_-.36,Y_+.36,.05,.42,col(STONE2),0,.04); newgrp(); cyl(X_,Y_,.42,1.25,.31,.2,g,10); cyl(X_,Y_,1.25,1.58,.23,.28,g,10); cyl(X_,Y_,1.58,1.68,.28,.1,g,10); cyl(X_,Y_,1.66,1.80,.12,.15,g,10); cyl(X_,Y_,1.80,1.98,.15,.05,g,10)
        newgrp(); beam((X_,Y_-.33,.44),(X_,Y_-.33,1.35),.075,.04,(.40,.40,.41)); beam((X_-.16,Y_-.33,1.2),(X_+.16,Y_-.33,1.2),.06,.06,g); [beam((X_+q*.27,Y_-.03,1.5),(X_+q*.05,Y_-.30,1.28),.11,.11,g) for q in(-1,1)]
    # bancas
    for s in(-1,1):
        for yy in(-19.25,-18.2,-17.15,-16.1):
            newgrp(); a,b=sorted((XM+s*1.45,XM+s*(3.35 if yy<-19 else 3.95)))
            for k in range(2): box(a,b,yy-.2+k*.2,yy-.01+k*.2,.42,.50,col(PLK,.12),0,.012)
            box(a,b,yy+.21,yy+.27,.48,.92,col(PLK,.1),0,.012); box(a-.02,b+.02,yy+.19,yy+.29,.90,.97,col(WOOD),0,.015)
            for q in(a+.12,b-.12): box(q-.05,q+.05,yy-.18,yy+.25,.05,.42,col(WOOD),0,.012)
    # estandartes laterales pegados al muro del fondo
    newgrp()
interior_templo(); B2=len(F)
def tienda():
    x0,x1,y0,y1,hw=SX0,SX1,SY0,SY1,SHW; w=x1-x0; d=y1-y0; dk=(.17,.125,.085); a,b=SD-.55,SD+.55; v0,v1=29.0,31.6
    newgrp()
    for p,q in((x0,a),(b,x1)): box(p+.02,q-.02,y0+.02,y0+.2,0,.84,dk); box(p+.02,q-.02,y0+.02,y0+.2,.88,hw,dk)
    box(a,b,y0+.02,y0+.2,2.0,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    masonry(w,.82,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),[(a-x0-.1,b-x0+.1,0,.9)]); masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1))); masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    newgrp()
    for p,q in((x0,a-.05),(b+.05,x1)): prism([(0,0),(q-p,0),(q-p,hw-.84),(0,hw-.84)],-.03,.05,PLAST,plane((p,y0-.02,.84),(1,0,0),(0,0,1)),0.0)
    prism([(0,0),(b-a+.1,0),(b-a+.1,hw-2.0),(0,hw-2.0)],-.03,.05,PLAST,plane((a-.05,y0-.02,2.0),(1,0,0),(0,0,1)),0.0)
    for p,q in((x0-.1,a-.08),(b+.08,x1+.1)): beam((p,y0-.12,.88),(q,y0-.12,.88),.15,.17,col(WOOD))
    beam((x0-.1,y0-.12,hw-.03),(x1+.1,y0-.12,hw-.03),.18,.2,col(WOOD))
    for x in(x0+.06,28.85,31.75,a-.1,b+.1,x1-.06): beam((x,y0-.11,.0 if x in(a-.1,b+.1) else .9),(x,y0-.11,hw-.1),.15,.15,col(WOOD))
    # escaparate con mercancia
    newgrp(); box(v0,v1,y0-.08,y0-.06,1.05,1.85,(1,.52,.17),0,.004); WIN.append(((v0+v1)/2-.6,y0-.14,1.45)); WIN.append(((v0+v1)/2+.6,y0-.14,1.45)); beam((v0-.1,y0-.15,1.88),(v1+.1,y0-.15,1.88),.1,.12,col(DWOOD))
    for i in range(5): x=v0+(v1-v0)*i/4; beam((x,y0-.12,1.05),(x,y0-.12,1.88),.05,.05,DWOOD)
    newgrp(); box(v0-.12,v1+.12,y0-.42,y0-.05,.95,1.04,col((.36,.20,.095)),0,.015)
    for i in range(8):
        newgrp(); x=v0+.2+i*.32; c_=random.choice([(.75,.12,.08),(.12,.25,.65),(.15,.45,.14),(.6,.35,.08)])
        if i%3==2: cyl(x,y0-.27,1.04,1.18,.1,.12,(.62,.20,.03),10); cyl(x,y0-.27,1.18,1.25,.12,.05,(.62,.20,.03),10)
        else: cyl(x,y0-.27,1.04,1.2,.085,.085,c_,10); cyl(x,y0-.27,1.2,1.25,.085,.03,c_,10); cyl(x,y0-.27,1.25,1.34,.03,.03,col((.3,.2,.1)),8)
    # toldo a rayas
    newgrp(); n=9; L=(a-.2-x0+.1)/n; M0=plane((x0-.1,y0-.62,2.42),(1,0,0),(0,.62,.34))
    for i in range(n): c_=(.36,.055,.04) if i%2==0 else (.56,.47,.34); prism(rect(i*L+.004,(i+1)*L-.004,0,.70),0,.03,col(c_,.06),M0,.006); prism([(i*L+.004,0),((i+1)*L-.004,0),((i+1)*L-.004,-.16),((i+.5)*L,-.26),(i*L+.004,-.16)],0,.03,col(c_,.06),plane((x0-.1,y0-.62,2.43),(1,0,0),(0,0,1)),.005)
    for x in(x0,a-.25): beam((x,y0-.12,1.75),(x,y0-.6,2.38),.07,.07,col(WOOD))
    for tx in(b+.42,): newgrp(); beam((tx,y0-.2,1.45),(tx,y0-.32,1.85),.06,.06,col(WOOD)); cyl(tx,y0-.33,1.82,1.95,.06,.085,IRON,8); P['t5']=(tx,y0-.33,1.93)
    # tejado, cumbre a lo largo
    ym=(y0+y1)/2; sl=math.hypot(ym-y0,SR); uy=(ym-y0)/sl; uz=SR/sl; ex=.35
    newgrp(); shingles(w+.8,sl+ex,plane((x0-.4,y0-ex*uy,hw-ex*uz),(1,0,0),(0,uy,uz)),(.105,.13,.10),.28,.05); shingles(w+.8,sl+ex,plane((x1+.4,y1+ex*uy,hw-ex*uz),(-1,0,0),(0,-uy,uz)),(.105,.13,.10),.28,.05)
    for p in(x0,x1): prism([(0,0),(d,0),(d/2,SR)],-.03,.05,PLAST,plane((p,y1,hw),(0,-1,0),(0,0,1)) if p==x0 else plane((p,y0,hw),(0,1,0),(0,0,1)),0.0)
    beam((x0-.4,y0-ex*uy-.05,hw-ex*uz+.02),(x1+.4,y0-ex*uy-.05,hw-ex*uz+.02),.11,.17,col(WOOD))
    for p in(x0-.44,x1+.44): beam((p,y0-ex*uy,hw-ex*uz+.05),(p,ym,hw+SR+.06),.1,.2,col(WOOD))
    newgrp(); q=x0-.45
    while q<x1+.4: l=U(.32,.44); box(q,q+l-.015,ym-.14,ym+.14,hw+SR-.02,hw+SR+.13,col((.07,.085,.065),.2),0,.04); q+=l
    # buhardilla con ventanita
    newgrp(); bx,by=30.2,y0+.75; bz=hw+.45; box(bx-.55,bx+.55,by,ym,bz,bz+.85,dk); prism([(-.6,0),(.6,0),(.6,.85),(0,1.4),(-.6,.85)],0,.06,PLAST,plane((bx,by,bz),(1,0,0),(0,0,1)),0.0)
    for s in(-1,1): beam((bx+s*.55,by-.1,bz),(bx+s*.55,by-.1,bz+.85),.11,.11,col(WOOD))
    box(bx-.24,bx+.24,by-.1,by-.08,bz+.2,bz+.75,(1,.50,.15),0,.004); WIN.append((bx,by-.14,bz+.5)); beam((bx,by-.13,bz+.2),(bx,by-.13,bz+.75),.04,.04,DWOOD); beam((bx-.24,by-.13,bz+.47),(bx+.24,by-.13,bz+.47),.04,.04,DWOOD)
    for z in(.16,.79): beam((bx-.3,by-.13,bz+z),(bx+.3,by-.13,bz+z),.07,.08,col(DWOOD))
    newgrp(); q=math.hypot(.75,.65)
    shingles(ym-by+.25,q+.05,plane((bx-.78,ym,bz+.72),(0,-1,0),(.75,0,.68)),(.105,.13,.10),.25,.05); shingles(ym-by+.25,q+.05,plane((bx+.78,by-.25,bz+.72),(0,1,0),(-.75,0,.68)),(.105,.13,.10),.25,.05)
    # chimenea
    newgrp(); cx,cy=33.7,ym+.35; zt=hw+SR+.5; box(cx-.3,cx+.3,cy-.3,cy+.3,hw,zt-.05,dk); masonry(.64,zt-hw,plane((cx-.32,cy-.3,hw),(1,0,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    for p,q,r,s in((-.44,.44,-.44,-.24),(-.44,.44,.24,.44),(-.44,-.24,-.24,.24),(.24,.44,-.24,.24)): box(cx+p,cx+q,cy+r,cy+s,zt-.05,zt+.14,col(STONE2,.12),.01,.03)
B3=len(F); tienda(); B4=len(F)
POT=[(.75,.12,.08),(.12,.25,.65),(.15,.45,.14),(.62,.40,.08),(.42,.14,.50)]
def interior_tienda():
    x0,x1,y0,y1=SX0,SX1,SY0,SY1; yb=y1-.2
    newgrp()
    for i in range(int((y1-y0)/.3)): box(x0+.2,x1-.2,y0+.2*(i==0)+i*.3,y0+.285+i*.3,0,.05,col(PLK,.22))
    newgrp(); rug(SD-.95,SD+.95,-19.6,-18.2)
    # mostrador
    newgrp(); a,b,c_=28.75,31.9,-17.75; box(a,b,c_,c_+.5,.05,.92,col(WOOD))
    for i in range(int((b-a)/.35)): box(a+i*.35,a+(i+1)*.35-.012,c_-.05,c_,.08,.9,col(PLK,.16),0,.012)
    newgrp(); box(a-.05,b+.12,c_-.14,c_+.56,.92,1.02,col((.36,.20,.095)),0,.022)
    newgrp(); cyl(29.25,c_+.2,1.02,1.04,.09,.09,IRON,10); cyl(29.25,c_+.2,1.04,1.17,.03,.03,(.6,.55,.42),8); P['c5']=(29.25,c_+.2,1.17)
    newgrp(); box(29.6,30.05,c_+.05,c_+.35,1.02,1.08,col((.50,.44,.32)),0,.01)
    for i in range(9): q,r=30.5+U(0,.35),c_+.1+U(0,.25); cyl(q,r,1.02,1.05+U(.01,.08),.045,.045,ORO,10)
    for i,x in enumerate((31.2,31.45,31.7)): newgrp(); cyl(x,c_+.2,1.02,1.17,.08,.08,POT[i],10); cyl(x,c_+.2,1.17,1.21,.08,.03,POT[i],10); cyl(x,c_+.2,1.21,1.3,.028,.028,col((.3,.2,.1)),8)
    # estantes del fondo
    for x in(28.75,30.35):
        newgrp(); box(x,x+1.5,yb-.42,yb-.02,.05,2.05,col(DWOOD))
        for k,z in enumerate((.14,.62,1.10,1.58)):
            box(x+.07,x+1.43,yb-.44,yb-.42,z,z+.40,(.05,.03,.025),0,.004); box(x,x+1.5,yb-.52,yb-.40,z-.05,z,col(WOOD),0,.008); q=x+.14
            while q<x+1.36: newgrp(); r=U(.05,.07); g=random.choice(POT); cyl(q,yb-.48,z,z+.16,r,r,g,8); cyl(q,yb-.48,z+.16,z+.2,r,.02,g,8); cyl(q,yb-.48,z+.2,z+.28,.022,.022,col((.3,.2,.1)),6); q+=.175
    # armas y escudos en la pared
    newgrp(); box(32.15,34.45,yb-.08,yb-.02,.95,2.15,col(DWOOD,.05),0,.02)
    for i,x in enumerate((32.4,32.75)): newgrp(); beam((x,yb-.14,1.1),(x,yb-.14,1.85),.085,.03,STEEL); beam((x-.14,yb-.14,1.85),(x+.14,yb-.14,1.85),.05,.05,ORO); beam((x,yb-.14,1.85),(x,yb-.14,2.05),.045,.045,col(WOOD))
    newgrp(); M=plane((33.3,yb-.1,1.55),(1,0,0),(0,0,1)); prism([(.33*math.cos(i*math.pi/8),.33*math.sin(i*math.pi/8)) for i in range(16)],0,.07,IRON,M,.02); prism([(.28*math.cos(i*math.pi/8),.28*math.sin(i*math.pi/8)) for i in range(16)],.05,.09,(.24,.05,.04),M,.02); prism([(.09*math.cos(i*math.pi/4),.09*math.sin(i*math.pi/4)) for i in range(8)],.09,.15,STEEL,M,.03)
    newgrp(); x=34.05; beam((x,yb-.14,1.05),(x,yb-.14,2.08),.05,.05,col(WOOD)); prism([(-.02,0),(-.30,.13),(-.27,-.22),(-.02,-.1)],0,.05,STEEL,plane((x,yb-.14,1.9),(1,0,0),(0,0,1)),.012); prism([(.02,0),(.30,.13),(.27,-.22),(.02,-.1)],0,.05,STEEL,plane((x,yb-.14,1.9),(1,0,0),(0,0,1)),.012)
    # maniqui con armadura
    newgrp(); x,y=34.1,-16.35; cyl(x,y,.05,.12,.26,.24,col(WOOD),10); cyl(x,y,.12,.8,.04,.04,col(WOOD),8); newgrp(); cyl(x,y,.72,1.0,.2,.25,(.24,.27,.31),10); cyl(x,y,1.0,1.36,.25,.29,(.27,.30,.345),10); cyl(x,y,1.36,1.44,.28,.1,(.24,.27,.31),10); [cyl(x+s*.3,y,1.2,1.42,.13,.1,(.27,.30,.345),8) for s in(-1,1)]; newgrp(); cyl(x,y,1.48,1.68,.14,.15,(.27,.30,.345),10); cyl(x,y,1.68,1.8,.15,.05,(.27,.30,.345),10); box(x-.1,x+.1,y-.16,y-.13,1.55,1.59,(.03,.03,.03),0,.003)
    # cajones de fruta y barril de flechas
    for i,x in enumerate((29.05,29.85)):
        newgrp(); box(x-.35,x+.35,-19.75,-19.2,.05,.42,col(PLK),0,.015); box(x-.31,x+.31,-19.71,-19.24,.40,.43,(.06,.04,.03),0,.004)
        for k in range(12): q,r=x-.24+(k%4)*.16,-19.62+(k//4)*.15; g=((.55,.09,.05),(.62,.24,.04))[i]; cyl(q,r,.42,.5,.07,.08,g,8); cyl(q,r,.5,.55,.08,.03,g,8)
    newgrp(); barrel(34.2,-18.9,.72)
    for i in range(9): q=U(0,6.28); X_,Y_=34.2+.14*math.cos(q),-18.9+.14*math.sin(q); beam((X_,Y_,.5),(X_+.06*math.cos(q),Y_,1.0+U(0,.12)),.022,.022,col(PLK)); box(X_+.06*math.cos(q)-.03,X_+.06*math.cos(q)+.03,Y_-.01,Y_+.01,.92,1.04,(.36,.055,.04),0,.002)
    newgrp(); crate(34.15,-19.6,.5)
interior_tienda(); B5=len(F)
# letrero de la pocion
newgrp(); sx,sy=35.55,-20.55; beam((sx,sy,0),(sx,sy,2.45),.15,.15,col(WOOD)); beam((sx-.08,sy,2.25),(sx+1.1,sy,2.25),.11,.11,col(WOOD)); beam((sx+.05,sy,1.85),(sx+.42,sy,2.22),.08,.08,col(WOOD)); box(sx-.2,sx+.2,sy-.2,sy+.2,0,.14,col(STONE2),.03,.04)
newgrp()
for a in(.38,.92): beam((sx+a,sy,2.02),(sx+a,sy,2.22),.02,.02,IRON)
for i in range(3): box(sx+.22,sx+1.08,sy-.045,sy+.03,1.36+i*.22,1.57+i*.22,col(PLK,.12),.006,.012)
newgrp(); M=plane((sx+.65,sy-.045,1.62),(1,0,0),(0,0,1)); prism([(.17*math.cos(i*math.pi/6),.17*math.sin(i*math.pi/6)-.06) for i in range(12)],0,.05,(.62,.09,.06),M,.015); box(sx+.59,sx+.71,sy-.10,sy-.045,1.70,1.84,(.45,.48,.48),0,.008); box(sx+.575,sx+.725,sy-.11,sy-.045,1.84,1.91,col(PLK),0,.008)
P['b5']=brazier(XM-2.35,-20.95);P['b6']=brazier(XM+2.35,-20.95)
P['l7']=lamp(15.55,-20.7);P['l8']=lamp(26.75,-20.75);P['l9']=lamp(38.6,-20.7,-1)
fence([(13.0,-24.95),(40.9,-24.95)]);fence([(25.95,-14.6),(28.1,-14.6)])
for x,y,s_ in((26.95,-13.4,.8),(37.3,-14.2,1.15),(39.6,-12.4,1.1),(40.6,-15.9,1.15),(38.4,-17.4,1.05),(36.6,-11.6,1.0),(33.2,-11.6,.95),(30.2,-11.9,.9),(41.3,-19.3,1.0)): pine(x,y,s_)
for x,y,r in((26.4,-18.6,.3),(27.5,-17.0,.36),(36.6,-19.0,.32),(39.9,-20.3,.25),(16.0,-12.6,.3),(35.6,-16.2,.3)): rock(x,y,r)
barrel(27.75,-19.6);barrel(27.7,-18.85,.9);crate(35.7,-19.3,.6)
# jardineras del templo
for a,b in((16.9,18.5),(23.3,24.9)):
    newgrp(); box(a,b,-20.95,-20.62,0,.24,col(STONE2),0,.03); box(a+.05,b-.05,-20.9,-20.67,.2,.26,(.06,.04,.03),0,.01); newgrp()
    for i in range(34):
        x,y=U(a+.08,b-.08),U(-20.88,-20.69); h=U(.12,.26); add([Vector((x-.05,y,.25)),Vector((x+.05,y,.25)),Vector((x+U(-.06,.06),y,.25+h))],[(0,1,2)],col((.08,.17,.06),.2)); 
        if i%3==0: cyl(x,y,.25+h,.31+h,.045,.03,random.choice([(.50,.42,.34),(.45,.07,.05)]),6)
"""FIN N4"""

# ================= FILA 3: CASAS, CEMENTERIO, MURALLA SUR
random.seed(97); nS=len(WIN); newgrp()
YS0,YS1=-38.2,-35.2; GXc=7.0; WY=-43.0
CAS={'A':(-11.2,-6.4,-34.6,-30.6,2.4,2.0,-9.6,'y',SLATE),'B':(-3.4,1.6,-34.6,-30.6,2.4,1.9,.45,'x',TEJA),'C':(9.7,13.4,-34.6,-30.6,2.4,1.8,11.0,'y',(.115,.12,.085))}
CR=(28.9,34.1,-33.8,-30.5,2.5,1.45)
on=lambda x:.12*math.sin(x*2.1)+.1*math.sin(x*5.3+1)
def via(x,y): return (YS0+on(x)<y<YS1+on(x) and x<17.6) or (5.1+on(y)<x<8.9+on(y) and y<-24)
def senda(x,y): return (17.3<x<32.8 and -37.55+on(x)*1.6<y<-35.9+on(x)*1.3) or (30.35+on(y)<x<32.65+on(y) and -36.5<y<-33.9)
def casa_en(x,y): return any(a-.3<x<b+.3 and c-.75<y<d+.2 for a,b,c,d,*_ in CAS.values()) or (CR[0]-.3<x<CR[1]+.3 and CR[2]-.6<y<CR[3]+.2)
N5=len(F)
hundir(0,len(F),lambda x,y:y<-28.6 and x<16)      # suelo y hierba viejos de abajo
hundir(A3,A5,lambda x,y:y<-26.6)
newgrp(); pave(lambda x,y:via(x,y),-14,18,-46,-28.4)
N6P=len(F)
newgrp(); pave(lambda x,y:senda(x,y) and random.random()>.12,17.4,33,-38,-33.9,(.19,.20,.20),(.35,.5),(.35,.7),-.015)
for a,b,c,d,h,r,dx,*_ in CAS.values(): newgrp(); pave(lambda x,y:dx-.75<x<dx+.75,dx-.75,dx+.75,YS1+.05,c-.1,(.22,.21,.21),(.3,.42),(.35,.6),0)
def vent(x,y0,z0=1.05,z1=1.72,w=.3,luz=True):
    newgrp(); box(x-w,x+w,y0-.09,y0-.07,z0,z1,(1,.50,.15) if luz else (.03,.045,.07),0,.004); 
    if luz: WIN.append((x,y0-.14,(z0+z1)/2))
    for s in(-1,1): beam((x+s*(w+.02),y0-.15,z0-.05),(x+s*(w+.02),y0-.15,z1+.05),.08,.11,col(DWOOD))
    for z in(z0-.03,z1+.03): beam((x-w-.08,y0-.15,z),(x+w+.08,y0-.15,z),.09,.12,col(DWOOD))
    beam((x,y0-.13,z0),(x,y0-.13,z1),.04,.04,DWOOD); beam((x-w,y0-.13,(z0+z1)/2),(x+w,y0-.13,(z0+z1)/2),.04,.04,DWOOD)
def casa(k,vs,ch):
    x0,x1,y0,y1,hw,ri,dx,eje,tj=CAS[k]; w=x1-x0; d=y1-y0; xm=(x0+x1)/2; ym=(y0+y1)/2; a,b=dx-.55,dx+.55; dk=(.17,.125,.085)
    newgrp()
    for p,q in((x0,a),(b,x1)): box(p+.02,q-.02,y0+.02,y0+.2,0,.84,dk); box(p+.02,q-.02,y0+.02,y0+.2,.88,hw,dk)
    box(a,b,y0+.02,y0+.2,1.95,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    masonry(w,.82,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),[(a-x0-.1,b-x0+.1,0,.9)]); masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1))); masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    newgrp()
    for p,q in((x0,a-.05),(b+.05,x1)): prism([(0,0),(q-p,0),(q-p,hw-.84),(0,hw-.84)],-.03,.05,PLAST,plane((p,y0-.02,.84),(1,0,0),(0,0,1)),0.0); beam((p-.05,y0-.12,.88),(q+.05,y0-.12,.88),.15,.17,col(WOOD))
    prism([(0,0),(b-a+.1,0),(b-a+.1,hw-1.95),(0,hw-1.95)],-.03,.05,PLAST,plane((a-.05,y0-.02,1.95),(1,0,0),(0,0,1)),0.0)
    beam((x0-.14,y0-.12,hw),(x1+.14,y0-.12,hw),.2,.22,col(WOOD)); beam((a-.12,y0-.14,1.98),(b+.12,y0-.14,1.98),.14,.17,col(WOOD))
    for x in(x0+.07,a-.1,b+.1,x1-.07): beam((x,y0-.11,0 if x in(a-.1,b+.1) else .9),(x,y0-.11,hw-.08),.16,.15,col(WOOD))
    for v in vs: vent(v,y0)
    if eje=='y':
        newgrp(); prism([(0,0),(w,0),(w/2,ri)],-.05,.05,PLAST,plane((x0,y0-.02,hw),(1,0,0),(0,0,1)),0.0); beam((xm,y0-.12,hw),(xm,y0-.12,hw+ri-.1),.14,.16,col(WOOD)); beam((x0+w*.2,y0-.11,hw+ri*.38),(x1-w*.2,y0-.11,hw+ri*.38),.14,.14,col(WOOD))
        for s in(-1,1): beam((xm+s*w*.3,y0-.1,hw+.05),(xm+s*.06,y0-.1,hw+ri*.36),.11,.11,col(WOOD))
        oh=.36; sl=math.hypot(w/2,ri); ux=(w/2)/sl; uz=ri/sl; ex=.36
        for s in(-1,1):
            newgrp(); bx=xm+s*(w/2+ex*ux); bz=hw-ex*uz; shingles(d+2*oh,sl+ex,plane((bx,y1+oh,bz),(0,-1,0),(ux,0,uz)) if s<0 else plane((bx,y0-oh,bz),(0,1,0),(-ux,0,uz)),tj); beam((bx,y0-oh-.05,bz+.02),(xm,y0-oh-.05,hw+ri+.03),.1,.22,col(WOOD))
        newgrp(); y=y0-oh-.1
        while y<y1+oh-.05: l=U(.3,.42); box(xm-.13,xm+.13,y,min(y1+oh,y+l-.015),hw+ri-.02,hw+ri+.11,col(tuple(v*.7 for v in tj),.2),0,.04); y+=l
    else:
        sl=math.hypot(ym-y0,ri); uy=(ym-y0)/sl; uz=ri/sl; ex=.35
        newgrp(); shingles(w+.8,sl+ex,plane((x0-.4,y0-ex*uy,hw-ex*uz),(1,0,0),(0,uy,uz)),tj); shingles(w+.8,sl+ex,plane((x1+.4,y1+ex*uy,hw-ex*uz),(-1,0,0),(0,-uy,uz)),tj)
        for p in(x0,x1): prism([(0,0),(d,0),(d/2,ri)],-.03,.05,PLAST,plane((p,y1,hw),(0,-1,0),(0,0,1)) if p==x0 else plane((p,y0,hw),(0,1,0),(0,0,1)),0.0)
        beam((x0-.4,y0-ex*uy-.05,hw-ex*uz+.02),(x1+.4,y0-ex*uy-.05,hw-ex*uz+.02),.1,.16,col(WOOD))
        for p in(x0-.44,x1+.44): beam((p,y0-ex*uy,hw-ex*uz+.05),(p,ym,hw+ri+.06),.1,.2,col(WOOD))
        newgrp(); q=x0-.45
        while q<x1+.4: l=U(.32,.44); box(q,q+l-.015,ym-.14,ym+.14,hw+ri-.02,hw+ri+.13,col(tuple(v*.7 for v in tj),.2),0,.04); q+=l
    cx,cy=ch; newgrp(); zt=hw+ri+.35; box(cx-.28,cx+.28,cy-.28,cy+.28,hw,zt-.05,dk); masonry(.6,zt-hw,plane((cx-.3,cy-.28,hw),(1,0,0),(0,0,1)),(),STONE2,(.18,.26),.06)
    for p,q,r,s in((-.42,.42,-.42,-.22),(-.42,.42,.22,.42),(-.42,-.22,-.22,.22),(.22,.42,-.22,.22)): box(cx+p,cx+q,cy+r,cy+s,zt-.05,zt+.13,col(STONE2,.12),.01,.03)
    # antorcha
    tx=b+.45 if k!='B' else a-.45; newgrp(); beam((tx,y0-.2,1.5),(tx,y0-.32,1.9),.06,.06,col(WOOD)); cyl(tx,y0-.33,1.87,2.0,.06,.085,IRON,8); P['e'+k]=(tx,y0-.33,1.98)
RG={}
i0=len(F); casa('A',(-10.72,-7.6,-6.95) if 0 else (-10.65,-7.35),(-7.3,-31.9)); RG['A']=(i0,len(F))
i0=len(F); casa('B',(-2.75,-1.75),(-2.3,-32.0)); RG['B']=(i0,len(F))
i0=len(F); casa('C',(12.75,),(12.6,-31.8)); RG['C']=(i0,len(F))
# ---------- muebles
def piso(x0,x1,y0,y1):
    newgrp(); n=int((y1-y0)/.3)
    for i in range(n+1): box(x0+.2,x1-.2,max(y0,y0+i*.3),min(y1-.2,y0+.285+i*.3),0,.05,col(PLK,.22)) if y0+i*.3<y1-.25 else None
def cama(x,y,c,w=.95,l=1.9):
    newgrp(); a,b,c_,d_=x,x+w,y-l,y; box(a,b,c_,d_,.1,.34,col(WOOD)); box(a-.03,b+.03,d_-.02,d_+.08,.05,1.0,col(WOOD)); box(a-.03,b+.03,c_-.08,c_,.05,.55,col(WOOD)); box(a+.05,b-.05,c_+.05,d_-.03,.34,.48,(.42,.38,.30)); box(a+.02,b-.02,c_+.03,d_-.58,.42,.53,c); box(a+.02,b-.02,d_-.72,d_-.58,.43,.55,(.46,.42,.34)); box(a+.14,b-.14,d_-.44,d_-.08,.48,.6,(.5,.47,.4))
def mesa4(x,y,k,w=.55,d=.38):
    newgrp()
    for i in range(3): box(x-w,x+w,y-d+i*d*2/3,y-d+(i+1)*d*2/3-.01,.70,.78,col(PLK,.15),0,.012)
    for p in(-w+.1,w-.1):
        for q in(-d+.1,d-.1): beam((x+p,y+q,.05),(x+p,y+q,.7),.09,.09,col(WOOD))
    newgrp(); cyl(x,y,.78,.80,.09,.09,IRON,10); cyl(x,y,.80,.93,.03,.03,(.6,.55,.42),8); P[k]=(x,y,.93)
def silla(x,y): newgrp(); cyl(x,y,.05,.40,.06,.06,col(DWOOD),8); cyl(x,y,.40,.48,.19,.19,col(PLK),12)
def hogar(x,yb,k):
    newgrp(); box(x-.72,x+.72,yb-.55,yb,.05,.2,col(STONE2)); masonry(1.5,1.75,plane((x-.75,yb-.40,0),(1,0,0),(0,0,1)),[(.38,1.12,.2,.98)],STONE2,(.2,.3)); box(x-.38,x+.38,yb-.38,yb-.34,.2,.98,(.03,.02,.02)); beam((x-.85,yb-.48,1.08),(x+.85,yb-.48,1.08),.16,.19,col(WOOD))
    for i in range(20): p,q=x+U(-.3,.3),yb-U(.34,.48); r=U(.03,.065); prism([(p+r,q),(p,q+r),(p-r,q),(p,q-r)],.2,.2+r*1.5,(1,.25,.03) if random.random()<.5 else (.03,.028,.03),Matrix(),.012)
    P[k]=(x,yb-.53,.24)
def cofre(x,y): newgrp(); box(x-.36,x+.36,y-.22,y+.22,.05,.38,col(PLK)); box(x-.39,x+.39,y-.25,y+.25,.38,.52,col((.36,.20,.095)),0,.05); [box(x+s-.035,x+s+.035,y-.27,y+.26,.05,.53,IRON,0,.01) for s in(-.24,.24)]; box(x-.07,x+.07,y-.29,y-.25,.28,.44,ORO,0,.01)
def estante(x,yb,w,zs,quien):
    newgrp(); zt=zs[-1]+.42; box(x,x+w,yb-.36,yb-.02,.05,zt,col(DWOOD))
    for z in zs:
        box(x+.06,x+w-.06,yb-.38,yb-.36,z,z+.38,(.05,.03,.025),0,.004); box(x,x+w,yb-.46,yb-.34,z-.05,z,col(WOOD),0,.008); q=x+.10
        while q<x+w-.16:
            newgrp() if random.random()<.4 else None
            if quien=='libros': g=U(.07,.12); box(q,q+g,yb-.45,yb-.37,z,z+U(.2,.32),col(random.choice([(.25,.06,.05),(.08,.15,.2),(.12,.18,.08),(.35,.24,.09)])),0,.008); q+=g+U(.01,.05)
            else: g=random.choice(POT if quien=='frascos' else [(.46,.38,.27),(.30,.17,.085),(.34,.33,.31)]); r=U(.05,.07); cyl(q+.05,yb-.42,z,z+.15,r,r,g,8); cyl(q+.05,yb-.42,z+.15,z+.2,r,.03,g,8); q+=U(.15,.21)
def alf(x,y,w,d,c): newgrp(); box(x-w,x+w,y-d,y+d,.05,.066,(.42,.28,.09),0,.006); box(x-w+.08,x+w-.08,y-d+.08,y+d-.08,.066,.074,c,0,.004)
# casa A: familia
x0,x1,y0,y1=CAS['A'][:4]; yb=y1-.2; piso(x0,x1,y0,y1); alf(-9.6,-33.75,.75,.5,(.24,.05,.04))
cama(-10.9,yb-.05,(.10,.15,.24)); cama(-9.75,yb-.05,(.26,.07,.05),.75,1.6); hogar(-8.0,yb,'hA'); estante(-7.12,yb,.55,(.14,.62,1.10),'loza'); mesa4(-7.45,-32.9,'cA'); silla(-8.25,-32.95); silla(-6.85+.0,-33.55); silla(-7.6,-33.6); cofre(-10.5,-33.95)
newgrp(); prism([(-.12,0),(.12,0),(.12,.3),(-.12,.3)],0,.04,(.5,.4,.25),plane((-8.0,yb-.42,1.42),(1,0,0),(0,0,1)),.01)
# casa B: cazador
x0,x1,y0,y1=CAS['B'][:4]; yb=y1-.2; piso(x0,x1,y0,y1); hogar(-2.3,yb,'hB'); cama(.35,yb-.05,(.14,.17,.09),.95,1.85)
newgrp(); prism([(math.cos(t*math.pi/9)*(.72+.16*(t%3==0)),math.sin(t*math.pi/9)*(.42+.14*(t%3==0))) for t in range(18)],.05,.075,(.23,.135,.07),Matrix.Translation((-1.2,-33.4,0)),.02); prism([(math.cos(t*math.pi/7)*.42,math.sin(t*math.pi/7)*.24) for t in range(14)],.075,.082,(.32,.21,.12),Matrix.Translation((-1.2,-33.4,0)),.006)
newgrp(); box(-1.35,.15,yb-.07,yb-.02,1.0,2.1,col(DWOOD),0,.02)
for s in range(8): a_=-1.05+s*.30; b_=a_+.30; X_=-.95; beam((X_-.24*math.cos(a_),yb-.13,1.55+.44*math.sin(a_)),(X_-.24*math.cos(b_),yb-.13,1.55+.44*math.sin(b_)),.045,.045,(.34,.19,.09))
beam((-1.07,yb-.12,1.17),(-1.07,yb-.12,1.93),.012,.012,(.6,.55,.45))
newgrp(); box(-.62,.05,yb-.16,yb-.07,1.28,1.36,col(WOOD),0,.01); [beam((q,yb-.13,1.36),(q,yb-.13,1.9),.022,.022,col(PLK)) for q in(-.52,-.40,-.28,-.16,-.04)]; [box(q-.035,q+.035,yb-.14,yb-.12,1.80,1.92,(.36,.055,.04),0,.002) for q in(-.52,-.40,-.28,-.16,-.04)]
mesa4(-2.6,-32.7,'cB',.5,.36); silla(-2.6,-33.35); silla(-1.85,-32.7); newgrp(); beam((-2.95,-32.55,.80),(-2.70,-32.8,.80),.05,.02,STEEL); cofre(1.05,-33.6); newgrp(); barrel(-2.95,-34.0,.62)
newgrp(); M=plane((-2.3,yb-.42,1.5),(1,0,0),(0,0,1)); prism([(-.13,0),(.13,0),(.10,.22),(-.10,.22)],0,.12,(.28,.17,.09),M,.03); [beam((-2.3+s*.06,yb-.52,1.70),(-2.3+s*.30,yb-.50,1.95),.035,.035,(.52,.46,.36)) for s in(-1,1)]; [beam((-2.3+s*.2,yb-.51,1.84),(-2.3+s*.20,yb-.50,2.02),.03,.03,(.52,.46,.36)) for s in(-1,1)]
# casa C: herbolaria
x0,x1,y0,y1=CAS['C'][:4]; yb=y1-.2; piso(x0,x1,y0,y1); alf(11.0,-33.8,.7,.42,(.07,.15,.09)); estante(9.95,yb,1.15,(.14,.62,1.10,1.58),'frascos'); estante(11.2,yb,.75,(.14,.62,1.10,1.58),'libros'); cama(12.2,yb-.05,(.20,.09,.22),.9,1.75)
newgrp(); cx_,cy_=10.45,-32.35; cyl(cx_,cy_,.05,.10,.44,.44,(.06,.05,.045),14)
for i in range(7): a_=i*.9; beam((cx_+.36*math.cos(a_),cy_+.30*math.sin(a_),.10),(cx_-.05*math.cos(a_),cy_-.05*math.sin(a_),.24),.1,.1,col((.14,.065,.035),.2))
newgrp(); cyl(cx_,cy_,.30,.42,.22,.36,IRON,14); cyl(cx_,cy_,.42,.68,.36,.36,IRON,14); cyl(cx_,cy_,.68,.76,.40,.40,(.10,.105,.12),14); cyl(cx_,cy_,.755,.77,.33,.33,(.12,.42,.14),14); [cyl(cx_+a_,cy_+b_,.77,.80,r,r*.7,(.22,.60,.22),8) for a_,b_,r in((-.1,.08,.07),(.12,-.05,.05),(.02,-.16,.06),(.16,.13,.04))]
[beam((cx_+.30*math.cos(a_),cy_+.30*math.sin(a_),.05),(cx_+.30*math.cos(a_),cy_+.30*math.sin(a_),.40),.05,.05,IRON) for a_ in(.6,2.6,4.7)]; P['cal']=(cx_,cy_-.12,.10)
mesa4(12.55,-33.35,'cC',.45,.32); newgrp(); box(12.72,12.95,-33.5,-33.25,.78,.84,(.25,.06,.05),0,.01); silla(11.95,-33.3); cofre(12.75,-34.05)
newgrp(); beam((9.95,yb-.5,2.22),(13.15,yb-.5,2.22),.05,.05,col(WOOD))
for i,q in enumerate((12.15,12.4,12.65,12.9)): cyl(q,yb-.5,1.86,2.0,.10,.05,col(((.10,.22,.08),(.32,.14,.30),(.38,.30,.08))[i%3],.1),7); cyl(q,yb-.5,2.0,2.2,.02,.015,col(DWOOD),6)
i0=len(F)
# ---------- cripta
def cripta():
    x0,x1,y0,y1,hw,ri=CR; w=x1-x0; d=y1-y0; xm=(x0+x1)/2; dk=(.09,.09,.095); S3=(.25,.265,.27); newgrp()
    for p,q in((x0,xm-.8),(xm+.8,x1)): box(p+.02,q-.02,y0+.02,y0+.3,0,hw,dk)
    box(xm-.8,xm+.8,y0+.02,y0+.3,2.1,hw,dk); box(x0+.02,x0+.2,y0+.3,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.3,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk); box(xm-.95,xm+.95,y0+1.35,y0+1.45,0,hw,(.02,.025,.03))
    masonry(w,hw,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),[(w/2-.88,w/2+.88,0,2.12)],S3,(.28,.4)); masonry(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1)),(),S3); masonry(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)),(),S3)
    for s in(-1,1):
        for q in(1.12,2.28):
            newgrp(); X_=xm+s*q; box(X_-.27,X_+.27,y0-.55,y0-.03,0,.28,col(STONE2),0,.04); cyl(X_,y0-.29,.28,2.2,.19,.165,col((.31,.315,.31)),12); box(X_-.26,X_+.26,y0-.54,y0-.03,2.2,2.42,col(STONE2),0,.04)
    newgrp(); box(x0-.18,x1+.18,y0-.62,y0+.2,2.42,2.68,col(STONE2),0,.04); M=plane((x0-.1,y0-.5,2.68),(1,0,0),(0,0,1)); W2=w+.2; prism([(0,0),(W2,0),(W2/2,ri)],-.4,.02,(.24,.25,.25),M,0.0)
    for s in(-1,1): beam((xm+s*(W2/2+.12),y0-.55,2.68),(xm,y0-.55,2.72+ri),.2,.24,col(STONE2))
    # calavera
    newgrp(); M=plane((xm,y0-.52,3.2),(1,0,0),(0,0,1)); g=(.50,.47,.40); prism([(.25*math.cos(i*math.pi/7),.23*math.sin(i*math.pi/7)+.06) for i in range(14)],0,.12,g,M,.05); prism([(-.13,-.30),(.13,-.30),(.16,-.08),(-.16,-.08)],0,.10,g,M,.02)
    for s in(-1,1): prism([(s*.10+.065*math.cos(i*math.pi/4),.03+.07*math.sin(i*math.pi/4)) for i in range(8)],.115,.13,(.03,.03,.035),M,.004)
    prism([(-.03,-.10),(.03,-.10),(0,-.03)],.10,.125,(.03,.03,.035),M,.003); [box(xm+q-.008,xm+q+.008,y0-.645,y0-.62,2.90,3.02,(.05,.05,.05),0,.002) for q in(-.06,0,.06)]
    # tejado de losas
    sl=math.hypot(w/2,ri); ux=(w/2)/sl; uz=ri/sl
    for s in(-1,1): newgrp(); bx=xm+s*(w/2+.2*ux); shingles(d+.3,sl+.2,plane((bx,y1+.2,hw+.16-.2*uz),(0,-1,0),(ux,0,uz)) if s<0 else plane((bx,y0-.1,hw+.16-.2*uz),(0,1,0),(-ux,0,uz)),(.13,.145,.16),.42,.09)
    newgrp(); y=y0-.1
    while y<y1+.15: l=U(.4,.55); box(xm-.14,xm+.14,y,min(y1+.2,y+l-.015),hw+ri+.10,hw+ri+.27,col(STONE2),0,.04); y+=l
    # escalera que baja y reja
    newgrp()
    for k in range(5): box(xm-.8,xm+.8,y0+.02+k*.26,y0+.27+k*.26,-.4,.04-k*.006,col(tuple(v*(1-k*.16) for v in STONE2),.05),0,.02)
    newgrp()
    for i in range(8): q=xm-.70+i*.2; beam((q,y0-.03,.03),(q,y0-.03,2.05),.045,.045,IRON); prism([(-.05,0),(.05,0),(0,.12)],0,.03,IRON,plane((q,y0-.05,2.02),(1,0,0),(0,0,1)),.004)
    for z in(.25,1.05,1.85): beam((xm-.8,y0-.05,z),(xm+.8,y0-.05,z),.05,.05,IRON)
    cyl(xm,y0-.09,1.0,1.18,.09,.09,ORO,10)
    newgrp(); box(xm-1.5,xm+1.5,y0-.95,y0-.6,0,.06,col(STONE2),.01,.02)
    for i,s in enumerate((-1,1)):
        newgrp(); X_=xm+s*1.7; cyl(X_,y0-.85,0,.75,.17,.13,col(STONE2),10); cyl(X_,y0-.85,.75,.88,.14,.27,col(STONE2),12); cyl(X_,y0-.85,.88,.89,.22,.22,(1,.35,.06),12); P['k%d'%i]=(X_,y0-.87,.88)
cripta()
# ---------- lapidas
def tumba(x,y,t,lado=False):
    newgrp(); c=(.29,.30,.295) if random.random()<.6 else (.235,.255,.25); a_=U(-.06,.06); M=plane((x,y,0),(math.cos(a_),0,math.sin(a_)),(-math.sin(a_),0,math.cos(a_)))
    box(x-.36,x+.36,y-.22,y+.05,0,.09,col(STONE2),.01,.03)
    if t==0: prism([(-.27,0),(.27,0),(.27,.55)]+[(.27*math.cos(k*math.pi/6),.55+.27*math.sin(k*math.pi/6)) for k in range(1,6)]+[(-.27,.55)],0,.14,col(c),M,.03)
    elif t==1: prism([(-.09,0),(.09,0),(.09,1.0),(-.09,1.0)],0,.13,col(c),M,.02); prism([(-.30,.58),(.30,.58),(.30,.76),(-.30,.76)],.005,.14,col(c),M,.02)
    elif t==2: prism([(-.25,0),(.25,0),(.25,.60),(0,.82),(-.25,.60)],0,.14,col(c),M,.03)
    else: prism([(-.27,0),(.27,0),(.29,.34),(.10,.48),(-.05,.40),(-.27,.52)],0,.14,col(c),M,.02)
    if t in(0,2): [prism([(-.14+q,z),(.14-q,z),(.14-q,z+.03),(-.14+q,z+.03)],.135,.148,(.09,.10,.10),M,.002) for q,z in((0,.46),(.03,.37),(.05,.28))]
    newgrp(); prism([(-.30,-1.15),(.30,-1.15),(.33,-.6),(.30,-.27),(-.30,-.27),(-.33,-.6)],-.03,.09,col((.085,.07,.05),.2),Matrix.Translation((x,y,0)),.07)
n_=0
for yy in(-28.3,-30.2,-32.1,-34.0):
    for xx in(19.3,20.8,22.3,25.0,26.5,35.7,37.2,38.7):
        if (xx in(22.3,25.0) and yy in(-30.2,-32.1)) or (xx==19.3 and yy==-30.2) or random.random()<.1: continue
        tumba(xx+U(-.12,.12),yy+U(-.12,.12),random.choice((0,0,1,2,2,3)))
for i,(x,y) in enumerate(((20.8,-32.95),(26.5,-31.05),(37.2,-31.05))): newgrp(); cyl(x+.3,y+.35,.0,.14,.05,.045,(.6,.55,.42),8); cyl(x+.13,y+.30,.0,.09,.05,.045,(.6,.55,.42),8); P['g%d'%i]=(x+.3,y+.35,.14)
# angel
newgrp(); X_,Y_=23.65,-31.2; g=(.36,.37,.365); box(X_-.65,X_+.65,Y_-.6,Y_+.6,0,.18,col(STONE2),0,.04); box(X_-.48,X_+.48,Y_-.44,Y_+.44,.18,.75,col(STONE2),0,.05); newgrp(); cyl(X_,Y_,.75,1.75,.33,.19,g,12); cyl(X_,Y_,1.75,2.1,.21,.26,g,12); cyl(X_,Y_,2.1,2.2,.26,.09,g,12); cyl(X_,Y_,2.18,2.33,.12,.155,g,12); cyl(X_,Y_,2.33,2.52,.155,.05,g,12); [beam((X_+q*.25,Y_-.03,2.05),(X_+q*.03,Y_-.28,1.85),.11,.11,g) for q in(-1,1)]
for s in(-1,1):
    newgrp(); M=plane((X_+s*.12,Y_+.14,1.45),(s,0,0),(0,0,1)); M=M if s>0 else M
    for k in range(4): prism([(0,.12+k*.17),(.62+k*.11,.30+k*.26),(.70+k*.10,.44+k*.26),(0,.30+k*.17)],-.02-.03*k,.03-.03*k,col(g,.05),M,.012)
# verja de hierro
def verja(p,q):
    (xa,ya),(xb,yb_)=p,q; L=math.hypot(xb-xa,yb_-ya); n=max(1,int(L/.24)); newgrp()
    for z in(.22,.92): beam((xa,ya,z),(xb,yb_,z),.045,.045,IRON)
    for i in range(n+1):
        t=i/n; x,y=xa+(xb-xa)*t,ya+(yb_-ya)*t; beam((x,y,0),(x,y,1.12),.035,.035,IRON); prism([(-.05,0),(.05,0),(0,.14)],-.015,.015,IRON,plane((x,y,1.1),(1,0,0),(0,0,1)),.003)
    m=max(1,round(L/3.0))
    for i in range(m+1): t=i/m; x,y=xa+(xb-xa)*t,ya+(yb_-ya)*t; newgrp(); box(x-.17,x+.17,y-.17,y+.17,0,1.15,col(STONE,.1),.01,.04); box(x-.22,x+.22,y-.22,y+.22,1.15,1.28,col(STONE2),.01,.04)
verja((17.5,-38.9),(40.6,-38.9)); verja((17.5,-34.9),(17.5,-28.2))
newgrp(); masonry(23.3,.6,plane((17.4,-27.55,0),(1,0,0),(0,0,1)),(),STONE,(.2,.3)); box(17.4,40.7,-27.52,-27.2,0,.58,(.05,.05,.055)); x=17.4
while x<40.6: w=U(.4,.7); box(x,x+w-.02,-27.7,-27.1,.58,.70+U(0,.03),col(STONE2,.16),.015,.04); x+=w
for y in(-38.15,-35.0):
    newgrp(); box(17.2,17.8,y-.3,y+.3,0,.25,col(STONE2),0,.05); box(17.27,17.73,y-.23,y+.23,.25,1.9,col(STONE,.1),.01,.05); box(17.17,17.83,y-.33,y+.33,1.9,2.08,col(STONE2),0,.05); cyl(17.5,y,2.08,2.35,.2,.08,col(STONE2),10)
def seco(x,y,s):
    newgrp(); c=(.10,.085,.075)
    def r(p,dv,L,w,n):
        q=p+dv*L; beam(p,q,w,w,col(c,.15))
        if n: 
            for k in range(2 if n<3 else 3): v=(dv+Vector((U(-.75,.75),U(-.3,.3),U(-.05,.35)))).normalized(); r(q-dv*L*.04,v,L*U(.62,.8),w*.62,n-1)
    r(Vector((x,y,0)),Vector((U(-.1,.1),0,1)).normalized(),1.05*s,.26*s,3)
seco(18.65,-30.6,.95);seco(36.0,-35.6,1.05);seco(27.6,-34.9,.85)
# ---------- muralla sur
def muro(xa,xb):
    newgrp(); h=2.3; box(xa,xb,WY+.02,WY+1.0,0,h,(.09,.09,.095)); masonry(xb-xa,h,plane((xa,WY+.02,0),(1,0,0),(0,0,1)),(),STONE,(.26,.38)); box(xa,xb,WY-.10,WY+.0,h-.16,h+.02,col(STONE2,.05),0,.03)
    newgrp(); x=xa
    while x<xb-.05: w=min(U(.5,.8),xb-x); box(x,x+w-.015,WY+.0,WY+1.05,h,h+.07,col(STONE2,.14),.006,.02); x+=w
    x=xa+.1
    while x<xb-.5: newgrp(); box(x,x+.58,WY-.12,WY+.2,h+.05,h+.62,col(STONE,.14),.01,.045); box(x-.04,x+.62,WY-.16,WY+.24,h+.62,h+.72,col(STONE2,.1),.01,.03); x+=1.05
def torre(xc,r=1.15,h=2.95):
    newgrp(); box(xc-r+.02,xc+r-.02,WY-.55,WY+1.3,0,h,(.09,.09,.095)); masonry(2*r,h,plane((xc-r,WY-.55,0),(1,0,0),(0,0,1)),[(r-.13,r+.13,1.5,2.4)],STONE2,(.26,.38)); masonry(1.85,h,plane((xc+r-.02,WY-.55,0),(0,1,0),(0,0,1))); masonry(1.85,h,plane((xc-r+.02,WY+1.3,0),(0,-1,0),(0,0,1))); box(xc-.12,xc+.12,WY-.60,WY-.57,1.5,2.4,(1,.50,.15),0,.004); WIN.append((xc,WY-.65,1.95))
    newgrp(); box(xc-r-.15,xc+r+.15,WY-.78,WY+1.45,h-.05,h+.15,col(STONE2,.06),0,.05)
    for i in range(3):
        for y_ in(WY-.74,WY+1.10): newgrp(); q=xc-r-.12+i*(2*r+.24-.6)/2; box(q,q+.6,y_,y_+.33,h+.15,h+.72,col(STONE,.14),.01,.045)
muro(-14,3.3); muro(10.7,41.9)
for xc in(4.15,9.85): torre(xc)
newgrp(); box(5.25,8.75,WY-.2,WY+1.0,2.55,3.05,(.09,.09,.095)); masonry(3.5,3.0,plane((5.25,WY-.2,0),(1,0,0),(0,0,1)),[(.35,3.15,0,1.75),(.55,2.95,1.75,2.15),(.95,2.55,2.15,2.5)],STONE2,(.24,.34))
for i in range(11): a_,b_=math.pi*i/11+.015,math.pi*(i+1)/11-.015; prism([(R_*math.cos(t),1.45+R_*math.sin(t)*.78) for R_,t in((1.38,a_),(1.72,a_),(1.72,b_),(1.38,b_))],0,.2,col((.33,.315,.29),.1),plane((7,WY-.24,0),(1,0,0),(0,0,1)),.03)
newgrp(); box(5.4,8.6,WY-.32,WY+1.05,3.0,3.14,col(STONE2),0,.04)
for i in range(4): newgrp(); q=5.42+i*.86; box(q,q+.56,WY-.34,WY-.02,3.14,3.62,col(STONE,.14),.01,.04)
newgrp()
for s in(-1,1):
    for i in range(5): X_=7+s*(.03+i*.27); box(*sorted((X_,X_+s*.26)),WY+.1,WY+.2,.03,2.5-.02*(i*i),col(PLK,.16),0,.012)
    for z in(.5,1.55): box(*sorted((7+s*.05,7+s*1.36)),WY+.04,WY+.1,z,z+.14,IRON,0,.01)
for i in range(9): beam((5.72+i*.32,WY-.06,.05),(5.72+i*.32,WY-.06,2.5),.06,.06,IRON)
for z in(.45,1.0,1.55,2.05): beam((5.6,WY-.08,z),(8.4,WY-.08,z),.06,.06,IRON)
for s in(-1,1):                                            # estandartes de la puerta
    X_=7+s*2.85; newgrp(); beam((X_-.42,WY-.68,3.1),(X_+.42,WY-.68,3.1),.06,.06,col(WOOD)) if 0 else None
P['b7']=brazier(4.25,-38.45);P['b8']=brazier(9.75,-38.45)
P['l10']=lamp(3.4,-34.6,-1);P['l11']=lamp(-5.3,-34.8);P['l12']=lamp(16.3,-34.6);P['l13']=lamp(29.0,-38.3);P['l14']=lamp(-12.0,-34.9)
# entre casas
newgrp()
for r in range(3):
    y=-32.2-r*.65; box(-5.9,-4.0,y-.2,y+.2,0,.12,col((.10,.06,.035)),.03,.05)
    for i in range(6): x=-5.75+i*.32; [add([Vector((x-.02,y,.1)),Vector((x+.02,y,.1)),Vector((x+U(-.13,.13),y+U(-.08,.08),U(.22,.34)))],[(0,1,2)],col((.10,.20,.06),.25),.3+r*.1) for _ in range(6)]
fence([(2.2,-31.6),(4.3,-31.6)]); fence([(-5.95,-31.4),(-3.95,-31.4)])
barrel(2.15,-34.0);barrel(2.75,-33.85,.85);crate(8.9+.35,-33.6,.55);crate(14.0+.35,-33.9,.6);barrel(-11.75,-33.9,.95);crate(-1.6+6.3-.8,-32.6,.5)
# patio de armas junto a la muralla
for x in(-2.2,.2):
    newgrp(); y=-39.9; box(x-.25,x+.25,y-.2,y+.2,0,.1,col(WOOD),0,.02); q0=len(Vx); beam((x,y,.1),(x,y,1.75),.11,.11,col(WOOD)); beam((x-.6,y,1.28),(x+.6,y,1.28),.1,.1,col(WOOD)); newgrp(); cyl(x,y,.72,1.42,.23,.26,(.42,.33,.15),10); cyl(x,y,1.50,1.78,.16,.13,(.42,.33,.15),10); cyl(x,y,1.0,1.08,.265,.265,col(DWOOD),10); HUN=globals().setdefault('HUN',[]); HUN.append((q0,len(Vx)))
newgrp(); x,y=-5.2,-39.9; beam((x-.4,y,0),(x,y+.1,1.5),.08,.08,col(WOOD));beam((x+.4,y,0),(x,y+.1,1.5),.08,.08,col(WOOD)); M=plane((x,y-.08,.95),(1,0,0),(0,.25,1))
for r_,c_ in((.56,(.50,.44,.33)),(.42,(.34,.06,.045)),(.27,(.50,.44,.33)),(.12,(.34,.06,.045))): prism([(r_*math.cos(i*math.pi/9),r_*math.sin(i*math.pi/9)) for i in range(18)],0,.12-.1*r_,c_,M,.01)
crate(12.0,-40.2,.75);crate(12.9,-40.0,.6);barrel(13.8,-40.1);barrel(-8.0,-39.8);barrel(-8.6,-40.1,.9);crate(-9.6,-40.0,.7)
for x,y,s_ in((-12.9,-31.6,.72),(3.4,-30.2,.55),(15.4,-31.3,.8),(-12.6,-40.2,.75),(16.0,-40.4,.7),(20.5,-40.4,.65),(26,-40.6,.7),(33,-40.4,.65),(38.8,-40.5,.75),(41.2,-36.6,.8)): pine(x,y,s_)
for x,y,r in((4.2,-32.9,.25),(15.2,-33.2,.3),(-4.6,-40.3,.3),(10.6,-39.9,.24),(23.4,-40.0,.3),(36.5,-40.2,.28),(-3.9,-34.3,.2),(8.95+.4,-30.6,.25)): rock(x,y,r)
def free4(x,y): return y<-27 and not(via(x,y) or senda(x,y) or casa_en(x,y) or WY-.6<y<WY+1.35 or (x>17.2 and -27.8<y<-27)) and not(-6<x<-3.9 and -33.9<y<-31.8)
D0=len(F); newgrp()
for _ in range(17000):
    x,y=U(-14,42),U(-46.5,-27)
    if not free4(x,y) or (x<16 and y>-28.2) or (noise.noise(Vector((x*.6,y*.6,3)))<-.18 and random.random()<.85): continue
    p=random.random(); g=U(.7,1.35)
    for b in range(4):
        a=U(0,6.3); hh=U(.1,.27); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022
        add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
D1=len(F); newgrp()
for _ in range(800):
    x,y=U(-14,42),U(-46,-28.7)
    if free4(x,y) and noise.noise(Vector((x*.6,y*.6,3)))<-.05: r=U(.04,.11);prism([(x+r*U(.7,1)*math.cos(i),y+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
D2=len(F); grp[0]+=1
for gx in range(-30,86):
    for gy in range(-96,-53):
        x,y=gx/2,gy/2
        if y>=-28.5 and x<16: continue
        add([Vector((x,y,-.031)),Vector((x+.5,y,-.031)),Vector((x+.5,y+.5,-.031)),Vector((x,y+.5,-.031))],[(0,1,2,3)],(.062,.078,.045),.5)
NI|=set(range(D0,D1))|set(range(D2,len(F)))
"""FIN N5"""

# ================= CAMINO: piedras viejas cortadas en y=-28.5
random.seed(7); malas=set()
def cen_(i): n=len(F[i]); return sum(Vx[j].x for j in F[i])/n,sum(Vx[j].y for j in F[i])/n
cand=[(i,*cen_(i)) for i in range(N5)]; cand=[t for t in cand if 4.4<t[1]<9.6 and -29.6<t[2]<-26.8 and FC[t[0]]!=(.062,.078,.045)]
for i,x,y in cand:
    if y<-28.12: malas.add(FI[i][1])
for i,x,y in cand:
    if FI[i][1] in malas:
        for j in F[i]:
            if Vx[j].z>-50: Vx[j]=Vector((Vx[j].x,Vx[j].y,Vx[j].z-60))
yl=min(Vx[j].y for i,x,y in cand if FI[i][1] not in malas and len(F[i])>=4 for j in F[i]); yt=max(Vx[j].y for i in range(N5,N6P) if len(F[i])>=4 and 4.6<cen_(i)[0]<9.4 and -29<cen_(i)[1]<-27.5 for j in F[i]); h_=yl-yt; print('HUECO',round(yl,2),round(yt,2),round(h_,2))
if h_>.2: newgrp(); pave(via,4.6,9.4,yt+.01,yl-.03,PAVE,(h_-.04,h_-.03))
# ================= MURALLA NORTE, ESTE Y OESTE
random.seed(131); newgrp(); NV=len(F)
def quita_arbol(x,y,todo=False):
    """entierra el arbol (grupo entero) plantado en x,y"""
    best=None
    for i in range(NV):
        if len(F[i])!=3: continue
        v=Vx[F[i][0]]
        if v.z>2 and abs(v.x-x)<.02 and abs(v.y-y)<.02: best=FI[i][0]; break
    if best is None: print('SIN ARBOL',x,y); return
    for i in range(NV):
        if FI[i][0]==best:
            p=Vx[F[i][0]]
            if math.hypot(p.x-x,p.y-y)<2.4:
                for j in F[i]:
                    if Vx[j].z>-50: Vx[j]=Vector((Vx[j].x,Vx[j].y,Vx[j].z-60))
for x,y in((-12.2,-.2),(-11.2,5.6),(-11.6,2.6),(-12.0,-12.2),(-12.6,-14.2),(-13.6,-17.8),(-14.0,-22.0),(-12.9,-31.6),(-12.6,-40.2),
  (-8.3,6.2),(-5.9,7.0),(2.6,6.4),(4.35,5.4),(10.2,6.6),(-1.9,7.4),(3.4,8.6),(.9,8.9),(-4,9.4),(-7.2,9.2),(10.9,9.4),(13.4,8.2),
  (40.6,5.4),(41.8,2.6),(40.4,9.6),(40.6,-15.9),(41.3,-19.3),(41.2,-36.6)): quita_arbol(x,y)
def hunde_caja(x0,x1,y0,y1,zmin=-.02):
    for i in range(NV):
        v=[Vx[j] for j in F[i]]
        if all(x0<p.x<x1 and y0<p.y<y1 and p.z>zmin for p in v):
            for j in F[i]:
                if Vx[j].z>-50: Vx[j]=Vector((Vx[j].x,Vx[j].y,Vx[j].z-60))
hunde_caja(-13.2,-12.15,-21,-19.9); hunde_caja(38.7,39.75,.75,1.65); hunde_caja(39.9,40.95,-.9,0); hunde_caja(40.2,41.4,3.4,4.6)
IXO,IXE=(-13.25,-12.2),(40.15,41.25)
def muroV(xa,xb,ya,yb,dentro):
    newgrp(); h=2.3; box(xa+.02,xb-.02,ya,yb,0,h,(.09,.09,.095)); L=yb-ya
    masonry(L,h,plane((xb-.02,ya,0),(0,1,0),(0,0,1)),(),STONE,(.26,.38)); masonry(L,h,plane((xa+.02,yb,0),(0,-1,0),(0,0,1)),(),STONE,(.26,.38))
    newgrp(); y=ya; k=0
    while y<yb-.05:
        w=min(U(.5,.75),yb-y); m=xa+(xb-xa)*(.5+U(-.12,.12))
        for p,q in((xa,m),(m,xb)): box(p+.008,q-.008,y,y+w-.015,h,h+.07,col(STONE2,.14),.006,.02)
        y+=w
    for x0 in((xa-.10),(xb-.22)):
        y=ya+.15
        while y<yb-.5: newgrp(); box(x0,x0+.32,y,y+.58,h+.05,h+.62,col(STONE,.14),.01,.045); box(x0-.03,x0+.35,y-.04,y+.62,h+.62,h+.72,col(STONE2,.1),.01,.03); y+=1.05
WO=[(-43.0+1.3,-7.75),(-5.9,-1.15),(.7,6.85)]; WE=[(-43.0+1.3,-7.75),(-5.9,-.15),(1.7,6.85)]
for ya,yb in WO: muroV(*IXO,ya,yb,1)
for ya,yb in WE: muroV(*IXE,ya,yb,-1)
def torre_en(xc,wy,h=2.95):
    global WY
    o=WY; WY=wy; torre(xc,1.15,h); WY=o
for wy in(-43.0,-7.2,-.6,7.4): torre_en(-12.35,wy)
for wy in(-43.0,-7.2,.4,7.4): torre_en(40.35,wy)
torre_en(13.55,7.4)
WY=7.4; muro(-11.2,3.3); muro(10.7,15.05); muro(39.0,39.25)
for xc in(4.15,9.85): torre(xc)
newgrp(); box(5.25,8.75,WY-.2,WY+1.0,2.55,3.05,(.09,.09,.095)); masonry(3.5,3.0,plane((5.25,WY-.2,0),(1,0,0),(0,0,1)),[(.35,3.15,0,1.75),(.55,2.95,1.75,2.15),(.95,2.55,2.15,2.5)],STONE2,(.24,.34))
for i in range(11): a_,b_=math.pi*i/11+.015,math.pi*(i+1)/11-.015; prism([(R_*math.cos(t),1.45+R_*math.sin(t)*.78) for R_,t in((1.38,a_),(1.72,a_),(1.72,b_),(1.38,b_))],0,.2,col((.33,.315,.29),.1),plane((7,WY-.24,0),(1,0,0),(0,0,1)),.03)
newgrp(); box(5.4,8.6,WY-.32,WY+1.05,3.0,3.14,col(STONE2),0,.04)
for i in range(4): newgrp(); q=5.42+i*.86; box(q,q+.56,WY-.34,WY-.02,3.14,3.62,col(STONE,.14),.01,.04)
newgrp()
for s in(-1,1):
    for i in range(5): X_=7+s*(.03+i*.27); box(*sorted((X_,X_+s*.26)),WY+.1,WY+.2,.03,2.5-.02*(i*i),col(PLK,.16),0,.012)
    for z in(.5,1.55): box(*sorted((7+s*.05,7+s*1.36)),WY+.04,WY+.1,z,z+.14,IRON,0,.01)
for i in range(9): beam((5.72+i*.32,WY-.06,.05),(5.72+i*.32,WY-.06,2.5),.06,.06,IRON)
for z in(.45,1.0,1.55,2.05): beam((5.6,WY-.08,z),(8.4,WY-.08,z),.06,.06,IRON)
P['b9']=brazier(4.5,5.75);P['b10']=brazier(9.5,5.75)
for x,y,s_ in((-9.9,5.2,.72),(-10.4,-11.4,.6)): pine(x,y,s_)
for x,y,r in((-10.9,3.4,.32),(-11.4,-.9,.26),(-11.3,-13.6,.3),(39.3,-13.4,.3),(39.5,5.4,.34),(-7.4,6.1,.3),(12.0,6.3,.28),(39.2,-30.0,.0001)): rock(x,y,r)
"""FIN N6"""

for a_,b_ in HUN:
    for q_ in range(a_,b_): Vx[q_]=Vector((Vx[q_].x,Vx[q_].y,Vx[q_].z-60))
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); idx=np.concatenate([np.array(f) for f in F]); st=np.r_[0,np.cumsum(cnt)[:-1]]
C=V[idx]; cen=np.add.reduceat(C,st)/cnt[:,None]
x0,x1,y0,y1,hw=-5.7,-1.2,0,4.3,2.25
inh=(cen[:,0]>x0-.75)&(cen[:,0]<x1+.75)&(cen[:,1]>y0-.6)&(cen[:,1]<y1+.6)
roof=inh&((cen[:,2]>hw-.12)|((cen[:,1]<y0+.3)&(cen[:,2]>.86))); roof|=inh&((cen[:,0]<x0-.18)|(cen[:,0]>x1+.18))&(cen[:,2]>1.72); roof&=~((cen[:,0]<x0-.5)&(cen[:,2]<1.9))
def rf(x0,x1,y0,y1,hw): 
    X,Y,Z=cen.T; i=(X>x0-.75)&(X<x1+.75)&(Y>y0-.62)&(Y<y1+.62); return i&((Z>hw-.12)|((Y<y0+.3)&(Z>.86)))
roof=(cen[:,1]>TY0-.63)&rf(TX0,TX1,TY0,TY1,THW)|rf(WX0,WX1+.0,WY0,WY1,WHW)&(cen[:,0]<TX0+.1)
roof|=(cen[:,0]>TX1+.18)&(cen[:,0]<TX1+.75)&(cen[:,1]>TY0-.6)&(cen[:,1]<TY1+.6)&(cen[:,2]>1.7)
roof|=(cen[:,0]<WX0-.18)&(cen[:,0]>WX0-.75)&(cen[:,1]>WY0-.7)&(cen[:,1]<WY1+.7)&(cen[:,2]>1.55)

roof|=(cen[:,0]>WX0-.75)&(cen[:,0]<TX1+.7)&(cen[:,1]>np.where(cen[:,0]<TX0-.1,WY1,TY1)+.12)&(cen[:,1]<TY1+.75)&(cen[:,2]>1.55)
X,Y,Z=cen.T
dep_=(X>DX0-.75)&(X<DX1+.75)&(Y>-1.95)&(Y<DY1+.8)
roof|=dep_&((Z>DHW-.1)|((Y<.22)&(Y>-.5)&(Z>.86))|(((X<DX0-.18)|(X>DX1+.18))&(Z>1.7)&(Y>-.7))|(((Y>DY1+.12)|((Y<-.22)&(Y>-.75)))&(Z>1.75))|((abs(X-DXM)<2.95)&(Y<-.3)&(Z>.31)&~((abs(X-DXM)>2.42)&(Z<1.8)&(Y<-.8))))
IX=np.arange(len(F))
def corte(i0,i1,x0,x1,y0,y1,hw): return (IX>=i0)&(IX<i1)&((Z>hw-.1)|((Y<y0+.22)&(Z>.86))|(((X<x0-.18)|(X>x1+.18))&(Z>1.7))|((Y>y1+.1)&(Z>1.7)))
roof|=corte(B0,B1,MX0,MX1,MY0,MY1,MHW)|corte(B3,B4,SX0,SX1,SY0,SY1,SHW)
for k_ in 'ABC': roof|=corte(*RG[k_],*CAS[k_][:5])
roof|=(IX<B0)&(X>-6.45)&(X<-.45)&(Y>-.6)&(Y<4.9)&((Z>2.25-.12)|((Y<.3)&(Z>.86))|(((X<-5.88)|(X>-1.02))&(Z>1.72)))
ni=np.zeros(len(F),bool); ni[list(NI)]=True
FIa=np.array(FI); FIa[:,0]=np.where(ni,1.,FIa[:,0]*.98)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mkobj(mask,name):
    fs=np.where(mask)[0]; me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[F[i] for i in fs]); o=bpy.data.objects.new(name,me); S.collection.objects.link(o)
    for n,D in(('col',np.array(FC,float)),('pid',FIa)):
        a=me.attributes.new(n,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.c_[D[fs],np.ones(len(fs))],cnt[fs],0).astype(np.float32).ravel())
    return o
W_=mkobj(~roof,'mundo'); T_=mkobj(roof,'techo')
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
        sp=N.new('ShaderNodeSeparateColor'); L.new(A.outputs['Color'],sp.inputs[0]); gt=N.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.95; L.new(sp.outputs[0],gt.inputs[0]); ml=N.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.62; ml.name='EM'; L.new(gt.outputs[0],ml.inputs[0]); L.new(A.outputs['Color'],b.inputs['Emission Color']); L.new(ml.outputs[0],b.inputs['Emission Strength']); L.new(b.outputs[0],out.inputs[0])
    else:
        e=N.new('ShaderNodeEmission'); L.new(e.outputs[0],out.inputs[0])
        if kind=='id': A.attribute_name='pid'; L.new(A.outputs['Color'],e.inputs[0])
        else:
            g=N.new('ShaderNodeNewGeometry'); v=N.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=(.5,.5,.5);v.inputs[2].default_value=(.5,.5,.5); src=g.outputs['Normal']
            if kind=='nor': L.new(src,v.inputs[0]); L.new(v.outputs[0],e.inputs[0])
            else: c=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=20-12*FIL;r.inputs['From Max'].default_value=50-12*FIL; L.new(c.outputs['View Z Depth'],r.inputs[0]); L.new(r.outputs[0],e.inputs[0])
    return m
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX)
paint=mk('paint')
def setm(m):
    for o in(W_,T_): o.data.materials.clear(); o.data.materials.append(m)
setm(paint)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el))); 
FR0=lambda a,b:((a+12.9)/27,(b+12.9)/27)
TIRAS={'m9':(0,2,(-3.2+12.9)/27,(2.3+12.9)/27,.21,.385),'n0':(0,0,0,1,.521,1),'o0':(0,0,*FR0(-12.9,-9.0),0,.56),'o2':(0,1,*FR0(-12.9,-9.0),0,1),'o9':(0,2,*FR0(-12.9,-9.0),0,1),
 'e4':(1,0,(38.2-14.1)/27,1,0,1),'l4':(1,0,0,1.2/27,.71,1),'e6':(1,1,(38.2-14.1)/27,1,0,1),'e10':(1,2,(38.2-14.1)/27,1,0,1),'u9':(0,2,(4.5+12.9)/27,(9.5+12.9)/27,.80,.94),'i1':(0,0,676/2808,1290/2808,.5+3.45/14,1380/1456)}
CO,FIL,bx0_,bx1_,by0_,by1_=TIRAS[MODO]; tg2=tgt+Vector((WM*CO,0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler(); c.clip_end=200
S.render.engine='CYCLES'; S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.19,.34,1)
up_=lambda p:(p[0]-tgt.x,(p[1]-tgt.y)*math.sin(el)+(p[2]-tgt.z)*math.cos(el))
# recorte del interior (metros de pantalla)
fx=lambda m:m/WM+.5; fy=lambda m:m/HM+.5
def rec(x0,x1,y0,y1,hw,al=0): a,b=up_((x0,y0,0)); c_,d=up_((x1,y1,hw)); return [round(fx(a-WM)*W),round(max(0,fy(b+HM))*H),round(fx(c_-WM)*W),round(min(1,fy(max(d,al)+HM))*H)]
def rec3(k): x0,x1,y0,y1,hw,ri=CAS[k][:6]; a,b=up_((x0-.62,y0-1.0,0)); c_,d=up_((x1+.62,y1+.5,hw+.3)); d=max(d,up_((0,y1+.45 if CAS[k][7]=='y' else (y0+y1)/2+1.1,hw+ri+.62))[1]); return [round(fx(a)*W),round(max(0,fy(b+2*HM))*H),round(fx(c_)*W),round(min(1,fy(d+2*HM))*H)]
BB={k:rec3(k) for k in 'ABC'}
B=[0,0,W,H]
json.dump({'BB':BB,'P':P,'win':WIN,'tgt':list(tgt),'WM':WM,'HM':HM,'W':W,'H':H,'B':B},open(sys.argv[4]+'/m.json','w'))
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
up=lambda p,z,dy=0:(p[0],p[1]+dy,p[2]+z)
s=bpy.data.lights.new('m','SUN'); s.energy=1.5;s.color=(.42,.62,1);s.angle=.03; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
OA=[lt(up(P['hogar'],.35,-.35),190,.2),lt(up(P['ant'],.15,-.12),45),lt(P['farol'],70,.1,(1,.55,.2))]
OB=[lt(up(P['b1'],.6),230,.15),lt(up(P['b2'],.6),230,.15)]
NA=[lt(up(P[k],0,-.2),125,.1,(1,.55,.2)) for k in('l1','l2','l3')]+[lt(up(P[k],.15,-.12),45) for k in('t1','t2')]+[lt((a,b-.35,z),9,.12,(1,.5,.18)) for a,b,z in WIN[nW:nD]]+[lt(up(P[k],0,-.2),125,.1,(1,.55,.2)) for k in('l4','l5','l6')]+[lt((DXM,-2.1,2.75),16,.15,(1,.6,.28))]+[lt((a,b-.35,z),9,.12,(1,.5,.18)) for a,b,z in WIN[nD:nT]]+[lt(up(P[k],0,-.2),125,.1,(1,.55,.2)) for k in('l7','l8','l9')]+[lt((a,b-.35,z),12,.12,(1,.52,.2)) for a,b,z in WIN[nT:nS]]+[lt((XM,-20.9,1.5),30,.2,(1,.55,.22)),lt((XM,-22.6,4.3),75,.5,(1,.58,.28)),lt((SD-1.6,-21.6,1.9),32,.3,(1,.58,.28)),lt(up(P['t5'],.15,-.12),45)]
N1=[lt((-3.8,TY0+1.3,1.6),80,.2),lt((DXM,1.2,1.7),140,.25)]; N2=[lt(up(P['da%d'%i],.12,-.3),42,.1) for i in range(6)]+[lt((q,2.2,2.5),125,.4,(1,.60,.32)) for q in(19.5,27.0,34.5)]+[lt((q,5.6,2.55),95,.4,(1,.60,.32)) for q in(19.5,27.0,34.5)]
ID=[lt((XM,-18.2,1.9),150,.35,(1,.6,.28)),lt((SD,-18.6,1.7),110,.3,(1,.6,.28))]
IT=[lt(up(P['v%d'%i],.1,-.08),34,.08) for i in range(4)]+[lt((XM+q,-17.6,3.0),105,.45,(1,.62,.36)) for q in(-2.4,2.4)]+[lt((XM+q,-14.6,2.6),22,.2,(1,.55,.25)) for q in(-3.4,3.4)]+[lt((XM,-17.55,.9),26,.4,(1,.72,.35))]
IS=[lt(up(P['c5'],.14,-.08),40,.08),lt((30.6,-17.3,2.3),85,.35,(1,.60,.32)),lt((33.2,-18.3,2.35),105,.35,(1,.60,.32)),lt((33.3,-16.3,2.0),38,.25,(1,.62,.36))]
IB=[lt(up(P['llama'],.55,-.1),190,.25)]
NS=[lt(up(P[k],0,-.2),125,.1,(1,.55,.2)) for k in('l10','l11','l12','l13','l14')]+[lt((a,b-.35,z),10,.12,(1,.52,.2)) for a,b,z in WIN[nS:]]+[lt(up(P['e'+k],.15,-.12),45) for k in 'ABC']+[lt(up(P['g%d'%i],.18,-.1),14,.06) for i in range(3)]+[lt(up(P['k%d'%i],.42,-.12),48,.12) for i in range(2)]+[lt((31.5,-32.75,1.0),190,.25,(.18,.60,1.0)),lt((31.5,-35.1,1.5),42,.3,(.22,.60,1.0))]
FR=[lt((22.6,-33.0,5.2),150,1.2,(.30,.55,1.0)),lt((37.3,-32.6,5.2),110,1.2,(.30,.55,1.0))]
DS=[lt((CAS[k][6],-33.0,1.75),95,.3,(1,.6,.28)) for k in 'ABC']
IC={'A':[lt(up(P['hA'],.45,-.3),62,.14),lt(up(P['cA'],.14,-.08),18,.07),lt((-9.7,-32.9,2.3),75,.35,(1,.60,.32)),lt((-7.6,-33.2,2.3),55,.35,(1,.60,.32))],
 'B':[lt(up(P['hB'],.45,-.3),62,.14),lt(up(P['cB'],.14,-.08),18,.07),lt((.2,-32.9,2.3),70,.35,(1,.60,.32)),lt((-2.0,-33.2,2.3),55,.35,(1,.60,.32))],
 'C':[lt(up(P['cC'],.14,-.08),22,.07),lt((10.45,-32.85,.35),22,.12),lt((10.45,-32.35,1.25),14,.2,(.35,1,.40)),lt((12.2,-32.9,2.3),62,.35,(1,.60,.32)),lt((10.7,-33.2,2.3),50,.35,(1,.60,.32))]}
NB=[lt(up(P['fog'],.95),520,.3)]+[lt(up(P[k],.6),230,.15) for k in('b7','b8','b9','b10')]+[lt(up(P[k],.6),230,.15) for k in('b5','b6')]+[lt(up(P[k],.6),230,.15) for k in('db1','db2')]
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k,interior):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.95 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    fr=MODO=='franja'
    for l in OA: l.hide_render=k!='a' or fr
    for l in OB: l.hide_render=k!='b' or fr
    for l in NA: l.hide_render=k!='a'
    for l in N1: l.hide_render=k!='a' or interior
    for l in N2: l.hide_render=k!='a' or not interior
    for l in NB: l.hide_render=k!='b'
    for l in ID: l.hide_render=True
    for l in NS+FR: l.hide_render=k!='a' or (l in FR and MODO!='e10')
    for l,q in zip(DS,'ABC'): l.hide_render=k!='a' or MODO==q
    for q in IC:
        for l in IC[q]: l.hide_render=k!='a' or MODO!=q
    for l in IT: l.hide_render=k!='a' or MODO!='templo'
    for l in IS: l.hide_render=k!='a' or MODO!='tienda'
    for l in IB: l.hide_render=k!='b' or MODO!='templo'
    X0,X1=-12.9+27*(CO+bx0_),-12.9+27*(CO+bx1_)
    for l in OA+OB+NA+N1+N2+NB+NS+DS:
        d=l.data.energy; x,y=l.location.x,l.location.y; gx=max(X0-x,0,x-X1); gy=max([-8.6,-27.2,-45][FIL]-y,0,y-[10,-8.2,-26][FIL])
        if math.hypot(gx,gy)>1.0+.55*math.sqrt(d): l.hide_render=True
    for l in N1+N2: l.hide_render=True
def aux(t):
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+t+'.png')
import time; q=time.time(); which=MODO
S.render.use_border=False
T_.visible_camera=which!='i1'; r=S.render; r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=bx0_,bx1_,by0_,by1_
for k in 'mab': capa(k,False); rn('L'+k+'_'+which+'.png'); print(k,time.time()-q,flush=True)
aux('_'+which)
print('FIN',flush=True)
