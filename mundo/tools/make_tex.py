# Texturas de suelo nuevas (arena, nieve, pantano, tierra, tablas): "gradient map" sobre la luminancia de la hierba pintada
# + detalle procedural. Son marcadores de posicion con el mismo grano pintado; se pueden reemplazar por arte generado (mismo nombre).
import numpy as np, cv2, os
from PIL import Image, ImageFilter
R=os.path.join(os.path.dirname(__file__),'..','tex'); rng=np.random.default_rng(7)
S=512
def lum_src(name):
    im=cv2.imread(os.path.join(R,name+'.jpg'));im=cv2.resize(im,(S,S),interpolation=cv2.INTER_CUBIC)
    # hacer sin costuras: mezclar con version desplazada
    a=im.astype(np.float32);b=np.roll(np.roll(a,S//2,0),S//2,1)
    y,x=np.mgrid[0:S,0:S];wx=np.abs(x-S/2)/(S/2);wy=np.abs(y-S/2)/(S/2);w=np.clip(1-np.maximum(wx,wy)**.8,0,1)[...,None]
    w=np.minimum(1,np.minimum(wx,wy)*1.0+0)[...,None]
    out=a*(1-w)+b*w
    g=cv2.cvtColor(out.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)/255
    return g
def tile_noise(scale,seed):
    r=np.random.default_rng(seed);n=r.random((scale,scale)).astype(np.float32)
    n=np.tile(n,(3,3));n=cv2.resize(n,(S*3,S*3),interpolation=cv2.INTER_CUBIC)
    return n[S:2*S,S:2*S]
def fbm(seed):return .5*tile_noise(4,seed)+.3*tile_noise(8,seed+1)+.2*tile_noise(16,seed+2)
def norm(a):a=a-a.min();return a/(a.max()+1e-6)
def ramp(v,stops):
    v=np.clip(v,0,1);xs=[s[0] for s in stops];out=np.zeros(v.shape+(3,),np.float32)
    for c in range(3):out[...,c]=np.interp(v,xs,[s[1][c] for s in stops])
    return out
def save(a,n):
    a=np.clip(a,0,255).astype(np.uint8);Image.fromarray(a).filter(ImageFilter.UnsharpMask(1.2,70,2)).save(os.path.join(R,n+'.jpg'),quality=90)
g=norm(lum_src('grass'));g=cv2.GaussianBlur(g,(0,0),1.1)
n1=norm(fbm(1));n2=norm(fbm(5))
# ARENA: dunas suaves + rizos pintados + granos
y,x=np.mgrid[0:S,0:S].astype(np.float32)
rip=np.sin((x*.045+y*.02+n1*7)*2*np.pi/ (S/ (S*.045)) )
rip=np.sin((x/S*6+y/S*2+n1*3.2)*2*np.pi)*.5+.5
v=.45*n1+.25*g+.30*rip*.6+.1*n2
sand=ramp(norm(v),[(0,(196,152,92)),(.35,(222,184,118)),(.7,(238,206,142)),(1,(250,226,170))])
grain=(tile_noise(128,9)-.5)*26;sand+=grain[...,None]
save(sand,'sand')
# NIEVE: suave con sombras azuladas y brillos
v=.55*n1+.25*n2+.2*g
snow=ramp(norm(v),[(0,(170,196,226)),(.4,(214,228,244)),(.75,(240,247,255)),(1,(255,255,255))])
sp=(tile_noise(256,11)>.93).astype(np.float32)[...,None]*40
snow=snow+sp*.9+(tile_noise(128,13)-.5)[...,None]*10
save(snow,'snow')
# PANTANO: barro oscuro verdoso con musgo y charcos
v=.45*n1+.35*g+.2*n2
sw=ramp(norm(v),[(0,(30,34,28)),(.4,(52,58,40)),(.75,(80,82,50)),(1,(108,106,64))])
moss=(norm(fbm(21))>.62).astype(np.float32);moss=cv2.GaussianBlur(moss,(0,0),2.5)[...,None]
sw=sw*(1-.35*moss)+np.array([62,96,50],np.float32)*.35*moss
sw+= (tile_noise(128,23)-.5)[...,None]*14
save(sw,'swamp')
# TIERRA / CAMINO: tierra pisada con piedritas
v=.4*n1+.4*g+.2*n2
d=ramp(norm(v),[(0,(98,70,44)),(.4,(130,96,62)),(.75,(160,122,80)),(1,(184,146,98))])
peb=(tile_noise(64,31)>.9).astype(np.float32);peb=cv2.GaussianBlur(peb,(0,0),1.3)[...,None]
d=d*(1-.25*peb)+np.array([150,140,128],np.float32)*.25*peb
d+=(tile_noise(128,33)-.5)[...,None]*14
save(d,'dirt')
# TABLAS de madera (puentes): tablas horizontales con veta y clavos
pl=np.zeros((S,S,3),np.float32);nb=8;h=S//nb
for i in range(nb):
    base=np.array([150,104,62],np.float32)*(0.82+0.3*rng.random())
    veta=(np.sin((x*.05+ rng.random()*9 + tile_noise(16,40+i)*5)*1.0)*.5+.5)*.12+.9
    blk=base[None,None,:]*veta[i*h:(i+1)*h,:,None]
    blk=blk+ (tile_noise(256,50+i)[i*h:(i+1)*h,:,None]-.5)*22
    pl[i*h:(i+1)*h]=blk
    pl[i*h:i*h+3]*=.45;pl[(i+1)*h-3:(i+1)*h]*=.7
    for cx in (14,S-14):
        cv2.circle(pl,(cx,i*h+h//2),3,(70,56,44),-1)
save(pl,'plank')
print('ok')
