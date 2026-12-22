import sys
SUR=sys.argv[2] if len(sys.argv)>2 else '../p5/r/'
import cv2,numpy as np,json,math,re,os
os.chdir('/home/claude/demo/g5'); m=json.load(open('../p2/r/m.json')); m3=json.load(open('../p3/r/m.json')); m4=json.load(open('../p4/r/m.json')); m5=json.load(open(SUR+'m.json')); O='out/'; os.makedirs(O,exist_ok=True)
rd0=lambda f:cv2.imread(f,cv2.IMREAD_UNCHANGED)[:,:,:3]
def rd(f):   # la lamina 2 lleva pegada la franja nueva de la calle del templo
    if 'dep' in f and re.search(r'dep[23678]\.png$',f):      # filas de abajo: profundidad con rango 8-38
        a=rd0('../p4/d8/'+f.split('/')[-1])
        if f.endswith('dep2.png'): p=rd0('../p4/d8/t/dep2.png'); a[-p.shape[0]:,-p.shape[1]:]=p
        return a
    a=rd0(f)
    if not f.startswith('../p2/r/') or not re.search(r'[a-zL]2\.png$',f): return a
    p=rd0('../p4/r/'+f.split('/')[-1]); h,w=p.shape[:2]; m=np.ones((h,w,1),np.float32)
    if '/L' in f:
        for i in range(24): m[i]=np.minimum(m[i],i/24); m[:,i]=np.minimum(m[:,i],i/24)
    a[-h:,-w:]=(a[-h:,-w:]*(1-m)+p*m+.5*('/L' in f)).astype(a.dtype); return a
def diff(a):
    d=np.zeros(a.shape[:2],np.float32); dx=np.abs(a[:,1:]-a[:,:-1]);dy=np.abs(a[1:]-a[:-1]); dx=dx.max(2) if a.ndim==3 else dx; dy=dy.max(2) if a.ndim==3 else dy
    d[:,1:]=dx; d[1:]=np.maximum(d[1:],dy); return d
import shutil
J='../jg/r/'
def junta(k):
    im=cv2.imread(J+f'L{k}0.png',-1)[:,:,:3].astype(np.float32)/65535; f=cv2.imread(f'../p2/r/F{k}.png',-1)[:,:,:3].astype(np.float32)/65535; h=f.shape[0]; im[-h:]=(im[-h:]**2.2+f**2.2).clip(0,1)**(1/2.2); return (im*65535+.5).astype(np.uint16)
import sys
for t in (sys.argv[1].split(',') if len(sys.argv)>1 else [str(i) for i in range(14)]):
    B_=J if t in('0','1') else '../p2/r/' if t in('2','3') else '../p3/r/' if t in('4','5') else '../p4/r/' if int(t)<9 else SUR
    fl=lambda f:rd(f).astype(np.float32)/65535
    for k in 'mab': im=junta(k) if t=='0' and k in 'ab' else rd(f'{B_}L{k}{t}.png'); cv2.imwrite(O+f'{k}{t}.webp',cv2.convertScaleAbs(im,alpha=1/257),[cv2.IMWRITE_WEBP_QUALITY,90])
    H,W=im.shape[:2]; I,N,Dr=fl(f'{B_}id{t}.png'),fl(f'{B_}nor{t}.png'),rd(f'{B_}dep{t}.png')[:,:,0]; D=Dr.astype(np.float32)/65535*30
    g=diff(I[:,:,2:3])>.004; p=diff(I[:,:,1:2])>.004; n=diff(N)>.33; dd=diff(D); nk=cv2.erode((I[:,:,2]>.995).astype(np.uint8),np.ones((3,3),np.uint8))
    big=(dd>.38).astype(np.uint8); mid=((g&(dd>.05))|(dd>.16)).astype(np.uint8)&(1-nk); thin=(p|n).astype(np.uint8)&(1-nk)
    k_=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q)); ln=lambda a,q:cv2.resize(cv2.dilate(a,k_(q)).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)
    ink=np.maximum.reduce([ln(big,6),ln(mid,4)*.95,ln(thin,2)*.62]); hl=np.roll(ln(thin,2),(2,1),(0,1))*(1-ink); hl=cv2.GaussianBlur(hl,(0,0),.7)
    if int(t)>=9:      # union de las dos mallas de suelo (y=-28.5): sin linea de tinta sobre el pasto
        r=180-(0 if int(t)<11 else 1456-m5['BB']['ABC'[int(t)-11]][3]); so=cv2.resize((I[:,:,2]>.995).astype(np.uint8),(ink.shape[1],ink.shape[0]),interpolation=cv2.INTER_AREA)
        if r>0: so=cv2.erode(so,np.ones((1,3),np.uint8)); q=so[max(0,r-5):r+6]>0; ink[max(0,r-5):r+6][q]=0; hl[max(0,r-5):r+6][q]=0
    cv2.imwrite(O+f'k{t}.webp',(np.dstack([hl*0,hl,ink])*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
    d=(np.minimum(Dr[::2,::2][:H,:W].astype(np.int32)+8,65535)//16*16).astype(np.uint16); cv2.imwrite(O+f'd{t}.png',np.dstack([np.zeros_like(d,np.uint8),(d&255).astype(np.uint8),(d>>8).astype(np.uint8)]))

v=json.load(open('../jg/out2/mundo.json')); W0=v['W']; v['P']={**m5['P'],**m4['P'],**m3['P'],**m['P'],**v['P']}; v['B']=[v['B'],m['B'],m3['B'],m4['BB']['templo'],m4['BB']['tienda']]+[[round(q*W0/m5['W']) for q in m5['BB'][k]] for k in 'ABC']; json.dump(v,open(O+'mundo.json','w'))
import glob
for f in glob.glob('../jg/out2/f_*.webp')+glob.glob('../pj/*.glb'): shutil.copy(f,O)
shutil.copy('index.html',O)
