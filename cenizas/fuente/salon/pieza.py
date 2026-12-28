# ================= SALON DE LOS HEROES
nH0=len(F); random.seed(2027); newgrp(); WH=[]
HX0,HX1,HY0,HY1,HHW,HR,HD=-11.2,3.6,-34.6,-29.4,3.0,2.3,-3.7
CAS['H']=(HX0,HX1,HY0,HY1,HHW,HR,HD,'x',SLATE)
AZH=(.045,.085,.19); PIE=(.33,.315,.29)
def escudo(M,c,k):   # adorno de cada vocacion, en oro
    O=(.55,.38,.11); q=lambda pts,h=.03: prism(pts,.012,.012+h,O,M,.003)
    ci=lambda r,n=14,x=0,y=0:[(x+r*math.cos(i*2*math.pi/n),y+r*math.sin(i*2*math.pi/n)) for i in range(n)]
    if k==0: q([(-.025,-.16),(.025,-.16),(.025,.10),(0,.17),(-.025,.10)]); q([(-.10,-.09),(.10,-.09),(.10,-.055),(-.10,-.055)],.04)
    if k==1: q([((.17 if i%2 else .08)*math.cos(i*math.pi/8),(.17 if i%2 else .08)*math.sin(i*math.pi/8)) for i in range(16)])
    if k==2: q([((.17 if i%2 else .065)*math.sin(i*math.pi/5+math.pi/5),(.17 if i%2 else .065)*math.cos(i*math.pi/5+math.pi/5)) for i in range(10)])
    if k==3: q([(0,-.17),(.10,-.04),(.07,.09),(0,.17),(-.07,.09),(-.10,-.04)]); prism([(-.01,-.16),(.01,-.16),(.01,.12),(-.01,.12)],.04,.055,c,M,.001)
    if k==4: q(ci(.10,14,0,.04)); q([(-.055,-.13),(.055,-.13),(.065,-.03),(-.065,-.03)]); [prism(ci(.028,8,x,.04),.04,.055,(.03,.02,.04),M,.001) for x in(-.045,.045)]
    if k==5: q(ci(.155,18)); prism(ci(.105,16),.04,.052,c,M,.001); q(ci(.05,10),.05)
    if k==6: q([(0,.18),(.07,.03),(.09,-.06),(.05,-.13),(0,-.15),(-.05,-.13),(-.09,-.06),(-.07,.03)])
def salon():
    x0,x1,y0,y1,hw,ri,d=HX0,HX1,HY0,HY1,HHW,HR,HD; w=x1-x0; dp=y1-y0; ym=(y0+y1)/2; dk=(.13,.115,.10); PW=1.5; dr=.86; py=y0-.42; PZ=3.75
    newgrp()
    for a,b in((x0,d-PW),(d+PW,x1)): box(a+.02,b-.02,y0+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,y0+.02,y0+.2,.88,hw,dk)
    for s in(-1,1): a,b=sorted((d+s*dr,d+s*PW)); box(a+.02,b-.02,py+.02,y0+.2,0,.84,dk); box(a+.02,b-.02,py+.02,y0+.2,.88,PZ,dk)
    box(d-dr,d+dr,py+.02,y0+.2,2.42,PZ,dk); box(x0+.02,x0+.2,y0+.2,y1,0,hw,dk); box(x1-.2,x1-.02,y0+.2,y1,0,hw,dk); box(x0,x1,y1-.2,y1,0,hw,dk)
    vs={0:(1.35,4.05),1:(1.75,4.45)}
    for i,a in enumerate((x0,d+PW)):
        L=(d-PW-x0) if i==0 else x1-d-PW
        newgrp(); masonry(L,hw,plane((a,y0+.02,0),(1,0,0),(0,0,1)),[(q-.36,q+.36,.98,2.55) for q in vs[i]],STONE2,(.24,.36))
        for q in vs[i]: ojival(a+q,y0-.04,1.05,2.5,.29); WIN.append((a+q,y0-.1,1.7)); WH.append(WIN[-1])
        # estandarte azul entre las dos ventanas
        q=a+sum(vs[i])/2; newgrp(); prism([(-.27,0),(0,-.2),(.27,0),(.27,1.45),(-.27,1.45)],0,.03,AZH,plane((q,y0-.13,1.12),(1,0,0),(0,0,1)),.004); beam((q-.36,y0-.17,2.6),(q+.36,y0-.17,2.6),.06,.06,col(WOOD)); M=plane((q,y0-.165,1.95),(1,0,0),(0,0,1)); prism([((.19 if k%2 else .09)*math.cos(k*math.pi/8),(.19 if k%2 else .09)*math.sin(k*math.pi/8)) for k in range(16)],0,.02,ORO,M,.003)
    newgrp(); masonry(dp,hw,plane((x1-.02,y0,0),(0,1,0),(0,0,1))); masonry(dp,hw,plane((x0+.02,y1,0),(0,-1,0),(0,0,1)))
    for q in(x0+.2,x1-.2,x0+.2+0,):      # contrafuertes de las esquinas
        newgrp()
        for z,g,e in((0,.30,.40),(.62,.27,.34),(1.24,.27,.32),(1.86,.25,.26)): box(q-g,q+g,y0-e,y0+.12,z+.01,z+.61,col(STONE,.12),.008,.04)
        prism([(0,0),(.28,0),(0,.28)],-.25,.25,col(STONE2),plane((q,y0+.05,2.46),(0,-1,0),(0,0,1)),.02)
    newgrp(); box(x0-.1,x1+.1,y0-.18,y0+.1,hw-.14,hw+.02,col(STONE2,.08),0,.03)
    # tejado: cumbre a lo largo
    sl=math.hypot(ym-y0,ri); uy=(ym-y0)/sl; uz=ri/sl; ex=.36
    newgrp(); shingles(w+.8,sl+ex,plane((x0-.4,y0-ex*uy,hw-ex*uz),(1,0,0),(0,uy,uz)),SLATE,.28,.05); shingles(w+.8,sl+ex,plane((x1+.4,y1+ex*uy,hw-ex*uz),(-1,0,0),(0,-uy,uz)),SLATE,.28,.05)
    for p in(x0,x1): newgrp(); prism([(0,0),(dp,0),(dp/2,ri)],-.03,.05,STONE,plane((p,y1,hw),(0,-1,0),(0,0,1)) if p==x0 else plane((p,y0,hw),(0,1,0),(0,0,1)),0.0)
    newgrp(); beam((x0-.4,y0-ex*uy-.05,hw-ex*uz+.02),(x1+.4,y0-ex*uy-.05,hw-ex*uz+.02),.1,.16,col(WOOD))
    for p in(x0-.44,x1+.44): beam((p,y0-ex*uy,hw-ex*uz+.05),(p,ym,hw+ri+.06),.16,.24,col(STONE2)); beam((p,ym,hw+ri+.06),(p,y1+ex*uy,hw-ex*uz+.05),.16,.24,col(STONE2))
    newgrp(); q=x0-.45
    while q<x1+.4: l=U(.34,.46); box(q,q+l-.015,ym-.15,ym+.15,hw+ri-.02,hw+ri+.13,col((.065,.08,.12),.2),0,.04); q+=l
    for p in(x0-.44,x1+.44): newgrp(); cyl(p,ym,hw+ri+.1,hw+ri+.22,.16,.12,ORO,10); cyl(p,ym,hw+ri+.22,hw+ri+.62,.07,.01,ORO,8)
    # buhardillas con ventanita
    for bx in(-8.35,1.0):
        by=y0+.95; bz=hw+.55; tj=SLATE; newgrp(); box(bx-.55,bx+.55,by,ym,bz,bz+.85,dk); prism([(-.6,0),(.6,0),(.6,.85),(0,1.4),(-.6,.85)],0,.06,STONE2,plane((bx,by,bz),(1,0,0),(0,0,1)),0.0)
        for s in(-1,1): beam((bx+s*.55,by-.1,bz),(bx+s*.55,by-.1,bz+.85),.12,.12,col(STONE2))
        box(bx-.24,bx+.24,by-.1,by-.08,bz+.2,bz+.75,(1,.50,.15),0,.004); beam((bx,by-.13,bz+.2),(bx,by-.13,bz+.75),.04,.04,DWOOD); beam((bx-.24,by-.13,bz+.47),(bx+.24,by-.13,bz+.47),.04,.04,DWOOD); WIN.append((bx,by-.14,bz+.5)); WH.append(WIN[-1])
        for z in(.16,.79): beam((bx-.3,by-.13,bz+z),(bx+.3,by-.13,bz+z),.07,.08,col(DWOOD))
        newgrp(); q=math.hypot(.75,.65)
        shingles(ym-by+.25,q+.05,plane((bx-.78,ym,bz+.72),(0,-1,0),(.75,0,.68)),tj,.25,.05); shingles(ym-by+.25,q+.05,plane((bx+.78,by-.25,bz+.72),(0,1,0),(-.75,0,.68)),tj,.25,.05)
    # portal
    arc=[(PW-.92,PW+.92,0,1.62),(PW-.86,PW+.86,1.62,2.0),(PW-.62,PW+.62,2.0,2.34)]
    newgrp(); masonry(2*PW,PZ,plane((d-PW,py+.02,0),(1,0,0),(0,0,1)),arc+[(PW-.5,PW+.5,2.72,3.62)],STONE2,(.24,.36)); masonry(y0+.1-py,PZ,plane((d+PW-.02,py,0),(0,1,0),(0,0,1))); masonry(y0+.1-py,PZ,plane((d-PW+.02,y0+.1,0),(0,-1,0),(0,0,1)))
    for s in(-1,1):
        z=0;k=0; newgrp()
        while z<PZ-.1: h=min(.44,PZ-z); g=.2 if k%2 else .3; a,b=sorted((d+s*(PW+.06),d+s*(PW+.06-g))); box(a,b,py-.15,py+.2,z+.012,z+h-.012,col(PIE,.13),.008,.04); z+=h;k+=1
    newgrp()
    for s in(-1,1):
        for k in range(4): box(*sorted((d+s*.88,d+s*1.14)),py-.18,py+.1,k*.37+.01,(k+1)*.37-.01,col(PIE,.1),.006,.035)
    n=9
    for i in range(n):
        a,b=math.pi*i/n+.02,math.pi*(i+1)/n-.02; prism([(R_*math.cos(t),1.48+R_*math.sin(t)*.95) for R_,t in((.86,a),(1.16,a),(1.16,b),(.86,b))],0,.18,col(PIE,.1),plane((d,py,0),(1,0,0),(0,0,1)),.03)
    # sol de oro sobre la puerta
    newgrp(); M=plane((d,py-.03,3.17),(1,0,0),(0,0,1)); prism([(.5*math.cos(i*math.pi/12),.5*math.sin(i*math.pi/12)) for i in range(24)],0,.05,AZH,M,.01)
    for i in range(16): a,b=i*math.pi/8+.015,(i+1)*math.pi/8-.015; prism([(R_*math.cos(t),R_*math.sin(t)) for R_,t in((.48,a),(.60,a),(.60,b),(.48,b))],0,.12,col(PIE,.1),M,.02)
    prism([((.40 if k%2 else .19)*math.cos(k*math.pi/8),(.40 if k%2 else .19)*math.sin(k*math.pi/8)) for k in range(16)],.05,.09,ORO,M,.008)
    # techito del portal, con su fronton
    g=1.15; hx=PW+.28; sl2=math.hypot(hx,g); ux=hx/sl2; u2=g/sl2; yf=py-.28; yb=ym-.2
    newgrp(); prism([(-PW,0),(PW,0),(0,g*PW/hx)],-.1,.05,STONE2,plane((d,py+.02,PZ),(1,0,0),(0,0,1)),0.0)
    for s in(-1,1):
        newgrp(); bx=d+s*hx; M=plane((bx,yb,PZ-.02),(0,-1,0),(ux,0,u2)) if s<0 else plane((bx,yf+.02,PZ-.02),(0,1,0),(-ux,0,u2)); shingles(yb-yf,sl2,M,SLATE,.28,.05); beam((bx,yf-.02,PZ),(d,yf-.02,PZ+g+.03),.15,.24,col(STONE2))
    newgrp(); y=yf-.05
    while y<yb-.05: l=U(.34,.46); box(d-.13,d+.13,y,min(yb,y+l-.015),PZ+g-.03,PZ+g+.11,col((.065,.08,.12),.2),0,.04); y+=l
    newgrp(); cyl(d,yf+.02,PZ+g+.08,PZ+g+.2,.15,.11,ORO,10); cyl(d,yf+.02,PZ+g+.2,PZ+g+.65,.07,.01,ORO,8)
    newgrp()
    for k,(e,h) in enumerate(((.42,.05),(.20,.10))): box(d-1.3+k*.18,d+1.3-k*.18,py-e,py-.02,0,h,col(PIE),.01,.03)
salon(); nHc=len(F)
P['b11']=brazier(-6.0,-35.18); P['b12']=brazier(-1.4,-35.18); P['l10']=lamp(5.0,-34.9,-1)
P['b13']=None; del P['b13']
SCON=[-9.2+2*i for i in range(6)]
def interior_salon():
    x0,x1,y0,y1,d=HX0,HX1,HY0,HY1,HD; yb=y1-.2; A_,B_=x0+.2,x1-.2
    LO=(.20,.20,.205); newgrp(); y=y0+.02; f_=0
    while y<yb-.02:
        q=A_-(.4 if f_%2 else 0); hh=min(.62,yb-y)
        while q<B_:
            a,b=max(q,A_),min(q+.8,B_)
            if b-a>.03: box(a+.012,b-.012,y+.012,y+hh-.012,0,.05,col(LO,.15),.004,.02)
            q+=.8
        y+=.62; f_+=1
    newgrp(); box(d-.85,d+.85,y0-.42,y0+.05,0,.05,col(PIE,.08),0,.02)
    newgrp(); masonry(B_-A_,2.8,plane((A_,yb-.03,.05),(1,0,0),(0,0,1)),(),STONE2,(.26,.38),.03)
    newgrp(); box(A_,B_,yb-.2,yb,2.72,2.92,col(PIE,.08),0,.03)
    CV=[(.30,.045,.035),(.50,.40,.24),(.06,.10,.36),(.05,.20,.06),(.19,.06,.28),(.44,.17,.03),(.12,.018,.03)]
    # tarima corrida para las estatuas
    newgrp(); q=A_
    while q<B_-.05: b=min(B_,q+.72); box(q+.01,b-.01,yb-1.08,yb,.05,.15,col(PIE,.10),.004,.025); q=b
    for i in range(7):
        x=-10.2+2*i; w_=.56; h_=1.42
        newgrp(); prism([(-w_,0),(w_,0),(w_,h_)]+[(w_*math.cos(k*math.pi/10),h_+w_*math.sin(k*math.pi/10)) for k in range(1,10)]+[(-w_,h_)],0,.03,(.05,.055,.075),plane((x,yb-.07,.13),(1,0,0),(0,0,1)),0.0)
        newgrp()
        for k in range(9): a,b=math.pi*k/9+.02,math.pi*(k+1)/9-.02; prism([(R_*math.cos(t),h_+R_*math.sin(t)) for R_,t in((w_,a),(w_+.13,a),(w_+.13,b),(w_,b))],0,.15,col(PIE,.1),plane((x,yb-.07,.13),(1,0,0),(0,0,1)),.018)
        for s in(-1,1): newgrp(); box(x+s*(w_+.065)-.065,x+s*(w_+.065)+.065,yb-.22,yb-.06,.15,h_+.13,col(PIE,.1),0,.018)
        # pendon de la vocacion colgado en la clave del arco
        newgrp(); M=plane((x,yb-.25,1.86),(1,0,0),(0,0,1)); prism([(-.25,.06),(0,-.13),(.25,.06),(.25,.80),(-.25,.80)],0,.02,CV[i],M,.003); beam((x-.33,yb-.27,2.68),(x+.33,yb-.27,2.68),.055,.055,(.55,.38,.11)); escudo(plane((x,yb-.262,2.34),(1,0,0),(0,0,1)),CV[i],i)
        # losa redonda con el color de la vocacion delante de su estatua
        newgrp(); M=Matrix.Translation((x,-31.45,0)); ci=lambda r:[(r*math.cos(k*math.pi/14),r*math.sin(k*math.pi/14)) for k in range(28)]
        prism(ci(.50),.05,.058,(.44,.30,.10),M,.004); prism(ci(.44),.058,.064,tuple(v*.8 for v in CV[i]),M,.004); escudo(Matrix.Translation((x,-31.45,.052)),CV[i],i)
    for x in SCON:      # candelero en la pared, entre nicho y nicho
        newgrp(); beam((x,yb-.1,2.05),(x,yb-.30,2.12),.05,.05,IRON); cyl(x,yb-.32,2.10,2.15,.10,.12,IRON,8)
        for q in(-.055,.055): cyl(x+q,yb-.32,2.15,2.32,.03,.03,(.6,.55,.42),8)
    # alfombra: corredor a lo largo y entrada
    OR=(.42,.28,.09)
    newgrp(); box(A_+.55,B_-.55,-33.55,-32.35,.05,.062,OR,0,.004); box(A_+.63,B_-.63,-33.47,-32.43,.062,.069,AZH,0,.004)
    newgrp(); box(d-.75,d+.75,y0-.1,-33.5,.05,.062,OR,0,.004); box(d-.67,d+.67,y0-.02,-33.4,.062,.069,AZH,0,.004)
    newgrp(); M=Matrix.Translation((d,-32.95,0)); ci=lambda r,n=28:[(r*math.cos(k*2*math.pi/n),r*math.sin(k*2*math.pi/n)) for k in range(n)]
    prism(ci(.92),.069,.076,OR,M,.004); prism(ci(.84),.076,.082,(.07,.12,.25),M,.004); prism([((.70 if k%2 else .30)*math.cos(k*math.pi/8),(.70 if k%2 else .30)*math.sin(k*math.pi/8)) for k in range(16)],.082,.088,OR,M,.004); prism(ci(.2,14),.088,.094,(.07,.12,.25),M,.003)
    # braseros de las dos puntas
    for k,x in(('hA',x0+.75),('hA2',x1-.75)):
        y=-34.0; newgrp(); cyl(x,y,.05,.14,.32,.30,col(STONE2),12); cyl(x,y,.14,.52,.15,.12,col(STONE2),10); newgrp(); cyl(x,y,.52,.72,.14,.31,(.10,.10,.115),12); cyl(x,y,.70,.76,.33,.33,(.42,.28,.09),12); cyl(x,y,.76,.77,.26,.26,(.7,.13,.02),12); P[k]=(x,y,.80)
interior_salon()
nH1=len(F)
