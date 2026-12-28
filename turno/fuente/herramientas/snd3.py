import numpy as np,scipy.signal as sg,subprocess,glob
O='/mnt/user-data/outputs/u/T/';F=44100;r=np.random.default_rng(3)
L=glob.glob('/home/claude/cc0/opengameart-sound-effect*/**/*',recursive=True)
def c(b,v=1.,d=None,o=0):
    f=[x for x in L if x.rsplit('/',1)[-1].rsplit('.',1)[0]==b and x.lower().endswith(('wav','ogg','flac','mp3'))][0]
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(o),'-i',f]+(['-t',str(d)] if d else [])+['-ac','1','-ar',str(int(F/v)),'-f','f32le','-'],capture_output=True).stdout,'f4').copy(); return a/np.abs(a).max()
def T(d): return np.arange(int(F*d))/F
def nz(d): return r.standard_normal(int(F*d))
def f(x,lo=None,hi=None,n=2):
    s=sg.butter(n,[lo,hi],'bandpass',fs=F,output='sos') if lo and hi else sg.butter(n,hi or lo,'low' if hi else 'high',fs=F,output='sos'); return sg.sosfilt(s,x)
def rev(x,t=1.2,m=.35,lo=250,hi=4500):
    h=f(nz(t),lo,hi)*np.exp(-T(t)*5/t); h/=np.sqrt((h**2).sum()); w=sg.fftconvolve(np.pad(x,(0,int(F*t))),h)[:len(x)+int(F*t)]; return np.pad(x,(0,int(F*t)))+w*m*np.abs(x).max()/max(np.abs(w).max(),1e-6)
def mix(*q):
    n=max(int(o*F)+len(x) for x,g,o in q); y=np.zeros(n)
    for x,g,o in q: i=int(o*F); y[i:i+len(x)]+=x*g
    return y
def loop(x,s=1.): k=int(F*s); w=np.linspace(0,1,k); y=x[:-k].copy(); y[:k]=y[:k]*w+x[-k:]*(1-w); return y
def sv(n,x,g=.9,fin=True):
    x=np.asarray(x,'f8'); x=x/np.abs(x).max()*g
    if fin: m=min(800,len(x)//4); x[-m:]*=np.linspace(1,0,m)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(F),'-ac','1','-i','-','-q:a','5',O+'s_'+n+'.ogg'],input=x.astype('f4').tobytes())
    print(n,'%.1f'%(len(x)/F),end=' ')

import re
def busca(p): return [x for x in L if re.search(p,x,re.I) and x.lower().endswith(('wav','ogg','flac','mp3'))]
t=T(7); a=f(nz(7),900,7000)*(.7+.3*f(nz(7),None,9)*9)+.8*f(nz(7),250,900); 
for _ in range(420):
    d=r.uniform(.012,.05); q=T(d); i=int(r.random()*(len(a)-F*.06)); b=np.sin(2*np.pi*np.cumsum(r.uniform(500,2200)*(1+1.2*q/d))/F)*np.sin(np.pi*q/d)*r.uniform(.4,2.2); a[i:i+len(b)]+=b*np.std(a)*2.2
sv('agua',loop(rev(a,.9,.3)[:len(a)]),.7,False)
def chir(d,f0,f1,k): t=T(d); ph=np.cumsum((f0+(f1-f0)*t/d)*(1+.12*f(nz(d),None,9)*6))/F; s=(np.diff(np.floor(ph),prepend=0)>0)*1.; return sum(f(s,h*.93,h*1.07)*g for h,g in k)*np.sin(np.pi*t/d)**.5
sv('llave',rev(mix((chir(.5,60,110,((1500,1),(2700,.7))),9,0),(chir(.6,70,130,((1650,1),(2900,.7))),9,.62),(f(nz(.25),200,900)*np.exp(-T(.25)*18),.5,1.3)),1,.35),.75)
# caja de musica desafinada: melodia propia en 3/4
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nota(m,d,g): q=T(d); w=440*2**((m-69)/12)*(1+.004*np.sin(2*np.pi*5.1*q+m)); return g*(np.sin(2*np.pi*w*q)+.45*np.sin(2*np.pi*w*2.76*q)*np.exp(-q*9)+.22*np.sin(2*np.pi*w*5.4*q)*np.exp(-q*20))*np.exp(-q*3.1)*np.minimum(1,q*600)
mel=[(76,2),(72,1),(74,2),(69,1),(72,1),(71,1),(69,1),(64,3),(77,2),(74,1),(76,2),(72,1),(71,1),(69,1),(68,1),(69,3)]; baj=[(45,52,57),(50,57,62),(45,52,57),(40,52,56),(50,57,62),(45,52,57),(40,50,56),(45,52,57)]
be=.40; Q=[]; p=0
for v in range(2):
    for i,(m,d) in enumerate(mel): Q.append((nota(m-(12 if 0 else 0),1.6,.9),1,p*be+r.normal(0,.012))); p+=d
    if v==0: pass
for c_,ch in enumerate(baj*2):
    for j,m in enumerate(ch): Q.append((nota(m+12,1.2,.42),1,(c_*3+j)*be+.02+r.normal(0,.01)))
Q=[(x,g,max(0,o)) for x,g,o in Q]; y=mix(*Q)[:int(F*48*be)]; q=np.arange(len(y))/F; ph=np.arange(len(y))+F*.0022*np.sin(2*np.pi*.7*q)+F*.0008*np.sin(2*np.pi*4.3*q); y=np.interp(ph,np.arange(len(y)),y); y=np.tanh(f(y,260,3800)*2.4)+.012*nz(len(y)/F+1)[:len(y)]+.05*np.sin(2*np.pi*60*q); sv('caballito',rev(y,1.1,.2)[:len(y)],.75,False)
sv('arrastre',rev(mix(*[(chir(r.uniform(.3,.8),r.uniform(30,60),r.uniform(50,120),((r.uniform(300,500),1),(r.uniform(900,1300),.8),(r.uniform(1900,2600),.5))),r.uniform(6,12),r.uniform(0,.45)) for _ in range(9)]),1.7,.5),.95)
sv('cortina',rev(mix(*[(f(nz(.09),500,5000)*np.exp(-T(.09)*45),1.+.5*r.random(),i*.075+r.normal(0,.006)) for i in range(26)],(chir(2,14,34,((210,1),(560,.8),(1300,.5))),9,0),(f(nz(.4),50,200)*np.exp(-T(.4)*12),2,2.0)),1.6,.4),.9)
sv('fusible',mix((c('switch_02'),.8,0),(f(nz(.12),1500,6000)*np.exp(-T(.12)*50),.3,.05)),.8)
