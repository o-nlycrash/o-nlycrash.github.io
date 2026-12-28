# encaja un peinado en una cabeza calva: python3 encaja.py cabeza pelo escala0 yaw0 alto0 -> imprime y guarda en encajes.json
import trimesh,numpy as np,json,sys,os
from scipy.spatial import cKDTree; from scipy.optimize import minimize
np.random.seed(1); CB,PE=sys.argv[1],sys.argv[2]; s0,y0=float(sys.argv[3]),float(sys.argv[4]); fr=float(sys.argv[5]) if len(sys.argv)>5 else .80 # fr: altura (0-1) de la linea del pelo en la frente
L=lambda f:trimesh.load(f,force='mesh',process=False)
H=L(CB+'_d.glb');H.apply_translation([0,-H.bounds[0][1],0]);P,fi=trimesh.sample.sample_surface(H,30000);N=H.face_normals[fi]
crane=(P[:,1]>.86)|(P[:,1]>.60)&(P[:,0]<.05)|(P[:,1]>.48)&(P[:,0]<-.20); A,AN=P[crane][:1800],N[crane][:1800]
cara=(P[:,0]>.24)&(P[:,1]>.22)&(P[:,1]<fr-.04)&(abs(P[:,2])<.15); C=P[cara][:700]
B=L(PE+'_d.glb');B.apply_translation([0,-B.bounds[0][1],0]);Q0=B.sample(26000); Hh=cKDTree(P)
def pon(p,Q):
    s,sy,yaw,tx,ty=p; c,d=np.cos(yaw),np.sin(yaw); x,y,z=Q.T; return np.stack([(c*x+d*z)*s+tx,y*s*sy+ty,(-d*x+c*z)*s],1)
def costo(p):
    if not(.8<p[1]<1.25 and .4<p[0]<3):return 9
    Q=pon(p,Q0); T=cKDTree(Q); d,i=T.query(A,k=6); u=((Q[i]-A[:,None])*AN[:,None]).sum(2); m=u.max(1)   # lo de mas afuera de los 6 cercanos
    cub=np.clip(abs(m-.022),0,.2).mean()+2.5*np.clip(.004-m,0,.2).mean()+.35*np.clip(d[:,0]-.03,0,.3).mean()
    e=T.query(C)[0]; tapa=np.clip(.07-e,0,.07).mean()
    q=Q[(Q[:,0]>.22)&(abs(Q[:,2])<.17)&(Q[:,1]>.24)&(Q[:,1]<fr-.05)]; return cub+3*tapa+1.2*len(q)/len(Q)+.02*abs(p[1]-1)
best=None
for s in (s0,s0*1.12,s0*.9):
    for y in (y0,y0+.35,y0-.35):
        Q=Q0*s; ty=1.03-Q[:,1].max()
        for dy in (0,.10 if 'coleta' in PE else -.02):
            r=minimize(costo,[s,1,y,0,ty+dy],method='Nelder-Mead',options=dict(maxiter=170,initial_simplex=np.array([[s,1,y,0,ty+dy]]+[[s*1.08,1,y,0,ty+dy],[s,1.06,y,0,ty+dy],[s,1,y+.15,0,ty+dy],[s,1,y,.05,ty+dy],[s,1,y,0,ty+dy+.05]])))
            if best is None or r.fun<best.fun:best=r
print(PE,'costo %.4f'%best.fun,best.x.round(3)); J=json.load(open('encajes.json')) if os.path.exists('encajes.json') else {}; J[PE]=[float(v) for v in best.x]; json.dump(J,open('encajes.json','w'))
