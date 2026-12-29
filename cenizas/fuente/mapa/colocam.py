# busca sitio para el monumento de cada ciudad: cerca de la plaza, sin tapar puertas, gente, calles ni casas. Escribe MON en g2.json
import json,re,numpy as np,cv2
W='/tmp/w/'; N=2048; I=json.load(open('../kit/hf/info.json')); P=json.load(open('../g16/out/m/piezas.json')); g=json.load(open(W+'g2.json')); fl=np.fromfile(W+'fl2.bin',np.uint8).reshape(N,N); ter=np.fromfile(W+'ter2.bin',np.uint8).reshape(N,N)
M={'c1':(4.6,4.2),'c2':(6.2,4.6),'c3':(8.4,5.4),'ti':(7,5),'de':(11.4,6.4),'te':(8.2,6.8),'c4':(5.8,4.8),'c6':(4.8,4.4),'c7':(5.6,4.8),'c5':(7.6,5.2),'tab':(10,6.2),'cas':(15,8.2),'mol':(6.2,4.6)}
FL=re.compile(r'^(roble|arb|mata|helecho|seta|pino|elfico|otono|seco|selva|palma|cactus|roca_|zarza|juncos|tocon|tronco|huesos|flor|pinon|purp|barril|cajon|banco|macet|cesta|heno)')
ESC=re.findall(r"x:([\d.]+),y:([\d.]+)",open('../g16/calle.js').read()); Z=8; PAG=[(float(a)-1000,float(b)) for a,b in re.findall(r'x:(\d{4}(?:\.\d+)?),y:([\d.]+)',open('../g16/historia-datos.js').read())]
def base(i):
    q=[*i['caj'],*[[c[0]-c[2],c[0]+c[2],c[1]-c[2],c[1]+c[2]] for c in i['cir']]]; q=np.array(q); return q[:,0].min(),q[:,1].max(),q[:,2].min(),q[:,3].max()
def huella(p):
    i=P.get(p); 
    if not i: return None
    q=[*i.get('caj',[]),*[[c[0]-c[2],c[0]+c[2],c[1]-c[2],c[1]+c[2]] for c in i.get('cir',[])]]
    if not q: return None
    q=np.array(q); return q[:,0].min(),q[:,1].max(),q[:,2].min(),q[:,3].max()
import sys; SOLO=sys.argv[1].split(',') if len(sys.argv)>1 else [c['k'] for c in g['CI']]; EX=2.6 if len(sys.argv)>1 else 0   # solo unas ciudades, con mas aire alrededor
MON=[m for m in g.get('MON',[]) if g['CI'][m[0]]['k'] not in SOLO]; g['OB']=[o for o in g['OB'] if not(o[0].startswith('hi_') and o[0][3:] in SOLO)]
for ci,c in enumerate(g['CI']):
    k='hi_'+c['k']
    if c['k'] not in SOLO: continue
    if k not in I: print('falta',k); continue
    b=base(I[k]); X0,Y0=int(c['x0'])-4,int(c['y0'])-4; w,h=int(c['x1']-c['x0']+8)*Z,int(c['y1']-c['y0']+8)*Z; oc=np.zeros((h,w),np.uint8); alto=np.zeros((h,w),np.uint8); R=lambda m,a,b_,c_,d,v=1:cv2.rectangle(m,(int((a-X0)*Z),int((c_-Y0)*Z)),(int((b_-X0)*Z),int((d-Y0)*Z)),v,-1)
    sub=ter[Y0:Y0+h//Z,X0:X0+w//Z]; fs=fl[Y0:Y0+h//Z,X0:X0+w//Z]; oc|=cv2.resize(((sub==0)|((fs&9)>0)).astype(np.uint8),(w,h),interpolation=cv2.INTER_NEAREST)
    for e in c['ed']: q=M[e[0]]; R(oc,e[1]-q[0]/2-.5-EX*.5,e[1]+q[0]/2+.5+EX*.5,e[2]-1.8-EX,e[2]+q[1]+3.0+EX); R(alto,e[1]-.9,e[1]+.9,e[2]-1.4,e[2])
    for x in c['npc']:
        if x[1]: R(oc,x[1]-2,x[1]+2,x[2]-2.2,x[2]+1.4); R(alto,x[1]-.5,x[1]+.5,x[2]-.5,x[2]+.5)
    if c['k']=='valdoria':
        for x,y in ESC: x,y=float(x),float(y); R(oc,x-1.6,x+1.6,y-1.6,y+1.4)
    for x,y,r,_ in json.load(open('pers.json')).get(c['k'],[]):
        x,y=(x+c['x'],y+c['y']) if r else (x,y); R(oc,x-1.6,x+1.6,y-1.6,y+1.4)
    for x,y in PAG:
        if X0<x<X0+w/Z and Y0<y<Y0+h/Z: R(oc,x-1.5,x+1.5,y-1.5,y+1.5)
    for p in c['pu']: cv2.circle(oc,(int((p[0]-X0)*Z),int((p[1]-Y0)*Z)),6*Z,1,-1)
    if c.get('templo'): R(oc,c['templo'][0]-2.4,c['templo'][0]+2.4,c['templo'][1]-6,c['templo'][1])
    cp=np.zeros((h,w),np.uint8)
    for L in c['ca']: cv2.polylines(cp,[np.array([[(x-X0)*Z,(y-Y0)*Z] for x,y in [q[:2] for q in L]],np.int32)],False,1,int(1.3*Z))
    qui=[]
    for o in g['OB']:
        if X0<o[1]<X0+w/Z and Y0<o[2]<Y0+h/Z:
            f=huella(o[0]); 
            if FL.match(o[0]): qui.append(o); continue
            if f is None: f=(-.3,.3,-.3,.3) if not o[0].startswith(('luz','letra')) else None
            pi=P.get(o[0]) or {}; ap=pi.get('h',0)/103.2/.755+pi.get('y',0)
            if ap>2.6 and not o[0].startswith(('luz','letra','s_')): R(oc,o[1]+max(pi['x'],-3)*.8,o[1]-max(pi['x'],-3)*.8,o[2]-.3,o[2]+min(ap,9)-.6)   # lo alto tapa lo que tiene detras
            if f: R(oc,o[1]+f[0]-.15,o[1]+f[1]+.15,o[2]+f[2]-.15,o[2]+f[3]+.15)
    mg=1.25; kw,kh=int((b[1]-b[0]+2*mg)*Z),int((b[3]-b[2]+2*mg)*Z)
    T=cv2.boxFilter((oc|0).astype(np.float32),-1,(kw|1,kh|1),normalize=False,borderType=cv2.BORDER_CONSTANT); T[:kh]=T[-kh:]=9; T[:,:kw]=T[:,-kw:]=9
    C2=cv2.boxFilter(cp.astype(np.float32),-1,(int((b[1]-b[0])*Z)|1,int((b[3]-b[2])*Z)|1),normalize=False); A=cv2.filter2D(alto.astype(np.float32),-1,np.ones((int(4.6*Z),kw),np.float32),anchor=(kw//2,0),borderType=cv2.BORDER_CONSTANT)
    yy,xx=np.mgrid[0:h,0:w]; px,py=c['plaza'][:2]; d=np.hypot(xx/Z+X0-px,yy/Z+Y0-py)
    ok=(T<.5)&(A<.5); s=d+np.where(C2>.5,9 if c['k']!='skarnheim' else 0,0); s[~ok]=1e9; 
    if s.min()>1e8: print('SIN SITIO',k); continue
    j,i=np.unravel_index(s.argmin(),s.shape); x=round(i/Z+X0-(b[0]+b[1])/2,1); y=round(j/Z+Y0-(b[2]+b[3])/2,1); n0=len(g['OB'])
    bx=(x+b[0]-.9,x+b[1]+.9,y+b[2]-1.5,y+b[3]+1.0); g['OB']=[o for o in g['OB'] if not(FL.match(o[0]) and bx[0]-.6<o[1]<bx[1]+.6 and bx[2]-.6<o[2]<bx[3]+.6)]
    g['OB'].append([k,x,y]); MON.append([ci,k,x,y,round(y+b[2]-.55,2)]); print(k,x,y,'plaza a',round(float(d[j,i]),1),'calle' if C2[j,i]>.5 else '','quita',n0-len(g['OB'])+1)
MON.sort(key=lambda m:m[0]); g['MON']=MON; json.dump(g,open(W+'g2.json','w'),separators=(',',':'))
