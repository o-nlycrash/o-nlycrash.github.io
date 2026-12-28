import cv2,numpy as np,sys
def ju(t,d='p'):
    a,b,m=[cv2.imread(f'{d}/L{k}{t}.png',-1)[:,:,:3].astype(np.float32)/257 for k in 'abm']; return np.clip(a*1.3+b*.8+m*1.0,0,255).astype(np.uint8)
x=ju('9');y=ju('51'); w=max(x.shape[1],y.shape[1]); p=lambda q:cv2.copyMakeBorder(q,0,0,0,w-q.shape[1],cv2.BORDER_CONSTANT); cv2.imwrite('/tmp/sal.png',np.vstack([p(x),p(y)])); print(x.shape,y.shape)
