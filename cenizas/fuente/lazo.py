# busca donde empalma mejor cada musica y la deja lista para repetirse sin que se note
import numpy as np,wave,subprocess
def lee(n):
    w=wave.open(f'wav/{n}.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;return a.reshape(-1,w.getnchannels()),w.getframerate()
H=1024
def rasgos(d,r):
    m=d.mean(1);n=(len(m)-4096)//H;S=np.abs(np.fft.rfft(np.stack([m[i*H:i*H+4096] for i in range(n)])*np.hanning(4096)));f=np.fft.rfftfreq(4096,1/r);C=np.zeros((n,12))
    for k in np.where((f>90)&(f<2500))[0]:C[:,int(round(12*np.log2(f[k]/440)))%12]+=S[:,k]
    C/=np.linalg.norm(C,axis=1,keepdims=True)+1e-6;L=np.log1p(S*3);o=np.maximum(0,np.diff(L,axis=0,prepend=L[:1])).sum(1);o=(o-o.mean())/(o.std()+1e-6);E=np.log(np.sqrt((S**2).sum(1))+1e-3);return C,o,E
for n,s0,s1,e,X in [('pueblo',.6,14,107,1.5),('puerto',0,14,113,1.5),('bosque',2,14,119.5,4),('cripta',3,12,113,5),('jefe',0,8,119.5,.12)]:
    d,r=lee(n);C,o,E=rasgos(d,r);k=lambda t:int(t*r/H);W=k(4);best=(-9,)
    for s in range(k(s0),k(s1)):
        for b in range(k(e-26),k(e)-W):
            pass
    A=[];ss=range(k(s0),k(s1),2)
    for s in ss:
        for b in range(k(e-24),k(e)-W):
            q=(C[s:s+W]*C[b:b+W]).sum(1).mean()*2+ (o[s:s+W]*o[b:b+W]).mean()*(1.2 if n in('pueblo','puerto','jefe') else .2)-abs(E[s:s+W]-E[b:b+W]).mean()*.8+ (b-s)*H/r*.004
            if q>best[0]:best=(q,s,b)
    q,s,b=best;s*=H;b*=H
    # ajuste fino por muestras
    m=d.mean(1);w=int(.8*r);ref=m[s:s+w];rg=H
    c=[float((ref*m[b+j:b+j+w]).sum()) for j in range(-rg,rg,4)];b+=int(np.argmax(c)*4-rg)
    x=int(X*r);L=b-s;t=np.linspace(0,1,x)[:,None];lz=d[s:s+L].copy(); lz[:x]=d[s:s+x]*np.sin(t*np.pi/2)+d[b:b+x]*np.cos(t*np.pi/2)
    g=int(.25*r);out=np.concatenate([lz[-g:],lz,lz[:g]]);print(n,f'calidad {q:.2f} de {s/r:.2f} a {b/r:.2f} s, dura {L/r:.4f}')
    w=wave.open(f'wav/L_{n}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(r);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close();open(f'wav/L_{n}.txt','w').write(f'{L/r:.6f}')
