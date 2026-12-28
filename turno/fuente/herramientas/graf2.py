import numpy as np,cv2,random
from PIL import Image,ImageDraw,ImageFont,ImageFilter
O='/mnt/user-data/outputs/u/T/'; F=lambda n,s:ImageFont.truetype(O+'f_'+n+'.ttf',s); r=np.random.default_rng(4); random.seed(4)
def ruido(w,h,oct=6,b=4):
    a=np.zeros((h,w),'f4')
    for i in range(oct): k=b*2**i; g=r.random((k,k)).astype('f4'); g=np.pad(g,((0,2),(0,2)),'wrap'); a+=cv2.resize(g,(int(w*(k+2)/k),int(h*(k+2)/k)),interpolation=cv2.INTER_CUBIC)[:h,:w]/2**i
    return (a-a.min())/(a.max()-a.min())
def papel(w,h,c=(222,212,186),m=1.):
    n=ruido(w,h,7,3); a=np.array(c,'f4')[None,None]*(.80+.28*n[...,None]); y,x=np.mgrid[0:h,0:w]; e=np.minimum.reduce([x,y,w-1-x,h-1-y])/(.09*w); a*=(1-.35*m*np.exp(-e*1.6)*(.5+n))[...,None]
    for _ in range(3): 
        cx,cy,q=r.integers(0,w),r.integers(0,h),r.integers(w//9,w//5); d=np.hypot(x-cx,y-cy)/q; a*=(1-.13*m*np.exp(-((d-1)*14)**2))[...,None]
    return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def tinta(im,x,y,t,f,c,jit=0,al=.88):
    l=Image.new('L',im.size,0); d=ImageDraw.Draw(l); px=x
    for ch in t: d.text((px,y+random.uniform(-jit,jit)),ch,font=f,fill=int(255*random.uniform(al-.12,al))); px+=d.textlength(ch,font=f)
    im.paste(Image.new('RGB',im.size,c),(0,0),l); return px

W,H=1560,1240; im=papel(W,H); k=(34,30,32); d=ImageDraw.Draw(im)
tinta(im,90,50,'PLAZA LUNA',F('maquina',62),k,1.5); tinta(im,505,66,'Reglas del turno de noche',F('maquina',42),k,1.2); d.line((90,140,1470,142),fill=(60,55,55),width=3)
T=[['El maniquí del Local 4 no se mueve. Si crees que','se movió, no le quites la vista de encima.'],['El teléfono público lleva años desconectado.','Si suena, no contestes.'],['Eres el único vigilante. Si ves a alguien en la','cámara 7, no trabaja aquí.'],['Si oyes agua en los baños, cierra la llave y sal.','No mires debajo de las puertas.'],['El caballito no sirve desde 2009. Si canta,','desconéctalo. No cuentes las sillas.'],['En la bodega hay cinco maniquíes. Si cuentas seis,','sal sin darles la espalda.'],['Yo nunca voy de noche. Si toco la puerta, no soy yo.']]
y=172
for i,l in enumerate(T):
    tinta(im,90,y,str(i+1)+'.',F('maquina',42),k,1)
    for s in l: tinta(im,170,y,s,F('maquina',41),k,1.1); y+=55
    y+=18
tinta(im,1090,y-10,'don Herman',F('mano',84),(30,34,92),0,.95); print('y',y)
a=np.array(im); yy=y+150; bor=(yy+np.cumsum(r.normal(0,2.4,W))-0+14*np.sin(np.arange(W)/70)).astype(int); bor=np.clip(bor,y+80,H-1); al=np.full((H,W),255,'uint8')
for i in range(W): al[bor[i]:,i]=0; a[max(0,bor[i]-7):bor[i],i]=np.clip(a[max(0,bor[i]-7):bor[i],i]*1.12+18,0,255)
o=np.dstack([a,al])[:min(H,bor.max()+4)]; Image.fromarray(o).save(O+'g_reglas.png'); im2=Image.fromarray(o)
q0=Image.new('RGB',(560,740),(200,190,165)); m=im2.convert('RGB').resize((520,int(520*o.shape[0]/o.shape[1]))); q0.paste(m,(20,60)); q0.save(O+'g_reglash.png')
W2,H2=1300,560; q=papel(W2,H2); tinta(q,95,150,'8.',F('maquina',48),k,1)
for i,s in enumerate(['No cierres la puerta. A veces ya está adentro.','Si ya la cerraste, apaga la linterna y no te','muevas. Ella no te ve si tú no la ves.']): tinta(q,180,150+i*70,s,F('maquina',40),k,1.1)
tinta(q,900,400,'Chuy',F('mano',84),(96,24,24),0,.95); a=np.array(q); al=np.full((H2,W2),255,'uint8'); bo=np.clip(50+np.cumsum(r.normal(0,2.4,W2))*.5+16*np.sin(np.arange(W2)/70),0,110).astype(int)
for i in range(W2): al[:bo[i],i]=0
Image.fromarray(np.dstack([a,al])).save(O+'g_regla5.png')
def luz(n,w,h,bg,s,fn,z,c):
    im=Image.new('RGB',(w,h),bg); d=ImageDraw.Draw(im); z=int(min(z,z*w*.92/d.textlength(s,font=F(fn,z)))); tw=d.textlength(s,font=F(fn,z)); d.text(((w-tw)/2,h/2),s,font=F(fn,z),fill=c,anchor='lm'); a=np.array(im).astype('f4')*(.75+.35*ruido(w,h,6,3)[...,None]); Image.fromarray(np.clip(a,0,255).astype('uint8')).save(O+n+'.jpg',quality=92)
luz('g_comida',1024,220,(206,150,44),'ÁREA DE COMIDA','letrero',140,(96,20,18)); luz('g_tacos',1024,220,(150,30,26),'TACOS Y TORTAS','letrero',130,(246,226,180)); luz('g_jugos',1024,220,(46,104,60),'JUGOS Y LICUADOS','letrero',120,(246,232,190)); luz('g_banos',512,128,(38,44,58),'BAÑOS','letrero',84,(222,218,204)); luz('g_moneda',512,128,(206,150,44),'NO FUNCIONA','letrero',70,(60,20,18))
