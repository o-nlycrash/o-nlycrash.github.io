# copia chica (1/6) de cada pieza dibujada a mano, con sus cinco capas: se ve mientras llega la grande, para que nunca haya cuadros negros
import io,json,struct,os
from PIL import Image
O='/home/claude/demo/g16/out/'; T=json.load(open(O+'mundo.json'))['T']; tot=0
def zo(n): return 5 if n>=41 else 3 if 18<=n<22 or n>=35 and n!=38 else 4 if 22<=n<=34 or n==38 else 1 if n in(14,15) else 2 if n in(16,17) else 0
Z={}
import re; SA=json.loads(re.search(r'SALON=(.*);',open('/home/claude/demo/g16/salon-datos.js').read())[1]); NS=SA['n']; T['11']=SA['t']; T.pop('12',0)
for k in T:
    n=int(k)
    for i,t in enumerate(T[k]):
        f='t%d_%d.bin'%(51 if n==11 else 50 if n==9 and i in NS else n,i)
        if not os.path.exists(O+f): print('falta',f); continue
        b=open(O+f,'rb').read(); L=struct.unpack('<5I',b[:20]); o=20; P=[]
        for c,l in zip('mabkd',L):
            im=Image.open(io.BytesIO(b[o:o+l])); o+=l; s=(max(8,round(im.width/6)),max(8,round(im.height/6))); q=io.BytesIO()
            if c=='d': im.convert('RGB').resize(s,Image.NEAREST).save(q,'PNG',optimize=True)
            else: im.convert('RGB').resize(s,Image.LANCZOS if c!='k' else Image.BOX).save(q,'WEBP',quality=62,method=6)
            P.append(q.getvalue())
        Z.setdefault(zo(n),[]).append((f,P))
for z,L in Z.items():
    J=json.dumps([[f]+[len(p) for p in P] for f,P in L],separators=(',',':')).encode(); J+=b' '*(-len(J)%4)
    d=struct.pack('<I',len(J))+J+b''.join(p for _,P in L for p in P); z or open(O+'mini2_0.bin','wb').write(d); tot+=len(d); print(z,len(L),len(d)//1000,'KB')
print(tot/1e6,'MB')
