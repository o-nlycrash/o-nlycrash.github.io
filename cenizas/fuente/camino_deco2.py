wx=lambda u:UM+u
wy=lambda f:FM-f
WY=wy(2.6); GX=wx(14)
Q4=4; GN,GR=54*Q4,38*Q4
AB=np.array([[paso((i+.5)/Q4,(r+.5)/Q4) for i in range(GN)] for r in range(GR)],bool)
def ab(u,f):
    i,r=int(u*Q4),int(f*Q4); return 0<=i<GN and 0<=r<GR and bool(AB[r,i])
def cerca_ab(u,f,d):
    n=int(d*Q4)+1; i,r=int(u*Q4),int(f*Q4); s=AB[max(0,r-n):r+n+1,max(0,i-n):i+n+1]; return bool(s.any())
def tapon(u,f,r):      # algo solido dentro de un claro
    CIR.append((round(wx(u),2),round(wy(f),2),round(r,2)))
random.seed(5)
# ---------- muralla y puerta sur vista desde fuera
def puerta(X):
    torre(X-2.85); torre(X+2.85)
    newgrp(); box(X-1.75,X+1.75,WY-.2,WY+1.0,2.55,3.05,(.09,.09,.095)); masonry(3.5,3.0,plane((X-1.75,WY-.2,0),(1,0,0),(0,0,1)),[(.35,3.15,0,1.75),(.55,2.95,1.75,2.15),(.95,2.55,2.15,2.5)],STONE2,(.24,.34))
    for i in range(11): a_,b_=math.pi*i/11+.015,math.pi*(i+1)/11-.015; prism([(R_*math.cos(t),1.45+R_*math.sin(t)*.78) for R_,t in((1.38,a_),(1.72,a_),(1.72,b_),(1.38,b_))],0,.2,col((.33,.315,.29),.1),plane((X,WY-.24,0),(1,0,0),(0,0,1)),.03)
    newgrp(); box(X-1.6,X+1.6,WY-.32,WY+1.05,3.0,3.14,col(STONE2),0,.04)
    for i in range(4): newgrp(); q=X-1.58+i*.86; box(q,q+.56,WY-.34,WY-.02,3.14,3.62,col(STONE,.14),.01,.04)
    newgrp(); box(X-1.4,X+1.4,WY+.35,WY+.4,0,2.5,(.30,.16,.05),0,0)          # luz calida del pueblo al fondo
    for i in range(9): beam((X-1.28+i*.32,WY-.06,1.95),(X-1.28+i*.32,WY-.06,2.6),.06,.06,IRON); prism([(-.05,0),(.05,0),(0,-.16)],-.03,.03,IRON,plane((X-1.28+i*.32,WY-.06,1.95),(1,0,0),(0,0,1)),.004)
    beam((X-1.4,WY-.08,2.12),(X+1.4,WY-.08,2.12),.06,.06,IRON)
muro(wx(-3),GX-3.7); muro(GX+3.7,wx(57)); puerta(GX)
for x,y,_ in list(WIN): pass
CAJ.append((round(GX-4.05,2),round(GX-1.35,2),round(WY-.6,2),12)); CAJ.append((round(GX+1.35,2),round(GX+4.05,2),round(WY-.6,2),12)); P['puerta']=(GX,WY-.35,0)
P['b1x']=brazier(wx(11.9),wy(4.3)); P['b2x']=brazier(wx(16.1),wy(4.3)); tapon(11.9,4.3,.42); tapon(16.1,4.3,.42)
# ---------- puente
random.seed(9)
bx0,bx1=wx(32.5),wx(36.7); by0,by1=wy(15.3),wy(12.8)
newgrp(); box(bx0,bx1,by0,by1,-.55,-.04,(.09,.09,.095)); pave(lambda x,y:True,bx0,bx1-.3,by0+.1,by1-.45,STONE2,(.40,.55),(.45,.8),.0)
for yy in(by0,by1):
    newgrp(); masonry(4.3,1.05,plane((bx0,yy-.13,-.5),(1,0,0),(0,0,1)),(),STONE,(.2,.3)); box(bx0,bx1+.1,yy-.12,yy+.13,-.5,.52,(.09,.09,.095)); x=bx0-.05
    while x<bx1+.1: w=min(U(.4,.65),bx1+.15-x); box(x,x+w-.015,yy-.24,yy+.22,.52,.64+U(0,.02),col(STONE2,.14),.01,.03); x+=max(w,.1)
    for x in(bx0-.1,bx1+.1): newgrp(); box(x-.27,x+.27,yy-.27,yy+.27,-.3,.95,col(STONE,.1),.01,.05); box(x-.33,x+.33,yy-.33,yy+.33,.95,1.10,col(STONE2),0,.05)
    CAJ.append((round(bx0-.3,2),round(bx1+.3,2),round(yy-.2,2),round(yy+.2,2)))
# tronco caido sobre el rio
newgrp(); a,b=Vector((wx(33.0),wy(29.42),-.36)),Vector((wx(38.0),wy(29.08),-.34)); d=b-a; M=Matrix.Translation(a)@d.to_track_quat('Z','Y').to_matrix().to_4x4()
for k in range(9):
    z0=d.length*k/9; cyl(0,0,z0,d.length*(k+1)/9+.02,.47-.012*k,.465-.012*k,col((.17,.105,.06),.18),11,M)
newgrp(); cyl(0,0,-.03,.0,.40,.40,(.40,.27,.14),11,M); [beam((wx(u),wy(f),.0),(wx(u+.25),wy(f+q*.7),.75),.12,.12,col((.15,.09,.055))) for u,f,q in((34.4,28.95,-1),(37.2,29.4,1))]
# ---------- rio
random.seed(12)
newgrp(); box(wx(30),wx(40),wy(41),wy(-3),-.9,-.30,(.020,.075,.115),0,0); newgrp()
for _ in range(900):
    i=random.randrange(len(RIO)-1); a,b=RIO[i],RIO[i+1]; t=random.random(); u,f=a[0]+(b[0]-a[0])*t+U(-1.5,1.5),a[1]+(b[1]-a[1])*t
    if drio(u,f)>RW+.1 or puente(u,f): continue
    an=math.atan2(-(b[1]-a[1]),b[0]-a[0])+U(-.18,.18); l,w=U(.18,.62),U(.012,.032); M=Matrix.Translation((wx(u),wy(f),0))@Matrix.Rotation(an,4,'Z'); g=U(.6,1.5); prism([(-l,0),(-l*.4,w),(l*.5,w*.8),(l,0),(l*.4,-w),(-l*.5,-w*.8)],-.30,-.288,(.055*g,.17*g,.235*g),M,.002)
for lado in(-1,1):
    for i in range(len(RIO)-1):
        a,b=RIO[i],RIO[i+1]; L=math.hypot(b[0]-a[0],b[1]-a[1]); nx_,ny_=(b[1]-a[1])/L*lado,-(b[0]-a[0])/L*lado
        for k in range(max(1,int(L/.33))):
            t=(k+random.random())/max(1,int(L/.33)); 
            for q in(RW-.02,RW+.24):
                u,f=a[0]+(b[0]-a[0])*t+nx_*(q+U(-.12,.12)),a[1]+(b[1]-a[1])*t+ny_*(q+U(-.12,.12))
                if puente(u,f) or f<2.4: continue
                newgrp(); r=U(.16,.36); n=random.choice((5,6,7)); a0=U(0,6); prism([(r*U(.8,1.15)*math.cos(a0+j*6.283/n),r*U(.7,1)*math.sin(a0+j*6.283/n)) for j in range(n)],-.42,U(-.02,.13),col(STONE,.18),Matrix.Translation((wx(u),wy(f),0)),r*.3)
for u,f in((34.9,10.2),(34.2,18.1),(33.5,20.6),(35.2,26.3),(35.0,32.4),(35.9,6.2)): newgrp(); r=U(.3,.5); prism([(r*U(.8,1.1)*math.cos(j*.9),r*U(.7,1)*math.sin(j*.9)) for j in range(7)],-.42,U(-.05,.12),col(STONE,.15),Matrix.Translation((wx(u),wy(f),0)),r*.3)
# ---------- camino de piedra gastada
random.seed(21); newgrp(); pave(lambda x,y:(lambda u,f:dcam(u,f)<1.08 and drio(u,f)>RW+.35 and not puente(u,f) and nz(u,f,.9,5)>-.20 and f>2.2)(x-UM,FM-y),wx(-1),wx(56),wy(17),wy(2.0),(.20,.205,.195),(.40,.60),(.4,.85),-.03)
# ---------- campamento del cazador
random.seed(31)
def tienda_(x,y,c):
    newgrp()
    for s in(-1,1): M=plane((x+s*1.15,y,.02),(0,1,0),(-s*1.15,0,1.62)); box(0,1.9,0,1.99,-.03,.03,col(c,.08),0,.01,M)
    newgrp(); beam((x,y-.18,1.62),(x,y+2.05,1.62),.07,.07,col(WOOD)); [beam((x+s*1.2,y+q,0),(x-s*.14,y+q,1.80),.06,.06,col(WOOD)) for s in(-1,1) for q in(-.03,1.93)]
    newgrp(); box(x-1.0,x+1.0,y+1.86,y+1.9,0,1.4,(.03,.025,.025),0,0); box(x-.8,x+.75,y+.25,y+1.7,.03,.14,col((.25,.07,.05)),.02,.03); box(x-.7,x-.2,y+1.2,y+1.65,.14,.26,col((.45,.40,.30)),.02,.04)
    CAJ.append((round(x-1.15,2),round(x+1.15,2),round(y-.05,2),round(y+2.0,2)))
tienda_(wx(6.1),wy(19.0),(.30,.23,.14)); tienda_(wx(9.7),wy(18.35),(.17,.20,.13))
x,y=wx(8.1),wy(21.2); newgrp()
for k in range(11): a=k*.571; rocon(x+.52*math.cos(a),y+.44*math.sin(a),.15)
newgrp(); [beam((x+.34*math.cos(a),y+.30*math.sin(a),.05),(x-.10*math.cos(a),y-.08*math.sin(a),.42),.11,.11,col((.12,.06,.035))) for a in(.3,1.5,2.8,4.0,5.2)]; cyl(x,y,.04,.09,.32,.30,(1.0,.30,.05),9); P['fz']=(x,y,.25); tapon(8.1,21.2,.5)
for u,f,an in((6.3,21.9,.5),(9.9,22.3,-.45),(8.2,23.0,.02)): newgrp(); M=Matrix.Translation((wx(u),wy(f),.20))@Matrix.Rotation(an,4,'Z')@Matrix.Rotation(1.5708,4,'Y'); cyl(0,0,-.65,.65,.21,.20,col((.19,.115,.06)),10,M); cyl(0,0,.65,.66,.16,.16,(.42,.29,.16),10,M); tapon(u-.35,f,.22); tapon(u+.35,f,.22)
barrel(wx(4.3),wy(20.4),.95); tapon(4.3,20.4,.33); crate(wx(3.9),wy(21.7),.62); tapon(4.2,21.4,.42); leña(wx(11.6),wy(19.7)); leña(wx(11.6),wy(19.55)); tapon(11.6,19.6,.36)
newgrp(); [beam((wx(u),wy(17.75),0),(wx(u),wy(17.75),1.55),.09,.09,col(WOOD)) for u in(11.4,13.0)]; beam((wx(11.25),wy(17.75),1.5),(wx(13.15),wy(17.75),1.5),.08,.08,col(WOOD)); [prism([(-.26,0),(.26,0),(.32,-.55),(.14,-.95),(0,-.8),(-.14,-.95),(-.32,-.55)],0,.03,col(c),plane((wx(u),wy(17.78)-.06,1.46),(1,0,0),(0,0,1)),.008) for u,c in((11.85,(.30,.20,.12)),(12.55,(.22,.21,.20)))]
# ---------- guarida de lobos
random.seed(41); x,y=wx(16.2),wy(27.75)
newgrp(); box(x-.95,x+.95,y+.05,y+.6,0,1.35,(.012,.014,.018),0,0)
def pen(x,y,r,h): newgrp(); n=8; a0=U(0,6); [prism([(x+U(-.2,.2)*r*k+r*(1-.27*k)*U(.85,1.08)*math.cos(a0+j*6.283/n),y+U(-.1,.2)*r*k+r*(1-.27*k)*U(.75,.95)*math.sin(a0+j*6.283/n)) for j in range(n)],h*[0,.42,.72][k],h*[.5,.78,1][k],col(STONE,.12),Matrix(),r*.2) for k in range(3)]
for dx,dy,r,h in((-1.75,.25,1.05,1.9),(1.75,.25,1.1,2.0),(-2.9,.1,.85,1.2),(2.95,.05,.9,1.3),(-.75,1.05,1.1,2.35),(.75,1.1,1.1,2.45),(-1.9,1.3,1.1,2.1),(2.0,1.35,1.1,2.2)): pen(x+dx,y+dy,r,h)
newgrp(); prism([(-1.45,0),(-.6,.38),(.55,.42),(1.45,.05),(1.2,-.35),(-1.15,-.35)],0,1.15,col(STONE2,.08),plane((x,y+.95,1.42),(1,0,0),(0,0,1)),.12)
CAJ.append((round(x-3.3,2),round(x+3.4,2),round(y-.15,2),round(y+1.6,2)))
for u,f,s,n in((13.0,30.0,.8,3),(19.4,30.4,.7,2),(17.9,33.4,.7,3)): pila(wx(u),wy(f),s,n)
for u,f,a in((15.0,30.6,.4),(16.9,32.2,1.9),(14.1,32.4,2.6),(18.3,31.8,.9)): newgrp(); hueso(wx(u),wy(f),.02,.42,a)
# ---------- circulo de piedras
random.seed(51); cx_,cy_=wx(24.6),wy(23.1); AZ=(.12,.62,.98)
for k in range(8):
    a=k*math.pi/4+.39; u,f=24.6+3.35*math.cos(a),23.1-2.55*math.sin(a); X,Y=wx(u),wy(f); h=U(1.35,2.0) if math.sin(a)>-.2 else U(.8,1.15); rot=U(-.25,.25); M=Matrix.Translation((X,Y,0))@Matrix.Rotation(rot,4,'Z')@Matrix.Rotation(U(-.07,.07),4,'Y'); newgrp()
    prism([(-.36,-.24),(.33,-.26),(.38,.12),(.18,.26),(-.30,.24)],0,h,col((.25,.26,.265),.08),M,.10); g=M@Matrix.Translation((0,-.262,h*.55))@Matrix.Rotation(1.5708,4,'X')
    for p,q,s_,t_ in((((-.02,.02,-.26,.26),(-.14,.02,.10,.14),(-.02,.13,-.12,-.08)),((-.13,-.09,-.24,.24),(.09,.13,-.24,.24),(-.13,.13,-.02,.02)),((-.02,.02,-.24,.24),(-.14,.14,.18,.22),(-.10,.10,-.22,-.18)))[k%3]): newgrp(); box(p,q,s_,t_,.0,.02,AZ,0,.002,g)
    tapon(u,f,.34); 
    if k%2==0: P['n%d'%k]=(X,Y-.45,h*.55)
newgrp()
for R0,R1 in((1.55,1.63),(1.12,1.17)):
    for k in range(26): a,b=k*6.2832/26+.03,(k+1)*6.2832/26-.03; prism([(R0*math.cos(a),R0*math.sin(a)*.9),(R1*math.cos(a),R1*math.sin(a)*.9),(R1*math.cos(b),R1*math.sin(b)*.9),(R0*math.cos(b),R0*math.sin(b)*.9)],.0,.030,AZ,Matrix.Translation((cx_,cy_,0)),.002)
newgrp(); pave(lambda x,y:((x-cx_)/2.1)**2+((y-cy_)/1.9)**2<1,cx_-2.2,cx_+2.2,cy_-2,cy_+2,(.19,.20,.20),(.42,.6),(.45,.8),-.045); newgrp(); box(cx_-.55,cx_+.55,cy_-.35,cy_+.35,0,.5,col(S3),.02,.05); newgrp(); box(cx_-.68,cx_+.68,cy_-.46,cy_+.46,.5,.64,col(STONE2),.01,.05); newgrp(); prism([(-.16,-.16),(.16,-.16),(.16,.16),(-.16,.16)],.64,.665,AZ,Matrix.Translation((cx_,cy_,0))@Matrix.Rotation(.785,4,'Z'),.002); CAJ.append((round(cx_-.64,2),round(cx_+.64,2),round(cy_-.42,2),round(cy_+.42,2)))
# ---------- claro de las aranas
random.seed(61); GT=(.46,.49,.52)
def red(x,y,z,R,incl=.12):
    newgrp(); M=plane((x,y,z),(1,U(-.2,.2),0),(0,incl,1)); n=9; A=[k*6.283/n+U(-.08,.08) for k in range(n)]; L=[R*U(.85,1.15) for _ in A]
    for a,l in zip(A,L): prism([(-.008*math.sin(a),.008*math.cos(a)),(.008*math.sin(a),-.008*math.cos(a)),(l*math.cos(a)+.005*math.sin(a),l*math.sin(a)),(l*math.cos(a)-.005*math.sin(a),l*math.sin(a))],0,.008,GT,M,.001)
    for q in(.22,.42,.62,.82):
        for k in range(n):
            j=(k+1)%n; p1=(q*L[k]*math.cos(A[k]),q*L[k]*math.sin(A[k])); p2=(q*L[j]*math.cos(A[j]),q*L[j]*math.sin(A[j])); m=((p1[0]+p2[0])/2*.92,(p1[1]+p2[1])/2*.92); e=1-.03/max(.2,q*R); prism([p1,m,p2,(p2[0]*e,p2[1]*e),(m[0]*e,m[1]*e),(p1[0]*e,p1[1]*e)],0,.006,GT,M,.001)
def capullo(x,y,s=1):
    newgrp(); [cyl(x,y,z0*s,z1*s,r0*s,r1*s,col((.44,.46,.47),.05),9) for z0,z1,r0,r1 in((0,.18,.16,.28),(.18,.5,.28,.31),(.5,.8,.31,.22),(.8,.98,.22,.06))]; [beam((x-.3*s,y-.12,z*s),(x+.3*s,y-.16,(z+.10)*s),.02,.02,GT) for z in(.22,.42,.62)]
for u,f,s in((41.2,5.6,1.15),(50.3,6.2,1.2),(43.9,4.55,1.05),(47.6,4.4,1.1)): seco(wx(u),wy(f),s); tapon(u,f,.26)
red(wx(42.5),wy(5.0),1.75,1.35); red(wx(45.8),wy(4.4),1.7,1.55); red(wx(49.0),wy(5.2),1.75,1.35)
for u,f,s in((42.6,6.4,1.0),(43.1,6.9,.75),(49.2,7.0,1.05),(48.4,9.6,.8),(46.0,5.9,1.15)): capullo(wx(u),wy(f),s); tapon(u,f,.28*s)
for u,f in((44.6,9.5),(49.6,8.8),(47.3,5.9)):
    newgrp()
    for _ in range(9): X,Y,r=wx(u+U(-.3,.3)),wy(f+U(-.2,.2)),U(.08,.14); cyl(X,Y,0,r,r*.8,r,col((.50,.50,.46),.06),8); cyl(X,Y,r,r*1.8,r,r*.3,col((.50,.50,.46),.06),8)
# ---------- claro del jefe
random.seed(71); X,Y=wx(45.8),wy(22.35); c=(.095,.075,.068)
def rama(p,dv,L,w,n):
    q=p+dv*L; m=(p+q)/2+Vector((U(-.12,.12),U(-.05,.05),U(-.05,.05)))*L; beam(p,m,w,w,col(c,.14)); beam(m,q,w*.86,w*.86,col(c,.14))
    if n:
        for k in range(3): v=(dv*.8+Vector((U(-.95,.95),U(-.25,.25),U(-.25,.45)))).normalized(); rama(q-dv*L*.05,v,L*U(.58,.78),w*.58,n-1)
newgrp()
for k in range(5): cyl(X+U(-.05,.05),Y,k*.55,(k+1)*.55+.03,1.02-.12*k,.90-.12*k,col(c,.12),10)
for a,b in((-.75,.25),(.75,.2),(-.2,.9),(.28,.95)): rama(Vector((X+a*.35,Y,2.6)),Vector((a,.05,1.0)).normalized(),1.5,.46,3)
for k in range(9): a=-.35+k*.48+math.pi; q=U(1.7,2.7); newgrp(); beam((X+math.cos(a)*.6,Y+math.sin(a)*.45,.42),(X+math.cos(a)*q,Y+math.sin(a)*q*.8,-.06),.30,.24,col(c,.12))
newgrp(); BR=(1.0,.40,.06); M=plane((X,Y-.93,1.35),(1,0,0),(0,.16,1))
for s in(-1,1): prism([(s*.14,.10),(s*.46,.30),(s*.44,.06),(s*.22,-.02)][::s],-.12,.03,BR,M,.006)
prism([(-.42,-.42),(-.26,-.30),(-.10,-.46),(.06,-.30),(.24,-.46),(.42,-.34),(.34,-.62),(.14,-.74),(-.06,-.66),(-.28,-.76)],-.12,.03,BR,M,.006); P['mz']=(X,Y-1.5,1.0); CAJ.append((round(X-1.2,2),round(X+1.2,2),round(Y-1.05,2),round(Y+1.0,2)))
for u,f,s in((40.2,24.6,1.2),(51.6,24.4,1.25),(52.3,29.5,1.1)): seco(wx(u),wy(f),s); tapon(u,f,.3)
for u,f in((42.2,24.9),(49.6,25.0),(50.7,28.6),(41.0,28.9)): newgrp(); cyl(wx(u),wy(f),0,.42,.36,.30,col((.15,.095,.055)),10); cyl(wx(u),wy(f),.42,.43,.26,.26,(.38,.26,.14),10); tapon(u,f,.36)
for u,f,s,n in((43.6,23.6,.8,3),(48.4,23.8,.8,4),(43.0,31.2,.7,2)): pila(wx(u),wy(f),s,n)
def vela(x,y,k): newgrp(); [cyl(x+a,y+b,0,h,.055,.048,(.55,.50,.38),8) for a,b,h in((0,0,.24),(.14,-.05,.15),(-.12,-.07,.11))]; P[k]=(x,y,.24)
vela(wx(44.0),wy(24.5),'va'); vela(wx(47.7),wy(24.6),'vb'); vela(wx(42.6),wy(25.0),'vc'); vela(wx(49.3),wy(25.6),'vd')
# ---------- salida este: carro roto, cartel y barricada
random.seed(81)
newgrp(); X,Y=wx(49.7),wy(11.2); M=Matrix.Translation((X,Y,.42))@Matrix.Rotation(-.16,4,'Y')@Matrix.Rotation(.12,4,'Z'); [box(-1.0+i*.34,-.68+i*.34,-.55,.55,0,.07,col(PLK,.18),0,.01,M) for i in range(6)]; [box(-1.0,1.04,q-.03,q+.03,.07,.42,col(WOOD,.15),0,.01,M) for q in(-.55,.55)]
def rueda(x,y,z,r,M=Matrix()):
    newgrp(); N_=Matrix.Translation((x,y,z))@M; [prism([(r*math.cos(a),r*math.sin(a)),(r*1.0*math.cos(b),r*1.0*math.sin(b)),(r*.82*math.cos(b),r*.82*math.sin(b)),(r*.82*math.cos(a),r*.82*math.sin(a))],-.05,.05,col(WOOD),N_,.01) for a,b in((k*.524,(k+1)*.524) for k in range(12))]; [box(-r*.85,r*.85,-.03,.03,-.03,.03,col(WOOD),0,.005,N_@Matrix.Rotation(k*.785,4,'Z')) for k in range(4)]; cyl(0,0,-.08,.08,.10,.10,IRON,9,N_)
rueda(X-.6,Y-.68,.42,.42,Matrix.Rotation(1.5708,4,'X')); rueda(X+1.55,Y-.55,.07,.42); CAJ.append((round(X-1.1,2),round(X+1.15,2),round(Y-.6,2),round(Y+.6,2))); crate(X-1.9,Y-.35,.5); tapon(48.05,11.3,.36)
newgrp(); X,Y=wx(48.6),wy(15.2); beam((X,Y,0),(X,Y,1.75),.13,.13,col(WOOD)); [prism([(-.12,0),(.72,0),(.92,.13),(.72,.26),(-.12,.26)] if s>0 else [(.12,0),(-.72,0),(-.92,.13),(-.72,.26),(.12,.26)][::-1],0,.06,col(PLK,.1),plane((X,Y-.07,z),(1,0,0),(0,0,1)),.012) for s,z in((1,1.36),(-1,1.02))]; tapon(48.6,15.2,.14)
P['este']=(wx(51.5),wy(13.3),0)
# ---------- faroles
for k,(u,f,s) in enumerate(((18.6,9.6,-1),(28.6,12.4,1),(38.6,12.3,-1),(43.7,15.6,-1),(47.0,10.6,1))): P['l%d'%k]=lamp(wx(u),wy(f),s); tapon(u,f,.2)
# ---------- arboles: ninguno tapa un camino
random.seed(91); PUE=[]; OC=[(a[0]-UM,FM-a[1],a[2]+.3) for a in CIR]
ARB=[]
SOL=[(6.1,18.0,2.2),(9.7,17.3,2.2),(16.2,26.6,3.6),(45.8,22.0,3.2),(12.2,17.5,1.3),(49.7,11.2,1.6)]
FAR=[(18.6,9.6),(28.6,12.4),(38.6,12.3),(43.7,15.6),(47.0,10.6),(48.6,15.2)]
def tapa(u,f,s):
    if any(abs(u-a)<1.0*s and -4.2*s<b-f<0 for a,b in FAR): return True
    dm=4.45*s
    for t in(.10,.28,.46,.64,.82):
        for dx in(-1,0,1):
            if ab(u+dx*1.35*s*(1-t),f-t*dm): return True
    return False
def libre(u,f,s): return not cerca_ab(u,f,.55*s+.25) and drio(u,f)>RW+.5+.5*s and f>5.2 and all(math.hypot(u-a,f-b)>r for a,b,r in SOL) and all(math.hypot(u-a,f-b)>.75+1.15*s for a,b in FAR)
n_=0; TAM=(1.35,1.15,.95,.75,.58,.44)
for _ in range(16000):
    u,f=U(-1.5,55.5),U(5,41)
    if not all((u-a)**2+(f-b)**2>(.92*(s+.55))**2 for a,b,s in PUE[-1:]): continue
    ok=None
    for s in TAM:
        if libre(u,f,s) and not tapa(u,f,s) and all((u-a)**2+(f-b)**2>(.86*(s+q))**2 for a,b,q in PUE): ok=s*U(.92,1.06); break
    if ok:
        PUE.append((u,f,ok)); n_+=1; q=random.random(); z=nz(u,f,.16,21)
        if q<.035 and ok>.7: i0=len(FC); seco(wx(u),wy(f),ok*.95); ARB.append((u,f,ok,i0,len(FC))); continue
        i0=len(FC); pine(wx(u),wy(f),ok); g=1+.30*z+U(-.10,.10); t=(1.35,1.12,.72) if z>.12 and q<.45 else (.95,1.0,1.18) if z<-.10 else (1.08,1.06,.95)
        for i in range(i0,len(FC)):
            if FC[i][1]>FC[i][0]: FC[i]=tuple(min(1,FC[i][k]*g*t[k]) for k in range(3))
        ARB.append((u,f,ok,i0,len(FC)))
print('arboles',n_,flush=True)
# ---------- matorral, rocas y hongos en los bordes
random.seed(101)
def mata(x,y,s):
    newgrp(); g=U(.8,1.25)
    for j in range(random.choice((2,3,4))):
        X,Y,r=x+U(-.28,.28)*s,y+U(-.18,.18)*s,U(.24,.40)*s; h=r*U(1.2,1.7); p=random.random(); m=9; v=[Vector((X,Y,h))]
        for z,q,o in((h*.72,.72,0),(h*.30,1.05,.35),(-.02,.9,0)): v+=[Vector((X+r*q*U(.85,1.12)*math.cos(i*6.283/m+o),Y+r*q*U(.8,1.05)*math.sin(i*6.283/m+o),z+U(-.03,.03))) for i in range(m)]
        fs=[(0,1+i,1+(i+1)%m) for i in range(m)]+[(1+k*m+i,1+(k+1)*m+i,1+(k+1)*m+(i+1)%m,1+k*m+(i+1)%m) for k in range(2) for i in range(m)]
        for f_ in fs: add([v[i] for i in f_],[tuple(range(len(f_)))],col((.052*g,.125*g,.062*g),.22),p)
nb=nh=0; HG=[]
for _ in range(5200):
    u,f=U(.2,53.8),U(4,37.2)
    if ab(u,f) or any(math.hypot(u-a,f-b)<.7 for a,b in FAR) or cerca_ab(u,f,.30) or not cerca_ab(u,f,1.7) or drio(u,f)<RW+.55 or f<5 or any(math.hypot(u-a,f-b)<r for a,b,r in SOL) or any((u-a)**2+(f-b)**2<(.34*s+.2)**2 for a,b,s in PUE) or any((u-a)**2+(f-b)**2<.55 for a,b in HG): continue
    q=random.random(); HG.append((u,f))
    if q<.60: mata(wx(u),wy(f),U(.8,1.25))
    elif q<.82: rock(wx(u),wy(f),U(.18,.42))
    elif q<.93:
        newgrp(); 
        for _k in range(random.choice((3,4,5))): X,Y,h,r=wx(u)+U(-.28,.28),wy(f)+U(-.2,.2),U(.10,.26),U(.06,.13); cyl(X,Y,0,h,.025,.022,(.42,.44,.40),7); cyl(X,Y,h-.01,h+r*.55,r,r*.25,(.14,.66,.97),9)
        if nh<26 and all(math.hypot(u-a[0],f-a[1])>3.2 for a in P.get('_h',[])): P.setdefault('_h',[]).append((u,f)); P['h%d'%nh]=(wx(u),wy(f)-.1,.3); nh+=1
    else: newgrp(); M=Matrix.Translation((wx(u),wy(f),.13))@Matrix.Rotation(U(-.6,.6),4,'Z')@Matrix.Rotation(1.5708,4,'Y'); cyl(0,0,-.6,.6,.15,.13,col((.14,.09,.055)),9,M)
P.pop('_h',None); print('bordes',len(HG),'hongos',nh,flush=True)
# ---------- pasto y suelo
random.seed(111); D0=len(F); newgrp()
for _ in range(34000):
    u,f=U(-.5,54.5),U(3.2,37.6)
    if drio(u,f)<RW+.4: continue
    a_=ab(u,f)
    if a_ and (dcam(u,f)<1.15 or dsen(u,f)<-.35) and random.random()<.93: continue
    if a_ and dcla(u,f)<-.9 and random.random()<.55: continue
    if not a_ and not cerca_ab(u,f,2.6) and random.random()<.7: continue
    if nz(u,f,.6,3)<-.18 and random.random()<.85: continue
    p=random.random(); g=U(.7,1.35); x,y=wx(u),wy(f)
    for b in range(4): a=U(0,6.3); hh=U(.1,.27)*(1 if a_ else 1.25); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022; add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
D1=len(F); newgrp()
for _ in range(1500):
    u,f=U(0,54),U(3.4,37.4)
    if drio(u,f)<RW+.4 or not cerca_ab(u,f,.8): continue
    r=U(.03,.09); prism([(wx(u)+r*U(.7,1)*math.cos(i),wy(f)+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
# ================= el camino al puerto: se agrega al este sin tocar lo que ya estaba
D2=len(F)
UE=81; _p0=paso; CAMINO=CAMINO+curva([(55,13.35),(60,13.5),(65,13.7),(69,14.7),(71,17.2),(71,22.4)]); FP=20.9; GP=wx(71)
def dcl2(u,f): return (math.hypot((u-71)/3.3,(f-16.6)/2.1)-1)*2.1+nz(u,f)*.6
def paso(u,f):
    if u<54: return _p0(u,f)
    if f>FP-2.0: return abs(u-71)<1.35 and f<FP+1.2 and u>56
    return dcam(u,f)<1.35 or dcl2(u,f)<0
GN=UE*Q4; AB=np.array([[paso((i+.5)/Q4,(r+.5)/Q4) for i in range(GN)] for r in range(GR)],bool)
random.seed(301)
# fin de la muralla del pueblo y muralla norte del puerto
torre(wx(57.9)); WY=wy(FP); torre(wx(55.9)); muro(wx(56.9),GP-3.7); muro(GP+3.7,wx(84)); puerta(GP); WY=wy(2.6)
CAJ.append((round(GP-4.05,2),round(GP-1.35,2),round(wy(FP)-.6,2),round(wy(FP)+1.35,2))); CAJ.append((round(GP+1.35,2),round(GP+4.05,2),round(wy(FP)-.6,2),round(wy(FP)+1.35,2))); P['puerto']=(GP,wy(FP)+.6,0)
P['b3x']=brazier(wx(68.35),wy(17.2)); P['b4x']=brazier(wx(73.65),wy(17.2)); tapon(68.35,17.2,.42); tapon(73.65,17.2,.42)
P['l5']=lamp(wx(58.6),wy(11.6),1); tapon(58.6,11.6,.2); P['l6']=lamp(wx(65.3),wy(11.9),1); tapon(65.3,11.9,.2); FAR+=[(58.6,11.6),(65.3,11.9),(68.35,17.2),(73.65,17.2),(74.2,14.6)]
newgrp(); X,Y=wx(74.2),wy(14.6); beam((X,Y,0),(X,Y,1.75),.13,.13,col(WOOD)); prism([(.12,0),(-.72,0),(-.92,.13),(-.72,.26),(.12,.26)][::-1],0,.06,col(PLK,.1),plane((X,Y-.07,1.36),(1,0,0),(0,0,1)),.012); tapon(74.2,14.6,.14)
barrel(wx(75.3),wy(17.1),.95); barrel(wx(76.0),wy(17.5),.85); crate(wx(66.3),wy(17.9),.6); tapon(75.3,17.1,.33); tapon(76.0,17.5,.3); tapon(66.6,17.6,.42)
newgrp(); pave(lambda x,y:(lambda u,f:dcam(u,f)<1.08 and nz(u,f,.9,5)>-.20 and u>56)(x-UM,FM-y),wx(55.6),wx(74),wy(23),wy(11),(.20,.205,.195),(.40,.60),(.4,.85),-.03)
# fuera los arboles viejos que estorban el paso nuevo
fuera=[]
for u,f,s,i0,i1 in ARB:
    if u>52.3 and (cerca_ab(u,f,.55*s+.25) or tapa(u,f,s) or (u>54.2 and FP-1.9-s*.6<f<FP+1.2+s*.6) or math.hypot(u-57.9,f-2.6)<1.6+s): fuera.append((u,f,s,i0,i1))
for u,f,s,i0,i1 in sorted(fuera,key=lambda q:-q[3]):
    del F[i0:i1],FC[i0:i1],FI[i0:i1]; PUE=[q for q in PUE if q!=(u,f,s)]; n=i1-i0
    if i0<D0: D0-=n; D1-=n; D2-=n
print('quitados',len(fuera),flush=True)
def libre2(u,f,s): return not cerca_ab(u,f,.55*s+.25) and not(u>54.2 and FP-1.9-s*.6<f<FP+1.2+s*.6) and all(math.hypot(u-a,f-b)>.75+1.15*s for a,b in FAR) and all(math.hypot(u-a,f-b)>.9+s for a,b in((75.4,17.5),(66.5,17.6))) and math.hypot(u-57.9,f-2.6)>1.6+s and (f>5.2 or u>57.4+s)
random.seed(302); n_=0
for _ in range(15000):
    u,f=U(53.4,83.5),U(-4,19.5)
    if _%7==0: u,f=U(53.4,57.6),U(21,41)
    ok=None
    for s in TAM:
        if libre2(u,f,s) and not tapa(u,f,s) and all((u-a)**2+(f-b)**2>(.86*(s+q))**2 for a,b,q in PUE): ok=s*U(.92,1.06); break
    if ok:
        PUE.append((u,f,ok)); n_+=1; q=random.random(); z=nz(u,f,.16,21)
        if q<.035 and ok>.7: seco(wx(u),wy(f),ok*.95); continue
        i0=len(FC); pine(wx(u),wy(f),ok); g=1+.30*z+U(-.10,.10); t=(1.35,1.12,.72) if z>.12 and q<.45 else (.95,1.0,1.18) if z<-.10 else (1.08,1.06,.95)
        for i in range(i0,len(FC)):
            if FC[i][1]>FC[i][0]: FC[i]=tuple(min(1,FC[i][k]*g*t[k]) for k in range(3))
print('arboles nuevos',n_,flush=True)
random.seed(303); HG=[q for q in HG if q[0]>50]; H0=len(HG); nn=0
for _ in range(3600):
    u,f=U(53.8,80.5),U(1,18.6)
    if ab(u,f) or any(math.hypot(u-a,f-b)<.7 for a,b in FAR) or cerca_ab(u,f,.30) or not cerca_ab(u,f,1.7) or any((u-a)**2+(f-b)**2<(.34*s+.2)**2 for a,b,s in PUE) or any((u-a)**2+(f-b)**2<.55 for a,b in HG): continue
    q=random.random(); HG.append((u,f))
    if q<.60: mata(wx(u),wy(f),U(.8,1.25))
    elif q<.84: rock(wx(u),wy(f),U(.18,.42))
    elif q<.95:
        newgrp()
        for _k in range(random.choice((3,4,5))): X,Y,h,r=wx(u)+U(-.28,.28),wy(f)+U(-.2,.2),U(.10,.26),U(.06,.13); cyl(X,Y,0,h,.025,.022,(.42,.44,.40),7); cyl(X,Y,h-.01,h+r*.55,r,r*.25,(.14,.66,.97),9)
        if nn<5: P['h%d'%(30+nn)]=(wx(u),wy(f)-.1,.3); nn+=1
random.seed(304); D3=len(F); newgrp()
for _ in range(17000):
    u,f=U(54.5,82),U(-2,20.5); a_=ab(u,f)
    if a_ and (dcam(u,f)<1.15 or dcl2(u,f)<-.9) and random.random()<.85: continue
    if not a_ and not cerca_ab(u,f,2.6) and random.random()<.7: continue
    if nz(u,f,.6,3)<-.18 and random.random()<.85: continue
    p=random.random(); g=U(.7,1.35); x,y=wx(u),wy(f)
    for b in range(4): a=U(0,6.3); hh=U(.1,.27)*(1 if a_ else 1.25); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022; add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
D4=len(F); newgrp()
for _ in range(700):
    u,f=U(54,81),U(6,19)
    if not cerca_ab(u,f,.8): continue
    r=U(.03,.09); prism([(wx(u)+r*U(.7,1)*math.cos(i),wy(f)+r*U(.7,1)*math.sin(i)) for i in range(6)],0,r*.6,col(STONE,.2),Matrix(),r*.3)
NI|=set(range(D3,D4)); D5=len(F)
# ================= el oeste: mismo muro y pinos hasta la esquina del pueblo
torre(wx(-9.6)); muro(wx(-8.5),wx(-3)); random.seed(305); n_=0
for _ in range(9000):
    u,f=U(-10,-1.2),U(5.2,30)
    for s in TAM:
        if u<-1.5-s*.95 and f>4.4+s and all((u-a)**2+(f-b)**2>(.86*(s+q))**2 for a,b,q in PUE):
            ok=s*U(.92,1.06); PUE.append((u,f,ok)); n_+=1; q=random.random(); z=nz(u,f,.16,21); i0=len(FC); pine(wx(u),wy(f),ok); g=1+.30*z+U(-.10,.10); t=(1.35,1.12,.72) if z>.12 and q<.45 else (.95,1.0,1.18) if z<-.10 else (1.08,1.06,.95)
            for i in range(i0,len(FC)):
                if FC[i][1]>FC[i][0]: FC[i]=tuple(min(1,FC[i][k]*g*t[k]) for k in range(3))
            break
print('pinos oeste',n_,flush=True); D7=len(F); newgrp()
for _ in range(5000):
    u,f=U(-10,-.5),U(3.0,9); p=random.random(); g=U(.7,1.35); x,y=wx(u),wy(f)
    if random.random()<.45: continue
    for b in range(4): a=U(0,6.3); hh=U(.1,.3); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); w=.022; add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(a),by+d*math.sin(a),hh))],[(0,1,2)],col((.085*g,.15*g,.06*g),.2),p)
NI|=set(range(D7,len(F)))
D6=len(F); grp[0]+=1; sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(b-a))))
PAS,TIE,HON=(.066,.086,.048),(.165,.122,.078),(.036,.050,.036)
for i in range(-52,84*4):
    for r in range(-8 if i<56*4 else -24,44*4):
        u,f=(i+.5)/4,(r+.5)/4
        if drio(u,f)<RW-.05: continue
        t=max(1-sm(.75,1.75,dcam(u,f)),1-sm(-.55,.45,dsen(u,f)),.62*(1-sm(-1.7,-.3,dcla(u,f))),(.62*(1-sm(-1.7,-.3,dcl2(u,f))) if u>56 else 0)); t*=.55+.45*sm(-.35,.25,nz(u,f,.8,7)); o=0 if cerca_ab(u,f,1.2) else 1
        c=tuple((PAS[k]*(1-o)+HON[k]*o)*(1-t)+TIE[k]*t for k in range(3)); x,y=wx(i/4),wy(r/4)
        add([Vector((x,y-.25,-.031)),Vector((x+.25,y-.25,-.031)),Vector((x+.25,y,-.031)),Vector((x,y,-.031))],[(0,1,2,3)],c,.5)
NI|=set(range(D0,D1))|set(range(D6,len(F)))
