// Ataques de firma, novena tanda: los jefes de la Senda de las Cinco Puertas (Yrma, Ormund, Vrimar y Nhar).
import {F,ponJ as pon,ya} from './fx.js'; import {figura,brota} from './figuras.js'; import {cuan} from './firma8.js'; import {firmas10} from './firma10.js'; import {firmas11} from './firma11.js'; import {firmas12} from './firma12.js'; import {firmas13} from './firma13.js'; import {firmas14} from './firma14.js'; import {firmas15} from './firma15.js';
export function firmas9(G){ const {JA,K,U,hiere,empieza,acaba,zona,raya,abanico,tope,vale,yo,rG,rL,mira,lejos,so,mano,gol,bas,J,actor,R,PI,hip,cos,sin,min,max,sua,dif,EY,BLA,SEG,pend,tiembla}=G,{X,giro}=K,{escena,aro,polvo,flash,grietas,chis,cascotes}=U;
 const linea=(x0,y0,x1,y1,z,h,c,u=.2,z1=z)=>ya({tipo:F.HAZ,c,x:(x0+x1)/2,y:(y0+y1)/2,z:(z+z1)/2,w:hip(x1-x0,(y1-y0)*EY+(z1-z)*.65),h,r:Math.atan2((y1-y0)*EY+(z1-z)*.65,x1-x0),u}),
  cerco=(x,y,r,c,h=.12,n=30,z=.06)=>{for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;linea(x+cos(a)*r,y+sin(a)*r,x+cos(b)*r,y+sin(b)*r,z,h,c,.25)}},
  mueve=(q,b,v)=>{const nx=q.x+cos(b)*v,ny=q.y+sin(b)*v;if(!X.pared(nx,ny)){q.x=nx;q.y=ny}},
  libre=(x,y,ox,oy)=>{for(let i=0;i<9&&X.pared(x,y);i++){x+=(ox-x)*.18;y+=(oy-y)*.18}return[x,y]}, RO=[1,.17,.08];

 // ===== Yrma, la Raiz Primera: por ella pasaron todas las estaciones
 { const Y1=[.45,1,.35],Y2=[.88,1,.62],ES=[{c:[1,.55,.80],d:[1,.90,.95],f:'raiz',s:'z_raiz'},{c:[1,.80,.25],d:[1,.96,.70],f:null,s:'z_llama'},{c:[1,.48,.12],d:[1,.80,.40],f:null,s:'z_soplo'},{c:[.55,.85,1],d:[.92,.98,1],f:'cristal',s:'z_cristal'}];
  // estaciones: el claro se parte en cuatro; primavera, verano, otoño e invierno pasan por dos cuartos cada vez
  const estaciones=(e,p,fa)=>{ empieza(e);const T=.55,AV=1.05-.07*fa,GO=.34,NR=4+fa,RA=6.4,W=PI/4-.05,cx=e.x,cy=e.y;let t=0,v=0,k=0,b=R()*6.28;e.a=mira(e);e.nomira=1;so('z_raiz');actor(e,'m_2h_magic_area_at_01',{T,ent:.2,hasta:T+.4,quieto:1});const es=escena({x:cx,y:cy,A:9,modo:0,col:Y1,dur:T+(AV+GO)*NR+.7,en:.5,sal:.6,noche:.4,luz:.25,prio:1}),en=(x,y)=>{const d=lejos(x,y,cx,cy);if(d>RA)return false;const g=Math.atan2(y-cy,x-cx);return[0,PI].some(o=>Math.abs(dif(g,b+o))<W)};
   pend(dt=>{t+=dt;const fin=()=>{e.meta=null;acaba(e);return true};if(!vale(e))return fin();const q=ES[v%4],o=yo();
    for(let i=0;i<4;i++){const g=b+PI/4+i*PI/2;linea(cx+cos(g)*.7,cy+sin(g)*.7,cx+cos(g)*RA,cy+sin(g)*RA,.06,.14,Y1,.2)}
    if(t<T)return false;const u=(t-T)/AV;
    if(u<1){for(const g of[b,b+PI]){abanico(cx,cy,g,W,RA*sua(0,.35,u));for(let i=cuan(2,dt);i>0;i--){const l=1+R()*(RA-1),a=g+(R()-.5)*W*1.9,x=cx+cos(a)*l,y=cy+sin(a)*l;pon({tipo:v%4===3?F.COPO:v%4===1?F.CHISPA:F.HOJA,c:R()<.5?q.c:q.d,x,y,z:v%4===2?2+R():.1,vx:(R()-.5),vy:(R()-.5),vz:v%4===2?-1.6:1+R(),w:.32,h:.32,r:R()*6,d:.8})}}const m=[b+PI/2,b-PI/2].sort((A,B)=>Math.abs(dif(A,Math.atan2(o.y-cy,o.x-cx)))-Math.abs(dif(B,Math.atan2(o.y-cy,o.x-cx))))[0],l=max(1.8,min(4,lejos(o.x,o.y,cx,cy)));e.meta=v%3!==2||globalThis.SIMU?[cx+cos(m)*l,cy+sin(m)*l]:null;return false}
    if(!k){k=1;so(q.s);so('z_golpe');tiembla(.45);es.onda(.8);for(const g of[b,b+PI])for(let i=0;i<(X.movilV?7:12);i++){const l=.9+R()*(RA-1.2),a=g+(R()-.5)*W*1.8,x=cx+cos(a)*l,y=cy+sin(a)*l;if(X.pared(x,y))continue;if(q.f&&i%3===0)brota(q.f,x,y,.8+R()*.5,{c:q.c,d:q.d},{t:.75,e:R()*.08,b:q.f==='raiz'?[.40,.28,.16]:undefined});else pon({tipo:F.COLUMNA,c:i%2?q.c:q.d,x,y,z:.1,w:.8,h:2,h1:3.2,w1:.3,d:.45,e:R()*.08});if(v%4===2)for(let j=0;j<3;j++){const s=R()*6.28;pon({tipo:F.HOJA,c:j%2?q.c:q.d,x,y,z:.4,vx:cos(s)*5,vy:sin(s)*4,vz:3+R()*2,g:5,w:.4,h:.4,r:s,d:.8})}}hiere(e,rG(e,1),en,v%4===3?{fr:.6}:undefined)}
    if(u<1+GO/AV)return false;t=T;k=0;b+=v%3===2?PI/4:PI/2;if(++v<NR){actor(e,v%2?'m_1h_magic_at_02':'m_1h_magic_at_01',{T:AV*.9,ent:.15,hasta:AV+.2,quieto:1});return false}e.cd=max(e.cd,1.2);return fin()}) };
  // injerto: te amarra a un retoño; la raiz se encoge, y solo corriendo lejos se revienta
  const injerto=(e,p,fa)=>{ empieza(e);const T=.75,LI=3.7,AG=1.95-.12*fa,N=2+(fa>0?1:0);let t=0,n=0,s=null,ro=0;e.a=mira(e);so('z_raiz');actor(e,'m_1h_magic_at_03',{T,ent:.2,hasta:T+.5});const es=escena({x:e.x,y:e.y,A:8,modo:0,col:Y1,dur:(T+AG+.6)*N+.5,en:.5,sal:.6,noche:.45,luz:.2,prio:1});
   const sale=(o)=>{let mj=-1,g=0;for(let i=0;i<16;i++){const b=i/16*6.283,l=tope(o.x,o.y,b,LI+1);if(l>mj+.2){mj=l;g=b}}return[g,mj]};
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{if(s&&s.f)s.f.fin=1;e.meta=null;acaba(e);return true};if(!vale(e))return fin();
    if(!s){const m=mano(e,'manD'),u=min(1,t/T);linea(m.x,m.y,o.x,o.y,m.z*(1-u)+.2,.10+.1*u,Y1,.25,.25);zona(o.x,o.y,.55,u,[1,.62,.12]);if(t<T)return false;const[g,mj]=sale(o);s={x:o.x,y:o.y,f:null,L:min(LI,max(1.6,mj-.5)),g,t:0};t=0;so('z_cadena');so('z_golpe');polvo(o.x,o.y,8,2);tiembla(.25);s.f=figura('raiz',{fijo:1,x:s.x,y:s.y,z:0,s:.7,c:Y1,d:Y2,b:[.40,.28,.16],a:R()*6,t:20,con:.03});actor(e,'c_flexing_muscles',{T:.4,ent:.2,hasta:AG,quieto:1});return false}
    s.t+=dt;const u=s.t/AG,d=lejos(o.x,o.y,s.x,s.y);
    if(u<1&&s.t>0){const tn=min(1,d/s.L),B=[s.x,s.y,.7],n_=9;let A=B;for(let i=1;i<=n_;i++){const w=i/n_,on=sin(w*PI)*sin(t*9+w*7)*.28*(1-tn),C=[s.x+(o.x-s.x)*w-sin(Math.atan2(o.y-s.y,o.x-s.x))*on,s.y+(o.y-s.y)*w+cos(Math.atan2(o.y-s.y,o.x-s.x))*on,.7-.1*sin(w*PI)*(1-tn)];for(let j=0;j<4;j++){const v=j/4,x=A[0]+(C[0]-A[0])*v,y=A[1]+(C[1]-A[1])*v,z=A[2]+(C[2]-A[2])*v;ya({tipo:F.PIEDRA,c:(i*4+j)%3?[.44,.30,.16]:[.34,.62,.20],x,y,z,w:.36-.12*tn,h:.36-.12*tn,u:.1})}linea(A[0],A[1],C[0],C[1],A[2]+.10,.09,tn>.75?[1,.3,.1]:Y1,.25,C[2]+.10);A=C}
     cerco(s.x,s.y,s.L,SEG,.13,34);zona(s.x,s.y,1.9,u);if(s.f){s.f.s=.7+.5*u;s.f.gi=.08*sin(t*14);s.f.bri=u>.75?(t*14|0)%2*.35:0}e.meta=[s.x+cos(s.g)*(s.L+.5),s.y+sin(s.g)*(s.L+.5)];
     if(d>=s.L){s.t=-9;if(s.f)s.f.fin=1;so('z_tajo');so('z_estrella');flash(o.x,o.y,1,2.2,SEG);chis((s.x+o.x)/2,(s.y+o.y)/2,.7,10,[Y1,Y2,SEG],4);for(let i=0;i<8;i++){const w=R();pon({tipo:F.HOJA,c:Y1,x:s.x+(o.x-s.x)*w,y:s.y+(o.y-s.y)*w,z:.7,vx:(R()-.5)*4,vy:(R()-.5)*3,vz:2,g:5,w:.34,h:.34,r:R()*6,d:.7})}ro++;actor(e,'m_react_death_backward',{T:.25,g:.25,hasta:.45,sal:.5});t=0;s.li=1;e.meta=null}return false}
    if(!s.li&&!s.k){s.k=1;t=0;e.meta=null;const b=Math.atan2(s.y-o.y,s.x-o.x);so('z_golpe');so('z_raiz');s.jal={b,l:max(0,d-.4)};if(s.f)s.f.fin=1}
    if(s.jal&&s.jal.l>0){const v=min(s.jal.l,16*dt);mueve(o,s.jal.b,v);s.jal.l-=v;linea(s.x,s.y,o.x,o.y,.6,.22,Y1,.25);if(s.jal.l>0&&t<.35)return false}
    if(s.jal){s.jal=null;gol(s.x,s.y,1.9,Y1,Y2,1);for(let i=0;i<7;i++){const g=i/7*6.283;brota('raiz',s.x+cos(g)*1.3,s.y+sin(g)*1.1,.9,{c:Y1,d:Y2},{t:.9,b:[.40,.28,.16]})}hiere(e,rG(e,1.25),(a,b)=>lejos(a,b,s.x,s.y)<1.9);t=0}
    if(t<.5)return false;s=null;t=0;if(++n<N){actor(e,'m_1h_magic_at_03',{T,ent:.2,hasta:T+.4});return false}e.cd=max(e.cd,ro?1.8:1.1);return fin()}) };
  J('s_0',bas(3.0,[['c_swiping','der'],['h_at_downward','piso'],['h_at_backhand','izq']],Y1,Y2),4.8,[{n:'estaciones',f:estaciones},{n:'injerto',f:injerto}]); }

 // ===== Ormund, el Juramento Roto: rompio el suyo y ahora obliga a los demas a cumplir
 { const O1=[.35,1,.80],O2=[.85,1,.95],PG=[.86,.76,.55];
  // juramento: quedas atado a la distancia en que juraste; ni un paso mas cerca ni uno mas lejos, mientras caen espadas
  const juramento=(e,p,fa)=>{ empieza(e);const T=.95,D=4.2+.3*fa,AN=1.05,E=.74-.06*fa,FI=.78,S=[],cx=e.x,cy=e.y;let t=0,k=0,d0=3,td=.35,ne=0,se=R()<.5?1:-1;e.a=mira(e);so('z_campana');actor(e,'n_taunt_battlecry',{T,ent:.2,hasta:T+.3,quieto:1});const es=escena({x:cx,y:cy,A:9,modo:0,col:O1,dur:T+D+.8,en:.6,sal:.6,noche:.55,luz:.2,prio:1});
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{S.forEach(s=>s.f&&(s.f.fin=1));e.meta=null;acaba(e);return true};if(!vale(e))return fin();const dx=lejos(o.x,o.y,cx,cy);
    if(t<T){d0=max(2.3,min(4.4,dx));const u=t/T;cerco(cx,cy,d0+AN,SEG,.05+.09*u,40);cerco(cx,cy,max(.5,d0-AN),SEG,.05+.09*u,28);const m=mano(e,'manD');linea(m.x,m.y,o.x,o.y,m.z,.08+.10*u,O1,.25,1);return false}
    if(!k){k=1;so('z_cadena');so('z_metal');flash(o.x,o.y,1.2,2.4,O1);aro(o.x,o.y,1.2,O1,.4);tiembla(.3)}
    const u=t-T,fu=u<D&&Math.abs(dx-d0)>AN;
    if(u<D){cerco(cx,cy,d0+AN,fu&&(t*12|0)%2?RO:SEG,.15,40);cerco(cx,cy,d0-AN,fu&&(t*12|0)%2?RO:SEG,.15,28);const m=mano(e,'manI');{const n=11;let A=null;for(let i=0;i<=n;i++){const w=i/n,B=[m.x+(o.x-m.x)*w,m.y+(o.y-m.y)*w,m.z+(1-m.z)*w-.35*sin(w*PI)];if(A)linea(A[0],A[1],B[0],B[1],A[2],i%2?.22:.12,i%2?(fu?RO:O1):[.20,.50,.42],.15,B[2]);A=B}}
     if((td-=dt)<=0){if(hiere(e,rL(e,.55),(a,b)=>{const l=lejos(a,b,cx,cy);return Math.abs(l-d0)>AN})){td=.55;so('z_puno');flash(o.x,o.y,1,1.8,RO)}}
     const g=Math.atan2(o.y-cy,o.x-cx);if(X.pared(cx+cos(g+se*.6)*d0,cy+sin(g+se*.6)*d0))se=-se;e.meta=[cx+cos(g+se*.55)*d0,cy+sin(g+se*.55)*d0];
     e.a+=dif(mira(e),e.a)*min(1,dt*5);while(ne<(D-FI)/E&&u>ne*E){if(ne++%2===0)actor(e,ne%4===1?'m_1h_magic_at_01':'m_1h_magic_at_02',{T:E*1.2,ent:.18,hasta:E*1.95,quieto:1});const v=.25;S.push({x:o.x+cos(g+se*PI/2)*v,y:o.y+sin(g+se*PI/2)*v,t:0,f:figura('espada',{fijo:1,x:o.x,y:o.y,z:7,s:1.15,c:O1,d:O2,a:0,p:PI/2,gi:PI/2,t:9})});so('z_soplo')}}
    for(const s of S){if(s.k)continue;s.t+=dt;const w=min(1,s.t/FI);zona(s.x,s.y,.95,w);if(s.f){s.f.x=s.x;s.f.y=s.y;s.f.z=w<.72?5.4+.1*sin(t*9):5.4-4.1*Math.pow((w-.72)/.28,2)}if(w<1)continue;s.k=1;if(s.f)s.f.t=s.f.T+.5;so('z_metal');tiembla(.25);flash(s.x,s.y,.4,1.8,O2);aro(s.x,s.y,1.1,O1,.35);grietas(s.x,s.y,.9,5,O1);chis(s.x,s.y,.3,6,[O1,O2],4);hiere(e,rG(e,.75),(a,b)=>lejos(a,b,s.x,s.y)<.98)}
    if(u<D||S.some(s=>!s.k))return false;so('z_cristal');chis(o.x,o.y,1,8,[O1,O2],4);e.cd=max(e.cd,1.3);return fin()}) };
  // mitades: su espada se partio en dos; las mitades te buscan desde lados contrarios y se vuelven a juntar en ti
  const mitades=(e,p,fa)=>{ empieza(e);const T=.6,AV=.92-.06*fa,CI=.13,PA=.40,N=3+fa,LG=3.3,F2=[null,null],V=[];let t=0,v=0,k=0,a=R()*PI,cx,cy,q=yo();cx=q.x;cy=q.y;e.a=mira(e);so('z_metal');actor(e,'g_power_up',{T,g:1,ent:.2,hasta:T+.3});const es=escena({x:cx,y:cy,A:8,modo:0,col:O1,dur:T+(AV+CI+PA)*N+.7,en:.5,sal:.6,noche:.5,luz:.2,prio:1});
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{F2.forEach(f=>f&&(f.fin=1));acaba(e);return true};if(!vale(e))return fin();const w=v===0&&k===0&&t<T?t/T:1,tt=t-(v===0?T:0),u=max(0,tt)/AV;
    if(u<.50){cx+=(o.x-cx)*min(1,dt*9);cy+=(o.y-cy)*min(1,dt*9)}
    const ci=max(0,min(1,(tt-AV)/CI)),l=LG*(1-ci*ci)+.35;for(const s of[0,1]){const b=a+s*PI;if(!F2[s])F2[s]=figura('espada',{fijo:1,x:e.x,y:e.y,z:1.2,s:1.55,c:O1,d:O2,b:s?[.52,.58,.60]:[.40,.46,.50],a:b+PI,t:30,con:.03});const f=F2[s];if(!f)continue;const x=cx+cos(b)*l,y=cy+sin(b)*l;if(w<1){f.x=e.x+(x-e.x)*w;f.y=e.y+(y-e.y)*w;f.a=b+PI+(1-w)*9}else{f.x+=(x-f.x)*(ci>0?1:min(1,dt*14));f.y+=(y-f.y)*(ci>0?1:min(1,dt*14));f.a+=dif(b+PI,f.a)*min(1,dt*16)}f.z=1.05+.06*sin(t*7+s*3);f.p=u>.6&&u<1?.06*sin(t*60):0;f.bri=u>.75&&u<1?.3:0}
    if(w<1)return false;
    if(tt<AV){raya(cx-cos(a)*LG,cy-sin(a)*LG,a,LG*2*sua(0,.25,u),1.15);if(u>.5)zona(cx,cy,1.15,(u-.5)*2);return false}
    if(ci<1){for(const s of[-1,1])ya({tipo:F.ESTELA,c:O2,x:cx+cos(a)*s*(l+.7),y:cy+sin(a)*s*(l+.7),z:1,w:2,h:.6,r:giro(a),u:.2});return false}
    if(!k){k=1;so('z_golpe');so('z_metal');so('z_estrella');tiembla(.5);es.onda(.9);flash(cx,cy,1,2.8,O2);aro(cx,cy,1.6,O1,.4);pon({tipo:F.HAZ,c:O2,x:cx,y:cy,z:.9,w:hip(cos(a)*LG*2,sin(a)*LG*2*EY),h:.9,h1:.02,r:Math.atan2(sin(a)*EY,cos(a)),d:.3});chis(cx,cy,1,12,[O1,O2,BLA],6);hiere(e,rG(e,0.84),(m,n)=>{const dx=m-cx,dy=n-cy;return hip(dx,dy)<1.15||Math.abs(dx*cos(a)+dy*sin(a))<LG&&Math.abs(-dx*sin(a)+dy*cos(a))<.56});for(const s of[-1,1])for(const d of[-.22,.22])V.push([cx,cy,a+s*PI/2+d,0])}
    for(let i=V.length-1;i>=0;i--){const s=V[i];s[3]+=dt;s[0]+=cos(s[2])*7*dt;s[1]+=sin(s[2])*7*dt;const[x,y,g,d]=s;if(d>.7||X.pared(x,y)){V.splice(i,1);continue}ya({tipo:F.LANZA,c:O1,x,y,z:.8,w:.8,h:.36,r:giro(g),u:.2});ya({tipo:F.ESTELA,c:O2,x:x-cos(g)*.4,y:y-sin(g)*.4,z:.8,w:.9,h:.18,r:giro(g),u:.3});if(hiere(e,rL(e,0.36),(m,n)=>lejos(m,n,x,y)<.40))V.splice(i,1)}
    if(tt<AV+CI+PA)return false;if(++v<N){t=0;k=0;a+=PI/2+(R()-.5)*1.1;so('z_soplo');actor(e,v%2?'g_slash_3':'m_1h_magic_at_02',{T:AV,ent:.15,hasta:AV+.3});return false}if(V.length)return false;e.cd=max(e.cd,1.2);return fin()}) };
  J('s_1',bas(2.9,[['h_at_horizontal','filo'],['h_at_downward','piso'],['h_at_backhand','filo']],O1,O2),4.8,[{n:'juramento',f:juramento},{n:'mitades',f:mitades}]); }

 // ===== Vrimar, el Aliento Blanco: cuando sopla, no queda nada de pie
 { const V1=[.42,.82,1],V2=[.90,.98,1],HI={c:V1,d:V2};
  // ventisca: levanta pilares de hielo y sopla; solo detras de uno se aguanta el viento
  const ventisca=(e,p,fa)=>{ empieza(e);const T=.7,AV=1.25-.08*fa,SO=1.35,NV=2+(fa>0?1:0),q=yo(),P=[],b0=R()*6.28,NP=4;let t=0,v=0,a=R()*6.28,td=0,k=0;for(let i=0;i<NP;i++){const b=b0+i/NP*6.283,l=1.5+R()*.8,[x,y]=libre(q.x+cos(b)*l,q.y+sin(b)*l*.95,q.x,q.y);P.push({x,y,f:null})}e.a=mira(e);so('z_cristal');actor(e,'h_at_downward',{T,ent:.15,hasta:T+.3});const es=escena({x:q.x,y:q.y,A:10,modo:0,col:V1,dur:T+(AV+SO)*NV+.8,en:.6,sal:.7,noche:.45,luz:.2,prio:1});
   const tras=(m,n)=>P.some(s=>{if(s.ro)return false;const dx=m-s.x,dy=n-s.y,f=dx*cos(a)+dy*sin(a);return f>.1&&f<2.7&&Math.abs(-dx*sin(a)+dy*cos(a))<.68});
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{P.forEach(s=>s.f&&(s.f.fin=1));e.meta=null;acaba(e);return true};if(!vale(e))return fin();
    if(t<T){P.forEach(s=>zona(s.x,s.y,.6,t/T,[.4,.8,1]));return false}
    if(!k){k=1;tiembla(.5);so('z_golpe');so('z_roca');P.forEach(s=>{s.f=figura('cristal',{fijo:1,x:s.x,y:s.y,z:-1.6,s:1.35,...HI,a:R()*6,t:30,con:.03});polvo(s.x,s.y,8,2);cascotes(s.x,s.y,5,4,.22,V1)});e.t1=0;so('z_carga');actor(e,'n_taunt_battlecry',{T:AV*.8,ent:.2,hasta:AV+SO,quieto:1})}
    const tt=t-T-v*(AV+SO),u=tt/AV;P.forEach((s,i)=>{if(!s.f)return;s.f.z+=((s.ro?-1.9:0)-s.f.z)*min(1,dt*(s.ro?5:16));s.f.gi=tt>AV?.03*sin(t*50+i):0});
    const V=P.filter(s=>!s.ro),mj=V.map(s=>[s.x+cos(a)*1.15,s.y+sin(a)*1.15]).filter(c=>!X.pared(c[0],c[1])).sort((A,B)=>lejos(A[0],A[1],o.x,o.y)-lejos(B[0],B[1],o.x,o.y))[0];
    if(u<1){for(const s of V)raya(s.x+cos(a)*.2,s.y+sin(a)*.2,a,2.5*min(1,u*3),1.35,SEG);e.meta=mj||null;for(let i=cuan(3,dt);i>0;i--){const s=(R()-.5)*11,l=-6+R()*3;pon({tipo:F.ESTELA,c:V2,x:o.x+cos(a)*l-sin(a)*s,y:o.y+sin(a)*l+cos(a)*s,z:.3+R()*1.5,vx:cos(a)*7,vy:sin(a)*7,w:1.1,w1:1.8,h:.10,h1:.02,r:giro(a),d:.6})}const m={x:e.x,y:e.y,z:(e.D.alto||2)*.86};ya({tipo:F.DESTELLO,c:V1,...m,w:.5+2*u,u:.15});for(let i=cuan(2,dt);i>0;i--){const g=R()*6.28;pon({tipo:F.COPO,c:V2,x:m.x+cos(g)*1.6,y:m.y+sin(g)*1.2,z:m.z,vx:-cos(g)*3,vy:-sin(g)*2.4,w:.3,d:.45})}return false}
    const w=tt-AV;if(w<dt*1.5){so('jefe');so('z_soplo');tiembla(.5);es.onda(1.1);td=.12}tiembla(.10);const ta=tras(o.x,o.y);e.meta=mj||null;for(const s of V)raya(s.x+cos(a)*.2,s.y+sin(a)*.2,a,2.5,1.35,SEG);
    for(let i=cuan(11,dt);i>0;i--){const s=(R()-.5)*13,l=-7+R()*9,x=o.x+cos(a)*l-sin(a)*s,y=o.y+sin(a)*l+cos(a)*s;if(tras(x,y))continue;const h=i%3===0;pon({tipo:h?F.HUMO:F.ESTELA,c:h?[.80,.90,1]:R()<.4?V1:V2,x,y,z:.2+R()*1.7,vx:cos(a)*(15+R()*6),vy:sin(a)*(15+R()*6),w:h?1.2:1.9,w1:h?2.4:2.8,h:h?1.1:.16,h1:h?2:.03,r:h?R()*6:giro(a),d:.45})}
    if((t*3|0)!==((t-dt)*3|0))so('z_soplo');if(!ta){mueve(o,a,(2.1+.3*fa)*dt);if((td-=dt)<=0&&hiere(e,rL(e,.6),(m,n)=>!tras(m,n),{fr:.5}))td=.45}else td=max(td,.18);
    if(w<SO)return false;v++;a+=PI*.5+R()*PI;td=.2;if(v<NV){const s=V[(R()*V.length)|0];if(s&&V.length>2){s.ro=1;so('z_cristal');cascotes(s.x,s.y,8,5,.25,V1);chis(s.x,s.y,.8,8,[V1,V2],5)}so('z_carga');actor(e,'n_taunt_battlecry',{T:AV*.8,ent:.2,hasta:AV+SO,quieto:1});return false}
    P.forEach(s=>{if(!s.ro){cascotes(s.x,s.y,6,4,.24,V1);chis(s.x,s.y,.8,6,[V1,V2],4)}});so('z_cristal');e.cd=max(e.cd,1.4);return fin()}) };
  // hielofino: el piso se vuelve hielo delgado y se rompe por donde vas pisando
  const hielofino=(e,p,fa)=>{ empieza(e);const T=.75,D=4.6+.4*fa,RT=.85-.06*fa,RA=6.6,q=yo(),cx=q.x,cy=q.y,H=[];let t=0,k=0,ux=q.x,uy=q.y,ut=0,td=0,g0=R()*6.28,se=R()<.5?1:-1;e.a=mira(e);so('z_carga');actor(e,'c_jump_at',{T,ent:.15,hasta:T+.4});const es=escena({x:cx,y:cy,A:10,modo:0,col:V1,dur:T+D+1.2,en:.6,sal:.7,noche:.35,luz:.3,prio:1});const GR=[...Array(9)].map((_,i)=>[i/9*6.283+R()*.4,2+R()*3.5,R()]);
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{e.meta=null;acaba(e);return true};if(!vale(e))return fin();
    const u=min(1,t/T),sa=max(0,min(1,(T+D+1-t)/.6));ya({tipo:F.RANGO,c:[.35*sa,.70*sa,1*sa],x:cx,y:cy,z:.045,w:RA*2*u,h:RA*2*EY*u,u:.03});if(t<T)return false;
    if(!k){k=1;so('z_golpe');so('z_cristal');tiembla(.6);es.onda(1.2);aro(cx,cy,RA,V1,.6);grietas(e.x,e.y,2.4,12,V1);for(let i=0;i<16;i++){const g=R()*6.28,l=R()*RA;pon({tipo:F.COPO,c:V2,x:cx+cos(g)*l,y:cy+sin(g)*l,z:.1,vz:1.5+R(),w:.35,d:.9})}actor(e,'n_taunt_chest_thump',{T:.6,ent:.2,hasta:D*.6,quieto:1})}
    for(const[g,l,f]of GR)linea(cx+cos(g)*l*.3,cy+sin(g)*l*.3,cx+cos(g+.25*f)*l,cy+sin(g+.25*f)*l,.05,.05,[.55*sa,.80*sa,1*sa],.2);
    const w=t-T;if(w<D){ut+=dt;if((lejos(o.x,o.y,ux,uy)>.62||ut>.42)&&lejos(o.x,o.y,cx,cy)<RA+2){H.push({x:o.x,y:o.y,t:0});ux=o.x;uy=o.y;ut=0}}
    for(let i=H.length-1;i>=0;i--){const h=H[i];h.t+=dt;if(h.t<RT){const f=h.t/RT;zona(h.x,h.y,.78,f);for(let j=0;j<3;j++){const g=h.x*7+j*2.1;linea(h.x,h.y,h.x+cos(g)*.7*f,h.y+sin(g)*.6*f,.055,.07,V2,.2)}continue}
     if(!h.k){h.k=1;so(i%2?'z_cristal':'z_puno');flash(h.x,h.y,.2,1.2,V1);cascotes(h.x,h.y,4,3.6,.2,V2);chis(h.x,h.y,.2,4,[V1,V2],4);hiere(e,rG(e,0.48),(m,n)=>lejos(m,n,h.x,h.y)<.80,{fr:.35})}
     const f=min(1,(RT+1.7-h.t)/.4);if(f<=0){H.splice(i,1);continue}ya({tipo:F.SOMBRA,c:[0,.02,.08],x:h.x,y:h.y,z:.05,w:1.6*f,h:1.6*EY*f,u:.85});ya({tipo:F.ANILLO,c:V1,x:h.x,y:h.y,z:.052,w:1.55*f,h:1.55*EY*f,u:.2})}
    if((td-=dt)<=0&&hiere(e,rL(e,0.31),(m,n)=>H.some(h=>h.k&&h.t<RT+1.4&&h.t>RT+.15&&lejos(m,n,h.x,h.y)<.62),{fr:.35}))td=.5;
    {const g=Math.atan2(o.y-cy,o.x-cx),l=2.7;let n=g+se*.75;if(X.pared(cx+cos(n)*l,cy+sin(n)*l)){se=-se;n=g+se*.75}e.meta=globalThis.SIMU?null:[cx+cos(n)*l,cy+sin(n)*l]}
    if(w<D||H.some(h=>!h.k))return false;if(w<D+.5)return false;so('z_cristal');e.cd=max(e.cd,1.3);return fin()}) };
  J('s_3',bas(3.1,[['c_punch','piso'],['c_swiping','der'],['h_at_downward','piso']],V1,V2),4.9,[{n:'ventisca',f:ventisca},{n:'hielofino',f:hielofino}]); }

 // ===== Nhar, el que Cierra las Puertas: detras de el no hay nada, y no piensa dejar pasar a nadie
 { const N1=[.72,.35,1],N2=[.93,.80,1],BR=[.42,.30,.16],HI=[.20,.18,.24];
  // cierra: muros de puertas vienen de lados contrarios; cada uno trae una sola abierta
  const cierra=(e,p,fa)=>{ empieza(e);const T=.9,VE=2.5+.22*fa,DI=5.2,HU=.92,q=yo(),cx=q.x,cy=q.y,a0=R()*PI,M=[],NM=2+(fa>0?1:0)+(fa>1?1:0);let t=0,k=0;for(let i=0;i<NM;i++)M.push({a:a0+(i%2?PI:0)+(i>1?PI/2:0),h:(i%2?-1:1)*(.7+R()*1.7)*(i>1?-1:1),e:(i>>1)*1.6,s:-DI,f:null,g:[]});e.a=mira(e);so('z_campana');actor(e,'m_2h_magic_area_at_02',{T,ent:.2,hasta:T+.6,quieto:1});const es=escena({x:cx,y:cy,A:10,modo:0,col:N1,dur:T+2*DI/VE+(NM>2?1.6:0)+.7,en:.7,sal:.6,noche:.6,luz:.2,prio:1});
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{M.forEach(m=>[m.f,...m.g].forEach(f=>f&&(f.fin=1)));e.meta=null;acaba(e);return true};if(!vale(e))return fin();let vi=0,sig=null;
    for(const m of M){const tm=t-m.e;if(tm<0){vi=1;continue}const c=cos(m.a),s=sin(m.a),PT=(f,l)=>[cx+c*f-s*l,cy+s*f+c*l],su=min(1,tm/T);if(tm>T)m.s+=VE*dt;if(m.s>DI){if(m.f&&!m.fi){m.fi=1;m.f.fin=1;m.g.forEach(f=>f&&(f.fin=1));so('z_metal')}continue}vi=1;
     const al=sua(0,.8,su)*min(1,(DI-m.s)/.6);for(let n=0;n<4;n++){const l=m.h+(n<2?1:-1)*(HU+1.18+(n%2)*2.34),C=PT(m.s,l),f=m.g[n]??=figura('muro',{fijo:1,x:C[0],y:C[1],z:-2,s:1,c:[.26,.17,.38],d:[.62,.34,.95],a:m.a,t:30,con:.03});if(f){f.x=C[0];f.y=C[1];f.z=-2*(1-al);f.s=X.pared(C[0],C[1])?.01:1}if(R()<.15)pon({tipo:F.HUMO,c:[.40,.36,.46],x:C[0],y:C[1]+(R()-.5)*2,z:.05,vz:.5,w:.4,w1:1,d:.5})}
     {const A=PT(m.s,m.h-HU),B=PT(m.s,m.h+HU),C=PT(m.s,m.h);if(!m.f)m.f=figura('puerta',{fijo:1,x:C[0],y:C[1],z:-2.4,s:1.15,c:SEG,d:[.85,1,.9],b:BR,a:m.a,t:30,con:.03});if(m.f){m.f.x=C[0];m.f.y=C[1];m.f.z=-2.4*(1-al)}linea(A[0],A[1],B[0],B[1],.06,.22,SEG,.25);
      const D=PT(m.s+1.3,m.h);raya(C[0],C[1],m.a,min(2.2,DI-m.s),HU*1.7,SEG)}
     if(tm<T){for(const l of[-3.6,-1.2,1.2,3.6])if(Math.abs(l-m.h)>1.1){const A=PT(m.s,l);raya(A[0],A[1],m.a,2.2*su,1.1)}}
     const f=(o.x-cx)*c+(o.y-cy)*s,la=-(o.x-cx)*s+(o.y-cy)*c;if(f>m.s-.2&&Math.abs(la-m.h)<HU+5){const ta=(f-m.s);if(!sig||ta<sig[0])sig=[ta,PT(max(m.s+.7,f-.3),m.h)]}
     if(!m.k&&tm>T&&hiere(e,rG(e,1.05),(x,y)=>{const F_=(x-cx)*c+(y-cy)*s,L_=-(x-cx)*s+(y-cy)*c;return Math.abs(F_-m.s)<.40&&Math.abs(L_-m.h)<HU+4.7&&Math.abs(L_-m.h)>HU-.12})){m.k=1;so('z_golpe');so('z_metal');tiembla(.5);flash(o.x,o.y,1,2.6,N1);mueve(o,m.a,.6)}}
    e.meta=sig?sig[1]:null;if(!k&&t>T){k=1;so('jefe');so('z_roca');tiembla(.4)}if(t>T&&(t*3|0)!==((t-dt)*3|0)){so('z_roca');tiembla(.12)}
    if(vi)return false;e.cd=max(e.cd,1.3);return fin()}) };
  // llaves: clava sus llaves en el piso y las gira; cada vuelta cierra dos esquinas
  const llaves=(e,p,fa)=>{ empieza(e);const T=.4,N=4+fa,E=.52,AV=.95-.05*fa,GI=.30,RA=3.1,W=PI/4,L=[];let t=0,n=0;e.a=mira(e);so('z_metal');const es=escena({x:e.x,y:e.y,A:9,modo:0,col:N1,dur:T+N*E+AV+GI+1,en:.5,sal:.6,noche:.55,luz:.2,prio:1});
   pend(dt=>{t+=dt;const o=yo(),fin=()=>{L.forEach(s=>s.f&&(s.f.fin=1));acaba(e);return true};if(!vale(e))return fin();
    while(n<N&&t>T+n*E){const b=R()*6.28,l=n%2?1.1+R()*.8:.35+R()*.4,[x,y]=libre(o.x+cos(b)*l,o.y+sin(b)*l,o.x,o.y),a=R()*PI;n++;L.push({x,y,a,t:0,f:figura('llave',{fijo:1,x,y,z:6,s:1.15,c:N1,d:N2,b:[.62,.44,.20],a,t:30,con:.03})});e.a=mira(e);actor(e,n%2?'m_1h_magic_at_02':'h_at_downward',{T:.22,ent:.08,hasta:.55});so('z_soplo')}
    let viv=n<N;for(const s of L){if(s.fi)continue;viv=1;s.t+=dt;const u=min(1,s.t/AV),g=max(0,min(1,(s.t-AV)/GI)),an=s.a+PI/2*sua(0,1,g);if(s.f){s.f.z=max(0,6*(1-Math.pow(min(1,s.t/.28),2)));s.f.a=an;s.f.bri=u>.75&&g===0?.3:0}if(s.t>.28&&!s.c){s.c=1;so('z_metal');tiembla(.2);polvo(s.x,s.y,6,1.6);aro(s.x,s.y,1,N1,.3)}
     if(g===0){for(const o_ of[0,PI])abanico(s.x,s.y,s.a+PI/4+o_,W-.04,RA*sua(0,.35,u));for(const o_ of[0,PI])linea(s.x,s.y,s.x+cos(s.a+o_)*RA*u,s.y+sin(s.a+o_)*RA*u,.08,.12,N1,.2);continue}
     for(const o_ of[0,PI])for(const[h,co,z]of[[.7,N1,.5],[.25,N2,.55]])linea(s.x,s.y,s.x+cos(an+o_)*RA,s.y+sin(an+o_)*RA,z,h,co,.2);
     if(!s.k&&g>=.5){s.k=1;so('z_golpe');so('z_cadena');tiembla(.35);es.onda(.6);chis(s.x,s.y,.6,8,[N1,N2],5);for(let i=0;i<8;i++){const o_=i%2?PI:0,l=.8+R()*(RA-.8),b=s.a+R()*PI/2+o_;pon({tipo:F.CHISPA,c:i%3?N1:N2,x:s.x+cos(b)*l,y:s.y+sin(b)*l,z:.4,vx:-sin(b)*4,vy:cos(b)*4,vz:1.5,w:.3,d:.45})}hiere(e,rG(e,.88),(m,q)=>{const d=lejos(m,q,s.x,s.y);if(d>RA)return false;const b=Math.atan2(q-s.y,m-s.x);return d<.35||[0,PI].some(o_=>Math.abs(dif(b,s.a+PI/4+o_))<W)})}
     if(g>=1){s.fi=1;if(s.f)s.f.fin=1;flash(s.x,s.y,.8,1.6,N1)}}
    if(viv)return false;so('z_campana');e.cd=max(e.cd,1.2);return fin()}) };
  J('s_4',bas(3.0,[['h_at_backhand','izq'],['h_at_downward','piso'],['h_at_horizontal','der']],N1,N2),4.7,[{n:'cierra',f:cierra},{n:'llaves',f:llaves}]); }
 firmas10(G); firmas11(G); firmas12(G); firmas13(G); firmas14(G); firmas15(G);
 // Cindra ya tenia lo suyo: aliento, vuelo, corazon y cola de dragon
 { const C1=[1,.42,.10],C2=[1,.82,.35],GE=[['m_2h_magic_at_01',{T:1.0,ent:.2,hasta:2.7,quieto:1}],['c_jump_at',{T:.6,ent:.1,hasta:1.0}],['g_power_up',{T:1.0,g:1,ent:.2,hasta:3.4,quieto:1}],['h_at_360_low',{T:.75,ent:.12,hasta:1.3}]];
  JA.s_2={...bas(2.9,[['c_swiping','der'],['h_at_downward','piso'],['h_at_backhand','izq']],C1,C2),cada:5,L:JA.dragon.L.map((o,i)=>({...o,n:['aliento','vuelo','corazon','cola'][i],f:(e,p,fa)=>{o.f(e,p,fa);actor(e,GE[i][0],GE[i][1])}}))}; }
}
