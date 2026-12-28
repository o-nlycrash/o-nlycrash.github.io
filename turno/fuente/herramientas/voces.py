import subprocess,json,re,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
import io,contextlib
F=44100; O='/mnt/user-data/outputs/u/T/'; r=np.random.default_rng(3)
def lee(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',n,'-ar',str(F),'-ac','1','-f','f32le','-'],capture_output=True).stdout,'f4').astype('f8')
def bp(x,a,b,o=4):
    if a: x=sosfilt(butter(o,a,'hp',fs=F,output='sos'),x)
    if b: x=sosfilt(butter(o,b,'lp',fs=F,output='sos'),x)
    return x
def comp(x,k=.5):
    e=np.sqrt(bp(x**2,None,12,1).clip(1e-7)); return x*(e+.01)**(-k)
def cola(x,seg,mez,lp):
    n=int(F*seg); ir=bp(r.normal(0,1,n)*np.exp(-np.arange(n)/F*6/seg),150,lp); ir/=np.sqrt((ir**2).sum()); y=np.concatenate([x,np.zeros(n)]); return y+mez*fftconvolve(y,ir)[:len(y)]
def rms(x): b=np.abs(x)>np.abs(x).max()*.05; return np.sqrt((x[b]**2).mean())
def sv(n,x,nivel):
    x=x*nivel/rms(x); p=np.abs(x).max(); x=np.tanh(x/.9)*.9 if p>.9 else x; f=int(F*.012); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(F),'-ac','1','-i','-','-c:a','libvorbis','-q:a','5',O+f's_v_{n}.ogg'],input=x.astype('f4').tobytes(),check=True); print(n,round(len(x)/F,2),'pico',round(np.abs(x).max(),2))
def radio(x,ru=.012,sat=3): x=np.concatenate([np.zeros(int(F*.12)),x,np.zeros(int(F*.18))]); y=comp(bp(x,380,3100),.45); y/=rms(y); y=np.tanh(y*sat*.35)/.6; m=1+.0*x; y=bp(y,320,3500); n=bp(r.normal(0,1,len(y)),600,4200); return y+n*ru*8*(.8+.2*np.sin(np.arange(len(y))/F*2*np.pi*7))
G=lee('Gabiyoya.bin'); T={}
for l in subprocess.run(['python3','alinea.py'],capture_output=True,text=True).stdout.splitlines()[2:]:
    k,t=l.split()[:2]; a,b=map(float,t.split('-')); k=int(k); T[k]=(T.get(k,(a,0))[0],b)
for k,(a,b) in T.items():
    x=G[int(max(0,a-.05)*F):int((b+.10)*F)]
    if k==14: y=np.pad(x,(200,4000)); y=cola(bp(comp(y,.35),110,None),.5,.16,3500); sv('c14',y,.17)
    else: sv(f'c{k:02d}',radio(x,.012 if k<11 else .022),.17)
def rango(n,i): # lineas segun palabras; las etiquetas [..] separan
    w=json.load(open(n+'.json')); L=[];den=False
    for x in w:
        t=x['text']
        if t.startswith('['):
            if not den and (not L or L[-1]): L.append([])
            den=True
        if not den: L[-1].append(x)
        if t.endswith(']'): den=False
    q=L[i]; return q[0]['start'],q[-1]['end']
A=lee('Antonio.bin')
for i in (0,1): a,b=rango('Antonio',i); x=A[int(max(0,a-.04)*F):int((b+.02)*F)]; x=np.pad(x,(4000,9000)); y=comp(bp(x,420,2700),.5); y/=rms(y); y=np.tanh(y*.9); y+=bp(r.normal(0,1,len(y)),500,2600)*.10+.03*np.sin(2*np.pi*60*np.arange(len(y))/F); sv(f'h0{i+1}',bp(y,380,2900),.15)
H=lee('Roberto.bin')
for i in (0,1,2): a,b=rango('Roberto',i); x=H[int(max(0,a-.04)*F):int((b+.02)*F)]; x=np.pad(x,(400,3000)); y=cola(bp(x,90,1150,2),.9,.45,1000); sv(f'd0{i+1}',y,.15 if i<2 else .13)
sv('k01',radio(lee('Omar.bin'),.02,3.4),.17)
