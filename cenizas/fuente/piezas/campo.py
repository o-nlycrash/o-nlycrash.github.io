# ================= SORPRESAS DEL CAMPO: lo que uno se topa caminando
MUSGO=(.10,.20,.07); HUESO=(.56,.52,.41)
def en_arco():           # la entrada del puente que se trago el mar: se pasa por en medio
    c=(.40,.31,.20)
    for s,h in((-1,4.3),(1,2.6)):
        newgrp(); box(s*2.85-.62,s*2.85+.62,-.62,.62,0,.45,col(c,.05),0,.07); box(s*2.85-.42,s*2.85+.42,-.36,.44,.4,h,tuple(q*.6 for q in c),0,.02); masonry(.96,h-.4,plane((s*2.85-.48,-.40,.4),(1,0,0),(0,0,1)),(),c,(.30,.44)); fur(s*2.85-.62,s*2.85+.62,-.6,.6)
    newgrp(); box(-3.45,-2.25,-.55,.55,4.3,4.62,col(c,.05),0,.06); newgrp(); ball(-2.85,0,4.95,.36,ORO); 
    for k,(x,z,r) in enumerate(((-2.25,4.35,.3),(-1.72,4.72,.62),(-1.12,4.92,.95))): newgrp(); box(-.34,.34,-.42,.42,-.30,.30,col(c,.07),0,.05,Matrix.Translation((x,0,z))@Matrix.Rotation(-r+.9,4,'Y'))
    for x,y,q in((2.2,-1.1,.34),(1.65,-1.35,.22),(3.7,-.9,.3),(3.5,.95,.36),(-3.9,-.6,.2)): newgrp(); box(x-q,x+q,y-q*.7,y+q*.7,0,q*1.1,col(c,.1),q*.2,.05)
    newgrp(); [prism([(-.5,0),(.5,0),(.5,1.5),(.25,1.2),(0,1.55),(-.25,1.15),(-.5,1.4)],0,.05,(.36,.07,.05),plane((-2.85,-.60,2.35),(1,0,0),(0,0,1)),.0)]; LUZ.append((-2.85,-1.2,2.4,3.6,(1,.62,.30)))
def en_pilar():          # lo que queda del puente, ya en el agua
    c=(.36,.29,.20); newgrp(); M=Matrix.Rotation(math.radians(5),4,'Y')
    newgrp(); box(-1.0,1.0,-.45,.55,-.3,2.0,tuple(q*.6 for q in c),0,.03,M); masonry(2.1,2.0,M@plane((-1.05,-.50,0),(1,0,0),(0,0,1)),(),c,(.30,.44)); newgrp(); box(-1.35,1.35,-.75,.75,2.0,2.32,col(c,.05),.06,.06,M); [ (newgrp(),box(s*1.15-.16,s*1.15+.16,-.7,.2,2.32,2.85,col(c,.08),.03,.05,M)) for s in(-1,1)]; newgrp(); [beam((x,-.62,2.02),(x+U(-.1,.1),-.66,1.45-U(0,.5)),.09,.05,col(MUSGO,.2)) for x in(-.9,-.5,.2,.75)]; cir(0,0,.9)
def en_torre():          # la atalaya torcida
    c=(.33,.34,.33); escombro(18,2.5,1.7,(.16,.5),c); M=Matrix.Translation((-.35,.2,-.5))@Matrix.Rotation(math.radians(13),4,'Y'); n=14
    def anillo(z,r,h,k,falta=()):
        newgrp()
        for i in range(n):
            if (i,k) in falta: continue
            a0=(i+.5*(k%2))*2*math.pi/n; a1=a0+2*math.pi/n*.97; prism([(r*math.cos(a0),r*math.sin(a0)),(r*math.cos(a1),r*math.sin(a1)),((r-.42)*math.cos(a1),(r-.42)*math.sin(a1)),((r-.42)*math.cos(a0),(r-.42)*math.sin(a0))],z,z+h*.95,col(c,.11),M,.035)
    newgrp(); cyl(0,0,-.2,5.2,1.22,1.15,tuple(q*.42 for q in c),16,M)
    for k in range(13): anillo(k*.42,1.62-.012*k,.42,k)
    fal={(i,k) for k in range(13,20) for i in range(n) if ((i*2*math.pi/n)>math.pi*1.55 or (i*2*math.pi/n)<math.pi*(.12+.06*(k-13)) or (k>15 and i>9))}
    for k in range(13,18): anillo(k*.42,1.46,.42,k,fal)
    newgrp(); box(-.42,.42,-1.72,-1.4,.55,2.05,(.05,.035,.03),0,.0,M); [box(x-.12,x+.12,-1.80,-1.55,.5,2.15,col(c,.06),0,.04,M) for x in(-.52,.52)]; box(-.7,.7,-1.82,-1.52,2.12,2.4,col(c,.06),0,.05,M)
    newgrp(); box(-.2,.2,-1.68,-1.5,3.35,4.15,(.99,.66,.24),0,.0,M); [box(x-.07,x+.07,-1.74,-1.5,3.25,4.25,col(DWOOD),0,.02,M) for x in(-.27,.27)]
    newgrp(); [beam(M@Vector((-1.3+i*.5,-.2,5.35)),M@Vector((-1.1+i*.5,1.0,6.9-.5*(i%2))),.13,.13,col(WOOD)) for i in range(4)]; beam(M@Vector((-1.4,.8,6.6)),M@Vector((.7,.9,6.4)),.12,.12,col(WOOD))
    newgrp(); [tub(cur([M@Vector((x,-1.62,z0)),M@Vector((x+.2,-1.66,z0+1.0)),M@Vector((x-.1,-1.62,z0+2.1))],6),lin(.09,.03,13),col(MUSGO,.2),6) for x,z0 in((-1.0,.2),(.85,.6))]; [hojita(tuple(M@Vector((x+U(-.3,.3),-1.70,U(.4,3.0)))),.17,col((.09,.24,.08),.25)) for x in(-1.0,.85) for _ in range(12)]
    fur(-1.9,1.35,-1.35,1.6); LUZ.append((.2,-2.2,3.2,5.2,(1,.62,.24)))
def en_globo():          # el globo que se cayo
    A,B=(.44,.09,.07),(.58,.47,.27); M=Matrix.Translation((1.15,.7,1.55))@Matrix.Rotation(math.radians(74),4,'Y')@Matrix.Rotation(math.radians(20),4,'X')
    pr=((.0,2.35),(.75,2.25),(1.35,1.85),(1.68,1.2),(1.72,.5),(1.45,-.3),(1.0,-1.1),(.55,-1.8),(.42,-2.1)); n=16
    for i in range(n):
        newgrp(); a0,a1=i*2*math.pi/n,(i+1)*2*math.pi/n; vs=[]
        for r,z in pr:
            for a in(a0,(a0+a1)/2,a1):
                rr=r*(1.07 if a==(a0+a1)/2 else 1.0); q=M@Vector((rr*math.cos(a),rr*math.sin(a),z)); q.z=max(.04,q.z*(.80 if q.x>1.5 else .92)); vs.append(q)
        add(vs,[(j*3+k,j*3+k+1,(j+1)*3+k+1,(j+1)*3+k) for j in range(len(pr)-1) for k in(0,1)],col(A if i%2 else B,.05))
    P0=[M@Vector((.45*math.cos(a),.45*math.sin(a),-2.05)) for a in(0,1.57,3.14,4.71)]; K=Matrix.Translation((-2.55,-.55,.05))@Matrix.Rotation(math.radians(-24),4,'Y')
    newgrp(); [beam(p,K@Vector((x,y,.95)),.05,.05,(.36,.28,.15)) for p,(x,y) in zip(P0,((.5,.4),(.5,-.4),(-.5,.4),(-.5,-.4)))]
    for k in range(6): newgrp(); box(-.62,.62,-.52,.52,k*.155,k*.155+.15,col((.30,.17,.06),.16),.015,.03,K)
    newgrp(); [box(*q,.93,1.10,col((.42,.26,.10),.05),0,.04,K) for q in((-.72,.72,-.62,-.44),(-.72,.72,.44,.62),(-.72,-.54,-.62,.62),(.54,.72,-.62,.62))]; box(-.55,.55,-.45,.45,.90,.945,(.045,.03,.02),0,.0,K); newgrp(); tub([K@Vector((-.2,.1,.95)),K@Vector((-.15,.0,1.25)),K@Vector((.25,-.52,1.16)),K@Vector((.3,-.66,.75))],[.13,.13,.12,.10],(.20,.26,.36),8)
    newgrp(); [cyl(x,y,0,.32,.16,.12,(.40,.33,.20),10) for x,y in((-3.5,-1.0),(-1.75,-1.5),(-3.2,.45))]; newgrp(); box(-1.35,-.75,-1.75,-1.35,0,.38,col(PLK),.03,.03,Matrix()); beam((-1.05,-1.55,.38),(-.72,-1.62,.95),.05,.05,ORO); newgrp(); cyl(-4.05,-.35,0,.10,.24,.24,ORO,14); cyl(-4.05,-.35,.10,.12,.18,.18,(.75,.72,.6),14)
    fur(-3.3,-1.8,-1.1,.1); cir(1.2,.6,1.5); cir(2.4,.5,1.2); cir(.0,.55,1.0); LUZ.append((-1.9,-1.9,1.0,3.8,(1,.70,.32)))
def en_dragon():         # los huesos del dragon
    H=HUESO; newgrp(); E=cur([(-1.5,-.2,1.75),(-.6,.35,1.65),(.5,.65,1.5),(1.6,.55,1.15),(2.7,.15,.7),(3.6,-.45,.25),(4.3,-.75,.08)],7); n=len(E)
    for i in range(0,n,2): newgrp(); r=.25*(1-i/n*.72); ball(E[i].x,E[i].y,E[i].z,r,col(H,.06),(1.0,1.1,.9),12,8); beam(E[i],E[i]+Vector((0,.08,r+.34*(1-i/n))),r*.5,r*.7,col(H,.06))
    for k,i in enumerate((8,12,16,20,24)):
        w=(1.05,1.25,1.2,.95,.65)[k]; e=E[i]
        for s in(-1,1): newgrp(); tub(cur([(e.x,e.y,e.z),(e.x+.05,e.y+s*w*.75,e.z+.05),(e.x+.12,e.y+s*w*1.15,e.z*.45),(e.x+.05,e.y+s*w*.9,-.05)],6),lin(.13,.055,19),col(H,.07),8)
    C=Matrix.Translation((-2.55,-.60,.80))@Matrix.Rotation(math.radians(-14),4,'Z')@Matrix.Rotation(math.radians(-9),4,'Y'); T_=lambda *p:C@Vector(p)
    def loma(S,c_):     # craneo: anillos a lo largo del hocico
        n=14; vs=[T_(x,w*math.cos(a*2*math.pi/n),z+h*math.sin(a*2*math.pi/n)*(1 if a<n/2 else .55)) for x,z,w,h in S for a in range(n)]; add(vs,[(i*n+a,(i+1)*n+a,(i+1)*n+(a+1)%n,i*n+(a+1)%n) for i in range(len(S)-1) for a in range(n)]+[tuple(range(n))[::-1],tuple((len(S)-1)*n+a for a in range(n))],c_,R())
    newgrp(); loma(((.95,.35,.30,.28),(.70,.42,.58,.50),(.25,.42,.66,.60),(-.15,.36,.62,.52),(-.60,.22,.42,.40),(-1.20,.12,.36,.33),(-1.75,.08,.36,.32),(-2.05,.04,.26,.22)),col(H,.02))
    newgrp(); [prism([(-.34,-.02),(.10,-.16),(.30,.06),(.05,.20)],0,.09,(.05,.03,.025),plane(T_(.02,s*.60,.42),tuple((C.to_3x3()@Vector((1,0,0)))),(0,.35*s,1)),.0) for s in(-1,1)]; newgrp(); ball(*T_(.0,-.70,.46),.085,(.99,.34,.08),(1,1,1),9,6)
    newgrp(); [ball(*T_(-1.92,s*.20,.24),.085,(.05,.03,.025),(1.3,1,.8),8,6) for s in(-1,1)]; newgrp(); [prism([(-.09,0),(.09,0),(0,.30-.03*i)],0,.10,col(H,.06),plane(T_(-.35-i*.34,.05,.60-.13*i),tuple(C.to_3x3()@Vector((1,0,0))),(0,0,1)),.02) for i in range(4)]
    for s in(-1,1): newgrp(); tub(cur([T_(.62,s*.42,.75),T_(1.15,s*.72,1.25),T_(1.95,s*.90,1.55),T_(2.75,s*.80,1.45)],7),lin(.22,.03,22),col((.30,.24,.17),.06),10); newgrp(); tub(cur([T_(.55,s*.60,.35),T_(1.0,s*.92,.45),T_(1.45,s*.98,.30)],6),lin(.13,.02,13),col((.30,.24,.17),.06),8)
    newgrp(); tub([T_(.62,-.46,-.10),T_(-.4,-.46,-.42),T_(-1.3,-.36,-.44),T_(-1.95,-.12,-.36)],[.17,.17,.14,.10],col(H,.05),9); newgrp(); [prism([(-.085,0),(.085,0),(.0,-.40 if i%2==0 else -.24)],0,.09,col((.66,.62,.52),.04),plane(T_(-.35-i*.21,-.44+i*.020,.0),tuple(C.to_3x3()@Vector((1,0,0))),(0,0,1)),.02) for i in range(8)]; [prism([(-.06,0),(.06,0),(.0,.22)],0,.07,col((.66,.62,.52),.04),plane(T_(-.45-i*.3,-.50+i*.04,-.36),tuple(C.to_3x3()@Vector((1,0,0))),(0,0,1)),.02) for i in range(5)]
    W=[(1.0,.9,1.7),(1.5,2.0,2.9),(2.6,2.3,3.5)]; newgrp(); tub(W,[.16,.13,.10],col(H,.05),9); [ (newgrp(),tub(cur([W[2],p,q],7),lin(.09,.03,15),col(H,.06),7)) for p,q in(((3.5,2.0,2.6),(4.0,1.7,1.0)),((2.9,2.1,2.3),(3.1,1.9,.6)),((2.2,2.2,2.3),(2.1,2.1,.7)))]
    newgrp(); M=Matrix.Translation((-.3,-1.35,-.15))@Matrix.Rotation(math.radians(11),4,'Y'); prism([(-.10,0),(0,-.03),(.10,0),(0,.03)],0,1.25,(.46,.50,.56),M,.0); box(-.30,.30,-.05,.05,1.25,1.36,ORO,0,.02,M); cyl(0,0,1.36,1.72,.05,.05,(.20,.09,.05),8,M)
    fur(-4.2,-1.75,-1.35,.15); fur(-.7,3.0,-.35,1.3); LUZ.append((-2.9,-1.9,.9,4.6,(1,.52,.20)))
def en_portal():         # la puerta a ninguna parte
    c=(.30,.31,.33); G=(.42,.62,.99); gradas((.27,.28,.29),((2.5,1.55),(2.15,1.25)),.2)
    for i in range(17):
        a=math.pi*(-.16+1.32*i/16); newgrp(); M=Matrix.Translation((1.75*math.cos(a),.1,2.6+1.95*math.sin(a)))@Matrix.Rotation(-(a-math.pi/2),4,'Y'); box(-.27,.27,-.40,.40,-.33,.33,col(c,.09),.02,.06,M)
        if i%2==0: newgrp(); box(-.05,.05,-.46,-.38,-.18,.18,G,0,.0,M)
    for s in(-1,1): newgrp(); box(s*1.62-.42,s*1.62+.42,-.5,.6,.4,1.75,col(c,.05),.02,.07); newgrp(); box(s*1.62-.5,s*1.62+.5,-.58,.68,.4,.7,col(c,.05),0,.06)
    newgrp(); M=plane((0,.1,2.6),(1,0,0),(0,0,1)); P_=lambda r,e=1:[(r*math.cos(t*.2618),max(-2.1,r*1.12*math.sin(t*.2618))) for t in range(24)]; prism(P_(1.46),0,.03,(.07,.10,.26),M,.0); 
    for k in range(3): Q=[M@Vector(((1.25-.36*k)*(1-j/40)*math.cos(j*.30+k*2.1),(1.25-.36*k)*(1-j/40)*1.1*math.sin(j*.30+k*2.1),.09)) for j in range(34)]; newgrp(); tub(Q,lin(.075,.02,34),G if k else (.72,.86,.99),6)
    newgrp(); [tub(cur([(s*2.0,-.35,.4),(s*2.15,-.42,1.6),(s*1.85,-.40,2.7)],6),lin(.08,.03,13),col(MUSGO,.2),6) for s in(-1,1)]; [hojita((s*2.02+U(-.2,.2),-.48,U(.5,2.8)),.15,col((.09,.23,.09),.25)) for s in(-1,1) for _ in range(9)]
    escombro(8,2.8,1.7,(.12,.28),c); fur(-2.2,2.2,-.6,.75); LUZ.append((0,-1.5,2.4,7.2,(.40,.60,1)))
def roco(x,y,z,r,c,e=(1,1,1),n=10,m=6,v=.10,j=.09,dentro=None):    # bola de piedra partida: cada cara es una laja
    p0=R(); PT={}; vs=[]; jj=[[U(1-j,1+j) for _ in range(n)] for _ in range(m+1)]
    for b in range(m+1):
        t=math.pi*b/m
        for i in range(n): a=(i+.5*(b%2))*2*math.pi/n; q=r*(jj[b][i] if 0<b<m else 1); vs.append(Vector((x+q*e[0]*math.sin(t)*math.cos(a),y+q*e[1]*math.sin(t)*math.sin(a),z+q*e[2]*math.cos(t))))
    for b in range(m):
        for i in range(n):
            k=(i+1)%n; o=b%2; A,B,C_,D=b*n+i,b*n+k,(b+1)*n+i,(b+1)*n+k
            for f in (((A,C_,D),(A,D,B)) if o else ((A,C_,B),(B,C_,D))):
                p=[vs[q] for q in f]; 
                if (p[0]-p[1]).length<1e-4 or (p[1]-p[2]).length<1e-4 or (p[0]-p[2]).length<1e-4: continue
                add(p,[(0,1,2)],(mu:=dentro((p[0]+p[1]+p[2])/3) if dentro else None) or col(c,v),p0 if mu or r<=.6 else PT.setdefault((b//2,(i+b//2)//3),R()))
def en_gigante():        # el gigante dormido: medio enterrado, con pasto y un arbol encima
    c=(.25,.255,.235); V=(.10,.19,.065); mus=lambda z0:(lambda p:col(V,.16) if p.z>z0+U(-.12,.12) else None)
    newgrp(); roco(.95,1.0,.05,2.35,c,(1.25,.72,.90),13,8,dentro=mus(1.22)); newgrp(); roco(2.5,.75,.55,1.15,c,(1,1,1.1),10,6,dentro=mus(1.35)); newgrp(); roco(-.55,.75,.75,1.25,c,(1,1,1.12),10,6,dentro=mus(1.62))
    h=(-2.45,-.15,.90); newgrp(); roco(*h,1.20,(.29,.295,.27),(1.02,.95,1.0),11,8,.08,.07,dentro=mus(1.55)); k=lambda q=1:col(tuple(p*q for p in c),.05); X=h[0]
    a0=len(Vx)
    [ (newgrp(),prism([(s*.10,.0),(s*.92,.16),(s*.96,.46),(s*.52,.52),(s*.08,.30)],0,.46,k(1.12),plane((X,-1.02,1.18),(1,0,0),(0,0,1)),.07)) for s in(-1,1)]
    [ (newgrp(),box(X+s*.48-.27,X+s*.48+.27,-1.27,-1.0,1.00,1.20,(.045,.04,.035),0,.0),beam((X+s*.22,-1.32,1.05),(X+s*.75,-1.26,1.05),.05,.05,k(.8))) for s in(-1,1)]
    newgrp(); prism([(-.30,.0),(.30,.0),(.22,.55),(.10,.86),(-.10,.86),(-.22,.55)],0,.62,k(1.18),plane((X,-1.0,.55),(1,0,0),(0,0,1)),.10); [ (newgrp(),roco(X+s*.72,-.98,.62,.36,c,(1.1,.7,.9),7,5)) for s in(-1,1)]; newgrp(); prism([(-.62,.0),(.62,.0),(.46,.22),(-.46,.22)],0,.40,k(.95),plane((X,-1.05,.28),(1,0,0),(0,0,1)),.05); newgrp(); box(X-.46,X+.46,-1.50,-1.3,.44,.50,(.05,.045,.04),0,.0)
    for i in range(44): t=U(-1,1); newgrp(); hojita((X+t*.95,-1.18+.35*abs(t)+U(-.12,.12),.05+U(0,.36)),.26,col(V,.3))
    [ (newgrp(),roco(X+s*1.16,-.15,.95,.32,c,(.6,.9,1.2),7,5)) for s in(-1,1)]
    for q,r in(((-.75,-.45,1.15),.78),((-.55,-1.15,.72),.66),((-1.0,-1.72,.42),.56)): newgrp(); roco(*q,r,c,(1.1,1,.95),9,6,dentro=mus(1.75))
    newgrp(); roco(-1.72,-1.95,.30,.50,(.29,.295,.27),(1.25,.95,.75),9,5); [ (newgrp(),roco(-2.22+i*.10,-1.72-i*.20,.20,.20,c,(1.7,.85,1),7,5)) for i in range(4)]
    for q,r in(((3.35,.05,.85),.80),((3.75,-.65,.55),.66)): newgrp(); roco(*q,r,c,(1,1,1),9,6,dentro=mus(1.35))
    newgrp(); roco(3.9,-1.35,.28,.55,(.29,.295,.27),(1.0,1.2,.75),9,5); [ (newgrp(),roco(3.55+i*.24,-1.95+abs(i-1.5)*.06,.17,.18,c,(.9,1.6,1),7,5)) for i in range(4)]
    [flor_z(x,y,z) for x,y,z in((.2,-.2,1.72),(1.6,-.1,1.62),(2.6,-.2,1.55),(-2.8,-.55,1.95))]
    newgrp(); tub([(1.05,1.0,1.7),(1.0,.95,2.6),(1.1,.95,3.3)],[.22,.16,.12],col(WOOD),9); [ (newgrp(),copa(x,y,z,r,(.10,.23,.08),7)) for x,y,z,r in((1.05,.9,3.65,.80),(.5,.8,3.25,.5),(1.6,.85,3.3,.58),(1.05,1.0,4.3,.55))]
    [_mov(lambda:helecho(.7),x,y) for x,y in((-3.9,-.6),(.7,-1.6),(2.5,-1.4))]; escombro(6,4.0,2.0,(.12,.26),c); CIR.clear(); fur(-3.6,-.4,-2.1,1.0); fur(-.4,4.3,-1.0,2.3); LUZ.append((-2.4,-2.6,1.6,4.8,(.60,.85,.45)))
def flor_z(x,y,z): newgrp(); [ball(x+U(-.16,.16),y+U(-.1,.1),z+U(.02,.14),.065,(.62,.56,.30),n=8,m=5) for _ in range(5)]
def en_molino():         # el molino sin viento
    c=(.38,.35,.29); escombro(10,2.3,1.6,(.14,.36),c); newgrp(); cyl(0,.3,0,4.3,1.62,1.08,tuple(q*.5 for q in c),18); n=16
    for k in range(10):
        newgrp(); r=1.74-.056*k
        for i in range(n):
            if k>7 and i in(1,2,3,15 if k>8 else 1): continue
            a0=(i+.5*(k%2))*2*math.pi/n; a1=a0+2*math.pi/n*.97; prism([(r*math.cos(a0),.3+r*math.sin(a0)),(r*math.cos(a1),.3+r*math.sin(a1)),((r-.3)*math.cos(a1),.3+(r-.3)*math.sin(a1)),((r-.3)*math.cos(a0),.3+(r-.3)*math.sin(a0))],k*.43,k*.43+.41,col(c,.10),Matrix(),.03)
    newgrp(); torno(0,.3,((1.42,4.25),(1.46,4.38),(.92,5.2),(.30,5.85),(.0,5.95)),(.10,.075,.06),18); newgrp(); [beam((1.38*math.cos(a),.3+1.38*math.sin(a),4.45),(.35*math.cos(a),.3+.35*math.sin(a),5.85),.10,.08,col(WOOD)) for a in[k*.524+math.pi for k in range(7)]]
    newgrp(); box(-.48,.48,-1.58,-1.2,0,1.75,(.05,.035,.03),0,.0); [box(x-.11,x+.11,-1.66,-1.25,0,1.85,col(WOOD),0,.03) for x in(-.55,.55)]; box(-.75,.75,-1.68,-1.25,1.8,2.02,col(WOOD),0,.03); newgrp(); box(-.2,.2,-1.24,-1.0,2.75,3.3,(.99,.62,.22),0,.0); beam((0,-1.27,2.7),(0,-1.27,3.35),.05,.04,col(DWOOD))
    O_=Vector((0,-1.22,4.55)); newgrp(); cyl(0,0,-.5,.22,.22,.22,col(WOOD),12,plane(O_,(1,0,0),(0,0,1)))
    for j,(a,L) in enumerate(((.42,2.75),(.42+math.pi/2,2.6),(.42+math.pi,1.35),(.42+math.pi*1.5,2.7))):
        u=Vector((math.cos(a),0,math.sin(a))); w=Vector((-math.sin(a),0,math.cos(a))); newgrp(); beam(O_,O_+u*L,.13,.12,col(WOOD)); m_=int(L/.38); [beam(O_+u*(.55+i*.38),O_+u*(.55+i*.38)+w*.62,.06,.05,col(DWOOD)) for i in range(m_-1)]; beam(O_+u*.5+w*.62,O_+u*(L-.35)+w*.62,.06,.05,col(DWOOD))
        if L>2: newgrp(); q=O_+Vector((0,.05,0)); T=[(.55,.05),(1.5,.05),(1.35,.3),(1.55,.55),(.6,.58)] if j%2 else [(1.0,.05),(2.2,.05),(2.25,.55),(1.75,.42),(1.45,.58),(1.05,.5)]; prism(T,0,.03,(.46,.42,.33),plane(q,u,w),.0)
    newgrp(); [cyl(0,0,-.13,.13,.52,.52,col((.33,.33,.31),.05),18,Matrix.Translation((2.2,-.75,.42))@Matrix.Rotation(math.radians(62),4,'X')),cyl(0,0,-.15,.15,.12,.12,(.06,.05,.05),10,Matrix.Translation((2.2,-.75,.42))@Matrix.Rotation(math.radians(62),4,'X'))]
    [ (newgrp(),ball(x,y,.25,.30,(.42,.34,.21),(1,.8,1),12,8)) for x,y in((-2.1,-.7),(-1.7,-1.1))]; cir(0,.3,1.75); cir(2.2,-.7,.5); cir(-1.9,-.9,.5); LUZ.append((0,-2.0,2.6,5.0,(1,.60,.24)))
def en_cartas():         # el arbol de las cartas
    c=(.17,.115,.07); newgrp(); tub(cur([(0,.1,-.1),(.10,.15,1.1),(-.12,.2,2.2),(.05,.2,3.1)],7),[.62-.28*min(1,i/9) for i in range(22)],c,14)
    for a in(0.3,1.5,2.7,3.7,4.7,5.6): newgrp(); tub(cur([(.25*math.cos(a),.1+.2*math.sin(a),.55),(.85*math.cos(a),.1+.6*math.sin(a),.15),(1.5*math.cos(a+.2),.1+1.0*math.sin(a+.2),-.12)],5),lin(.24,.07,11),col(c,.1),8)
    R_=[((.0,.2,2.6),(1.2,-.2,3.4),(2.3,-.5,3.55)),((-.1,.2,2.4),(-1.2,-.1,3.3),(-2.35,-.4,3.35)),((.05,.2,3.0),(.35,.6,4.0),(.9,.9,4.8)),((-.05,.2,2.9),(-.5,.5,4.0),(-1.1,.8,4.6)),((0,.1,2.7),(.1,-.6,3.6),(-.1,-1.2,4.0))]
    for q in R_: newgrp(); tub(cur(q,7),lin(.25,.07,15),c,9)
    for x,y,z,r in((0,.5,5.0,1.05),(-1.3,.4,4.55,.9),(1.3,.5,4.7,.95),(-2.2,-.1,3.95,.7),(2.25,-.2,4.1,.72),(.1,-.4,4.55,.85),(-.8,-.2,4.9,.7),(.9,-.1,5.0,.7)): newgrp(); copa(x,y,z,r,(.34,.17,.05),8)
    random.seed(41)
    for i in range(17):
        x=-2.5+i*.31; y=-.42-.30*math.cos(x*.7)+U(-.1,.1); z=4.15-.10*abs(x); L=U(.95,1.95); newgrp(); beam((x,y,z),(x+U(-.04,.04),y,z-L),.022,.022,(.40,.33,.22)); r=U(-.35,.35); M=Matrix.Translation((x,y-.02,z-L-.14))@Matrix.Rotation(r,4,'Y'); box(-.17,.17,-.02,.02,-.13,.13,(.66,.60,.46) if i%4 else (.99,.80,.45),0,.0,M); box(-.045,.045,-.035,-.02,-.05,.05,(.45,.06,.05),0,.0,M)
    for x,y,z in((-1.85,-.75,2.55),(1.75,-.75,2.35),(.25,-1.0,2.95)): newgrp(); beam((x,y,z+.25),(x,y,z+1.35),.025,.025,IRON); cyl(x,y,z-.18,z+.2,.13,.13,(.99,.68,.26),10); cyl(x,y,z+.2,z+.28,.17,.06,IRON,10); cyl(x,y,z-.24,z-.18,.16,.16,IRON,10); LUZ.append((x,y-.5,z,3.8,(1,.62,.25)))
    newgrp(); [box(x-.17,x+.17,y-.11,y+.11,0,.03,(.62,.57,.44),.02,.0) for x,y in((-1.1,-1.5),(.6,-1.75),(1.5,-1.35),(-.35,-1.9))]; cir(0,.1,.75)
def en_nieve():          # un guerrero de nieve: casco de cubo, bufanda y espada de palo
    N=(.62,.70,.80); T_=(.16,.09,.04)
    newgrp(); ball(0,0,.42,.56,N,(1,.95,.86),22,14); newgrp(); ball(0,-.02,1.12,.40,N,(1,.95,.92),20,12); newgrp(); ball(0,-.04,1.70,.32,N,(1,1,.96),18,12)
    newgrp(); [ball(s*.12,-.29,1.76,.055,(.03,.03,.035),(1,.7,1),8,6) for s in(-1,1)]; newgrp(); beam((0,-.30,1.66),(.02,-.55,1.64),.08,.08,(.75,.25,.05))
    newgrp(); [ball(0,-.40+.02*k,1.02+.17*k,.045,(.04,.035,.03),(1,.7,1),8,6) for k in range(3)]
    newgrp(); cyl(0,.05,1.93,2.20,.24,.19,(.20,.21,.24),14); newgrp(); cyl(0,.05,1.89,1.94,.29,.29,(.26,.27,.31),16)
    newgrp(); cyl(0,-.03,1.40,1.53,.33,.31,(.42,.06,.05),16); newgrp(); box(.10,.26,-.42,-.33,1.02,1.45,(.42,.06,.05),0,.03)
    newgrp(); beam((-.30,-.05,1.15),(-.86,-.22,1.34),.06,.06,T_); newgrp(); beam((.30,-.05,1.15),(.82,-.25,1.10),.06,.06,T_)
    newgrp(); beam((.84,-.27,.70),(.80,-.27,1.98),.10,.05,(.30,.20,.10)); newgrp(); beam((.60,-.29,1.22),(1.06,-.29,1.20),.09,.07,(.22,.13,.06))
    cir(0,0,.5)
for n_ in 'arco pilar torre globo dragon portal gigante molino cartas nieve'.split(): pz('en_'+n_,globals()['en_'+n_])
