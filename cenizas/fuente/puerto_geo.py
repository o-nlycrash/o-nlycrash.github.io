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
for i in range(3): barrel(x0+5.4+i*.78,yb-.32,.8); lleva(len(Vx)-(12*10+24+48+4*24+24*0),0,0)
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
