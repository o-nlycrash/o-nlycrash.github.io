import sys; from fino import *
CAB=__import__('arregla').CAB; L=list(CAB)
def hoja4(fs,ang,cy,al,out,S=500):
    A=[]
    for f in fs:
        m,P,K,t,Z,H,p,q=fino(f); Z=corrige(f,m,t,Z,carga(f)[1]); h=m['pos'][:,1].max(); A.append(ve(m,t,Z,ang,0,cy,al*h,S))
    cv2.imwrite(out,np.vstack([np.hstack(A[i:i+2]) for i in range(0,len(A),2)]),[1,91])
if __name__=='__main__':
    from multiprocessing import Pool
    J=[(L[i:i+4],a,c,l,f'/tmp/{n}{i//4}.jpg') for i in range(0,16,4) for a,c,l,n in ((FR+np.pi+.2,.36,.76,'F'),(FR-.2,.52,1.08,'B'))]
    with Pool(2) as p: p.starmap(hoja4,J)
