# colores por pieza de los cuerpos nuevos. Las piezas son las que corto Tripo (pzs.py), no se separan por color.
# 1 Cabello 2 Barba (o pieza extra en mujer) 3 Piel 4 5 6 segun el traje; 0 = no se pinta (oro, cuentas, vendas)
import numpy as np,cv2,trimesh,sys
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
S=2048; r=lambda t:[int(x) for p in t.split() for x in (range(int(p.split('-')[0]),int(p.split('-')[1])+1) if '-' in p else [p])]
MAPA={
'renaM':{3:'8 10 14 16 19 21 24 26 28 35 37 40 42 49 51 62 64',4:'3 6 9 13 15 31 39 43 44 59',5:'1 18 20 23 27 29 30 32 33 34 36 38 41 45 46 47 48 50 52 53 57 58 61 63 65 2 5 7 11',6:'0 4',0:'12 17 22 25 54 55 56 60'},
'renaF':{3:'10 12 15 16 19 24',4:'2 11 25 28 29',2:'3 20 21',5:'4-9 13 14 17 18 22 23 26',6:'0 1',0:'27'},
'dragM':{4:'0-7 9 10 11 13 16 17 18 20 21 22 23 25 26 28-32 34-40 42 45 47 48 49 51',5:'8 12 15 19 24 27 44',6:'14 33 41 46 50',0:'43'},
'dragF':{4:'1-21 23-27 32 33 35-43 45 47 51 52 53 56 57 59 61 63 64',5:'0 31',6:'28 44 48 50',2:'22 29 30 34 46 49 54 55 60 62 65 66',0:'58'},
'feniM':{4:'0 1 2 4 5 10 15 17 18 19 22 23 25 26 27 30 33 34 35 37 38',5:'6 11 12 13 20 24 29 32 36 39 41 43 44 45 47',6:'7 16',0:'3 8 9 14 21 28 31 40 42 46'},
'feniF':{4:'0 1 3 4 5 6 10 11 12 14 15 17 18 19 20 21 24 25 26 29 36 37',5:'13 22 32',2:'2 7 8 9 23 28 35 38 40 41',6:'16 27 30 31 33 34 39'},
'hielM':{4:'0 1 3-9 11-15 17-23 25-31 34 35 38-42',5:'2 10 33 36 43',6:'16 24 32 37'},
'hielF':{4:'1 2 7 8 15 16 17 18 21 23 24 29 34 38 41',5:'4 5 6 9 10 11 12 13 19 20 22 28 30 31 35 36 39',2:'3 33 37',6:'0 14 25 26 27',3:'32 40'},
'segaM':{4:'0 1 3 4 6-11 13-16 19 21 23-27 29 32 34-38',5:'5 12 18 20 28 30 31 33',6:'17 22',0:'2'},
'segaF':{4:'0 3 4 5 7 8 10-17 20 21 23 24 27-33 36 38 40-44',5:'1 6 18 19 25',6:'2 26 37',2:'34 35 39',3:'22',0:'9'},
'vaciM':{4:'1 2 5-17 19 20 21 23 25 26 30 32 33 35 36 38 40-47 49 51 54-57 59 60 62 64 65 67 68 70-73',5:'22 27 28 29 31 34 37 50 52 53 61 66 69',6:'0 3 4 18 24 39 48 58 63'},
'vaciF':{4:'5-10 12 14-17 19 21 22 25-30 32 33 35 37 39 41-47',5:'0-4 20 34 38 49',2:'24',6:'11 13 18 23 31 36 40 48'},
'magoM':{4:'0 1 2 4 8 10 11 18 19 31',5:'3 20',6:'5 6 7 9 12 14-17 21-30',0:'32 33'},
'magoF':{4:'0 2 5 8 9 11 12 13 21 26 27 32 38 41',5:'6 10 18',2:'14 17 31 33 35',6:'1 3 4 7 15 16 20 22-25 28 29 34 36 39',0:'30 40'},
'druidaM':{4:'1 2 8 9 12 13 27 46 47 48',5:'0 6 14 16 25 28 29 34 36 41',6:'3 4 5 7 10 11 15 17-24 26 30-33 35 37-40 42-45'},
'druidaF':{4:'2 3 7 10 13 22 32',5:'0 1',2:'15 16 20 21 23 26 28 29 30 34 36',6:'4 5 6 8 9 11 12 14 17 18 19 24 25 27 31 33 35 37'},
'invocM':{4:'0 1 6 10 13 14 22 28 30',5:'7 11 15 18 19 20 21 24 33-36 38 41 42 45 46 51-56 58 59 61 62',6:'2-5 8 9 12 16 17 23 25-27 29 31 32 37 39 40 43 44 47-50 57 60'},
'invocF':{4:'0 1 4 6-11 13 14 15 19 21 23 25 27 28 30',5:'16',2:'29',6:'2 3 5 12 17 18 20 22 24 26'},
'monjeM':{4:'0 3 4 5 13 14 44',5:'6 11 12 20',6:'1 2 8 10',3:'7 9'},
'cabaF':{4:'7 9 20 22 23 24 32 35 37 38',5:'0-6 10-19 28-31 36 40 43-46',6:'8 39',2:'21 25 26 27 33 34 41 42'},
'palaM':{4:'0 1 3 16 41',5:'2 5 6 10 11 12 14 17 18 22 24 26 28 30 31 39 44 45 46 51 53 54',6:'4 7 8 9 13 15 19 20 23 25 27 29 32-38 40 42 43 47-50 52 55-60',0:'21'},
'palaF':{4:'0 6 9 10 12 13 22 23 34 37 39 41 45 57 59 64 66 67 69 74 79',5:'2-5 7 8 11 14 17 20 25 27 29 30 32 33 35 38 40 44 46-52 54-56 58 60-63 65 68 70-73 75 76 78 80-82 84-86',6:'21 26 31 43',2:'1 15 16 19 24 28 36 42 53 77 87',0:'18 83'},
'monjeF':{4:'1 3 4 5 12 22 23 25',5:'9 11 18 29',6:'0 2',2:'6 8 13-17 19 20 24 26 28 32 34 37 48 50',3:'7 10'}}
def cuerpo(nom,cu,at):
    m=trimesh.load(f'/home/claude/demo/npc/d_{nom}.glb',force='mesh'); uv=np.array(m.visual.uv); uv[:,1]=1-uv[:,1]; F=m.faces; t=uv[F]; c=t.mean(1); ok=(c[:,0]<.72)&(c[:,1]<.72); F=F[ok];t=t[ok]; P=m.vertices[F]
    z=np.load(f'/tmp/pz_{cu}.npz'); T=np.full(120,0); 
    for k,l in MAPA[cu].items(): T[r(l)]=k
    d,i=cKDTree(z['c']).query(P.mean(1)); pz=z['L'][i]; L=T[pz]; n=len(F); C=P.mean(1)
    if cu=='palaM': L[(pz==1)&(C[:,1]>.675)]=5
    im=cv2.GaussianBlur(at,(0,0),1.5).astype(np.float32); w=np.array([[1/3]*3,[.6,.2,.2],[.2,.6,.2],[.2,.2,.6]]); q=np.einsum('sk,fkd->fsd',w,t); col=im[np.clip((q[...,1]*S).astype(int),0,S-1),np.clip((q[...,0]*S).astype(int),0,S-1)].mean(1); b,g,re=col.T
    u,inv=np.unique(np.round(P.reshape(-1,3),5),axis=0,return_inverse=True); f=inv.reshape(-1,3); e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1); fi=np.tile(np.arange(n),3); o=np.lexsort((e[:,1],e[:,0])); e=e[o];fi=fi[o]; s=(e[1:]==e[:-1]).all(1); A=fi[:-1][s];B=fi[1:][s]; M=coo_matrix((np.ones(len(A)*2),(np.r_[A,B],np.r_[B,A])),shape=(n,n)).tocsr()
    def parte(sel,cost,a,b_):   # dentro de una pieza que trae dos cosas pegadas: la de relieve distinto, en bloque
        x=cost>0
        for it in range(25): x=(cost+.55*(M@(x*2.-1)))>0
        L[sel]=np.where(x[sel],a,b_)
    if cu=='invocF': h=np.clip((col.mean(1)-92)/30,-1,1); parte(np.isin(pz,[4,9]),h,5,4); parte(pz==5,h,5,6); te=np.clip((g-re-14)/22,-1,1); parte(np.isin(pz,[0,1,12,22,10,28,29]),te,2,-1); L[L==-1]=T[pz[L==-1]]; L[(pz==29)&(L!=2)]=4
    if cu=='invocM': te=np.clip((g-re-10)/22,-1,1); parte(np.isin(pz,[0,30]),te,0,4)
    p_=lambda t:np.isin(pz,r(t)); lum=col.mean(1); ver=np.clip((g-re-12)/20,-1,1); roj=np.clip((re-1.9*g-6)/18,-1,1); azu=np.clip((b-re-55)/20,-1,1); cla=np.clip((lum-112)/22,-1,1)*np.where(b-re>48,-1,1)
    if cu=='hielM': parte(p_('0 1 3 7 8 18'),cla,6,4); Lb=L.copy(); parte(p_('3 7 8'),azu,5,-1); L[L==-1]=Lb[L==-1]
    if cu=='hielF': parte(p_('0 1 3 14 27'),cla,6,-1); L[(L==-1)&p_('0 3')]=2; L[L==-1]=T[pz[L==-1]]; parte(p_('7'),np.clip((re-b-4)/14,-1,1),3,4)
    if cu in('segaM','segaF'):
        parte(p_('5 12' if cu=='segaM' else '6 25'),ver,6 if cu=='segaM' else 2,5)
        parte(p_('18 20 30' if cu=='segaM' else '1 18 19'),np.clip((lum-52)/18,-1,1),5,4)
    if cu=='feniM': parte(p_('4 5 2 19 20'),roj,5,4); parte(p_('7 16'),roj,6,4)
    if cu=='feniF': parte(p_('5 10 11 21 26'),roj,2,4); parte(p_('0 1 13 22 32'),roj,5,4)
    if cu=='vaciF': parte(p_('30 33'),np.clip((b-g-38)/18,-1,1),2,4)
    if cu=='renaM': parte(p_('1 27 30'),np.clip((lum-118)/22,-1,1),0,5)
    if cu=='renaF': L[(pz==0)&(C[:,1]>C[pz==2][:,1].mean())]=3; parte(p_('6 9 14 23'),np.clip((lum-118)/22,-1,1),2,5)
    ar=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2
    for v in range(4):   # pedacitos sueltos: se quedan con lo de alrededor
        N=np.stack([M@(L==k).astype(np.float32) for k in range(7)],1); N[np.arange(n),L]+=1.05; L=N.argmax(1)
    for v in range(3):
        same=L[A]==L[B]; c_,lab=connected_components(coo_matrix((np.ones(same.sum()),(A[same],B[same])),shape=(n,n)),directed=False); Z=np.bincount(lab,ar); ch=(Z[lab]<.00025)&(L!=0)
        N=np.stack([np.bincount(lab,M@((L==k)&~ch).astype(float),minlength=c_) for k in range(7)],1); nu=N.argmax(1)[lab]; L=np.where(ch&(N.sum(1)[lab]>0),nu,L)
    Z=np.full((S,S),255,np.uint8); T_=np.round(t*S*16).astype(np.int32)
    for k in (0,6,4,5,2,3):
        for q in T_[L==k]: cv2.fillConvexPoly(Z,q,k,cv2.LINE_8,4)
    for i in range(6): d=cv2.erode(Z,np.ones((3,3),np.uint8)); Z=np.where(Z==255,d,Z)
    Z[Z==255]=0
    if cu.startswith('mago'):
        n_=int(.72*S); p=cv2.resize(cv2.imread(f'/tmp/piel_{cu}.png',0),(n_,n_),interpolation=cv2.INTER_NEAREST); Z[:n_,:n_][p>0]=3
    Z[int(.72*S):]=0;Z[:,int(.72*S):]=0; print(nom,cu,np.bincount(L,minlength=7)); return Z
# tocados: zona del cuadro 2, del 3 y del 4, y el orden final de las zonas (el mismo que tenia el traje viejo)
ZK={'MagK':(1,2,2,{1:1,4:2,5:3,3:4,2:5,6:6}),'DruK':(1,0,2,{1:1,4:2,5:3,6:4,3:5,2:6}),'InvK':(1,5,2,{4:1,5:2,6:3,1:4,3:5,2:6}),'InvKF':(1,5,1,{4:1,5:2,6:3,2:4,1:5,3:6}),
'DraK':(1,1,1,{5:1,6:2,4:3,1:4,3:0,2:0}),'VacK':(1,1,1,{6:1,4:2,1:3,5:4,3:0,2:0}),'CabKF':(1,5,7,{7:1,4:2,5:3,1:4,6:5,2:5,3:6}),'PalK':(1,1,1,{1:1,4:2,5:3,6:4,3:0,2:0}),'PalKF':(1,7,1,{7:1,4:2,5:3,6:4,2:4,1:5,3:6}),'MagKF':(1,7,1,{7:1,4:2,5:3,3:4,1:5,6:6,2:6}),
'DruKF':(1,2,1,{5:1,4:2,2:3,6:4,1:5,3:6}),'MonK':(1,1,1,{4:1,5:2,1:3,6:4,3:5,2:0}),'MonKF':(1,7,1,{4:1,5:2,7:3,6:4,1:5,3:6,2:0}),'RenK':(1,1,1,{4:1,5:2,1:3,6:4,3:5,2:0}),'DraKF':(1,2,1,{5:1,2:2,4:3,6:4,1:5,3:6}),
'HieK':(5,2,2,{3:1,6:2,4:3,5:4,2:5,1:5}),'HieKF':(1,2,1,{4:1,6:2,5:3,2:4,1:5,3:6}),'SegK':(1,5,1,{5:1,4:2,1:3,6:4,3:0,2:0}),'SegKF':(1,4,1,{5:1,4:2,6:3,2:4,1:5,3:6}),'FenK':(1,5,1,{6:1,4:2,1:3,5:4,3:0,2:0}),'FenKF':(1,2,1,{5:1,4:2,1:3,2:4,6:5,3:6}),
'VacKF':(1,4,1,{5:1,4:2,6:3,2:4,1:5,3:6})}
def haz(nom,cu,barba,out='/home/claude/demo/g16/out/'):
    at=cv2.imread(f'/tmp/at_{nom}.png'); Z=cuerpo(nom,cu,at); R=lambda x,y,w,h,k:Z.__setitem__((slice(int(y*S),int((y+h)*S)),slice(int(x*S),int((x+w)*S))),k)
    R(.72,0,.28,.28,3); R(.72,.28,.28,.28,1); R(.72,.56,.28,.28,1); R(.72,.84,.28,.16,1)
    if barba: R(0,.72,.28,.28,2)
    if nom in ZK: a_,b_,c_,_=ZK[nom]; R(.72,.28,.28,.28,a_); R(.72,.56,.28,.28,b_); R(0,.72,.28,.28,c_ if barba else 0); R(.72,.84,.28,.16,1 if nom.endswith('KF') else 2)
    if cu.startswith('drag'): R(.30,.72,.28,.28,5)
    if cu.startswith('rena'):   # ojos y grietas encendidos: nunca cambian con el color de la piel
        a_=at.astype(int); ro=((a_[...,2]-a_[...,1]>60)&(Z==3)).astype(np.uint8); Z[cv2.dilate(ro,np.ones((3,3),np.uint8))>0]=0
    lu=cv2.GaussianBlur(at,(0,0),.8).astype(np.float32).max(2); G=np.zeros((S,S),np.float32); nn=int(.72*S); cua=np.zeros((S,S),bool);cua[:nn,:nn]=True
    for k in range(1,8):
        for zona in(cua,~cua):
            q=(Z==k)&zona
            if not q.any():continue
            ob,co=((.80,1) if k<3 else (.97,.75)) if zona[0,0]==False else {2:(.80,.9),3:(.95,.75),4:(.80,.9),5:(.84,.9),6:(.72,.9)}.get(k,(.8,.9))
            v=lu[q&(lu>14)]
            if not v.size: continue
            G[q]=ob*np.power(np.maximum(lu[q],2)/np.percentile(v,50),co)
    G=np.clip(G,.02,1.9)
    if nom in ZK: q=np.zeros(9,np.uint8); [q.__setitem__(k,v) for k,v in ZK[nom][3].items()]; Z=q[Z]
    z=np.zeros((1024,1024,3),np.uint8); z[...,2]=np.round(Z[::2,::2]/8*255); z[...,1]=np.clip(cv2.resize(G,(1024,1024),interpolation=cv2.INTER_AREA)/1.992*255,0,255); cv2.imwrite(f'{out}zon_{nom}.webp',z,[cv2.IMWRITE_WEBP_QUALITY,101])
    y=np.zeros((S,S,3),np.uint8); y[...,2]=np.round(Z/8*255); y[...,1]=np.clip(np.round(G/1.992*255/4)*4,0,255); cv2.imwrite(f'{out}zv_{nom}.webp',y,[cv2.IMWRITE_WEBP_QUALITY,101])
    return Z
if __name__=='__main__':
    for a in sys.argv[1:]: n,c,b=a.split(','); haz(n,c,b=='1')
