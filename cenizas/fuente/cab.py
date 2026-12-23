import sys; from fino import *
from arregla import CAB as _C
CAB={'Caballero':(.80,.42),'CaballeroF':(.80,.42),'Paladin':(.82,.38),'PaladinF':(.82,.40),'MagoNuevo':(.76,.40),'MagoF':(.80,.42),'Druida':(.80,.42),'DruidaF':(.82,.40),'DragonM':(.80,.44),'DragonF':(.82,.42),'HieloM':(.80,.42),'HieloF':(.84,.36),'SegadorM':(.80,.42),'SegadorF':(.80,.42),'FenixM':(.80,.42),'FenixF':(.82,.40)}
def par2(fs,out,ang=FR+np.pi+.2,S=700,pos=None):
    A=[]
    for f in fs:
        m,P,K,t,Z,H,p,q=fino(f); Z=corrige(f,m,t,Z,carga(f)[1]); cy,al=(pos or CAB)[f]; h=m['pos'][:,1].max(); A.append(ve(m,t,Z,ang,0,cy,al*h,S))
    cv2.imwrite(out,np.vstack(A),[1,92])
if __name__=='__main__':
    L=list(CAB); 
    for i in range(0,16,2): par2(L[i:i+2],f'/tmp/H{i//2}.jpg')
