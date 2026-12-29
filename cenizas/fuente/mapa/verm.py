import numpy as np,cv2,json,re,sys
W='/tmp/w/'; N=2048; ter,reg,fl=[np.fromfile(W+n+'2.bin',np.uint8).reshape(N,N) for n in('ter','reg','fl')]; g=json.load(open(W+'g2.json')); P=json.load(open('/home/claude/demo/g16/out/m/piezas.json'))
S=re.search(r"SUELOS=\[(.*?)\]",open('datos.mjs').read()).group(1).replace("'",'').split(','); C=np.zeros((256,3),np.float32)
for i,n in enumerate(S): C[i]=np.array(P.get('s_'+n,{'c':[.10,.17,.14]})['c'][::-1])
C[0]=[.20,.13,.07]; im=((C[ter]*255*1.35).clip(0,255)**.92*1.45).clip(0,235); im[(fl&1)>0]*=.5; im[(fl&16)>0]=(120,190,220)
for c in g['CUE']: 
    if c['x']>0: cv2.circle(im,(int(c['x']),int(c['y'])),5,(0,0,255) if g['CUE'].index(c)>170 else (0,0,120),-1)
for e in g['EMB']: cv2.circle(im,(int(e['x']),int(e['y'])),7,(0,255,255),-1)
im=im[::-1].astype(np.uint8).copy()
for q in json.load(open(W+'zon.json')): cv2.putText(im,q[0]+' '+str(q[5]),(int(q[1])-90,2047-int(q[2])),0,.6,(255,255,255),2)
cv2.imwrite('/tmp/verm.jpg',cv2.resize(im,(1500,1500),interpolation=cv2.INTER_AREA)); cv2.imwrite('/tmp/verm_g.png',im)
