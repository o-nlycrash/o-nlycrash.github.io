import pickle,numpy as np,json,struct,gzip,cv2,re
rng=np.random.default_rng(3); exec(open('mundo.py').read().split("G=.55;")[0].split("rng=np.random.default_rng(7)")[1])
J=json.load(open('valle.json')); D=pickle.load(open('valle.pkl','rb')); L=pickle.load(open('luz.pkl','rb')); B=[];off=0
def sq(q): return (np.sqrt(np.clip(q/6,0,1))*255+.5).astype(np.uint8)
def mete(a):
    global off
    b=np.ascontiguousarray(a).tobytes(); b+=b'\0'*((4-len(b)%4)%4); B.append(b); o=off; off+=len(b); return o
# --- cosas: por trozos
P,F,C,Lc=L['P'],L['F'],L['C'],L['Lc']; CH={}; n_=0;fue=0
for f,c in zip(F,C):
    p=P[f[0]:f[-1]+1]; q=Lc[f[0]:f[-1]+1]; m=len(f); em=c[0]>.95 and c[2]<.5 or c[3]>8; cr=c[3]>8; c=c[:3]
    e=p[1]-p[0]; ar=np.linalg.norm(np.cross(p[1]-p[0],p[2]-p[0]))
    if q.max()<.004 and not em: fue+=1; continue
    if m==4: g=q.max(1); q=np.where((g<.12*np.median(g))[:,None],np.median(q,0)*.35,q)
    # u a lo largo del lado mas largo
    ed=np.roll(p,-1,0)-p; l=np.linalg.norm(ed,axis=1); n=np.cross(p[1]-p[0],p[-1]-p[0]); n/=max(np.linalg.norm(n),1e-9); d=ed[l.argmax()]/max(l.max(),1e-9); w=np.cross(n,d)
    mx,mn=c.max(),c.min(); sa=(mx-mn)/max(mx,1e-6); cafe=c[0]>=c[1]>=c[2]
    if em: t=9 if cr else 8
    elif c[2]>c[0]*1.8 and abs(p[:,0].mean())<2.4 and abs(p[:,1].mean())<2.4: t=10
    elif cafe and sa>.34 and mx<.55: t=5
    elif c.mean()>.42 or sa>.45: t=6
    else: t=7
    if t!=5: # en paredes se usa el mundo para que no brinque entre caras
        if abs(n[2])>.75: d,w=np.array([1,0,0.]),np.array([0,1,0.])
        else: d=np.array([-n[1],n[0],0]); d/=np.linalg.norm(d); w=np.cross(n,d)
        u=np.stack([p@d,p@w],1)
    else: k=hash((round(float(c[0]),3),round(float(p[0]@n),1),round(float(p[0]@w),1)))%97/9.7; u=np.stack([p@d+k,p@w+k*.37],1)
    CH.setdefault((int((p[0,0]+60)//24),int((p[0,1]+60)//24)),[]).append((p,u,q,c,t,m))
TA=[]
def cierra(a,org):
    global n_
    p=np.concatenate([x[0] for x in a]);u=np.concatenate([x[1] for x in a]);q=np.concatenate([x[2] for x in a]);c=np.concatenate([np.tile(x[3],(x[5],1)) for x in a]);t=np.concatenate([np.full(x[5],x[4]) for x in a]); ix=[];k=0
    for x in a:
        for j in range(1,x[5]-1): ix+=[k,k+j,k+j+1]
        k+=x[5]
    ps=np.zeros((k,4),np.int16); ps[:,:3]=np.round((p-org)*500); ps[:,3]=t; u=u-np.floor(u.min(0)/8)*8 if 0 else u; uv=np.round(((u+64)%128-64)*250).astype(np.int16) if 0 else np.round(np.clip(u-np.round(np.repeat([x[1].mean(0) for x in a],[x[5] for x in a],axis=0)/4)*4,-60,60)*500).astype(np.int16)
    lu=np.zeros((k,4),np.uint8);lu[:,:3]=sq(q);al=np.zeros((k,4),np.uint8);al[:,:3]=np.sqrt(np.clip(c,0,1))*255; n_+=len(ix)//3
    TA.append([k,len(ix),[float(v) for v in org],mete(ps),mete(uv),mete(lu),mete(al),mete(np.array(ix,np.uint16))])
for key,fs in CH.items():
    org=np.array([key[0]*24-48.,key[1]*24-48.,0]); a=[];n=0
    for x in fs:
        if n+x[5]>65000: cierra(a,org);a=[];n=0
        a.append(x);n+=x[5]
    cierra(a,org)
print('cosas tri',n_,'trozos',len(TA),'quitadas',fue)
# --- lisas: roca, piedras y terreno
def lisa(V,F_,N,lu,ex,cel=30):
    R=[]; c=V[F_].mean(1); key=np.floor((c[:,:2]+90)/cel).astype(int); 
    for k in np.unique(key,axis=0):
        f=F_[(key==k).all(1)]; u,inv=np.unique(f,return_inverse=True); org=np.array([k[0]*cel-90+cel/2,k[1]*cel-90+cel/2,0]); ps=np.zeros((len(u),4),np.int16); ps[:,:3]=np.round(np.clip((V[u]-org)*500,-32767,32767)); no=np.zeros((len(u),4),np.int8); no[:,:3]=np.round(N[u]*127); a=np.zeros((len(u),4),np.uint8); a[:,:3]=sq(lu[u]) if lu is not None else 0; a[:,3]=ex[u] if ex.ndim==1 else 0
        if ex.ndim==2: a=ex[u]
        ix=inv.reshape(-1).astype(np.uint16 if len(u)<65536 else np.uint32); R.append([len(u),len(ix),[float(q) for q in org],mete(ps),mete(no),mete(a),mete(ix),int(len(u)>=65536)])
    return R
V=D['V']; de=np.clip((V[:,1]-99)/7,0,1)*255; ROCA=lisa(V,D['F'],L['Nr'],L['Lr'],de.astype(np.uint8))+lisa(L['PV'],L['PF'],L['Np'],L['Lp'],(np.array([0,0,1])[L['PM'].astype(int)]*0+np.where(L['PM']==2,100,np.where(L['PV'][:,1]>105,255,0))).astype(np.uint8))
TV=D['TV']; x,y=TV[:,0],TV[:,1]; r=np.hypot(x,y); no=.9*fbm(x/2.2,y/2.2,s=77,o=3); cam=np.abs(x-cx(y)); d=dval(x,y)
pz=ss(9.6,8.4,r+no*.9); ang=np.degrees(np.arctan2(y,x))
for t,rr in((270,12),(-38,14),(6,14),(45,15),(135,15),(176,14),(218,14)):
    t=np.radians(t); u=x*np.cos(t)+y*np.sin(t); v=np.abs(-x*np.sin(t)+y*np.cos(t)); pz=np.maximum(pz,ss(1.5,.9,v+no*.3)*ss(6,7,u)*ss(rr+.8,rr,u))
pz=np.maximum(pz,ss(2.3,1.6,cam+no*.4)*ss(6,7,y)*ss(27,24.5,y)); ca=ss(2.6,1.0,cam+no*1.1)*ss(22,26,y); ca=np.maximum(ca,.75*ss(5.5,2,np.hypot(x-cx(48)-4,y-47)+no)); ox,oy=J['COFRE']; se=np.abs((y-oy)-(0)); ca=np.maximum(ca,ss(1.5,.6,se+no*.6)*(x<cx(82))*(x>ox)*.8); ca=np.maximum(ca,ss(92,99,y)*.9)
ro=ss(.80,.62,L['Nt'][:,2]+.05*no)*(1-ss(0,1,-d)*.0); ba=ss(4.4,2.8,np.abs(y-yr(x))+no*.4); ca=np.maximum(ca,ba); w=np.stack([pz,ca*(1-pz),ro*(1-pz)*(1-ca*.7),ba],1); TER=lisa(TV,D['TF'],L['Nt'],None,(np.clip(w,0,1)*255).astype(np.uint8),36)
# mapa de luz del terreno
a=L['Lt']; m=(a.max(2)<=0).astype(np.uint8); q=cv2.GaussianBlur(np.clip(a,0,6),(0,0),.9); b=cv2.inpaint((np.sqrt(q/6)*255).astype(np.uint8),m,3,cv2.INPAINT_TELEA) if m.mean()<.3 else (np.sqrt(q/6)*255).astype(np.uint8); cv2.imwrite('out/luz.webp',b[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite('/tmp/luzt.png',b[::-1,:,::-1])
# donde crece el pasto, en la misma rejilla del suelo
X0,Y0,R,NX,NY=D['g']; gx=X0+(np.arange(NX)+.5)*R; gy=Y0+(np.arange(NY)+.5)*R; GX,GY=np.meshgrid(gx,gy); no=.9*fbm(GX/2.2,GY/2.2,s=77,o=3); r=np.hypot(GX,GY); cam=np.abs(GX-cx(GY)); de=ss(9.8,11.5,r+no)*np.where((r<26)&(GY<24),ss(2.2,3.2,np.abs(GX)+99*(GY<0)),1)*np.where(GY>22,ss(1.8,3.6,cam+no),1)*(GY<96)*ss(3.4,4.6,np.abs(GY-yr(GX)))*ss(4,6,np.hypot(GX-cx(48)-4,GY-47)+no)*(D['AL']<1); de*=.55+.45*ss(-.5,.6,fbm(GX/5,GY/5,s=88,o=2)+.4)
for t,rr in((270,12),(-38,14),(6,14),(45,15),(135,15),(176,14),(218,14)):
    t=np.radians(t); u=GX*np.cos(t)+GY*np.sin(t); v=np.abs(-GX*np.sin(t)+GY*np.cos(t)); de*=1-ss(2.1,1.4,v)*(u>6)*(u<rr+1)
de*=~((np.abs(GX-D['PUE'][0])<2.5)&(np.abs(GY-D['PUE'][1])<6.6)); H=D['H'].copy(); HS=np.where(GY<99,Hsu(GX,GY),H)  # altura del suelo sin puente
CO=np.zeros(0)
hd=dict(t=TA,r=ROCA,e=TER,g=[X0,Y0,R,NX,NY],sg=D['sg'],arb=[[t[0]]+[round(float(v),3) for v in t[1:]] for t in L['TREES']],pl=[[t[0]]+[round(float(v),3) for v in t[1:]] for t in L['PLANTAS']],lam=L['LAMP'],lla=[[round(float(v),3) for v in q] for q in L['LLAMA']],res=[[round(float(v),3) for v in q] for q in L['RES']],lava=J['LAVA'],cofre=J['COFRE'],agua=J['AGUA'],tiro=J['TIRO'],pue=[float(v) for v in D['PUE']])
hd['H']=mete(H.astype(np.float16)); hd['HS']=mete(HS.astype(np.float16)); hd['L']=mete(np.packbits(D['vis'].astype(np.uint8))); hd['A']=mete(np.clip(D['AL']*20,0,255).astype(np.uint8)); hd['S']=mete(D['SD']); hd['P']=mete((np.clip(de,0,1)*255).astype(np.uint8))
cv=np.array(L['CV']);cp=[];cc=[]
for f,c in zip(L['CF'],L['CCo']):
    for j in range(1,len(f)-1): cp+=[cv[f[0]],cv[f[j]],cv[f[j+1]]]; cc+=[c]*3
hd['cof']=[len(cp),mete(np.array(cp,np.float32)),mete(np.array(cc,np.float32))]
h=json.dumps(hd,separators=(',',':')).encode(); h+=b' '*((4-len(h)%4)%4); raw=struct.pack('<I',len(h))+h+b''.join(B); z=gzip.compress(raw,9); open('out/valle.bin','wb').write(z); print('MB',len(raw)/1e6,len(z)/1e6,'tri lisas',sum(q[1] for q in ROCA+TER)//3)
