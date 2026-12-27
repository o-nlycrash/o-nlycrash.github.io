# saca relieve (normales), rincones y filos del modelo original y los deja en un mapa chico para el modelo del juego
import numpy as np,json,struct,ctypes,sys,cv2,os
from scipy.ndimage import distance_transform_edt
from scipy.sparse import coo_matrix
from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
L=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+'/ras.so'); G='/home/claude/demo/g16/out/'
CT={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def lee(p):
    b=open(p,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+l]); B=b[28+l:]
    def ac(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=CT[a['componentType']]; n=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride',0) or n*np.dtype(t).itemsize
        r=np.lib.stride_tricks.as_strided(np.frombuffer(B,np.uint8,offset=o),(a['count'],n*np.dtype(t).itemsize),(s,1)); r=np.ascontiguousarray(r).view(t).reshape(a['count'],n); return r.astype(np.float32)/np.iinfo(t).max if a.get('normalized') else r
    q=max((q for m in j['meshes'] for q in m['primitives']),key=lambda q:j['accessors'][q['attributes']['POSITION']]['count']); A=q['attributes']; img=None
    try:
        k=j['materials'][q['material']]['pbrMetallicRoughness']['baseColorTexture']['index']; t=j['textures'][k]; s=t.get('source',t.get('extensions',{}).get('EXT_texture_webp',{}).get('source')); v=j['bufferViews'][j['images'][s]['bufferView']]; o=v.get('byteOffset',0); img=cv2.imdecode(np.frombuffer(B,np.uint8,v['byteLength'],o),1)
    except Exception as e: print('sin textura',e)
    return dict(P=ac(A['POSITION']).astype(np.float32),N=ac(A['NORMAL']).astype(np.float32) if 'NORMAL' in A else None,U=ac(A['TEXCOORD_0']).astype(np.float32),I=ac(q['indices']).reshape(-1,3).astype(np.int32),img=img)
def ras(M,n):
    T=np.empty(n*n,np.int32); B=np.empty((n*n,3),np.float32); u=np.ascontiguousarray(M['U']%1.0000001); i=np.ascontiguousarray(M['I']); f=ctypes.POINTER(ctypes.c_float); g=ctypes.POINTER(ctypes.c_int); L.ras(n,len(i),u.ctypes.data_as(f),i.ctypes.data_as(g),T.ctypes.data_as(g),B.ctypes.data_as(f)); return T,B
uni=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def suaves(M):   # normales y curvatura con los vertices repetidos unidos
    P,I=M['P'],M['I']; e=np.ptp(P,0).max(); _,q=np.unique(np.round(P/e*40000).astype(np.int64),axis=0,return_inverse=True); q=q.ravel(); n=q.max()+1; F=q[I]; W=np.zeros((n,3)); C=np.bincount(q,minlength=n)[:,None]
    for k in range(3): W[:,k]=np.bincount(q,P[:,k],n)
    W/=C; fn=np.cross(W[F[:,1]]-W[F[:,0]],W[F[:,2]]-W[F[:,0]]); N=np.zeros((n,3))
    for k in range(3):
        for c in range(3): N[:,k]+=np.bincount(F[:,c],fn[:,k],n)
    N=uni(N); r=np.r_[F[:,0],F[:,1],F[:,2]]; c=np.r_[F[:,1],F[:,2],F[:,0]]; A=coo_matrix((np.ones(len(r)),(r,c)),(n,n)).tocsr(); A=((A+A.T)>0).astype(np.float32); d=np.maximum(np.asarray(A.sum(1)).ravel(),1)
    return W,N,A,d,q
def haz(n,R=1024,S=512,rayos=40):
    H=lee(f'/home/claude/demo/npc/d_{n}.glb'); l=lee(G+n+'.glb'); W,N,A,d,q=suaves(H); e=np.ptp(H['P'],0).max()
    # curvatura a una escala fija del cuerpo: cuanto se despega la superficie de su version alisada
    med=np.linalg.norm(W[H['I'][:0].ravel()],axis=1) if 0 else None; ed=np.sqrt(np.mean(np.sum((W[q[H['I'][:,0]]]-W[q[H['I'][:,1]]])**2,1))); it=int(np.clip((.012*e/ed)**2,2,120)); X=W.copy()
    for _ in range(it): X+=((A@X)/d[:,None]-X)*.6
    cu=np.einsum('ij,ij->i',W-X,N)/e; 
    T,B=ras(H,R); ok=T>=0; I=H['I'][T[ok]]; b=B[ok]; Q=q[I]; Ph=np.einsum('ijk,ij->ik',W[Q],b); Nh=uni(np.einsum('ijk,ij->ik',N[Q],b)); Cu=np.einsum('ij,ij->i',cu[Q],b)
    t,B2=ras(l,R); ok2=(t>=0)&ok; m=np.zeros(R*R,bool); m[ok2]=1; sel=m[ok]; J=l['I'][t[ok2]]; b2=B2[ok2]; Pl=np.einsum('ijk,ij->ik',l['P'][J],b2); Nl=uni(np.einsum('ijk,ij->ik',l['N'][J],b2)); Ph2=Ph[sel]; Nh2=Nh[sel]
    # los dos modelos pueden venir girados o con otra medida
    k=np.random.default_rng(1).choice(len(Pl),min(20000,len(Pl)),False); c1,c2=np.median(Ph2[k],0),np.median(Pl[k],0); x,y=Ph2[k]-c1,Pl[k]-c2
    for _ in range(3):
        U,s,Vt=np.linalg.svd(x.T@y); D=np.diag([1,1,np.sign(np.linalg.det(U@Vt))]); Rt=U@D@Vt; es=np.trace(np.diag(s)@D)/np.sum(x*x); r=np.linalg.norm(x@Rt*es-y,axis=1); g=r<np.quantile(r,.8); x,y=x[g],y[g]; x=x-x.mean(0); y=y-y.mean(0)
    err=np.median(np.linalg.norm(x@Rt*es-y,axis=1))/np.ptp(l['P'],0).max(); Nh2=Nh2@Rt
    # base tangente igual a la del sombreador
    p0,p1,p2=(l['P'][J[:,k]] for k in range(3)); u0,u1,u2=(l['U'][J[:,k]] for k in range(3)); d1,d2=p1-p0,p2-p0; a1,a2=u1-u0,u2-u0; de=a1[:,0]*a2[:,1]-a2[:,0]*a1[:,1]; Tg=(d1*a2[:,1:]-d2*a1[:,1:])*np.sign(de)[:,None]; Tg=uni(Tg-Nl*np.sum(Tg*Nl,1,keepdims=True)); Bt=np.cross(Nl,Tg)*np.sign(de)[:,None]
    nx=np.sum(Nh2*Tg,1); ny=np.sum(Nh2*Bt,1); nz=np.sum(Nh2*Nl,1); mal=nz<.15; nx[mal]=ny[mal]=0
    # rincones: rayos cortos y largos contra el original
    sc=rs.EmbreeScene(); TriangleMesh(sc,(W[q[H['I']]]*(100/e)).astype(np.float32)); ii=np.where(ok2)[0]; me=((ii//R)%2==0)&((ii%R)%2==0); O=(Ph2[me]*(100/e)); Nn=Nh[sel][me]; rg=np.random.default_rng(2); oc=np.zeros(len(O),np.float32)
    for a in range(rayos):
        v=rg.normal(size=O.shape); v=uni(uni(v)+Nn*1.02); h=sc.run((O+Nn*.12).astype(np.float32),v.astype(np.float32),query='DISTANCE'); lim=13; oc+=np.clip(1-h/lim,0,1)
    oc/=rayos; ao=np.zeros((R//2,R//2),np.float32); wm=np.zeros_like(ao); yy,xx=ii[me]//R//2,ii[me]%R//2; ao[yy,xx]=1-oc; wm[yy,xx]=1
    def lleno(v,w): _,(a,b)=distance_transform_edt(w==0,return_indices=True); return v[a,b]
    ao=lleno(ao,wm); f=lambda v,w=ok2:(lambda z:(z.__setitem__(w,v),lleno(z.reshape(R,R),w.reshape(R,R)))[1])(np.zeros(R*R,np.float32))
    nx,ny=f(nx),f(ny); Cu=f(Cu,ok); s=np.quantile(np.abs(Cu),.90)+1e-7; Cu=np.clip(Cu/s,-1.5,1.5)/1.5
    z=lambda a:cv2.resize(a,(S,S),interpolation=cv2.INTER_AREA); nx,ny,Cu,ao=z(nx),z(ny),z(cv2.GaussianBlur(Cu,(0,0),1.2)),cv2.resize(cv2.bilateralFilter(ao,7,.12,3),(S,S))
    fo=np.clip(ao,0,1)**1.25*(1+np.minimum(Cu,0)*.45); fi=np.clip((Cu-.25)/.75,0,1)*np.clip(ao*1.6-.5,0,1); v=np.clip(fo*.62+fi*.38,0,1)
    im=np.stack([v,ny*.5+.5,nx*.5+.5],2); cv2.imwrite(f'nor_{n}.webp',(np.clip(im,0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]); np.savez_compressed(f'/tmp/rel_{n}.npz',ao=ao.astype(np.float16),cu=Cu.astype(np.float16)); cv2.imwrite(f'/tmp/or_{n}.png',H['img'])
    print(n,'alineado %.4f'%err,'esc %.3f'%es,'malos %.2f'%mal.mean(),'it',it,'tri',len(H['I']),os.path.getsize(f'nor_{n}.webp')//1024,'KB',flush=True)
if __name__=='__main__':
    for n in sys.argv[1:]:
        try: haz(n)
        except Exception as e: import traceback; traceback.print_exc(); print('FALLA',n,e,flush=True)
