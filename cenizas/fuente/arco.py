# el hueco de las puertas: quita el plano de color y pone el suelo real que sigue al otro lado
import cv2,numpy as np,json,struct,os
os.chdir('/home/claude/demo/g16'); O='cap/'; A='cap/antes/'; SE,CE=.75471,.65606; TG=json.load(open('out/mundo.json'))['tgt']; P=104
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def pon(t,xc,cx,yp,src,scx,sbot,gm):      # lamina, x puerta, centro lamina, y del plano, lamina de origen, columna y fila de abajo
    d=cv2.imread(f'{A}d{t}.png'); h,w=d.shape[:2]; v=d[:,:,2].astype(np.float64)*256+d[:,:,1]; yy,xx=np.mgrid[0:h,0:w]
    smx=cx+((xx+.5)/P-13.5); smy=7-(yy+.5)/P; zd=20+30*v/65535-34; wx=TG[0]+smx; wy=TG[1]+smy*SE+zd*CE; wz=TG[2]+smy*CE-zd*SE
    m=((abs(wx-xc)<1.45)&(abs(wy-yp)<.05)&(wz>.0)&(wz<2.6)).astype(np.uint8); print(t,m.sum(),[ (q.min(),q.max()) for q in np.where(m)])
    g=((TG[2]+smy*CE)/SE+34-20)/30*65535; g=(np.clip(g,0,65535).astype(np.int32)+8)//16*16; mm=cv2.dilate(m,np.ones((3,3),np.uint8)); mm[1:][m[:-1]>0]|=0
    D=d.copy(); D[m>0]=np.dstack([g*0,g&255,g>>8]).astype(np.uint8)[m>0]; cv2.imwrite(f'{O}d{t}.png',D)
    M=cv2.dilate(m,np.ones((3,3),np.uint8)); M=cv2.GaussianBlur(M.astype(np.float32),(0,0),.8)[:,:,None]
    ys,xs=np.where(M[:,:,0]>.01); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; ccol=int((xc-TG[0]-cx+13.5)*P)
    # la fila de origen que mejor empalma con el suelo que ya hay justo debajo
    base=[cv2.imread(f'{A}{k}{t}.webp').astype(np.float32) for k in 'mk']; best=(1e9,)
    for fl in (1,-1):
        sx=ccol+fl*(np.arange(x0,x1)-ccol)+scx
        for sb in range(y1+(y1-y0)+30,y1+(y1-y0)+sbot):
            e=sum(np.abs(q[sb:sb+7][:,sx]-q[y1+1:y1+8,x0:x1]).mean() for q in base)
            if e<best[0]: best=(e,fl,sb)
    print('empalme',best); sx=ccol+best[1]*(np.arange(x0,x1)-ccol)+scx; sy=np.arange(y0,y1)-y1+best[2]; v_=(y1-np.arange(y0,y1)).astype(float); sh=(1-.22*(1-ss(45,120,v_))*ss(-4,34,v_))[:,None,None]
    for k in 'mabk':
        im=cv2.imread(f'{A}{k}{t}.webp').astype(np.float32); s=cv2.imread(f'{A}{k}{src}.webp').astype(np.float32)[np.ix_(sy,sx)]
        if k!='k': s=s*gm*sh
        q=M[y0:y1,x0:x1]; im[y0:y1,x0:x1]=im[y0:y1,x0:x1]*(1-q)+s*q; cv2.imwrite(f'{O}{k}{t}.webp',im.clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,95])
    PAD=2; L={k:cv2.imread(f'{O}{k}{t}.webp') for k in 'mabk'}; L['d']=cv2.imread(f'{O}d{t}.png'); H,W=h,w
    PC=json.load(open('out/mundo.json'))['T'][str(t)]
    for i,(a,b,c,e,pw,ph) in enumerate(PC):
        X0,X1,Y0,Y1=round(a*W),round(c*W),round((1-e)*H),round((1-b)*H)
        if X1<=x0-4 or X0>=x1+4 or Y1<=y0-4 or Y0>=y1+4: continue
        f=f'out/t{t}_{i}.bin'; B=open(f,'rb').read(); n=struct.unpack('<5I',B[:20]); o=20; ou=[]
        for k,l in zip('mabkd',n):
            viejo=cv2.imdecode(np.frombuffer(B[o:o+l],np.uint8),1); o+=l
            if k=='d': im=cv2.copyMakeBorder(L['d'],PAD,PAD,PAD,PAD,cv2.BORDER_REPLICATE)[Y0:Y1+4,X0:X1+4]
            else: im=cv2.copyMakeBorder(L[k],PAD,PAD,PAD,PAD,cv2.BORDER_REPLICATE)[Y0:Y1+4,X0:X1+4]
            assert im.shape==viejo.shape,(k,im.shape,viejo.shape); print(i,k,'dif fuera',round(float(np.abs(im.astype(int)-viejo).mean()),2),end=' ')
            ou.append(cv2.imencode('.png' if k=='d' else '.webp',im,[] if k=='d' else [cv2.IMWRITE_WEBP_QUALITY,92])[1].tobytes())
        open(f,'wb').write(struct.pack('<5I',*[len(q) for q in ou])+b''.join(ou)); print(f)
pon(18,190.1,189,8.65,18,0,130,1)
pon(22,271.1,270,8.65,22,0,330,1)
