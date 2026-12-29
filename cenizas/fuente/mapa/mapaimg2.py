import numpy as np,cv2,json,re
O='/home/claude/demo/g16/out/'; a=np.stack([np.fromfile('/tmp/w/'+n+'2.bin',np.uint8).reshape(2048,2048) for n in('ter','reg','fl')]); g=json.load(open('/tmp/w/g2.json')); P=json.load(open(O+'m/piezas5.json'))
S=re.search(r"SUELOS=\[(.*?)\]",open('datos.mjs').read()).group(1).replace("'",'').split(',')
C=np.zeros((256,3),np.float32)
for i,n in enumerate(S): c=P.get('s_'+n,{'c':[.10,.17,.14]})['c']; C[i]=np.array(c[::-1])
C[0]=[.20,.13,.07]; C[26]=[.16,.19,.12]
im=(C[a[0]]*255*1.35).clip(0,255); im=(im**.92*1.45).clip(0,235)
rng=np.random.RandomState(1); n=cv2.GaussianBlur(rng.rand(2048,2048).astype(np.float32),(0,0),1.2); im*=(.82+(n-n.min())/(n.max()-n.min())*.36)[...,None]
f=a[2]; mo=(f&1)>0; h=cv2.GaussianBlur(mo.astype(np.float32),(0,0),1.6); lz=np.roll(h,(1,1),(0,1))-np.roll(h,(-1,-1),(0,1)); im[mo]=im[mo]*.55+22; im+= (lz*70)[...,None]*(h>.15)[...,None]
tierra=a[0]!=0; bo=cv2.dilate(tierra.astype(np.uint8),np.ones((3,3)))-tierra.astype(np.uint8); im[bo>0]=[120,105,70]; bo2=cv2.dilate(tierra.astype(np.uint8),np.ones((9,9)))>0; im[bo2&~tierra&(bo==0)]*=1.5
T={'valdoria':(95,62,50),'lirien':(70,100,50),'khazgar':(70,66,64),'aelunor':(50,110,50),'vadoscuro':(50,70,70),'darzahir':(150,120,60),'sekhara':(80,140,180),'edrath':(45,60,160),'puertoselva':(60,130,170),'corsaria':(45,75,185),'skarnheim':(225,205,185),'yelmar':(70,70,60),'minaferro':(45,65,120),'rathmoor':(85,55,75),'issara':(160,105,50)}
M={'c1':(4.6,4.2),'c2':(6.2,4.6),'c3':(8.4,5.4),'ti':(7,5),'de':(11.4,6.4),'te':(8.2,6.8),'c4':(5.8,4.8),'c6':(4.8,4.4),'c7':(5.6,4.8),'c5':(7.6,5.2),'tab':(10,6.2),'cas':(15,8.2),'mol':(6.2,4.6)}
for c in g['CI']:
    for e in c['ed']:
        t,x,y=e[:3]; w,d=M[t]; p0,p1=(int(x-w/2),int(y)),(int(x+w/2),int(y+d)); k=T[c['k']]; k={'valdob':(40,55,120),'edrath':(45,60,150),'vadoscuro':(50,80,95)}.get(e[3],k) if len(e)>3 else k; k=k if len(t)==2 and t[0]=='c' else {'ti':(60,170,90),'de':(200,130,70),'te':(120,210,235),'tab':(60,140,220),'cas':(150,150,160),'mol':(95,62,50)}[t]; cv2.rectangle(im,p0,p1,k,-1); cv2.rectangle(im,p0,p1,(25,18,14),1)
for p,x,y in g['OB']:
    if re.match('m[uv]_|to_|pu_',p): cv2.rectangle(im,(int(x-(2 if p[1]=='u' else .5)),int(y-(2 if p[1]=='v' else .5))),(int(x+(2 if p[1]=='u' else .5)),int(y+(2 if p[1]=='v' else .5))),(150,140,130) if 'palo' not in p else (50,80,120),-1)
    elif p.startswith('barco'): cv2.ellipse(im,(int(x),int(y)),(6,2),0,0,360,(50,80,130),-1)
cv2.imwrite(O+'mapaM4.webp',im[::-1].clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84])
b=np.fromfile('/tmp/w/b.bin',np.uint8).reshape(1024,2048); q=(C[b]*255*1.5).clip(0,235); q[b==255]=[17,13,11]; k=(b!=255).astype(np.uint8); e=cv2.dilate(k,np.ones((3,3)))-k; q[e>0]=[95,88,82]; cv2.imwrite(O+'mapaB4.webp',q[::-1].astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]); cv2.imwrite('/tmp/V.jpg',cv2.resize(im[::-1][600:1300,500:1500].clip(0,255).astype(np.uint8),None,fx=1.4,fy=1.4))
