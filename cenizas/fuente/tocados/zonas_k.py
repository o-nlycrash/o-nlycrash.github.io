# plantilla de colores (zon_*.webp) de los personajes por piezas. R = numero de pieza, G = sombra limpia, B = 0
# 1 Cabello 2 Barba 3 Piel 4 Tela 5 Armadura 6 Cuero y oro. Pelo, barba, piel, aro y tela son cuadros enteros: ahi no se decide nada por color.
import numpy as np,cv2,trimesh,sys
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
S=2048; TX,TY,TW,TH=.30,.75,.40,.15; OY=.93; ZA,ZB=.571,.513
def cuerpo(at):
    m=trimesh.load('/home/claude/demo/npc/d_CabP2.glb',force='mesh'); uv=np.array(m.visual.uv); uv[:,1]=1-uv[:,1]; F=m.faces; t=uv[F]; c=t.mean(1); ok=(c[:,0]<.72)&(c[:,1]<.72)&(np.ptp(t[...,0],1)<.2); F=F[ok];t=t[ok]
    P=m.vertices[F]; im=cv2.GaussianBlur(at,(0,0),1.5).astype(np.float32)
    w=np.array([[1/3]*3,[.6,.2,.2],[.2,.6,.2],[.2,.2,.6]]); q=np.einsum('sk,fkd->fsd',w,t); col=im[np.clip((q[...,1]*S).astype(int),0,S-1),np.clip((q[...,0]*S).astype(int),0,S-1)].mean(1) # bgr
    b,g,r=col.T; mx=col.max(1);mn=col.min(1); sat=(mx-mn)/(mx+1); 
    E=np.zeros((len(F),3),np.float32)+1.0  # costos: 0 tela 1 armadura 2 cuero/oro
    azul=np.clip((b-r-14)/40,-1,1)*np.clip(mx/50,0,1); rojo=np.clip((r-b-24)/26,-1,1)*np.clip(mx/45,0,1)*np.clip((sat-.27)/.12,0,1)
    E[:,0]=1-azul; E[:,2]=1-rojo; E[:,1]=.55
    # vecinos: caras que comparten arista en el espacio (no en el dibujo)
    u,inv=np.unique(np.round(P.reshape(-1,3),5),axis=0,return_inverse=True); f=inv.reshape(-1,3); e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1); fi=np.tile(np.arange(len(f)),3); o=np.lexsort((e[:,1],e[:,0])); e=e[o];fi=fi[o]; s=(e[1:]==e[:-1]).all(1); A=fi[:-1][s];B=fi[1:][s]; n=len(f); M=coo_matrix((np.ones(len(A)*2),(np.r_[A,B],np.r_[B,A])),shape=(n,n)).tocsr()
    np.savez('/tmp/cz.npz',c=P.mean(1),azul=azul,rojo=rojo,col=col)
    c3=P.mean(1); h=c3[:,1]; la=np.abs(c3[:,2]+.004)
    cin=(la<.155)&(h>ZB)&(h<ZA)|(la<.050)&(h>.476)&(h<.568)&(c3[:,0]>0)          # cinturon y hebilla: por su lugar
    fal=(la<.071+(.50-h)*.055)&(la<np.maximum(.004,(h-.178)*1.35+.004))&(h>.175)&(h<.522)&~cin                                          # telas del frente y de atras, con su ribete
    gi=np.stack([(c3[:,2]+.5)/.008,h/.008],1).astype(int); ce=gi[:,0]*1000+gi[:,1]; U,iv=np.unique(ce,return_inverse=True); mx_=np.full(len(U),-9.);mn_=np.full(len(U),9.); np.maximum.at(mx_,iv,c3[:,0]);np.minimum.at(mn_,iv,c3[:,0])
    fal&=(c3[:,0]>.03)|(la<np.maximum(0,(h-.262)*1.4))
    fal&=(c3[:,0]>mx_[iv]-.022)|(c3[:,0]<mn_[iv]+.022) # solo lo de encima: el pantalon que queda detras no cuenta
    E[~fal,0]=9; # tela solo en las faldas: los retazos de abajo del aro van con la armadura
    E[~fal,2]=9; E[cin]=[9,9,0]; E[fal,1]=np.where(mx[fal]>46,1.6,.4); E[fal,2]=np.minimum(E[fal,2],np.where(azul[fal]<-.05,.35,.9))
    L=E.argmin(1)
    for it in range(40):
        N=np.stack([M@(L==k).astype(np.float32) for k in range(3)],1); L2=np.where(cin,2,(E-.42*N).argmin(1)); ch=(L2!=L).mean(); L=np.where(np.random.default_rng(it).random(n)<.7,L2,L)
        if ch<1e-4:break
    ar=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2
    for vuelta in range(3): # islas chicas: se quedan con el color de alrededor
        same=L[A]==L[B]; c_,lab=connected_components(coo_matrix((np.ones(same.sum()),(A[same],B[same])),shape=(n,n)),directed=False); Z=np.bincount(lab,ar); chica=Z[lab]<.0009
        if not chica.any():break
        N=np.stack([np.bincount(lab,M@((L==k)&~chica).astype(float),minlength=c_) for k in range(3)],1); nu=N.argmax(1)[lab]; L=np.where(chica&(N.sum(1)[lab]>0),nu,L)
    print('caras',n,np.bincount(L),'islas',c_); Z=np.zeros((S,S),np.uint8); T=np.round(t*S*16).astype(np.int32)
    for k in (1,2,0):
        for q in T[L==k]: cv2.fillConvexPoly(Z,q,[4,5,6][k],cv2.LINE_8,4)
    # el borde del cinturon se corta a la altura exacta, no por caras enteras (si no, queda en picos)
    hv=P[...,1]; tor=la<.155; K=12; sub=[]
    for i in range(K):
        for j in range(K-i):
            sub.append([(i,j),(i+1,j),(i,j+1)])
            if i+j<K-1: sub.append([(i+1,j),(i+1,j+1),(i,j+1)])
    sub=np.array(sub,float)/K; W3=np.stack([1-sub.sum(2),sub[...,0],sub[...,1]],2)
    for alto,arriba in ((ZA,1),(ZB,0)):
        ii=np.where(tor&(hv.min(1)<alto)&(hv.max(1)>alto)&(arriba|(la>.085)))[0]
        for i in ii:
            q=np.round(W3@t[i]*S*16).astype(np.int32); hh=(W3@hv[i]).mean(1); dentro=(hh<alto) if arriba else (hh>alto)
            for k in np.argsort(dentro): cv2.fillConvexPoly(Z,q[k],6 if dentro[k] else 5,cv2.LINE_8,4)
    # se extiende un poco hacia afuera de cada isla para que no quede orilla sin pintar
    for i in range(6):
        d=cv2.dilate(Z,np.ones((3,3),np.uint8)); Z=np.where(Z==0,d,Z)
    Z[int(.72*S):]=0;Z[:,int(.72*S):]=0; return Z
at2=cv2.imread('/tmp/at_CabP1.png'); C0=cuerpo(at2)
for nom in ('CabK',):
    at=cv2.imread(f'/tmp/at_{nom}.png'); Z=C0.copy(); R=lambda x,y,w,h,k:Z.__setitem__((slice(int(y*S),int((y+h)*S)),slice(int(x*S),int((x+w)*S))),k)
    R(.72,0,.28,.28,3); R(.72,.28,.28,.28,1); R(.72,.56,.28,.28,2)
    R(TX-.01,TY-.01,TW+.02,TH+.02,5); R(TX-.01,TY-.005,TW+.02,.20*TH+.005,6); R(TX-.01,OY-.01,TW+.02,.07,4)
    lu=cv2.GaussianBlur(at,(0,0),.8).astype(np.float32).max(2); G=np.zeros((S,S),np.float32)
    for k,(p50,ob,co) in {1:(50,.80,1),2:(50,.80,1),3:(50,.97,.75),4:(50,.92,.9),5:(60,.62,.95),6:(50,.85,.9)}.items():
        q=(Z==k)
        if not q.any():continue
        v=lu[q&(lu>14)]; md=np.percentile(v,p50); G[q]=ob*np.power(np.maximum(lu[q],2)/md,co)
    G=np.clip(G,0.02,1.9); Z=np.array([0,5,1,0,2,3,4,0,0],np.uint8)[Z]; z=np.zeros((1024,1024,3),np.uint8); z[...,2]=np.round(Z[::2,::2]/8*255); z[...,1]=np.clip(cv2.resize(G,(1024,1024),interpolation=cv2.INTER_AREA)/1.992*255,0,255)
    cv2.imwrite(f'/home/claude/demo/g16/out/zon_{nom}.webp',z,[cv2.IMWRITE_WEBP_QUALITY,101])
    y=np.zeros((S,S,3),np.uint8); y[...,2]=np.round(Z/8*255); y[...,1]=np.clip(G/1.992*255,0,255); cv2.imwrite(f'/home/claude/demo/g16/out/zv_{nom}.webp',y,[cv2.IMWRITE_WEBP_QUALITY,101]) # la grande, para la vista previa
v=np.zeros((S,S,3),np.uint8)
for k,c in enumerate([(0,0,0),(40,40,200),(60,200,200),(150,180,240),(220,90,40),(150,150,150),(30,120,220)]): v[Z==k]=c
cv2.imwrite('/tmp/a.jpg',np.hstack([cv2.resize((at2*.5+v*.5).astype(np.uint8),(900,900),interpolation=cv2.INTER_AREA),cv2.resize(v,(900,900),interpolation=cv2.INTER_AREA)]))
