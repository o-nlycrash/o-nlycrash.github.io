# empaca.py base : pasa fo_* a webp del juego
import sys; from PIL import Image
B=sys.argv[1]; O='/home/claude/demo/g16/out/'
for m,t in (('a',(1920,1080)),('v',(1080,2160))):
    r=lambda k:Image.open(f'/tmp/{B}_{m}_{k}.png').resize(t,Image.LANCZOS)
    r('p').convert('RGB').save(O+f'portada2_{m}.webp',quality=80,method=6); r('f').convert('RGB').save(O+f'portada2_{m}f.webp',quality=78,method=6); r('h').save(O+f'portada2_{m}h.webp',quality=82,method=6,exact=False)
