def grieta(x,y,l,a,w=.075,ram=2):       # brasa entre las losas
    newgrp(); p=(x,y); an=a; pts=[p]
    for k in range(max(3,int(l/.3))): an=a+U(-.75,.75); p=(p[0]+.3*math.cos(an),p[1]+.3*math.sin(an)); pts.append(p)
    n=len(pts)-1
    for k in range(n):
        if not all(fl(int(q[0]-X0),int(Y0-q[1])) for q in(pts[k],pts[k+1])): break
        (ax,ay),(bx,by)=pts[k],pts[k+1]; d=math.hypot(bx-ax,by-ay); nx,ny=-(by-ay)/d,(bx-ax)/d; f=lambda i:w*(1-abs(2*i/n-1)**2)+.012; u,v=f(k),f(k+1)
        prism([(ax+nx*u*1.9,ay+ny*u*1.9),(ax-nx*u*1.9,ay-ny*u*1.9),(bx-nx*v*1.9,by-ny*v*1.9),(bx+nx*v*1.9,by+ny*v*1.9)],.05,.066,CARB,Matrix(),.004)
        prism([(ax+nx*u,ay+ny*u),(ax-nx*u,ay-ny*u),(bx-nx*v,by-ny*v),(bx+nx*v,by+ny*v)],.05,.076,LAVA,Matrix(),.002)
        if ram and k in(n//3,2*n//3): grieta(ax,ay,l*.35,an+random.choice((-1,1))*U(.7,1.2),w*.6,0)
NM=[0]
def lava(x0,x1,y0,y1):                    # foso de brasas con borde de piedra
    newgrp(); box(x0,x1,y0,y1,.02,.07,LAVA,0,0)
    for _ in range(int((x1-x0)*(y1-y0)*5.5)):
        newgrp(); x,y,q=U(x0+.12,x1-.12),U(y0+.12,y1-.12),U(.12,.30); n=random.choice((5,6,7)); a0=U(0,6); prism([(q*U(.75,1.1)*math.cos(a0+k*6.283/n),q*U(.6,.9)*math.sin(a0+k*6.283/n)) for k in range(n)],.06,.115+U(0,.03),col((.075,.05,.045),.25),Matrix.Translation((x,y,0)),.03)
    newgrp()
    for (a,b,yy) in((x0,x1,y0),(x0,x1,y1)):
        q=a-.18
        while q<b+.16: w=min(U(.32,.55),b+.18-q); w=max(w,.08); box(q+.01,q+w-.01,yy-.15,yy+.15,0,.24+U(-.03,.04),col(S3,.12),.01,.04); q+=w
    for xx in(x0,x1):
        q=y0+.15
        while q<y1-.17: w=min(U(.32,.55),y1-.15-q); box(xx-.15,xx+.15,q+.01,q+w-.01,0,.24+U(-.03,.04),col(S3,.12),.01,.04); q+=w
    m=max(1,round((x1-x0)/2.2))
    for k in range(m): NM[0]+=1; P['m%d'%NM[0]]=(x0+(x1-x0)*(k+.5)/m,(y0+y1)/2,.15)
    CAJ.append((round(x0-.12,2),round(x1+.12,2),round(y0-.12,2),round(y1+.12,2)))
def ceniza(x,y,s=1):
    newgrp()
    for k,(a,b) in enumerate(((1,.10),(.72,.18),(.42,.25))): prism([(a*s*U(.85,1.1)*.55*math.cos(q*.7854),a*s*U(.85,1.1)*.40*math.sin(q*.7854)) for q in range(8)],.03,b*s,col((.23,.215,.21),.1),Matrix.Translation((x,y,0)),.06*s)
    for _ in range(3): rocon(x+U(-.5,.5)*s,y+U(-.4,.4)*s,.06)
def estante(x0,x1,yf,h=1.85):             # librero quemado contra el muro norte
    newgrp(); D_=.42; W1=(.105,.062,.04); box(x0,x1,yf-.06,yf,0,h,col(CARB),0,.01)
    for x in(x0,x1): box(x-.05,x+.05,yf-D_,yf,0,h+U(-.12,.12),col(W1),0,.02)
    for k in range(4):
        z=.06+k*(h-.1)/3; box(x0,x1,yf-D_,yf,z-.03,z+.03,col(W1),0,.01)
        if k<3:
            x=x0+.09
            while x<x1-.12:
                w=U(.05,.10); newgrp()
                if random.random()<.74: hh=U(.26,.42); box(x,x+w-.008,yf-D_+.05+U(0,.05),yf-.1,z+.03,z+.03+hh,col(random.choice(((.20,.045,.035),(.10,.075,.055),(.07,.085,.12),(.16,.11,.05),CARB)),.2),0,.008)
                x+=w
    CAJ.append((round(x0-.05,2),round(x1+.05,2),round(yf-D_,2),round(yf,2)))
def estandarte(x,yf,z=1.95,l=1.45,w=.36):
    newgrp(); beam((x-w-.1,yf-.12,z),(x+w+.1,yf-.12,z),.05,.05,IRON); M=plane((x,yf-.10,z),(1,0,0),(0,0,1)); newgrp(); prism([(-w,0),(-w,-l*.82),(-w*.62,-l),(-w*.3,-l*.84),(0,-l*1.02),(w*.34,-l*.86),(w*.66,-l*.98),(w,-l*.8),(w,0)],0,.025,col(ROJO,.1),M,.008); newgrp()
    prism([(0,-l*.62),(-.13,-l*.44),(-.07,-l*.40),(-.10,-l*.22),(0,-l*.33),(.10,-l*.22),(.07,-l*.40),(.13,-l*.44)],.025,.04,ORO,M,.004)
def estatua(x,y):                          # guerrero de piedra con espada
    newgrp(); box(x-.42,x+.42,y-.38,y+.38,0,.34,col(STONE2),0,.05); c=col(S3,.06); [box(x+q*.15-.10,x+q*.15+.10,y-.12,y+.12,.34,.98,c,0,.03) for q in(-1,1)]; newgrp(); box(x-.27,x+.27,y-.17,y+.17,.98,1.55,c,0,.06); newgrp(); [box(x+q*.36-.12,x+q*.36+.12,y-.15,y+.15,1.28,1.60,c,0,.05) for q in(-1,1)]; [box(x+q*.34-.07,x+q*.34+.07,y-.26,y+.02,.98,1.30,c,0,.03) for q in(-1,1)]; newgrp(); cyl(x,y,1.55,1.86,.13,.15,c,9); cyl(x,y,1.86,1.98,.15,.05,c,9); box(x-.10,x+.10,y-.165,y-.13,1.70,1.745,(.02,.015,.015),0,.004); newgrp(); box(x-.05,x+.05,y-.33,y-.29,.36,1.12,col(STEEL),0,.01); box(x-.18,x+.18,y-.35,y-.27,1.12,1.19,col(ORO),0,.01); box(x-.03,x+.03,y-.34,y-.28,1.19,1.40,col(DWOOD),0,.01)
    CAJ.append((round(x-.40,2),round(x+.40,2),round(y-.36,2),round(y+.36,2)))
def jaula(x,y):
    newgrp(); cyl(x,y,.0,.10,.46,.46,IRON,12); cyl(x,y,1.42,1.50,.46,.40,IRON,12); [beam((x+.42*math.cos(a*.6283),y+.42*math.sin(a*.6283),.1),(x+.42*math.cos(a*.6283),y+.42*math.sin(a*.6283),1.42),.04,.04,IRON) for a in range(10)]; cyl(x,y,.72,.77,.45,.45,IRON,12); newgrp(); craneo(x+.05,y-.05,.12,1,.4); hueso(x-.1,y+.1,.12,.4,.6); hueso(x+.1,y-.2,.12,.35,2); CIR.append((round(x,2),round(y,2),.44))
def cadenas(x,yf):
    newgrp()
    for q in(-.28,.28):
        for k in range(6): box(x+q-.028,x+q+.028,yf-.10,yf-.05,1.5-k*.12,1.59-k*.12,IRON if k%2 else (.12,.12,.14),0,.01)
        cyl(x+q,yf-.10,.72,.84,.07,.07,IRON,8)
def leña(x,y): newgrp(); [beam((x-.42+U(-.05,.05),y+k*.13-.2,.09),(x+.42+U(-.05,.05),y+k*.13-.2+U(-.05,.05),.09),.12,.12,col(CARB,.25)) for k in range(4)]
# --- llegada (noroeste)
sx=X0+1+3.5; sy=YT(2); newgrp()
for k in range(5): box(sx-.82,sx+.82,sy-1.05+k*.26,sy+.30,.0,.15*(k+1),col(STONE2,.07),0,.025)
newgrp(); box(sx-.82,sx+.82,sy+.02,sy+.04,.7,1.85,(.12,.42,.97),0,0)
for s in(-1,1): newgrp(); box(sx+s*1.0-.14,sx+s*1.0+.14,sy-.20,sy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(sx-1.22,sx+1.22,sy-.24,sy+.02,1.95,2.2,col(STONE2),0,.04); P['sal']=(sx,sy-1.35,0); CAJ.append((round(sx-.98,2),round(sx+.98,2),round(sy-1.05,2),round(sy+.5,2)))
antor(X0+2.0,YT(2),'ta'); antor(X0+7.2,YT(2),'tb'); bras(X0+1.7,yk(7),'ba'); columna(X0+7.3,yk(7)+.1,rota=True); pila(X0+1.7,yk(3)-.1,.8,4); vela(X0+6.7,yk(3)-.3,'va'); grieta(X0+3.6,yk(6)+.2,2.6,-.5); ceniza(X0+6.6,yk(8)+.3,.9); escom(X0+2.4,yk(5),6,.4)
# --- galeria de los caidos (norte)
for q in(12.0,15.2,20.6,23.8): estatua(X0+q,yk(1)-.05)
for q in(13.6,22.2): estandarte(X0+q,YT(1))
antor(X0+10.7,YT(1),'tc'); antor(X0+18.0,YT(1),'td'); antor(X0+25.3,YT(1),'te'); estandarte(X0+16.6,YT(1)); estandarte(X0+19.3,YT(1))
lava(X0+13.0,X0+17.0,YT(6)-.1,YT(4)-.1); lava(X0+21.0,X0+24.4,YT(6)-.1,YT(4)-.1); grieta(X0+17.6,yk(5),1.9,.5); grieta(X0+11,yk(6),2,-.1); ceniza(X0+25.2,yk(3),.9); pila(X0+25.2,yk(7)+.1,.8,4); jaula(X0+10.8,yk(7)+.15) if False else None; bras(X0+19.6,yk(6)+.1,'bb')
# --- pozo de brasas (oeste)
lava(X0+3.2,X0+7.4,YT(17)-.1,YT(14)-.4); grieta(X0+2.8,yk(18),2.4,.1); grieta(X0+8.0,yk(14),1.7,1.2); antor(X0+2.0,YT(12),'tf'); antor(X0+7.6,YT(12),'tg'); cadenas(X0+6.2,YT(12)); jaula(X0+1.75,yk(13)-.2); jaula(X0+9.1,yk(18)+.1); sarco(X0+1.7,yk(18)+.1,0); pila(X0+9.2,yk(12)-.1,.8,4); leña(X0+5.4,yk(18)+.0); ceniza(X0+3.0,yk(19)+.3,.9); escom(X0+7.7,yk(18),6,.4)
# --- biblioteca quemada (este)
estante(X0+13.4,X0+15.2,YT(11)); estante(X0+15.5,X0+17.3,YT(11)); estante(X0+20.4,X0+22.2,YT(11)); estante(X0+22.5,X0+24.3,YT(11)); antor(X0+25.3,YT(11),'th'); antor(X0+17.65,YT(11),'ti') if False else None
newgrp()
for tx_,ty_ in((X0+16.0,yk(15)+.2),(X0+22.4,yk(14))):
    newgrp(); box(tx_-.9,tx_+.9,ty_-.45,ty_+.45,.62,.72,col((.13,.08,.05)),.01,.03); [box(tx_+a*.78-.06,tx_+a*.78+.06,ty_+b*.34-.06,ty_+b*.34+.06,0,.62,col(CARB),0,.01) for a in(-1,1) for b in(-1,1)]; CAJ.append((round(tx_-.88,2),round(tx_+.88,2),round(ty_-.43,2),round(ty_+.43,2)))
    for k in range(5): newgrp(); M=Matrix.Translation((tx_+U(-.7,.7),ty_+U(-.3,.3),.72))@Matrix.Rotation(U(0,3),4,'Z'); box(-.13,.13,-.09,.09,0,.05,col(random.choice(((.22,.05,.04),(.09,.10,.14),(.18,.12,.055)))),0,.008,M); box(-.12,.12,-.085,.085,.05,.058,(.45,.40,.30),0,.002,M) if k%2 else None
vela(X0+16.5,yk(15)+.3,'vb',.72); vela(X0+21.9,yk(14)+.1,'vc',.72); bras(X0+13.7,yk(17)+.1,'bc'); columna(X0+19.7,yk(16),rota=True); grieta(X0+18.4,yk(13),2.6,-.9); grieta(X0+21.2,yk(16),2.2,.2); ceniza(X0+14.6,yk(12)-.2,.8); ceniza(X0+24.7,yk(15),1.0); pila(X0+25.2,yk(13),.8,3); escom(X0+21.5,yk(17)+.2,7,.5)
for _ in range(16): newgrp(); M=Matrix.Translation((X0+U(13.5,25),yk(12)-U(.1,4.4),.05))@Matrix.Rotation(U(0,3),4,'Z'); box(-.12,.12,-.085,.085,0,.045,col(random.choice(((.20,.05,.04),(.08,.09,.13),(.16,.11,.05),CARB))),0,.008,M)
# --- cripta del tesoro (suroeste)
cofre(X0+2.6,YT(24)-.55); CAJ.append((round(X0+2.2,2),round(X0+3.0,2),round(YT(24)-.8,2),round(YT(24),2))); vela(X0+1.6,YT(24)-.35,'vd'); vela(X0+3.7,YT(24)-.35,'ve'); newgrp()
for _ in range(46): a=U(0,6.28); d=abs(random.gauss(0,.5)); cyl(X0+2.6+math.cos(a)*d*1.0,YT(24)-1.15+math.sin(a)*d*.35,.07,.09,.045,.045,col((.72,.50,.13),.15),7)
alfo(X0+1.6,X0+3.8,YT(26)-.6,YT(25)-.35,(.17,.035,.04)); columna(X0+1.7,yk(29)); sarco(X0+3.7,yk(29)-.1,1) if False else None; pila(X0+4.2,yk(30)+.1,.8,4); bras(X0+4.25,yk(25)-.2,'bd')
# --- osario (sureste)
sarco(X0+22.9,yk(23)-.3,1); antor(X0+22.7,YT(22),'tj'); pila(X0+25.1,yk(25),1.0,6); pila(X0+22.8,yk(30)+.1,1.0,6); grieta(X0+23.6,yk(26),2.3,-1.2); columna(X0+25.1,yk(29)+.2,rota=True); vela(X0+25.3,yk(27)+.2,'vf'); ceniza(X0+23.2,yk(25)-.1,.8); jaula(X0+25.0,yk(23)-.1) if False else None
# --- trono del senor de las cenizas (sur)
tx,ty=X0+13.5,YT(23); alfo(tx-1.0,tx+1.0,YT(33)+.35,ty-1.9,ROJO); newgrp(); box(tx-1.9,tx+1.9,ty-1.55,ty,0,.18,col(STONE2,.05),0,.03); newgrp(); box(tx-1.5,tx+1.5,ty-1.25,ty,.18,.36,col(S3,.05),0,.03)
newgrp(); box(tx-.62,tx+.62,ty-.95,ty-.1,.36,.82,col(CARB),0,.05); box(tx-.62,tx+.62,ty-.30,ty-.06,.82,2.15,col(CARB),0,.05); [box(tx+s*.62-.13,tx+s*.62+.13,ty-1.0,ty-.1,.36,1.15,col(S4),0,.04) for s in(-1,1)]
for k in range(-3,4): newgrp(); prism([(-.09,0),(.09,0),(k*.05,.85-.13*abs(k))],-.07,.07,col((.10,.085,.085)),plane((tx+k*.19,ty-.18,2.12),(1,0,0),(0,0,1)),.015)
newgrp(); craneo(tx,ty-.33,1.62,1.7); [craneo(tx+s*.62,ty-1.0,1.15,.95) for s in(-1,1)]; box(tx-.07,tx+.07,ty-.32,ty-.30,.95,1.55,LAVA,0,.004)
CAJ.append((round(tx-.8,2),round(tx+.8,2),round(ty-1.05,2),round(ty,2))); estandarte(X0+11.0,YT(23)); estandarte(X0+16.0,YT(23))
cx_,cy_=tx,YT(28)+.25; newgrp()
for R0,R1 in((1.72,1.83),(1.26,1.33)):
    for k in range(28): a,b=k*6.2832/28+.02,(k+1)*6.2832/28-.02; prism([(R0*math.cos(a),R0*math.sin(a)),(R1*math.cos(a),R1*math.sin(a)),(R1*math.cos(b),R1*math.sin(b)),(R0*math.cos(b),R0*math.sin(b))],.062,.088,LAVA,Matrix.Translation((cx_,cy_,0)),.002)
for k in range(8):
    a=k*math.pi/4+.39; M=Matrix.Translation((cx_+1.525*math.cos(a),cy_+1.525*math.sin(a),0))@Matrix.Rotation(a-1.57,4,'Z'); [box(p,q,s_,t_,.062,.088,LAVA,0,.002,M) for p,q,s_,t_ in (((-.10,-.07,-.12,.12),(-.10,.08,.09,.12),(-.02,.01,-.12,.05)),((-.015,.015,-.12,.12),(-.09,.09,-.015,.015)),((-.09,-.06,-.12,.12),(.06,.09,-.12,.12),(-.09,.09,-.02,.01)))[k%3]]
for k in range(4): a=k*math.pi/2+.785; M=Matrix.Translation((cx_,cy_,0))@Matrix.Rotation(a,4,'Z'); prism([(.30,-.05),(1.10,0),(.30,.05)],.062,.088,LAVA,M,.002)
cyl(cx_,cy_,.062,.088,.17,.17,LAVA,8)
lava(X0+7.5,X0+10.0,YT(32)-.6,YT(30)-.1); lava(X0+17.0,X0+19.5,YT(32)-.6,YT(30)-.1)
for a in(10.6,16.4):
    for b in(25,30): columna(X0+a,yk(b)+.1,2.7)
bras(X0+11.4,yk(23)-.2,'be'); bras(X0+15.6,yk(23)-.2,'bf'); bras(X0+7.7,yk(25)+.1,'bg'); bras(X0+19.3,yk(25)+.1,'bh'); grieta(X0+11.4,yk(28),2.2,3.0); grieta(X0+15.6,yk(28),2.2,.2); grieta(X0+13.4,yk(31)+.3,1.6,-2.2); ceniza(X0+12.0,yk(32)+.2,1.0); pila(X0+15.6,yk(32)+.2,.9,5); escom(X0+8.4,yk(28),6,.4)
# pasillos
vela(X0+3.25,yk(10),'vg'); vela(X0+18.25,yk(9),'vh'); vela(X0+9.75,yk(21),'vi'); vela(X0+17.2,yk(20),'vj'); vela(X0+25.75,yk(20),'vk') if False else None; grieta(X0+10.3,yk(14)-.4,2.0,.0); hueso(X0+24.4,yk(19),.03,.4,.5); craneo(X0+24.6,yk(20),.03,1,.4); vela(X0+24.2,yk(18)+.1,'vl')
newgrp()
for _ in range(260):          # pavesas y piedritas
    i,q=random.randrange(NC),random.randrange(NR)
    if not fl(i,q): continue
    x,y=X_(i)+U(.1,.9),YT(q)-U(.1,.9); rocon(x,y,U(.02,.045)) if random.random()<.8 else box(x-.018,x+.018,y-.018,y+.018,.05,.085,LAVA,0,.003)
