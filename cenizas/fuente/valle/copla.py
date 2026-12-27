# caras en el mismo plano que se pelean por verse: se separa la mas chica unos milimetros
import numpy as np
def separa(V,F,C,ix,sep=.007,tol=.0045):
    nor={};cel={};T0=[];n0=0
    for i in ix:
        p=V[list(F[i])];q=np.cross(p[1]-p[0],p[2]-p[0]);l=np.linalg.norm(q)
        if l<1e-7: continue
        n=q/l;d=float(n@p.mean(0));a=np.abs(n).argmax();e=[k for k in(0,1,2) if k!=a];q=p[:,e];lo=q.min(0);hi=q.max(0);ar=float(np.prod(hi-lo))
        if ar<4e-4: continue
        nk=tuple(np.round(n*25).astype(int));nor[i]=(n,d,lo,hi,ar);dk=round(d/tol)
        for x in range(int(lo[0]//.7),int(hi[0]//.7)+1):
            for y in range(int(lo[1]//.7),int(hi[1]//.7)+1):
                cel.setdefault((nk,x,y),{}).setdefault(dk,[]).append(i)
    mu={};par=set()
    for k,g in cel.items():
        for dk,l in g.items():
            for d2 in(0,1):
                for i in l:
                    for j in g.get(dk+d2,()):
                        if i==j or (d2==0 and j<i): continue
                        A,B=nor[i],nor[j]
                        if abs(A[1]-B[1])>tol: continue
                        w=np.minimum(A[3],B[3])-np.maximum(A[2],B[2])
                        if w.min()<.006 or w[0]*w[1]<.0004: continue
                        par.add((min(i,j),max(i,j)))
    # se levantan de grande a chica: cada una queda un paso encima de las que tapa
    ve={}
    for i,j in par: ve.setdefault(i,[]).append(j);ve.setdefault(j,[]).append(i)
    for i in sorted(ve,key=lambda i:(-nor[i][4],i)):
        us={mu[j] for j in ve[i] if j in mu};k=0
        while k in us:k+=1
        mu[i]=k
    print('pares',len(par),'caras movidas',sum(v>0 for v in mu.values()),'max',max(mu.values(),default=0))
    return {i:nor[i][0]*sep*min(k,4) for i,k in mu.items() if k}
