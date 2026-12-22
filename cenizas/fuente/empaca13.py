import sys
SUR='../p5/r/'; CRP=sys.argv[2]
import cv2,numpy as np,json,math,re,os
os.chdir('/home/claude/demo/g16'); m=json.load(open('../p2/r/m.json')); m3=json.load(open('../p3/r/m.json')); m4=json.load(open('../p4/r/m.json')); m5=json.load(open(SUR+'m.json')); O='cap/'; os.makedirs(O,exist_ok=True)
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
SE6=[('0','n0','tl'),('0','o0','bl'),('2','o2','bl'),('9','u9','px'),('9','o9','bl'),('4','l4','tl'),('4','e4','br'),('6','e6','br'),('10','e10','br'),('1','i1','tl'),('9','m9','px')]
T6='../p6/r/'
def tiras(a,t,q):
    a=a.copy(); L=q[0]=='L'; s=1 if L else 2
    if L and 9<=int(t)<14:      # raya clara en la union de las mallas de suelo
        r=180-(0 if int(t)<11 else 1456-m5['BB']['ABC'[int(t)-11]][3])
        if r>6: g=a[r-6:r+7].astype(np.float32); w=np.linspace(0,1,13)[:,None,None]; li=g[:1]*(1-w)+g[-1:]*w; ds=(np.abs(g-li).max((0,2))<900)[None,:,None]; a[r-6:r+7]=np.where(ds,li,g).astype(a.dtype)
    for ta,n,an in SE6:
        if ta!=t: continue
        p=rd0(f'{"../p7/r/" if n=="m9" else T6}{q}_{n}.png'); h,w=p.shape[:2]; y=0 if an[0]=='t' else a.shape[0]-h; x=0 if an[1]=='l' else a.shape[1]-w
        if an=='px':
            X0,Y0=int(((-3.2 if n=='m9' else 4.5)+12.9)/27*2808)*s,a.shape[0]-int((.385 if n=='m9' else .94)*1456)*s; best=None
            for dx in range(-3,4):
                for dy in range(-3,4):
                    yy,xx=Y0+dy,X0+dx; d_=np.abs(a[yy:yy+20*s,xx:xx+w].astype(np.float32)-p[:20*s]).mean(); best=min(best or (1e9,),(d_,xx,yy))
            _,x,y=best; print(n,q,best)
        m=np.ones((h,w,1),np.float32); f=20*s if L else 0
        if L:
            for i in range(f):
                v=i/f
                if an!='tl' and an!='bl' : m[:,i]=np.minimum(m[:,i],v)
                if an in('tl','bl','px') and w<a.shape[1]: m[:,-1-i]=np.minimum(m[:,-1-i],v)
                if an in('bl','br','px') and h<a.shape[0]: m[i]=np.minimum(m[i],v)
                if an in('tl','px'): m[-1-i]=np.minimum(m[-1-i],v)
        if h>a.shape[0]: p,m=p[-a.shape[0]:],m[-a.shape[0]:]; h=a.shape[0]; y=0
        a[y:y+h,x:x+w]=(a[y:y+h,x:x+w]*(1-m)+p*m+(.5 if L else 0)).astype(a.dtype)
    if t=='5':               # orillas del deposito: muro nuevo
        B5=m3['B']; b=tiras(rd(f'../p3/r/{q}4.png'),'4',q); y0=b.shape[0]-B5[3]*s; o=b[y0:y0+a.shape[0],B5[0]*s:B5[0]*s+a.shape[1]]
        l,r=int((14.88+12.9-27)*104-B5[0])*s,int((39.14+12.9-27)*104-B5[0])*s; a[:,:l]=o[:,:l]; a[:,r:]=o[:,r:]
    return a
for t in (sys.argv[1].split(',') if len(sys.argv)>1 else [str(i) for i in range(14)]):
    B_=J if t in('0','1') else '../p2/r/' if t in('2','3') else '../p3/r/' if t in('4','5') else '../p4/r/' if int(t)<9 else SUR if int(t)<14 else CRP
    fl=lambda f:rd(f).astype(np.float32)/65535
    for k in 'mab': im=tiras(junta(k) if t=='0' and k in 'ab' else rd(f'{B_}L{k}{t}.png'),t,'L'+k); im=np.minimum(im.astype(np.float32)*(1.30 if k=='m' else 1.06),65535) if (18<=int(t)<22 or int(t) in(35,36,37,39,40,41,42,43,44)) else im; cv2.imwrite(O+f'{k}{t}.webp',cv2.convertScaleAbs(im,alpha=1/257),[cv2.IMWRITE_WEBP_QUALITY,90])
    H,W=im.shape[:2]; I,N,Dr=[tiras(rd(f'{B_}{q}{t}.png'),t,q) for q in('id','nor','dep')]; cielo=Dr[:,:,0]==0; Dr=Dr.copy(); Dr[cielo]=65535; print(t,'cielo',round(float(cielo.mean()),3)); I,N,Dr=I.astype(np.float32)/65535,N.astype(np.float32)/65535,Dr[:,:,0]; D=Dr.astype(np.float32)/65535*30
    g=diff(I[:,:,2:3])>.004; p=diff(I[:,:,1:2])>.004; n=diff(N)>.33; dd=diff(D); nk=cv2.erode((I[:,:,2]>.995).astype(np.uint8),np.ones((3,3),np.uint8))
    big=(dd>.38).astype(np.uint8); mid=((g&(dd>.05))|(dd>.16)).astype(np.uint8)&(1-nk); thin=(p|n).astype(np.uint8)&(1-nk)
    k_=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q)); ln=lambda a,q:cv2.resize(cv2.dilate(a,k_(q)).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)
    ink=np.maximum.reduce([ln(big,6),ln(mid,4)*.95,ln(thin,2)*.62]); hl=np.roll(ln(thin,2),(2,1),(0,1))*(1-ink); hl=cv2.GaussianBlur(hl,(0,0),.7)
    if 9<=int(t)<14:      # union de las dos mallas de suelo (y=-28.5): sin linea de tinta sobre el pasto
        r=180-(0 if int(t)<11 else 1456-m5['BB']['ABC'[int(t)-11]][3]); so=cv2.resize((I[:,:,2]>.995).astype(np.uint8),(ink.shape[1],ink.shape[0]),interpolation=cv2.INTER_AREA)
        if r>0: so=cv2.erode(so,np.ones((1,3),np.uint8)); q=so[max(0,r-5):r+6]>0; ink[max(0,r-5):r+6][q]=0; hl[max(0,r-5):r+6][q]=0
    cv2.imwrite(O+f'k{t}.webp',(np.dstack([hl*0,hl,ink])*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,92])
    d=(np.minimum(Dr[::2,::2][:H,:W].astype(np.int32)+8,65535)//16*16).astype(np.uint16); cv2.imwrite(O+f'd{t}.png',np.dstack([np.zeros_like(d,np.uint8),(d&255).astype(np.uint8),(d>>8).astype(np.uint8)]))

v=json.load(open('out/mundo.json'))
# ---- trozos: cada lamina se parte en piezas de ~700 px; un archivo por pieza con las 5 capas
import struct,sys as _s
def trozos(nl):
    v['T']=v.get('T',{}); PAD=2
    for t in nl:
        L={k:cv2.imread(f'{O}{k}{t}.webp') for k in 'mabk'}; L['d']=cv2.imread(f'{O}d{t}.png'); H,W=L['m'].shape[:2]; nx,ny=max(1,round(W/702)),max(1,round(H/728)); P_=[]
        X=[round(W*i/nx) for i in range(nx+1)]; Y=[round(H*i/ny) for i in range(ny+1)]
        for j in range(ny):
            for i in range(nx):
                b=[]
                for k in 'mabkd':
                    im=cv2.copyMakeBorder(L[k],PAD,PAD,PAD,PAD,cv2.BORDER_REPLICATE)[Y[j]:Y[j+1]+2*PAD,X[i]:X[i+1]+2*PAD]
                    b.append(cv2.imencode('.png' if k=='d' else '.webp',im,[] if k=='d' else [cv2.IMWRITE_WEBP_QUALITY,91 if k!='k' else 92])[1].tobytes())
                open(f'out/t{t}_{len(P_)}.bin','wb').write(struct.pack('<5I',*[len(q) for q in b])+b''.join(b)); P_.append([X[i]/W,1-Y[j+1]/H,X[i+1]/W,1-Y[j]/H,X[i+1]-X[i],Y[j+1]-Y[j]])
        v['T'][t]=P_
mc=json.load(open(CRP+'m.json')); v['alc']=mc
trozos(sys.argv[1].split(',')); json.dump(v,open('out/mundo.json','w'))
