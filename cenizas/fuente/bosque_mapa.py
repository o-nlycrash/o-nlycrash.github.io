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
