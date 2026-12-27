import numpy as np,json,glob,sys
for j in sorted(glob.glob('/tmp/hi/*.json')):
    n=j[:-5];q=json.load(open(j));w,h=q['w'],q['h'];F=[];fx=np.fft.fftfreq(w)
    ky=np.fft.fftfreq(h)[:,None];r=np.sqrt(fx**2+ky**2);hp=1-np.exp(-(r/.03)**2)
    for i,d in enumerate(q['d']):
        a=np.fromfile(n+str(i)+'.raw',np.uint8).reshape(h,w).astype(float)*np.hanning(h)[:,None]**.25*np.hanning(w)**.25
        A=np.fft.fft2(a)*hp*np.exp(-2j*np.pi*fx*d[0]);F.append(np.fft.ifft2(A).real)
    F=np.array(F)[:,20:-20,30:-30];det=F.mean(0).std();print(n.split('/')[-1],w,h,'px/m %.0f'%q['s'],'detalle %.2f'%det,'hierve %.2f'%F.std(0).mean(),'= %.0f%%'%(100*F.std(0).mean()/det),'corrido',round(q['d'][-1][0],2))
