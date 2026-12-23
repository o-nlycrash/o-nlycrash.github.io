import json,struct,numpy as np,cv2
D='/home/claude/demo/g16/out/'; N=1024
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def glb(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    def ac(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=np.dtype(CT[a['componentType']]); c=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride',0) or t.itemsize*c
        r=np.ndarray((a['count'],c),t,B,o,(s,t.itemsize)).astype(np.float64)
        if a.get('normalized'): r/=np.iinfo(t).max
        return r
    p=j['meshes'][0]['primitives'][0]; A=p['attributes']; hu=[j['nodes'][k].get('name','').split(':')[-1].replace('mixamorig','') for k in j['skins'][0]['joints']]
    return dict(pos=ac(A['POSITION']),nor=ac(A['NORMAL']),uv=ac(A['TEXCOORD_0']),jo=ac(A['JOINTS_0']).astype(int),we=ac(A['WEIGHTS_0']),ix=ac(p['indices']).astype(int).reshape(-1,3),hu=hu)
def mapa(f):      # por cada punto de la textura: posicion 3D, normal, hueso y triangulo
    m=glb(D+f+'.glb'); P=np.full((N,N,3),np.nan,np.float32); Q=np.zeros((N,N,3),np.float32); T=np.full((N,N),-1,np.int32); uv=m['uv']*N
    for t,(a,b,c) in enumerate(m['ix']):
        A,B_,C=uv[a],uv[b],uv[c]; x0,x1=int(max(0,min(A[0],B_[0],C[0])-1)),int(min(N-1,max(A[0],B_[0],C[0])+1)); y0,y1=int(max(0,min(A[1],B_[1],C[1])-1)),int(min(N-1,max(A[1],B_[1],C[1])+1))
        d=(B_[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B_[1]-A[1])
        if abs(d)<1e-9 or x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5); u=((X-A[0])*(C[1]-A[1])-(C[0]-A[0])*(Y-A[1]))/d; v=((B_[0]-A[0])*(Y-A[1])-(X-A[0])*(B_[1]-A[1]))/d; e=.6/max(1,abs(d))**.5; k=(u>-e)&(v>-e)&(u+v<1+e)
        if not k.any(): continue
        w=1-u-v; p=w[...,None]*m['pos'][a]+u[...,None]*m['pos'][b]+v[...,None]*m['pos'][c]; n=w[...,None]*m['nor'][a]+u[...,None]*m['nor'][b]+v[...,None]*m['nor'][c]
        s=(slice(y0,y1+1),slice(x0,x1+1)); P[s][k]=p[k]; Q[s][k]=n[k]; T[s][k]=t
    hv=np.array([np.bincount(jo,we,len(m['hu'])) for jo,we in zip(m['jo'],m['we'])]); tb=hv[m['ix']].sum(1).argmax(-1); H=np.where(T>=0,tb[np.maximum(T,0)],-1)
    return m,P,Q,T,H
def vista(P,Q,col,ang,S=700,R=None):   # pinta los puntos vistos desde un angulo
    k=~np.isnan(P[...,0]); p=P[k]; q=Q[k]; c=col[k].astype(np.float32); ca,sa=np.cos(ang),np.sin(ang); x=p[:,0]*ca+p[:,2]*sa; z=-p[:,0]*sa+p[:,2]*ca; nz=-q[:,0]*sa+q[:,2]*ca
    lo,hi=R; y=p[:,1]; e=S/(hi-lo); X=np.round(S*.5+x*e).astype(int); Y=np.round((hi-y)*e).astype(int); g=(X>0)&(X<S-1)&(Y>0)&(Y<S-1)&(nz>-.05); o=np.argsort(z[g]); im=np.full((S,S,3),40,np.uint8)
    for dx in(0,1):
        for dy in(0,1): im[Y[g][o]+dy,X[g][o]+dx]=(c[g][o]*(.62+.38*np.clip(nz[g][o],0,1))[:,None]).clip(0,255)
    return im
if __name__=='__main__':
    for f in ['Caballero','Paladin','MagoNuevo','Druida']:
        m,P,Q,T,H=mapa(f); np.savez(f'/tmp/z_{f}.npz',P=P,Q=Q,T=T,H=H); lo,hi=np.nanmin(P[...,1]),np.nanmax(P[...,1]); print(f,lo,hi,np.nanmin(P[...,0]),np.nanmax(P[...,0]),np.nanmin(P[...,2]),np.nanmax(P[...,2]),m['hu'],(T>=0).mean())
        t=cv2.imread(D+f'pin_{f}.jpg'); t=np.clip(t.astype(np.float32)*1.5+12,0,255); a=(hi-lo)*.04
        im=np.hstack([vista(P,Q,t,g,900,(lo-a,hi+a)) for g in (0,np.pi/2,np.pi,-np.pi/2)])
        for i in range(0,11): y=int(900-(i/10*(hi-lo)+a)/(hi-lo+2*a)*900); cv2.line(im,(0,y),(14,y),(0,255,255),1); cv2.putText(im,str(i),(16,y+4),0,.45,(0,255,255),1)
        cv2.imwrite(f'/tmp/v_{f}.jpg',im)
