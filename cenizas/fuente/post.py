import cv2,numpy as np,json,sys,os,math
os.chdir('/home/claude/demo/cen')
r=lambda f:cv2.imread(f,cv2.IMREAD_UNCHANGED)[:,:,:3].astype(np.float32)/65535
lin=lambda a:a**2.2
moon,fa,fb=[lin(r(f)) for f in('moon.png','fuegoA.png','fuegoB.png')]; H,W=moon.shape[:2]
I,N,D=r('id.png'),r('nor.png'),r('dep.png')[:,:,0]*30
def diff(a): 
    d=np.zeros(a.shape[:2],np.float32); 
    dx=np.abs(a[:,1:]-a[:,:-1]);dy=np.abs(a[1:]-a[:-1]); dx=dx.max(2) if a.ndim==3 else dx; dy=dy.max(2) if a.ndim==3 else dy
    d[:,1:]=dx; d[1:]=np.maximum(d[1:],dy); return d
g=diff(I[:,:,0:1]*1.0)>.004; p=diff(I[:,:,1:2])>.004; n=diff(N)>.33; dd=diff(D)
big=((dd>.38)).astype(np.uint8); mid=((g&(dd>.05))|(dd>.16)).astype(np.uint8); thin=(p|n).astype(np.uint8)
q0=I[:,:,0]>.99 if I[...,0].max()>.99 else I[:,:,2]>.99
nk=cv2.erode(q0.astype(np.uint8),np.ones((3,3),np.uint8)); thin&=1-nk; mid&=1-nk
s=W/1920
k=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(max(1,round(q*s)),)*2)
def ln(m,q): return cv2.resize(cv2.dilate(m,k(q)).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)
ink=np.maximum.reduce([ln(big,6),ln(mid,4)*.95,ln(thin,2)*.62])
# luz de borde pintada, justo debajo/derecha de cada linea fina
hl=np.roll(ln(thin,2),(round(2*s) or 1,round(1*s)),(0,1))*(1-ink); hl=cv2.GaussianBlur(hl,(0,0),.7*s)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); P={a:(b[0]*W,b[1]*H) for a,b in json.load(open('p.json')).items()}
rad=np.hypot((xx-W*.5)/(W*.62),(yy-H*.52)/(H*.66)); vig=np.clip(1.12-.62*np.clip(rad-.35,0,2)**1.35,.28,1)[...,None]
rng=np.random.default_rng(2)
def cloud(sc,seed):
    q=np.random.default_rng(seed); o=np.zeros((H,W*2),np.float32); a=1
    for i in range(4): m=q.random((3*2**i+1,5*2**i),dtype=np.float32); m=np.c_[m,m[:,:1]]; o+=a*cv2.resize(m,(W*2,H),interpolation=cv2.INTER_CUBIC); a*=.5
    return (o-o.min())/(o.max()-o.min())
C1=cloud(1,1);C1=np.c_[C1,C1]
import cairocffi as cairo
def flames(t,lst):
    q=2; sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H); c=cairo.Context(sf)
    for name,sz,wd,nn in lst:
        x,y=P[name]; sz*=s; wd*=s; y+=4*s
        def outline(k,ex=0):
            # silueta unica con varias lenguas
            pts=[]; m=nn*2+1
            for i in range(m):
                u=i/(m-1)*2-1; ph=i*2.3+x*.013
                base=(1-.62*abs(u)**1.5)*(1 if abs(u)<1 else 0); tip=(.86 if i==nn else .98) if i%2 else .52
                h=sz*k*(base*tip*(1+.16*math.sin(2*math.pi*(2+i%3)*t+ph*2)+.10*math.sin(2*math.pi*5*t+ph*3))) 
                sw=wd*.09*math.sin(2*math.pi*(1+i%2)*t+ph)*(1 if i%2 else .3)
                pts.append((x+u*wd*.5*(k*.55+.45*(k>.9)+.0)+sw,y-h))
            w0=wd*.5*(k*.55+.45*(k>.9)); c.new_path(); c.move_to(x-w0*.8,y)
            c.curve_to(x-w0*1.15,y-sz*k*.15,pts[1][0]-w0*.35,pts[1][1]+sz*k*.35,*pts[1])
            for i in range(1,m-2,2):
                a_,v,b_=pts[i],pts[i+1],pts[i+2]
                c.curve_to(a_[0]+w0*.02,a_[1]+(v[1]-a_[1])*.7,v[0]-w0*.10,v[1]+sz*k*.04,*v)
                c.curve_to(v[0]+w0*.10,v[1]+sz*k*.02,b_[0]-w0*.06,b_[1]+(v[1]-b_[1])*.7,*b_)
            e=pts[m-2]; c.curve_to(e[0]+w0*.12,e[1]+sz*k*.4,x+w0*1.15,y-sz*k*.15,x+w0*.8,y)
            c.curve_to(x+w0*.4,y+wd*.10,x-w0*.4,y+wd*.10,x-w0*.8,y); c.close_path()
        for lay,(cl,k) in enumerate((((.88,.27,.03,1),1),((1,.50,.06,1),.78),((1,.72,.16,1),.52),((1,.95,.62,1),.27))):
            outline(k)
            if lay==0: c.set_source_rgba(.10,.025,.02,.9); c.set_line_width(3.6*s); c.set_line_join(cairo.LINE_JOIN_ROUND); c.stroke_preserve()
            c.set_source_rgba(*cl); c.fill()
    a=np.frombuffer(sf.get_data(),np.uint8).reshape(H,W,4).astype(np.float32)/255; return a[:,:,:3].copy(),a[:,:,3:].copy()
E_=[(rng.integers(0,3),rng.random(),rng.random(),rng.random()) for _ in range(46)]
glowbase={}
def frame(t):
    fl=1+.07*math.sin(2*math.pi*3*t)+.05*math.sin(2*math.pi*7*t+1); f2=1+.08*math.sin(2*math.pi*4*t+2)+.05*math.sin(2*math.pi*9*t)
    mg=moon@np.array([.114,.587,.299],np.float32); mo=(mg[...,None]+(moon-mg[...,None])*.72)*np.array([1,.97,.86],np.float32)*.95
    L=mo+fa*fl*1.7+fb*f2*2.0
    # tono por escalones suaves = aspecto pintado
    Y=L@np.array([.114,.587,.299],np.float32)+1e-5; Yt=Y/(1+Y*.55); g_=np.sqrt(Yt); n=11; q=g_*n; b=np.floor(q); fr=q-b; fr=np.clip((fr-.5)*2.2+.5,0,1); gq=(b+fr)/n; g2=.45*g_+.55*gq
    out=L*((g2**2)/Y)[...,None]
    sat=out@np.array([.114,.587,.299],np.float32); out=np.clip(sat[...,None]+(out-sat[...,None])*1.12,0,None)
    out=np.power(np.clip(out,0,1.4),1/2.2)
    out=out*(1+.20*hl[...,None]); 
    out=out*(1-ink[...,None]*.90)+np.array([.055,.035,.03],np.float32)*ink[...,None]*.9
    out*=vig
    o=int(W*.5+70*s*math.sin(2*math.pi*t)); m=C1[:,o:o+W]; fog=np.clip(m-.38,0,1)*np.clip(rad*1.25-.55,0,1)*.95
    out=out*(1-fog[...,None])+np.array([.36,.29,.20],np.float32)*fog[...,None]
    col,a=flames(t,[('hogar',84,122,4),('b1',78,62,3),('b2',78,62,3),('ant',44,20,1)]); out=out*(1-a)+col
    gl=np.zeros((H//4,W//4,3),np.float32)
    for nme,R,k_ in(('hogar',210,.42*fl),('b1',190,.42*f2),('b2',190,.42*f2),('ant',100,.34*fl),('farol',105,.36)):
        x,y=P[nme][0]/4,P[nme][1]/4-(10*s if nme!='farol' else 0); d=np.exp(-((xx[:H//4,:W//4]-x)**2+(yy[:H//4,:W//4]-y)**2)/(2*(R*s/4*.5)**2)); gl+=d[...,None]*np.array([.10,.36,.95],np.float32)*k_
    gl=cv2.resize(gl,(W,H)); out=1-(1-np.clip(out,0,1))*(1-np.clip(gl,0,.9))
    for who,ph,dx,sp in E_:
        x,y=P[('hogar','b1','b2')[who]]; u=(t*(1+round(sp))+ph)%1; ex=x+(dx-.5)*90*s+22*s*math.sin(u*7+dx*9); ey=y-40*s-u*190*s; cv2.circle(out,(int(ex*8),int(ey*8)),int(max(1,(2.3-1.5*u)*s)*8),(.2*(1-u),.6*(1-u*.5),1),-1,cv2.LINE_AA,3)
    return (np.clip(out,0,1)*255).astype(np.uint8)
if sys.argv[1]=='still': cv2.imwrite('still.png',frame(.12))
else:
    n=int(sys.argv[1]); import subprocess
    pr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','24','-stream_loop','0','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','loop.mp4'],stdin=subprocess.PIPE)
    for i in range(n): pr.stdin.write(frame(i/n).tobytes())
    pr.stdin.close();pr.wait()
