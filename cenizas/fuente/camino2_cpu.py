import bpy,math,random,sys,os,json
import numpy as np
from mathutils import Vector,Matrix,noise
ARG=sys.argv[sys.argv.index('--')+1:]; BASE=os.path.dirname(os.path.abspath(__file__)); os.chdir(BASE); os.makedirs(ARG[3],exist_ok=True); sys.argv=['x']+ARG; random.seed(77)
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
UM=176.1; FM=10.9
def dseg(p,a,b):
    ax,ay=a;bx,by=b;px,py=p;dx,dy=bx-ax,by-ay;t=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/((dx*dx+dy*dy) or 1)));return math.hypot(px-ax-dx*t,py-ay-dy*t)
def curva(P,n=8):      # suaviza la polilinea
    R=[];Q=[P[0]]+P+[P[-1]]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for k in range(n): t=k/n; R.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return R+[P[-1]]
CAMINO=curva([(14,1.5),(14,7),(16.5,11.5),(24,14.2),(31,14),(38,14.6),(46,12.8),(56,13.4)])
SENDAS=[(curva([(16.5,11.8),(12.5,15.5),(8.5,18.5)]),1.05),(curva([(9,22),(9.5,26),(14,29.8)]),1.05),(curva([(23.6,14.6),(23.4,18.5),(24.5,22)]),1.05),(curva([(23.5,25),(20.5,28.2),(17,30)]),1.05),(curva([(39,14.6),(41.6,11.4),(44,8.8)]),1.05),(curva([(40.5,14.6),(41.5,19.5),(44,24)]),1.1),(curva([(18,31),(24,31.6),(29.5,30),(35.4,29.2),(39.5,28.5)]),1.0)]
CLAROS=[(8,20.4,4.9,3.7,'campo'),(16,31.2,5.2,3.4,'lobos'),(24.6,23.0,4.7,3.6,'piedras'),(45.6,7.9,5.0,2.9,'telas'),(45.8,27.2,7.2,5.2,'jefe'),(14,4.6,3.4,2.2,'puerta')]
RIO=curva([(36.2,-2),(35.6,4),(35.0,9),(34.6,14),(33.2,19.5),(34.6,24.5),(35.6,29.2),(34.6,34),(35.4,40)])
_c={}
def nz(x,y,s=.45,k=3): return noise.noise(Vector((x*s,y*s,k)))
def drio(u,f):
    k=(round(u,2),round(f,2))
    if k not in _c: _c[k]=min(dseg((u,f),a,b) for a,b in zip(RIO,RIO[1:]))+nz(u,f,.6,9)*.25
    return _c[k]
def dcam(u,f): return min(dseg((u,f),a,b) for a,b in zip(CAMINO,CAMINO[1:]))+nz(u,f)*.35
def dsen(u,f): return min(min(dseg((u,f),a,b) for a,b in zip(P_,P_[1:]))-w for P_,w in SENDAS)+nz(u,f)*.45
def dcla(u,f): return min((math.hypot((u-a)/c,(f-b)/d)-1)*min(c,d) for a,b,c,d,_ in CLAROS)+nz(u,f)*.7
RW=1.45
def puente(u,f): return 32.3<u<36.9 and abs(f-14.05)<1.12
def tronco(u,f): return 33.6<u<37.3 and abs(f-(29.25-.06*(u-35.4)))<.52
def paso(u,f):         # se puede caminar
    if f<3.35 and not(12.65<u<15.35): return False
    if puente(u,f) or tronco(u,f): return True
    if drio(u,f)<RW+.12: return False
    return dcam(u,f)<1.35 or dsen(u,f)<0 or dcla(u,f)<0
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
exec(open(BASE+'/camino_deco2.py',encoding='utf8').read())
V=np.array([tuple(v) for v in Vx],np.float32); cnt=np.array([len(f) for f in F]); FIa=np.array(FI); FIa[:,0]=FIa[:,0]*.98; FIa[:,2]*=.98; FIa[list(NI),2]=1.0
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
WM,HM=27.0,14.0; W,H=int(WM*PX),int(HM*PX); CO,FIL=(6 if MODO[1]=='w' else 7+int(MODO[1])),(-1 if MODO[2]=='-' else int(MODO[2]))
paint=mk('paint')
def setm(m): W_.data.materials.clear(); W_.data.materials.append(m)
setm(paint)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=WM; co=bpy.data.objects.new('c',c); S.collection.objects.link(co); S.camera=co
el=math.radians(49); tgt=Vector((.6,.9,.8)); UPV=Vector((0,math.sin(el),math.cos(el))); tg2=tgt+Vector((WM*CO,0,0))+UPV*(-HM*FIL); co.location=tg2+Vector((0,-math.cos(el),math.sin(el)))*34; co.rotation_euler=(tg2-co.location).to_track_quat('-Z','Y').to_euler(); c.clip_end=200
S.render.engine='CYCLES'; S.render.resolution_x=W; S.render.resolution_y=H; S.cycles.max_bounces=3; S.cycles.use_denoising=True; S.cycles.samples=SMP
'''.preferences.addons['cycles'].preferences; _p.compute_device_type='OPTIX'; _p.get_devices()
for _d in _p.devices: _d.use=_d.type=='OPTIX'
S.cycles.device='GPU'; S.cycles.denoiser='OPENIMAGEDENOISE'; '''
S.view_settings.view_transform='Standard'; S.render.image_settings.color_depth='16'; S.render.use_persistent_data=True
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.13,.18,.31,1)
CRI=P.pop('_cri',[]); json.dump({'P':P,'cajas':CAJ,'circ':CIR,'cri':CRI,'u0':UM,'f0':FM,'abierto':[''.join('1' if q else '0' for q in z) for z in AB],'runa':(cx_,cy_)},open(sys.argv[4]+'/m.json','w'))
if MODO[0]=='j': sys.exit()
def rn(f): S.render.filepath=os.path.abspath(sys.argv[4]+'/'+f); bpy.ops.render.render(write_still=True)
LA,LB=[],[]
def lt(p,e,r=.12,c_=(1,.42,.12)):
    l=bpy.data.lights.new('l','POINT'); l.energy=e;l.color=c_;l.shadow_soft_size=r; q=bpy.data.objects.new('l',l); q.location=p; S.collection.objects.link(q); return q
s=bpy.data.lights.new('m','SUN'); s.energy=1.45;s.color=(.42,.62,1);s.angle=.05; so=bpy.data.objects.new('m',s); so.rotation_euler=(math.radians(38),0,math.radians(-42)); S.collection.objects.link(so)
for k,p in P.items():
    x,y,z=p
    if k[0]=='t' : LA.append(lt((x,y-.15,z+.15),70,.1))
    elif k[0]=='b': LB.append(lt((x,y,z+.6),210,.15))
    elif k[0]=='v': LA.append(lt((x,y-.08,z+.18),17,.06,(1,.5,.18)))
    elif k[0]=='m': LA.append(lt((x,y,z+.45),95,.35,(1,.30,.06)))
    elif k[0]=='z': LA.append(lt((x,y,z+.6),190,.15,(.16,.62,1)))
for x,y,z in CRI: LA.append(lt((x,y,z),46,.15,(.16,.55,1)))
LA+=[lt((cx_,cy_,.9),70,.5,(.16,.62,1)),lt((GX,WY-.7,1.4),60,.35,(1,.55,.25))]+[lt((a,b-.35,z),9,.12,(1,.5,.18)) for a,b,z in WIN]
for k,p in P.items():
    x,y,z=p
    if k[0]=='l': LA.append(lt((x,y-.2,z),125,.1,(1,.55,.2)))
    elif k[0]=='f': LB.append(lt((x,y,z+.8),420,.3))
    elif k[0]=='h': LA.append(lt((x,y,z+.15),11,.12,(.16,.66,1)))
    elif k[0]=='n': LA.append(lt((x,y,z),34,.2,(.16,.62,1)))
EM=paint.node_tree.nodes['EM'].inputs[1]
def capa(k):
    so.hide_render=k!='m'; bg.inputs[1].default_value=.90 if k=='m' else 0; EM.default_value=.62 if k=='a' else 0
    ya,yb=(-9,12) if FIL==0 else (6,32) if FIL<0 else (-28,-5); xa=-12.9+27*CO
    for L_,q in((LA,'a'),(LB,'b')):
        for l in L_: d=l.data.energy; y=l.location.y; x=l.location.x; l.hide_render=k!=q or max(ya-y,0,y-yb,xa-x,x-xa-27)>1+.4*math.sqrt(d)
def aux(t):
    S.cycles.use_denoising=False; S.cycles.samples=1; S.cycles.max_bounces=0; S.render.filter_size=.01; S.render.resolution_x=W*2; S.render.resolution_y=H*2; S.view_settings.view_transform='Raw'; S.cycles.pixel_filter_type='BOX'
    for l in bpy.data.objects:
        if l.type=='LIGHT': l.hide_render=True
    for k in(() if PX<60 else ('id','nor','dep')): setm(mk(k)); rn(k+t+'.png')
import time; q=time.time(); n={'x10':'19','x11':'21','x20':'35','x00':'18','x00':'18','x00':'18','x21':'36','x0-':'37','xw0':'39','xw-':'40'}[MODO]; print('caras',len(F),flush=True)
for k in 'mab': capa(k); rn('L'+k+n+'.png'); print(k,time.time()-q,flush=True)
aux(n); print('FIN',flush=True)
