# ================= LUGARES UNICOS: uno por ciudad
def ball(x,y,z,r,c,e=(1,1,1),n=22,m=12,v=.0,ca=None):
    p=R(); vs=[]; fs=[]
    for j in range(m+1):
        t=math.pi*j/m
        for i in range(n): a=i*2*math.pi/n; vs.append(Vector((x+r*e[0]*math.sin(t)*math.cos(a),y+r*e[1]*math.sin(t)*math.sin(a),z+r*e[2]*math.cos(t))))
    for j in range(m):
        for i in range(n): k=(i+1)%n; fs.append((j*n+i,(j+1)*n+i,(j+1)*n+k,j*n+k))
    add(vs,fs,c,p)
def tub(P,rs,c,n=14,anillos=None,tapa=1):    # tubo que sigue una curva; rs radio en cada punto
    P=[Vector(q) for q in P]; p=R(); N_=len(P); rs=rs if hasattr(rs,'__len__') else [rs]*N_; vs=[]; up=Vector((0,0,1))
    for i,q in enumerate(P):
        t=(P[min(N_-1,i+1)]-P[max(0,i-1)]).normalized(); u=t.cross(up if abs(t.dot(up))<.95 else Vector((0,1,0))).normalized(); w=u.cross(t)
        if i and u.dot(pu)<0: u=-u; w=-w
        pu=u; vs+=[q+rs[i]*(u*math.cos(a*2*math.pi/n)+w*math.sin(a*2*math.pi/n)) for a in range(n)]
    b=len(Vx)
    for i in range(N_-1): 
        cc=c if anillos is None else anillos[i%len(anillos)]
        add(vs[i*n:(i+2)*n],[(a,(a+1)%n,n+(a+1)%n,n+a) for a in range(n)],cc,p if anillos is None else (i%len(anillos))/7+.05)
    if tapa: add(vs[:n],[tuple(range(n))[::-1]],c,p); add(vs[-n:],[tuple(range(n))],c,p)
def cur(P,k=8):      # curva suave por los puntos
    P=[Vector(q) for q in P]; o=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for j in range(k): t=j/k; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t))
    return o+[P[-1]]
def lin(a,b,n): return [a+(b-a)*i/(n-1) for i in range(n)]
def torno(x,y,prof,c,n=26,M=Matrix()):
    p=R(); vs=[M@Vector((x+r*math.cos(a*2*math.pi/n),y+r*math.sin(a*2*math.pi/n),z)) for r,z in prof for a in range(n)]; add(vs,[(i*n+a,i*n+(a+1)%n,(i+1)*n+(a+1)%n,(i+1)*n+a) for i in range(len(prof)-1) for a in range(n)],c,p)
def aro(cx,cy,cz,r,g,c,rx=0,ry=0,rz=0,n=46,anillos=None):
    M=Matrix.Translation((cx,cy,cz))@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(ry,4,'Y'); P_=[M@Vector((r*math.cos(i*2*math.pi/n),r*math.sin(i*2*math.pi/n),0)) for i in range(n+1)]; tub(P_,g,c,10,anillos,0)
def gradas(c,L,h=.22,oct=1):       # base de gradas: lista de radios (x,y)
    for k,(a,b) in enumerate(L): newgrp(); q=.32 if oct else 0; prism([(-a,-b*(1-q)),(-a*(1-q),-b),(a*(1-q),-b),(a,-b*(1-q)),(a,b*(1-q)),(a*(1-q),b),(-a*(1-q),b),(-a,b*(1-q))],k*h,(k+1)*h,col(c,.06),Matrix(),.05)
def escombro(n,a,b,s=(.12,.34),c=STONE):
    for _ in range(n): t=U(0,6.283); newgrp(); q=U(*s); x,y=a*math.cos(t)*U(.85,1.1),b*math.sin(t)*U(.85,1.1); box(x-q,x+q,y-q*.8,y+q*.8,0,q*U(.7,1.3),col(c,.2),q*.25,.05)
GLOW_A=(.35,.80,.99)
def hi_valdoria():        # la espada caida del cielo
    escombro(17,2.0,1.35,(.16,.44)); [ (newgrp(),montana_(x,y,h)) for x,y,h in((-1.15,.45,1.0),(1.1,.55,1.2),(-.75,-.45,.6),(.8,-.5,.7),(0,.8,1.3)) ]
    M=Matrix.Translation((-.55,.1,-.5))@Matrix.Rotation(math.radians(13),4,'Y')
    newgrp(); prism([(-.66,0),(0,-.20),(.66,0),(0,.20)],0,5.7,(.46,.50,.56),M,.0); newgrp(); prism([(-.16,-.17),(.16,-.17),(.16,-.12),(-.16,-.12)],.6,5.6,(.26,.29,.34),M,.0)
    newgrp(); [prism([(-.07,-.235),(.07,-.235),(.07,-.18),(-.07,-.18)],z,z+.30,GLOW_A,M,.0) for z in(1.8,2.4,3.0,3.6,4.2,4.8)]
    newgrp(); box(-1.55,1.55,-.26,.26,5.7,6.12,ORO,0,.07,M); [ (newgrp(),box(s*1.75-.3,s*1.75+.3,-.32,.32,5.6,6.22,(.62,.44,.15),0,.12,M)) for s in(-1,1)]
    newgrp(); [cyl(0,0,6.12+k*.21,6.33+k*.21,.21,.21,col((.20,.09,.05) if k%2 else (.27,.13,.07),.05),14,M) for k in range(6)]; newgrp(); q=M@Vector((0,0,7.66)); ball(q.x,q.y,q.z,.34,ORO); ball(q.x,q.y-.2,q.z,.21,GLOW_A)
    fur(-1.75,1.65,-.75,1.05); LUZ.append((.2,-1.2,2.4,5.5,(.35,.70,1)))
def montana_(x,y,h,c=STONE): t=U(0,1); prism([(x+.42*math.cos(a+t),y+.36*math.sin(a+t)) for a in(0,1.1,2.3,3.4,4.6,5.5)],0,h,col(c,.12),Matrix(),.14)
def hi_lirien():          # la campana que nadie toca
    c=(.37,.37,.345); gradas(c,((3.0,1.75),(2.7,1.5)))
    for s in(-1,1):
        newgrp(); box(s*2.15-.5,s*2.15+.5,-.5,.5,.44,.95,col(c,.06),0,.06); masonry(.84,3.7,plane((s*2.15-.42,-.30,.95),(1,0,0),(0,0,1)),(),c,(.32,.46)); box(s*2.15-.40,s*2.15+.40,-.29,.42,.95,4.65,tuple(q*.6 for q in c),0,.02); newgrp(); box(s*2.15-.55,s*2.15+.55,-.55,.55,4.65,4.95,col(c,.05),0,.06)
    newgrp(); beam((-2.75,0,5.12),(2.75,0,5.12),.34,.34,col(WOOD)); newgrp(); [shingles(6.0,1.55,plane(o,x,y),(.07,.26,.16)) for o,x,y in(((-3.0,-1.25,5.05),(1,0,0),(0,.80,.62)),((3.0,1.25,5.05),(-1,0,0),(0,-.80,.62)))]; beam((-3.05,0,6.05),(3.05,0,6.05),.22,.16,ORO)
    B=(.30,.21,.085); newgrp(); torno(0,-.05,((.10,4.62),(.42,4.55),(.66,4.25),(.78,3.7),(.88,2.9),(1.06,2.2),(1.38,1.72),(1.42,1.60),(1.30,1.58)),B); [torno(0,-.05,((r,z),(r+.05,z+.05),(r,z+.11)),(.42,.30,.12)) for r,z in((.80,3.55),(.90,2.75),(1.12,2.05))]; newgrp(); [cyl(x,0,4.5,5.1,.07,.07,IRON,8) for x in(-.18,.18)]; ball(0,-.05,1.52,.24,(.20,.14,.06)); 
    newgrp(); tub([(.28,-1.42,1.62),(.36,-1.17,2.15),(.22,-1.02,2.55),(.34,-.95,2.95),(.25,-.90,3.3)],[.055,.05,.045,.03,.01],(.99,.78,.35),6)
    fur(-2.7,-1.6,-.55,.55); fur(1.6,2.7,-.55,.55); cir(0,-.05,1.15); [flor_(x,-1.5) for x in(-1.6,-1.1,1.1,1.6)]; LUZ.append((.2,-1.8,1.9,4.2,(1,.72,.35)))
def flor_(x,y): newgrp(); [beam((x,y,.2),(x+U(-.16,.16),y+U(-.1,.1),.2+U(.2,.36)),.035,.035,(.07,.18,.07)) for _ in range(4)]; [ball(x+U(-.17,.17),y+U(-.1,.1),.2+U(.26,.4),.07,(.60,.55,.45),n=8,m=5) for _ in range(5)]
def incl(a,g,p=(0,0,0)):     # inclina hacia atras lo dibujado desde el vertice a, para que la cara mire hacia arriba
    M=Matrix.Translation(p)@Matrix.Rotation(math.radians(-g),4,'X')@Matrix.Translation(-Vector(p))
    for i in range(a,len(Vx)): Vx[i]=M@Vx[i]
def hi_khazgar():         # la cabeza del primer rey: por la boca respira la fragua
    c=(.27,.275,.28); k=lambda q=1:col(tuple(p*q for p in c),.05); H=(.17,.165,.17); newgrp(); box(-2.7,2.7,-1.9,2.3,0,.3,k(.8),0,.07); a=len(Vx)
    newgrp(); box(-1.75,1.75,-.6,1.0,.0,4.5,k(.98),0,.30); newgrp(); torno(0,1.35,((1.85,3.6),(1.9,4.2),(1.68,4.75),(1.1,5.1),(.0,5.25)),H,22,Matrix.Scale(.62,4,(0,1,0)))
    [ (newgrp(),box(s*1.95-.32,s*1.95+.32,-.35,.55,2.2,3.2,k(1.05),0,.14),box(s*1.98-.2,s*1.98+.2,-.42,-.34,2.4,2.95,k(.6),0,.03)) for s in(-1,1)]
    [ (newgrp(),prism([(s*.18,3.0),(s*1.55,3.35),(s*1.6,3.75),(s*.15,3.45)],0,.34,H,plane((0,-.55,0),(1,0,0),(0,0,1)),.07)) for s in(-1,1)]
    [ (newgrp(),box(s*.85-.45,s*.85+.45,-.68,-.58,2.62,3.08,(.03,.02,.02),0,.0),box(s*.85-.30,s*.85+.30,-.76,-.66,2.68,2.98,(.99,.60,.14),0,.02)) for s in(-1,1)]
    newgrp(); prism([(-.50,1.92),(.50,1.92),(.20,3.05),(-.20,3.05)],0,.72,k(1.22),plane((0,-.55,0),(1,0,0),(0,0,1)),.14); [ (newgrp(),ball(s*1.12,-.62,2.2,.46,k(1.12),(1,.6,.8),16,10)) for s in(-1,1)]
    newgrp(); box(-1.0,1.0,-.70,-.5,.62,1.72,(.05,.03,.03),0,.0); box(-.85,.85,-.75,-.68,.70,1.5,(.99,.42,.08),0,.0); [prism([(x-.2,.72),(x+.2,.72),(x,.72+h)],0,.05,(.99,.74,.24),plane((0,-.77,0),(1,0,0),(0,0,1)),0) for x,h in((-.55,.55),(-.12,.78),(.28,.55),(.62,.6))]
    [ (newgrp(),tub(cur([(s*.08,-.95,1.80),(s*.75,-1.12,1.78),(s*1.45,-1.02,1.35),(s*1.75,-.9,.55)]),lin(.24,.10,25),H,12)) for s in(-1,1)]
    for x in(-1.5,-1.05,1.05,1.5): newgrp(); [box(x-.24,x+.24,-1.12-.06*(j%2),-.5,-.05+j*.32,.27+j*.32,ORO if j==1 else tuple(q*(1.1+.12*(j%2)) for q in H),0,.08) for j in range(4 if abs(x)<1.2 else 5)]
    newgrp(); [box(x-.24,x+.24,-1.22-.05*(i%2),-.5,-.25,.55,ORO if i==1 else H,0,.08) for i,x in enumerate((-.52,0,.52))]
    newgrp(); box(-2.05,2.05,-.78,-.42,3.85,4.35,ORO,0,.07); [ (newgrp(),prism([(x-.36,4.3),(x+.36,4.3),(x+.30,4.75),(x,h),(x-.30,4.75)],0,.24,ORO,plane((0,-.46,0),(1,0,0),(0,0,1)),.05),ball(x,-.82,4.1,.17,(.99,.22,.12),n=12,m=8)) for x,h in((-1.6,5.1),(-.8,5.35),(0,5.7),(.8,5.35),(1.6,5.1))]
    incl(a,24,(0,-.9,.3)); fur(-2.5,2.5,-1.8,2.1); LUZ.append((0,-2.1,1.1,7.5,(1,.42,.12)))
def hi_aelunor():         # la luna que se enredo en las raices
    L=(.99,.95,.73); z0=3.15; newgrp(); ball(0,0,z0,1.32,L,n=30,m=18); newgrp(); [ (lambda d:ball(d.x*1.24,d.y*1.24,z0+d.z*1.24,q,(.90,.82,.55),n=12,m=8))(Vector((a,-1.0,b)).normalized()) for a,b,q in((-.45,.35,.22),(.35,.62,.15),(.5,-.12,.26),(-.2,-.28,.16),(.02,.12,.12))]
    c=(.15,.105,.065)
    for a,g in((0.2,1),(1.35,-1),(2.4,1),(3.5,-1),(4.45,1),(5.35,-1)):
        P_=[(2.35*math.cos(a)*1.0,1.55*math.sin(a),-.1),(1.75*math.cos(a+.1*g),1.2*math.sin(a+.1*g),.55),(1.25*math.cos(a+.35*g),1.1*math.sin(a+.35*g),1.5),(1.42*math.cos(a+.75*g),1.36*math.sin(a+.75*g),2.6),(1.36*math.cos(a+1.25*g),1.30*math.sin(a+1.25*g),3.6),(.85*math.cos(a+1.8*g),.82*math.sin(a+1.8*g),4.35),(.35*math.cos(a+2.5*g),.3*math.sin(a+2.5*g),4.7+U(0,.5))]
        newgrp(); tub(cur(P_,6),lin(.30,.07,37),col(c,.12),9)
    for x,y,z,r in((-1.2,.35,4.35,.55),(1.15,.3,4.55,.6),(.05,.55,5.05,.7),(-.55,.1,4.9,.42),(.7,.0,5.0,.45)): newgrp(); copa(x,y,z,r,(.085,.20,.085),7)
    [ (_mov(lambda:seta(1.1,(.10,.34,.50),3,(.16,.62,1)),x,y)) for x,y in((-1.95,-1.0),(1.9,-1.05))]; CIR.clear(); LUZ.clear(); cir(0,0,1.45); LUZ.append((0,-1.9,2.4,9.5,(.95,.88,.62)))
def hi_vadoscuro():       # el barco en el aire
    a=len(Vx); barco_(0); xs=[v.x for v in Vx[a:]]; ys=[v.y for v in Vx[a:]]; cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2; s=8.2/(max(xs)-min(xs)); zm=min(v.z for v in Vx[a:]); M=Matrix.Translation((0,.1,2.35))@Matrix.Rotation(math.radians(-7),4,'Y')@Matrix.Scale(s,4)
    for i in range(a,len(Vx)): v=Vx[i]; Vx[i]=M@Vector((v.x-cx,v.y-cy,v.z-zm))
    CAJ.clear(); CIR.clear(); LUZ.clear(); P.clear()
    for x,y,g in((-2.3,-.35,1),(-.6,.5,-1),(.9,-.4,1),(2.5,.4,-1)):
        newgrp(); t=x*.122; tub(cur([(x+g*.5,y-.1,-.1),(x+g*.18,y,.7),(x-g*.15,y+.05,1.6),(x,y,2.55+t)],7),lin(.38,.24,22),col((.14,.115,.075),.1),10); [tub(cur([(x-g*.05,y,1.5),(x+q*.7,y-.35,2.2),(x+q*1.05,y-.72,3.0+t)],6),lin(.15,.06,13),col((.14,.115,.075),.1),8) for q in(-1,1)]; [beam((x+g*.2,y,.2),(x+g*.2+.8*math.cos(b),y+.55*math.sin(b),-.03),.16,.13,col((.13,.105,.07))) for b in(.3,2.2,3.9,5.2)]; cir(x+g*.2,y,.42)
    for x in(-2.9,-1.1,1.6,3.1): newgrp(); h=U(.9,1.5); tub([(x,-.95,2.75+x*.122),(x+.05,-.98,2.75+x*.122-h*.6),(x-.03,-.97,2.75+x*.122-h)],[.03,.03,.02],(.10,.17,.07),6); [hojita((x+U(-.1,.1),-1.0,2.7+x*.122-U(0,h)),.11,col((.10,.20,.07),.2)) for _ in range(9)]
    newgrp(); beam((.2,-1.0,2.6),(.2,-1.0,1.9),.03,.03,IRON); box(.02,.38,-1.18,-.82,1.42,1.9,(.99,.66,.24),0,.05); LUZ.append((.2,-1.6,1.4,6.5,(1,.58,.22)))
def hi_darzahir():        # el astrolabio de los tres soles
    c=(.42,.32,.20); gradas(c,((2.6,2.0),(2.1,1.6),(1.5,1.15))); newgrp(); torno(0,0,((.75,.66),(.55,.95),(.30,1.2),(.26,1.7),(.40,1.95)),col(c,.05)); newgrp(); z=3.55
    aro(0,0,z,2.05,.13,ORO,math.radians(78),0,.0,anillos=[ORO]*3+[(.10,.27,.38)]); newgrp(); aro(0,0,z,1.68,.11,(.60,.42,.14),math.radians(62),0,math.radians(38)); newgrp(); aro(0,0,z,1.30,.10,(.50,.34,.10),math.radians(18),math.radians(16),0)
    newgrp(); beam((0,0,1.9),(0,0,z-.5),.10,.10,ORO); ball(0,0,z,.55,(.20,.72,.99)); [ (newgrp(),ball(x,y,z+q,r,cc,n=16,m=10)) for x,y,q,r,cc in((-1.98,-.08,.45,.25,(.99,.72,.20)),(1.35,-.9,.72,.22,(.99,.52,.18)),(.55,-1.12,-.35,.19,(.99,.86,.40)))]
    newgrp(); [box(x-.09,x+.09,-1.66,-1.58,.26,.42,((.10,.27,.38),(.32,.07,.06),ORO)[i%3],0,.0) for i,x in enumerate(lin(-1.2,1.2,11))]; fur(-2.2,2.2,-1.6,1.7); LUZ.append((0,-1.4,2.8,6.5,(.45,.75,1)))
def hi_sekhara():         # la mano del faraon
    c=(.40,.30,.18); k=lambda q=1:col(tuple(p*q for p in c),.05); newgrp(); [prism([(a*(1-j*.16)*math.cos(t*.349+j),b*(1-j*.16)*math.sin(t*.349+j)) for t in range(18)],-.02,.16+j*.16,col((.42,.31,.17),.05),Matrix(),.12) for j,(a,b) in enumerate(((2.6,1.7),(2.3,1.5)))]
    a0=len(Vx); newgrp(); torno(0,.1,((1.0,-.3),(.94,1.0),(.84,1.7),(.80,2.1),(.0,2.12)),k()); newgrp(); ball(0,.06,2.05,.86,k(1.02),(1,.62,.7)); [ (newgrp(),torno(0,.1,((r,z),(r+.10,z+.03),(r+.10,z+h-.03),(r,z+h)),cc)) for r,z,h,cc in((.95,.55,.24,ORO),(.92,.83,.20,(.10,.24,.36)),(.90,1.07,.16,(.40,.10,.06)),(.88,1.27,.24,ORO))]
    newgrp(); prism([(-.85,0),(.85,0),(1.15,.7),(1.15,1.55),(.95,1.75),(-.95,1.75),(-1.15,1.45),(-1.1,.6)],-.38,.42,k(1.05),plane((0,.1,1.85),(1,0,0),(0,0,1)),.22,.16)
    for x,h in((-.85,1.25),(-.29,1.55),(.28,1.45),(.84,1.1)): newgrp(); P_=[(x,.12,3.45),(x*1.08,.10,3.45+h*.5),(x*1.02,-.18,3.45+h*.86),(x*.80,-.72,3.45+h*.98)]; tub(cur(P_,5),[.30,.30,.30,.29,.31,.31,.28,.27,.26,.28,.28,.26,.24,.23,.21,.16],k(1.08),12); q=Vector(P_[3]); box(q.x-.12,q.x+.12,q.y-.13,q.y+.02,q.z-.10,q.z+.16,(.50,.40,.26),0,.04)
    newgrp(); tub(cur([(1.0,-.05,2.15),(1.65,-.25,2.75),(1.72,-.62,3.35),(1.35,-.95,3.75)],6),lin(.36,.20,19),k(1.08),12); newgrp(); torno(-.29,.1,((.31,3.62),(.36,3.66),(.36,3.80),(.31,3.84)),ORO); newgrp(); ball(.0,-.72,3.15,.62,(.25,.95,.84)); incl(a0,20,(0,0,0)); fur(-1.35,1.35,-1.0,1.25); LUZ.append((0,-1.7,2.8,7.5,(.28,.95,.80)))
def hi_edrath():          # el caballero arrodillado
    c=(.42,.44,.46); k=lambda q=1:col(tuple(p*q for p in c),.04); gradas((.34,.35,.36),((2.5,1.85),(2.1,1.5)),.26); z=.52
    newgrp(); prism([(-1.25,0),(1.25,0),(1.05,2.0),(.62,3.05),(-.62,3.05),(-1.05,2.0)],0,.24,(.07,.14,.34),plane((0,1.02,z),(1,0,0),(0,-.22,1)),.05)
    newgrp(); tub(cur([(-.45,.45,z+1.15),(-.62,-.45,z+1.22),(-.62,-.50,z+.55),(-.62,-.46,z+.12)],5),[.40]*6+[.34]*5+[.30]*5,k(),12); box(-.92,-.32,-.95,-.15,z,z+.26,k(1.05),0,.08); ball(-.62,-.55,z+1.2,.36,k(1.1))
    newgrp(); tub(cur([(.45,.45,z+1.1),(.62,-.10,z+.62),(.62,-.30,z+.26)],5),[.40]*11,k(),12); tub([(.62,-.25,z+.24),(.62,.95,z+.20)],[.30,.24],k(),12); ball(.62,-.34,z+.32,.35,k(1.1))
    newgrp(); torno(0,.42,((.52,z+.95),(.62,z+1.2),(.55,z+1.5),(.74,z+2.1),(.80,z+2.5),(.55,z+2.85),(.26,z+2.98)),k(1.03)); newgrp(); torno(0,.42,((.60,z+1.26),(.67,z+1.3),(.66,z+1.44),(.57,z+1.48)),ORO); [ (newgrp(),ball(s*.92,.40,z+2.55,.42,k(1.1),(1,1,.85)),aro(s*.92,.40,z+2.38,.42,.05,ORO,0,s*.35)) for s in(-1,1)]
    [ (newgrp(),tub(cur([(s*.98,.32,z+2.45),(s*1.02,-.25,z+1.95),(s*.30,-.98,z+2.12),(s*.10,-1.05,z+2.2)],5),[.25]*6+[.23]*5+[.21]*5,k(),10)) for s in(-1,1)]; newgrp(); ball(0,-1.05,z+2.22,.27,k(1.12),(1.2,1,.9))
    newgrp(); torno(0,.18,((.26,z+2.92),(.40,z+3.05),(.42,z+3.4),(.34,z+3.68),(.14,z+3.86),(.0,z+3.9)),k(1.1),20); newgrp(); box(-.30,.30,-.29,-.20,z+3.26,z+3.36,(.03,.03,.04),0,.0); [box(x-.025,x+.025,-.27,-.20,z+3.02,z+3.2,(.03,.03,.04),0,.0) for x in(-.12,0,.12)]; newgrp(); tub(cur([(0,.0,z+3.85),(0,.28,z+4.25),(0,.72,z+4.1),(0,1.0,z+3.5)],6),lin(.10,.20,19),(.07,.16,.42),10)
    newgrp(); prism([(-.21,0),(0,-.08),(.21,0),(0,.08)],0,1.72,(.50,.54,.60),Matrix.Translation((0,-1.12,z)),.0); newgrp(); box(-.62,.62,-1.24,-1.0,z+1.72,z+1.90,ORO,0,.05); cyl(0,-1.12,z+1.9,z+2.45,.08,.08,(.20,.09,.05),10); ball(0,-1.12,z+2.52,.13,(.35,.80,.99),n=12,m=8)
    fur(-2.1,2.1,-1.4,1.5); LUZ.append((0,-1.9,2.0,4.6,(.45,.70,1)))
def hi_puertoselva():     # la serpiente de piedra
    A,B=(.095,.185,.105),(.19,.25,.095); P_=[]; Rr=[]
    for i in range(66): t=i/65; a=.6+t*2.62*2*math.pi; r=2.05-.95*t; P_.append((r*math.cos(a),r*.72*math.sin(a),.34+1.75*t)); Rr.append(.12+.40*min(1,t*3.2))
    a=.6+2.62*2*math.pi; e=Vector(P_[-1]); Q=cur([e,(.35,.45,2.55),(.0,.42,3.35),(.0,-.10,3.95),(.0,-.75,3.85)],6)[1:]; P_+=Q; Rr+=lin(.52,.36,len(Q)); newgrp(); tub(P_,Rr,A,16,[A,A,B])
    newgrp(); h=Vector((0,-.95,3.82)); ball(h.x,h.y,h.z,.56,B,(1.05,1.25,.72)); newgrp(); ball(h.x,h.y-.35,h.z-.20,.42,(.30,.34,.20),(1.0,1.15,.42)); [ (newgrp(),ball(s*.36,h.y-.36,h.z+.22,.17,(.50,.99,.28),(1.25,.9,.8),14,9),beam((s*.08,h.y-.72,h.z+.26),(s*.66,h.y-.12,h.z+.50),.15,.13,col(A))) for s in(-1,1)]
    newgrp(); [prism([(0,-.2),(s*1.05,.0),(s*1.5,.75),(s*1.05,1.55),(0,1.75)],0,.12,col(B,.05),plane((0,.30,2.75),(1,0,0),(0,-.12,1)),.05) for s in(-1,1)]; newgrp(); [prism([(s*.45,.35),(s*1.05,.45),(s*1.15,.90),(s*.70,1.25)],.12,.17,ORO,plane((0,.28,2.75),(1,0,0),(0,-.12,1)),.0) for s in(-1,1)]; newgrp(); [beam((0,h.y-.8,h.z-.25),(s*.13,h.y-1.25,h.z-.38),.05,.04,(.60,.08,.07)) for s in(-1,1)]
    for _ in range(26): t=U(0,6.28); hojita((1.9*math.cos(t)+U(-.2,.2),1.35*math.sin(t)-.35,U(.5,1.3)),.14,col((.07,.22,.08),.25))
    [ _mov(lambda:helecho(.8),x,y) for x,y in((-2.2,-.9),(2.15,-1.0),(-1.9,1.1))]; CIR.clear(); cir(-.7,0,1.35); cir(.7,0,1.35); LUZ.append((0,-1.9,3.0,5.5,(.45,1,.30)))
def hi_corsaria():        # el kraken del muelle
    C,D=(.36,.10,.12),(.56,.28,.24); newgrp(); prism([(2.7*math.cos(t*.349),1.75*math.sin(t*.349)) for t in range(18)],-.02,.05,(.05,.20,.25),Matrix(),.1); [ (newgrp(),box(x-.17,x+.17,y-1.0,y+.9,.05,.16,col(PLK),.03,.02)) for x,y in((-2.55,.1),(-2.15,.35),(2.2,-.2),(2.6,.15))]; escombro(9,2.5,1.6,(.12,.26),PLK)
    newgrp(); M=Matrix.Translation((.35,.35,0))@Matrix.Rotation(math.radians(-9),4,'Y'); cyl(0,0,-.1,6.3,.26,.17,col(WOOD),12,M); [cyl(0,0,z,z+.10,.30,.30,IRON,12,M) for z in(1.6,4.7)]; newgrp(); box(-1.9,1.9,-.09,.09,5.35,5.55,col(WOOD),0,.03,M); newgrp(); cyl(0,0,3.75,4.35,.52,.66,col(PLK),12,M); cyl(0,0,4.33,4.42,.72,.72,col(WOOD),12,M)
    newgrp(); prism([(-1.8,0),(1.75,0),(1.6,-1.0),(1.1,-.75),(.75,-1.7),(.1,-1.25),(-.35,-1.9),(-.8,-1.1),(-1.3,-1.5),(-1.7,-.8)],0,.05,(.42,.39,.32),M@plane((0,-.14,5.35),(1,0,0),(0,0,1)),.0)
    T=[[(-1.7,-.5,-.2),(-2.1,-.75,1.1),(-1.8,-.6,2.4),(-1.15,-.55,3.0),(-.95,-.75,2.5),(-1.25,-.9,2.15)],[(1.8,-.6,-.2),(2.35,-.8,.9),(2.55,-.7,2.1),(2.05,-.65,3.1),(1.45,-.8,2.95),(1.5,-.95,2.45)],[(-.9,1.0,-.2),(-1.7,1.05,1.6),(-1.6,.9,3.1),(-2.1,.7,4.0),(-2.75,.55,3.8)],[(1.6,1.0,-.2),(2.3,1.0,1.4),(2.0,.9,2.7),(2.6,.7,3.7),(3.05,.6,3.3)],[(.1,-1.2,-.2),(.75,-1.2,.35),(1.1,-1.25,.75),(.9,-1.35,1.2),(.5,-1.4,1.05)]]
    for t in T:
        Q=cur(t,7); n=len(Q); w=.18 if t is T[4] else .40; newgrp(); tub(Q,[max(.06,w*(1-i/n*.82)) for i in range(n)],C,14)
        newgrp(); [cyl(0,0,0,.05,max(.03,w*.36*(1-i/n*.8)),max(.02,w*.26*(1-i/n*.8)),D,9,Matrix.Translation(Q[i]+Vector((.0,-w*(1-i/n*.82)*.93,0)))@Matrix.Rotation(math.pi/2,4,'X')) for i in range(3,n-2,2)]
    S=[M@Vector((.44*math.cos(a),.44*math.sin(a)-.02,.9+a*.155)) for a in[k*.42 for k in range(46)]]; newgrp(); tub([(-.6,.1,-.2),(-.35,-.15,.5)]+S,[.36,.34]+lin(.30,.09,46),C,12)
    fur(-2.4,2.4,-1.3,1.35); LUZ.append((0,-2.0,1.2,4.5,(.30,.75,.85)))
def hi_skarnheim():       # las costillas del gigante: se pasa por debajo
    H=(.55,.52,.42)
    for j,y in enumerate((-.9,.35,1.6,2.85)):
        w,h=(2.55,2.75,2.6,2.2)[j],(4.1,4.5,4.3,3.6)[j]
        for s in(-1,1): newgrp(); tub(cur([(s*(w-.25),y-.25,-.1),(s*(w+.25),y-.10,h*.35),(s*w*.86,y,h*.76),(s*w*.38,y+.08,h*.97),(s*.12,y+.1,h)],6),[.17+.14*math.sin(math.pi*min(1,i/22)) for i in range(25)],col(H,.06),10); cir(s*(w-.15),y-.2,.34); newgrp(); ball(s*(w-.2),y-.35,.0,.62,(.58,.64,.72),(1.2,.9,.42),12,8)
        newgrp(); ball(0,y+.1,h+.08,.40,col(H,.05),(1.05,1.15,.85),14,9); beam((0,y+.1,h+.2),(0,y+.25,h+.95),.20,.26,col(H,.06))
    [ (newgrp(),beam((s*2.35,-1.15,0),(s*2.35,-1.15,1.35),.12,.12,col(WOOD)),cyl(s*2.35,-1.15,1.3,1.55,.20,.32,IRON,10),ball(s*2.35,-1.15,1.72,.22,(.40,.80,.99),(1,1,1.5),12,8)) for s in(-1,1)]
    for x,y in((-1.5,-1.4),(1.6,-1.5)): newgrp(); ball(x,y,0,.35,(.58,.64,.72),(1.4,.9,.4),12,8)
    LUZ.append((-2.35,-1.7,1.6,4.6,(.40,.75,1))); LUZ.append((2.35,-1.7,1.6,4.6,(.40,.75,1)))
def hi_yelmar():          # el reloj sin hora
    c=(.17,.155,.17); escombro(20,2.4,1.6,(.14,.46),c); M=Matrix.Translation((.1,.35,-.55))@Matrix.Rotation(math.radians(14),4,'Y')@Matrix.Rotation(math.radians(5),4,'X'); newgrp(); box(-1.5,1.5,-1.1,1.1,0,4.6,tuple(q*.6 for q in c),0,.03,M); masonry(3.0,4.6,M@plane((-1.5,-1.08,0),(1,0,0),(0,0,1)),(),c,(.34,.5)); newgrp(); masonry(2.1,4.6,M@plane((1.48,-1.05,0),(0,1,0),(0,0,1)),(),c,(.34,.5)); newgrp(); box(-1.75,1.75,-1.35,1.35,4.55,4.95,col(tuple(q*1.3 for q in c)),0,.06,M)
    newgrp(); [prism([(a*1.6,b*1.2),(a2*1.6,b2*1.2),(0,0)],0,.05,col((.13,.10,.16),.1),M@Matrix.Translation((0,0,4.95)),.0) for a,b,a2,b2 in()] ; add([M@Vector(q) for q in((-1.6,-1.2,4.95),(1.6,-1.2,4.95),(1.6,1.2,4.95),(-1.6,1.2,4.95),(-.35,.1,7.0),(.45,.15,6.6))],[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)],col((.15,.10,.19),.05))
    F_=M@plane((0,-1.24,3.0),(1,0,0),(0,0,1)); newgrp(); cyl(0,0,0,.16,1.32,1.32,(.34,.25,.10),30,F_); newgrp(); cyl(0,0,.16,.20,1.14,1.14,(.99,.90,.62),30,F_); newgrp(); [prism([(math.cos(t)*1.02-math.sin(t)*.05,math.sin(t)*1.02+math.cos(t)*.05),(math.cos(t)*1.02+math.sin(t)*.05,math.sin(t)*1.02-math.cos(t)*.05),(math.cos(t)*q+math.sin(t)*.05,math.sin(t)*q-math.cos(t)*.05),(math.cos(t)*q-math.sin(t)*.05,math.sin(t)*q+math.cos(t)*.05)],.20,.24,(.05,.03,.04),F_,.0) for t,q in[(i*math.pi/6,.72 if i%3==0 else .86) for i in range(12)]]; cyl(0,0,.20,.30,.10,.10,(.34,.25,.10),12,F_)
    newgrp(); [prism([(-.05,-.02),(.05,-.02),(.10,.7),(0,1.05),(-.10,.7)],0,.07,(.10,.08,.09),Matrix.Translation((x,y,.06))@Matrix.Rotation(r,4,'Z'),.02) for x,y,r in((-1.75,-1.75,-1.2),(-.7,-2.05,-1.75))]; newgrp(); tub(cur([M@Vector(q) for q in((-1.2,-1.28,.6),(-.9,-1.3,1.4),(-1.25,-1.3,2.2),(-1.35,-1.3,3.4))],6),lin(.10,.03,19),(.12,.09,.07),7)
    fur(-1.7,2.3,-1.35,1.45); LUZ.append((.5,-2.0,2.4,7,(1,.86,.50)))
def hi_minaferro():       # la taladradora
    I_,H=(.13,.14,.16),(.36,.17,.07); X=lambda x,y,z:Matrix.Translation((x,y,z))@Matrix.Rotation(-math.pi/2,4,'Y'); z=1.75
    newgrp(); box(-.9,3.1,-.95,.95,.55,.85,col(I_),0,.04); [ (newgrp(),[cyl(x,0,-.14,.14,.52,.52,col(I_,.1),18,Matrix.Translation((0,s*1.05,.52))@Matrix.Rotation(math.pi/2,4,'X')),cyl(x,0,-.18,.18,.20,.20,H,12,Matrix.Translation((0,s*1.05,.52))@Matrix.Rotation(math.pi/2,4,'X'))]) for x in(-.4,1.1,2.6) for s in(-1,1)]
    newgrp(); cyl(0,0,0,3.4,1.0,1.0,H,26,X(3.0,0,z)); [ (newgrp(),cyl(0,0,q,q+.18,1.08,1.08,(.40,.29,.12),26,X(3.0,0,z))) for q in(.2,1.2,2.2,3.1)]; newgrp(); cyl(0,0,0,.45,1.22,1.12,col(I_,.05),26,X(-.4,0,z)); [ball(-.62,1.02*math.cos(a),z+1.02*math.sin(a),.09,(.40,.29,.12),n=8,m=6) for a in[k*.524 for k in range(12)]]
    newgrp(); cyl(0,0,0,2.9,1.02,.04,(.34,.37,.42),26,X(-.85,0,z)); n=96; S=[(-.95-2.75*i/n,(1.06*(1-i/n)+.03)*math.cos(i*.36),z+(1.06*(1-i/n)+.03)*math.sin(i*.36)) for i in range(n+1)]; newgrp(); tub(S,lin(.17,.05,n+1),(.50,.54,.60),7)
    newgrp(); box(1.5,2.9,-.62,.62,z+.85,z+2.05,col(PLK),0,.05); box(1.35,3.05,-.78,.78,z+2.05,z+2.22,H,0,.05); box(1.72,2.68,-.66,-.60,z+1.2,z+1.8,(.99,.72,.28),0,.0); [box(x-.03,x+.03,-.69,-.62,z+1.15,z+1.85,I_,0,.0) for x in(1.72,2.2,2.68)]
    [ (newgrp(),cyl(x,.1,z+.8,z+h,.20,.18,IRON,12),cyl(x,.1,z+h,z+h+.22,.28,.28,(.40,.29,.12),12)) for x,h in((.2,2.5),(.85,2.0))]; newgrp(); cyl(0,0,0,.12,.34,.34,(.40,.29,.12),18,plane((.55,-1.0,z+.05),(1,0,0),(0,0,1))); cyl(0,0,.12,.15,.26,.26,(.55,.52,.42),18,plane((.55,-1.0,z+.05),(1,0,0),(0,0,1))); beam((.55,-1.17,z+.05),(.70,-1.17,z+.20),.04,.02,(.5,.06,.04))
    escombro(9,3.3,1.3,(.12,.36),(.20,.15,.11)); fur(-3.6,-.8,-.75,.8); fur(-.9,3.1,-1.25,1.2); LUZ.append((2.2,-1.6,2.6,5.5,(1,.66,.26))); LUZ.append((-1.5,-1.6,1.6,3.8,(1,.45,.15)))
def hi_rathmoor():        # el corazon de hierro
    I_,B=(.15,.12,.125),(.34,.17,.07); L=(.99,.24,.10); gradas((.17,.12,.10),((2.4,1.7),(2.0,1.4)),.25); z=2.9
    a0=len(Vx); newgrp(); [ball(s*.70,0,z+.45,.96,I_,(1,.82,1),26,14) for s in(-1,1)]; torno(0,0,((.04,z-1.75),(.55,z-1.15),(1.10,z-.45),(1.42,z+.10),(1.45,z+.35)),I_,28,Matrix.Scale(.80,4,(0,1,0))) 
    def sup(x,zz):       # punto de la cara del corazon
        q=[]
        for sg in(-1,1):
            d=1-((x-sg*.66)/.98)**2-((zz-z-.45)/.98)**2
            if d>0: q.append(.82*.98*math.sqrt(d))
        for (r0,z0),(r1,z1) in zip(PC,PC[1:]):
            if z0<=zz<=z1: r=r0+(r1-r0)*(zz-z0)/(z1-z0); q+= [.8*math.sqrt(r*r-x*x)] if r>abs(x) else []
        return Vector((x,-max(q or [0])-.03,zz))
    PC=((.04,z-1.75),(.55,z-1.15),(1.10,z-.45),(1.42,z+.10),(1.45,z+.35)); newgrp()
    for q in([(-1.25,z+.95),(-.95,z+.55),(-1.05,z+.15),(-.62,z-.15),(-.70,z-.6),(-.25,z-1.0),(-.05,z-1.5)],[(1.30,z+.85),(.90,z+.65),(.98,z+.2),(.55,z-.1),(.62,z-.55),(.15,z-1.1)],[(-.95,z+.55),(-.55,z+.95),(-.25,z+.75)],[(.90,z+.65),(.50,z+1.0),(.22,z+.7)],[(-.62,z-.15),(-.2,z-.45),(.1,z-.35),(.55,z-.1)]):
        Q=[p for p in cur([(x,0,zz) for x,zz in q],7)]; tub([sup(p.x,p.z) for p in Q],[.085]*len(Q),L,8)
    newgrp(); cyl(0,0,0,.10,.42,.42,B,20,plane((0,-1.06,z+.10),(1,0,0),(0,0,1))); cyl(0,0,.10,.14,.31,.31,L,20,plane((0,-1.08,z+.10),(1,0,0),(0,0,1))); [beam((0,-1.24,z+.10),(.36*math.cos(a),-1.24,z+.10+.36*math.sin(a)),.05,.04,I_) for a in(0,1.571,3.142,4.712)]
    newgrp(); [ball(p.x,p.y-.02,p.z,.075,(.40,.29,.12),n=8,m=6) for p in[sup(x,zz) for x,zz in((-1.42,z+.1),(-1.18,z-.35),(-.85,z-.78),(-.5,z-1.2),(1.42,z+.1),(1.18,z-.35),(.85,z-.78),(.5,z-1.2))]]; incl(a0,40,(0,0,z-.3))
    for P_,r in(([(-.75,.75,z+.75),(-.8,1.0,z+1.6),(-1.4,.8,z+2.0),(-1.95,.3,z+1.5),(-2.05,.1,.3)],.21),([(.70,.75,z+.75),(.75,1.05,z+1.95),(1.35,.8,z+2.3),(2.0,.3,z+1.7),(2.05,.1,.3)],.24),([(.0,1.0,z+.4),(.0,1.15,z+2.2)],.17)): newgrp(); Q=cur(P_,7); tub(Q,[r]*len(Q),B,12); [ (newgrp(),aro(q.x,q.y,q.z,r+.04,.06,(.40,.29,.12),0,0,0,20)) for q in(Q[2],Q[-4])]
    newgrp(); cyl(0,1.15,z+2.2,z+2.45,.30,.30,(.40,.29,.12),14); newgrp(); [beam((s*1.35,-.75,.5),(s*.62,-.45,z-1.0),.13,.13,IRON) for s in(-1,1)]; aro(0,-.1,z-1.05,.75,.08,IRON,0,0,0); fur(-2.2,2.2,-1.35,1.4); LUZ.append((0,-1.8,2.6,8,(1,.30,.12)))
def hi_issara():          # la lluvia detenida
    c=(.40,.26,.15); gradas(c,((2.5,1.9),(2.15,1.6)),.26); newgrp(); torno(0,0,((1.75,.5),(1.85,.95),(1.62,.95),(1.55,.75)),col((.10,.24,.42),.03),16); newgrp(); prism([(1.6*math.cos(t*.393),1.6*math.sin(t*.393)) for t in range(16)],.6,.76,(.10,.42,.52),Matrix(),.02); newgrp(); [box(1.86*math.cos(a)-.08,1.86*math.cos(a)+.08,1.86*math.sin(a)-.06,1.86*math.sin(a)+.02,.62,.80,(.62,.44,.14),0,.0) for a in[math.pi+k*.262 for k in range(1,12)]]
    [ (newgrp(),torno(s*2.05,.55,((.32,.5),(.34,.7),(.20,.8),(.18,3.9),(.30,4.1),(.34,4.25)),col((.12,.30,.50),.04),14),cupula(s*2.05,.55,4.3,.42,(.08,.26,.48),1.3,12)) for s in(-1,1)]; newgrp(); tub(cur([(-2.05,.55,4.2),(-1.2,.55,5.25),(0,.55,5.6),(1.2,.55,5.25),(2.05,.55,4.2)],7),[.16]*29,ORO,10)
    random.seed(77); G_=(.45,.88,.99); puestos=[]
    for i in range(300):
        x,y,zz=U(-1.35,1.35),U(-1.0,.5),U(1.2,5.0)
        if x*x+y*y*1.6>1.9 or any((x-a)**2+(zz-b+(y-d)*.6)**2<.20 for a,d,b in puestos): continue
        puestos.append((x,y,zz)); s=U(.75,1.25); newgrp(); n=8; torno(x,y,((.0,zz-.20*s),(.10*s,zz-.13*s),(.135*s,zz-.03*s),(.10*s,zz+.08*s),(.04*s,zz+.20*s),(.0,zz+.34*s)),G_,n)
        if len(puestos)>25: break
    fur(-2.3,2.3,-1.7,1.6); LUZ.append((0,-1.6,2.8,8.5,(.35,.75,1)))
for n_ in 'valdoria lirien khazgar aelunor vadoscuro darzahir sekhara edrath puertoselva corsaria skarnheim yelmar minaferro rathmoor issara'.split(): pz('hi_'+n_,globals()['hi_'+n_])
