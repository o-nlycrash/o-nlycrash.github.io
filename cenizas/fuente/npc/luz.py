# sube la luz de la ropa oscura sin quemar lo claro (una sola vez, despues de nuevos.sh): python3 luz.py X Y
import cv2,numpy as np,sys
O='/home/claude/demo/g16/out/'
for n in sys.argv[1:]:
    for f,q in((f'col_{n}.webp',[cv2.IMWRITE_WEBP_QUALITY,84]),(f'pin_{n}.jpg',[1,92])):
        L=cv2.cvtColor(cv2.imread(O+f),cv2.COLOR_BGR2LAB); l=L[...,0]; m=l[l>12].mean()/255.; t=min(m*1.36,.33); 
        if t<=m: continue
        g=np.log(t)/np.log(m); L[...,0]=cv2.LUT(l,np.clip((np.arange(256)/255.)**g*255,0,255).astype(np.uint8)); k=np.clip((np.arange(256)-128.)*1.12+128,0,255).astype(np.uint8); L[...,1]=cv2.LUT(L[...,1],k); L[...,2]=cv2.LUT(L[...,2],k)
        cv2.imwrite(O+f,cv2.cvtColor(L,cv2.COLOR_LAB2BGR),q); print(n,round(m*255),'>',round(t*255),end='  ')
