# lo publicado (out/m) a crudo en /tmp/w: es la base de todo lo que se cambie de aqui en adelante
import cv2,sys,shutil; O='/home/claude/demo/g16/out/m/'; s=sys.argv[1] if len(sys.argv)>1 else ''
a=cv2.imread(O+f'mundo{s}.png',-1); b=cv2.imread(O+f'abajo{s}.png',-1); b=b if b.ndim==2 else b[:,:,0]
for n,i in(('ter',2),('reg',1),('fl',0)): a[:,:,i].tofile(f'/tmp/w/{n}.bin')
b.tofile('/tmp/w/b.bin'); shutil.copy(O+f'mundo{s}.json','/tmp/w/g.json')
