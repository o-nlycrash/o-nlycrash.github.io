from base import *
import sys
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import cg
ZC=np.array([[90,90,90],[60,60,235],[235,140,40],[70,210,70],[40,210,240]],np.float32)   # BGR para revisar
def reglas(f,x,y,az,nx,h,s,v,H,hu):
    L=np.full(len(x),-1); B=lambda *n:np.isin(H,[hu.index(k) for k in n]); mano=B('LeftHand','RightHand'); caf=(h<17)&(s>75); 
    def p(l,c): L[c]=l
    if f=='Caballero':
        azul=(h>95)&(h<128)
        p(3,(y>.80)&(y<.90)&(az<.075)&(s<90)); p(3,(az>.25)&(az<.36)&(y>.5)); p(0,(az>.40)); p(3,(y>.57)&(y<.70)&(x>.05)&(az<.08)); p(3,(y>.34)&(y<.44)&(x>.03)&(az>.055)&(az<.11)&~caf&~azul); p(3,(y<.25)&(az<.16)&(x>-.03)); p(3,(y<.13)); p(3,(az>.11)&(az<.19)&(y>.71)&(x>-.02))
        p(2,(y>.22)&(y<.70)&(x<-.085)); p(2,(az>.15)&(az<.3)&(y<.58)&(y>.17)); p(2,(y>.71)&(y<.765)&(az<.06)&(x<-.04)); p(2,(y>.30)&(y<.42)&(az<.035)&(x>.10)&azul)
        p(0,(y>.27)&(y<.325)&(az<.1)&(az>.05)&(x>-.02)&(x<.07)); p(4,(y>.475)&(y<.525)&(x>-.02)&(az<.12)&(s>70)&(h<28)); p(4,(y>.38)&(y<.54)&(x>0)&(az<.12)&(s>120)&(h<28)); p(3,(y>.565)&(y<.70)&(x>-.045)&(az<.12)); p(3,(y>.36)&(y<.45)&(x>-.03)&(az>.09)&(az<.13)&(s<90)); p(2,(y>.715)&(y<.768)&(az<.075)&(x<.075)&~B('Head')&(azul|(x<.03))); p(3,B('Head')&(y>.72)&(y<.88)&(x>.0)&(az<.08)); p(1,(y>.88)&(s>170)&(h>95)); p(1,y>.945)
    if f=='Paladin':
        oro=(h>=14)&(h<30)&(s>158)&(v>115)
        p(3,(az>.12)&(az<.41)&(y>.6)&(s<115)&(v>110)); p(3,(y<.30)&(y>.07)&(s<110)&(v>110)&(x>-.06)&(az<.17)); p(3,(y>.42)&(y<.78)&(x>.03)&(az<.12)&(s<110)&(v>105)); p(3,(y>.42)&(y<.75)&(x>-.03)&(az<.12)&(s<95)&(v>115))
        p(2,(y>.26)&(y<.79)&(x<-.078)&(az<.13)); p(2,(y>.45)&(y<.675)&(x<-.025)&(az>.13)&(az<.21)); p(2,(y>.55)&(y<.74)&(x<-.055)&(az>.09)&(az<.2)&(s<110)&(v>90)); p(2,(az>.145)&(az<.3)&(y<.60)&(y>.23)); 
        p(0,(az>.44)); p(0,(h<14)&(s>120)&(y<.80)); p(0,(v<70)&(x>-.03)&(y<.42)&(y>.28)&(az<.11)); p(0,(y>.76)&(y<.865)&(az<.05)&(x>.035)&(h<14)&(s>110))
        p(4,oro&(y<.83)&(x>-.06)); p(1,(y>.90)); p(1,(y>.855)&(x<.03)&(az<.09)); p(2,(y>.755)&(y<.845)&(az<.105)&(x<.045)&~B('Head')); p(2,(y>.70)&(y<.80)&(x<-.05)&(az<.12)); p(4,(y<.055))
    if f=='MagoNuevo':
        mor=(h>120)&(h<172); tri=((h<16)|(h>172))&(s<115)&(v>100)
        p(2,mor&(s>95)&(y<.72)&(y>.13)); p(2,(az>.12)&(az<.30)&(y<.62)&mor&(s>60)); p(2,(x<-.05)&(y<.50)&(y>.14)); p(2,(az>.09)&(y<.45)&(y>.14)&(x<.05))
        p(3,(y>.57)&(y<.725)&(x<-.10)); p(3,(y>.695)&(y<.735)&(az>.055)&(az<.125)&(x>-.1)&(x<.05)&(s<130)); p(3,(y>.665)&(y<.73)&(az>.04)&(az<.1)&(x>-.02)&(x<.07)&mor&(s<115)&(v<150)); p(0,(y>.735)&(y<.79)&(x<.02)&(np.hypot(x,az)<.095)); p(0,(y>.72)&(y<.79)&(s<45)&(v>95)&(np.hypot(x,az)<.11)); p(3,(x>.045)&(az<.035)&(y>.13)&(y<.40)&(s<140)); p(3,(x>.03)&(az<.03)&(y>.48)&(y<.56))
        p(4,(y>.103)&(y<.124)&(np.hypot(x,az)>.09)); p(4,tri&(az>.27)&(az<.36)&(y<.60)&(y>.33)&(s<100)); p(4,tri&(x>.03)&(az>.035)&(az<.1)&(y>.13)&(y<.66)&(s<100))
        p(1,(y>.875)); p(1,(y>.77)&(np.hypot(x,az)>.115)&mor); p(0,(y>.735)&(y<.80)&(x>.05)&(az<.07)); p(0,(h<16)&(s>120)&(v>110)); p(0,(y>.60)&(y<.74)&(az<.05)&(x>.07)&(s<60)); p(0,mano); p(0,(y<.09)); p(0,(y>.33)&(y<.44)&(x>.115)&(az<.05)); p(0,(y>.41)&(y<.475)&(x>.03)&(x<.12)&(az<.045)&(h<16))
    if f=='Druida':
        ver=(h>32)&(h<100); hoja=(h>32)&(h<62)&(s>95)&(v>62)
        p(2,(y>.27)&(y<.455)&(az>.05)&(ver|(s<70))&(x>-.2)); p(2,(y>.27)&(y<.455)&(x<-.05)); p(2,(az>.13)&(az<.24)&(y>.6)&(y<.70)&~hoja&ver); p(2,(y>.545)&(y<.60)&(x<.03)&(az<.1))
        p(4,(y<.19)); p(4,(y>.485)&(y<.52)&(az<.17)); p(4,(y>.478)&(y<.535)&(x<.0)&(az<.13)&(h<20));  p(4,(az>.275)&(az<.335)&(y>.5)); p(4,(x>.06)&(az<.09)&(y>.54)&(y<.66)&(h<18)&(s>70))
        p(0,(y>.205)&(y<.30)&(az<.13)&(np.hypot(x,az-.07)<.045)); p(0,(az>.375)); p(0,(y>.94)); p(0,(y>.90)&(az>.065)); p(0,(h<14)&(s>110)&(v>110)&(y>.72)); p(0,(y>.76)&(y<.90)&(az<.045)&(x>.07))
        p(3,hoja&(y>.56)&(y<.83)); p(1,(y>.80)&(y<.935)&(az<.075)&(x<.02)&~hoja&(v<140)); p(1,(y>.885)&(y<.935)&(az<.045)&(h>18)); p(1,(y>.905)&(y<.935)&(az<.05))
    return L
def haz(f,R=2):
    m,P,Q,T,H=mapa(f); t=cv2.imread(D+f'pin_{f}.jpg'); s0=slice(R//2,None,R); P2,Q2,T2,H2,t2=[a[s0,s0] for a in (P,Q,T,H,cv2.GaussianBlur(t,(0,0),.8))]; k=T2>=0; p=P2[k]; q=Q2[k]; q/=np.linalg.norm(q,axis=1)[:,None]+1e-9; c=t2[k]; hs=cv2.cvtColor(np.clip(c.astype(np.float32)*1.5+6,0,255).astype(np.uint8)[None],cv2.COLOR_BGR2HSV)[0].astype(int)
    hm=np.nanmax(P[...,1]); hu=m['hu']; L=reglas(f,p[:,0],p[:,1]/hm,np.abs(p[:,2]),q[:,0],hs[:,0],hs[:,1],hs[:,2],H2[k],hu)
    d,j=cKDTree(np.hstack([p,q*.012])).query(p*0+0 if 0 else np.hstack([p,q*.012]),9); n=len(p); i=np.repeat(np.arange(n),8); j=j[:,1:].ravel(); lab=cv2.cvtColor(c[None],cv2.COLOR_BGR2LAB)[0].astype(np.float32); dc=np.linalg.norm((lab[i]-lab[j])*[.55,1.6,1.6],axis=1); dn=1-(q[i]*q[j]).sum(1); dd=d[:,1:].ravel()
    w=np.exp(-(dc/7.)**1.0-dn*3.2-(dd/.006)**2)+1e-6; W=coo_matrix((w,(i,j)),(n,n)).tocsr(); W=(W+W.T)*.5; g=np.asarray(W.sum(1)).ravel(); A=diags(g)-W; sd=L>=0; fr=~sd; X=np.zeros((n,5),np.float32); X[sd,L[sd]]=1; Af=A[fr][:,fr]; M=diags(1/Af.diagonal())
    for l in range(5): X[fr,l]=cg(Af,-(A[fr][:,sd]@X[sd,l]),rtol=1e-4,maxiter=1500,M=M)[0]
    # votacion entre vecinos para quitar motas
    Z=X.argmax(1); 
    for _ in range(4): V=np.zeros((n,5)); np.add.at(V,(i,Z[j]),np.exp(-dn*2)); V[np.arange(n),Z]+=1.2; Z=V.argmax(1)
    print(f,'semillas',round(sd.mean(),2),np.bincount(Z,minlength=5)/n); im=np.full(T2.shape,-1); im[k]=Z; return m,P,Q,T,im,t
if __name__=='__main__':
    for f in (sys.argv[1:] or ['Caballero','Paladin','MagoNuevo','Druida']):
        m,P,Q,T,Z,t=haz(f); np.save(f'/tmp/Z_{f}.npy',Z); Zg=np.repeat(np.repeat(Z,2,0),2,1); g=cv2.cvtColor(np.clip(t.astype(np.float32)*1.6+30,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)[...,None]/170; col=ZC[np.maximum(Zg,0)]*np.clip(g,.35,1.25); hi=np.nanmax(P[...,1]); a=.04
        cv2.imwrite(f'/tmp/z_{f}.png',np.hstack([vista(P,Q,col,x,820,(-a,hi+a)) for x in (0,np.pi/2,np.pi,-np.pi/2)]))

        # plantilla: zonas 1-3 en rojo/verde/azul a la izquierda, zona 4 en rojo a la derecha; se extiende fuera de cada pieza para que no se cuele el vecino
        from scipy.ndimage import distance_transform_edt as edt
        _,(a_,b_)=edt(Zg<0,return_indices=True); E_=Zg[a_,b_]; o=[cv2.resize(cv2.GaussianBlur((E_==l).astype(np.float32),(0,0),.9),(512,512),interpolation=cv2.INTER_AREA) for l in (1,2,3,4)]
        im=np.zeros((512,1024,3),np.uint8); im[:,:512]=(np.dstack([o[2],o[1],o[0]])*255+.5).astype(np.uint8); im[:,512:]=(o[3]*255+.5).astype(np.uint8)[...,None]; cv2.imwrite(D+f'zon_{f}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,101])
        lum=(t.astype(np.float32)/255)@np.array([.114,.587,.299]); print('  luz media',[round(float(np.percentile(lum[(Zg==l)],72)),3) for l in (1,2,3,4)])
