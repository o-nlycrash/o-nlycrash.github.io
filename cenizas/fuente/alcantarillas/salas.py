random.seed(77)
yk=lambda r:Y0-r-.5; xk=lambda i:X0+i+.5; CI=(.10,.62,.98); VERDE=(.05,.17,.11)
# ---------- agua, sillares de la orilla y bordes
newgrp(); _i0=len(F)
for r in range(NR):
    for i in range(NC):
        if ag(i,r): x,y=X_(i),YT(r); add([Vector((x,y-1,ZA)),Vector((x+1,y-1,ZA)),Vector((x+1,y,ZA)),Vector((x,y,ZA))],[(0,1,2,3)],(.012,.055,.046),.5)
AGUA.append((_i0,len(F)))
tierra=lambda i,r: fl(i,r) and not ag(i,r)
def corre(cond,n):                      # tramos seguidos
    i=0
    while i<n:
        if cond(i):
            j=i
            while j<n and cond(j): j+=1
            yield i,j; i=j
        else: i+=1
for r in range(NR):
    for a,b in corre(lambda i: ag(i,r) and not ag(i,r-1),NC):       # pared norte del canal (la que se ve)
        newgrp(); masonry(b-a,.62,plane((X_(a),YT(r)+.02,-.62),(1,0,0),(0,0,1)),(),(.10,.135,.115),(.18,.24),.07)
        newgrp(); q=X_(a)
        while q<X_(b)-.03: w=min(U(.45,.8),X_(b)-q); box(q+.01,q+w-.01,YT(r)-.05,YT(r)+.24,-.02,.11+U(0,.025),col(S3,.12),0,.03); q+=w
    for a,b in corre(lambda i: ag(i,r) and not ag(i,r+1),NC):
        newgrp(); q=X_(a)
        while q<X_(b)-.03: w=min(U(.45,.8),X_(b)-q); box(q+.01,q+w-.01,YT(r+1)-.24,YT(r+1)+.05,-.62,.11+U(0,.025),col(S3,.12),0,.03); q+=w
for i in range(NC):
    for s in(-1,1):
        for a,b in corre(lambda r: ag(i,r) and not ag(i+s,r),NR):
            newgrp(); x=X_(i)+(1 if s>0 else 0); q=YT(b)
            while q<YT(a)-.03: w=min(U(.45,.8),YT(a)-q); box(x-(.05 if s>0 else .24),x+(.24 if s>0 else .05),q+.01,q+w-.01,-.62,.11+U(0,.025),col(S3,.12),0,.03); q+=w
def puente(a,b,c,d):
    x0,x1,y1,y0=X_(a)+.05,X_(b+1)-.05,YT(c)+.22,YT(d+1)-.22; newgrp(); [box(x-.08,x+.08,y0,y1,-.12,.05,col(DWOOD),0,.02) for x in(x0+.25,(x0+x1)/2,x1-.25)]
    y=y0
    while y<y1-.05: w=min(U(.20,.28),y1-y); newgrp(); box(x0+U(-.06,.05),x1+U(-.05,.06),y+.012,y+w-.012,.05,.115+U(0,.02),col((.19,.115,.065),.2),.008,.015); y+=w
    for x in(x0-.02,x1+.02):
        newgrp(); [box(x-.055,x+.055,y-.055,y+.055,-.5,.62,col(DWOOD),0,.015) for y in(y0+.12,y1-.12)]; beam((x,y0+.12,.52),(x,y1-.12,.52),.05,.05,col((.36,.28,.16)))
    for x in(x0-.02,x1+.02): CAJ.append((round(x-.07,2),round(x+.07,2),round(YT(d+1),2),round(YT(c),2),1))
for q in PUEN: puente(*q)
# ---------- piezas
def musgo(x,y,s=1):
    newgrp()
    for _ in range(int(7*s)): a,d,q=U(0,6.28),U(0,.45)*s,U(.06,.17); xx,yy=x+math.cos(a)*d,y+math.sin(a)*d*.7; n=7; prism([(q*U(.7,1.15)*math.cos(k*6.283/n),q*U(.55,.9)*math.sin(k*6.283/n)) for k in range(n)],.04,.072+U(0,.018),col(MUS,.22,.1),Matrix.Translation((xx,yy,0)),.02) if tierra(int(xx-X0),int(Y0-yy)) else None
def musgom(x,yf,z,s=1):               # musgo que cuelga del muro
    newgrp()
    for k in range(int(6*s)): xx=x+U(-.4,.4)*s; w=U(.05,.11); prism([(-w,0),(w,0),(w*.5,-U(.18,.5)),(-w*.4,-U(.12,.4))],0,.03,col(MUS,.22,.1),plane((xx,yf-.10,z+U(-.05,.05)),(1,0,0),(0,0,1)),.01)
def tubo(x,yf,z=1.05,R=.30,chorro=True):   # boca de desague
    newgrp(); M=Matrix.Translation((x,yf-.08,z))@Matrix.Rotation(math.pi/2,4,'X'); cyl(0,0,-.05,.30,R+.05,R+.05,(.16,.105,.07),16,M); cyl(0,0,.22,.34,R+.10,R+.10,col((.20,.12,.07)),16,M); newgrp(); cyl(0,0,.34,.345,R,R,(.012,.018,.018),16,M)
    if chorro:
        newgrp(); q=R*.62; zb=ZA if ag(int(x-X0),int(Y0-yf+.5)) else .06
        for k in range(5): a=x-q+k*q*.5; box(a-.0,a+q*.44,yf-.52-.03*(k%2),yf-.45,zb,z-R*.45+U(-.03,.03),col((.055,.20,.17),.16),0,.01)
        if zb>0: newgrp(); prism([(U(.42,.52)*math.cos(k*.5236),U(.30,.36)*math.sin(k*.5236)) for k in range(12)],.05,.07,(.03,.12,.10),Matrix.Translation((x,yf-.62,0)),.01)
def rejam(x,yf,w=.62,h=.72,z=.45):      # reja en el muro
    newgrp(); box(x-w-.10,x+w+.10,yf-.13,yf,z-.12,z,col(STONE2),0,.02); box(x-w-.10,x+w+.10,yf-.13,yf,z+h,z+h+.13,col(STONE2),0,.02); [box(x+s*(w+.05)-.05,x+s*(w+.05)+.05,yf-.13,yf,z,z+h,col(STONE2),0,.02) for s in(-1,1)]; newgrp(); box(x-w,x+w,yf-.09,yf-.07,z,z+h,(.010,.016,.016),0,0); newgrp(); n=5; [box(x-w+2*w*(k+.5)/n-.028,x-w+2*w*(k+.5)/n+.028,yf-.15,yf-.10,z,z+h,IRON,0,.008) for k in range(n)]; box(x-w,x+w,yf-.155,yf-.11,z+h*.5-.03,z+h*.5+.03,IRON,0,.008)
def setas(x,y,k,s=1):
    newgrp()
    for a,b,h,r_ in((0,0,.30,.15),(.19,-.06,.20,.11),(-.17,-.05,.24,.12),(.05,-.20,.14,.08)): cyl(x+a*s,y+b*s,.02,h*s,.032*s,.026*s,(.42,.46,.40),7); cyl(x+a*s,y+b*s,h*s,(h+.045)*s,r_*s,r_*.95*s,(.06,.44,.62),10); cyl(x+a*s,y+b*s,(h+.045)*s,(h+.12)*s,r_*.95*s,r_*.35*s,CI if r_>.1 else (.08,.52,.97),10)
    P[k]=(x,y-.05,.32*s)
def barril(x,y,s=1,caido=False):
    newgrp(); c=col((.21,.12,.065)); M=Matrix.Translation((x,y,.26*s))@Matrix.Rotation(math.pi/2,4,'Y')@Matrix.Translation((0,0,-.36*s)) if caido else Matrix.Translation((x,y,0))
    cyl(0,0,0,.36*s,.24*s,.29*s,c,12,M); cyl(0,0,.36*s,.72*s,.29*s,.24*s,c,12,M); [cyl(0,0,z*s,(z+.055)*s,r_*s,r_*s,IRON,12,M) for z,r_ in((.09,.272),(.57,.275))]; cyl(0,0,.72*s,.725*s,.21*s,.21*s,col((.27,.16,.09)),12,M); CIR.append((round(x,2),round(y,2),round((.36 if caido else .27)*s,2)))
def cajon(x,y,w=.36,h=.52,c=(.24,.145,.08)):
    newgrp(); box(x-w,x+w,y-w*.8,y+w*.8,0,h,col(c),0,.02); newgrp(); [box(x+a*(w-.05)-.05,x+a*(w-.05)+.05,y-w*.8-.03,y-w*.8,0,h,col(DWOOD),0,.01) for a in(-1,1)]; box(x-w,x+w,y-w*.8-.03,y-w*.8,h-.09,h,col(DWOOD),0,.01); box(x-w,x+w,y-w*.8-.03,y-w*.8,0,.09,col(DWOOD),0,.01); [box(x-w,x+w,y-w*.8+k*w*.4+.01,y-w*.8+(k+1)*w*.4-.01,h,h+.03,col(c,.15),0,.008) for k in range(4)]; CAJ.append((round(x-w,2),round(x+w,2),round(y-w*.8,2),round(y+w*.8,2)))
def farol(x,y,k,h=.0):                  # farol sobre un poste corto
    newgrp(); box(x-.07,x+.07,y-.07,y+.07,0,1.25+h,col(DWOOD),0,.015); box(x-.20,x+.20,y-.05,y+.05,1.25+h,1.34+h,col(DWOOD),0,.015); newgrp(); cyl(x+.0,y-.16,.86+h,1.12+h,.10,.10,(1.0,.60,.18),8); cyl(x,y-.16,1.12+h,1.22+h,.13,.03,IRON,8); cyl(x,y-.16,.80+h,.86+h,.13,.13,IRON,8); P[k]=(x,y-.18,1.0+h); CIR.append((round(x,2),round(y,2),.14))
def valvula(x,yf,k):                    # rueda roja sobre un tubo vertical
    newgrp(); cyl(x,yf-.32,0,.10,.34,.34,col(STONE2),12); cyl(x,yf-.32,.10,.86,.15,.15,(.17,.11,.07),12); cyl(x,yf-.32,.78,.90,.20,.20,col((.21,.13,.08)),12); cyl(x,yf-.32,.30,.38,.20,.20,col((.21,.13,.08)),12); cyl(x-.62,yf-.12,.2,1.5,.09,.09,(.16,.10,.065),10); beam((x-.62,yf-.14,.62),(x,yf-.32,.62),.15,.15,(.16,.10,.065))
    P['w%d'%k]=(x,yf-.32,.98); CAJ.append((round(x-.35,2),round(x+.35,2),round(yf-.62,2),round(yf,2)))
def red(x,yf,z=1.75,w=.9,l=1.0):          # red de pesca colgada
    newgrp(); M=plane((x,yf-.10,z),(1,0,0),(0,0,1)); c=(.30,.27,.19); n=7
    for k in range(n+1): a=-w+2*w*k/n; prism([(a-.012,0),(a+.012,0),(a*.86+.012,-l+.16*abs(math.sin(k*1.7))),(a*.86-.012,-l+.16*abs(math.sin(k*1.7)))],0,.015,c,M,.003)
    for k in range(5): b=-l*(k+.4)/5.4; prism([(-w*(1-.03*k),b-.012),(w*(1-.03*k),b-.012),(w*(1-.03*k),b+.012),(-w*(1-.03*k),b+.012)],.012,.026,c,M,.003)
def charco(x,y,s=1): newgrp(); n=11; prism([(s*U(.75,1.1)*.55*math.cos(k*6.283/n),s*U(.75,1.05)*.36*math.sin(k*6.283/n)) for k in range(n)],.045,.064,(.035,.105,.090),Matrix.Translation((x,y,0)),.008)
def catre(x,y,c): newgrp(); box(x-.95,x+.95,y-.42,y+.42,.0,.22,col(DWOOD),0,.03); newgrp(); box(x-.90,x+.90,y-.38,y+.38,.22,.34,col((.36,.32,.24)),0,.05); newgrp(); box(x-.30,x+.92,y-.40,y+.40,.33,.39,col(c),0,.03); newgrp(); box(x-.86,x-.48,y-.24,y+.24,.34,.44,col((.45,.41,.32)),0,.06); CAJ.append((round(x-.93,2),round(x+.93,2),round(y-.40,2),round(y+.40,2)))
def mesa(x,y,w=.95,d=.48):
    newgrp(); box(x-w,x+w,y-d,y+d,.62,.72,col((.21,.125,.07)),.01,.03); [box(x+a*(w-.12)-.06,x+a*(w-.12)+.06,y+b*(d-.1)-.06,y+b*(d-.1)+.06,0,.62,col(DWOOD),0,.01) for a in(-1,1) for b in(-1,1)]; CAJ.append((round(x-w,2),round(x+w,2),round(y-d,2),round(y+d,2)))
def costillar(x,y,s=1):                 # huesos de algo muy grande
    newgrp(); c=(.44,.42,.34); [box(x-1.3*s+k*.36*s,x-1.02*s+k*.36*s,y-.10*s,y+.10*s,.04,.26*s,col(c),0,.03) for k in range(8)]
    for k in range(6):
        xx=x-.95*s+k*.36*s; h=(1-.10*abs(k-2.2))*s
        for q in(-1,1): newgrp(); pts=[(xx+.10*s*math.sin(a),y+q*(.08+.62*math.sin(a))*h,(.10+.40*(1-math.cos(a)))*h) for a in(0,.45,.9,1.35,1.8,2.3)]; cc=col(c,.06); [beam(pts[j],pts[j+1],.10*s*(1-.09*j),.10*s*(1-.09*j),cc) for j in range(5)]
    newgrp(); craneo(x+1.75*s,y,.02,2.3*s,-1.2)
    CAJ.append((round(x-1.3*s,2),round(x+1.9*s,2),round(y-.55*s,2),round(y+.55*s,2),1))
# ---------- entrada (noroeste)
sx=X0+ESCX+1.5-1.5+2.0; sy=YT(2); newgrp()
for k in range(5): box(sx-.82,sx+.82,sy-1.05+k*.26,sy+.30,.0,.15*(k+1),col(STONE2,.07),0,.025)
newgrp(); box(sx-.82,sx+.82,sy+.02,sy+.04,.7,1.85,(.12,.42,.97),0,0)
for s in(-1,1): newgrp(); box(sx+s*1.0-.14,sx+s*1.0+.14,sy-.20,sy+.02,0,1.95,col(STONE2),0,.03)
newgrp(); box(sx-1.22,sx+1.22,sy-.24,sy+.02,1.95,2.2,col(STONE2),0,.04); P['sal']=(sx,sy-1.35,0); CAJ.append((round(sx-.98,2),round(sx+.98,2),round(sy-1.05,2),round(sy+.5,2)))
antor(X0+3.2,YT(2),'ta'); antor(X0+8.8,YT(2),'tb'); barril(X0+2.6,yk(2)-.1); barril(X0+3.2,yk(3)+.1,.9); cajon(X0+9.35,yk(3)+.1); musgo(X0+3.0,yk(7),1.6); charco(X0+7.0,yk(6),1.2); setas(X0+2.6,yk(8)+.2,'ha'); musgo(X0+8.6,yk(5),1.2); escom(X0+8.8,yk(7)+.2,5,.35)
# ---------- galeria del canal (norte)
for q in(15.2,22.6,31.6): tubo(X0+q,YT(2),1.05,.30,False)
for q in(18.9,26.6): rejam(X0+q,YT(2))
antor(X0+17.0,YT(2),'tc'); antor(X0+24.6,YT(2),'td'); antor(X0+29.6,YT(2),'te'); musgom(X0+20.8,YT(2),1.9,1.4); musgom(X0+33.4,YT(2),1.7,1.2); musgom(X0+13.8,YT(2),1.8,1)
for q in(14.0,21.4,33.6): columna(X0+q,yk(4)+.05 if q!=21.4 else yk(8)-.2,rota=q==21.4)
musgo(X0+16.2,yk(3),1.8); musgo(X0+26,yk(8),1.8); musgo(X0+31.2,yk(9)+.2,1.3); charco(X0+23.4,yk(3),1.3); charco(X0+15.6,yk(8),1.1); setas(X0+33.9,yk(9)+.2,'hb'); setas(X0+13.6,yk(9)+.2,'hc',.9); farol(X0+26.6,yk(9)+.1,'la'); barril(X0+30.8,yk(8),1,True); cajon(X0+32.4,yk(8)-.1); escom(X0+20,yk(9)+.2,5,.4); pila(X0+27.4,yk(2)-.2,.8,3)
# ---------- cisterna (noreste)
for a in(40.6,49.4):
    for b in(4,9): columna(X0+a,yk(b),2.7)
antor(X0+39.6,YT(2),'tf'); antor(X0+46.3,YT(2),'tg'); antor(X0+50.6,YT(2),'th'); tubo(X0+42.2,YT(2),1.05,.34); tubo(X0+47.8,YT(2),1.05,.34); valvula(X0+50.8,YT(2)-1.6+1.6,1) if False else None; bras(X0+39.0,yk(11)+.2,'ba'); bras(X0+48.4,yk(11)+.2,'bb'); musgo(X0+44,yk(10),2.0); musgo(X0+39.4,yk(6),1.6); musgo(X0+50.6,yk(7),1.6); setas(X0+38.7,yk(2)-.3,'hd'); setas(X0+45.0,yk(10)+.1,'he',.8); charco(X0+41,yk(11),1.2)
valvula(X0+45.0,YT(2),0); musgom(X0+40.8,YT(2),1.9,1.2)
# ---------- nido (oeste)
antor(X0+3.4,YT(14),'ti'); antor(X0+10.6,YT(14),'tj'); rejam(X0+8.0,YT(14)); musgom(X0+6.6,YT(14),1.8,1.2); pila(X0+3.0,yk(16),1.1,5); pila(X0+10.8,yk(20)+.2,1.1,5); costillar(X0+6.8,yk(19)+.1,.95)
for a,b in((2.8,20),(11.6,15)):     # nidos de trapo y paja
    newgrp(); [beam((X0+a+.52*math.cos(k*.42+U(-.1,.1)),yk(b)+.36*math.sin(k*.42),.05+.03*(k%3)),(X0+a+.52*math.cos(k*.42+.9),yk(b)+.36*math.sin(k*.42+.9),.10+.03*(k%3)),.05,.05,col((.30,.23,.11),.25)) for k in range(30)]
setas(X0+12.2,yk(20)+.1,'hf'); musgo(X0+5,yk(17),1.6); musgo(X0+9.6,yk(17),1.4); charco(X0+4.4,yk(15)-.2,1.1); escom(X0+9.4,yk(15),6,.4)
# ---------- mercado de contrabandistas (centro)
antor(X0+18.4,YT(13),'tk'); antor(X0+27.4,YT(13),'tl'); red(X0+20.2,YT(13)); red(X0+29.6,YT(13),1.75,1.0,1.1); mesa(X0+21.0,yk(15)+.2); vela(X0+20.5,yk(15)+.3,'va',.72)
for k in range(7): newgrp(); cyl(X0+21.0+U(-.1,.75),yk(15)+.2+U(-.3,.3),.72,.75,.05,.05,col((.72,.50,.13),.15),7)
cajon(X0+17.7,yk(14)+.1); cajon(X0+18.5,yk(14)+.15,.30,.42); cajon(X0+17.8,yk(15)+.1,.32,.45); barril(X0+30.9,yk(14)+.1); barril(X0+30.2,yk(14)+.2,.9); barril(X0+31.3,yk(15)+.1,.92); catre(X0+28.3,yk(15)-.1,(.25,.06,.05)); catre(X0+18.4,yk(20)+.2,(.09,.14,.24)); alfo(X0+22.6,X0+26.4,yk(18)-.6,yk(16)+.3,(.21,.05,.045)); bras(X0+24.5,yk(17)-.1,'bc') if False else None; farol(X0+22.4,yk(20)+.1,'lb'); farol(X0+31.2,yk(18),'lc'); cofre(X0+26.0,YT(13)-.55); CAJ.append((round(X0+25.6,2),round(X0+26.4,2),round(YT(13)-.8,2),round(YT(13),2))); cajon(X0+29.6,yk(20)+.2); barril(X0+27.4,yk(20)+.1,1,True); musgo(X0+20.6,yk(18),1.2)
# ---------- tunel ahogado (este)
antor(X0+38.4,YT(15),'tm'); antor(X0+45.8,YT(15),'tn'); tubo(X0+41.4,YT(15),1.05,.34,False); rejam(X0+48.4,YT(15)); musgom(X0+43.4,YT(15),1.9,1.4); musgom(X0+37,YT(15),1.8,1); musgo(X0+38,yk(16)+.1,1.5); musgo(X0+50.6,yk(20),1.7); musgo(X0+41,yk(20),1.5); charco(X0+47.6,yk(20),1.3); setas(X0+52.2,yk(15)-.1,'hg'); setas(X0+36.6,yk(20)-.2,'hh'); columna(X0+40.2,yk(20)-.3,rota=True); farol(X0+45.8,yk(21)+.2,'ld'); barril(X0+51.8,yk(21)+.1,1,True); pila(X0+43.4,yk(21)+.1,.9,4)
# ---------- camara de bombas (suroeste)
antor(X0+4.4,YT(25),'to'); antor(X0+11.6,YT(25),'tp'); valvula(X0+9.8,YT(25),1); tubo(X0+5.8,YT(25),1.1,.34); musgom(X0+3.4,YT(25),1.7,1); bras(X0+12.9,yk(29),'bd'); musgo(X0+9,yk(30),1.8); musgo(X0+4.5,yk(32)+.2,1.4); charco(X0+8.4,yk(27),1.4); setas(X0+3.6,yk(27)+.1,'hi'); setas(X0+13.1,yk(32)+.2,'hj',.9); columna(X0+8.6,yk(31)+.2,2.6); escom(X0+11.2,yk(31),6,.4); pila(X0+12.8,yk(26)-.1,.8,3)
# ---------- osario inundado (sureste)
antor(X0+44.4,YT(25),'tq'); antor(X0+51.4,YT(25),'tr'); valvula(X0+50.0,YT(25),2); tubo(X0+45.8,YT(25),1.1,.30,False); costillar(X0+46.8,yk(32)+.35,.8); pila(X0+52.0,yk(31),1.1,6); pila(X0+43.9,yk(27),1.0,5); musgo(X0+51,yk(27),1.5); musgo(X0+44,yk(31),1.4); setas(X0+43.6,yk(32)+.2,'hk'); setas(X0+52.3,yk(26)-.1,'hl',.9); bras(X0+51.9,yk(29),'be'); charco(X0+48.6,yk(26)-.2,1.2)
# ---------- garganta de la marea (sur, jefe)
antor(X0+22.2,YT(24),'ts'); antor(X0+36.6,YT(24),'tt'); tubo(X0+27.6,YT(24),1.15,.42); tubo(X0+33.8,YT(24),1.15,.42); musgom(X0+30.7,YT(24),2.0,2); musgom(X0+21,YT(24),1.8,1)
for a in(24.4,34.6): bras(X0+a,yk(26)+.1,'b'+('f' if a<30 else 'g')); bras(X0+a,yk(31)-.1,'b'+('h' if a<30 else 'i'))
costillar(X0+30.8,yk(25)-.05,1.0) if False else None
cx_,cy_=X0+29.5,yk(28)-.1; newgrp()
for R0,R1 in((1.95,2.06),(1.42,1.49)):
    for k in range(30): a,b=k*6.2832/30+.02,(k+1)*6.2832/30-.02; prism([(R0*math.cos(a),R0*math.sin(a)),(R1*math.cos(a),R1*math.sin(a)),(R1*math.cos(b),R1*math.sin(b)),(R0*math.cos(b),R0*math.sin(b))],.062,.088,CI,Matrix.Translation((cx_,cy_,0)),.002)
for k in range(9):          # olas talladas
    a=k*6.2832/9; M=Matrix.Translation((cx_+1.72*math.cos(a),cy_+1.72*math.sin(a),0))@Matrix.Rotation(a-1.57,4,'Z'); [box(p,q,s_,t_,.062,.088,CI,0,.002,M) for p,q,s_,t_ in((-.16,-.04,-.06,-.03),(-.05,-.02,-.06,.08),(-.05,.10,.06,.09),(.08,.11,-.02,.09))]
newgrp(); cyl(cx_,cy_,.05,.10,.78,.78,col(STONE2),18); newgrp(); cyl(cx_,cy_,.10,.105,.66,.66,(.010,.016,.018),18); newgrp(); [box(cx_-.64*math.cos(math.asin(min(1,abs(k*.2)/.66))),cx_+.64*math.cos(math.asin(min(1,abs(k*.2)/.66))),cy_+k*.2-.03,cy_+k*.2+.03,.105,.14,IRON,0,.008) for k in(-3,-2,-1,0,1,2,3)]; [box(cx_+k*.3-.03,cx_+k*.3+.03,cy_-.58,cy_+.58,.10,.13,IRON,0,.008) for k in(-1,0,1)]
musgo(X0+26,yk(29),1.6); musgo(X0+33,yk(30),1.6); charco(X0+27.6,yk(31),1.4); charco(X0+31.6,yk(26)-.2,1.3); pila(X0+23.8,yk(32)+.2,1.0,5); pila(X0+35.2,yk(32)+.2,1.0,5); setas(X0+35.6,yk(25)-.1,'hm'); setas(X0+23.6,yk(25)-.1,'hn'); escom(X0+31,yk(32)+.1,6,.5)
# compuerta: solo el marco; la reja se mueve en el juego
gx=X0+25.0; gy=YT(22)-.45; P['x']=(gx,gy,0); newgrp(); [box(gx+s*1.0-.16,gx+s*1.0+.02 if s<0 else gx+s*1.0+.16,gy-.22,gy+.22,0,.62,col(STONE2),0,.04) for s in(-1,1)]
# pasillos
vela(X0+11.6,yk(7)+.3,'vb'); vela(X0+36.2,yk(3)+.25,'vc'); vela(X0+4.3,yk(11),'vd'); vela(X0+23.35,yk(11),'ve'); vela(X0+14.6,yk(17)+.3,'vf'); vela(X0+33.6,yk(19)+.3,'vg'); vela(X0+51.7,yk(13),'vh'); vela(X0+8.7,yk(23),'vi'); vela(X0+48.7,yk(23),'vj'); musgo(X0+5,yk(10),1); musgo(X0+24.4,yk(11),1); musgo(X0+50.8,yk(12),1)
newgrp()
for _ in range(420):
    i,q=random.randrange(NC),random.randrange(NR)
    if not tierra(i,q): continue
    x,y=X_(i)+U(.2,.8),YT(q)-U(.2,.8); rocon(x,y,U(.02,.045)) if random.random()<.72 else musgo(x,y,.4)
