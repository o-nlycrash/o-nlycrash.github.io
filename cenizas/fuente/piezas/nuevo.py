SE=math.sin(math.radians(49)); CE=math.cos(math.radians(49)); TX=7.0; TY=TX/SE
R=random.random; RO=[]
# ================= SUELOS que se repiten sin costura
def capa_base(c,v=.05):
    newgrp(); a=len(F)
    for i in range(14):
        for j in range(18): x,y=i*TX/14,j*TY/18; add([Vector((x,y,-.03)),Vector((x+TX/14,y,-.03)),Vector((x+TX/14,y+TY/18,-.03)),Vector((x,y+TY/18,-.03))],[(0,1,2,3)],c,.5)
    NIF.append((a,len(F)))
def hoja(c,n,h=(.10,.27),w=.022,cl=None,te=.5):
    newgrp(); a=len(F)
    for _ in range(n):
        x,y=U(0,TX),U(0,TY)
        if noise.noise(Vector((math.cos(x*6.283/TX)*1.3,math.sin(x*6.283/TX)*1.3,math.cos(y*6.283/TY)*1.6+math.sin(y*6.283/TY))))<-.15 and R()<te: continue
        p=R(); g=U(.7,1.35)
        for b in range(4): t=U(0,6.3); H=U(*h); d=U(.03,.1); bx,by=x+U(-.08,.08),y+U(-.05,.05); add([Vector((bx-w,by,0)),Vector((bx+w,by,0)),Vector((bx+d*math.cos(t),by+d*math.sin(t),H))],[(0,1,2)],col(tuple(q*g for q in(c if cl is None or R()>.12 else cl)),.2),p)
    NIF.append((a,len(F)))
def chinas(c,n,r=(.04,.11)):
    newgrp()
    for _ in range(n): x,y,q=U(0,TX),U(0,TY),U(*r); prism([(x+q*U(.7,1)*math.cos(i),y+q*U(.7,1)*math.sin(i)) for i in range(6)],0,q*.6,col(c,.2),Matrix(),q*.3)
def losas(c,rh=.52,ww=(.45,.95),falta=.01,alto=.05,ir=.02,g=.02,lado=0):
    newgrp(); n=round(TY/rh); h=TY/n
    for k in range(n):
        ws=[U(*ww) for _ in range(40)]; s=0; q=[]
        for w in ws:
            q.append(w); s+=w
            if s>=TX: break
        q=[w*TX/s for w in q]; x=U(0,TX); y=k*h
        for w in q:
            if R()>falta: j=.035; zz=U(-ir,ir); prism([(x+g+.05+U(0,j),y+g),(x+w-g-.05,y+g+U(0,j)),(x+w-g,y+g+.06),(x+w-g-U(0,j),y+h-g-.05),(x+w-g-.05,y+h-g),(x+g+.05,y+h-g-U(0,j)),(x+g,y+h-g-.06),(x+g+U(0,j),y+g+.06)],-.1,alto+zz,col(c,.14,.05),Matrix(),.03)
            x+=w
def lajas(c,n,r=(.35,.95),alto=.05,sep=.10):     # piedra natural: placas sueltas de forma irregular, sin hileras
    pts=[]; 
    for _ in range(n*14):
        q=U(*r); x,y=U(0,TX),U(0,TY)
        if all(min(abs(x-a),TX-abs(x-a))**2+(min(abs(y-b),TY-abs(y-b))*1.05)**2>((q+d)*.93+sep)**2 for a,b,d in pts): pts.append((x,y,q))
        if len(pts)>=n: break
    for i,(x,y,q) in enumerate(pts):
        if i%3==0: newgrp()
        m=random.choice((6,7,8,9)); a0=U(0,6); prism([(x+q*U(.80,1.12)*math.cos(a0+k*6.283/m),y+q*U(.72,1.0)*math.sin(a0+k*6.283/m)) for k in range(m)],-.1,alto*U(.4,1.6),col(c,.16,.05),Matrix(),.045)
def grietas(c,n,w=.03,l=1.2,z=.012):
    newgrp()
    for _ in range(n):
        p=Vector((U(0,TX),U(0,TY),z)); a=U(0,6.3)
        for k in range(5):
            a+=U(-.8,.8); q=p+Vector((math.cos(a),math.sin(a),0))*l/5*U(.7,1.3); d=Vector((-math.sin(a),math.cos(a),0))*w*(1-k*.15); add([p-d,q-d*.8,q+d*.8,p+d],[(0,1,2,3)],c,.5); p=q
def dunas(c,n,amp=.05):       # ondas suaves de arena o nieve
    newgrp(); a=len(F); m=56; mm=74
    def z(x,y): return amp*(math.sin(6.283*(n*y/TY+.5*math.sin(6.283*x/TX)+.22*math.sin(12.566*x/TX+1.3*math.sin(6.283*y/TY))))*.6+math.sin(6.283*(2*x/TX+3*y/TY))*.35)
    vs=[Vector((i*TX/m,j*TY/mm,z(i*TX/m,j*TY/mm))) for j in range(mm+1) for i in range(m+1)]; b=len(Vx); Vx.extend(vs)
    for j in range(mm):
        for i in range(m): F.append((b+j*(m+1)+i,b+j*(m+1)+i+1,b+(j+1)*(m+1)+i+1,b+(j+1)*(m+1)+i)); FC.append(c); FI.append((.3,.5,.4))
    NIF.append((a,len(F)))
def flores(cs,n):
    newgrp()
    for _ in range(n):
        x,y=U(0,TX),U(0,TY); c=random.choice(cs); h=U(.12,.22); beam((x,y,0),(x,y,h),.015,.015,(.06,.12,.05)); cyl(x,y,h,h+.02,.05,.055,c,6); cyl(x,y,h+.02,h+.035,.02,.02,(.6,.45,.12),5)
def hojas_secas(cs,n):
    newgrp(); a=len(F)
    for _ in range(n):
        x,y,z=U(0,TX),U(0,TY),U(.01,.05); t=U(0,6.3); r=U(.045,.08); add([Vector((x+r*math.cos(t+k)*s,y+r*math.sin(t+k)*s,z+U(-.01,.015))) for k,s in((0,1),(1.57,.5),(3.14,1),(4.71,.5))],[(0,1,2,3)],col(random.choice(cs),.2))
    NIF.append((a,len(F)))
def tablas(c,rh=.29):
    newgrp(); n=round(TY/rh); h=TY/n
    for k in range(n):
        x=U(0,TX); q=[U(1.4,2.6) for _ in range(4)]; s=sum(q)
        for w in q: w=w*TX/s; newgrp() if R()<.3 else None; box(x+.008,x+w-.008,k*h+.008,(k+1)*h-.008,-.06,.05+U(-.008,.01),col(c,.2),0,.012); [cyl(x+d,k*h+h*.5,.05,.062,.018,.018,IRON,5) for d in(.08,w-.08)]; x+=w
def charcos(c,n,r=(.3,.9)):
    newgrp(); a=len(F)
    for _ in range(n): x,y,q=U(0,TX),U(0,TY),U(*r); add([Vector((x+q*U(.75,1.1)*math.cos(k*.45),y+q*.7*U(.75,1.1)*math.sin(k*.45),.004)) for k in range(14)],[tuple(range(14))],c,.5)
    NIF.append((a,len(F)))
SUELOS={
 'pasto':lambda:(capa_base((.062,.078,.045)),hoja((.085,.15,.06),2300),chinas(STONE,26)),
 'prado':lambda:(capa_base((.075,.095,.045)),hoja((.12,.185,.06),2400,(.12,.32),.022,(.28,.26,.08)),flores([(.55,.50,.42),(.50,.20,.12),(.34,.26,.55)],42),chinas(STONE,14)),
 'selva':lambda:(capa_base((.040,.060,.032)),hoja((.050,.135,.050),2600,(.12,.36),.034),hojas_secas([(.10,.10,.03),(.16,.09,.03)],260),chinas((.13,.16,.12),16)),
 'otono':lambda:(capa_base((.085,.060,.035)),hoja((.13,.11,.04),900),hojas_secas([(.42,.15,.03),(.50,.26,.04),(.30,.08,.03),(.24,.14,.05)],1900),chinas(STONE,18)),
 'tierra':lambda:(capa_base((.105,.078,.052)),chinas((.17,.14,.11),150,(.03,.10)),grietas((.055,.040,.028),10,.02),hoja((.10,.12,.05),170,(.08,.18))),
 'barro':lambda:(capa_base((.060,.058,.038)),charcos((.028,.045,.036),7),hoja((.085,.11,.045),700,(.14,.40),.020,(.20,.17,.07)),chinas((.10,.10,.075),40)),
 'arena':lambda:(dunas((.40,.30,.175),6,.045),chinas((.36,.28,.18),46,(.03,.08)),hoja((.26,.22,.10),36,(.12,.3))),
 'arena_roja':lambda:(dunas((.33,.165,.085),5,.05),chinas((.26,.14,.08),70,(.03,.12)),grietas((.17,.08,.04),7,.018)),
 'playa':lambda:(dunas((.36,.31,.225),4,.03),chinas((.44,.40,.33),70,(.02,.06)),hoja((.16,.18,.09),30,(.12,.25))),
 'nieve':lambda:(dunas((.52,.58,.68),4,.045),chinas((.30,.33,.38),16,(.05,.12)),hoja((.20,.24,.24),60,(.1,.2))),
 'hielo':lambda:(capa_base((.22,.36,.48)),grietas((.50,.62,.72),16,.02,1.6),grietas((.12,.22,.34),9,.03,1.4),charcos((.44,.53,.63),6,(.2,.7))),
 'estepa':lambda:(capa_base((.115,.095,.050)),hoja((.23,.19,.075),2300,(.14,.36),.020,(.34,.25,.09)),chinas((.24,.20,.15),40)),
 'roca':lambda:(capa_base((.085,.088,.092)),lajas((.135,.14,.145),70,(.22,1.05),.05,.03),chinas((.17,.175,.18),130,(.03,.12)),hoja((.085,.12,.06),150,(.06,.15))),
 'cueva':lambda:(capa_base((.062,.055,.050)),lajas((.105,.092,.080),46,(.2,1.0),.04,.06),chinas((.15,.13,.115),130,(.03,.13)),grietas((.03,.026,.024),8)),
 'ceniza':lambda:(capa_base((.050,.046,.050)),lajas((.082,.075,.080),54,(.2,1.05),.05,.05),grietas((1,.30,.05),6,.026,1.3,.03),chinas((.10,.09,.095),90)),
 'purpura':lambda:(capa_base((.060,.042,.075)),hoja((.12,.06,.17),1500,(.08,.26),.022,(.28,.12,.34)),grietas((.40,.14,.60),4,.018,1.1),chinas((.13,.11,.16),50)),
 'musgo':lambda:(capa_base((.045,.062,.050)),lajas((.11,.135,.115),26,(.18,.8),.04,.12),hoja((.06,.15,.085),1700,(.05,.16)),chinas((.11,.13,.11),40)),
 'adoquin':lambda:(capa_base((.05,.052,.045)),losas(PAVE),hoja((.075,.12,.055),70,(.06,.13))),
 'blanco':lambda:(capa_base((.13,.125,.11)),losas((.36,.35,.32),.62,(.6,1.2),.005,.05,.012)),
 'arenisca':lambda:(capa_base((.20,.145,.085)),losas((.37,.28,.17),.66,(.6,1.3),.03,.05,.02),chinas((.40,.30,.18),40,(.02,.06))),
 'ladrillo':lambda:(capa_base((.075,.060,.052)),losas((.215,.105,.075),.27,(.45,.62),.012,.05,.012,.012)),
 'madera':lambda:(capa_base((.03,.022,.016)),tablas((.26,.155,.08))),
 'marmol':lambda:(capa_base((.10,.10,.13)),losas((.30,.32,.40),1.16,(1.0,1.35),0,.05,.004,.014)),
 'negro':lambda:(capa_base((.022,.022,.028)),losas((.066,.064,.082),.7,(.6,1.3),.05,.05,.03),grietas((.45,.12,.65),3,.015,1.0,.055)),
 'trigo':lambda:(capa_base((.12,.085,.045)),hoja((.42,.29,.085),3600,(.45,.80),.016,(.50,.36,.12),.0)),
 'agua':lambda:(capa_base((.020,.052,.075)),),
}
# ================= NATURALEZA
def copa(x,y,z,r,c,m=11,v=.22):      # copa de hojas en escamas, como tejas vivas
    newgrp(); d=tuple(q*.55 for q in c); f=((.80,.45),(.50,.72),(.05,.84),(-.40,.70)); vs=[Vector((x,y,z+r*.86))]+[Vector((x+r*b*math.cos(i*6.283/m+k),y+r*b*math.sin(i*6.283/m+k),z+r*a)) for k,(a,b) in enumerate(f) for i in range(m)]
    p0=R(); [add([vs[0],vs[1+i],vs[1+(i+1)%m]],[(0,1,2)],d,p0) for i in range(m)]; [add([vs[1+k*m+i],vs[1+(k+1)*m+i],vs[1+(k+1)*m+(i+1)%m],vs[1+k*m+(i+1)%m]],[(0,1,2,3)],d,p0) for k in range(3) for i in range(m)]
    hs=.30 if r>.55 else .22; ph=-.62; row=0; g0=U(.9,1.1)
    while ph<1.5:
        cr=math.cos(ph)*r; n=max(3,int(6.283*cr/(hs*.80))); o=U(0,1); k_=g0*(.78+.30*(ph+.62)/2.1)
        for i in range(n):
            t=(i+o)*6.283/n+U(-.1,.1); q=ph+U(-.06,.06); N=Vector((math.cos(q)*math.cos(t),math.cos(q)*math.sin(t),math.sin(q))); T_=Vector((-math.sin(t),math.cos(t),0)); D=N.cross(T_)*-1; D=D if D.z<0 else -D; o_=Vector((x,y,z))+N*r*U(.93,1.02); h=hs*U(.85,1.25); w=h*U(.40,.52); tip=o_+D*h*.95+N*h*U(.10,.34); cc=col(tuple(e*k_ for e in c),v,.10); p=R()
            add([o_-D*h*.35,o_+T_*w+N*.02,tip,o_-T_*w+N*.02,o_+N*h*.10+D*h*.2],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],cc,p)
        ph+=hs*.72/r; row+=1
def tronco(x,y,h,r,c=DWOOD,rai=4):
    newgrp(); n=4; a=[(U(-.05,.05)*k,U(-.03,.03)*k) for k in range(n+1)]; a[0]=(0,0)
    for k in range(n): beam((x+a[k][0]*h*.3,y+a[k][1],h*k/n),(x+a[k+1][0]*h*.3,y+a[k+1][1],h*(k+1)/n+.03),r*(2-.22*k),r*(1.8-.22*k),col(c,.15),k*.4)
    for i in range(rai): t=i*6.283/rai+U(-.3,.3); beam((x+math.cos(t)*r*2.6,y+math.sin(t)*r*2.2,.0),(x+math.cos(t)*r*.4,y+math.sin(t)*r*.4,h*.22),r*.7,r*.7,col(c,.15))
    return a
def roble(s=1,c=(.070,.135,.055),h=1.5,cap=((0,0,2.35,1.15),(-.85,.05,1.95,.82),(.85,-.05,2.0,.85),(.15,-.45,1.75,.78),(-.1,.35,2.9,.75)),t=DWOOD):
    tronco(0,0,h*s*1.15,.17*s,t); [beam((0,0,h*s*.75),(a*s*.7,b*s*.7,(z-.4)*s),.12*s,.12*s,col(t,.15)) for a,b,z,r in cap[1:3]]
    [copa(a*s,b*s,z*s,r*s,tuple(q*U(.88,1.15) for q in c)) for a,b,z,r in cap]; cir(0,0,.32*s)
def pinoc(s=1,c=None,nieve=0):
    newgrp(); cyl(0,0,0,1*s,.17*s,.13*s,DWOOD,8); n=8
    for k in range(n):
        z=(.55+k*.52)*s; r=(1.45-k*.165)*s; h=.95*s; m=20; g=.75+k*.055; v=[Vector((0,0,z+h))]; ro=U(0,1); b=c or (.045*1.1,.115,.085)
        for i in range(m): a=i*2*math.pi/m+ro; rr=r*(1 if i%2 else .74)*U(.9,1.08); v.append(Vector((rr*math.cos(a),rr*math.sin(a),z-(.16*s if i%2 else 0)+U(-.04,.04))))
        p=R(); [add([v[0],v[1+i],v[1+(i+1)%m]],[(0,1,2)],col(tuple(q*g for q in b),.22),p) for i in range(m)]
        if nieve:
            p=R(); w=[v[0]+Vector((0,0,.03))]+[v[0].lerp(q,U(.52,.80))+Vector((0,0,.05)) for q in v[1:]]; [add([w[0],w[1+i],w[1+(i+1)%m]],[(0,1,2)],col((.50,.56,.66),.07),p) for i in range(m)]
    cir(0,0,.34*s)
def palmera(s=1,cur=.5,c=(.075,.155,.055)):
    newgrp(); n=9; H=3.3*s; q=lambda t:Vector((cur*t*t*s,0,H*t))
    for k in range(n): a,b=q(k/n),q((k+1)/n); beam(a,b+Vector((0,0,.02)),(.30-.012*k)*s,(.28-.012*k)*s,col((.21,.14,.08),.15),k*.35)
    o=q(1); m=11
    for i in range(m):
        newgrp(); a=i*6.283/m+U(-.15,.15); L=U(1.45,1.9)*s; up=U(.15,.55); pt=lambda t:o+Vector((math.cos(a)*L*t,math.sin(a)*L*t,(up*t*1.6-1.25*t*t)*s)); lat=Vector((-math.sin(a),math.cos(a),0)); p=R(); g=U(.8,1.25)
        for k in range(7):
            t0,t1=k/7,(k+1)/7; w=.24*s*math.sin(math.pi*min(1,.18+t0*.85))+.03
            for z in(-1,1): A,B=pt(t0),pt(t1); add([A,B,B.lerp(A,.35)+lat*z*w-Vector((0,0,w*.55)),A+lat*z*w*.9-Vector((0,0,w*.5))],[(0,1,2,3)],col(tuple(e*g for e in c),.2),p)
    newgrp(); [cyl(o.x+.16*s*math.cos(k*2.1),o.y+.14*s*math.sin(k*2.1),o.z-.28*s,o.z-.08*s,.09*s,.09*s,(.24,.14,.06),8) for k in range(3)]; cir(0,0,.26*s)
def selva_g(s=1):              # arbol gigante de la selva con lianas
    tronco(0,0,3.3*s,.32*s,(.12,.085,.055),7)
    for a,b,z,r in((0,.1,4.1,1.45),(-1.25,0,3.6,1.05),(1.25,-.1,3.7,1.10),(.2,-.6,3.2,.95),(-.3,.5,4.9,.95)): copa(a*s,b*s,z*s,r*s,tuple(q*U(.85,1.2) for q in(.042,.125,.050)),12)
    newgrp(); [beam((x*s,-.75*s,z*s),(x*s+U(-.1,.1),-.8*s,(z-U(.9,1.8))*s),.035,.035,col((.06,.13,.05))) for x,z in((-1.5,3.1),(-.9,2.9),(.7,2.8),(1.4,3.2),(1.8,3.3))]; cir(0,0,.62*s)
def cactus(s=1,t=0):
    c=(.085,.165,.085); newgrp(); br=[(0,0,0,1.75)]+([(.42,0,.65,.85),(-.40,0,.85,.65)] if t==0 else [(.36,.05,.45,.7)] if t==1 else [])
    for i,(x,y,z,h) in enumerate(br):
        newgrp(); r=.20*s if i==0 else .135*s
        for k in range(8): a=k*.7854; M=Matrix.Translation((x*s,y*s,z*s))@Matrix.Rotation(a,4,'Z'); prism([(r*.35,-r*.38),(r,-r*.13),(r,r*.13),(r*.35,r*.38)],0,h*s-r*.3,col(c,.12),M,.02)
        cyl(x*s,y*s,h*s+z*s-r*.45,h*s+z*s+r*.25,r*.88,r*.3,col(c,.1),9)
        if i: beam((0,0,z*s+.12),(x*s,y*s,z*s+.12),.2*s,.2*s,col(c,.1))
    newgrp(); [cyl(x,y,z,z+.06,.05,.02,(.55,.16,.28),6) for x,y,z in((.05*s,-.05,1.78*s),(-.08*s,.02,1.77*s))]; cir(0,0,.28*s)
def arbusto(s=1,c=(.055,.125,.060),b=None):
    [copa(U(-.4,.4)*s,U(-.22,.22)*s,.24*s,U(.28,.44)*s,tuple(q*U(.85,1.2) for q in c),9) for _ in range(4)]
    if b: newgrp(); [cyl(U(-.5,.5)*s,U(-.45,-.1)*s,z,z+.07,.04,.035,b,6) for z in[U(.2,.5)*s for _ in range(12)]]
    cir(0,0,.36*s)
def helecho(s=1,c=(.055,.15,.06)):
    for i in range(9):
        newgrp() if i%3==0 else None; a=i*.698+U(-.2,.2); L=U(.55,.85)*s; pt=lambda t:Vector((math.cos(a)*L*t,math.sin(a)*L*t*.8,(.75*t-.8*t*t)*s*1.2+.03)); lat=Vector((-math.sin(a),math.cos(a),0)); p=R()
        for k in range(6):
            t0,t1=k/6,(k+1)/6; w=.12*s*(1-t0)+.02
            for z in(-1,1): A,B=pt(t0),pt(t1); add([A,B,B+lat*z*w*.8,A+lat*z*w],[(0,1,2,3)],col(c,.25),p)
def seta(s=1,c=(.42,.09,.07),n=3,luz=0):
    for i in range(n):
        x,y,k=(0,0,1) if i==0 else (U(-.6,.6)*s,U(-.45,.3)*s,U(.35,.6)); newgrp(); h=.9*s*k; cyl(x,y,0,h,.11*s*k,.085*s*k,(.46,.42,.34),9); newgrp(); r=.42*s*k; [cyl(x,y,h+a*r,h+b*r,r*p,r*q,c,14) for a,b,p,q in((-.12,.12,1.0,.96),(.12,.40,.96,.68),(.40,.58,.68,.25))]
        [cyl(x+r*.55*math.cos(j*1.9),y+r*.55*math.sin(j*1.9),h+r*.36,h+r*.44,.05*s*k,.045*s*k,(.55,.52,.44),7) for j in range(4)]
    if luz: LUZ.append((0,-.3*s,.7*s,2.6,luz))
    cir(0,0,.24*s)
def roca_g(s=1,c=STONE,h=1.5,n=5,nv=0):       # peñasco alto
    for i in range(n):
        x,y=(0,0) if i==0 else (U(-1.0,1.0)*s,U(-.55,.5)*s); k=1 if i==0 else U(.35,.75); newgrp(); m=8; a0=U(0,6); r=.78*s*k; H=h*s*k*U(.85,1.2)
        q=[[(x+U(-.12,.12)*r*j+r*(1-.25*j)*U(.85,1.1)*math.cos(a0+t*6.283/m),y+U(-.1,.1)*r*j+r*(1-.25*j)*U(.72,.95)*math.sin(a0+t*6.283/m)) for t in range(m)] for j in range(3)]
        for j in range(3): prism(q[j],H*[0,.45,.76][j],H*[.52,.82,1][j],col(c,.13),Matrix(),r*.16)
        if nv: prism([(x+(a-x)*.82,y+(b-y)*.82) for a,b in q[2]],H*.98,H*1.08,col((.50,.56,.66),.06),Matrix(),r*.12)
    cir(0,0,.8*s)
def montana(w=4,c=STONE,h=3.4,capas=5,nv=0,veta=None):   # risco ancho para cerrar el paso: hecho de columnas facetadas
    n=int(w*2.1)
    for i in range(n):
        x=-w/2+w*(i+.5)/n+U(-.2,.2); y=U(-.35,1.35); k=1-.28*abs(x)/(w/2); newgrp(); H=h*k*U(.62,1.1)*(1+.18*y); m=7; a0=U(0,6); r=U(.55,.85)
        for j in range(3): prism([(x+r*(1-.17*j)*U(.86,1.1)*math.cos(a0+t*6.283/m),y+r*(1-.17*j)*U(.75,.98)*math.sin(a0+t*6.283/m)) for t in range(m)],H*[0,.40,.74][j],H*[.46,.79,1][j],col(c if not veta or j!=1 else veta,.13),Matrix(),r*.17)
        if nv: prism([(x+r*.62*U(.86,1.1)*math.cos(a0+t*6.283/m),y+r*.62*U(.75,.98)*math.sin(a0+t*6.283/m)) for t in range(m)],H*.98,H+.12,col((.50,.56,.66),.06),Matrix(),r*.1)
    fur(-w/2+.15,w/2-.15,-.55,1.55)
def pared_cueva(w=3,c=(.115,.10,.09),h=2.3): # pared de cueva: bloque con tapa negra
    n=int(w*1.9)
    for i in range(n):
        x=-w/2+w*(i+.5)/n; newgrp(); m=7; a0=U(0,6); r=U(.42,.62); H=h*U(.82,1.12)
        for j in range(3): prism([(x+r*(1-.10*j)*U(.86,1.1)*math.cos(a0+t*6.283/m),.05+r*(1-.10*j)*U(.75,.98)*math.sin(a0+t*6.283/m)) for t in range(m)],H*[0,.36,.70][j],H*[.42,.75,1][j],col(c,.15),Matrix(),r*.16)
    newgrp(); box(-w/2,w/2,.25,1.9,0,h*.86,(.012,.012,.015),0,.0)
    fur(-w/2,w/2,-.35,1.9)
def estalagmita(s=1,c=(.15,.13,.115),k=4):
    for i in range(k):
        x,y,h=(0,0,1.25*s) if i==0 else (U(-.6,.6)*s,U(-.4,.4)*s,U(.35,.8)*s); newgrp(); r=.24*h; [cyl(x,y,h*a,h*b,r*p,r*q,col(c,.12),8) for a,b,p,q in((0,.22,1.15,.82),(.22,.55,.82,.45),(.55,1,.45,.05))]
    cir(0,0,.34*s)
def cristales(s=1,c=(.10,.55,.98),lz=(.16,.55,1)):
    for a,b,h,t in((0,0,1.15,.05),(.28,.05,.75,.35),(-.27,-.02,.85,-.3),(.09,-.24,.5,.1),(-.14,.22,.95,-.1)):
        newgrp(); beam((a*s,b*s,-.02),(a*s+math.sin(t)*h*s*.6,b*s,h*s),.18*s,.16*s,c,.5)
    chi=[rocon(U(-.45,.45)*s,U(-.36,.3)*s,.13*s) for _ in range(6)]; cir(0,0,.36*s); LUZ.append((0,-.4*s,.8*s,4.2,lz))
def lava_c(): # charco de lava
    newgrp(); r=1.25; n=16; q=[(r*U(.85,1.1)*math.cos(k*6.283/n),r*.7*U(.85,1.1)*math.sin(k*6.283/n)) for k in range(n)]; add([Vector((a,b,.03)) for a,b in q],[tuple(range(n))],(1,.30,.045),.5)
    for _ in range(11): a=U(0,6.3); d=U(0,.75); prism([(d*r*math.cos(a)+U(.1,.24)*math.cos(k),d*r*.7*math.sin(a)+U(.08,.18)*math.sin(k)) for k in range(6)],.03,.06,(.05,.035,.035),Matrix(),.02)
    for k in range(n): a=k*6.283/n; newgrp() if k%4==0 else None; prism([(q[k][0]*1.08+U(.16,.28)*math.cos(j),q[k][1]*1.10+U(.13,.22)*math.sin(j)) for j in range(6)],0,U(.10,.24),col((.10,.085,.09),.15),Matrix(),.05)
    cir(0,0,1.05); LUZ.append((0,0,.5,6,(1,.30,.06)))
def juncos(s=1):
    newgrp()
    for _ in range(26): x,y=U(-.55,.55)*s,U(-.3,.3)*s; h=U(.6,1.25)*s; d=U(-.16,.16); beam((x,y,0),(x+d,y,h),.022,.022,col((.13,.17,.07),.2)); (cyl(x+d,y,h-.02,h+.2,.035,.035,(.16,.085,.04),6) if R()<.35 else None)
def nenufar():
    for _ in range(6): x,y,r=U(-.9,.9),U(-.5,.5),U(.16,.32); newgrp(); add([Vector((x,y,.02))]+[Vector((x+r*math.cos(.35+k*5.6/10),y+r*.9*math.sin(.35+k*5.6/10),.02)) for k in range(11)],[(0,i,i+1) for i in range(1,11)],col((.06,.17,.07),.15)); (cyl(x,y,.03,.11,.07,.10,(.55,.25,.36),7) if R()<.4 else None)
def tocon(s=1): newgrp(); cyl(0,0,0,.42*s,.34*s,.29*s,col(DWOOD),11); cyl(0,0,.42*s,.45*s,.27*s,.27*s,(.36,.24,.13),11); [beam((math.cos(a)*.6*s,math.sin(a)*.45*s,0),(math.cos(a)*.2*s,math.sin(a)*.2*s,.26*s),.12*s,.12*s,col(DWOOD)) for a in(.4,2.2,3.9,5.3)]; cir(0,0,.32*s)
def tronco_c(): newgrp(); M=Matrix.Translation((-1.0,0,.24))@Matrix.Rotation(math.pi/2,4,'Y'); cyl(0,0,0,2.0,.24,.21,col((.15,.10,.06)),11,M); cyl(0,0,2.0,2.02,.19,.19,(.36,.24,.13),11,M); [copa(x,U(-.1,.1),.42,.16,(.07,.15,.06),7) for x in(-.6,-.1,.5)]; fur(-1,1,-.2,.2)
def gris_arbol(s): seco(0,0,s); cir(0,0,.24*s)
def mata_(s): mata(0,0,s)
def espinas_(s=1): # zarza muerta
    newgrp()
    for _ in range(16): a,b=U(0,3.14),U(.3,1.0)*s; x,y=U(-.3,.3)*s,U(-.2,.2)*s; p=Vector((x-math.cos(a)*b*.5,y,0)); q=Vector((x,y,b*U(.5,.9))); r=Vector((x+math.cos(a)*b*.5,y+U(-.2,.2),U(0,.2))); beam(p,q,.03,.03,col((.13,.09,.06))); beam(q,r,.025,.025,col((.13,.09,.06)))
# ================= RUINAS Y OBJETOS
def con(c): global STONE2,S3; STONE2,S3=c,tuple(q*.75 for q in c)
def ruina_col(rota,c): con(c); columna(0,0,2.9,rota)
def muro_roto(c,w=3.2): newgrp(); masonry(w,1.5,plane((-w/2,-.2,0),(1,0,0),(0,0,1)),[(1.1,1.7,.9,1.6),(2.4,3.3,1.1,1.6)],c); box(-w/2+.05,w/2-.9,-.18,.2,0,.85,tuple(q*.5 for q in c)); [rocon(U(-w/2,w/2),U(-.7,-.35),U(.12,.24)) for _ in range(5)]; fur(-w/2,w/2,-.3,.25)
def obelisco(c=(.40,.30,.18)): newgrp(); box(-.55,.55,-.5,.5,0,.4,col(c),0,.05); newgrp(); v=[Vector((s*w,t*w,z)) for z,w in((.4,.34),(3.4,.22)) for s,t in((-1,-1),(1,-1),(1,1),(-1,1))]+[Vector((0,0,3.85))]; add(v,[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],col(c)); add(v,[(4+i,4+(i+1)%4,8) for i in range(4)],ORO); newgrp(); [box(-.12+U(-.05,.05),.12+U(-.05,.05),-.335+k*.02,-.30+k*.02,.75+k*.42,.95+k*.42,(.16,.10,.05),0,.004) for k in range(6)]; fur(-.55,.55,-.5,.5)
def esfinge(c=(.40,.30,.18)): newgrp(); box(-1.2,1.2,-.6,.6,0,.35,col(c),0,.05); newgrp(); box(-.9,1.0,-.38,.38,.35,1.05,col(c),0,.14); newgrp(); [box(-1.35,-.6,s*.30-.13,s*.30+.13,.35,.62,col(c),0,.05) for s in(-1,1)]; newgrp(); box(-1.0,-.45,-.32,.32,1.0,1.85,col(c),0,.12); box(-1.06,-.80,-.42,.42,1.15,1.75,(.10,.20,.34),0,.06); fur(-1.35,1.2,-.6,.6)
def tumba(k): 
    newgrp(); c=col((.24,.25,.26)); rocon(.4,-.1,.1)
    if k==0: prism([(-.30,0),(.30,0),(.30,.62),(.20,.80),(0,.88),(-.20,.80),(-.30,.62)],-.07,.07,c,plane((0,0,0),(1,0,0),(0,0,1)),.03)
    elif k==1: box(-.07,.07,-.06,.06,0,1.0,c,0,.02); box(-.28,.28,-.055,.055,.60,.73,c,0,.02)
    else: box(-.4,.4,-.8,.8,0,.22,c,0,.05); box(-.3,.3,.55,.7,.22,1.0,c,0,.05)
    fur(-.3,.3,-.12,.12)
def pozo(c=STONE2): newgrp(); [masonry(.56,.75,plane((.72*math.cos(a-.39),.62*math.sin(a-.39),0),(math.cos(a+1.571),math.sin(a+1.571),0),(0,0,1)),(),c,(.2,.28),.08) for a in[k*.7854 for k in range(8)]]; cyl(0,0,.55,.56,.6,.6,(.02,.05,.08),16); newgrp(); [beam((s*.82,0,0),(s*.82,0,2.0),.13,.13,col(WOOD)) for s in(-1,1)]; beam((-.95,0,1.95),(.95,0,1.95),.12,.12,col(WOOD)); [shingles(2.1,.75,plane((-1.05*s,-.62*s,1.85),(s,0,0),(0,s*.62,.42)),SLATE) for s in(1,-1)]; cir(0,0,.95)
def fuente(c=(.30,.31,.34)): newgrp(); [masonry(.86,.55,plane((1.55*math.cos(a-.262),1.40*math.sin(a-.262),0),(math.cos(a+1.571),math.sin(a+1.571),0),(0,0,1)),(),c,(.24,.3),.1) for a in[k*.5236 for k in range(12)]]; cyl(0,0,.40,.42,1.45,1.45,(.04,.15,.22),24); newgrp(); cyl(0,0,0,1.0,.30,.22,col(c),10); cyl(0,0,1.0,1.18,.42,.72,col(c),14); cyl(0,0,1.17,1.19,.64,.64,(.06,.2,.3),16); cyl(0,0,1.19,1.75,.14,.10,col(c),8); cyl(0,0,1.75,1.88,.18,.34,col(c),10); cir(0,0,1.62)
def carreta(): newgrp(); box(-1,1,-.5,.5,.55,.68,col(PLK)); [box(-1,1,s*.5-.04,s*.5+.04,.68,1.05,col(PLK,.15),0,.02) for s in(-1,1)]; [[newgrp(),[beam((x+.42*math.cos(k*.785),y,.45+.42*math.sin(k*.785)),(x+.42*math.cos(k*.785+.785),y,.45+.42*math.sin(k*.785+.785)),.09,.08,col(WOOD)) for k in range(8)],[beam((x,y,.45),(x+.4*math.cos(k*.785),y,.45+.4*math.sin(k*.785)),.05,.05,col(WOOD)) for k in range(8)]] for x in(-.6,.6) for y in(-.62,.62)]; newgrp(); [copa(U(-.7,.7),U(-.3,.3),.85,.26,(.40,.28,.09),8) for _ in range(6)]; fur(-1.05,1.05,-.62,.62)
def pajar(): [cyl(0,0,a,b,p,q,col((.42,.30,.10),.1),13) for a,b,p,q in((0,.5,.75,.85),(.5,1.0,.85,.62),(1.0,1.4,.62,.12))]; beam((0,0,1.3),(0,0,1.75),.06,.06,col(WOOD)); cir(0,0,.75)
def espanta(): newgrp(); beam((0,0,0),(0,0,1.75),.08,.08,col(WOOD)); beam((-.6,0,1.25),(.6,0,1.25),.06,.06,col(WOOD)); newgrp(); prism([(-.55,0),(.55,0),(.3,-.75),(-.3,-.75)],-.06,.06,(.24,.09,.06),plane((0,-.02,1.3),(1,0,0),(0,0,1)),.02); cyl(0,0,1.35,1.65,.13,.15,(.46,.34,.14),9); cyl(0,0,1.62,1.68,.32,.30,(.14,.09,.05),12); cyl(0,0,1.68,1.95,.17,.05,(.14,.09,.05),9); cir(0,0,.2)
def yurta(c=(.42,.36,.27)): 
    for a,b,p,q,k in((0,1.35,1.5,1.5,c),(1.35,2.1,1.62,.35,(.30,.13,.08)),(2.1,2.25,.35,.3,WOOD)):
        n=18; newgrp(); [add([Vector((p*math.cos(i*6.283/n),p*math.sin(i*6.283/n),a)),Vector((p*math.cos((i+1)*6.283/n),p*math.sin((i+1)*6.283/n),a)),Vector((q*math.cos((i+1)*6.283/n),q*math.sin((i+1)*6.283/n),b)),Vector((q*math.cos(i*6.283/n),q*math.sin(i*6.283/n),b))],[(0,1,2,3)],col(k,.12)) for i in range(n)]
    newgrp(); box(-.42,.42,-1.56,-1.40,0,1.2,(.10,.06,.04)); [beam((s*.48,-1.56,0),(s*.48,-1.56,1.3),.1,.1,col(WOOD)) for s in(-1,1)]; beam((-.6,-1.56,1.3),(.6,-1.56,1.3),.1,.1,col(WOOD)); cir(0,0,1.55)
def tienda_c(c): tienda_(0,-1,c)
def huevo_n(): newgrp(); [beam((1.0*math.cos(a),.8*math.sin(a),.05),(1.0*math.cos(a+.5),.8*math.sin(a+.5),.22),.09,.09,col(DWOOD)) for a in[k*.35 for k in range(18)]]; [ [newgrp(),[cyl(x,y,.1+a*.5,.1+b*.5,p*.28,q*.28,col((.36,.10,.07)),10) for a,b,p,q in((0,.3,.6,1),(.3,.65,1,.8),(.65,1,.8,.15))]] for x,y in((-.3,.1),(.3,.05),(0,-.25))]; cir(0,0,.9)
def huesos_g(): newgrp(); [ [beam((s*.1,y,1.35),(s*.85,y,1.05),.11,.11,col(HUESO,.1)),beam((s*.85,y,1.05),(s*.95,y-.1,.1),.10,.10,col(HUESO,.1))] for y in(-.5,-.05,.4,.85) for s in(-1,1)]; newgrp(); [cyl(0,-.8+k*.28,1.25,1.5,.12,.1,col(HUESO,.1),8) for k in range(8)]; newgrp(); box(-.42,.42,-1.7,-1.0,.0,.55,col(HUESO,.06),0,.14); [box(s*.2-.09,s*.2+.09,-1.72,-1.66,.28,.42,(.03,.02,.02),0,.01) for s in(-1,1)]; [beam((s*.3,-1.2,.5),(s*.62,-.9,.95),.09,.09,col(HUESO)) for s in(-1,1)]; fur(-.9,.9,-1.7,1.1)
def estandarte_(c): newgrp(); beam((0,0,0),(0,0,2.9),.09,.09,col(WOOD)); beam((-.42,0,2.75),(.42,0,2.75),.06,.06,col(WOOD)); newgrp(); prism([(-.38,0),(.38,0),(.38,-1.3),(0,-1.55),(-.38,-1.3)],-.02,.02,c,plane((0,-.06,2.72),(1,0,0),(0,0,1)),.01); prism([(-.14,-.5),(0,-.34),(.14,-.5),(0,-.86)],.02,.035,ORO,plane((0,-.06,2.72),(1,0,0),(0,0,1)),.004); cir(0,0,.14)
def fogata(): newgrp(); [rocon(.52*math.cos(k*.7),.46*math.sin(k*.7),.13) for k in range(9)]; [beam((.36*math.cos(k*1.05),.33*math.sin(k*1.05),.05),(-.05,0,.32),.11,.11,col((.12,.05,.03))) for k in range(6)]; cyl(0,0,.02,.10,.3,.2,(1,.30,.04),9); cir(0,0,.5); P['f']=(0,-.05,.12); LUZ.append((0,0,.8,8.5,(1,.42,.12)))
def farola(): P['l']=lamp(0,0,1); cir(0,0,.16); LUZ.append((*P['l'],5.0,(1,.55,.2)))
def brasero_(): P['b']=brazier(0,0); cir(0,0,.42); LUZ.append((0,0,1.6,7.5,(1,.42,.12)))
def barril_(): barrel(0,0); cir(0,0,.34)
def caja__(): crate(-.32,-.32,.64); fur(-.32,.32,-.32,.32)
def montonc(): barrel(-.5,.1,.95); barrel(.15,.25,.9); crate(.3,-.45,.6); cir(-.5,.1,.34); fur(-.1,.95,-.45,.5)
def puesto_(c1,c2,q): puesto(-1.35,0,c1,c2,q); fur(-1.45,1.45,-.15,1.5)
def cerca_(): fence([(-1.5,0),(1.5,0)]); fur(-1.5,1.5,-.08,.14)
def cerca_v(): fence([(0,-1.5),(0,1.5)]); fur(-.1,.12,-1.5,1.5)
def barco_(k):
    if k==0: barco(0,0,12.5,3.9,1.45,farol='l1',esp=1); fur(-6.3,6.3,-1.95,1.95)
    else: bote(0,0,3.2,1.2,.12); fur(-1.5,1.5,-.5,.5)
def pilote_(): newgrp(); cyl(0,0,-.1,.85,.16,.14,col(DWOOD),9); [cyl(0,0,.5+k*.07,.56+k*.07,.185,.185,col((.40,.31,.19)),10) for k in range(3)]; cir(0,0,.16)
def piramide(w=9,c=(.38,.285,.17)):
    n=8
    for k in range(n):
        a=w/2*(1-k/n)*1.0; h=.62; newgrp(); z=k*h
        for q0,ax in(((-a,-a),(1,0,0)),((a,-a),(0,1,0)),((-a,a),(0,-1,0))): masonry(2*a,h,plane((*q0,z),ax,(0,0,1)),(),c,(.3,.34),.06)
        box(-a+.02,a-.02,-a+.02,a-.02,z,z+h-.01,tuple(q*.9 for q in c),0,.03)
    newgrp(); box(-.45,.45,-.45,.45,n*h,n*h+.5,ORO,0,.12); newgrp(); y=-w/2-.35; [box(s*.95-.28,s*.95+.28,y-.2,y+.55,0,2.1,col(c),0,.05) for s in(-1,1)]; box(-1.35,1.35,y-.25,y+.55,2.1,2.5,col(c),0,.05); box(-.68,.68,y+.1,y+.2,0,2.1,(.012,.01,.01)); fur(-w/2,w/2,-w/2+.0,w/2); fur(-1.25,-.68,y-.2,y+.8); fur(.68,1.25,y-.2,y+.8); P['puerta']=(0,y-.15,0)
def boca(c=STONE,oscuro=1): # entrada de cueva
    for s in(-1,1):
        for k in range(3): newgrp(); m=7; a0=U(0,6); r=.62-.1*k; H=[2.5,1.9,1.2][k]; x=s*(1.15+.55*k); y=.2-.12*k; [prism([(x+r*(1-.15*j)*U(.86,1.1)*math.cos(a0+t*6.283/m),y+r*(1-.15*j)*U(.8,1)*math.sin(a0+t*6.283/m)) for t in range(m)],H*[0,.4,.74][j],H*[.46,.79,1][j],col(c,.13),Matrix(),r*.16) for j in range(3)]
    newgrp(); [prism([(x+.62*U(.85,1.1)*math.cos(t*.9),.35+.6*U(.8,1)*math.sin(t*.9)) for t in range(7)],z,z+.75,col(c,.13),Matrix(),.12) for x,z in((-.75,2.05),(.1,2.3),(.8,2.1))]
    newgrp(); box(-.95,.95,.35,.45,0,2.4,(.010,.010,.012),0,0); add([Vector((-.9,-.5,.012)),Vector((.9,-.5,.012)),Vector((.9,.4,.012)),Vector((-.9,.4,.012))],[(0,1,2,3)],(.02,.02,.022)); [box(-.75,.75,-.35+i*.24,-.15+i*.24,.0,.05-.012*i,col(tuple(q*.7 for q in c)),.02,.02) for i in range(3)]
    fur(-2.8,-.75,-.4,.9); fur(.75,2.8,-.4,.9); fur(-.75,.75,.35,.9); P['puerta']=(0,-.35,0)
def escal_sube(): # escalera de salida dentro de una cueva
    newgrp(); [box(-.8,.8,.0+i*.28,.30+i*.28,0,.22*(i+1),col(STONE2),.01,.03) for i in range(6)]; [masonry(1.7,1.5,plane((s*.95-(0 if s>0 else .0),(0 if s>0 else 1.7),0),(0,s,0),(0,0,1)),(),STONE) for s in(1,-1)]; box(-.8,.8,1.6,1.7,0,2.0,(.10,.13,.18)); fur(-1.05,1.05,.35,1.75); P['puerta']=(0,-.1,0); LUZ.append((0,.2,1.8,4,(.35,.5,.9)))
def cofre_(): newgrp(); box(-.36,.36,-.22,.22,.05,.38,col(PLK)); box(-.39,.39,-.25,.25,.38,.52,col((.36,.20,.095)),0,.05); [box(x-.04,x+.04,-.27,.27,.05,.54,col(IRON),0,.01) for x in(-.26,.26)]; box(-.07,.07,-.30,-.25,.30,.46,(.68,.47,.12),0,.02); fur(-.36,.36,-.22,.22)
def trono(c=(.10,.09,.12)): newgrp(); [box(-1.1+k*.2,1.1-k*.2,-.9+k*.25,.7,k*.18,(k+1)*.18,col(c),0,.03) for k in range(3)]; newgrp(); box(-.5,.5,-.1,.5,.54,1.0,col(c),0,.04); box(-.55,.55,.35,.6,.54,2.6,col(c),0,.05); [box(s*.55-.1,s*.55+.1,-.15,.5,.54,1.35,col(c),0,.04) for s in(-1,1)]; [beam((s*.42,.5,2.5),(s*.62,.5,3.15),.12,.12,ORO) for s in(-1,1)]; box(-.38,.38,-.05,.35,1.0,1.08,(.34,.04,.05),0,.03); fur(-1.1,1.1,-.6,.7)
# ================= EDIFICIOS de cada pueblo
EST={ 'valdob':dict(m=('p',(.27,.245,.21)),t=('g',(.235,.085,.055)),y=PLAST,w=(.20,.12,.065)), 'valdoc':dict(m=('p',(.30,.30,.30)),t=('f',(.24,.245,.25)),y=(.30,.05,.045),w=WOOD),
 # muro (tipo,color), techo (tipo,color), madera, alto, luz de ventana
 'valdoria':dict(m=('p',STONE),t=('g',SLATE),y=PLAST,w=WOOD),
 'lirien':dict(m=('p',(.26,.27,.25)),t=('g',(.075,.17,.12)),y=(.46,.45,.38),w=(.17,.12,.075)),
 'khazgar':dict(m=('p',(.17,.155,.145)),t=('f',(.21,.19,.175)),y=(.3,.2,.1),w=(.30,.17,.06),o=1),
 'aelunor':dict(m=('t',(.23,.16,.09)),t=('d',(.075,.17,.075)),y=(.40,.38,.26),w=(.20,.14,.08)),
 'vadoscuro':dict(m=('t',(.17,.115,.07)),t=('l',(.13,.135,.085)),y=(.26,.22,.14),w=(.12,.08,.05)),
 'darzahir':dict(m=('y',(.42,.32,.20)),t=('c',(.10,.27,.36)),y=(.44,.34,.21),w=(.24,.13,.06)),
 'sekhara':dict(m=('p',(.38,.285,.17)),t=('f',(.40,.30,.18)),y=(.12,.22,.36),w=(.25,.14,.06),o=1),
 'edrath':dict(m=('p',(.36,.355,.33)),t=('g',(.27,.085,.055)),y=(.52,.48,.40),w=(.20,.115,.06)),
 'puertoselva':dict(m=('t',(.27,.175,.09)),t=('l',(.30,.225,.095)),y=(.33,.25,.13),w=(.23,.14,.07)),
 'corsaria':dict(m=('y',(.48,.40,.29)),t=('l',(.33,.125,.06)),y=(.50,.42,.30),w=(.14,.20,.20)),
 'skarnheim':dict(m=('t',(.18,.12,.075)),t=('g',(.46,.52,.62)),y=(.24,.155,.09),w=(.26,.10,.06),nv=1),
 'yelmar':dict(m=('p',(.20,.105,.08)),t=('l',(.10,.125,.13)),y=(.22,.14,.11),w=(.10,.10,.11)),
 'minaferro':dict(m=('t',(.22,.15,.09)),t=('l',(.22,.11,.06)),y=(.28,.20,.12),w=(.16,.10,.06)),
 'rathmoor':dict(m=('p',(.235,.12,.085)),t=('g',(.11,.085,.12)),y=(.40,.34,.27),w=(.09,.085,.085)),
 'issara':dict(m=('y',(.40,.21,.12)),t=('c',(.09,.20,.36)),y=(.43,.24,.14),w=(.22,.12,.06)),
}
def muro_(L,H,M,hs,st):
    k,c=st['m']
    if k=='p': masonry(L,H,M,hs,c)
    elif k=='t':           # troncos o tablas acostadas
        n=int(H/.27); h=H/n
        for i in range(n):
            segs=[(-.12,L+.12)]
            for a,b,z0,z1 in hs:
                if (i+1)*h>z0+.03 and i*h<z1-.03: segs=[q for p in segs for q in((p[0],min(p[1],a)),(max(p[0],b),p[1])) if q[1]-q[0]>.08]
            for a,b in segs: prism([(a,i*h+.01),(b,i*h+.01),(b,(i+1)*h-.01),(a,(i+1)*h-.01)],0,.13+U(-.02,.02),col(c,.18),M,.05)
    else:                  # yeso liso con zocalo de piedra y manchas de adobe
        xs=sorted({0,L,*[q for h in hs for q in h[:2] if 0<q<L]}); zs=sorted({0,H,*[q for h in hs for q in h[2:] if 0<q<H]})
        for a,b in zip(xs,xs[1:]):
            for z0,z1 in zip(zs,zs[1:]):
                if any(h[0]<(a+b)/2<h[1] and h[2]<(z0+z1)/2<h[3] for h in hs): continue
                prism([(a,z0),(b,z0),(b,z1),(a,z1)],0,.07,c,M,.0)
        for _ in range(int(L*2)): x,z=U(.1,L-.4),U(.3,H-.2); w,h=U(.18,.34),U(.10,.16); (None if any(q[0]-.35<x<q[1]+.05 and q[2]-.2<z<q[3]+.05 for q in hs) else prism(rect(x,x+w,z,z+h,.01),.05,.095,col(tuple(q*.72 for q in c),.12),M,.015))
        masonry(L,.42,M,hs,tuple(q*.62 for q in c),(.2,.22),.10)
def techo(st,x0,x1,y0,y1,hw,ri):
    k,c=st['t']; w=x1-x0; d=y1-y0; xm=(x0+x1)/2; ym=(y0+y1)/2; wd=st['w']; mo=.05 if not st.get('nv') else 0
    if k=='g':
        newgrp(); M=plane((x0,y0-.02,hw),(1,0,0),(0,0,1)); prism([(0,0),(w,0),(w/2,ri)],-.05,.05,st['y'],M,.0); beam((x0-.18,y0-.12,hw),(x1+.18,y0-.12,hw),.2,.22,col(wd)); beam((xm,y0-.12,hw),(xm,y0-.12,hw+ri-.1),.15,.17,col(wd)); beam((x0+w*.2,y0-.11,hw+ri*.38),(x1-w*.2,y0-.11,hw+ri*.38),.15,.15,col(wd))
        for s in(-1,1): beam((xm+s*w*.30,y0-.1,hw+.05),(xm+s*.06,y0-.1,hw+ri*.36),.12,.12,col(wd))
        newgrp(); oh=.42; sl=math.hypot(w/2,ri); ux=(w/2)/sl; uz=ri/sl; ex=.4
        for s in(-1,1):
            b=Vector((xm+s*(w/2+ex*ux),0,hw-ex*uz)); M=plane((b.x,y1+oh,b.z),(0,-1,0),(ux,0,uz)) if s<0 else plane((b.x,y0-oh,b.z),(0,1,0),(-ux,0,uz)); shingles(d+2*oh,sl+ex,M,c,.27,mo); beam((b.x,y0-oh-.05,b.z+.02),(xm,y0-oh-.05,hw+ri+.03),.1,.24,col(wd))
        newgrp(); y=y0-oh-.1
        while y<y1+oh:
            l=U(.3,.42); [prism(rect(0,l-.015,0,.2),0,.06,col(tuple(q*.75 for q in c),.2),plane((xm+s*.17,y if s>0 else y+l-.015,hw+ri-.04),(0,s,0),(-s*.8,0,.55)),.015) for s in(-1,1)]; y+=l
    elif k=='l':           # cumbrera de lado a lado; la falda mira al frente
        newgrp(); oh=.45; sl=math.hypot(d/2,ri); uy=(d/2)/sl; uz=ri/sl; ex=.45; paja=sum(c)>.55 and c[0]>c[2]*2
        for s in(-1,1): b=Vector((0,ym+s*(d/2+ex*uy),hw-ex*uz)); M=plane((x0-oh,b.y,b.z),(1,0,0),(0,uy,uz)) if s<0 else plane((x1+oh,b.y,b.z),(-1,0,0),(0,-uy,uz)); shingles(w+2*oh,sl+ex,M,c,.20 if paja else .27,.0 if paja else mo*2)
        newgrp(); [prism([(0,0),(d,0),(d/2,ri)],-.05,.05,st['y'],plane((x,y0 if s>0 else y1,hw),(0,s,0),(0,0,1)),.0) for x,s in((x1-.02,1),(x0+.02,-1))]; beam((x0-oh-.05,ym,hw+ri+.08),(x1+oh+.05,ym,hw+ri+.08),.2,.16,col(wd)); [beam((x,y0-.35,hw-.32),(x,ym,hw+ri+.06),.09,.2,col(wd)) for x in(x0-oh-.02,x1+oh+.02)]
    elif k=='f':           # azotea con pretil
        newgrp(); box(x0-.05,x1+.05,y0-.05,y1+.05,hw-.05,hw+.05,tuple(q*.5 for q in c)); nx,ny=max(2,round(w/.9)),max(2,round(d/.75)); [box(x0+i*w/nx+.012,x0+(i+1)*w/nx-.012,y0+j*d/ny+.012,y0+(j+1)*d/ny-.012,hw+.04,hw+.10+U(-.012,.012),col(tuple(q*.86 for q in c),.13),.012,.03) for i in range(nx) for j in range(ny)]; newgrp(); bx=xm+w*.24; by=y0+d*.62; box(bx-.55,bx+.55,by-.4,by+.4,hw+.1,hw+.42,col(wd),0,.03); [box(bx-.48+k*.245,bx-.255+k*.245,by-.34,by+.34,hw+.42,hw+.47,col(PLK,.2),0,.01) for k in range(4)]; newgrp(); [cyl(xm-w*.26+q,y0+d*.7+p,hw+.08,hw+.6,.2,.16,col(WOOD),10) for q,p in((0,0),(.42,.1))]; a=x0-.12
        for L,M in((w+.24,plane((x0-.12,y0-.12,hw),(1,0,0),(0,0,1))),(d+.24,plane((x1+.12,y0-.12,hw),(0,1,0),(0,0,1))),(d+.24,plane((x0-.12,y1+.12,hw),(0,-1,0),(0,0,1)))): masonry(L,.62,M,(),c,(.28,.32),.10)
        newgrp(); n=int(w/.8); [box(x0-.05+i*(w-.3)/n,x0+.35+i*(w-.3)/n,y0-.24,y0+.12,hw+.62,hw+.92,col(c),.01,.04) for i in range(n+1)]; [box(x0-.12+i*.6,x0+.44+i*.6,y1-.2,y1+.14,hw+.5,hw+.66,col(c),.01,.03) for i in range(int(w/.6))]
        newgrp(); box(xm-1.0,xm+1.0,y0-.26,y0-.02,hw+.05,hw+.42,st['y'],0,.03); box(xm-.16,xm+.16,y0-.30,y0-.24,hw+.10,hw+.38,ORO,0,.05)
    elif k in'cd':         # azotea con cupula  /  techo redondo de hojas
        if k=='c':
            newgrp(); box(x0-.05,x1+.05,y0-.05,y1+.05,hw-.05,hw+.08,tuple(q*.85 for q in st['m'][1])); [box(a,b,e,f,hw,hw+.42,st['m'][1],0,.03) for a,b,e,f in((x0-.12,x1+.12,y0-.14,y0+.1),(x1-.1,x1+.12,y0,y1),(x0-.12,x0+.1,y0,y1),(x0-.12,x1+.12,y1-.1,y1+.12))]; newgrp(); box(x0-.14,x1+.14,y0-.18,y0-.12,hw+.10,hw+.24,c,0,.02)
            rs=[(xm+.0,ym+.15,min(w,d)*.33)]+([(x0+.95,ym+.2,.62),(x1-.95,ym+.2,.62)] if w>6 else [])
        else: rs=[(xm,ym,max(w,d)*.62)]
        for X,Y,r in rs:
            n=20 if r>1 else 14; f=((1.0,0),(.985,.20),(.90,.45),(.74,.68),(.50,.87),(.24,.97),(.0,1.0)); e=1.15 if k=='c' else .92; zb=hw+.3 if k=='c' else hw-.35
            if k=='c': newgrp(); cyl(X,Y,hw,hw+.34,r*1.05,r*1.05,col(st['m'][1]),n)
            for (p,a),(q,b) in zip(f,f[1:]):
                newgrp() if k=='d' else None
                for i in range(n): t0,t1=i*6.283/n,(i+1)*6.283/n; sq=lambda m,t:Vector((X+m*r*math.cos(t)*(1 if k=='c' else w/max(w,d)*1.05),Y+m*r*math.sin(t)*(1 if k=='c' else d/max(w,d)*1.15),0)); v=[sq(p,t0)+Vector((0,0,zb+a*r*e)),sq(p,t1)+Vector((0,0,zb+a*r*e)),sq(q,t1)+Vector((0,0,zb+b*r*e)),sq(q,t0)+Vector((0,0,zb+b*r*e))]; add(v,[(0,1,2,3)],col(c,.07 if k=='c' else .22) if not(k=='c' and i%5==0) else ORO)
            if k=='d':      # techo vivo: escamas de hojas grandes, como tejas
                ax,ay=r*w/max(w,d)*1.05,r*d/max(w,d)*1.15; ph=.02
                while ph<1.52:
                    cr=math.cos(ph); n=max(4,int(6.283*cr*max(ax,ay)/.40)); of=U(0,1); newgrp()
                    for i in range(n):
                        t=(i+of)*6.283/n+U(-.05,.05); q=ph+U(-.03,.03); o_=Vector((X+ax*math.cos(q)*math.cos(t),Y+ay*math.cos(q)*math.sin(t),zb+r*e*math.sin(q))); N=Vector((math.cos(q)*math.cos(t)/ax,math.cos(q)*math.sin(t)/ay,math.sin(q)/(r*e))).normalized(); T_=Vector((-math.sin(t),math.cos(t),0)); D=N.cross(T_); D=D if D.z<0 else -D; h=U(.44,.62); W_2=h*.46; cc=col(tuple(g*U(.85,1.35) for g in c),.2,.1); p=R()
                        add([o_-D*h*.3+N*.02,o_+T_*W_2+N*.03,o_+D*h*.9+N*h*.14,o_-T_*W_2+N*.03,o_+N*.09+D*h*.2],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],cc,p)
                    ph+=.30/r
            if k=='c': newgrp(); cyl(X,Y,zb+r*e,zb+r*e+.45,.06,.02,ORO,7)
def moble(rol,x0,x1,y0,y1,hw):
    xm=(x0+x1)/2; w=x1-x0; a,b,c,d=x0+.22,x1-.22,y0+.25,y1-.22
    if rol=='casa':
        cama(b-1.0,d,random.choice([(.30,.06,.05),(.07,.14,.26),(.10,.20,.09)])); fur(b-1.05,b,d-1.95,d); hogar(a+.85,d,'h'); fur(a+.05,a+1.7,d-.6,d); LUZ.append((a+.85,d-1.0,.7,4.5,(1,.45,.15)))
        if w>5.5: mesa4(a+1.0,c+1.3,'v'); silla(a+.15,c+1.3); silla(a+1.85,c+1.3); fur(a+.4,a+1.6,c+.9,c+1.7); LUZ.append((a+1.0,c+1.1,1.4,3.2,(1,.55,.2)))
        else: mesa4(a+.6,c+1.0,'v',.42,.32); fur(a+.15,a+1.05,c+.65,c+1.35); LUZ.append((a+.6,c+.9,1.4,3.0,(1,.55,.2)))
        if w>7: estante(xm-.6,d,1.4,(.35,.85,1.35),'libros'); fur(xm-.6,xm+.8,d-.5,d); cofre__(b-.5,c+.35); alf(xm+.4,c+1.9,1.1,.7,(.26,.05,.04))
    elif rol=='tienda':
        newgrp(); y=y0+(y1-y0)*.52; [box(a+.7+i*.5,a+.7+(i+1)*.5-.012,y-.05,y,.05,.92,col(PLK,.16),0,.012) for i in range(int((w-2.4)/.5))]; e=a+.7+int((w-2.4)/.5)*.5; box(a+.6,e+.1,y-.12,y+.42,.92,1.0,col(WOOD),0,.02); fur(a+.6,e+.1,y-.1,y+.42)
        estante(a+.1,d,w/2-.7,(.35,.85,1.35),'frascos'); estante(xm+.3,d,w/2-.75,(.35,.85,1.35),'tarros'); fur(a,b,d-.5,d); [cyl(a+.95+i*.33,y+.15,1.0,1.18,.06,.05,random.choice(POT),8) for i in range(5)]; LUZ.append((xm,y-.6,2.0,5.2,(1,.55,.22))); barrel(a+.35,c+.45,.8); cir(a+.35,c+.45,.3); P['venta']=(xm,y+.85,0)
    elif rol=='depot':
        n=int((w-.8)/1.0); xs=[x0+.4+(w-.8)*(i+.5)/n for i in range(n)]
        for x in xs: casillero(x,d-.75,2,0)
        for i in range(n+1): separador(x0+.4+(w-.8)*i/n,d,d-.85,1.9)
        fur(a,b,d-.85,d)
        for x in xs[:]:
            if abs(x-xm)>1.1: casillero(x,y0+(y1-y0)*.42,1,0); fur(x-.5,x+.5,y0+(y1-y0)*.42,y0+(y1-y0)*.42+.7)
        for x in(x0+w*.25,x1-w*.25): LUZ.append((x,(y0+y1)/2,2.2,6,(1,.55,.22)))
        alf(xm,c+1.4,.7,1.0,(.08,.12,.26))
    elif rol=='templo':
        newgrp(); [box(xm-1.3+k*.2,xm+1.3-k*.2,d-1.25+k*.2,d,.05+k*.14,.19+k*.14,col((.34,.33,.30)),0,.03) for k in range(3)]; newgrp(); cyl(xm,d-.55,.47,1.25,.26,.20,col((.34,.33,.30)),10); cyl(xm,d-.55,1.25,1.42,.3,.48,(.45,.33,.12),14); cyl(xm,d-.55,1.42,1.44,.4,.4,(1,.45,.1),14); fur(xm-1.3,xm+1.3,d-1.2,d); LUZ.append((xm,d-1.1,2.0,7.5,(1,.50,.18))); P['b']=(xm,d-.6,1.45)
        [ [banca(xm+s*1.75,c+.9+k*1.05,True),fur(xm+s*1.75-.85,xm+s*1.75+.85,c+.68+k*1.05,c+1.12+k*1.05)] for s in(-1,1) for k in range(2)]; alf(xm,c+1.6,.55,1.5,(.30,.05,.04)); [LUZ.append((xm+s*(w/2-.6),(y0+y1)/2,1.9,4,(1,.55,.2))) for s in(-1,1)]
        P['altar']=(xm,d-1.75,0)
    elif rol=='taberna':
        newgrp(); q=x1-3.4; [box(q+i*.46,q+(i+1)*.46-.012,d-1.75,d-1.70,.05,.95,col(PLK,.16),0,.012) for i in range(6)]; box(q-.1,q+2.86,d-1.84,d-1.36,.95,1.04,col(WOOD),0,.02); fur(q-.1,q+2.86,d-1.8,d-1.36); estante(q+.1,d,2.5,(.35,.85,1.35),'frascos'); fur(q,q+2.7,d-.5,d); [cyl(q+.4+i*.55,d-1.6,1.04,1.2,.06,.06,(.45,.30,.12),8) for i in range(4)]
        hogar(a+1.3,d,'h'); fur(a+.5,a+2.15,d-.6,d); LUZ.append((a+1.3,d-1.1,.8,6,(1,.45,.15))); barrel(a+.0+.35,d-.4,.95); cir(a+.35,d-.4,.3)
        for k,(mx,my) in enumerate(((x0+1.7,c+1.35),(xm+.1,c+2.3),(x1-1.7,c+1.35))): mesa4(mx,my,'v'+str(k)); silla(mx-.85,my); silla(mx+.85,my); fur(mx-.6,mx+.6,my-.4,my+.4); [cyl(mx+p,my-.12,.80,.95,.055,.055,(.45,.30,.12),8) for p in(-.3,.32)]; LUZ.append((mx,my-.2,1.4,3.6,(1,.55,.2)))
        P['venta']=(q+1.4,d-1.05,0)
    elif rol=='castillo':
        i=len(Vx),len(CAJ),len(CIR),len(LUZ); trono((.20,.19,.19)); [Vx.__setitem__(k,Vx[k]+Vector((xm,d-1.0,0))) for k in range(i[0],len(Vx))]
        for k in range(i[1],len(CAJ)): e=CAJ[k]; CAJ[k]=(round(e[0]+xm,2),round(e[1]+xm,2),round(e[2]+d-1.0,2),round(e[3]+d-1.0,2))
        for k in range(i[3],len(LUZ)): e=LUZ[k]; LUZ[k]=(e[0]+xm,e[1]+d-1.0,*e[2:])
        alf(xm,(c+d-2.4)/2,.75,(d-2.4-c)/2,(.32,.045,.04))
        for s_ in(-1,1):
            for yy in(c+1.3,c+3.6): newgrp(); X_=xm+s_*2.6; box(X_-.32,X_+.32,yy-.32,yy+.32,.05,.3,col((.30,.30,.30)),0,.04); cyl(X_,yy,.3,2.5,.22,.19,col((.34,.34,.33)),12); cyl(X_,yy,2.5,2.7,.2,.32,col((.30,.30,.30)),12); cir(X_,yy,.3)
            newgrp(); box(xm+s_*2.0-.42,xm+s_*2.0+.42,d-.05,d-.02,1.0,2.7,(.32,.045,.04),0,.01); box(xm+s_*2.0-.10,xm+s_*2.0+.10,d-.08,d-.05,1.7,2.1,ORO,0,.02)
            mesa4(xm+s_*4.6,c+2.2,'c'+str(s_),.5,.9); fur(xm+s_*4.6-.55,xm+s_*4.6+.55,c+1.3,c+3.1); [silla(xm+s_*4.6+p,c+2.2+q) for p in(-.85,.85) for q in(-.5,.5)]; estante(xm+s_*4.6-.9,d,1.8,(.35,.85,1.35),'libros'); fur(xm+s_*4.6-.9,xm+s_*4.6+.9,d-.5,d); [LUZ.append((xm+s_*q,(c+d)/2,2.2,6,(1,.55,.2))) for q in(1.6,4.8)]
        P['altar']=(xm,d-2.3,0)
def alto_(x0,x1,y0,y1,z0,z1,st,vs):   # segundo piso que sale un poco hacia la calle, con vigas a la vista
    a,f=.26,.30; wd=st['w']; X0,X1,Y=x0-a,x1+a,y0-f; w=X1-X0; newgrp(); box(X0,X1,Y,y1,z0,z1,st['y'],0,.0)
    newgrp(); n=max(3,round(w/1.35)); [beam((X0+w*k/n,Y-.05,z0),(X0+w*k/n,Y-.05,z1),.15,.13,col(wd)) for k in range(n+1)]; [beam((X0-.08,Y-.06,z),(X1+.08,Y-.06,z),.17,.18,col(wd)) for z in(z0+.07,z1-.05)]
    newgrp(); k=0
    while x0+.25+k*.62<x1-.1: beam((x0+.25+k*.62,Y-.16,z0-.07),(x0+.25+k*.62,y0+.1,z0-.07),.13,.13,col(wd)); k+=1
    L=w/n
    for k in range(n):
        m=X0+L*(k+.5)
        if (k%2==0) if n%2 else (k in(0,n-1) or n>5 and k%3==1):
            newgrp(); box(m-.27,m+.27,Y-.04,Y+.02,z0+.72,z0+1.45,(1,.52,.17),0,.005); LUZ.append((m,Y-.6,z0+1.0,2.6,(1,.5,.18))); [beam((m+s*.29,Y-.10,z0+.66),(m+s*.29,Y-.10,z0+1.5),.08,.10,col(wd)) for s in(-1,1)]; [beam((m-.36,Y-.10,z),(m+.36,Y-.10,z),.09,.12,col(wd)) for z in(z0+.68,z0+1.49)]; beam((m,Y-.08,z0+.7),(m,Y-.08,z0+1.47),.04,.05,DWOOD); beam((m-.27,Y-.08,z0+1.08),(m+.27,Y-.08,z0+1.08),.04,.05,DWOOD)
            if R()<.6: newgrp(); box(m-.36,m+.36,Y-.30,Y-.10,z0+.48,z0+.64,col(wd),0,.02); [cyl(m-.28+q*.11,Y-.2+U(-.05,.05),z0+.62,z0+.74+U(0,.08),.055,.05,col(random.choice([(.55,.08,.07),(.60,.42,.08),(.42,.12,.40),(.10,.24,.08),(.10,.24,.08)])),7) for q in range(6)]
        else: newgrp(); s=1 if k%2 else -1; beam((m-s*(L/2-.12),Y-.04,z0+.2),(m+s*(L/2-.12),Y-.04,z1-.2),.13,.10,col(wd))
def cofre__(x,y):
    i=len(Vx); cofre_(); [Vx.__setitem__(k,Vx[k]+Vector((x,y,0))) for k in range(i,len(Vx))]; q=CAJ.pop(); fur(x+q[0],x+q[1],y+q[2],y+q[3])
def edificio(est,w,d,rol='casa',pisos=1,alt=0):
    st=EST[est]; x0,x1,y0,y1=-w/2,w/2,0,d; hw=alt or (2.25 if rol!='templo' else 2.7); ri=min(2.7,w*.42) if st['t'][0]=='g' else d*.42; xm=0; dw=.55; dk=tuple(q*.62 for q in st['y']); wd=st['w']; newgrp()
    for a,b in((x0,-dw),(dw,x1)): box(a+.02,b-.02,y0+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,y0+.02,y0+.2,.88,hw,dk)
    box(-dw,dw,y0+.02,y0+.2,1.9,hw,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    if rol in('depot','templo') or st['m'][0]!='t' and st['t'][0] in'fc':
        n=int(d/.6); [ [box(x0+.1+i*.7,min(x1-.1,x0+.8+i*.7)-.012,y0+j*d/n,y0+(j+1)*d/n-.012,0,.05,col((.25,.235,.21) if st['t'][0]=='g' else tuple(q*.62 for q in st['m'][1]),.12),0,.02) for i in range(int((w-.2)/.7)+1) if x0+.1+i*.7<x1-.2] for j in range(n)]
    else: [box(x0+.1,x1-.1,y0+i*.3,y0+.285+i*.3,0,.05,col(PLK,.25)) for i in range(int(d/.3))]
    moble(rol,x0,x1,y0,y1,hw)
    vs=[x0+.85,x1-.85] if w<7 else [x0+.9,x0+2.35,x1-2.35,x1-.9]; hs=[(w/2-dw-.1,w/2+dw+.1,0,1.95)]+[(q-x0-.3,q-x0+.3,.95,1.65) for q in vs]; newgrp()
    muro_(w,hw,plane((x0,y0+.02,0),(1,0,0),(0,0,1)),hs,st); muro_(d,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1)),(),st); muro_(d,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)),(),st)
    for xx in(x0,x1):
        s=1 if xx==x0 else -1
        if st['m'][0]=='p':
            z=0;k=0
            while z<hw-.1: h=min(.36,hw-z); q=.2 if k%2 else .27; a,b=sorted((xx-s*.15,xx+s*q)); box(a,b,y0-.16,y0+.25,z+.012,z+h-.012,col(tuple(q*1.28 for q in st['m'][1]),.12),.01,.04); z+=h;k+=1
        else: newgrp(); beam((xx,y0-.03,0),(xx,y0-.03,hw+.05),.26,.26,col(wd))
    newgrp(); [beam((s*(dw+.06),y0-.1,0),(s*(dw+.06),y0-.1,1.85),.17,.2,col(wd)) for s in(-1,1)]; beam((-dw-.25,y0-.12,1.93),(dw+.25,y0-.12,1.93),.24,.2,col(wd)); box(-dw-.1,dw+.1,y0-.42,y0-.02,0,.12,col(STONE2),.02,.04)
    for a in vs:
        newgrp(); box(a-.3,a+.3,y0-.04,y0+.02,.95,1.65,(1,.50,.15),0,.005); LUZ.append((a,y0-.55,1.3,2.3,(1,.5,.18)))
        for s in(-1,1): beam((a+s*.32,y0-.12,.9),(a+s*.32,y0-.12,1.7),.09,.13,col(wd))
        for z in(.92,1.68): beam((a-.38,y0-.12,z),(a+.38,y0-.12,z),.1,.14,col(wd))
        beam((a,y0-.1,.95),(a,y0-.1,1.65),.045,.05,DWOOD); beam((a-.3,y0-.1,1.3),(a+.3,y0-.1,1.3),.045,.05,DWOOD)
    ini=len(F)
    if pisos==2: alto_(x0,x1,y0,y1,hw,hw+2.05,st,vs); hw+=2.05
    techo(st,x0-(.26 if pisos==2 else 0),x1+(.26 if pisos==2 else 0),y0-(.3 if pisos==2 else 0),y1,hw,ri)
    if rol=='casa' and st['t'][0] in'gl' : # chimenea
        newgrp(); cx,cy=x0+w*.25,y1-1.0; zt=hw+ri+.35; box(cx-.3,cx+.3,cy-.3,cy+.3,hw,zt-.05,dk); [masonry(.64,zt-hw,plane(o,ax,(0,0,1)),(),STONE2,(.18,.26),.06) for o,ax in(((cx-.32,cy-.3,hw),(1,0,0)),((cx+.3,cy-.32,hw),(0,1,0)))]; [box(cx+a,cx+b,cy+e,cy+f,zt-.05,zt+.14,col(STONE2,.12),.01,.03) for a,b,e,f in((-.44,.44,-.44,-.24),(-.44,.44,.24,.44),(-.44,-.24,-.24,.24),(.24,.44,-.24,.24))]
    RO.append((ini,len(F)))
    if rol not in('casa','castillo'):       # letrero de cada servicio en la fachada
        newgrp(); c1={'tienda':(.12,.30,.16),'depot':(.09,.16,.36),'templo':(.42,.33,.12),'taberna':(.40,.17,.05),'castillo':(.34,.05,.05)}[rol]; X=dw+.95; beam((X-.55,y0-.18,2.1),(X+.55,y0-.18,2.1),.08,.4,col(IRON)); box(X-.45,X+.45,y0-.42,y0-.34,1.35,2.02,col(wd),0,.02); box(X-.37,X+.37,y0-.45,y0-.42,1.43,1.94,c1,0,.02); newgrp()
        if rol=='tienda': cyl(X,y0-.47,1.50,1.68,.11,.13,ORO,9); cyl(X,y0-.47,1.68,1.84,.06,.05,ORO,8)
        elif rol=='depot': box(X-.2,X+.2,y0-.49,y0-.45,1.50,1.70,ORO,0,.01); box(X-.22,X+.22,y0-.50,y0-.45,1.72,1.82,ORO,0,.02)
        elif rol=='taberna': cyl(X-.03,y0-.48,1.50,1.80,.12,.12,(.45,.30,.12),10); cyl(X-.03,y0-.48,1.79,1.88,.14,.12,(.85,.80,.68),10); beam((X+.12,y0-.48,1.56),(X+.12,y0-.48,1.75),.04,.05,(.45,.30,.12))
        else: box(X-.035,X+.035,y0-.49,y0-.45,1.48,1.9,ORO,0,.01); box(X-.14,X+.14,y0-.49,y0-.45,1.70,1.77,ORO,0,.01)
        for s in(-1,1): newgrp(); beam((s*(dw+.42),y0-.2,1.45),(s*(dw+.42),y0-.33,1.85),.06,.06,col(WOOD)); cyl(s*(dw+.42),y0-.34,1.82,1.95,.06,.085,IRON,8); P['e'+str(s)]=(s*(dw+.42),y0-.34,1.93); LUZ.append((s*(dw+.42),y0-.6,1.9,4.2,(1,.45,.14)))
    fur(x0-.12,-dw,y0-.15,y0+.2); fur(dw,x1+.12,y0-.15,y0+.2); fur(x0-.12,x0+.2,y0,y1); fur(x1-.2,x1+.12,y0,y1); fur(x0-.12,x1+.12,y1-.2,y1+.1); P['_hw']=(hw,0,0)
# ================= MURALLAS
MUR={'piedra':STONE,'blanca':(.34,.335,.31),'arena':(.38,.285,.17),'negra':(.075,.07,.09),'ladrillo':(.22,.115,.08),'hielo':(.34,.45,.56)}
def almenas(x0,x1,y0,y1,z,c): 
    newgrp(); x=x0
    while x<x1-.2: box(x,min(x1,x+.5),y0,y1,z,z+.45,col(c,.12),.01,.04); x+=.85
def muro_ew(c,w=4): newgrp(); masonry(w,2.5,plane((-w/2,-.42,0),(1,0,0),(0,0,1)),(),c,(.28,.4)); box(-w/2,w/2,-.41,.42,0,2.48,tuple(q*.45 for q in c)); newgrp(); x=-w/2; [box(-w/2+k*.8,-w/2+(k+1)*.8-.015,-.56,.5,2.48,2.66,col(tuple(q*1.15 for q in c),.12),.01,.03) for k in range(int(w/.8))]; almenas(-w/2+.1,w/2,-.56,-.26,2.66,tuple(q*1.1 for q in c)); fur(-w/2,w/2,-.5,.5)
def muro_ns(c,h=4): newgrp(); box(-.42,.42,-h/2,h/2,0,2.48,tuple(q*.45 for q in c)); masonry(.84,2.5,plane((-.42,-h/2,0),(1,0,0),(0,0,1)),(),c,(.28,.4)); newgrp(); [box(-.56,.56,-h/2+k*.8,-h/2+(k+1)*.8-.015,2.48,2.66,col(tuple(q*1.15 for q in c),.12),.01,.03) for k in range(int(h/.8))]; [ [newgrp(),[box(s*.56-(.3 if s>0 else 0),s*.56+(.0 if s>0 else .3),-h/2+.1+k*.85,-h/2+.6+k*.85,2.66,3.11,col(tuple(q*1.1 for q in c),.12),.01,.04) for k in range(int(h/.85))]] for s in(-1,1)]; fur(-.5,.5,-h/2,h/2)
def torre_(c,r=1.15,h=3.7,tj=None):
    n=12; newgrp()
    for i in range(n): a=(i+.5)*6.283/n; L=2*r*math.tan(math.pi/n); o=Vector((r*math.cos(a),r*math.sin(a),0)); t=Vector((-math.sin(a),math.cos(a),0)); (masonry(L,h,plane(o-t*L/2,t,(0,0,1)),(),c,(.28,.4),.08) if math.sin(a)<.5 else None)
    cyl(0,0,0,h,r*.97,r*.97,tuple(q*.45 for q in c),16); newgrp(); cyl(0,0,h-.02,h+.2,r*1.18,r*1.2,col(tuple(q*1.15 for q in c)),16)
    if tj: newgrp(); [ [add([Vector((q0*math.cos(i*.3927),q0*math.sin(i*.3927),z0)),Vector((q0*math.cos((i+1)*.3927),q0*math.sin((i+1)*.3927),z0)),Vector((q1*math.cos((i+1)*.3927),q1*math.sin((i+1)*.3927),z1)),Vector((q1*math.cos(i*.3927),q1*math.sin(i*.3927),z1))],[(0,1,2,3)],col(tj,.22)) for i in range(16)] for q0,q1,z0,z1 in[(r*1.35*(1-k/7),r*1.35*(1-(k+1)/7)-.02,h+.2+k*.34,h+.60+k*.34) for k in range(7)]]
    else: newgrp(); [box(-.2,.2,-.13,.13,0,.45,col(tuple(q*1.1 for q in c)),0,.04,Matrix.Translation((r*1.08*math.cos(a),r*1.08*math.sin(a),h+.2))@Matrix.Rotation(a+1.571,4,'Z')) for a in[k*.7 for k in range(9)]]
    cir(0,0,r)
def puerta_(c,tj=None): # arco de entrada; se pasa por el medio
    for s in(-1,1):
        i=len(Vx); torre_(c,1.0,3.5,tj); [Vx.__setitem__(k,Vx[k]+Vector((s*2.35,0,0))) for k in range(i,len(Vx))]; CIR.pop(); cir(s*2.35,0,1.0)
    newgrp(); masonry(2.9,1.0,plane((-1.45,-.5,2.6),(1,0,0),(0,0,1)),(),c,(.28,.34)); box(-1.45,1.45,-.49,.5,2.6,3.58,tuple(q*.45 for q in c)); newgrp(); [prism([(-.14,0),(.14,0),(.18,.36),(-.18,.36)],0,.16,col(tuple(q*1.2 for q in c)),plane((1.35*math.sin(a),-.52,1.55+1.25*math.cos(a)-.12),(math.cos(a),0,-math.sin(a)),(math.sin(a),0,math.cos(a))),.03) for a in[-1.3+k*.26 for k in range(11)]]; almenas(-1.4,1.4,-.62,-.32,3.6,tuple(q*1.1 for q in c))
    for s in(-1,1): newgrp(); beam((s*1.62,-1.02,1.5),(s*1.62,-1.18,1.95),.06,.06,col(WOOD)); cyl(s*1.62,-1.19,1.92,2.05,.06,.085,IRON,8); P['e'+str(s)]=(s*1.62,-1.19,2.03); LUZ.append((s*1.62,-1.5,2.0,4.6,(1,.45,.14)))
def empalizada(w=4): newgrp(); [ [newgrp() if k%5==0 else None,cyl(-w/2+.14+k*.285,U(-.04,.04),0,2.2+U(-.12,.14),.15,.14,col((.20,.125,.07),.18),8),cyl(-w/2+.14+k*.285,0,2.2,2.55+U(-.1,.1),.14,.02,col((.30,.20,.11),.15),8)] for k in range(int(w/.285))]; beam((-w/2,-.17,1.5),(w/2,-.17,1.5),.1,.12,col(WOOD)); fur(-w/2,w/2,-.2,.2)
def empalizada_v(h=4): newgrp(); [ [newgrp() if k%5==0 else None,cyl(U(-.04,.04),h/2-.14-k*.285,0,2.2+U(-.12,.14),.15,.14,col((.20,.125,.07),.18),8),cyl(0,h/2-.14-k*.285,2.2,2.55+U(-.1,.1),.14,.02,col((.30,.20,.11),.15),8)] for k in range(int(h/.285))]; fur(-.2,.2,-h/2,h/2)
def muro_maz(c,w=2): newgrp(); masonry(w,2.3,plane((-w/2,-.3,0),(1,0,0),(0,0,1)),(),c,(.3,.42)); box(-w/2,w/2,-.29,1.9,0,2.3,(.012,.012,.015),0,0); newgrp(); [box(-w/2+k*.66,-w/2+(k+1)*.66-.015,-.42,.0,2.3,2.48,col(tuple(q*1.2 for q in c),.12),.01,.03) for k in range(round(w/.66))]; fur(-w/2,w/2,-.4,1.9)

# ================= PIEZAS DE BARRIO
def castillo():
    edificio('valdoc',15.0,8.2,'castillo',1,3.3); c=(.29,.29,.29); i=len(F); z=3.4; x0,x1,y0,y1=-3.1,3.1,3.2,7.4; h=2.5
    newgrp(); box(x0+.03,x1-.03,y0+.03,y1-.03,z,z+h,tuple(q*.45 for q in c)); hs=[(q-.3,q+.3,.75,1.75) for q in(1.3,3.1,4.9)]; [masonry(L,h,M,H,c,(.28,.4)) for L,M,H in((6.2,plane((x0,y0,z),(1,0,0),(0,0,1)),hs),(4.2,plane((x1,y0,z),(0,1,0),(0,0,1)),()),(4.2,plane((x0,y1,z),(0,-1,0),(0,0,1)),()))]
    for q in(1.3,3.1,4.9): newgrp(); a=x0+q; box(a-.3,a+.3,y0-.04,y0+.02,z+.75,z+1.75,(1,.52,.17),0,.005); LUZ.append((a,y0-.7,z+1.2,2.8,(1,.5,.18))); [beam((a+k*.33,y0-.12,z+.7),(a+k*.33,y0-.12,z+1.8),.09,.12,col(WOOD)) for k in(-1,1)]; [beam((a-.4,y0-.12,z+k),(a+.4,y0-.12,z+k),.1,.13,col(WOOD)) for k in(.72,1.79)]; beam((a,y0-.09,z+.75),(a,y0-.09,z+1.75),.045,.05,DWOOD)
    techo(EST['valdob'],x0,x1,y0,y1,z+h,2.1); newgrp(); beam((0,y0-.3,z+h+2.1),(0,y0-.3,z+h+4.0),.08,.08,col(WOOD)); prism([(0,0),(1.25,.12),(1.05,.38),(1.25,.72),(0,.78)],0,.05,(.40,.05,.045),plane((.04,y0-.3,z+h+3.1),(1,0,0),(0,0,1)),.0); RO.append((i,len(F)))
    for s in(-1,1): _mov(lambda:torre_(c,1.35,5.0,(.24,.055,.05)),s*7.7,.1)
    newgrp(); [ (box(s*3.6-.55,s*3.6+.55,-.28,-.22,1.0,2.9,(.34,.05,.05),0,.01),box(s*3.6-.13,s*3.6+.13,-.31,-.28,1.7,2.25,ORO,0,.02),beam((s*3.6-.7,-.26,2.94),(s*3.6+.7,-.26,2.94),.07,.07,col(WOOD))) for s in(-1,1)]
def molino():
    edificio('valdoria',6.2,4.6,'casa'); X,Y,Z,r=4.35,1.7,1.0,1.62; newgrp(); beam((3.0,Y,Z),(5.2,Y,Z),.2,.2,col(DWOOD))
    for q in(-.34,.34):
        newgrp()
        for k in range(12): a,b=k*math.pi/6,(k+1)*math.pi/6; beam((X+r*math.cos(a),Y+q,Z+r*math.sin(a)),(X+r*math.cos(b),Y+q,Z+r*math.sin(b)),.13,.10,col(WOOD))
        [beam((X-r*math.cos(k*math.pi/4),Y+q,Z-r*math.sin(k*math.pi/4)),(X+r*math.cos(k*math.pi/4),Y+q,Z+r*math.sin(k*math.pi/4)),.09,.09,col(DWOOD)) for k in range(4)]
    newgrp(); [beam((X+(r+.06)*math.cos(k*math.pi/6),Y-.42,Z+(r+.06)*math.sin(k*math.pi/6)),(X+(r+.06)*math.cos(k*math.pi/6),Y+.42,Z+(r+.06)*math.sin(k*math.pi/6)),.22,.07,col(PLK)) for k in range(12)]
    fur(3.2,5.6,1.1,2.3)
def reloj():
    c=(.29,.285,.27); a=1.35; H=6.4; newgrp(); box(-a+.02,a-.02,-a+.02,a-.02,0,H-.02,tuple(q*.45 for q in c)); [masonry(2*a,H,plane(o,x,(0,0,1)),(),c,(.28,.4),.08) for o,x in(((-a,-a,0),(1,0,0)),((a,-a,0),(0,1,0)),((-a,a,0),(0,-1,0)))]; newgrp(); [box(-a-.14,a+.14,-a-.14,a+.14,z,z+.18,col(tuple(q*1.15 for q in c)),.01,.03) for z in(3.0,H)]
    newgrp(); M=plane((0,-a-.06,4.55),(1,0,0),(0,0,1)); P_=lambda r,n=24:[(r*math.cos(k*6.283/n),r*math.sin(k*6.283/n)) for k in range(n)]; prism(P_(.98),0,.10,col(WOOD),M,.02); prism(P_(.84),.10,.13,(.95,.82,.52),M,.0); [prism([(.74*math.cos(t)-.03,.74*math.sin(t)-.05),(.74*math.cos(t)+.03,.74*math.sin(t)-.05),(.74*math.cos(t)+.03,.74*math.sin(t)+.05),(.74*math.cos(t)-.03,.74*math.sin(t)+.05)],.13,.16,IRON,M,.0) for t in[k*6.283/12 for k in range(12)]]; beam((0,-a-.24,4.55),(.0,-a-.24,5.15),.06,.04,IRON); beam((0,-a-.24,4.55),(-.36,-a-.24,4.72),.07,.04,IRON); LUZ.append((0,-a-.9,4.6,4.5,(1,.72,.35)))
    newgrp(); [beam((s*1.12,t*1.12,H+.15),(s*1.12,t*1.12,H+1.5),.18,.18,col(WOOD)) for s in(-1,1) for t in(-1,1)]; cyl(0,0,H+.62,H+1.2,.42,.22,(.45,.33,.12),14); cyl(0,0,H+1.2,H+1.3,.22,.06,(.45,.33,.12),14)
    n=6; B,T,Z0,Z1=1.78,.04,H+1.42,H+4.1; f=lambda k:(B+(T-B)*k/n,Z0+(Z1-Z0)*k/n)
    for ax,ay in((0,-1),(1,0),(-1,0),(0,1)):
        newgrp(); q=lambda u,r,z:Vector((-ay*u+ax*r,ax*u+ay*r,z))
        for k in range(n):
            (r0,z0),(r1,z1)=f(k),f(k+1); m=max(1,round(r0*2/.42))
            for e in range(m): a,b=-1+2*e/m,-1+2*(e+1)/m; add([q(a*r0*1.03,r0*1.03,z0-.03),q(b*r0*1.03,r0*1.03,z0-.03),q(b*r1,r1,z1),q(a*r1,r1,z1)],[(0,1,2,3)],col(SLATE,.2),R())
    cyl(0,0,H+4.0,H+4.7,.05,.02,ORO,7); fur(-a,a,-a,a)
def forja():
    newgrp(); [beam((x,y,0),(x,y,h),.18,.18,col(WOOD)) for x in(-2.1,2.1) for y,h in((1.6,2.55),(3.0,3.1))]; beam((-2.3,1.6,2.55),(2.3,1.6,2.55),.18,.18,col(WOOD)); newgrp(); shingles(4.8,2.1,plane((-2.4,1.3,2.52),(1,0,0),(0,.95,.31)),SLATE,.27,.05)
    newgrp(); box(-1.9,-.5,1.7,2.6,0,.85,col(STONE2),.02,.04); masonry(1.4,.85,plane((-1.9,1.68,0),(1,0,0),(0,0,1)),(),STONE2,(.2,.3)); box(-1.75,-.65,1.85,2.45,.85,.93,(1,.30,.05),0,.01); [cyl(-1.65+k*.13,2.0+U(-.1,.35),.90,1.0+U(0,.05),.07,.04,(.03,.028,.03) if k%2 else (1,.42,.08),6) for k in range(8)]; newgrp(); box(-1.7,-.7,2.55,3.0,.8,3.9,col(STONE2),0,.03); masonry(1.0,3.1,plane((-1.7,2.54,.8),(1,0,0),(0,0,1)),(),STONE2,(.2,.3)); LUZ.append((-1.2,1.2,1.5,7.5,(1,.40,.10)))
    newgrp(); cyl(.35,.75,0,.52,.27,.25,col(DWOOD),10); newgrp(); box(.08,.62,.62,.88,.52,.62,IRON,0,.02); box(.0,.75,.58,.92,.66,.82,IRON,0,.03); cyl(0,0,0,.34,.11,.01,IRON,8,Matrix.Translation((.0,.75,.74))@Matrix.Rotation(-math.pi/2,4,'Y')); newgrp(); barrel(1.5,.95,.85); [beam((1.42+k*.09,.95,.3),(1.36+k*.13,1.0,1.35),.05,.03,IRON) for k in range(3)]; newgrp(); box(1.0,2.0,2.3,2.8,.72,.8,col(PLK),0,.02); [beam((x,y,0),(x,y,.72),.09,.09,col(WOOD)) for x in(1.1,1.9) for y in(2.4,2.7)]; [box(1.1+k*.3,1.3+k*.3,2.4,2.7,.8,.86,IRON,0,.02) for k in range(3)]
    fur(-1.95,-.45,1.65,3.0); cir(.35,.75,.32); cir(1.5,.95,.32); fur(.95,2.05,2.25,2.85); [cir(x,y,.12) for x in(-2.1,2.1) for y in(1.6,3.0)]
def seto(w=2.4,v=0):
    newgrp(); n=int(w/.2); X=lambda p,q:(q,p) if v else (p,q)
    a,b=X(-w/2+.08,-.26),X(w/2-.08,.26); box(min(a[0],b[0]),max(a[0],b[0]),a[1] if a[1]<b[1] else b[1],b[1] if b[1]>a[1] else a[1],0,.72,(.03,.07,.03))
    for i in range(int(w*62)):
        p,q=U(-w/2,w/2),U(-.32,.32); top=R()<.55; z=U(.70,.86) if top else U(.08,.8); q=q if top else (-.32 if not v or R()<.6 else .32)
        x,y=X(p,q); 
        if v and not top: x,y=(U(-.32,.32),-w/2) if R()<.25 else (q,p)
        s=U(.08,.14); cc=col((.055,.135,.055),.3); add([Vector((x-s,y,z)),Vector((x,y-s*.8,z+.03)),Vector((x+s,y,z)),Vector((x,y+s*.8,z+.05)),Vector((x,y-.02,z+.10))],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],cc,R())
    fur(*((-.3,.3,-w/2,w/2) if v else (-w/2,w/2,-.3,.3)))
def flores_(cs,w=1.8,d=.9):
    newgrp(); [box(a,b,c,e,0,.16,col(STONE2,.12),.02,.03) for a,b,c,e in((-w/2,w/2,-d/2,-d/2+.12),(-w/2,w/2,d/2-.12,d/2),(-w/2,-w/2+.12,-d/2,d/2),(w/2-.12,w/2,-d/2,d/2))]; box(-w/2+.1,w/2-.1,-d/2+.1,d/2-.1,0,.10,(.055,.04,.028))
    for i in range(34):
        x,y=U(-w/2+.2,w/2-.2),U(-d/2+.2,d/2-.2); h=U(.22,.42); beam((x,y,.1),(x,y,h),.02,.02,(.07,.16,.05)); s=U(.055,.085); cc=random.choice(cs) if i%4 else (.07,.17,.06); add([Vector((x-s,y,h)),Vector((x,y-s,h)),Vector((x+s,y,h)),Vector((x,y+s,h)),Vector((x,y,h+.05))],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],col(cc,.15),R())
    fur(-w/2,w/2,-d/2,d/2)
def banco_(): newgrp(); [box(-.8,.8,-.2+k*.14,-.08+k*.14,.42,.48,col(PLK,.15),0,.015) for k in range(3)]; [box(-.8,.8,.24,.30,.62+k*.2,.77+k*.2,col(PLK,.15),0,.015) for k in range(2)]; [(box(s*.62-.06,s*.62+.06,-.18,.24,0,.42,col(IRON),0,.02),beam((s*.62,.28,.4),(s*.62,.34,1.0),.08,.06,col(IRON))) for s in(-1,1)]; fur(-.8,.8,-.2,.3)
def tended():
    newgrp(); [(beam((s*1.7,0,0),(s*1.7,0,2.0),.11,.11,col(WOOD)),beam((s*1.7,-.35,1.95),(s*1.7,.35,1.95),.08,.08,col(WOOD))) for s in(-1,1)]; beam((-1.7,-.2,1.93),(1.7,-.2,1.88),.025,.025,(.5,.46,.36)); x=-1.45
    while x<1.3: w=U(.36,.62); h=U(.55,.95); newgrp(); cc=random.choice([(.45,.42,.35),(.30,.10,.08),(.12,.18,.28),(.42,.32,.14),(.16,.22,.13)]); [prism([(x+w*k/3,1.9-h+U(-.03,.03)),(x+w*(k+1)/3,1.9-h+U(-.03,.03)),(x+w*(k+1)/3,1.9),(x+w*k/3,1.9)],U(-.02,.02),.03,col(cc,.12),plane((0,-.2,0),(1,0,0),(0,0,1)),.0) for k in range(3)]; x+=w+U(.08,.2)
    [cir(s*1.7,0,.12) for s in(-1,1)]
def huerto():
    newgrp()
    for r in range(3):
        y=-.8+r*.8; [box(-1.5+k*.5,-1.0+k*.5,y-.24,y+.24,0,.14+U(0,.03),col((.075,.05,.032),.2),.01,.06) for k in range(6)]
        for k in range(8):
            x=-1.35+k*.385; s=U(.14,.2); t=(r+0)%3; cc=((.10,.24,.07),(.16,.28,.08),(.07,.17,.07))[t]
            for a in range(6): an=a*1.047+U(0,.4); add([Vector((x,y,.14)),Vector((x+s*math.cos(an-.45),y+s*math.sin(an-.45),.22)),Vector((x+s*1.4*math.cos(an),y+s*1.4*math.sin(an),.20)),Vector((x+s*math.cos(an+.45),y+s*math.sin(an+.45),.24))],[(0,1,2,3)],col(cc,.2),R())
            if t==0: cyl(x,y,.15,.30,.11,.05,(.60,.24,.05),8)
            elif t==1: cyl(x,y,.15,.32,.13,.10,col((.24,.36,.12)),8)
    fur(-1.5,1.5,-1.05,1.05)
def lena():
    newgrp(); [beam((s*.95,0,0),(s*.95,0,1.1),.09,.09,col(WOOD)) for s in(-1,1)]
    for r in range(5):
        for k in range(8-(r%2)): x=-.80+k*.22+(r%2)*.11; q=U(.09,.11); cyl(0,0,0,.62+U(-.04,.04),q,q,col((.30,.19,.10),.2),8,Matrix.Translation((x,-.32,.12+r*.19))@Matrix.Rotation(-math.pi/2,4,'X'))
    fur(-1,1,-.35,.35)
def baranda(v=0):
    newgrp(); X=lambda p,z:(0,p,z) if v else (p,0,z); [beam(X(-2+k,-.05),X(-2+k,.95),.14,.14,col(WOOD)) for k in range(5)]; [beam(X(-2.1,z),X(2.1,z),.09,.11,col(PLK)) for z in(.5,.95)]; fur(*((-.1,.1,-2.1,2.1) if v else (-2.1,2.1,-.1,.1)))
def cartel():
    newgrp(); [beam((s*.8,0,0),(s*.8,0,1.9),.12,.12,col(WOOD)) for s in(-1,1)]; box(-.85,.85,-.04,.05,.75,1.65,col(PLK),0,.02); [prism([(0,0),(1.15,0),(1.15,.34),(0,.34)],0,.05,col(DWOOD),plane((0,-.12,2.15) if s>0 else (-1.1,-.12,1.83),(s*.0+.96,0,-.28*s),(.28*s,0,.96)),.01) for s in(1,-1)]
    for k,(x,z,w,h) in enumerate(((-.7,1.2,.42,.38),(-.15,1.1,.34,.46),(.3,1.24,.42,.34),(-.62,.82,.32,.3),(.28,.82,.38,.34))): prism([(0,0),(w,0),(w+U(-.03,.03),h),(U(-.03,.03),h)],0,.02,col((.52,.45,.32),.1),plane((x,-.05,z),(1,0,0),(0,0,1)),.0); [box(x+.06,x+w-.08,-.085,-.07,z+.08+q*.08,z+.10+q*.08,(.10,.07,.05)) for q in range(int(h/.1)-1)]
    fur(-.9,.9,-.1,.1)
def abreva(): newgrp(); [box(a,b,c,e,.12,.62,col(PLK,.15),0,.03) for a,b,c,e in((-1.0,1.0,-.42,-.32),(-1.0,1.0,.32,.42),(-1.0,-.9,-.42,.42),(.9,1.0,-.42,.42))]; box(-.92,.92,-.34,.34,.3,.5,(.05,.12,.17),0,.0); [box(s*.7-.08,s*.7+.08,-.4,.4,0,.14,col(WOOD),0,.02) for s in(-1,1)]; fur(-1,1,-.42,.42)
