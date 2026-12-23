import numpy as np,wave,subprocess,json,re
R=44100; OUT='/home/claude/demo/g16/out/'
def lee(n):
    w=wave.open(f'wav/{n}.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;return a.reshape(-1,w.getnchannels())
def graba(n,d):
    w=wave.open(n,'wb');w.setnchannels(d.shape[1]);w.setsampwidth(2);w.setframerate(R);w.writeframes((np.clip(d,-1,1)*32767).astype(np.int16).tobytes());w.close()
def lufs(f):
    s=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',s)[-1])
def ton(d,k): # sube o baja el tono
    n=int(len(d)/k);return np.interp(np.arange(n)*k,np.arange(len(d)),d)
# ---- efectos en una sola tira. nivel: fuerza del tramo mas alto, en dB
FX=dict(espada=-17,tiro=-15,vara=-18,pega=-16,dano=-14,bloqueo=-16,fuego=-14,hielo=-16,sagrado=-19,giro=-15,tierra=-13,rayo=-15,mejora=-18,cura=-20,pocion=-18,loot=-18,raro=-17,nivel=-14,mision=-17,muere=-17,jefe=-12,caer=-13,clic=-27,paso=-27)
SRC=dict(vara='vara_2',jefe='jefe_fx'); tira=[np.zeros(int(.4*R))]; tira[0][int(.1*R):int(.1*R)+3]=.95; pos=.4; T={}
for n,db in FX.items():
    d=lee(SRC.get(n,n)).mean(1); p=abs(d).max(); a=max(0,np.argmax(abs(d)>p*.05)-int(.004*R)); d=d[a:]
    if n=='giro': # tres tajos seguidos a partir del que salio bien
        b=np.zeros(int(.62*R))
        for k,(t,q,g) in enumerate([(0,1,.8),(.13,1.12,.9),(.27,.9,1)]): c=ton(d,q);i=int(t*R);m=min(len(c),len(b)-i);b[i:i+m]+=c[:m]*g
        d=b
    e=np.sqrt(np.convolve(d*d,np.ones(2205)/2205,'same')); z=len(e)-np.argmax(e[::-1]>e.max()*.012); d=d[:z].copy(); f=min(len(d)//3,int(.09*R)); d[-f:]*=np.linspace(1,0,f)**1.5; d[:60]*=np.linspace(0,1,60)
    d*=10**(db/20)/np.sqrt(np.convolve(d*d,np.ones(2205)/2205,'same')).max(); p=abs(d).max()
    if p>.95:d=np.tanh(d/.95*1.1)*.95/np.tanh(p/.95*1.1)*min(1,p) if p<2 else d*.95/p
    T[n]=[round(pos,3),round(len(d)/R,3)]; g=int(.06*R); tira+= [d,np.zeros(g)]; pos+=(len(d)+g)/R
s=np.concatenate(tira); graba('tira.wav',s[:,None]); subprocess.run(f'ffmpeg -loglevel error -y -i tira.wav -c:a libmp3lame -b:a 96k -map_metadata -1 {OUT}son_fx.mp3',shell=True,check=True)
print('tira',round(pos,1),'s pico',abs(s).max())
L={}
for n,o in dict(pueblo=-19,puerto=-19,bosque=-21,cripta=-21,jefe=-16.5).items():
    g=o-lufs(f'wav/L_{n}.wav'); L[n]=float(open(f'wav/L_{n}.txt').read())
    for suf,op in(('','-b:a 112k'),('_m','-ac 1 -b:a 64k')): subprocess.run(f'ffmpeg -loglevel error -y -i wav/L_{n}.wav -af "volume={g}dB,alimiter=limit=0.93:level=false" -c:a libmp3lame {op} -map_metadata -1 {OUT}mus_{n}{suf}.mp3',shell=True,check=True)
    print(n,'ganancia',round(g,1))
AM={}
for n,o,src in(('pueblo',-32,'amb_pueblo'),('bosque',-31,'amb_bosque'),('puerto',-30,'amb_puerto'),('cripta',-33,'amb_cripta_1')):
    d=lee(src); g=int(.25*R); x=int(.6*R) # empalme propio por si el archivo trae un hueco en los bordes
    d=d[int(.05*R):len(d)-int(.05*R)]; l=len(d)-x; t=np.linspace(0,np.pi/2,x)[:,None]; z=d[:l].copy(); z[:x]=d[:x]*np.sin(t)+d[l:l+x]*np.cos(t); graba('a.wav',np.concatenate([z[-g:],z,z[:g]])); q=o-lufs('a.wav'); AM[n]=round(l/R,6)
    subprocess.run(f'ffmpeg -loglevel error -y -i a.wav -ac 1 -af "volume={q}dB,alimiter=limit=0.9:level=false" -c:a libmp3lame -b:a 56k -map_metadata -1 {OUT}amb_{n}.mp3',shell=True,check=True); print('amb',n,round(q,1))
open('/home/claude/demo/g16/son-datos.js','w').write('// Donde empieza y cuanto dura cada efecto en son_fx.mp3 (segundos), y el largo exacto de cada vuelta de musica y ambiente. Lo escribe arma.py\nexport const TIRA='+json.dumps(T)+',\n VUELTA='+json.dumps(L)+',\n VUELTAA='+json.dumps(AM)+';\n')
