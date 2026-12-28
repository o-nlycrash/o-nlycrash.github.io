# quita el rojo pintado en los ojos del Renacido (solo en la zona de la cara); nombres nuevos: ...o
import cv2,numpy as np
for f in('RenH1','RenH2','RenF1','RenF2','RenF3'):
    for t,e in(('vis','webp'),('col','webp'),('pin','jpg')):
        A=cv2.imread(f'out/{t}_{f}.{e}').astype(np.float32); n=A.shape[0]; y1,x0=int(n*.281),int(n*.723); C=A[:y1,x0:]; b,g,r=cv2.split(C); m=np.maximum(b,g)
        w=np.clip((r-1.12*m-4)/26,0,1); w=cv2.GaussianBlur(cv2.dilate(w,np.ones((3,3))),(0,0),n/2048*1.6); L=(b+g+r)/3; k=np.clip(L*.42,38,92)
        D=np.dstack([k*1.02,k*.92,k*.97]); A[:y1,x0:]=C*(1-w[...,None])+D*w[...,None]; print(f,t,int((w>.5).sum()))
        cv2.imwrite(f'out/{t}_{f}o.{e}',A.round().astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,90] if e=='webp' else [cv2.IMWRITE_JPEG_QUALITY,92])
