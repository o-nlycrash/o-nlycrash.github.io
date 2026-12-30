// Ataques de firma, cuarta tanda: Ascuaron, Brasa, Eco y Quinto.
import {F,ponJ as pon,ya} from './fx.js'; import {firmas5} from './firma5.js'; import {figura,brota} from './figuras.js';
export function firmas4(G){ const {JA,K,U,hiere,empieza,acaba,zona,raya,abanico,tope,vale,yo,rG,rL,mira,lejos,so,mano,gol,bas,J,actor,R,PI,hip,cos,sin,min,max,sua,dif,EY,BLA,SEG,pend,tiembla}=G,{X,giro}=K,{escena,aro,polvo,flash,grietas,chis,cascotes}=U;
 const linea=(x0,y0,x1,y1,z,h,c,u=.2)=>ya({tipo:F.HAZ,c,x:(x0+x1)/2,y:(y0+y1)/2,z,w:hip(x1-x0,(y1-y0)*EY),h,r:Math.atan2((y1-y0)*EY,x1-x0),u}), boca=e=>e.bocaP||{x:e.x+cos(e.a)*.7,y:e.y+sin(e.a)*.7,z:(e.D.alto||2)*.8};

 // ===== Ascuaron: el dragon que le dijo que si al rey. Todo en el es grande menos la corona
 { const A1=[1,.40,.08],A2=[1,.86,.40],OR={c:[1,.72,.20],d:A2,b:[.80,.55,.16]};
  // corona: se la quita y la lanza ardiendo; da una vuelta grande y regresa a su cabeza
  const corona=(e,p,fa)=>{ empieza(e);const T=.8,D=2.3-.15*fa,L=6.2;let t=0,k=0,a=mira(e),f=null,x,y,td=0,ox,oy,se=R()<.5?1:-1;e.a=a;so('z_metal');actor(e,'h_at_horizontal',{T,hasta:1.3});
   const pos=u=>{const w=u*6.283,l=L*(1-cos(w))/2,s=se*2.5*sin(w);return[ox+cos(a)*l-sin(a)*s,oy+sin(a)*l+cos(a)*s]};
   pend(dt=>{t+=dt;const fin=()=>{if(f)f.fin=1;acaba(e);return true};if(!vale(e))return fin();const m=mano(e,'manD');
    if(t<T){if(t<T*.6){a+=dif(mira(e),a)*min(1,dt*6);e.a=a}ox=e.x+cos(a)*.6;oy=e.y+sin(a)*.6;if(!f)f=figura('corona',{fijo:1,x:m.x,y:m.y,z:m.z,s:.5,con:.02,...OR,t:9});if(f){f.x=m.x;f.y=m.y;f.z=m.z;f.s=.5+.5*t/T;f.a+=dt*8;f.bri=.3*t/T}for(let i=0;i<22;i++){const p0=pos(i/22),p1=pos((i+1)/22);if(i/22<t/T*1.4)linea(p0[0],p0[1],p1[0],p1[1],.06,.55,[.55,.07,.03],.3)}return false}
    if(!k){k=1;so('z_soplo');tiembla(.2)}const u=(t-T)/D;if(u<1){[x,y]=pos(u);e.a+=dif(Math.atan2(y-e.y,x-e.x),e.a)*min(1,dt*7);if(f){f.x=x;f.y=y;f.z=.75;f.s=1.15;f.a+=dt*17;f.gi=.16*sin(t*9);f.bri=.25}const g=Math.atan2(pos(min(1,u+.01))[1]-y,pos(min(1,u+.01))[0]-x);for(let i=0;i<2;i++)pon({tipo:F.LLAMITA,c:i?A2:A1,x:x+(R()-.5)*.9,y:y+(R()-.5)*.6,z:.5+R()*.5,vx:-cos(g)*2,vy:-sin(g)*2,vz:1,w:.9,h:1,w1:.2,h1:.2,d:.45});pon({tipo:F.QUEMA,c:[.95,.28,.05],x,y,z:.045,w:1.3,h:1,d:1.1});ya({tipo:F.DESTELLO,c:A1,x,y,z:.9,w:2.2,u:.2});if((t*7|0)!==((t-dt)*7|0))so('z_soplo');if((td-=dt)<=0&&hiere(e,rG(e,.95),(q,s)=>lejos(q,s,x,y)<.95)){td=.6;so('z_metal')}return false}
    const h=boca(e),w=min(1,(t-T-D)/.3);if(k<2){k=2;so('z_metal');actor(e,'c_flexing_muscles',{T:.5,hasta:1.0,ent:.15})}if(f){f.x=x+(h.x-x)*w;f.y=y+(h.y-y)*w;f.z=.75+(h.z+.3-.75)*w;f.s=1.15-.75*w;f.a+=dt*8}if(w<1)return false;flash(h.x,h.y,h.z+.4,1.6,A2);if(f)f.fin=1;f=null;if(t<T+D+.9)return false;e.cd=max(e.cd,.8);return fin()}) };
  // vuelo: despega y cruza la sala rozando el suelo, dejando una alfombra de fuego; pasa dos o tres veces
  const vuelo=(e,p,fa)=>{ empieza(e);const T=.7,PA=2+fa,AV=.95,V=.75,W=2.2,L=15,ox=e.x,oy=e.y;let t=0,k=0,n=0,q=0,a,x0,y0;e.a=mira(e);so('jefe');actor(e,'c_jumping',{T,ent:.12});
   const es=escena({x:e.x,y:e.y,A:8,modo:0,col:A1,dur:T+PA*(AV+V)+2,en:.6,sal:.8,noche:.45,luz:.25,prio:1}), traza=()=>{const o=yo();a=n?a+PI/2+(R()-.5)*.6:R()*6.28;x0=o.x-cos(a)*L/2;y0=o.y-sin(a)*L/2};
   pend(dt=>{t+=dt;if(!e.vivo||e.fuera||k===0&&e.st>0){e.alz=0;e.x=ox;e.y=oy;acaba(e);return true}
    if(k===0){if(t<T)return false;k=1;t=0;so('z_soplo');polvo(e.x,e.y,16,3.4);aro(e.x,e.y,2,A1,.4);tiembla(.35);return false}
    if(k===1){e.alz=min(14,t*26);if(t<.5)return false;k=2;t=0;e.nomira=1;traza();return false}
    if(k===2){if(t<AV){e.alz=14;raya(x0+cos(a)*2,y0+sin(a)*2,a,L-4,W);return false}const u=(t-AV)/V,x=x0+cos(a)*L*u,y=y0+sin(a)*L*u;if(t-dt<AV){so('z_llama');so('z_soplo');actor(e,'h_run_jump_at',{T:.5,ent:.02,hasta:V+.3})}e.x=x;e.y=y;e.a=a;e.alz=1.0+5*Math.pow(2*u-1,4);tiembla(.12);
     for(let i=0;i<4;i++){const s=(R()-.5)*W*.9,X_=x-cos(a)*(.6+R())-sin(a)*s,Y_=y-sin(a)*(.6+R())+cos(a)*s;if(X.pared(X_,Y_))continue;pon({tipo:F.COLUMNA,c:i%2?A1:A2,x:X_,y:Y_,z:.1,w:1.0,h:1.7,h1:2.6,w1:.6,d:.5});pon({tipo:F.LLAMITA,c:A2,x:X_,y:Y_,z:.2,vz:2.6,w:1.1,h:1.3,w1:.2,h1:.2,d:.6});pon({tipo:F.QUEMA,c:[1.6,.45,.06],x:X_,y:Y_,z:.045,w:1.7,h:1.3,d:1.6})}for(const s of[1,-1])pon({tipo:F.ESTELA,c:A1,x:x-sin(a)*1.1*s,y:y+cos(a)*1.1*s,z:1.8,w:2.2,w1:.4,h:.16,h1:.02,r:giro(a),d:.25});
     if(!q&&hiere(e,rG(e,.95),(m,s)=>{const dx=m-x0,dy=s-y0,f=dx*cos(a)+dy*sin(a);return Math.abs(f-L*u)<1&&Math.abs(-dx*sin(a)+dy*cos(a))<W/2}))q=1;if(u<1)return false;q=0;t=0;if(++n<PA){traza();return false}k=3;e.nomira=0;return false}
    e.x=ox;e.y=oy;e.a=mira(e);e.alz=9*(1-sua(0,.6,t));if(t<.6)return false;if(!e.g2){e.g2=1;so('z_golpe');polvo(ox,oy,14,3);aro(ox,oy,1.6,A1,.35);tiembla(.3)}if(t<.9)return false;e.g2=0;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  J('c113',bas(2.7,[['c_swiping','izq'],['h_at_downward','piso'],['c_punch','der']],A1,A2),4.8,[{n:'corona',f:corona},{n:'vuelo',f:vuelo}]); }

 // ===== Brasa, la ultima cria: esta sola, tiene miedo y no sabe medir su fuego
 { const B1=[1,.50,.10],B2=[1,.90,.50];
  // berrinche: brinquitos sin control; donde pisa se prende
  const berrinche=(e,p,fa)=>{ empieza(e);const N=6+2*fa,D=.36,T=.45;let t=0,n=0,x0=e.x,y0=e.y,x1,y1,su=0;e.a=mira(e);so('jefe');actor(e,'z_scream',{T:.4,hasta:T,ent:.1});const sig=()=>{const a=mira(e)+(R()-.5)*1.7,l=1.2+R()*.7;x0=e.x;y0=e.y;const m=tope(x0,y0,a,l);x1=x0+cos(a)*m;y1=y0+sin(a)*m;actor(e,'c_jump_at',{T:D,ent:.05,hasta:D+.1})};
   pend(dt=>{t+=dt;const fin=()=>{e.alz=0;acaba(e);return true};if(!vale(e))return fin();if(t<T)return false;if(!su){su=1;sig()}const u=min(1,(t-T-n*D)/D);zona(x1,y1,1.15,.3+.7*u);e.x=x0+(x1-x0)*u;e.y=y0+(y1-y0)*u;e.alz=1.15*4*u*(1-u);e.a+=dif(mira(e),e.a)*min(1,dt*10);if(u<1)return false;
    e.alz=0;n++;so('z_puno');so('z_llama');tiembla(.2);aro(x1,y1,1.4,B1,.3);flash(x1,y1,.3,2,B2);polvo(x1,y1,5,1.8);for(let i=0;i<8;i++){const b=i/8*6.28;pon({tipo:F.LLAMITA,c:i%2?B1:B2,x:x1+cos(b)*.4,y:y1+sin(b)*.3,z:.2,vx:cos(b)*3,vy:sin(b)*2.4,vz:2,w:.8,h:.9,w1:.1,h1:.1,d:.5})}
    {const fx=x1,fy=y1;let w=0,td=.3;pend(d=>{w+=d;const v=min(1,(2.4-w)/.5);if(v<=0)return true;ya({tipo:F.QUEMA,c:[1.7*v,.55*v,.07],x:fx,y:fy,z:.045,w:1.7,h:1.3,u:.08});if(R()<.25)pon({tipo:F.LLAMITA,c:B1,x:fx+(R()-.5),y:fy+(R()-.5)*.7,z:.1,vz:1.6,w:.6,h:.7,w1:.1,h1:.1,d:.5});if((td-=d)<=0&&e.vivo&&hiere(e,rL(e,.35),(m,s)=>lejos(m,s,fx,fy)<.7))td=.6;return false})}
    hiere(e,rL(e,.75),(m,s)=>lejos(m,s,x1,y1)<1.15);if(n<N){sig();return false}e.cd=max(e.cd,1.3);return fin()}) };
  // estornudo: aguanta, aguanta... y se le sale una llamarada tan grande que la avienta para atras
  const estornudo=(e,p,fa)=>{ empieza(e);const T=1.55,L=6.6,W=.52+.05*fa;let t=0,k=0,a=mira(e),v=0;e.a=a;so('z_carga');actor(e,'g_casting',{T:T,ent:.25,hasta:T,quieto:1});const es=escena({x:e.x,y:e.y,A:7,modo:0,col:B1,dur:T+1.6,en:.8,sal:.6,noche:.35,luz:.3,prio:1});
   pend(dt=>{t+=dt;if(!vale(e)){acaba(e);return true}const m=boca(e);if(t<T){if(t<T*.75)a+=dif(mira(e),a)*min(1,dt*3.5);e.a=a;abanico(e.x,e.y,a,W,L*sua(0,T*.8,t));const s=t/T;ya({tipo:F.DESTELLO,c:B1,x:m.x,y:m.y,z:m.z,w:(.4+1.6*s)*(1+.25*sin(t*30)*s),u:.2});for(let i=0;i<2;i++){const b=a+(R()-.5)*2.2,l=1+R();pon({tipo:F.CHISPA,c:R()<.5?B1:B2,x:m.x+cos(b)*l,y:m.y+sin(b)*l,z:m.z+(R()-.5),vx:-cos(b)*4,vy:-sin(b)*4,w:.2,w1:.05,d:.26})}return false}
    if(!k){k=1;so('z_llama');so('z_golpe');es.onda(1.1);tiembla(.6);v=8;actor(e,'m_react_death_backward',{T:.25,g:.3,hasta:.6,sal:.5,ent:.05});flash(m.x,m.y,m.z,4,B2);for(let i=0;i<54;i++){const b=a+(R()-.5)*2*W,s=5+R()*9;pon({tipo:i%3?F.LLAMITA:F.FUEGO,c:i%2?B1:B2,x:m.x,y:m.y,z:max(.4,m.z*.6),vx:cos(b)*s,vy:sin(b)*s,vz:R()*1.2,w:.7,h:.8,w1:1.9,h1:1.9,d:.35+R()*.3,e:R()*.12})}for(let i=0;i<14;i++){const b=a+(R()-.5)*1.8*W,l=1.4+R()*(L-1.6),x=e.x+cos(b)*l,y=e.y+sin(b)*l;if(!X.pared(x,y))pon({tipo:F.QUEMA,c:[1.5,.45,.06],x,y,z:.045,w:1.7,h:1.3,d:1.6,e:l*.03})}hiere(e,rG(e,1.2),(x,y)=>{const l=lejos(x,y,e.x,e.y);return l<L&&(l<.7||Math.abs(dif(Math.atan2(y-e.y,x-e.x),a))<W)});return false}
    if(v>.3){const s=v*dt,x=e.x-cos(a)*s,y=e.y-sin(a)*s;if(!X.pared(x,y)){e.x=x;e.y=y;polvo(x,y,1,1)}v*=1-min(1,dt*4.5)}if(t<T+1.1)return false;acaba(e);e.cd=max(e.cd,1.5);return true}) };
  J('c170',bas(2.2,[['z_biting','der'],['c_swiping','izq']],B1,B2),4.3,[{n:'berrinche',f:berrinche},{n:'estornudo',f:estornudo}]); }

 // ===== Eco, la voz que contesta
 { const E1=[.30,.85,1],E2=[.85,1,1];
  // repite: escucha tus pasos y los contesta: cada lugar por donde pasaste revienta en el mismo orden
  const repite=(e,p,fa)=>{ empieza(e);const T=.6,ES=2.0+.3*fa,H=[];let t=0,j=0,tm=0,so2=0;e.a=mira(e);so('z_carga');actor(e,'n_1h_cast_spell_01',{T,hasta:T+ES,quieto:1});const es=escena({x:e.x,y:e.y,A:7,modo:0,col:E1,dur:T+ES*2+1.4,en:.6,sal:.7,noche:.45,luz:.2,prio:1});
   pend(dt=>{t+=dt;if(!vale(e)&&t<T+ES){acaba(e);return true}const o=yo(),m={x:e.x,y:e.y,z:(e.D.alto||2)*.62};
    if(t<T+ES){e.a+=dif(mira(e),e.a)*min(1,dt*5);if(t>T*.5&&(tm-=dt)<=0){tm=.17;H.push([o.x,o.y,t]);so2++;if(so2%3===1)so('z_puno')}ya({tipo:F.ONDA,c:E1,x:e.x,y:e.y,z:.06,w:2+2*((t*1.6)%1),h:1.5+1.5*((t*1.6)%1),u:.3+.5*((t*1.6)%1)});for(const h of H)ya({tipo:F.ANILLO,c:E1,x:h[0],y:h[1],z:.05,w:.75,h:.57,u:.3});if(H.length>1)for(let i=1;i<H.length;i++)linea(H[i-1][0],H[i-1][1],H[i][0],H[i][1],.05,.08,[.10,.40,.5],.3);if(R()<.6){const u=R();pon({tipo:F.CHISPA,c:E2,x:o.x+(m.x-o.x)*u,y:o.y+(m.y-o.y)*u,z:.5+(m.z-.5)*u,vx:(m.x-o.x)*1.4,vy:(m.y-o.y)*1.4,vz:.5,w:.2,d:.35})}return false}
    const u=t-T-ES;if(u<.55){for(let i=j;i<H.length;i+=2)zona(H[i][0],H[i][1],.85,min(1,(u+.2)/(.75+i*.02)));if(t-dt<T+ES){so('z_estrella');actor(e,'z_scream',{T:.5,hasta:H.length*.12+.9,ent:.12,quieto:1})}return false}
    for(let i=j;i<H.length;i++)if(i%2===0||i===j)zona(H[i][0],H[i][1],.85,1);
    while(j<H.length&&u>.55+j*.115){const[x,y]=H[j++];so(j%2?'z_campana':'z_cristal');tiembla(.16);flash(x,y,.6,2.2,E2);aro(x,y,1.1,E1,.3);aro(x,y,1.6,E2,.42,.05);pon({tipo:F.COLUMNA,c:E1,x,y,z:.1,w:.8,h:2,h1:2.8,w1:.4,d:.4});chis(x,y,.5,4,[E1,E2],5);hiere(e,rL(e,.7),(q,s)=>lejos(q,s,x,y)<.85)}
    if(j<H.length||u<.55+H.length*.115+.4)return false;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  // vuelve: grita un anillo con dos huecos; llega lejos y regresa con los huecos cambiados
  const vuelve=(e,p,fa)=>{ empieza(e);const T=.9,V=4.6+.4*fa,RM=6.2,M=[];let t=0,k=0,r=.6,s=1,g=mira(e)+(R()<.5?1:-1)*.75,da=0,n=0;e.a=mira(e);so('jefe');actor(e,'z_scream',{T,ent:.2,hasta:T+RM/V*2,quieto:1});const HU=.42,x0=e.x,y0=e.y,hue=b=>Math.abs(dif(b,g))<HU||Math.abs(dif(b,g+PI))<HU;
   const es=escena({x:e.x,y:e.y,A:8,modo:0,col:E1,dur:T+2*RM/V+1.2,en:.5,sal:.7,noche:.45,luz:.2,prio:1}),paso=(a,l)=>{for(const o of[0,PI])raya(x0+cos(a+o)*.9,y0+sin(a+o)*.9*.9,a+o,l,1.5,SEG)};
   pend(dt=>{t+=dt;if(!vale(e)){acaba(e);return true}const m=boca(e);if(t<T){paso(g,RM*.9*sua(0,.6,t/T));ya({tipo:F.DESTELLO,c:E1,x:m.x,y:m.y,z:m.z,w:.6+1.8*t/T,u:.15});if(R()<.7){const b=R()*6.28;pon({tipo:F.CHISPA,c:E2,x:e.x+cos(b)*2.4,y:e.y+sin(b)*2,z:m.z,vx:-cos(b)*6,vy:-sin(b)*5,w:.22,d:.35})}return false}
    if(!k){k=1;so('z_estrella');so('z_golpe');es.onda(1);tiembla(.4);flash(m.x,m.y,m.z,3,E2)}
    if(n===1){da+=dt;paso(g,RM*.9);if(da<.75){dibu();return false}n=2;s=-1;k=2;so('z_estrella');so('z_soplo')}
    r+=s*V*dt;function dibu(){const N=X.movilV?36:64;for(let i=0;i<N;i++){const b=i/N*6.283,c=(i+1)/N*6.283;if(hue((b+c)/2))continue;const J0=1+.022*sin(b*9+t*26),J1=1+.022*sin(c*9+t*26);const p0=[x0+cos(b)*r*J0,y0+sin(b)*r*.9*J0],p1=[x0+cos(c)*r*J1,y0+sin(c)*r*.9*J1];if(X.pared(p0[0],p0[1]))continue;linea(p0[0],p0[1],p1[0],p1[1],.35,.22,[.15,.60,.85],.3);linea(p0[0],p0[1],p1[0],p1[1],.62,.08,E1,.25);if(R()<.05)pon({tipo:F.CHISPA,c:E2,x:p0[0],y:p0[1],z:.5,vz:2,g:5,w:.2,d:.35})}}dibu();
    if(!M[n]&&hiere(e,rG(e,.95),(x,y)=>{const dx=x-x0,dy=(y-y0)/.9;return Math.abs(hip(dx,dy)-r)<.38&&!hue(Math.atan2(dy,dx))}))M[n]=1;
    if(n===0&&r>=RM){n=1;da=0;g+=PI/2+(R()-.5)*.5;tiembla(.2);so('z_campana');return false}if(s>0||r>.8)return false;flash(m.x,m.y,m.z,2.4,E2);acaba(e);e.cd=max(e.cd,1.2);return true}) };
  J('c193',bas(2.6,[['h_at_backhand','izq'],['h_at_horizontal','der'],['m_2h_magic_at_05','piso']],E1,E2),4.6,[{n:'repite',f:repite},{n:'vuelve',f:vuelve}]); }

 // ===== Quinto, el que se escondio: armado con los huesos de sus cuatro hermanos
 { const Q1=[1,.70,.28],Q2=[1,.92,.66],HU={c:[.90,.80,.58],d:Q1,b:[.62,.52,.36],con:.02};
  // costillar: dos hileras de costillas salen del suelo y se cierran como un cierre
  const costillar=(e,p,fa)=>{ empieza(e);const T=.95,a=mira(e),N=X.movilV?6:8,L=N*1.0,AN=1.5,S=[],li=tope(e.x,e.y,a,L+1.2);let t=0,k=0;e.a=a;e.nomira=1;so('jefe');actor(e,'h_at_downward',{T});const n=min(N,((li-1)/1.0)|0),P=i=>[e0x+cos(a)*(1.5+i*1.0),e0y+sin(a)*(1.5+i*1.0)],e0x=e.x,e0y=e.y,hit=[];
   pend(dt=>{t+=dt;if(!vale(e)&&t<T){acaba(e);return true}if(t<T+.35)raya(e0x+cos(a)*.9,e0y+sin(a)*.9,a,n*1.0+.6,2*AN);if(t<T)return false;
    if(!k){k=1;gol(e0x+cos(a)*1.3,e0y+sin(a)*1.3,1.3,Q1,Q2,.9);so('z_roca')}
    let vivas=0;for(let i=0;i<n;i++){const u=t-T-i*.075;if(u<0){vivas=1;continue}const[x,y]=P(i);if(!S[i]){S[i]=[1,-1].map(s=>figura('costilla',{fijo:1,x:x-sin(a)*s*AN,y:y+cos(a)*s*AN,z:-1.6,s:1.15,...HU,a:a-s*PI/2,p:-.75,t:9}));polvo(x-sin(a)*AN,y+cos(a)*AN,3,1.6);polvo(x+sin(a)*AN,y-cos(a)*AN,3,1.6);if(i%2)so('z_roca')}const su=min(1,u/.2),ci=sua(.55,.72,u),ba=sua(1.35,1.65,u);S[i].forEach((f,j)=>{if(!f)return;f.z=-1.6*(1-su)-2.2*ba;f.p=-.75+1.05*ci+(u>.72&&u<.95?.06*sin(u*70):0)});if(u<.55)zona(x,y,.8,u/.55);if(u>.68&&!hit[i]){hit[i]=1;tiembla(.18);so('z_puno');flash(x,y,1.2,1.6,Q2);chis(x,y,1.2,5,[Q1,[.9,.85,.7]],4);hiere(e,rG(e,1),(m,s)=>{const dx=m-x,dy=s-y;return Math.abs(dx*cos(a)+dy*sin(a))<.55&&Math.abs(-dx*sin(a)+dy*cos(a))<1.15})}if(u<1.65)vivas=1;else S[i].forEach(f=>f&&(f.fin=1))}
    if(vivas)return false;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  // hermanos: las manos de los cuatro salen de la tierra a buscarte; al final golpean juntas
  const hermanos=(e,p,fa)=>{ empieza(e);const T=.7,E=.62-.05*fa,N=4,M=[],W=.72;let t=0,k=0,fi=0;e.a=mira(e);so('z_carga');actor(e,'m_2h_magic_area_at_01',{T:T+N*E+W+.75,ent:.2});const es=escena({x:e.x,y:e.y,A:7,modo:0,col:Q1,dur:T+N*E+3,en:.6,sal:.7,noche:.4,luz:.2,prio:1}),t1=T+N*E+W+.75;
   pend(dt=>{t+=dt;if(!vale(e)){M.forEach(o=>o.f&&(o.f.fin=1));acaba(e);return true}
    while(k<N&&t>T+k*E){k++;const o=yo();let x=o.x,y=o.y;for(let i=0;i<6&&M.some(m=>lejos(m.x,m.y,x,y)<1.7);i++){const b=R()*6.28;x=o.x+cos(b)*(1.1+i*.15);y=o.y+sin(b)*(1+i*.15)}M.push({x,y,t0:t,f:null,a:R()*6.28})}
    M.forEach((o,i)=>{const u=t-o.t0;if(u<W){zona(o.x,o.y,1.25,u/W);if(R()<.5)pon({tipo:F.PIEDRA,c:[.55,.46,.34],x:o.x+(R()-.5)*1.6,y:o.y+(R()-.5)*1.2,z:.1,vz:2+R()*2,g:9,w:.2,h:.2,d:.5});return}if(!o.f){o.f=figura('puno',{fijo:1,x:o.x,y:o.y,z:-2.2,s:1.75,...HU,a:o.a,t:9})||{};so('z_roca');so('z_golpe');tiembla(.35);polvo(o.x,o.y,10,2.6);grietas(o.x,o.y,1.6,8,Q1);cascotes(o.x,o.y,7,5,.24,[.6,.5,.38]);hiere(e,rG(e,1),(m,s)=>lejos(m,s,o.x,o.y)<1.25)}const v=u-W;o.f.z=t<t1-.35?.85-3*max(0,1-v/.12)+.05*sin(t*5+i):t<t1?.85+1.6*sua(t1-.35,t1-.12,t)-2.2*sua(t1-.12,t1,t):.25;o.f.gi=t>t1-.35?0:.10*sin(t*4+i*2)});
    if(t>t1-.95&&t<t1)M.forEach(o=>zona(o.x,o.y,1.9,(t-t1+.95)/.95));
    if(t<t1)return false;if(!fi){fi=1;es.onda(1.2);so('z_golpe');so('z_roca');M.forEach(o=>gol(o.x,o.y,1.5,Q1,Q2,.6));hiere(e,rG(e,1.1),(m,s)=>M.some(o=>lejos(m,s,o.x,o.y)<1.9))}
    if(t<t1+.55)return false;M.forEach(o=>{if(o.f)o.f.fin=1;cascotes(o.x,o.y,8,4,.26,[.85,.76,.58]);polvo(o.x,o.y,6,1.8)});acaba(e);e.cd=max(e.cd,1.3);return true}) };
  J('c200',bas(2.9,[['c_punch','piso'],['c_swiping','izq'],['h_at_downward','piso']],Q1,Q2),4.9,[{n:'hermanos',f:hermanos},{n:'costillar',f:costillar}]); }
 firmas5(G);
}
