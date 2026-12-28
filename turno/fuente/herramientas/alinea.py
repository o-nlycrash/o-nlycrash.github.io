import subprocess,re,numpy as np
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','Gabiyoya.bin','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,'f4'); h=160
e=np.sqrt(np.convolve(a**2,np.ones(400)/400,'same')[::h]+1e-12); db=20*np.log10(e); q=db<-40
S=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]: j+=1
        if j-i>=14: S.append((i/100,j/100))
        i=j
    else: i+=1
F=[["Fofo, ¿ya llegaste?","Don Herman te dejó las reglas en el escritorio.","Léelas todas."],["Dale una vuelta a las cámaras y me dices si ves algo raro."],["Se cayó la siete otra vez.","Luego la vemos."],["Oye, la ocho marca agua corriendo en los baños.","Ve a cerrar la llave, porfa."],["¿Ya la cerraste?","Qué raro.","Aquí me salen dos personas en el baño."],["Fofo, ¿tú prendiste el caballito del área de comida?","Desconéctalo."],["No te asustes.","Pero las sillas no estaban así hace un minuto."],["Se botó un fusible.","Hay otro en la bodega, junto a los maniquíes viejos."],["Apúrate y no toques nada más.","Chuy tocó uno y... nada, olvídalo."],["Bien.","Ponlo en la caja del fondo y reinicia."],["Listo, ya volvió la siete.","Oye, Fofo..."],["¿Quién es la que está parada en el pasillo?"],["No corras.","No le quites la vista de encima."],["¿Por qué apagaste la luz, Fofo?"]]
def sil(s): return len(re.findall(r'[aeiouáéíóú]+',s.lower()))
fr=[(sil(s),k,s) for k,l in enumerate(F) for s in l]; N=len(fr); P=[(0,S[0][1] if S and S[0][0]<.05 else 0)]+[s for s in S if s[0]>.05]+([] if S[-1][1]>len(a)/16000-.05 else [(len(a)/16000,)*2]); M=len(P); rate=(P[-1][0]-P[0][1]-sum(b-a_ for a_,b in P[1:-1])*.8)/sum(f[0] for f in fr); print('silencios',M,'s/silaba',round(rate,3))
D=np.full((N+1,M),1e9); D[0,0]=0; B={}
for n in range(1,N+1):
    for j in range(1,M):
        for i in range(j):
            if D[n-1,i]>1e8: continue
            d=P[j][0]-P[i][1]-sum(P[k][1]-P[k][0] for k in range(i+1,j))*.7; x=fr[n-1][0]*rate; gap=P[j][1]-P[j][0]; c=D[n-1,i]+(np.log(max(d,.05)/(x+.12))**2)*4+max(0,.4-gap)*1.5+sum(max(0,P[k][1]-P[k][0]-.2) for k in range(i+1,j))*2.5
            if c<D[n,j]: D[n,j]=c; B[n,j]=i
j=M-1; R=[]
for n in range(N,0,-1): i=B[n,j]; R.append((P[i][1],P[j][0],fr[n-1])); j=i
print('costo',round(D[N,M-1],2))
for a_,b,(x,k,s) in R[::-1]: print(k+1,f'{a_:.2f}-{b:.2f}',round((b-a_)/x,3),s)
