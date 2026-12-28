# cambia la silueta del mundo sin rehacerlo: cada isla se mueve entera (con sus ciudades, cuevas y objetos) y a la tierra del centro se le cambia la costa. /tmp/w/*.bin -> /tmp/w/*2.bin
import numpy as np,cv2,json
W='/tmp/w/'; N=2048; ter,reg,fl=[np.fromfile(W+n+'.bin',np.uint8).reshape(N,N).copy() for n in('ter','reg','fl')]; g=json.load(open(W+'g.json')); rng=np.random.RandomState(7)
def ruido(s,k):
    r=np.random.RandomState(k); a=np.zeros((N,N),np.float32)
    for q,w in((s,1),(s/2,.5),(s/4,.25)): b=r.rand(int(N/q)+3,int(N/q)+3).astype(np.float32); a+=w*cv2.resize(b,None,fx=q,fy=q,interpolation=cv2.INTER_CUBIC)[:N,:N]
    a-=a.mean(); return a/a.std()
R1=ruido(26,1); yy,xx=np.mgrid[0:N,0:N].astype(np.float32)
def curva(P,k=30):
    o=[];P=[np.array(p,float) for p in P]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for j in range(k): t=j/k; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o+[P[-1]]
def franja(P,rs):      # mascara de una franja de ancho variable con borde de costa
    m=np.zeros((N,N),np.uint8); C=curva(P); d=np.full((N,N),9.,np.float32)
    for i,(x,y) in enumerate(C):
        r=np.interp(i/(len(C)-1),np.linspace(0,1,len(rs)),rs); x0,x1,y0,y1=[int(max(0,min(N,q))) for q in(x-2.2*r,x+2.2*r,y-2.2*r,y+2.2*r)]; d[y0:y1,x0:x1]=np.minimum(d[y0:y1,x0:x1],np.hypot(xx[y0:y1,x0:x1]-x,yy[y0:y1,x0:x1]-y)/r)
    return d+R1*.2<1
mar0=ter==0; n,l=cv2.connectedComponents(mar0.astype(np.uint8),connectivity=4); mar=l==l[0,0]
# lo que no se toca: ciudades, caminos, cuevas, muelles y objetos puestos
pro=((fl&(4|16))>0).astype(np.uint8)
for c in g['CUE']: 
    if c['x']>0: cv2.circle(pro,(int(c['x']),int(c['y'])),9,1,-1)
for p,x,y in g['OB']: cv2.circle(pro,(int(x),int(y)),3,1,-1)
def ponmar(m): ter[m]=0; reg[m]=255; fl[m]=8
# 1. el estrecho que separa Dar-Zahir de Sekhara
E=franja([(1235,712),(1300,704),(1345,684),(1395,662),(1470,640)],[17,15,14,15,18]); ponmar(E); qu=lambda x,y,m:0<=int(x)<N and 0<=int(y)<N and m[int(y),int(x)]
g['OB']=[o for o in g['OB'] if not qu(o[1],o[2],E)]
# 2. golfos en la tierra del centro
pd=cv2.distanceTransform(1-pro,cv2.DIST_L2,5)
for P,rs in(([(400,965),(470,972),(540,985)],[52,44,20]),([(846,660),(842,720),(868,770)],[62,46,16]),([(884,1420),(892,1370),(905,1318)],[50,36,14]),([(1290,985),(1225,975),(1180,968)],[60,40,14])):
    m=franja(P,rs)&(pd>13+R1*2)&~mar; ponmar(m)
ter_mar=ter==0; n,l=cv2.connectedComponents(ter_mar.astype(np.uint8),connectivity=4); mar=l==l[0,0]
# pedacitos que quedaron sueltos cerca del centro
n,l,st,_=cv2.connectedComponentsWithStats((~mar).astype(np.uint8),connectivity=8)
for i in range(1,n):
    if st[i,4]<900 and not (pro[l==i]).any(): ponmar(l==i)
n,l=cv2.connectedComponents((ter==0).astype(np.uint8),connectivity=4); mar=l==l[0,0]
# 4. mover: componente (por un punto suyo) -> desplazamiento
n,l,st,_=cv2.connectedComponentsWithStats((~mar).astype(np.uint8),connectivity=8); L=lambda x,y:l[y,x]
MV={'centro':((760,900),(0,0)),'sur':((1190,540),(175,1272)),'dar':((1420,890),(-1196,20)),'skarn':((560,1640),(240,-1196)),'mina':((1720,1560),(-35,-1128)),'edrath':((1390,1200),(405,140)),'rath':((1760,1080),(-300,65)),'yelmar':((250,1360),(-20,400)),'issara':((330,520),(1190,292)),'pesad':((1820,300),(38,640)),'trueno':((1130,1700),(-925,-425)),'verde':((330,960),(1430,734)),'perdida':((200,220),(-30,300)),'cors':((1490,560),(-1288,-296)),'loro':((1645,470),(-1288,-296)),'cayo':((1485,392),(-1288,-296)),'humea':((1640,650),(-1288,-296)),'faro':((1330,1560),(-50,-1422))}
ID={}; D={}
for k,((x,y),d) in MV.items(): i=int(L(x,y)); assert i>0 and i not in ID,(k,i); ID[i]=k; D[i]=d
grandes=list(ID); dist={}
_,lb=cv2.distanceTransformWithLabels((~np.isin(l,grandes)).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); mp=np.zeros(lb.max()+1,np.int32); M_=np.isin(l,grandes); mp[lb[M_]]=l[M_]; cer=mp[lb]      # isla mas cercana a cada punto
for i in range(1,n):
    if i not in ID: ys,xs=np.nonzero(l==i); l[l==i]=int(cer[ys[0],xs[0]])
T2,R2,F2=np.zeros((N,N),np.uint8),np.full((N,N),255,np.uint8),np.full((N,N),8,np.uint8); du=np.zeros((N,N),np.int32)
for i,(dx,dy) in D.items():
    ys,xs=np.nonzero(l==i); u,v=xs+dx,ys+dy; assert u.min()>24 and v.min()>24 and u.max()<N-24 and v.max()<N-24,(ID[i],u.min(),u.max(),v.min(),v.max()); assert not du[v,u].any(),('choca',ID[i],[ID[q] for q in np.unique(du[v,u]) if q]); T2[v,u]=ter[ys,xs]; R2[v,u]=reg[ys,xs]; F2[v,u]=fl[ys,xs]; du[v,u]=i
# 3. penínsulas nuevas
ic=[i for i in D if ID[i]=='centro'][0]; ter,reg,fl=T2,R2,F2; mar=du==0; tierra=(du==ic)&(ter!=0)
for P,rs,rg in(([(1110,1290),(1190,1350),(1262,1385),(1322,1392)],[88,74,52,20],None),([(1185,800),(1238,742),(1290,700),(1318,655)],[78,58,40,16],None),([(560,1290),(500,1360),(452,1420),(430,1475)],[80,56,38,14],None),([(470,860),(405,800),(392,755)],[60,34,12],None),([(1010,1350),(1040,1420),(1030,1468)],[66,40,16],None),([(1385,1450),(1402,1462)],[17,13],None),([(1352,612),(1366,600)],[15,11],None),([(398,1512),(388,1528)],[15,11],None)):
    ot=cv2.distanceTransform((~((du>0)&(du!=ic))).astype(np.uint8),cv2.DIST_L2,5); m=franja(P,rs)&mar&(ot>24); dd,lb=cv2.distanceTransformWithLabels((~tierra).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys,xs=np.nonzero(tierra); mp=np.zeros(lb.max()+1,np.uint8); mp[lb[tierra]]=reg[tierra]; reg[m]=mp[lb[m]]
    base={}
    for r in np.unique(reg[m]):
        q=tierra&(reg==r)&(fl==0); v,cn=np.unique(ter[q],return_counts=True); o=v[np.argsort(-cn)]; a=m&(reg==r); ter[a]=o[0]; ter[a&(R1>.75)]=o[min(1,len(o)-1)]
    du[m]=ic; fl[m]=0; bo=cv2.erode(((du>0)|m).astype(np.uint8),np.ones((5,5)))==0; ter[m&bo]=9
# la playa de la costa vieja que quedo tierra adentro toma el suelo de su region
agua=cv2.distanceTransform((du>0).astype(np.uint8),cv2.DIST_L2,5); PEN=((du==ic)&(cv2.distanceTransform((~((du==ic)&(l!=ic))).astype(np.uint8),cv2.DIST_L2,5)<16)); m=PEN&(ter==9)&(agua>5.5+R1*.8)&((fl&20)==0); nn=ter.copy(); bu=(du==ic)&(ter!=9)&(ter!=0)&((fl&21)==0); _,lb=cv2.distanceTransformWithLabels((~bu).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); mp=np.zeros(lb.max()+1,np.uint8); mp[lb[bu]]=ter[bu]; ter[m]=mp[lb[m]]; print('playa vieja',int(m.sum()))
for i in D:      # que tan cerca quedo cada una de las demas
    o=(du>0)&(du!=i); e=cv2.distanceTransform((~o).astype(np.uint8),cv2.DIST_L2,5); q=e[du==i].min(); j=np.argwhere((du==i)&(e<=q+.01))[0]; print(ID[i],'hueco',round(float(q),1),'en',j[1],j[0])
def mv(x,y): i=int(cer[max(0,min(N-1,int(y))),max(0,min(N-1,int(x)))]); return D[i]
def p2(x,y): d=mv(x,y); return round(x+d[0],2),round(y+d[1],2)
g['OB']=[[p,*p2(x,y)] for p,x,y in g['OB']]
for c in g['CUE']:
    if c['x']<=0 or c.get('ave'): continue
    c['x'],c['y']=p2(c['x'],c['y'])
    if c.get('otro'): c['otro']=list(p2(*c['otro']))
for e in g['EMB']: d=mv(e['x'],e['y']); e['x']+=d[0]; e['y']+=d[1]; e['cap']=[e['cap'][0]+d[0],e['cap'][1]+d[1]]
TAB={}
for c in g['CI']:
    d=mv(c['x'],c['y']); TAB[c['k']]=[c['x0'],c['x1'],c['y0'],c['y1'],*d]; f=lambda q,i=0:[*q[:i],round(q[i]+d[0],2),round(q[i+1]+d[1],2),*q[i+2:]]
    c['mv']=list(d)
    for a in('x','x0','x1'): c[a]+=d[0]
    for a in('y','y0','y1'): c[a]+=d[1]
    c['ed']=[f(e,1) for e in c['ed']]; c['npc']=[f(e,1) if e[1] else e for e in c['npc']]; c['pu']=[f(e) for e in c['pu']]
    c['ca']=[[f(p) for p in L] for L in c['ca']]
    for a in('plaza','templo','muelle'):
        if a in c: c[a]=f(c[a])
    otras=set(c)-{'k','n','li','x','y','x0','x1','y0','y1','ed','npc','pu','ca','casas','plaza','templo','muelle','mv'}; assert not otras,otras
import re
RG=[(n_,float(a),float(b)) for n_,a,b in re.findall(r"\['([^']+)',(\d+),(\d+),\d+,'",open('datos_v1.mjs').read())]; RC=[int(cer[int(b),int(a)]) for _,a,b in RG]; RN=[(a+D[i][0],b+D[i][1]) for (_,a,b),i in zip(RG,RC)]
for i in D:
    for r in np.unique(R2[du==i]):
        if r<len(RG) and RC[r]!=i:
            m=(du==i)&(R2==r); ys,xs=np.nonzero(m); ca=[k for k in range(len(RG)) if RC[k]==i]; q=np.array([np.hypot(xs-RN[k][0],ys-RN[k][1]) for k in ca]).argmin(0) if ca else None; print('region',RG[r][0],'en',ID[i],len(ys),'->',[RG[ca[k]][0] for k in np.unique(q)] if ca else 'nada')
            if ca: R2[ys,xs]=np.array(ca)[q]
json.dump(g,open(W+'g2.json','w'),separators=(',',':')); 
for n_,a in(('ter',T2),('reg',R2),('fl',F2)): a.tofile(W+n_+'2.bin')
np.save(W+'cer.npy',cer.astype(np.uint8)); json.dump({'D':{int(i):[ID[i],*d] for i,d in D.items()},'CIU':TAB,'caja':{ID[i]:[int(st[i,0]),int(st[i,0]+st[i,2]),int(st[i,1]),int(st[i,1]+st[i,3]),*D[i]] for i in D}},open(W+'mov.json','w'))
import base64
K=list(D); LT={i:chr(97+n_) for n_,i in enumerate(K)}; G=[''.join(LT[int(cer[v*16+8,u*16+8])] for u in range(128)) for v in range(128)]; t=re.sub(r'(.)\1*',lambda m:(str(len(m[0])) if len(m[0])>1 else '')+m[1],''.join(G))
C2=[[*TAB[c['k']]] for c in g['CI']]
open('../g16/traslado.js','w').write("// Las islas cambiaron de sitio (v170). Esto pasa lo que alguien tenia guardado (donde estaba parado, su casa, su mochila en el suelo) al lugar nuevo.\nconst D="+json.dumps([list(D[i]) for i in K],separators=(',',':'))+",R='"+t+"'; let G=null;\nexport const VM=2; // numero del mapa\nexport function muda(x,y){ if(!(x>=1000&&x<3048&&y>=0&&y<2048))return[x,y]; if(!G)G=R.replace(/(\\d+)(.)/g,(_,n,c)=>c.repeat(+n)); const d=D[G.charCodeAt(Math.floor(y/16)*128+Math.floor((x-1000)/16))-97]; return[Math.round((x+d[0])*100)/100,Math.round((y+d[1])*100)/100] }\n// la casa se guarda en decimas de metro y sin los 1000 de margen\nexport const mudaCasa=id=>{const[a,b]=String(id).split('_').map(Number); if(!Number.isFinite(a)||!Number.isFinite(b))return id; const q=muda(a/10+1000,b/10); return Math.round((q[0]-1000)*10)+'_'+Math.round(q[1]*10)};\n"); print('ok')
