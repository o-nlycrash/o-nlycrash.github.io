# casas vacias (las de alquiler): del dibujo sin muebles a NOMBRE_v.bin, y sus choques en la clave v
import cv2,numpy as np,struct,json,os
O='/home/claude/demo/g16/out/m/'; I=json.load(open('rv/info.json')); J=json.load(open(O+'piezas.json')); T=0
for n,i in I.items():
    if not os.path.exists(f'rv/{n}_i_d.png'): continue
    if any(abs(i[k]-J[n][k])>.02 for k in 'xywh'): print('MEDIDA',n,[(i[k],J[n][k]) for k in 'xywh']); continue
    m,c,nn,k,d=[cv2.imread(f'rv/{n}_i_{q}.png',cv2.IMREAD_UNCHANGED) for q in 'mcnkd']; d=d.copy(); d[:,:,1]&=0xF0; h,w=m.shape[:2]; nn=cv2.resize(nn,(w//2,h//2),interpolation=cv2.INTER_AREA)
    W=lambda a,q:cv2.imencode('.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
    b=[W(m,86),W(c,76),W(nn,82),W(k,84),cv2.imencode('.png',d,[cv2.IMWRITE_PNG_COMPRESSION,9])[1].tobytes()]; x=struct.pack('<5I',*[len(q) for q in b])+b''.join(b); open(f'{O}{n}_v.bin','wb').write(x); T+=len(x)
    J[n]['v']={k:i[k] for k in('caj','luz','P')}|{'cir':i['cir']}
json.dump(J,open(O+'piezas.json','w'),separators=(',',':')); print(sum('v' in q for q in J.values()),'casas vacias',round(T/1e6,1),'MB')
