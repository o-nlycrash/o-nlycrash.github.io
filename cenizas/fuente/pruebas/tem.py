import json,numpy as np,cv2
o=np.array(json.load(open('/tmp/tem.json')));d=np.diff(o,axis=0)
print('pers dx',np.round(d[30:52,0],2).tolist());print('suelo dx',np.round(d[30:52,2],2).tolist(),'dy',np.round(d[30:52,3],2).tolist()[:6])
I=[cv2.cvtColor(cv2.imread(f'/tmp/tem_{i}.png'),cv2.COLOR_BGR2GRAY).astype(np.float32) for i in range(12)]
h,w=I[0].shape;R=[];S=[]
for a,b in zip(I,I[1:]):
    # movimiento real del suelo: correlacion de fase en una franja sin el personaje
    A,B=a[int(h*.68):int(h*.95)],b[int(h*.68):int(h*.95)];s,_=cv2.phaseCorrelate(A,B,cv2.createHanningWindow(A.shape[::-1],cv2.CV_32F));S.append(np.round(s,2).tolist())
    M=np.float32([[1,0,s[0]],[0,1,s[1]]]);W=cv2.warpAffine(A,M,A.shape[::-1],flags=cv2.INTER_LINEAR);z=np.abs(W-B)[8:-8,30:-30];R.append(z.mean()/A.std())
print('suelo visto',S);print('hervor %.4f'%np.mean(R))

L=[cv2.Laplacian(i[int(h*.68):int(h*.95)],cv2.CV_32F).std() for i in I];print('nitidez',np.round(L,2).tolist(),'late %.1f%%'%(100*np.std(L)/np.mean(L)))
