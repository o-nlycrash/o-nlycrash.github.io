# corta las laminas de iconos y arma una tira por vocacion (6x5 de 112 px)
import cv2,numpy as np,json
O={0:'tajop escudob alientoc ganchoc cruzt carga embestida bastion cargac torbellinoa estocat carga2 filoar cadenasg ascendt golpese bramido rugidoc coloso golpecg murose avatarh demoledor tormesp bastionu venganza duelohn grietam pagina libro',
1:'flechar abanicof luzviva trampal clavadaf paso clavaf flechasg volteref estrellasl tirov senuelo cazadorm cuerdaf perforaf marcaz destellol amanecer halconf paso2 redsag milflech cometaf circulos arqluz alasl juicioh cadenasl - -',
2:'chispav fuegoh tiempoa ingravido hielosm viento empujonm espejos viento2 parpam tormentae arcoe maldicion murof escudol rayoar parentesis anilloh eclipse hidram relojr ventiscae vortice orbeh mentea sobrecarga serpl meteorom luz busca',
3:'semilla raicesv florece congela garrao ciervo rafagah cortezav ciervo2 saltol estampidao enjamb esporas pantanod espinad lanzap manadae hongos arbolm rocar enredad formaoso tornado cuervos ojohur lluviav manadad avalancha - -',
4:'llamar animar craneob sendero cosechaa luz4 jaulah ordenc manoe desatar cambiol enjambrea latigoa pactoh susurroa senueloh lluviah almaspena sendero2 nieblah portalm sacrific almarob reyh garrasa totema fusion tumba mareah dragone',
5:'doblep - medita pasov palmah grulla patadag contraq relampa cienp bastonl reflejosm campanat agarrem presionm puertas grulla2 paredv mandala sietes molinom milsomb truenop punom nirvanam presion dragoni caidad ganchom -',
6:'garrar lanzas sedr charcor cortep nieblar cenizap saltoc olasan mordidar frenesir estacash coagulo latigov selloc pactor tironc lunas explocad terrorr ataudr cosechar corazonl pester animaf grulla_6 grulla2_6 - -'}
S=112;M={}
def corr(v,n):
    # huecos negros entre casillas
    k=v<14; r=[];i=0
    while i<len(v):
        if k[i]:
            j=i
            while j<len(v) and k[j]: j+=1
            r.append((i,j)); i=j
        else: i+=1
    return r
for v in O:
    a=cv2.imread(f'v{v}.jpg'); g=a.max(2).astype(float); R=corr(np.percentile(g,90,axis=1),5); rows=[(R[i][1],R[i+1][0]) for i in range(len(R)-1) if R[i+1][0]-R[i][1]>150]
    if len(rows)<5: h=[r for r in R]; rows=rows+[(R[-1][1],1530)] if len(rows)==4 else rows
    A=np.zeros((5*S,6*S,3),np.uint8); L=O[v].split()
    for f,(y0,y1) in enumerate(rows[:5]):
        C=corr(np.percentile(g[y0:y1],90,axis=0),6); X=[0]+[x for c in C for x in c]+[1536]; cs=[(X[i],X[i+1]) for i in range(0,len(X)-1,2) if X[i+1]-X[i]>150]
        if v==3 and f==0: cs=[(4,250),(264,507),(520,763),(775,1021),(1031,1276),(1287,1530)]
        elif len(cs)!=6 and (v,f)!=(6,4): print('ojo',v,f)
        if v==6 and f==4: cs=[(6,250),(266,512),(526,862),(878,1270),(1287,1530)]; 
        for c,(x0,x1) in enumerate(cs[:6]):
            w,h=x1-x0,y1-y0; q=a[y0+3:y1-3,x0+3:x1-3]; h,w=q.shape[:2]
            if h>w: e=int((h-w)*.42/2)if h/w<1.3 else int((h-w)/2*.8); q=q[e:h-e]
            else: e=(w-h)//2; q=q[:,e:w-e]
            q=cv2.resize(q,(S,S),interpolation=cv2.INTER_AREA); b=cv2.GaussianBlur(q,(0,0),1); q=cv2.addWeighted(q,1.35,b,-.35,0); A[f*S:f*S+S,c*S:c*S+S]=q
            k=L[f*6+c] if not(v==6 and f==4 and c>3) else '-'
            if k!='-': M[k]=[v,c,f]
    cv2.imwrite(f'/home/claude/demo/g16/out/hb{v}.webp',A,[cv2.IMWRITE_WEBP_QUALITY,82]); cv2.imwrite(f'h{v}.png',A)
    print(v,len(rows),[r for r in rows])
open('/home/claude/demo/g16/hab-ico.js','w').write('// donde esta el dibujo de cada habilidad: [lamina, columna, fila]\nexport const HICO='+json.dumps(M,separators=(',',':'))+';\nexport const hico=(k,q=HICO[k])=>q&&`<svg class="ha" viewBox="0 0 40 40"><image href="hb${q[0]}.webp" x="${-40*q[1]}" y="${-40*q[2]}" width="240" height="200" preserveAspectRatio="none"/></svg>`;\n')
H=json.load(open('/tmp/hab.json')); falta={h['id'] for l in H for h in l}-set(M); print(len(M),sorted(falta))
