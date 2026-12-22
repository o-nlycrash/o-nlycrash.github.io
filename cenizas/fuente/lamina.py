import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
os.chdir('/home/claude/demo/jg'); random.seed(11)
SMP=int(sys.argv[1])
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


V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); idx=np.concatenate([np.array(f) for f in F]); st=np.r_[0,np.cumsum(cnt)[:-1]]
C=V[idx]; cen=np.add.reduceat(C,st)/cnt[:,None]
x0,x1,y0,y1,hw=-5.7,-1.2,0,4.3,2.25
inh=(cen[:,0]>x0-.75)&(cen[:,0]<x1+.75)&(cen[:,1]>y0-.6)&(cen[:,1]<y1+.6)
roof=inh&((cen[:,2]>hw-.12)|((cen[:,1]<y0+.3)&(cen[:,2]>.86))); roof|=inh&((cen[:,0]<x0-.18)|(cen[:,0]>x1+.18))&(cen[:,2]>1.72); roof&=~((cen[:,0]<x0-.5)&(cen[:,2]<1.9))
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
            else: c=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=20;r.inputs['From Max'].default_value=50; L.new(c.outputs['View Z Depth'],r.inputs[0]); L.new(r.outputs[0],e.inputs[0])
    return m

PX=104; WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX)
paint=mk('paint')
def setm(m):
    for o in(W_,T_): o.data.materials.clear(); o.data.materials.append(m)
setm(paint)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co
el=math.radians(49); tgt=Vector((.6,.9,.8)); co.location=tgt+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler(); c.clip_end=200
S.render.engine='CYCLES'; S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.19,.34,1)
up_=lambda p:(p[0]-tgt.x,(p[1]-tgt.y)*math.sin(el)+(p[2]-tgt.z)*math.cos(el))
# recorte del interior (metros de pantalla)
bx0,by0=up_((-6.4,-.9,0)); bx1,by1=up_((-.5,4.9,5.75)); fx=lambda m:m/WM+.5; fy=lambda m:m/HM+.5
by1=min(by1,HM/2)
B=[round(fx(bx0)*W),round(fy(by0)*H),round(fx(bx1)*W),round(fy(by1)*H)]
json.dump({'P':P,'win':WIN,'tgt':list(tgt),'WM':WM,'HM':HM,'W':W,'H':H,'B':B},open('r/m.json','w'))
def rn(f): S.render.filepath=os.path.abspath('r/'+f); bpy.ops.render.render(write_still=True)
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
up=lambda p,z,dy=0:(p[0],p[1]+dy,p[2]+z)
s=bpy.data.lights.new('m','SUN'); s.energy=1.5;s.color=(.42,.62,1);s.angle=.03; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
LA=[lt(up(P['hogar'],.35,-.35),190,.2),lt(up(P['ant'],.15,-.12),45),lt(P['farol'],70,.1,(1,.55,.2))]+[lt((a,b-.35,z),9,.12,(1,.5,.18)) for a,b,z in WIN]
L1=[lt((-3.45,1.0,1.5),75,.2)]; L2=[lt(up(P['vela'],.5),55,.1,(1,.52,.22)),lt((-3.45,2.2,2.05),110,.35,(1,.58,.30))]
LB=[lt(up(P['b1'],.6),230,.15),lt(up(P['b2'],.6),230,.15)]
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k,interior):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.95 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    for l in LA: l.hide_render=k!='a'
    for l in L1: l.hide_render=k!='a' or interior
    for l in L2: l.hide_render=k!='a' or not interior
    for l in LB: l.hide_render=k!='b'
def aux(t):
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+t+'.png')
import time; q=time.time(); which=sys.argv[2]
if which=='fuera':
    for k in 'mab': capa(k,False); rn('L'+k+'0.png'); print(k,time.time()-q,flush=True)
    aux('0')
else:
    T_.visible_camera=False; r=S.render; r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_min_y,r.border_max_x,r.border_max_y=B[0]/W,B[1]/H,B[2]/W,B[3]/H
    for k in 'mab': capa(k,True); rn('L'+k+'1.png'); print(k,time.time()-q,flush=True)
    aux('1')
print('FIN',flush=True)
