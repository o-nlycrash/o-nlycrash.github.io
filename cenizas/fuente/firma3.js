// Ataques de firma, tercera tanda: Gorrak, Barbacoral, el Corazon de Cristal y Malachar.
import {F,ponJ as pon,ya} from './fx.js'; import {firmas4} from './firma4.js'; import {figura,brota} from './figuras.js';
export function firmas3(G){ const {JA,K,U,hiere,empieza,acaba,zona,raya,tope,vale,yo,rG,rL,mira,lejos,so,mano,gol,bas,J,actor,R,PI,hip,cos,sin,min,max,sua,dif,EY,BLA,SEG,pend,tiembla}=G,{X,giro}=K,{escena,aro,polvo,flash,grietas,chis,cascotes}=U;
 const linea=(x0,y0,x1,y1,z,h,c,u=.2)=>ya({tipo:F.HAZ,c,x:(x0+x1)/2,y:(y0+y1)/2,z,w:hip(x1-x0,(y1-y0)*EY),h,r:Math.atan2((y1-y0)*EY,x1-x0),u});

 const cerco=(x,y,rx,ry,c)=>{for(let i=0;i<30;i++){const a=i/30*6.283,b=(i+1)/30*6.283;linea(x+cos(a)*rx,y+sin(a)*ry,x+cos(b)*rx,y+sin(b)*ry,.07,.13,c,.25)}};
 // ===== Gorrak, señor del foso
 { const G1=[1,.28,.14],G2=[1,.72,.42],ES={c:[.70,.60,.46],d:G1,b:[.56,.47,.36]};
  // foso: levanta un corral de estacas alrededor de los dos y lo va cerrando mientras pelea
  const foso=(e,p,fa)=>{ empieza(e);const T=.95,D=5.6,N=X.movilV?14:24,q=yo(),cx=(e.x+q.x)/2,cy=(e.y+q.y)/2,r0=4.7,r1=2.9-.2*fa,S=[];let t=0,k=0,td=0,s=0;e.a=mira(e);so('jefe');actor(e,'h_at_downward',{T});
   pend(dt=>{t+=dt;if(t<T){if(!vale(e)){acaba(e);return true}for(let i=0;i<N;i++){const b=i/N*6.283;if(i/N<t/T*1.1)ya({tipo:F.RANGO,c:G1,x:cx+cos(b)*r0,y:cy+sin(b)*r0*.85,z:.05,w:.8,h:.6,u:.2})}return false}
    if(!k){k=1;tiembla(.6);so('z_golpe');so('z_roca');for(let i=0;i<N;i++){const b=i/N*6.283;S.push(figura('pico',{fijo:1,x:cx+cos(b)*r0,y:cy+sin(b)*r0*.85,z:-1.6,s:.95+R()*.35,...ES,a:b,t:D+2}));polvo(cx+cos(b)*r0,cy+sin(b)*r0*.85,2,1.4)}const m=mano(e,'manD');gol(m.x,m.y,1.1,G1,G2,.6)}
    const u=t-T,r=r0+(r1-r0)*sua(.6,D-1,u),z=u<.22?-1.6*(1-u/.22):u>D-.35?-1.8*(u-D+.35)/.35:0;if(!s&&u>.75){s=1;acaba(e);e.cd=.35}e.foso={x:cx,y:cy,r};
    S.forEach((f,i)=>{if(!f)return;const b=i/N*6.283;f.x=cx+cos(b)*r;f.y=cy+sin(b)*r*.85;f.z=z+Math.abs(sin(u*9+i))*.05;f.p=.10*sin(u*11+i*2);if(R()<.03)pon({tipo:F.HUMO,c:[.42,.34,.28],x:f.x,y:f.y,z:.1,vz:.4,w:.4,w1:.9,d:.5})});cerco(cx,cy,r-.42,(r-.42)*.85,G1);
    if((td-=dt)<=0&&u>.3&&u<D-.4&&hiere(e,rL(e,.6),(m,s)=>Math.abs(hip(m-cx,(s-cy)/.85)-r)<.42)){td=.7;so('z_tajo')}
    if(u<D&&e.vivo&&!e.fuera)return false;e.foso=null;S.forEach(f=>f&&(f.fin=1));if(!s)acaba(e);return true}) };
  // toro: corre a ciegas en linea recta; si lo haces chocar queda aturdido y es tu turno
  const toro=(e,p,fa)=>{ empieza(e);const T=.95,V=11.5+fa;let t=0,k=0,a=mira(e),L=8,l=0,cho=0,pg=0;e.a=a;so('jefe');actor(e,'n_taunt_battlecry',{T:T*.9,hasta:T,ent:.12});
   const mide=()=>{L=tope(e.x,e.y,a,8.5);cho=L<8.2;const f=e.foso;if(f)for(let d=.3;d<L;d+=.2)if(hip(e.x+cos(a)*d-f.x,(e.y+sin(a)*d-f.y)/.85)>f.r-1.0&&d>1){L=d;cho=1;break}};mide();
   pend(dt=>{t+=dt;const fin=()=>{e.corre_=0;e.nomira=0;acaba(e);return true};if(k<2&&(!e.vivo||e.fuera||k===0&&e.st>0))return fin();
    if(k===0){if(t<T*.7){a+=dif(mira(e),a)*min(1,dt*6);e.a=a;mide()}raya(e.x,e.y,a,L+.4,1.7);if(R()<.6)polvo(e.x-cos(a)*.5,e.y-sin(a)*.5,1,1.6);const c=e.bocaP||{x:e.x+cos(a)*.6,y:e.y+sin(a)*.6,z:2};if(R()<.4)pon({tipo:F.HUMO,c:[.8,.75,.72],x:c.x,y:c.y,z:c.z,vx:cos(a)*2,vy:sin(a)*2,w:.25,w1:.6,d:.3});if(t<T)return false;k=1;e.nomira=1;so('z_soplo');return false}
    if(k===1){const s=min(L-l,V*dt);l+=s;e.x+=cos(a)*s;e.y+=sin(a)*s;e.corre_=1;e.a=a;pg+=dt;if(pg>.11){pg=0;tiembla(.12);polvo(e.x-cos(a)*.7,e.y-sin(a)*.7,4,1.8);cascotes(e.x,e.y,2,3,.18,[.6,.5,.42])}for(const s2 of[1,-1])pon({tipo:F.ESTELA,c:G1,x:e.x-sin(a)*.6*s2-cos(a),y:e.y+cos(a)*.6*s2-sin(a),z:1.1,w:1.9,w1:.4,h:.14,h1:.02,r:giro(a),d:.22});if(!e.tg&&hiere(e,rG(e,1.15),(m,s)=>lejos(m,s,e.x,e.y)<1.15)){e.tg=1;so('z_puno');flash(e.x+cos(a),e.y+sin(a),1,2.6,G2)}if(l<L-.02)return false;e.tg=0;e.corre_=0;k=2;t=0;if(!cho){polvo(e.x,e.y,10,2.5);return fin()}const x=e.x+cos(a)*.8,y=e.y+sin(a)*.8;gol(x,y,1.3,[.8,.62,.45],G2,1.1);so('z_golpe');so('z_roca');hiere(e,rL(e,.7),(m,s)=>lejos(m,s,x,y)<1.4);actor(e,'m_react_death_backward',{T:.35,g:.3,hasta:.75,sal:.9,ent:.08});return false}
    const z=(e.D.alto||2)*1.0;for(let i=0;i<4;i++){const b=t*5+i*1.57;ya({tipo:F.DESTELLO,c:[1,.85,.3],x:e.x+cos(b)*.6,y:e.y+sin(b)*.35,z,w:.45,u:.15})}if(t<1.7&&e.vivo)return false;return fin()}) };
  J('c8',bas(2.5,[['h_at_downward','piso'],['h_at_horizontal','der'],['h_at_backhand','izq']],G1,G2),4.4,[{n:'foso',f:foso},{n:'toro',f:toro,si:(e,p,l)=>l>1.5}]); }

 // ===== Capitan Barbacoral
 { const B1=[.25,.90,.85],B2=[.85,1,.95],FU=[1,.58,.18],HI={c:[.30,.62,.60],d:B1,b:[.22,.30,.32]};
  // andanada: su barco hundido dispara desde la niebla; las balas caen en filas y siempre queda un hueco
  const andanada=(e,p,fa)=>{ empieza(e);const T=.8,q=yo(),a=mira(e),nx=-sin(a),ny=cos(a),lado=R()<.5?1:-1,F_=4+fa,n=5,sp=1.75;let t=0,k=0;e.a=a;so('jefe');actor(e,'e_slash_3',{T});const ox=e.x+cos(a)*1.5,oy=e.y+sin(a)*1.5;
   const es=escena({x:q.x,y:q.y,A:7,modo:0,col:B1,dur:T+F_*.5+1.6,en:.5,sal:.7,noche:.45,luz:.15,prio:1});
   pend(dt=>{t+=dt;if(!vale(e)&&t<T){acaba(e);return true}
    if(t<T){const m=mano(e,'manD');ya({tipo:F.DESTELLO,c:FU,x:m.x,y:m.y,z:m.z,w:.6+t,u:.15});return false}
    while(k<F_&&t>T+k*.5){const j=k++,hu=(R()*n)|0;so('z_golpe');for(let i=0;i<n;i++){if(i===hu)continue;const s=(i-(n-1)/2+(j%2?.5:0))*sp,x=ox+cos(a)*j*1.75+nx*s,y=oy+sin(a)*j*1.75+ny*s;if(X.pared(x,y))continue;const e0=i*.05,W=.95;let u=-e0,f=null;const bx=x+nx*lado*10,by=y+ny*lado*10;
      pend(d=>{u+=d;if(u<0)return false;if(u<W){zona(x,y,.95,u/W);const w=max(0,(u-.35)/(W-.35));if(w>0){if(!f){f=figura('bala',{fijo:1,x:bx,y:by,z:3,s:.95,c:FU,d:B1,a:0,t:3})}const px=bx+(x-bx)*w,py=by+(y-by)*w,pz=2.5*(1-w)+3.2*4*w*(1-w)+.3;if(f){f.x=px;f.y=py;f.z=pz;f.p=u*9}pon({tipo:F.HUMO,c:[.50,.56,.56],x:px,y:py,z:pz,w:.35,w1:.9,d:.4});pon({tipo:F.CHISPA,c:FU,x:px,y:py,z:pz,w:.2,d:.25})}return false}
       if(f)f.fin=1;so('z_llama');so('z_puno');tiembla(.22);flash(x,y,.5,2.6,FU);aro(x,y,1.3,FU,.3);pon({tipo:F.COLUMNA,c:B1,x,y,z:.1,w:.9,h:1.9,h1:2.6,d:.4});polvo(x,y,5,2);chis(x,y,.4,8,[FU,B1],6);grietas(x,y,1,5,FU);if(e.vivo)hiere(e,rL(e,.85),(m,s)=>lejos(m,s,x,y)<.95);return true})}}
    if(t<T+F_*.5+.3)return false;acaba(e);e.cd=max(e.cd,1.3);return true}) };
  // ancla: la hace girar con la cadena, cada vuelta mas lejos, y al final la clava donde estes
  const ancla=(e,p,fa)=>{ empieza(e);const T=.75,V=2+(fa?.5:0),W=5.6,D=V*6.283/W;let t=0,k=0,b0=mira(e)-1.2,b=b0,r=1,f=null,td=0,tx,ty,q=0,x=e.x,y=e.y;e.a=mira(e);so('z_cadena');actor(e,'g_high_spin_at',{T:T,hasta:1.4}); 
   const cadena=(x0,y0,z0,x1,y1,z1,c=.12)=>{const l=hip(x1-x0,y1-y0),n=max(3,min(16,l/.32|0));for(let i=0;i<=n;i++){const w=i/n;ya({tipo:F.PIEDRA,c:i%2?[.46,.54,.54]:[.30,.38,.38],x:x0+(x1-x0)*w,y:y0+(y1-y0)*w,z:z0+(z1-z0)*w-sin(w*PI)*c,w:.24,h:.24,u:.1})}};
   pend(dt=>{t+=dt;const fin=()=>{acaba(e);if(f)f.fin=1;return true};if(!vale(e)&&k<2)return fin();const m=mano(e,'manD');
    if(!f)f=figura('ancla',{fijo:1,x,y,z:0,s:1.15,...HI,a:b,p:-PI/2,t:12});
    if(k===0){const w=min(1,t/T);r=.8+1.4*w;b=b0;cerco(e.x,e.y,5.2*w,4.7*w,[1,.25,.15]);if(t>=T){k=1;t=0;so('z_soplo');actor(e,'h_at_360_high',{T:D*.5,ent:.1,hasta:D})}}
    else if(k===1){const w=t/D;b=b0+t*W;r=2.2+2.4*sua(0,1,w);e.a=b;if(((t*W/3.14)|0)!==(((t-dt)*W/3.14)|0))so('z_soplo');cerco(e.x,e.y,5.2,4.7,[1,.25,.15]);for(let i=0;i<2;i++)pon({tipo:F.ESTELA,c:i?B2:B1,x,y,z:.9,w:1.6,w1:.3,h:.22,h1:.03,r:giro(b+PI/2),d:.26});if((td-=dt)<=0&&hiere(e,rG(e,.95),(u,v)=>{const l=hip(u-e.x,(v-e.y)/.9),g=Math.abs(dif(Math.atan2((v-e.y)/.9,u-e.x),b));return Math.abs(l-r)<.75&&g<.45})){td=.6;so('z_metal')}
     if(w>=1){k=2;t=0;const o=yo();tx=o.x;ty=o.y;e.a=mira(e);x=e.x+cos(b)*r;y=e.y+sin(b)*r*.9;q=[x,y];actor(e,'h_at_downward',{T:.75,ent:.1})}}
    if(k<2){x=e.x+cos(b)*r;y=e.y+sin(b)*r*.9;if(f){f.x=x;f.y=y;f.z=.95;f.a=b}cadena(m.x,m.y,m.z,x-cos(b)*.9,y-sin(b)*.9,.95);return false}
    if(k===2){const w=min(1,t/.75);zona(tx,ty,1.6,w);x=q[0]+(tx-q[0])*w;y=q[1]+(ty-q[1])*w;const z=.95*(1-w)+4.4*4*w*(1-w)*.7;if(f){f.x=x;f.y=y;f.z=z;f.p=-PI/2*(1-w);f.gi=w<1?t*9*(1-w):0}cadena(m.x,m.y,m.z,x,y,z+1,.5);if(w<1)return false;k=3;t=0;gol(tx,ty,1.6,B1,B2,1.1);so('z_metal');so('z_golpe');for(let i=0;i<8;i++){const g=i/8*6.283;pon({tipo:F.COLUMNA,c:B1,x:tx+cos(g)*1.2,y:ty+sin(g),z:.1,w:.8,h:1.8,h1:2.5,d:.45})}hiere(e,rG(e,1.15),(u,v)=>lejos(u,v,tx,ty)<1.65);return false}
    if(f){f.p=.12;f.gi=.1*sin(t*30)*max(0,1-t*3)}cadena(m.x,m.y,m.z,tx,ty,1.5,.5);if(t<.8)return false;e.cd=max(e.cd,1);return fin()}) };
  J('c78',bas(2.7,[['e_slash','filo'],['e_slash_4','filo'],['e_slash_2','filo']],B1,B2),4.6,[{n:'andanada',f:andanada},{n:'ancla',f:ancla}]); }

 // ===== Corazon de Cristal
 { const C1=[.95,.38,.85],C2=[.55,.80,1],AI=[[1,.35,.45],[1,.80,.30],[.35,1,.60],[.35,.75,1],[.85,.45,1]],CR={c:C1,d:C2,b:[.62,.42,.72]};
  // prisma: su pecho se abre en rayos de colores que giran como un faro; hay que girar con ellos
  const prisma=(e,p,fa)=>{ empieza(e);const T=1.0,D=3.6,n=3+fa,L=8.5,b0=mira(e)+PI/n;let t=0,b=b0,k=0,td=0,se=R()<.5?1:-1;e.a=mira(e);so('z_carga');actor(e,'c_flexing_muscles',{T,hasta:T+D,quieto:1,ent:.2});const ll=[];
   const es=escena({x:e.x,y:e.y,A:8,modo:0,col:C1,dur:T+D+.8,en:.6,sal:.7,noche:.5,luz:.2,prio:1});
   pend(dt=>{t+=dt;if(!vale(e)){acaba(e);return true}const z=(e.D.alto||2)*.55;
    if(t<T){const w=t/T;for(let i=0;i<n;i++){const g=b+i/n*6.283;raya(e.x+cos(g)*.8,e.y+sin(g)*.8,g,tope(e.x,e.y,g,L)*sua(0,.7,w),.7)}ya({tipo:F.DESTELLO,c:C1,x:e.x,y:e.y,z,w:1+3*w,u:.15});for(let i=0;i<2;i++){const g=R()*6.28;pon({tipo:F.CHISPA,c:AI[(R()*5)|0],x:e.x+cos(g)*2,y:e.y+sin(g)*1.6,z,vx:-cos(g)*5,vy:-sin(g)*4,w:.24,d:.35})}return false}
    if(!k){k=1;es.onda(1);so('z_estrella');so('z_cristal');tiembla(.4);flash(e.x,e.y,z,4,BLA)}
    const u=t-T,v=.95*min(1,u*1.6)*(u>D-.4?max(0,(D-u)/.4):1);b+=se*v*dt;const G_=u<D-.2?1:max(0,(D-u)/.2);
    for(let i=0;i<n;i++){const g=b+i/n*6.283,l=tope(e.x,e.y,g,L)+.3,x1=e.x+cos(g)*l,y1=e.y+sin(g)*l;ll[i]=[g,l];const bx=e.x+cos(g)*.35,by=e.y+sin(g)*.35;AI.forEach((c,j)=>{const s=(j-2)*.17;linea(bx-sin(g)*s*.5,by+cos(g)*s*.5,x1-sin(g)*s*1.5,y1+cos(g)*s*1.5,.8+j*.012,.15*G_,c.map(v=>v*.8),.3)});ya({tipo:F.DESTELLO,c:AI[(i*2)%5],x:x1,y:y1,z:.6,w:1.1+.4*sin(t*30),u:.15});if(R()<.5)pon({tipo:F.CHISPA,c:AI[(R()*5)|0],x:x1,y:y1,z:.6,vx:(R()-.5)*5-cos(g)*3,vy:(R()-.5)*5-sin(g)*3,vz:2,g:6,w:.24,d:.4});if(R()<.3)pon({tipo:F.QUEMA,c:C1,x:x1-cos(g)*R()*l*.8,y:y1-sin(g)*R()*l*.8,z:.04,w:.6,h:.45,d:.7})}
    if((t*6|0)!==((t-dt)*6|0))so('z_soplo');if((td-=dt)<=0&&hiere(e,rL(e,.65),(m,s)=>ll.some(([g,l])=>{const x=m-e.x,y=s-e.y,f=x*cos(g)+y*sin(g);return f>.3&&f<l&&Math.abs(-x*sin(g)+y*cos(g))<.42})))td=.5;
    if(u<D)return false;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  // resonancia: siembra cristales donde pisas, los une con luz y revientan uno tras otro
  const resuena=(e,p,fa)=>{ empieza(e);const T=.55,N=6+2*fa,P=[],E=.36;let t=0,k=0,j=0;e.a=mira(e);so('z_cristal');actor(e,'h_at_downward',{T,ent:.12});const fz=T+N*E+.7;
   pend(dt=>{t+=dt;const vv=e.vivo&&!e.fuera;if(!vv){P.forEach(o=>o.f&&(o.f.fin=1));acaba(e);return true}
    while(k<N&&t>T+k*E){const o=yo();let x=o.x+(R()-.5)*.5,y=o.y+(R()-.5)*.5;if(P.some(q=>q&&lejos(q.x,q.y,x,y)<.8)){const g=R()*6.28;x+=cos(g)*1.3;y+=sin(g)*1.3}k++;if(X.pared(x,y))continue;so('z_cristal');polvo(x,y,3,1);P.push({x,y,f:figura('cristal',{fijo:1,x,y,z:-.6,s:.75+R()*.2,...CR,a:R()*6,t:9}),t0:t})}
    if(k===2&&!e.rz){e.rz=1;actor(e,'c_flexing_muscles',{T:1,hasta:N*E+1.2,ent:.2,quieto:1})}
    P.forEach((o,i)=>{if(o.x_)return;const w=t-o.t0;if(o.f){o.f.z=-.6*max(0,1-w*6);const la=max(0,sin(t*(6+i)))*.25;o.f.bri=la+(t>fz-.6&&(t*16|0)%2?.4:0)}const n=P[i+1];if(n&&!n.x_){linea(o.x,o.y,n.x,n.y,.75,.16+.08*sin(t*20+i),C1,.25);linea(o.x,o.y,n.x,n.y,.76,.06,BLA,.2)}if(t>fz+i*.16-.8)zona(o.x,o.y,1.35,min(1,max(0,(t-(fz+i*.16)+.8)/.8)))});
    if(t<fz)return false;e.rz=0;while(j<P.length&&t>fz+j*.16){const o=P[j++];o.x_=1;if(o.f)o.f.fin=1;so('z_cristal');so('z_estrella');tiembla(.3);flash(o.x,o.y,.8,3,C2);aro(o.x,o.y,1.6,C1,.35);chis(o.x,o.y,.7,8,AI,6);grietas(o.x,o.y,1.2,6,C1);for(let i=0;i<8;i++){const g=i/8*6.283+R()*.3;pon({tipo:F.HIELO,c:i%2?C1:C2,x:o.x+cos(g)*.4,y:o.y+sin(g)*.4,z:.7,vx:cos(g)*8,vy:sin(g)*7,vz:.6,g:2,w:.75,h:.34,w1:.4,h1:.18,r:giro(g),d:.38})}hiere(e,rL(e,.85),(m,s)=>lejos(m,s,o.x,o.y)<1.35)}
    if(j<P.length||t<fz+.3)return false;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  J('c140',bas(2.5,[['c_swiping','izq'],['h_at_downward','piso'],['c_punch','der']],C1,C2),4.7,[{n:'prisma',f:prisma},{n:'resuena',f:resuena}]); }

 // ===== Arzobispo Malachar
 { const M1=[.72,.28,1],M2=[1,.66,.92],FN=[.55,.95,.35],CA={c:[1,.72,.28],d:M1,b:[.62,.46,.20]};
  // misa: cuatro campanas caen a tu alrededor y doblan por turno; el orden se ve en su brillo
  const misa=(e,p,fa)=>{ empieza(e);const T=.9,q=yo(),n=4,C=[],b0=R()*6.28,E=.52,vu=1+(fa?1:0);let t=0,k=0,j=0;e.a=mira(e);so('z_carga');actor(e,'m_2h_magic_area_at_01',{T,ent:.2});
   for(let i=0;i<n;i++){const b=b0+i/n*6.283,x=q.x+cos(b)*2.3,y=q.y+sin(b)*2.0;if(!X.pared(x,y))C.push({x,y,f:null,h:-9})}const es=escena({x:q.x,y:q.y,A:6.5,modo:0,col:M1,dur:T+n*E*vu+2,en:.6,sal:.7,noche:.5,luz:.2,prio:1}),t1=T+.75;
   pend(dt=>{t+=dt;if(!vale(e)){C.forEach(o=>o.f&&(o.f.fin=1));acaba(e);return true}
    C.forEach((o,i)=>{const s=T-.35+i*.09,w=(t-s)/.35;if(t<s+.35)zona(o.x,o.y,.9,min(1,max(0,t/(s+.35))));if(w<0)return;if(!o.f)o.f=figura('campana',{fijo:1,x:o.x,y:o.y,z:8,s:.88,con:.02,...CA,a:0,t:14});if(o.f){o.f.z=w<1?7*(1-w*w)+1.1:1.1+.05*sin(t*3+i);const h=t-o.h;o.f.gi=h<1?.45*sin(h*13)*(1-h):0;o.f.bri=h<.3?.5*(1-h/.3):0}if(w>=1&&!o.c){o.c=1;so('z_metal');tiembla(.25);polvo(o.x,o.y,6,2);aro(o.x,o.y,1.2,M1,.3);hiere(e,rL(e,.6),(m,s2)=>lejos(m,s2,o.x,o.y)<.9)}if(w>=1){for(let c=0;c<14;c++)ya({tipo:F.PIEDRA,c:c%2?[.50,.42,.30]:[.32,.26,.22],x:o.x,y:o.y,z:2.5+c*.30,w:.20,h:.20,u:.1+c*.05});ya({tipo:F.SELLO,c:M1,x:o.x,y:o.y,z:.05,w:1.7,h:1.28,u:.35,r:t})}});
    if(t<t1)return false;const N=C.length*vu,u=t-t1;for(let i=j;i<min(N,j+2);i++){const o=C[i%C.length],w=(u-(i-1)*E)/E;if(w>0)zona(o.x,o.y,2.05,min(1,w*.5+.0),i===j?undefined:M1)}
    while(j<N&&u>(j+1)*E){const o=C[j++%C.length];o.h=t;so('z_campana');tiembla(.35);es.onda(.5);flash(o.x,o.y,1.5,3,M2);for(let i=0;i<3;i++)aro(o.x,o.y,.9+i*.58,i%2?M2:M1,.4,i*.06);for(let i=0;i<10;i++){const b=i/10*6.283;pon({tipo:F.ESTELA,c:M2,x:o.x+cos(b)*.6,y:o.y+sin(b)*.5,z:.8,vx:cos(b)*6,vy:sin(b)*5,w:.9,w1:.2,h:.12,h1:.02,r:giro(b),d:.3})}hiere(e,rG(e,.85),(m,s)=>lejos(m,s,o.x,o.y)<2.05)}
    if(j<N||u<N*E+.6)return false;C.forEach(o=>{if(o.f)o.f.fin=1;pon({tipo:F.HUMO,c:M1,x:o.x,y:o.y,z:1.2,vz:1,w:1,w1:2,d:.6});chis(o.x,o.y,1.2,6,[CA.c,M1],4)});acaba(e);e.cd=max(e.cd,1.1);return true}) };
  // juicio: parte la sala en dos; arde un lado y enseguida el otro
  const juicio=(e,p,fa)=>{ empieza(e);const T=1.25,q=yo(),a=mira(e),veces=2+(fa?1:0),cx=e.x,cy=e.y,L=9,W=1.45,n=3;let t=0,v=0,l=R()<.5?1:-1,k=0;e.a=a;e.nomira=1;so('jefe');const pi=()=>actor(e,l>0?'m_1h_magic_at_02':'m_2h_magic_at_05',{T,ent:.18});pi();
   const es=escena({x:q.x,y:q.y,A:8,modo:0,col:M1,dur:T*veces+1.6,en:.5,sal:.8,noche:.5,luz:.2,prio:1}),carril=i=>{const s=l*(.12+W*(i+.5));return[cx-sin(a)*s,cy+cos(a)*s]};
   pend(dt=>{t+=dt;if(!vale(e)){acaba(e);return true}linea(cx+cos(a)*.6,cy+sin(a)*.6,cx+cos(a)*L,cy+sin(a)*L,.09,.22,M2,.2);
    if(t<T){for(let i=0;i<n;i++){const[x,y]=carril(i);raya(x,y,a,L*sua(0,T*.45,t),W*.92)}const o=q;if(R()<.7){const[x,y]=carril((R()*n)|0),d=R()*L;pon({tipo:F.LLAMITA,c:M1,x:x+cos(a)*d,y:y+sin(a)*d,z:.1,vz:1.2,w:.35,w1:.1,d:.45})}return false}
    so('z_llama');so('z_golpe');es.onda(.9);tiembla(.55);for(let i=0;i<n;i++){const[x,y]=carril(i);for(let d=.5;d<L;d+=1.15){const X_=x+cos(a)*d+(R()-.5)*.3,Y_=y+sin(a)*d+(R()-.5)*.3;if(X.pared(X_,Y_))continue;const re=d*.028;pon({tipo:F.COLUMNA,c:(i+d*2|0)%3?M1:FN,x:X_,y:Y_,z:.1,w:1.25,h:2.6,h1:3.6,w1:.7,d:.55,e:re});pon({tipo:F.LLAMITA,c:M2,x:X_,y:Y_,z:.2,vz:3,w:.9,h:1.1,w1:.2,h1:.2,d:.6});pon({tipo:F.QUEMA,c:[.45,.12,.62],x:X_,y:Y_,z:.045,w:1.5,h:1.1,d:1.5})}}
    {const l_=l;hiere(e,rG(e,1.05),(m,s)=>{const x=m-cx,y=s-cy,f=x*cos(a)+y*sin(a),g=(-x*sin(a)+y*cos(a))*l_;return f>-.2&&f<L&&g>.12&&g<W*n+.12})}
    if(++v<veces){t=0;l=-l;pi();return false}acaba(e);e.cd=max(e.cd,1.3);return true}) };
  // golpe normal: una llama con cara que busca
  const b=bas(5.2,[['m_1h_magic_at_01','x'],['m_1h_magic_at_03','x']],M1,M2);
  J('c145',{...b,pro:1,bas(e){const m=mano(e,'manD'),q=yo();let a=Math.atan2(q.y-m.y,q.x-m.x),u=0,x=m.x,y=m.y,z=m.z;so('z_llama');flash(x,y,z,1.4,M2);const f=figura('calavera',{fijo:1,x,y,z,s:.42,c:M1,d:FN,a,t:3});pend(dt=>{u+=dt;const o=yo();a+=max(-1.6*dt,min(1.6*dt,dif(Math.atan2(o.y-y,o.x-x),a)));x+=cos(a)*6.5*dt;y+=sin(a)*6.5*dt;z+=(1-z)*min(1,dt*5);if(f){f.x=x;f.y=y;f.z=z-.2;f.a=a}for(let i=0;i<2;i++)pon({tipo:F.LLAMITA,c:i?M1:FN,x:x-cos(a)*.2,y:y-sin(a)*.2,z:z+.1,vx:-cos(a),vy:-sin(a),vz:.8,w:.7,h:.8,w1:.1,h1:.1,d:.35});if(X.pared(x,y)||u>1.3||hiere(e,rL(e,.64),(m2,s)=>lejos(m2,s,x,y)<.55,{b:1})){if(f)f.fin=1;flash(x,y,z,1.8,M1);chis(x,y,z,8,[M1,FN],4);return true}return false})}},4.8,[{n:'misa',f:misa},{n:'juicio',f:juicio}]); }
 firmas4(G);
}
