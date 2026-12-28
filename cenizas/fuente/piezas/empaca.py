# de los dibujos a un archivo por pieza: m (color y recorte) c (color propio) n (relieve) k (tinta, brillo, sombra) d (profundidad)
import cv2,numpy as np,struct,json,sys,os
D=sys.argv[1]; JS=sys.argv[2] if len(sys.argv)>2 else 'piezas.json'; O='/home/claude/demo/g16/out/m/'; os.makedirs(O,exist_ok=True); I=json.load(open(D+'/info.json')); J=json.load(open(O+JS)) if os.path.exists(O+JS) else {}
T=0
for n,i in I.items():
    for v in(('','_i') if i.get('casa') else ('',)):
        f=lambda k:cv2.imread(f'{D}/{n}{v}_{k}.png',cv2.IMREAD_UNCHANGED)
        m,c,nn,k,d=[f(q) for q in 'mcnkd']; 
        if n.startswith('s_'): m=m[:,:,:3]
        # donde no hay nada no se gasta: se recorta a lo que se ve o hace sombra
        d=d.copy(); d[:,:,1]&=0xF0; h,w=m.shape[:2]; nn=cv2.resize(nn,(w//2,h//2),interpolation=cv2.INTER_AREA)
        W=lambda a,q:cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
        b=[W(m,86),W(c,76),W(nn,82),W(k,84),cv2.imencode('.png',d,[cv2.IMWRITE_PNG_COMPRESSION,9])[1].tobytes()]; x=struct.pack('<5I',*[len(q) for q in b])+b''.join(b); open(f'{O}{n}{v}.bin','wb').write(x); T+=len(x)
    if n.startswith('s_'): J[n]={'c':i['c']}; continue
    J[n]={k:q for k,q in i.items() if q and k!='casa'}
    if i.get('casa'): J[n]['casa']=i['casa']
json.dump(J,open(O+JS,'w'),separators=(',',':')); print(len(I),'piezas',round(T/1e6,1),'MB')
