import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
ARG=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]; BASE=os.path.dirname(os.path.abspath(__file__)); os.chdir(BASE); os.makedirs(ARG[3],exist_ok=True); sys.argv=['x']+ARG; random.seed(77)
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
CAJ=[];CIR=[];WIN=[];NI=set()
NEG=(.02,.03,.035); CARB=(.13,.08,.05); S3=(.215,.225,.24); S4=(.155,.165,.185)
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
def crate(x,y,s):
    newgrp(); box(x,x+s,y,y+s,.03,s,DWOOD)
    for i in range(4): box(x+.02+i*(s-.04)/4,x+(i+1)*(s-.04)/4,y-.03,y,.05,s-.02,col(PLK,.2),0,.01); box(x+.02+i*(s-.04)/4,x+(i+1)*(s-.04)/4,y,y+s,s,s+.03,col(PLK,.2),0,.01)
    for z in(.08,s-.05): box(x-.03,x+s+.03,y-.07,y-.03,z-.04,z+.06,col(WOOD),0,.012)
    for a in(0,s): box(x+a-.05,x+a+.05,y-.075,y-.03,.03,s+.03,col(WOOD),0,.012); box(x+a-.05,x+a+.05,y-.05,y+s+.03,s+.03,s+.07,col(WOOD),0,.012)
def lamp(x,y,s=1):
    newgrp(); beam((x,y,0),(x,y,2.6),.14,.14,col(WOOD)); beam((x-.06*s,y,2.45),(x+.62*s,y,2.45),.1,.1,col(WOOD)); beam((x+.04*s,y,2.1),(x+.32*s,y,2.42),.07,.07,col(WOOD)); box(x-.2,x+.2,y-.2,y+.2,0,.2,col(STONE2),.03,.04)
    newgrp(); lx=x+.52*s; beam((lx,y,2.2),(lx,y,2.42),.025,.025,IRON); cyl(lx,y,2.12,2.24,.15,.03,IRON,6); cyl(lx,y,1.84,2.12,.09,.1,(1,.6,.2),6); cyl(lx,y,1.78,1.84,.14,.14,IRON,6)
    for k in range(6): a=k*math.pi/3; beam((lx+.115*math.cos(a),y+.115*math.sin(a),1.82),(lx+.125*math.cos(a),y+.125*math.sin(a),2.13),.02,.02,IRON)
    return(lx,y,1.95)
def fence(pts):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        L=math.hypot(x1-x0,y1-y0); n=int(L/.27); 
        for z in(.35,.72): beam((x0,y0+.05,z),(x1,y1+.05,z),.07,.05,col(DWOOD))
        for i in range(n): 
            t=i/n; h=U(.85,1.1); prism([(-.08,0),(.08,0),(.08,h-.12),(0,h),(-.08,h-.12)],0,.06,col(WOOD,.25),plane((x0+(x1-x0)*t,y0+(y1-y0)*t,0),(1,U(-.03,.03),U(-.05,.05)),(0,0,1)),.012)
def pine(x,y,s=1):
    newgrp(); cyl(x,y,0,1*s,.17*s,.13*s,DWOOD,8); n=8
    for k in range(n):
        z=(.55+k*.52)*s; r=(1.45-k*.165)*s; h=.95*s; m=20; g=.75+k*.055; v=[Vector((x,y,z+h))]
        ro=U(0,1)
        for i in range(m): a=i*2*math.pi/m+ro; rr=r*(1 if i%2 else .74)*U(.9,1.08); v.append(Vector((x+rr*math.cos(a),y+rr*math.sin(a),z-(.16*s if i%2 else 0)+U(-.04,.04))))
        p=random.random()
        for i in range(m): add([v[0],v[1+i],v[1+(i+1)%m]],[(0,1,2)],col((.045*g*1.1,.115*g,.085*g),.22),p)
def rock(x,y,r):
    newgrp()
    for k in range(3):
        a=U(0,6);R_=r*(1-.28*k);n=7;cx,cy=x+U(-.3,.3)*r*k,y+U(-.3,.3)*r*k
        prism([(cx+R_*U(.8,1.1)*math.cos(i*2*math.pi/n+a),cy+R_*U(.75,1)*math.sin(i*2*math.pi/n+a)) for i in range(n)],0,r*(.45+.3*k),col(STONE,.12),Matrix(),r*.22)
def seco(x,y,s):
    newgrp(); c=(.10,.085,.075)
    def r(p,dv,L,w,n):
        q=p+dv*L; beam(p,q,w,w,col(c,.15))
        if n: 
            for k in range(2 if n<3 else 3): v=(dv+Vector((U(-.75,.75),U(-.3,.3),U(-.05,.35)))).normalized(); r(q-dv*L*.04,v,L*U(.62,.8),w*.62,n-1)
    r(Vector((x,y,0)),Vector((U(-.1,.1),0,1)).normalized(),1.05*s,.26*s,3)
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
def rocon(x,y,r):
    n=random.choice((5,6,7)); a0=U(0,6); prism([(r*U(.8,1.1)*math.cos(a0+k*6.283/n),r*U(.7,1)*math.sin(a0+k*6.283/n)) for k in range(n)],0,r*U(.8,1.2),col(S3,.15),Matrix.Translation((x,y,0)),r*.3)
def cristal(x,y,s=1):
    newgrp()
    for a,b,h,t in((0,0,.85,.05),(.22,.05,.55,.35),(-.20,-.02,.6,-.3),(.07,-.2,.4,.1),(-.1,.18,.7,-.1)): beam((x+a*s,y+b*s,-.02),(x+a*s+math.sin(t)*h*s*.6,y+b*s,h*s),.15*s,.13*s,(.10,.55,.98),.5)
    [rocon(x+U(-.35,.35)*s,y+U(-.3,.3)*s,.12*s) for _ in range(5)]; CIR.append((round(x,2),round(y,2),round(.3*s,2))); P.setdefault('_cri',[]).append((x,y-.35,.7*s))
def tela(x,y,z,s,lado):      # telarana en esquina
    newgrp(); M=plane((x,y,z),(lado,0,0),(0,0,-1)); g=(.42,.44,.46)
    for k in range(4): a=k*math.pi/6; prism([(0,0),(s*math.cos(a)-.006,s*math.sin(a)),(s*math.cos(a)+.006,s*math.sin(a)+.008)],0,.006,g,M,.001)
    for q in(.4,.7,.95):
        for k in range(3): a,b=k*math.pi/6,(k+1)*math.pi/6; p1=(s*q*math.cos(a),s*q*math.sin(a)); p2=(s*q*math.cos(b),s*q*math.sin(b)); m=((p1[0]+p2[0])/2*.93,(p1[1]+p2[1])/2*.93); prism([p1,m,p2,(m[0]*1.03,m[1]*1.03)],0,.005,g,M,.001)
def ceniza(x,y,s=1):
    newgrp()
    for k,(a,b) in enumerate(((1,.10),(.72,.18),(.42,.25))): prism([(a*s*U(.85,1.1)*.55*math.cos(q*.7854),a*s*U(.85,1.1)*.40*math.sin(q*.7854)) for q in range(8)],.03,b*s,col((.23,.215,.21),.1),Matrix.Translation((x,y,0)),.06*s)
    for _ in range(3): rocon(x+U(-.5,.5)*s,y+U(-.4,.4)*s,.06)
def leña(x,y): newgrp(); [beam((x-.42+U(-.05,.05),y+k*.13-.2,.09),(x+.42+U(-.05,.05),y+k*.13-.2+U(-.05,.05),.09),.12,.12,col(CARB,.25)) for k in range(4)]
def banca(x,y,h):
    newgrp(); w,d=(1.7,.42) if h else (.42,1.5)
    for k in range(2):
        if h: box(x-w/2,x+w/2,y-d/2+k*d/2+.01,y+k*d/2-.01,.40,.49,col(PLK,.15),0,.015)
        else: box(x-w/2+k*w/2+.01,x+k*w/2-.01,y-d/2,y+d/2,.40,.49,col(PLK,.15),0,.015)
    for s in(-1,1): (box(x+s*w*.36-.09,x+s*w*.36+.09,y-d/2+.04,y+d/2-.04,.04,.4,col(WOOD),0,.02) if h else box(x-w/2+.04,x+w/2-.04,y+s*d*.36-.09,y+s*d*.36+.09,.04,.4,col(WOOD),0,.02))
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
POT=[(.75,.12,.08),(.12,.25,.65),(.15,.45,.14),(.62,.40,.08),(.42,.14,.50)]
# ================= PUERTO BRUMA =================
UM=257.1; FM=10.9
wx=lambda u:UM+u
wy=lambda f:FM-f
WY=wy(2.6); GU=14.0; GX=wx(GU); QF=33.0; ZA=-1.1       # QF: borde del muelle, ZA: nivel del agua
TEJA=(.25,.075,.045); COBRE=(.075,.165,.140); PIZ2=(.115,.12,.145)
def caja_(u0,u1,f0,f1): CAJ.append((round(wx(u0),2),round(wx(u1),2),round(wy(f1),2),round(wy(f0),2)))
def tapon(u,f,r): CIR.append((round(wx(u),2),round(wy(f),2),round(r,2)))
def nz(x,y,s=.45,k=3): return noise.noise(Vector((x*s,y*s,k)))
def lleva(i0,dx,dy,claves=None,w0=None):           # traslada todo lo creado desde el vertice i0
    d=Vector((dx,dy,0))
    for i in range(i0,len(Vx)): Vx[i]=Vector(Vx[i])+d
    for k in (claves or []): P[k]=(P[k][0]+dx,P[k][1]+dy,P[k][2])
    if w0 is not None:
        for i in range(w0,len(WIN)): WIN[i]=(WIN[i][0]+dx,WIN[i][1]+dy,WIN[i][2])
EDI=[]     # edificios: nombre, i0,i1, x0,x1,y0,y1,hw, puerta(a,b), rect pantalla
AGUA=[]
PIE=[(12.5,15.5,33,47.0),(8.2,12.5,44.6,47.0),(41.0,43.6,33,46.2),(43.6,47.0,43.6,46.2),(15.5,21.2,36.3,38.3)]        # muelles
ISL=(49.6,46.4,3.5,2.9)                                          # islote del faro
def en_pie(u,f): return any(a<=u<=b and c-.7<=f<=d for a,b,c,d in PIE) or isla(u,f)
def muelle(u,f): return any(a<=u<=b and c-.6<=f<=d for a,b,c,d in PIE) and all(en_pie(u+p,f+q) for p,q in((.12,0),(-.12,0),(0,.12),(0,-.12)))
def isla(u,f): return ((u-ISL[0])/ISL[2])**2+((f-ISL[1])/ISL[3])**2<1
def paso(u,f):
    if f<3.35 and not(GU-1.35<u<GU+1.35): return False
    if muelle(u,f) or isla(u,f): return True
    return .5<u<53.5 and f<QF-.28
# ---------- suelo empedrado
random.seed(301)
AVE=lambda u,f:abs(u-GU+.1*math.sin(f*2.1)+.08*math.sin(f*4.7))<2.05
CAL=lambda u,f:12.35+.1*math.sin(u*2.1)+.08*math.sin(u*5.3)<f<16.3+.1*math.sin(u*1.7)
PLZ=lambda u,f:((u-GU)/4.6)**2+((f-22.0)/3.9)**2<1
MUE=lambda u,f:f>26.4+.1*math.sin(u*1.9) and f<QF-.42
def emp(u,f): return AVE(u,f) or CAL(u,f) or PLZ(u,f) or MUE(u,f)
newgrp(); pave(lambda x,y:(lambda u,f:emp(u,f) and not PLZ(u,f) and not MUE(u,f))(x-UM,FM-y),wx(-1),wx(55),wy(27.2),wy(1.8),PAVE,(.42,.62),(.4,.95))
newgrp(); pave(lambda x,y:MUE(x-UM,FM-y),wx(-1),wx(55),wy(QF-.35),wy(26.2),(.225,.225,.22),(.55,.72),(.7,1.35),.01)
newgrp(); r=1.35
while r<4.9:
    dr=U(.5,.62); n=int(2*math.pi*r/.72); a0=U(0,1)
    for i in range(n):
        a,b=a0+i*2*math.pi/n+.018/r*1.2,a0+(i+1)*2*math.pi/n-.018/r*1.2; r0,r1=r+.02,r+dr-.02; sy=.86
        q=[(GX+R_*math.cos(t),wy(22)+R_*sy*math.sin(t)) for R_,t in((r0,a),(r1,a+.02/r),(r1,b-.02/r),(r0,b))]; mx=sum(p[0] for p in q)/4; my=sum(p[1] for p in q)/4
        if PLZ(mx-UM,FM-my) and random.random()>.01: prism(q,-.1,.055+U(-.018,.022),col((.225,.222,.21) if int(r*2)%3 else (.27,.255,.23),.17,.05),Matrix(),.04)
    r+=dr
# ---------- borde del muelle: sillares y cara al agua
random.seed(303); newgrp(); x=wx(-1)
def corta(u0,u1): return any(a<(u0+u1)/2<b and c<34 for a,b,c,d in PIE)
while x<wx(55):
    w=U(.85,1.4); u0,u1=x-UM,x+w-UM; box(x+.012,x+w-.012,wy(QF)-.10,wy(QF)+.46,-.12,.075 if corta(u0,u1) else .13,col(STONE2,.12),.008,.04); x+=w
newgrp(); masonry(56,1.75,plane((wx(-1),wy(QF)+.0,-1.75),(1,0,0),(0,0,1)),(),(.17,.185,.19),(.30,.44)); box(wx(-1),wx(55),wy(QF)+.02,wy(QF)+.9,-1.8,-.12,(.07,.075,.08))
for i in range(60): u=U(-.5,54.5); newgrp() if i%6==0 else None; box(wx(u),wx(u)+U(.2,.6),wy(QF)-.15,wy(QF)-.11,ZA+U(-.02,.03),ZA+U(.10,.34),col((.055,.105,.055),.3),.02,.01)     # algas
# ---------- muralla y puerta
random.seed(305)
def puerta(X,luz):
    torre(X-2.85); torre(X+2.85)
    newgrp(); box(X-1.75,X+1.75,WY-.2,WY+1.0,2.55,3.05,(.09,.09,.095)); masonry(3.5,3.0,plane((X-1.75,WY-.2,0),(1,0,0),(0,0,1)),[(.35,3.15,0,1.75),(.55,2.95,1.75,2.15),(.95,2.55,2.15,2.5)],STONE2,(.24,.34))
    for i in range(11): a_,b_=math.pi*i/11+.015,math.pi*(i+1)/11-.015; prism([(R_*math.cos(t),1.45+R_*math.sin(t)*.78) for R_,t in((1.38,a_),(1.72,a_),(1.72,b_),(1.38,b_))],0,.2,col((.33,.315,.29),.1),plane((X,WY-.24,0),(1,0,0),(0,0,1)),.03)
    newgrp(); box(X-1.6,X+1.6,WY-.32,WY+1.05,3.0,3.14,col(STONE2),0,.04)
    for i in range(4): newgrp(); q=X-1.58+i*.86; box(q,q+.56,WY-.34,WY-.02,3.14,3.62,col(STONE,.14),.01,.04)
    newgrp(); box(X-1.4,X+1.4,WY+.35,WY+.4,0,2.5,luz,0,0)
    for i in range(9): beam((X-1.28+i*.32,WY-.06,1.95),(X-1.28+i*.32,WY-.06,2.6),.06,.06,IRON); prism([(-.05,0),(.05,0),(0,-.16)],-.03,.03,IRON,plane((X-1.28+i*.32,WY-.06,1.95),(1,0,0),(0,0,1)),.004)
    beam((X-1.4,WY-.08,2.12),(X+1.4,WY-.08,2.12),.06,.06,IRON)
muro(wx(-3),GX-3.7); muro(GX+3.7,wx(57)); puerta(GX,(.02,.045,.06)); torre(wx(35.5)); torre(wx(1.2)); torre(wx(52.8))
caja_(GU-4.05,GU-1.35,-1,3.2); caja_(GU+1.35,GU+4.05,-1,3.2); caja_(GU-1.4,GU+1.4,-1,2.85); P['puerta']=(GX,WY-.35,0)
for u in(33.9,51.2): caja_(u,u+3.2,-1,3.45)
caja_(-1,2.8,-1,3.45)
P['b1']=brazier(wx(GU-2.1),wy(4.3)); P['b2']=brazier(wx(GU+2.1),wy(4.3)); tapon(GU-2.1,4.3,.42); tapon(GU+2.1,4.3,.42)
# ---------- casas nuevas (usa casa() del pueblo)
CAS={}; YESO=PLAST
def edif(k,nom,u,f,w,d,hw,ri,dx,eje,tj,vs,ch,yeso):
    """u,f: esquina izquierda del frente"""
    global PLAST
    x0=wx(u); y0=wy(f); PLAST=yeso; CAS[k]=(x0,x0+w,y0,y0+d,hw,ri,x0+dx,eje,tj); i0=len(F); casa(k,[x0+q for q in vs],(x0+ch[0],y0+d-ch[1])); PLAST=YESO
    EDI.append(dict(k=k,n=nom,i0=i0,i1=len(F),x0=x0,x1=x0+w,y0=y0,y1=y0+d,hw=hw,pu=(x0+dx-.55,x0+dx+.55),alto=hw+ri+.55))
    g=.18                                          # paredes para el juego
    for a,b,c_,e in((x0-.1,x0+g,y0-.1,y0+d),(x0+w-g,x0+w+.1,y0-.1,y0+d),(x0-.1,x0+w+.1,y0+d-g,y0+d+.1),(x0-.1,x0+dx-.5,y0-.1,y0+.2),(x0+dx+.5,x0+w+.1,y0-.1,y0+.2)): CAJ.append(tuple(round(q,2) for q in(a,b,c_,e)))
    newgrp(); pave(lambda x,y:x0+dx-.75<x<x0+dx+.75,x0+dx-.75,x0+dx+.75,y0-.9,y0-.1,(.22,.21,.21),(.3,.42),(.35,.6),0)
    piso(x0,x0+w,y0,y0+d)
    return x0,x0+w,y0,y0+d-.2
def fur(x0,x1,y0,y1): CAJ.append(tuple(round(q,2) for q in(x0,x1,y0,y1)))
random.seed(311)
IL={}      # luces interiores
# capitania
x0,x1,y0,yb=edif('K','Capitanía',19.0,12.0,6.6,4.9,2.6,2.2,3.3,'y',PIZ2,(.65,1.5,4.75,5.75),(5.4,1.2),(.40,.43,.44))
alf(x0+3.3,y0+1.0,.8,.5,(.06,.12,.21)); estante(x0+.3,yb,1.5,(.14,.62,1.10,1.58),'libros'); estante(x0+4.8,yb,1.5,(.14,.62,1.10,1.58),'libros'); cofre(x0+.75,y0+.65); fur(x0+.3,x0+1.8,yb-.5,yb); fur(x0+4.8,x0+6.3,yb-.5,yb); fur(x0+.35,x0+1.15,y0+.4,y0+.9)
newgrp(); mx,my=x0+3.3,yb-1.55
for i in range(4): box(mx-1.05,mx+1.05,my-.5+i*.25,my-.26+i*.25,.72,.80,col(PLK,.15),0,.012)
for p in(-.9,.9):
    for q in(-.38,.38): beam((mx+p,my+q,.05),(mx+p,my+q,.72),.12,.12,col(WOOD))
newgrp(); box(mx-.72,mx+.5,my-.38,my+.38,.80,.812,(.50,.43,.29),0,.004); box(mx-.55,mx-.1,my-.2,my+.15,.812,.816,(.16,.26,.30),0,.002); box(mx+.0,mx+.35,my-.28,my+.0,.812,.816,(.25,.33,.18),0,.002); beam((mx-.4,my-.3,.83),(mx+.3,my+.28,.83),.02,.02,(.5,.06,.05)); fur(mx-1.05,mx+1.05,my-.5,my+.5)
newgrp(); cyl(mx+.8,my+.1,.80,.82,.09,.09,IRON,10); cyl(mx+.8,my+.1,.82,.95,.03,.03,(.6,.55,.42),8); P['cK']=(mx+.8,my+.1,.95)
newgrp(); M=plane((mx,yb-.05,1.72),(1,0,0),(0,0,1)); n=8
for i in range(16): a,b=i*math.pi/8,(i+1)*math.pi/8; prism([(.40*math.cos(a),.40*math.sin(a)),(.48*math.cos(a),.48*math.sin(a)),(.48*math.cos(b),.48*math.sin(b)),(.40*math.cos(b),.40*math.sin(b))],0,.08,col(PLK,.1),M,.01)
for i in range(4): a=i*math.pi/4; beam((mx-.56*math.cos(a),yb-.10,1.72-.56*math.sin(a)),(mx+.56*math.cos(a),yb-.10,1.72+.56*math.sin(a)),.05,.05,col(PLK,.1))
IL['K']=[(mx,y0+1.7,2.3,75),(mx,yb-.6,2.2,40)]
# tienda de marea
x0,x1,y0,yb=edif('S','Almacén de marea',28.5,12.0,6.4,4.7,2.5,1.95,1.5,'x',(.19,.125,.075),(3.1,4.3,5.5),(5.6,1.3),(.50,.44,.34))
estante(x0+.35,yb,2.6,(.14,.62,1.10,1.58),'loza'); estante(x0+3.2,yb,2.8,(.14,.62,1.10,1.58),'frascos'); fur(x0+.2,x1-.2,yb-.5,yb)
newgrp(); mx,my=x0+4.2,y0+2.35
for i in range(9): box(mx-1.5+i*.333,mx-1.5+(i+1)*.333-.012,my-.32,my-.26,.05,.88,col(PLK,.15),0,.012)
box(mx-1.5,mx+1.5,my-.26,my+.28,.05,.88,col(WOOD)); newgrp(); box(mx-1.6,mx+1.6,my-.4,my+.36,.88,.98,col((.36,.20,.095)),0,.025); fur(mx-1.6,mx+1.6,my-.35,my+.3)
for q,c in((-1.2,(.25,.55,.60)),(-.95,(.62,.15,.10)),(-.7,(.20,.45,.18))): newgrp(); cyl(mx+q,my,.98,1.14,.07,.07,c,9); cyl(mx+q,my,1.14,1.22,.07,.025,c,9)
newgrp(); cyl(mx+.9,my,.98,1.0,.09,.09,IRON,10); cyl(mx+.9,my,1.0,1.13,.03,.03,(.6,.55,.42),8); P['cS']=(mx+.9,my,1.13)
newgrp(); M=Matrix.Translation((x0+.7,y0+1.9,0)); barrel(x0+.65,y0+2.3,.85); barrel(x0+.6,y0+3.0,.8); tapon(x0+.65-UM,FM-y0-2.3,.3); tapon(x0+.6-UM,FM-y0-3.0,.28); alf(x0+1.5,y0+.95,.7,.45,(.07,.16,.13))
IL['S']=[(x0+2.2,y0+1.6,2.2,62),(x0+4.8,y0+1.3,2.2,55)]
# taberna El Ancla Rota
x0,x1,y0,yb=edif('T','Taberna El Ancla Rota',18.4,25.0,9.0,5.4,2.6,2.5,4.5,'x',TEJA,(1.0,2.4,6.6,8.0),(1.5,1.4),(.47,.37,.26))
hogar(x0+1.5,yb,'hT'); fur(x0+.7,x0+2.3,yb-.6,yb)
newgrp(); mx,my=x0+6.3,yb-1.45
for i in range(11): box(mx-1.8+i*.333,mx-1.8+(i+1)*.333-.012,my-.30,my-.24,.05,.92,col(PLK,.15),0,.012)
box(mx-1.8,mx+1.85,my-.24,my+.26,.05,.92,col(WOOD)); newgrp(); box(mx-1.9,mx+1.95,my-.38,my+.34,.92,1.02,col((.36,.20,.095)),0,.025); fur(mx-1.9,mx+1.95,my-.33,my+.3)
for q in(-1.4,-1.1,.2,.5,1.3): newgrp(); cyl(mx+q,my+U(-.1,.1),1.02,1.18,.065,.07,col(PLK),9); cyl(mx+q,my,1.17,1.21,.055,.055,(.62,.55,.40),9)
for i in range(4): barrel(x0+5.0+i*.78,yb-.4,.82)
fur(x0+4.6,x0+8.1,yb-.75,yb)
for u_,v_,k in((1.6,1.75,'cT0'),(3.6,2.9,'cT1'),(7.3,1.5,'cT2')):
    X,Y=x0+u_,y0+v_; mesa4(X,Y,k,.55,.42); fur(X-.55,X+.55,Y-.42,Y+.42); [silla(X+a,Y+b) for a,b in((-.85,0),(.85,0),(0,-.68))]; newgrp(); cyl(X-.28,Y+.12,.78,.93,.06,.065,col(PLK),9)
alf(x0+4.5,y0+.9,.85,.45,(.24,.05,.04)); IL['T']=[(x0+2.6,y0+2.2,2.3,95),(x0+6.8,y0+1.9,2.3,100)]
newgrp(); M=plane((x0+4.5,yb-.05,1.75),(1,0,0),(0,0,1)); c=(.16,.17,.19); prism([(-.05,-.55),(.05,-.55),(.05,.5),(-.05,.5)],.02,.09,c,M,.01); prism([(-.26,.28),(.26,.28),(.26,.36),(-.26,.36)],.02,.09,c,M,.01)       # ancla en la pared
for i in range(8): a,b=math.pi+.35+i*(math.pi-.7)/8,math.pi+.35+(i+1)*(math.pi-.7)/8; prism([(.42*math.cos(a),-.10+.45*math.sin(a)),(.52*math.cos(a),-.10+.55*math.sin(a)),(.52*math.cos(b),-.10+.55*math.sin(b)),(.42*math.cos(b),-.10+.45*math.sin(b))],.02,.09,c,M,.008)
# casa del pescador
x0,x1,y0,yb=edif('A','Casa del pescador',4.0,12.0,5.0,4.5,2.4,2.0,1.5,'y',SLATE,(3.3,4.35),(4.1,1.2),(.43,.42,.38))
cama(x0+.32,yb-.05,(.08,.16,.20)); hogar(x0+2.2,yb,'hA'); estante(x0+3.2,yb,1.45,(.14,.62,1.10),'loza'); mesa4(x0+3.5,y0+1.7,'cA'); silla(x0+2.65,y0+1.7); silla(x0+3.5,y0+1.0); cofre(x0+.75,y0+1.25); alf(x0+1.6,y0+1.0,.6,.4,(.07,.13,.20))
fur(x0+.25,x0+1.3,yb-2.0,yb); fur(x0+1.45,x0+2.95,yb-.6,yb); fur(x0+3.2,x0+4.7,yb-.5,yb); fur(x0+2.95,x0+4.05,y0+1.35,y0+2.05); IL['A']=[(x0+1.8,y0+1.9,2.2,62),(x0+3.8,y0+1.5,2.2,45)]
# casa del carpintero
x0,x1,y0,yb=edif('B','Casa del carpintero',38.6,12.0,4.8,4.4,2.4,1.9,3.4,'y',TEJA,(.8,1.9),(.9,1.2),(.52,.45,.33))
cama(x0+3.6,yb-.05,(.24,.07,.05)); hogar(x0+2.6,yb,'hB'); estante(x0+.3,yb,1.4,(.14,.62,1.10),'loza'); mesa4(x0+1.4,y0+1.7,'cB'); silla(x0+.55,y0+1.7); silla(x0+1.4,y0+1.0); cofre(x0+.7,y0+.55); alf(x0+3.4,y0+1.0,.6,.4,(.22,.05,.04))
fur(x0+3.5,x0+4.6,yb-2.0,yb); fur(x0+1.85,x0+3.35,yb-.6,yb); fur(x0+.3,x0+1.7,yb-.5,yb); fur(x0+.85,x0+1.95,y0+1.35,y0+2.05); IL['B']=[(x0+1.8,y0+1.9,2.2,58),(x0+3.4,y0+1.3,2.2,45)]
# casa de la viuda del mar
x0,x1,y0,yb=edif('C','Casa de la viuda',46.4,12.0,5.0,4.5,2.4,1.9,2.5,'x',PIZ2,(.95,4.05),(.9,1.3),(.44,.40,.42))
cama(x0+.32,yb-.05,(.15,.09,.20)); estante(x0+1.5,yb,1.3,(.14,.62,1.10,1.58),'libros'); hogar(x0+3.9,yb,'hC'); mesa4(x0+3.8,y0+1.7,'cC'); silla(x0+2.95,y0+1.7); silla(x0+3.8,y0+1.0); cofre(x0+.75,y0+.9); alf(x0+2.4,y0+1.1,.65,.42,(.16,.07,.20))
fur(x0+.25,x0+1.3,yb-2.0,yb); fur(x0+1.5,x0+2.8,yb-.5,yb); fur(x0+3.15,x0+4.65,yb-.6,yb); fur(x0+3.25,x0+4.35,y0+1.35,y0+2.05); IL['C']=[(x0+2.0,y0+1.9,2.2,58),(x0+3.9,y0+1.4,2.2,45)]
# ---------- deposito grande (el mismo del pueblo, techo de cobre)
random.seed(321); _s=SLATE; SLATE=COBRE; iv=len(Vx); w0=len(WIN); i0=len(F); DX0,DX1,DY0,DY1,DHW=15.4,38.6,0.0,8.2,2.7; DR=2.9; DXM=27.0; LOCK=[]; deposito(); interior_deposito(); SLATE=_s
ddx,ddy=wx(29.6)-DX0,wy(25.0); cl=['da%d'%i for i in range(6)]+['buzon']; P['db1']=brazier(24.05,-1.35); P['db2']=brazier(29.95,-1.35); lleva(iv,ddx,ddy,cl+['db1','db2'],w0); LOCK=[[round(a+ddx,3),round(b+ddy,3)] for a,b in LOCK]
EDI.append(dict(k='D',n='Depot',i0=i0,i1=len(F),x0=DX0+ddx,x1=DX1+ddx,y0=ddy,y1=DY1+ddy,hw=DHW,pu=(DXM-1.4+ddx,DXM+1.4+ddx),alto=6.4,dep=1)); XM_=DXM+ddx
def dc(a,b,c,d): fur(a+ddx,b+ddx,c+ddy,d+ddy)
dc(15.3,15.65,-.1,8.2); dc(38.35,38.7,-.1,8.2); dc(15.3,38.7,7.95,8.3); dc(15.3,25.6,-.1,.2); dc(28.4,38.7,-.1,.2); [dc(q-.5,q+.5,a,b) for q in(16.5,18.5,20.5,22.5,24.5,29.5,31.5,33.5,35.5,37.5) for a,b in((7.02,7.8),(3.97,4.8))]; [dc(q-.07,q+.07,a,b) for q in(17.5,19.5,21.5,23.5,25.5,28.5,30.5,32.5,34.5,36.5) for a,b in((6.5,7.7),(3.45,4.7))]; [dc(*q) for q in((25.75,28.25,6.4,8),(15.6,25.6,7.6,8),(28.4,38.4,7.6,8),(15.6,25.6,4.62,4.92),(28.4,38.4,4.62,4.92),(24.3,24.9,.5,1.0),(15.6,16.25,.2,2.7),(37.75,38.4,.2,2.7),(18.05,18.95,1.0,2.05),(35.05,35.95,1.0,2.05))]
IL['D']=[(ddx+q,ddy+r,2.3,95) for q in(18,22.5,27,31.5,36) for r in(1.9,5.7)]
newgrp(); pave(lambda x,y:XM_-2.8<x<XM_+2.8,XM_-2.8,XM_+2.8,wy(26.9),wy(25.1),(.27,.255,.23),(.42,.55),(.5,.85),.0)
"""FIN CASAS"""
# ---------- monumento del ancla en la plaza
random.seed(331); X,Y=GX,wy(22.0)
for k,(r,z0,z1) in enumerate(((1.25,0,.22),(.95,.22,.46),(.62,.46,.98))): newgrp(); prism([(X+r*math.cos(i*math.pi/4+.39),Y+r*.92*math.sin(i*math.pi/4+.39)) for i in range(8)],z0,z1,col(STONE2,.08),Matrix(),.05)
tapon(GU,22,1.22); c=(.13,.17,.165); newgrp(); beam((X,Y,.9),(X,Y,3.0),.17,.17,c); beam((X-.62,Y,2.62),(X+.62,Y,2.62),.13,.13,c)
for i in range(10): a,b=math.pi+.25+i*(math.pi-.5)/10,math.pi+.25+(i+1)*(math.pi-.5)/10; beam((X+.92*math.cos(a),Y,1.95+.92*math.sin(a)),(X+.92*math.cos(b),Y,1.95+.92*math.sin(b)),.17,.17,c)
for s in(-1,1): newgrp(); prism([(s*.70,1.55),(s*1.16,1.62),(s*.95,2.12)] if s>0 else [(-.95,2.12),(-1.16,1.62),(-.70,1.55)],-.07,.07,c,plane((X,Y,0),(1,0,0),(0,0,1)),.02)
newgrp(); [beam((X+.17*math.cos(a*.785),Y,3.12+.17*math.sin(a*.785)),(X+.17*math.cos(a*.785+.785),Y,3.12+.17*math.sin(a*.785+.785)),.06,.06,c) for a in range(8)]
for k in range(7): a=k*.52; newgrp() if k==0 else None; beam((X+.35+.09*k,Y-.22-.02*k,1.05-.12*k+(k>3)*.0),(X+.44+.09*k,Y-.24-.02*k,.93-.12*k),.09,.05,IRON,k*1.57)
for u,f,h in((10.9,20.0,False),(17.1,20.0,False),(10.9,24.0,False),(17.1,24.0,False)): banca(wx(u),wy(f),h); tapon(u,f,.42)
# ---------- farolas y braseros
n=0
def far(u,f,s=1):
    global n; P['l%d'%n]=lamp(wx(u),wy(f),s); tapon(u,f,.2); n+=1
for u,f,s in((9.4,16.9,1),(16.9,16.9,-1),(26.4,12.2,-1),(36.8,12.2,1),(44.8,12.2,1),(2.4,12.6,1),(2.0,32.2,1),(10.2,32.2,1),(17.8,32.2,-1),(24.6,32.2,1),(38.6,32.2,1),(45.4,32.2,1),(52.4,32.2,-1),(53.3,13.6,-1),(16.4,26.4,-1)): far(u,f,s)
for u,f,s in((15.15,40.0,-1),(12.85,46.6,1),(43.3,39.5,-1)): far(u,f,s)
P['db3']=brazier(wx(8.2),wy(26.2)); tapon(8.2,26.2,.42)
# ---------- pilotes y tablones de los muelles
random.seed(341)
def tablones(u0,u1,f0,f1):
    newgrp(); a,b,c,d=wx(u0),wx(u1),wy(f1),wy(f0); hor=(u1-u0)>(f1-f0)
    if hor:
        x=a
        while x<b-.05: w=min(U(.24,.34),b-x); q=U(-.05,.06); box(x+.008,x+w-.008,c-q,d+U(-.04,.04),-.02,.075+U(0,.018),col(PLK,.25) if random.random()>.12 else col(WOOD,.2),.004,.012); x+=w
        for y in(c+.25,d-.25): beam((a,y,-.12),(b,y,-.12),.2,.2,col(DWOOD))
    else:
        y=c
        while y<d-.05: w=min(U(.24,.34),d-y); q=U(-.05,.06); box(a-q,b+U(-.04,.04),y+.008,y+w-.008,-.02,.075+U(0,.018),col(PLK,.25) if random.random()>.12 else col(WOOD,.2),.004,.012); y+=w
        for x in(a+.25,b-.25): beam((x,c,-.12),(x,d,-.12),.2,.2,col(DWOOD))
def pilote(u,f,h=.62):
    newgrp(); cyl(wx(u),wy(f),-2.0,h,.15,.145,col((.15,.09,.055),.15),9); cyl(wx(u),wy(f),h,h+.04,.12,.09,col((.24,.17,.10)),9); [cyl(wx(u),wy(f),h-.26+k*.06,h-.21+k*.06,.175,.175,col((.42,.33,.20),.1),9) for k in range(3)]; cyl(wx(u),wy(f),ZA-.02,ZA+.22,.16,.158,(.05,.09,.05),9)
for q in PIE: tablones(*q)
for u,f in((12.5,34.2),(15.5,34.2),(12.5,37.4),(12.5,40.8),(15.5,40.8),(15.5,44.0),(15.5,47.0),(8.2,47.0),(8.2,44.6),(12.0,47.05),(21.2,36.3),(21.2,38.3),(18.4,38.35),(41.0,34.2),(43.6,34.2),(41.0,37.6),(43.6,37.6),(41.0,41.2),(43.6,41.2),(41.0,44.2),(41.0,46.2),(44.6,46.2),(46.2,43.6)): pilote(u,f,U(.55,.72))
# ---------- agua
def lam_agua():
    i0=len(F)
    for i in range(-2,58): 
        for j in range(33,60): x,y=wx(i),wy(j); add([Vector((x,y-1,ZA)),Vector((x+1,y-1,ZA)),Vector((x+1,y,ZA)),Vector((x,y,ZA))],[(0,1,2,3)],(.011,.046,.062),.5)
    AGUA.append((i0,len(F)))
newgrp(); lam_agua()
random.seed(345)
# ---------- barco grande
def barco(cx,cy,L,W,h=1.55,prof=.0,cas=(.20,.105,.055),franja=(.34,.20,.09),mastiles=((-.22,8.6),(.16,9.6)),velas=True,farol=None,popa=True,nm='',esp=1):
    """casco a lo largo de x; proa hacia +x*esp"""
    N=26; nv=7; zq=ZA-.35; T=[i/N for i in range(N+1)]
    an=lambda t:W/2*max(0.0,(1-abs(max(0,(t-.45)/.55))**2.3))*(1-.22*max(0,(.18-t)/.18)**1.5) if t>.0 else W/2*.78
    bo=lambda t:h+.75*max(0,(t-.62)/.38)**2+.55*max(0,(.22-t)/.22)**1.2
    XX=lambda t:cx+esp*(t-.5)*L
    def pt(t,v,s):          # v 0 quilla..1 borda
        z=zq+(bo(t)-zq)*v; w=an(t)*(.62+.38*math.sin(min(1,v*1.15)*math.pi/2)); av=(.05*L*.5)*max(0,(t-.8)/.2)*v; return Vector((XX(t)+esp*av,cy+s*w,z))
    for s in(-1,1):
        for j in range(nv):
            newgrp() if j%3==0 else None; v0,v1=j/nv,(j+1)/nv; c0=franja if j==nv-1 else (.30,.30,.28) if j==nv-3 else cas; i=0
            while i<N:
                m=min(N,i+random.choice((4,5,6,7))); cc=col(c0,.16); p=random.random()
                for k in range(i,m):
                    q=[pt(T[k],v0,s),pt(T[k+1],v0,s),pt(T[k+1],v1-.012,s),pt(T[k],v1-.012,s)]; add(q if s*esp<0 else q[::-1],[(0,1,2,3)],cc,p)
                i=m
        newgrp()                                    # regala
        for k in range(N): a,b=pt(T[k],1,s),pt(T[k+1],1,s); beam(a+Vector((0,0,.04)),b+Vector((0,0,.04)),.16,.12,col(franja,.05))
    newgrp(); q=[pt(0,j/nv,s) for s,js in((-1,range(nv+1)),(1,range(nv,-1,-1))) for j in js]; add(q,[tuple(range(len(q))),tuple(range(len(q)))[::-1]],col(cas))       # espejo de popa
    zd=h-.52; newgrp(); o_=[(XX(t)+esp*.05*L*.5*max(0,(t-.8)/.2),cy-an(t)*.97) for t in T]+[(XX(t)+esp*.05*L*.5*max(0,(t-.8)/.2),cy+an(t)*.97) for t in T[::-1]]; add([Vector((a,b,zd-.03)) for a,b in o_],[tuple(range(len(o_))) if esp>0 else tuple(range(len(o_)))[::-1]],(.17,.095,.05)); newgrp(); y=-W/2                         # cubierta
    while y<W/2:
        w=.23; ts=[t for t in T if an(t)*.96>max(abs(y),abs(y+w))]
        if len(ts)>2:
            a,b=XX(ts[0]),XX(ts[-1]); a,b=min(a,b),max(a,b); x=a
            while x<b-.1: l=min(U(1.6,3.4),b-x); box(x+.01,x+l-.01,cy+y+.006,cy+y+w-.006,zd-.05,zd+U(0,.012),col(PLK,.18),0,.01); x+=l
        y+=w
    if popa:                                            # castillo de popa
        a,b=sorted((XX(.015),XX(.235))); ww=an(.12)*.93; newgrp(); box(a,b,cy-ww,cy+ww,zd,zd+1.45,col(cas,.05),0,.04)
        for i in range(int((b-a)/.42)): newgrp() if i%2 else None; box(a+.02+i*.42,a+.02+(i+1)*.42-.015,cy-ww-.05,cy-ww,zd+.05,zd+1.4,col(PLK,.18),0,.012)
        for i in range(3): q=a+.55+i*(b-a-1.1)/2; newgrp(); box(q-.2,q+.2,cy-ww-.09,cy-ww-.05,zd+.55,zd+1.05,(1,.50,.15),0,.004); WIN.append((q,cy-ww-.12,zd+.8)); [beam((q+s*.23,cy-ww-.11,zd+.5),(q+s*.23,cy-ww-.11,zd+1.1),.07,.08,col(DWOOD)) for s in(-1,1)]; [beam((q-.28,cy-ww-.11,z),(q+.28,cy-ww-.11,z),.07,.09,col(DWOOD)) for z in(zd+.52,zd+1.08)]; beam((q,cy-ww-.1,zd+.55),(q,cy-ww-.1,zd+1.05),.035,.035,DWOOD)
        newgrp(); y=-ww-.1
        while y<ww+.1: box(a-.12,b+.12,cy+y,cy+y+.22,zd+1.45,zd+1.53,col(PLK,.15),0,.012); y+=.235
        for s in(-1,1): newgrp(); beam((a-.1,cy+s*(ww+.05),zd+2.05),(b+.1,cy+s*(ww+.05),zd+2.05),.09,.09,col(franja)); [beam((a+i*(b-a)/7,cy+s*(ww+.05),zd+1.5),(a+i*(b-a)/7,cy+s*(ww+.05),zd+2.05),.07,.07,col(PLK)) for i in range(8)]
        newgrp(); qx=(a+b)/2; [beam((qx+.0,cy+.32*math.cos(k*.785),zd+2.0+.32*math.sin(k*.785)),(qx,cy-.32*math.cos(k*.785),zd+2.0-.32*math.sin(k*.785)),.05,.05,col(PLK)) for k in range(4)]; box(qx-.12,qx+.12,cy-.1,cy+.1,zd+1.5,zd+2.0,col(WOOD))
    for k,(m,al) in enumerate(mastiles):               # mastiles, vergas y velas recogidas
        X=cx+esp*m*L; newgrp(); nn=5; [cyl(X,cy,zd+al*i/nn,zd+al*(i+1)/nn+.02,.17-.02*i,.155-.02*i,col((.23,.135,.07),.1),9) for i in range(nn)]
        for z,lv in((al*.44,W*1.02),(al*.74,W*.72)):
            newgrp(); beam((X,cy-lv,zd+z),(X,cy+lv,zd+z),.13,.13,col(WOOD)) if False else beam((X-lv,cy-.16,zd+z),(X+lv,cy-.16,zd+z),.13,.13,col(WOOD))
            if velas:
                newgrp(); nseg=int(lv*2/.55)
                for i in range(nseg): xa,xb=X-lv*.92+i*lv*1.84/nseg,X-lv*.92+(i+1)*lv*1.84/nseg; r=.17+.07*math.sin((i+.5)/nseg*math.pi*3)**2; M=Matrix.Translation((xa,cy-.20,zd+z-.17))@Matrix.Rotation(math.pi/2,4,'Y'); cyl(0,0,0,xb-xa-.03,r,r,col((.46,.42,.34),.07),8,M); beam((xb-.015,cy-.42,zd+z-.17),(xb-.015,cy-.18,zd+z+.09),.03,.03,col((.30,.22,.13)))
        newgrp(); cyl(X,cy,zd+al*.66,zd+al*.70,.34,.36,col(PLK),10)
        for s in(-1,1):
            for q in(-.09,0,.09): tt=m+.5+q; b0=an(tt); beam((cx+esp*(m+q)*L,cy+s*b0,bo(tt)+.05),(X,cy+s*.05,zd+al*.86),.028,.028,(.10,.085,.07))
    newgrp(); a=pt(1,1,0); a.y=cy; b=a+Vector((esp*L*.15,0,L*.055)); beam(a-Vector((esp*.9,0,.25)),b,.16,.16,col(WOOD)); beam(b,(cx+esp*mastiles[-1][0]*L,cy,zd+mastiles[-1][1]*.86),.028,.028,(.10,.085,.07))
    if len(mastiles)>1: beam((cx+esp*mastiles[0][0]*L,cy,zd+mastiles[0][1]*.9),(cx+esp*mastiles[1][0]*L,cy,zd+mastiles[1][1]*.9),.028,.028,(.10,.085,.07))
    if farol:
        X=XX(-.012); z=zd+2.35; newgrp(); beam((XX(.0),cy,zd+1.4),(X,cy,z),.08,.08,IRON); cyl(X,cy,z,z+.05,.17,.17,IRON,6); cyl(X,cy,z+.05,z+.38,.12,.13,(1,.6,.2),6); cyl(X,cy,z+.38,z+.55,.19,.03,IRON,6); P[farol]=(X,cy,z+.2)
    return zd,XX,an,bo
zd,XX,an_,bo_=barco(wx(26.6),wy(40.7),16.5,4.5,1.55,farol='ll1',esp=-1)
newgrp()                                                    # carga en cubierta y pasarela
for u,f,s in((29.0,40.1,.62),(29.7,40.4,.5),(23.8,41.1,.6)): 
    iv=len(Vx); crate(wx(u),wy(f),s)
    for i in range(iv,len(Vx)): Vx[i].z+=zd
iv=len(Vx); barrel(wx(23.2),wy(40.0),.85); barrel(wx(27.2),wy(41.7),.8)
for i in range(iv,len(Vx)): Vx[i].z+=zd
newgrp(); a,b=Vector((wx(20.3),wy(38.15),.13)),Vector((wx(20.3),wy(39.75),1.85)); d=(b-a)
for i in range(4): beam(a+Vector((-.42+i*.28,0,0)),b+Vector((-.42+i*.28,0,0)),.26,.06,col(PLK,.18))
for i in range(7): q=a+d*(i+.5)/7+Vector((0,0,.05)); beam(q-Vector((.55,0,0)),q+Vector((.55,0,0)),.05,.05,col(WOOD))
P['pasarela']=(wx(20.3),wy(37.6),0)
barco(wx(25.5),wy(51.2),11.5,3.4,1.25,cas=(.115,.085,.075),franja=(.17,.13,.10),mastiles=((-.18,6.6),(.18,7.2)),farol='ll2',esp=1)
# ---------- botes
def bote(u,f,L=3.0,W=1.15,an=0,c=(.20,.11,.06),remos=True):
    newgrp(); M=Matrix.Translation((wx(u),wy(f),ZA))@Matrix.Rotation(an,4,'Z'); N=10; R=[]
    w=lambda t:W/2*math.sin(math.pi*min(1,max(0,.12+t*.88)))**.6 if t<1 else 0
    for s in(-1,1):
        for j,(v0,v1) in enumerate(((0,.4),(.4,.75),(.75,1))):
            cc=col(c if j<2 else (.36,.33,.27),.14); p=random.random()
            for k in range(N):
                q=[]
                for t,v in((k/N,v0),((k+1)/N,v0),((k+1)/N,v1),(k/N,v1)): ww=w(t)*(.55+.45*v); q.append(M@Vector(((t-.5)*L,s*ww,-.12+.52*v+.16*abs(t-.5)**2*4*v)))
                add(q if s<0 else q[::-1],[(0,1,2,3)],cc,p); add([q_+M.to_3x3()@Vector((0,-s*.05,0)) for q_ in(q[::-1] if s<0 else q)],[(0,1,2,3)],col(DWOOD,.1),p)
    newgrp(); prism([((t/N-.5)*L*.97,-w(t/N)*.62) for t in range(N+1)]+[((t/N-.5)*L*.97,w(t/N)*.62) for t in range(N,-1,-1)],-.10,-.04,col(WOOD),M,.01)
    for t in(.28,.52,.76): box((t-.5)*L-.11,(t-.5)*L+.11,-w(t)*.95,w(t)*.95,.24,.30,col(PLK,.15),0,.01,M)
    if remos: [beam(M@Vector((-.9,s*.18,.34)),M@Vector((.95,s*.36,.36)),.05,.05,col(PLK)) for s in(-1,1)]
for q in((9.6,42.6,3.1,1.2,.12),(6.2,38.2,3.4,1.3,-.2,(.10,.15,.17)),(18.6,34.8,3.0,1.15,.1),(38.9,37.4,3.2,1.2,1.62,(.24,.07,.05)),(45.4,40.8,3.4,1.3,.25),(38.0,42.6,2.9,1.1,1.4,(.09,.14,.11))): bote(*q)
# ---------- faro
random.seed(351); X,Y=wx(ISL[0]+.6),wy(ISL[1]-.6)
for k in range(150):
    a=U(0,6.283); q=U(.0,1.12)**.5; u,f=ISL[0]+ISL[2]*1.12*q*math.cos(a),ISL[1]+ISL[3]*1.12*q*math.sin(a); e=math.hypot((u-ISL[0])/ISL[2],(f-ISL[1])/ISL[3]); newgrp() if k%3==0 else None; r=U(.35,.75) if e>.8 else U(.5,.9); nn=random.choice((6,7,8)); a0=U(0,6)
    prism([(r*U(.8,1.15)*math.cos(a0+j*6.283/nn),r*U(.7,1)*math.sin(a0+j*6.283/nn)) for j in range(nn)],-2,U(-.35,.05) if e>.95 else U(-.02,.05),col((.20,.205,.21),.16),Matrix.Translation((wx(u),wy(f),0)),r*.22)
for k in range(46):
    a=k*.1366+U(-.04,.04); u,f=ISL[0]+ISL[2]*1.16*math.cos(a),ISL[1]+ISL[3]*1.18*math.sin(a)
    if u<47.2 and 43<f<46.6: continue
    newgrp(); r=U(.4,.8); nn=7; a0=U(0,6); prism([(r*U(.8,1.15)*math.cos(a0+j*6.283/nn),r*U(.7,1)*math.sin(a0+j*6.283/nn)) for j in range(nn)],-2,U(-.7,.35),col((.17,.18,.19),.18),Matrix.Translation((wx(u),wy(f),0)),r*.28)
newgrp(); z=0; k=0
while z<8.6:
    hh=.44; R0=1.62-.075*z; R1=1.62-.075*(z+hh); nn=15; banda=int(z/1.76)%2; newgrp() if k%4==0 else None
    for i in range(nn):
        a,b=(i+.5*(k%2))*2*math.pi/nn+.012,(i+1+.5*(k%2))*2*math.pi/nn-.012
        if z<1.9 and 4.28<((a+b)/2)%6.283<5.14: continue
        q=[(X+R_*math.cos(t),Y+R_*math.sin(t)) for R_,t in((R0-.3,a),(R0+U(0,.03),a),(R0+U(0,.03),b),(R0-.3,b))]; prism(q,z+.008,z+hh-.004,col((.27,.075,.055) if banda else (.40,.39,.36),.13,.04),Matrix(),.03)
    z+=hh; k+=1
cyl(X,Y,0,8.6,1.36,.72,(.05,.05,.055),16)
newgrp(); box(X-.42,X+.42,Y-1.60,Y-1.40,0,1.72,col(DWOOD),0,.02); [box(X-.40+i*.27,X-.40+(i+1)*.27-.012,Y-1.66,Y-1.58,.03,1.68,col(PLK,.15),0,.012) for i in range(3)]; [beam((X+s*.5,Y-1.62,0),(X+s*.5,Y-1.62,1.85),.16,.2,col(STONE2)) for s in(-1,1)]; beam((X-.62,Y-1.62,1.9),(X+.62,Y-1.62,1.9),.22,.24,col(STONE2)); P['faro']=(X,Y-1.9,0)
for z in(3.4,5.6): newgrp(); R=1.62-.075*z; box(X-.17,X+.17,Y-R-.05,Y-R+.05,z,z+.62,(1,.50,.15),0,.004); WIN.append((X,Y-R-.12,z+.3)); [beam((X+s*.2,Y-R-.05,z-.05),(X+s*.2,Y-R-.05,z+.68),.08,.12,col(STONE2)) for s in(-1,1)]
newgrp(); nn=16
for i in range(nn): a,b=i*2*math.pi/nn+.01,(i+1)*2*math.pi/nn-.01; prism([(X+R_*math.cos(t),Y+R_*math.sin(t)) for R_,t in((.6,a),(1.5,a),(1.5,b),(.6,b))],8.6,8.82,col(STONE2,.1),Matrix(),.03); beam((X+1.4*math.cos(a),Y+1.4*math.sin(a),8.8),(X+1.4*math.cos(a),Y+1.4*math.sin(a),9.35),.05,.05,IRON); beam((X+1.4*math.cos(a),Y+1.4*math.sin(a),9.35),(X+1.4*math.cos(b+.02),Y+1.4*math.sin(b+.02),9.35),.06,.06,IRON)
newgrp(); cyl(X,Y,8.82,9.1,.86,.86,col(IRON),12); cyl(X,Y,9.1,10.25,.68,.68,(1,.72,.30),12); [beam((X+.74*math.cos(i*math.pi/4),Y+.74*math.sin(i*math.pi/4),9.1),(X+.74*math.cos(i*math.pi/4),Y+.74*math.sin(i*math.pi/4),10.25),.08,.08,IRON) for i in range(8)]; newgrp(); cyl(X,Y,10.25,10.4,.98,.98,col(IRON),16); cyl(X,Y,10.4,11.35,.95,.08,col(COBRE),16); cyl(X,Y,11.3,11.75,.05,.02,IRON,6); P['luzfaro']=(X,Y,9.7); tapon(X-UM,FM-Y,1.72)
# ---------- boyas y rompiente
random.seed(357)
def boya(u,f,k):
    newgrp(); x,y=wx(u),wy(f); cyl(x,y,ZA-.2,ZA+.18,.42,.46,(.30,.07,.05),12); cyl(x,y,ZA+.18,ZA+.3,.46,.36,(.36,.34,.30),12); [beam((x+.3*math.cos(a),y+.3*math.sin(a),ZA+.28),(x+.07*math.cos(a),y+.07*math.sin(a),ZA+1.25),.05,.05,IRON) for a in(.5,2.1,3.7,5.3)]; cyl(x,y,ZA+1.2,ZA+1.26,.15,.15,IRON,8); cyl(x,y,ZA+1.26,ZA+1.5,.09,.1,(1,.6,.2),6); cyl(x,y,ZA+1.5,ZA+1.62,.14,.03,IRON,6); P[k]=(x,y,ZA+1.38)
boya(4.6,48.6,'ll3'); boya(36.6,51.6,'ll4')
for u,f,r_ in((1.0,44.2,.9),(2.2,45.4,.7),(.3,46.0,1.0),(1.4,47.2,.55),(3.1,44.3,.4),(53.2,36.4,.8),(52.3,37.4,.5),(53.6,38.2,.6)):
    for q in range(3): newgrp(); nn=7; a0=U(0,6); rr=r_*U(.55,1); prism([(rr*U(.8,1.15)*math.cos(a0+j*6.283/nn),rr*U(.7,1)*math.sin(a0+j*6.283/nn)) for j in range(nn)],-2,ZA+rr*U(.5,1.2),col((.15,.165,.175),.18),Matrix.Translation((wx(u)+U(-.5,.5)*r_,wy(f)+U(-.4,.4)*r_,0)),rr*.28)
# ---------- astillero
random.seed(361); ax,ay=wx(5.2),wy(21.2)
newgrp()                                                    # grada de madera
for i in range(16): box(wx(1.2),wx(8.9),wy(27.0)+i*.62,wy(27.0)+i*.62+.5,.0,.07+U(0,.02),col(DWOOD,.25),.03,.02)
newgrp(); [box(wx(1.6+i*1.15),wx(1.6+i*1.15)+.4,ay-1.6,ay+1.6,.07,.42,col(WOOD,.15),.01,.03) for i in range(6)]
L=7.2; newgrp(); beam((ax-L/2,ay,.55),(ax+L/2,ay,.55),.26,.3,col(PLK)); beam((ax+L/2-.1,ay,.5),(ax+L/2+.55,ay,2.5),.22,.24,col(PLK)); beam((ax-L/2+.05,ay,.5),(ax-L/2-.15,ay,2.1),.22,.24,col(PLK))
for i in range(11):                                         # cuadernas
    t=i/10; w=1.55*math.sin(math.pi*(.12+.78*t))**.7; X=ax-L/2+.4+t*(L-.7); newgrp() if i%2==0 else None; hh=1.75+.5*abs(t-.45)
    for s in(-1,1): 
        pp=[Vector((X,ay+s*w*g,.6+(hh-.6)*v)) for g,v in((0,0),(.55,.06),(.86,.28),(1.0,.62),(1.02,1.0))]
        for a,b in zip(pp,pp[1:]): beam(a,b,.13,.13,col((.36,.22,.11),.12))
for s in(-1,1):
    for v,g in((.30,.88),(.45,.97)):
        if s>0 and v<.4: continue
        newgrp()
        for i in range(10): 
            t0,t1=i/10,(i+1)/10; f_=lambda t:Vector((ax-L/2+.4+t*(L-.7),ay+s*(1.55*math.sin(math.pi*(.12+.78*t))**.7*g+.08),.6+(1.15+.5*abs(t-.45))*v)); beam(f_(t0),f_(t1),.05,.2,col(PLK,.12))
caja_(1.3,9.2,19.4,23.0)
for u in(1.4,8.8): newgrp(); beam((wx(u),wy(19.2),0),(wx(u),wy(19.2),3.1),.15,.15,col(WOOD)); beam((wx(u),wy(23.2),0),(wx(u),wy(23.2),3.1),.15,.15,col(WOOD)); beam((wx(u),wy(19.0),3.1),(wx(u),wy(23.4),3.1),.14,.14,col(WOOD)); tapon(u,23.2,.16)
newgrp()
for k in range(5):
    for i in range(5-k): beam((wx(2.0),wy(25.35)+(i+.5*k)*.30,.16+k*.26),(wx(4.9),wy(25.35)+(i+.5*k)*.30+U(-.02,.02),.16+k*.26),.27,.24,col((.33,.20,.10),.16))
caja_(1.9,5.0,23.9,25.6)
newgrp(); [beam((wx(6.4)+a,wy(25.0)+b,0),(wx(6.4)+a*.7,wy(25.0)+b*.6,.75),.08,.08,col(WOOD)) for a in(-.55,.55) for b in(-.2,.2)]; beam((wx(5.7),wy(25.0),.8),(wx(7.1),wy(25.0),.8),.16,.12,col(PLK)); newgrp(); box(wx(5.9),wx(6.5),wy(25.02),wy(24.97),.86,1.0,STEEL,0,.004); beam((wx(5.7),wy(25),.93),(wx(5.9),wy(25),.93),.05,.1,col(DWOOD)); caja_(5.7,7.1,24.7,25.3)
# ---------- puestos del mercado
def puesto(u,f,c1,c2,que):
    x,y=wx(u),wy(f); w,d=2.7,1.35; newgrp(); [beam((x+a,y+b,0),(x+a,y+b,h),.1,.1,col(WOOD)) for a in(.05,w-.05) for b,h in((0,1.95),(d,2.45))]
    n_=9
    for i in range(n_): newgrp() if i%3==0 else None; L_=math.hypot(d+.6,.62); prism([(i*(w+.4)/n_,0),((i+1)*(w+.4)/n_-.004,0),((i+1)*(w+.4)/n_-.004,L_),(i*(w+.4)/n_,L_)],0,.035,col(c1 if i%2 else c2,.06),plane((x-.2,y-.34,1.86),(1,0,0),(0,d+.6,.62)),.004); prism([(0,0),((w+.4)/n_-.004,0),((w+.4)/n_*.5,-.2)],0,.02,col(c1 if i%2 else c2,.06),plane((x-.2+i*(w+.4)/n_,y-.35,1.87),(1,0,0),(0,0,1)),.002)
    newgrp(); [box(x+.02,x+w-.02,y+.05+i*.24,y+.05+(i+1)*.24-.012,.72,.80,col(PLK,.16),0,.012) for i in range(4)]; box(x+.05,x+w-.05,y+.08,y+.13,.05,.72,col(WOOD)); [box(x+.06+i*.43,x+.06+(i+1)*.43-.015,y+.03,y+.08,.08,.70,col(PLK,.18),0,.01) for i in range(6)]
    for i in range(3):
        newgrp(); a=x+.18+i*.84; box(a,a+.70,y+.14,y+.80,.80,.86,col(DWOOD),0,.01); [box(a+p,a+q,y+r,y+s,.86,.97,col(PLK),0,.008) for p,q,r,s in((0,.70,.14,.18),(0,.70,.76,.80),(0,.04,.18,.76),(.66,.70,.18,.76))]
        for k in range(9):
            X,Y=a+U(.12,.58),y+U(.24,.70)
            if que[i]=='pez': M=Matrix.Translation((X,Y,.88+U(0,.06)))@Matrix.Rotation(U(-.5,.5)+(k%2)*3.14,4,'Z'); c=col(((.42,.50,.55),(.50,.36,.30),(.30,.42,.44))[i%3],.15); prism([(-.15,0),(-.05,.055),(.08,.045),(.14,0),(.08,-.045),(-.05,-.055)],0,.05,c,M,.02); prism([(-.14,0),(-.22,.06),(-.20,0),(-.22,-.06)],.01,.035,c,M,.004)
            else: cyl(X,Y,.86,.98,.065,.045,col({'fruta':(.55,.14,.06),'verde':(.16,.34,.10),'pan':(.50,.31,.13)}[que[i]],.15),8)
    caja_(u-.1,u+w+.1,f-d-.1,f+.1)
puesto(19.2,29.6,(.10,.17,.24),(.44,.42,.37),('pez','pez','pez')); puesto(23.4,29.6,(.26,.06,.05),(.44,.42,.37),('fruta','verde','pan')); puesto(49.0,30.0,(.09,.19,.16),(.44,.42,.37),('pez','pan','pez'))
# ---------- grua
random.seed(371); X,Y=wx(37.0),wy(31.7); newgrp(); box(X-.7,X+.7,Y-.55,Y+.55,0,.25,col(STONE2),.01,.04); beam((X,Y,.2),(X,Y,4.3),.28,.28,col(WOOD)); beam((X-.1,Y,2.4),(X-1.3,Y-.0,4.6),.16,.16,col(WOOD)) if 0 else None; beam((X+.5,Y+.3,3.7),(X-1.1,Y-2.4,4.9),.22,.22,col(WOOD)); beam((X,Y,2.6),(X-.7,Y-1.6,4.45),.14,.14,col(WOOD)); tip=Vector((X-1.05,Y-2.3,4.82)); beam(tip,(X,Y,4.3),.03,.03,(.40,.32,.2)); beam(tip,tip-Vector((0,0,2.6)),.035,.035,(.40,.32,.2)); caja_(36.2,37.8,31.0,32.4)
q=tip-Vector((0,0,2.6)); newgrp(); iv=len(Vx); crate(q.x-.32,q.y-.32,.64)
for i in range(iv,len(Vx)): Vx[i].z+=q.z-.72
[beam(q,(q.x+a,q.y+b,q.z-.12),.025,.025,(.40,.32,.2)) for a in(-.3,.3) for b in(-.3,.3)]
newgrp(); [beam((X+.32,Y+.3*math.cos(k*.785),1.0+.3*math.sin(k*.785)),(X+.32,Y-.3*math.cos(k*.785),1.0-.3*math.sin(k*.785)),.05,.05,col(PLK)) for k in range(4)]
# ---------- cosas del muelle
def soga(u,f,r=.3): newgrp(); [cyl(wx(u),wy(f),.05+k*.07,.115+k*.07,r-.02*k,r-.02*k,col((.40,.31,.19),.1),12) for k in range(4)]; tapon(u,f,r)
def noray(u,f): newgrp(); cyl(wx(u),wy(f),.1,.42,.15,.12,IRON,10); cyl(wx(u),wy(f),.42,.56,.2,.2,IRON,10)
for u in(4.5,20.5,25.2,33.5,40.0,47.0,50.0): noray(u,32.62); tapon(u,32.62,.18)
for u,f,r in((11.4,31.6,.32),(38.9,30.9,.3),(42.7,38.2,.28),(9.2,45.3,.28),(51.3,31.4,.3)): soga(u,f,r)
for L_ in(((12.0,28.2,.7),(12.0,29.0,.6)) if 0 else (),((31.4,31.9,.75),(32.3,31.9,.62),(31.6,31.1,.6)),((48.9,31.9,.7),(49.0,31.1,.62)),((3.4,31.8,.7),),((13.0,42.9,.6),)):
    for u,f,s in L_: crate(wx(u),wy(f),s); caja_(u-.05,u+s+.05,f-s-.05,f+.08)
iv=len(Vx); crate(wx(31.55),wy(31.75),.5)
for i in range(iv,len(Vx)): Vx[i].z+=.8
for u,f,s in((34.6,31.7,1),(35.3,31.4,.9),(6.6,31.7,1),(7.3,31.9,.9),(27.0,26.4,.95),(27.7,26.2,.9),(3.0,16.9,.95),(52.4,26.6,1),(17.5,26.1,.95),(9.9,8.4,.9),(36.2,11.2,.95),(14.9,45.6,.85),(52.0,14.2,.9)): barrel(wx(u),wy(f),s); tapon(u,f,.33*s)
def red_(u,f,w=2.6):                                       # red secandose en un tendal
    newgrp(); x,y=wx(u),wy(f); [beam((x+a,y,0),(x+a,y,1.75),.1,.1,col(WOOD)) for a in(0,w)]; beam((x-.15,y,1.7),(x+w+.15,y,1.7),.08,.08,col(WOOD)); g=(.36,.33,.25)
    n_=int(w/.2); zf=lambda i,j:1.66-j*.2-.10*math.sin(i*.9)*(j/6)
    for i in range(n_+1):
        for j in range(6): beam((x+i*.2,y-.05-.03*j,zf(i,j)),(x+i*.2,y-.08-.03*j,zf(i,j+1)),.014,.014,g)
    for j in range(1,7):
        for i in range(n_): beam((x+i*.2,y-.05-.03*j,zf(i,j)),(x+(i+1)*.2,y-.05-.03*j,zf(i+1,j)),.014,.014,g)
    for i in range(0,n_+1,2): cyl(x+i*.2,y-.24,zf(i,6)-.07,zf(i,6)+.03,.045,.045,(.45,.20,.08),7)
    caja_(u-.1,u+w+.1,f-.12,f+.25)
red_(5.0,28.4); red_(49.4,27.0,2.4); red_(8.4,46.6,2.2) if 0 else None
newgrp(); X,Y=wx(47.0),wy(26.9); box(X-1.0,X+1.0,Y-.8,Y+.8,-.02,.10,col(STONE2),.01,.04); box(X-.8,X+.8,Y-.62,Y+.62,.06,.11,(.012,.018,.02),0,0); [beam((X-.8+i*.2,Y-.62,.15),(X-.8+i*.2,Y+.62,.15),.06,.06,IRON) for i in range(9)]; [beam((X-.8,Y+q,.17),(X+.8,Y+q,.17),.07,.07,IRON) for q in(-.3,.3)]; P['reja']=(X,Y-.9,0); caja_(46.0,48.0,26.1,27.7)
def letrero(x,y,z,dib):                                   # tabla colgante en la fachada
    newgrp(); beam((x,y,z+.62),(x,y-.75,z+.62),.07,.07,IRON) if 0 else None; beam((x-.42,y-.3,z+.52),(x+.42,y-.3,z+.52),.06,.06,IRON); [beam((x+s*.3,y-.3,z+.36),(x+s*.3,y-.3,z+.52),.02,.02,IRON) for s in(-1,1)]; beam((x,y,z+.52),(x,y-.32,z+.52),.06,.06,IRON); box(x-.4,x+.4,y-.34,y-.27,z-.2,z+.36,col(PLK,.1),0,.02); newgrp()
    for a,b,c_,d,cc in dib: box(x+a,x+b,y-.37,y-.34,z+c_,z+d,cc,0,.006)
e={q['k']:q for q in EDI}; ii=len(F)
for k,dx,dib in(('T',-1.25,((-.03,.03,-.12,.26,(.55,.58,.6)),(-.16,.16,.12,.17,(.55,.58,.6)),(-.2,-.13,-.12,-.02,(.55,.58,.6)),(.13,.2,-.12,-.02,(.55,.58,.6)),(-.2,.2,-.15,-.10,(.55,.58,.6)))),('S',-1.05,((-.2,.2,-.1,.12,(.62,.43,.12)),(-.12,.12,.12,.24,(.62,.43,.12)))),('K',-.98,((-.25,.25,-.12,.28,(.50,.43,.29)),(-.15,.0,.0,.2,(.12,.25,.32)),(.05,.18,-.06,.08,(.50,.08,.05))))): q=e[k]; j0=len(F); letrero((q['pu'][0]+q['pu'][1])/2+dx,q['y0']-.1,2.12-.35,dib); q['ex']=(j0,len(F))
# ---------- jardines, pinos, piedras
random.seed(381)
def casa_en(u,f): return any(q['x0']-.45<wx(u)<q['x1']+.45 and q['y0']-1.0<wy(f)<q['y1']+.35 for q in EDI)
for u,f,s in((1.2,8.6,1.0),(10.4,6.6,1.05),(17.6,6.4,1.0),(27.0,8.0,1.0),(36.4,7.4,1.05),(44.9,8.2,1.0),(52.6,8.8,1.0),(27.2,5.4,.9),(45.4,5.2,.9),(10.0,10.0,.75)): pine(wx(u),wy(f),s); tapon(u,f,.36*s)
for i in range(26): pine(wx(-1.5+i*2.25+U(-.5,.5)),wy(-1.6+U(-.8,.3)),U(1.0,1.3))
for u,f,r in((1.4,17.6,.34),(26.9,10.6,.3),(44.6,11.0,.3),(28.3,24.9,.3),(1.3,10.4,.28)): rock(wx(u),wy(f),r); tapon(u,f,r)
fence([(wx(9.6),wy(9.2)),(wx(9.6)+.01,wy(9.2))]) if 0 else None
leña(wx(10.4),wy(11.6)); leña(wx(10.4),wy(11.45)); tapon(10.4,11.55,.4); leña(wx(44.0),wy(11.7)); tapon(44.0,11.7,.38)
NOINK=len(F); newgrp()
def libre(u,f): return f<27 and f>2.7 and not emp(u,f) and not casa_en(u,f) and not(1.0<u<9.1 and 17.0<f<27.2)
for _ in range(9000):
    u,f=U(-1,55),U(2.7,26.6)
    if not libre(u,f) or (nz(u,f,.6)<-.12 and random.random()<.85): continue
    x,y=wx(u),wy(f); p=random.random(); g=U(.7,1.35)
    for b in range(4):
        a=U(0,6.3); h=U(.1,.27); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022
        add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),h))],[(0,1,2)],col((.075*g,.14*g,.065*g),.2),p)
NOINK2=len(F); newgrp()
for _ in range(420):
    u,f=U(-1,55),U(2.7,26.6)
    if libre(u,f): r=U(.04,.11); prism([(wx(u)+r*U(.7,1)*math.cos(i),wy(f)+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
GND=len(F); grp[0]+=1
for i in range(-4,114):
    for j in range(-12,66):
        x,y=wx(i/2),wy(j/2); add([Vector((x,y-.5,-.03)),Vector((x+.5,y-.5,-.03)),Vector((x+.5,y,-.03)),Vector((x,y,-.03))],[(0,1,2,3)],(.066,.072,.052),.5)
NI|=set(range(NOINK,NOINK2))|set(range(GND,len(F)))
# ================= ENSAMBLE Y RENDER =================
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); FIa=np.array(FI); FIa[:,0]=FIa[:,0]*.98; FIa[:,2]*=.98; FIa[list(NI),2]=1.0
idx=np.concatenate([np.array(f) for f in F]); st=np.r_[0,np.cumsum(cnt)[:-1]]; cen=np.add.reduceat(V[idx],st)/cnt[:,None]; X_,Y_,Z_=cen.T; IX=np.arange(len(F))
agua=np.zeros(len(F),bool)
for a,b in AGUA: agua[a:b]=True
FIa[agua]=(.5,.5,1.0)
roof={}
for q in EDI:
    x0,x1,y0,y1,hw=q['x0'],q['x1'],q['y0'],q['y1'],q['hw']; R_=(IX>=q['i0'])&(IX<q['i1'])
    if q.get('dep'):
        X,Y=X_-ddx,Y_-ddy; m=R_&(Y>-1.95)&((Z_>DHW-.1)|((Y<.22)&(Y>-.5)&(Z_>.86))|(((X<DX0-.18)|(X>DX1+.18))&(Z_>1.7)&(Y>-.7))|(((Y>DY1+.12)|((Y<-.22)&(Y>-.75)))&(Z_>1.75))|((abs(X-DXM)<2.95)&(Y<-.3)&(Z_>.31)&~((abs(X-DXM)>2.42)&(Z_<1.8)&(Y<-.8))))
    else: m=R_&((Z_>hw-.1)|((Y_<y0+.22)&(Z_>.86))|(((X_<x0-.18)|(X_>x1+.18))&(Z_>1.7))|((Y_>y1+.1)&(Z_>1.7)))
    if 'ex' in q: m|=(IX>=q['ex'][0])&(IX<q['ex'][1])
    roof[q['k']]=m
FILA=[0]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mkobj(mask,name):
    fs=np.where(mask)[0]; me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[F[i] for i in fs]); o=bpy.data.objects.new(name,me); S.collection.objects.link(o)
    for n,D in(('col',np.array(FC,float)),('pid',FIa)):
        a=me.attributes.new(n,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.c_[D[fs],np.ones(len(fs))],cnt[fs],0).astype(np.float32).ravel())
    return o

al=np.zeros(len(F),bool)
for m in roof.values(): al|=m
W_=mkobj(~al&~agua,'puerto'); A_=mkobj(agua,'agua'); T_={k:mkobj(m,'techo_'+k) for k,m in roof.items()}; TODO=[W_]+list(T_.values())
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
            else: c=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=20-12*FILA[0];r.inputs['From Max'].default_value=50-12*FILA[0]; L.new(c.outputs['View Z Depth'],r.inputs[0]); L.new(r.outputs[0],e.inputs[0])
    return m

paint=mk('paint')
def mk_agua():
    m=bpy.data.materials.new('agua'); m.use_nodes=True; t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; A=N.new('ShaderNodeAttribute'); A.attribute_name='col'; L.new(A.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.20; b.inputs['Specular IOR Level'].default_value=.62
    g=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.9,1); L.new(g.outputs['Position'],mp.inputs['Vector']); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.5; n.inputs['Detail'].default_value=3; n.inputs['Distortion'].default_value=.6; L.new(mp.outputs[0],n.inputs['Vector'])
    u=N.new('ShaderNodeBump'); u.inputs['Strength'].default_value=.55; u.inputs['Distance'].default_value=.12; L.new(n.outputs['Fac'],u.inputs['Height']); L.new(u.outputs[0],b.inputs['Normal']); return m
magua=mk_agua()
def setm(m,ma=None):
    for o in TODO+[A_]: o.data.materials.clear(); o.data.materials.append(ma if (o is A_ and ma) else m)
setm(paint,magua)
WM,HM=27.0,14.0; C0=10; el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el)))
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.sensor_fit='HORIZONTAL'; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co; c.clip_end=200
S.render.engine='CYCLES'; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
try:
    _p=bpy.context.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices(); ok=any(d.type=='OPTIX' for d in _p.devices)
    for d in _p.devices: d.use=d.type=='OPTIX'
    if ok: S.cycles.device='GPU'; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.denoising_use_gpu=True
except Exception as e: print('CPU',e)
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.13,.18,.31,1)
sx=lambda x:x-tgt.x; sy=lambda y,z:(y-tgt.y)*math.sin(el)+(z-tgt.z)*math.cos(el)
VEN={}                                                   # ventanas de dibujo en metros de pantalla
gx=lambda m:round((m+WM/2)*104)/104-WM/2; gy=lambda m:round((m-HM/2)*104)/104+HM/2
for k in range(3):
    for i in range(2): VEN['%d'%(22+i+2*k)]=(WM*(C0+i-.5),-HM/2-HM*k,WM*(C0+i+.5),HM/2-HM*k,k,None)
VEN['38']=(WM*(C0-.5),HM/2,WM*(C0+.5),HM/2+HM,-1,None)
CASJ=[]
for i,q in enumerate(EDI):
    d=2.15 if q.get('dep') else 1.0; ym=(q['y0']+q['y1'])/2; a=gx(sx(q['x0']-.62)); b=gy(sy(q['y0']-d,0)); e=gx(sx(q['x1']+.62)); f=gy(max(sy(q['y1']+.6,q['hw']+.35),sy(ym,q['alto']+.25),sy(q['y1']-.9,q['alto']+.3),sy(q['y1']+.45,q['alto']-.32) if CAS.get(q['k'],' '*9)[7]=='y' else -99)); k=round(-(b+f)/2/HM); VEN[str(28+i)]=(a,b,e,f,k,q['k'])
    CASJ.append(dict(k=q['k'],n=q['n'],t=28+i,r=[a,b,e,f],z=[q['x0']+.1,q['x1']-.1,q['y0']-.12,q['y1']],p=[q['pu'][0]-.05,q['pu'][1]+.05,q['y0']-.95-(.35 if q.get('dep') else 0),q['y0']+.5]))
Q4=4; GN,GR=54*Q4,56*Q4
AB=[''.join('1' if paso((i+.5)/Q4,(r+.5)/Q4) else '2' if (r+.5)/Q4>QF-.4 or (r+.5)/Q4<3.4 else '1' for i in range(GN)) for r in range(GR)]
json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':[],'u0':UM,'f0':FM,'abierto':AB,'casas':CASJ,'lock':LOCK,'win':WIN,'faro':list(P['luzfaro'])},open(sys.argv[4]+'/m.json','w'))
print('caras',len(F),{k:int(m.sum()) for k,m in roof.items()},flush=True)
if MODO=='json': sys.exit()
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB,LI=[],[],{}
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=1.45;s.color=(.42,.62,1);s.angle=.05; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
for k,(x,y,z) in P.items():
    t=k[0]
    if k=='luzfaro': LA+=[lt((x,y-1.25,z+.1),520,.5,(1,.62,.28)),lt((x,y-1.0,z-3.0),0.01)]
    elif k in('puerta','pasarela','faro','reja','buzon'): pass
    elif t=='l' and k[:2]=='ll': LA.append(lt((x,y-.3,z),150,.1,(1,.55,.2)))
    elif t=='l': LA.append(lt((x,y-.2,z),125,.1,(1,.55,.2)))
    elif k[:2] in('b1','b2','db'): LB.append(lt((x,y,z+.6),230,.15))
    elif t=='e': LA.append(lt((x,y-.12,z+.15),45,.1))
    elif t=='c': LI.setdefault(k[1],[]).append(lt((x,y-.08,z+.14),22,.07))
    elif t=='h': LI.setdefault(k[1],[]).append(lt((x,y-.3,z+.45),66,.14))
    elif k[:2]=='da': LI.setdefault('D',[]).append(lt((x,y-.15,z+.12),45,.1))
LA+=[lt((a,b-.35,z),10,.12,(1,.52,.2)) for a,b,z in WIN]
for q in EDI: LA.append(lt(((q['pu'][0]+q['pu'][1])/2,q['y0']-.45,1.75),60 if not q.get('dep') else 120,.3,(1,.6,.28)))
DS={q['k']:LA[-len(EDI)+i] for i,q in enumerate(EDI)}
for k,v in IL.items(): LI.setdefault(k,[]).extend(lt((a,b,z),e,.35,(1,.60,.32)) for a,b,z,e in v)
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k,ca):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.90 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    for l in LA: l.hide_render=k!='a'
    for l in LB: l.hide_render=k!='b'
    for q,L_ in LI.items():
        for l in L_: l.hide_render=not(k=='a' and q==ca)
    if ca: DS[ca].hide_render=True
def dibuja(n):
    a,b,e,f,fil,ca=VEN[n]; FILA[0]=fil; W,H=round((e-a)*PX),round((f-b)*PX); S.render.resolution_x,S.render.resolution_y=W,H; c.ortho_scale=(e-a) if 1 else 0
    t2=tgt+Vector(((a+e)/2,0,0))+UPV*((b+f)/2); co.location=t2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(t2-co.location).to_track_quat('-Z','Y').to_euler()
    for k,o in T_.items(): o.visible_camera=k!=ca
    S.cycles.use_denoising=True; S.cycles.samples=SMP; S.cycles.max_bounces=3; S.render.filter_size=1.5; S.view_settings.view_transform='Standard'; S.cycles.pixel_filter_type='BLACKMAN_HARRIS'; setm(paint,magua)
    for k in 'mab': capa(k,ca); rn('L'+k+n+'.png')
    if SOLO: return
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in('id','nor','dep'): setm(mk(k)); rn(k+n+'.png')
import time; q=time.time(); SOLO=PX<60
for n in (list(VEN) if MODO=='todo' else MODO.split(',')): dibuja(n); print(n,round(time.time()-q,1),flush=True)
print('FIN',flush=True)
