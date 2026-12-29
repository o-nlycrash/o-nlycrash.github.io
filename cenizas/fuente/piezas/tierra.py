# ================= TIERRAS NUEVAS (v177): cerezos, setas gigantes, baobabs, bambu, coral, cristal gigante
def petalos(n,r,c=((.62,.24,.34),(.74,.38,.46),(.50,.16,.27))):
    newgrp()
    for _ in range(n):
        a=U(0,6.283); d=r*math.sqrt(R()); x,y=math.cos(a)*d,math.sin(a)*d*.8; k=U(.035,.07); q=U(0,6); cyl(x,y,.01,.03,k,k*.8,c[int(U(0,2.99))],5)
def cerezo(s=1,c=(.50,.17,.27),lado=1):
    t=(.13,.075,.065); tronco(0,0,1.6*s,.17*s,t); [beam((0,0,z0*s),(a*s,b*s,z*s),.13*s,.12*s,col(t,.15)) for z0,a,b,z in((1.0,-.9*lado,.05,1.9),(1.3,.85*lado,-.05,2.1),(1.5,.1,.2,2.6))]
    for a,b,z,r in((-1.15*lado,.05,2.1,.80),(1.05*lado,-.05,2.25,.86),(-.35*lado,-.4,2.0,.66),(.15*lado,.3,2.75,.90),(.5*lado,-.45,1.95,.60),(-.6*lado,.3,2.65,.70)): copa(a*s,b*s,z*s,r*s,tuple(min(1,q*U(.85,1.28)) for q in c),11,.14)
    petalos(46,1.5*s); cir(0,0,.30*s)
def setag(s=1,c=(.08,.24,.36),pn=(.35,.85,.95),luz=(.2,.65,.85),dob=.2):
    pal=(.42,.38,.32); newgrp(); H=2.5*s; P=[Vector((dob*math.sin(k/6*3)*s*.6,0,H*k/6)) for k in range(7)]; tub(P,[(.36-.03*k)*s if k<5 else .24*s for k in range(7)],col(pal,.08),14)
    ox=P[-1].x; newgrp(); cyl(ox,0,H*.70,H*.75,.42*s,.30*s,tuple(q*.8 for q in pal),16)
    r=1.35*s; cc=col(c,.06); newgrp(); an=((-.30,1.0),(-.12,1.05),(.12,.96),(.34,.76),(.52,.46),(.62,.10)); [cyl(ox,0,H+an[k][0]*r,H+an[k+1][0]*r,r*an[k][1],r*an[k+1][1],cc,20) for k in range(5)]
    newgrp(); cyl(ox,0,H-.36*r,H-.29*r,r*.78,r*.98,tuple(min(1,q*1.5) for q in pal),20)
    newgrp()
    for a,z,k in((-1.2,.05,.15),(-2.0,.22,.12),(-.6,.26,.10),(-1.6,.42,.11),(.3,.12,.12),(-2.8,.10,.13),(-1.05,.36,.08)):
        q=np.interp(z,[-.12,.12,.34,.52],[1.05,.96,.76,.46]); ball(ox+math.cos(a)*r*q,math.sin(a)*r*q,H+z*r,k*s,pn,(1,1,.75),10,7)
    for x,y,k in((-.75,-.45,.34),(.80,-.35,.26)): newgrp(); cyl(x*s,y*s,0,1.0*k*s*1.6,.10*s*k*2,.08*s*k*2,pal,9); newgrp(); [cyl(x*s,y*s,(1.6*k+a*k)*s,(1.6*k+b*k)*s,p*k*s,q*k*s,cc,14) for a,b,p,q in((-.12,.18,1.1,1.0),(.18,.42,1.0,.55),(.42,.52,.55,.1))]
    LUZ.append((ox,-1.0*s,1.5*s,4.4*s,luz)); cir(0,0,.40*s)
def baobab(s=1,c=(.10,.15,.05)):
    t=(.26,.18,.12); newgrp(); H=3.0*s; tub([Vector((0,0,H*k/6)) for k in range(7)],[q*s for q in(.86,.80,.78,.76,.68,.52,.40)],col(t,.10),16)
    for i in range(6): a=i*1.047+.3; beam((math.cos(a)*1.15*s,math.sin(a)*.95*s,.02),(math.cos(a)*.62*s,math.sin(a)*.55*s,.55*s),.30*s,.26*s,col(t,.12))
    B=((-1.5,.1,3.7),(1.5,0,3.8),(-.75,-.5,3.9),(.8,.45,4.1),(0,.1,4.3),(.55,-.55,3.6)); newgrp()
    for x,y,z in B: beam((x*.22*s,y*.2*s,H*.88),(x*s,y*s,z*s),.24*s,.14*s,col(t,.12))
    for x,y,z in B: copa(x*s,y*s,(z+.12)*s,U(.58,.74)*s,tuple(q*U(.9,1.2) for q in c),10)
    cir(0,0,.86*s)
def bambu(s=1,n=11,c=(.17,.27,.08)):
    for i in range(n):
        x,y=U(-.75,.75)*s,U(-.42,.42)*s; h=U(2.6,4.1)*s; la=x*.22+U(-.12,.12); newgrp(); m=7; g=U(.75,1.2); k=col(tuple(q*g for q in c),.08); q=lambda t:Vector((x+la*t*t,y,h*t))
        for j in range(m): beam(q(j/m),q((j+.93)/m),.105*s,.10*s,k,.4); 
        newgrp(); [cyl(q(j/m).x,y,q(j/m).z-.02,q(j/m).z+.03,.075*s,.075*s,tuple(e*.6 for e in c),7) for j in range(1,m)]; p=R()
        for j in range(9):
            o=q(U(.55,1)); a=U(0,6.283); L=U(.35,.6)*s; d=Vector((math.cos(a),math.sin(a)*.8,-.35))*L; l=Vector((-math.sin(a),math.cos(a),0))*.07*s; add([o,o+d*.45+l,o+d,o+d*.45-l],[(0,1,2,3)],col((.12,.24,.07),.2),p)
    fur(-.62*s,.62*s,-.34*s,.34*s)
def coral(s=1,c=(.62,.14,.10),luz=(1,.35,.22),n=6):
    def rama(o,d,L,r,k):
        e=o+d*L; tub([o,o.lerp(e,.5)+Vector((U(-.05,.05),U(-.05,.05),0))*L,e],[r,r*.86,r*.74],col(c,.10),8)
        if k==0: ball(e.x,e.y,e.z,r*.95,tuple(min(1,q*1.7+.10) for q in c),(1,1,1),8,6); return
        for a in(-1,1): t=U(.35,.65)*a; v=Vector((d.x*math.cos(t)-d.z*math.sin(t)*.9,d.y+U(-.25,.25),d.z*math.cos(t)+d.x*math.sin(t)*.9)).normalized(); rama(e,v,L*U(.62,.8),r*.72,k-1)
    for i in range(n): newgrp(); x=(i-(n-1)/2)*.24*s; rama(Vector((x,U(-.2,.2)*s,0)),Vector((x*.5/s,U(-.15,.15),1)).normalized(),U(.55,.8)*s,.115*s,2)
    newgrp(); [ball(U(-.7,.7)*s,U(-.35,.25)*s,.08*s,U(.14,.24)*s,col((.30,.27,.24),.1),(1.2,1,.6),9,6) for _ in range(6)]; LUZ.append((0,-.5*s,.8*s,2.6*s,luz)); fur(-.62*s,.62*s,-.26*s,.26*s)
def tubos_c(s=1,c=(.34,.12,.46)):
    for i in range(8): newgrp(); x,y=U(-.6,.6)*s,U(-.35,.3)*s; h=U(.5,1.5)*s; r=U(.11,.19)*s; cyl(x,y,0,h,r*.8,r,col(c,.12),12); newgrp(); cyl(x,y,h-.02,h+.05,r*1.22,r*1.1,tuple(min(1,q*1.6+.06) for q in c),12); cyl(x,y,h+.045,h+.055,r*.75,r*.75,(.03,.02,.04),10)
    LUZ.append((0,-.4*s,.9*s,2.2*s,(.7,.3,1))); fur(-.6*s,.6*s,-.3*s,.3*s)
def termita(s=1):
    c=(.34,.17,.09); [ (newgrp(),tub([Vector((x,y,0)),Vector((x+.05,y,h*.4)),Vector((x-.03,y,h*.8)),Vector((x,y,h))],[r,r*.8,r*.5,r*.12],col(c,.12),9)) for x,y,h,r in((0,0,2.1*s,.46*s),(-.5*s,-.1,1.3*s,.32*s),(.48*s,.05,1.5*s,.34*s),(.2*s,-.35*s,.8*s,.24*s))]; fur(-.72*s,.72*s,-.34*s,.34*s)
for i in range(3): pz(f'cerezo{i}',lambda i=i:cerezo((1.15,.95,1.3)[i],((.62,.17,.20),(.74,.30,.32),(.54,.10,.17))[i],(1,-1,1)[i]))
pz('petalos',lambda:petalos(70,1.3))
pz('setag0',lambda:setag(1.0)); pz('setag1',lambda:setag(1.35,(.34,.10,.30),(.95,.55,.85),(.80,.28,.75),-.25)); pz('setag2',lambda:setag(.78,(.44,.20,.05),(1,.80,.40),(1,.58,.2),.3))
pz('baobab0',lambda:baobab(1,(.11,.20,.045))); pz('baobab1',lambda:baobab(1.25,(.17,.21,.04)))
pz('bambu0',lambda:bambu(1)); pz('bambu1',lambda:bambu(.82,8,(.23,.27,.07)))
pz('coral0',lambda:coral(1)); pz('coral1',lambda:coral(1.3,(.62,.30,.06),(1,.6,.2),5)); pz('coral2',lambda:tubos_c(1.1))
pz('termita',lambda:termita())
pz('crig0',lambda:cristales(2.3,(.30,.75,.95),(.35,.75,1))); pz('crig1',lambda:cristales(2.7,(.80,.45,.95),(.8,.45,1)))
def florsil(c,n=26,r=.95):
    newgrp()
    for i in range(n):
        a=U(0,6.283); d=r*math.sqrt(R()); x,y=math.cos(a)*d,math.sin(a)*d*.62; h=U(.14,.42); beam((x,y,0),(x+U(-.05,.05),y,h),.022,.022,col((.09,.20,.07),.2)); k=U(.055,.10); q=c[int(U(0,len(c)-.01))]; cyl(x,y,h-.01,h+.035,k*.55,k*1.15,col(q,.10),6); cyl(x,y,h+.03,h+.06,k*.42,k*.30,(.80,.62,.14),6)
        if i%2: p=R(); add([Vector((x-.03,y,0)),Vector((x+.03,y,0)),Vector((x+U(-.16,.16),y-.05,h*.8))],[(0,1,2)],col((.08,.19,.06),.2),p)
def florg(s,c,cen=(.85,.60,.14),luz=(1,.6,.3),np_=8,dob=.35):
    H=2.3*s; P=[Vector((dob*s*math.sin(k/6*2.6),0,H*k/6)) for k in range(7)]; newgrp(); tub(P,[(.13-.008*k)*s for k in range(7)],col((.10,.24,.08),.1),9)
    for z,l in((.28,1),(.45,-1),(.16,-1)): newgrp(); o=Vector((dob*s*math.sin(z*2.6),0,H*z)); p=R(); add([o,o+Vector((l*.35*s,-.22*s,.20*s)),o+Vector((l*.95*s,-.10*s,.06*s)),o+Vector((l*.38*s,.16*s,.16*s))],[(0,1,2,3)],col((.09,.23,.08),.12),p)
    o=P[-1]; M=Matrix.Translation(o)@Matrix.Rotation(math.radians(38),4,'X')
    for capa,(r0,l,up,g) in enumerate(((.20,.92,.10,.82),(.14,.66,.26,1.12))):
        newgrp()
        for i in range(np_):
            a=(i+capa*.5)*6.283/np_; e=Vector((math.cos(a),math.sin(a),0)); t=Vector((-math.sin(a),math.cos(a),0)); q=lambda u,w,h:M@((e*(r0+l*u)+t*w*l)*s+Vector((0,0,(h+up*u)*s))); p=R(); cc=col(tuple(min(1,v*g) for v in c),.10)
            add([q(0,-.10,0),q(.45,-.27,.10),q(1,0,.02),q(.45,.27,.10),q(0,.10,0),q(.5,0,.16)],[(0,1,5),(1,2,5),(2,3,5),(3,4,5),(4,0,5)],cc,p); add([q(0,-.10,-.03),q(.45,-.27,.06),q(1,0,-.01),q(.45,.27,.06),q(0,.10,-.03)],[(4,3,2,1,0)],tuple(v*.6 for v in cc),p)
    newgrp(); cyl(0,0,.02*s,.24*s,.26*s,.18*s,cen,14,M); LUZ.append((o.x,-.8*s,H*.7,3.0*s,luz)); cir(0,0,.22*s)
pz('florsil0',lambda:florsil([(.80,.66,.14),(.75,.72,.62)])); pz('florsil1',lambda:florsil([(.26,.26,.72),(.52,.24,.66)])); pz('florsil2',lambda:florsil([(.74,.13,.12),(.80,.34,.40)]))
pz('florg0',lambda:florg(1.0,(.72,.12,.22))); pz('florg1',lambda:florg(1.3,(.80,.44,.08),(.40,.16,.07),(1,.7,.3),10,-.3)); pz('florg2',lambda:florg(.85,(.42,.20,.72),(.90,.74,.22),(.7,.5,1),7,.25))
