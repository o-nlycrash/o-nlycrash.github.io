// Ataques de firma, octava tanda: Don Hervor, El Que Salio Primero y el Ultimo Jardinero.
import {F,ponJ as pon,ya} from './fx.js'; import {figura} from './figuras.js'; import {firmas9} from './firma9.js';
// cuantas piezas nacen en este cuadro: iguales a 30 o 60 cuadros por segundo, y menos en celular
export const cuan=(n,dt)=>{const m=n*dt*30*(cuan.m?.45:1);return Math.floor(m)+(Math.random()<m%1?1:0)};
export function firmas8(G){ const {JA,K,U,hiere,empieza,acaba,zona,raya,abanico,tope,vale,yo,rG,rL,mira,lejos,so,mano,gol,bas,J,actor,R,PI,hip,cos,sin,min,max,sua,dif,EY,BLA,SEG,pend,tiembla}=G,{X,giro}=K,{escena,aro,polvo,flash,grietas,chis,cascotes}=U;
 cuan.m=G.K.X.movilV;
 const linea=(x0,y0,x1,y1,z,h,c,u=.2,z1=z)=>ya({tipo:F.HAZ,c,x:(x0+x1)/2,y:(y0+y1)/2,z:(z+z1)/2,w:hip(x1-x0,(y1-y0)*EY+(z1-z)*.65),h,r:Math.atan2((y1-y0)*EY+(z1-z)*.65,x1-x0),u}),
  enRaya=(m,n,x,y,a,L,w)=>{const dx=m-x,dy=n-y,f=dx*cos(a)+dy*sin(a);return f>-.2&&f<L&&Math.abs(-dx*sin(a)+dy*cos(a))<w},
  libre=(x,y,ox,oy)=>{for(let i=0;i<9&&X.pared(x,y);i++){x+=(ox-x)*.18;y+=(oy-y)*.18}return[x,y]};

 // ===== Don Hervor, el calderero: cocina, y tu eres lo que falta en la olla
 { const V1=[.92,.96,1],V2=[1,.62,.24],SO=[1,.50,.10],SV=[.62,.80,.26],RO=[1,.17,.08];
  // presion: el piso es una rejilla; el vapor sale por unos cuadros y luego por los otros
  const presion=(e,p,fa)=>{ empieza(e);const T=.6,AV=.95-.07*fa,GO=.45,NR=4+fa,LA=1.55,q=yo(),C=[];let t=0,v=0,k=0;e.a=mira(e);so('z_carga');actor(e,'c_flexing_muscles',{T,ent:.2,hasta:T+(AV+GO)*NR,quieto:1});for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=q.x+i*LA,y=q.y+j*LA;if(!X.pared(x,y))C.push({x,y,p:(i+j)&1,i,j})}
   const es=escena({x:q.x,y:q.y,A:8,modo:0,col:V2,dur:T+(AV+GO)*NR+.6,en:.5,sal:.6,noche:.35,luz:.2,prio:1}),ma=n=>c=>n%4===0?c.p===0:n%4===1?c.p===1:n%4===2?(c.i&1)===0:(c.j&1)===0;
   pend(dt=>{t+=dt;if(!vale(e)){e.meta=null;acaba(e);return true}const h=LA*.46,m=ma(v),cz={x:e.x,y:e.y,z:(e.D.alto||2)*1.02};
    // reloj de presion sobre su cabeza
    {const u=min(1,(v+max(0,t-T)/(AV+GO))/NR),zz=cz.z+.75;ya({tipo:F.ANILLO,c:V1,x:cz.x,y:cz.y,z:zz,w:1.15,h:1.15,u:.2});const g=PI*1.1-u*PI*1.2+.06*sin(t*30);ya({tipo:F.HAZ,c:RO,x:cz.x+cos(g)*.2,y:cz.y,z:zz+sin(g)*.2/.65,w:.45,h:.12,r:g,u:.2})}if(R()<.5)pon({tipo:F.HUMO,c:[.86,.88,.90],x:cz.x+(R()-.5)*.6,y:cz.y,z:cz.z,vz:2.2,w:.4,w1:1.1,d:.6});
    for(const c of C){const on=m(c);for(const[a,b,x2,y2]of[[-h,-h,h,-h],[h,h,-h,h],[-h,-h,-h,h],[h,-h,h,h]])if(on||a===-h&&b===-h)linea(c.x+a,c.y+b,c.x+x2,c.y+y2,.05,on?.10:.05,on&&t>T?RO:[.30,.26,.22],.2)}
    if(t<T)return false;const u=(t-T)/AV;
    if(u<1){for(const c of C)if(m(c)){ya({tipo:F.PISO,c:[1,.20,.08],x:c.x,y:c.y,z:.045,w:LA*.95*u,h:LA*.95*EY*u,u:.3});if(R()<.25*u)pon({tipo:F.HUMO,c:[.80,.82,.85],x:c.x+(R()-.5)*h,y:c.y+(R()-.5)*h,z:.1,vz:1.4,w:.25,w1:.7,d:.45})}const o=yo(),S=C.filter(c=>!m(c)).sort((a,b)=>lejos(a.x,a.y,o.x,o.y)-lejos(b.x,b.y,o.x,o.y))[0];e.meta=(v>0||globalThis.SIMU)&&S?[S.x,S.y]:null;return false}
    if(!k){k=1;so('z_soplo');so('z_golpe');tiembla(.35);es.onda(.5);for(const c of C)if(m(c)){for(let i=0;i<4;i++)pon({tipo:F.HUMO,c:i%2?[.96,.97,1]:[.80,.84,.88],x:c.x+(R()-.5)*h*1.2,y:c.y+(R()-.5)*h,z:.15,vz:5+R()*4,w:.6,w1:1.5,d:.5+R()*.2,e:i*.04});pon({tipo:F.COLUMNA,c:V1,x:c.x,y:c.y,z:.1,w:1.1,h:2.2,h1:3.4,w1:.6,d:.4})}hiere(e,rG(e,.9),(a,b)=>C.some(c=>m(c)&&Math.abs(a-c.x)<h&&Math.abs(b-c.y)<h))}
    if(u<1+GO/AV)return false;t=T;k=0;if(++v<NR){so('z_metal');return false}e.meta=null;acaba(e);e.cd=max(e.cd,1.2);return true}) };
  // sopa: sirve cucharones hirviendo; los charcos se quedan, crecen y al final hierven todos juntos
  const sopa=(e,p,fa)=>{ empieza(e);const T=.45,N=6+fa,E=.42,VU=.65,HI=1.0,P=[];let t=0,k=0,te=0,td=0,ol=null;e.a=mira(e);so('z_metal');const es=escena({x:e.x,y:e.y,A:8,modo:0,col:SO,dur:T+N*E+VU+HI+1,en:.5,sal:.6,noche:.35,luz:.25,prio:1});
   pend(dt=>{t+=dt;const fin=()=>{if(ol)ol.fin=1;P.forEach(o=>o.f&&(o.f.fin=1));acaba(e);return true};if(!vale(e))return fin();const m=mano(e,'manD'),o=yo(),b=e.a;
    if(!ol)ol=figura('olla',{fijo:1,x:e.x+cos(b)*1.2+sin(b)*.9,y:e.y+sin(b)*1.2-cos(b)*.9,z:3,s:1.25,c:SO,d:SV,b:[.50,.24,.12],a:0,t:20,con:.03});if(ol){const w=min(1,t/.35);ol.z=3*(1-w*w);if(t>.35&&t-dt<=.35){so('z_golpe');polvo(ol.x,ol.y,8,2);tiembla(.3)}ol.gi=.05*sin(t*22);if(R()<.6)pon({tipo:F.BURBUJA,c:SO,x:ol.x+(R()-.5)*.8,y:ol.y,z:1.3,vz:1.2,w:.3,d:.5});if(R()<.4)pon({tipo:F.HUMO,c:[.85,.80,.72],x:ol.x,y:ol.y,z:1.5,vz:1.8,w:.4,w1:1.1,d:.6})}
    while(P.length<N&&t>T+P.length*E){const i=P.length,a=R()*6.28,l=i%2?1.0+R()*1.3:.1+R()*.5,[x,y]=libre(o.x+cos(a)*l,o.y+sin(a)*l,o.x,o.y);P.push({x,y,t:0,r:0,x0:ol?ol.x:m.x,y0:ol?ol.y:m.y,f:figura('bola',{fijo:1,x:m.x,y:m.y,z:1.4,s:.62,c:SO,d:SV,b:[.62,.34,.16],a:R()*6,t:20,con:.04})});e.a=mira(e);actor(e,i%2?'c_swiping':'h_at_backhand',{T:.2,ent:.08,hasta:.5});so('z_puno')}
    for(const s of P){s.t+=dt;const u=s.t/VU;if(u<1){zona(s.x,s.y,.95,u);const w=u;if(s.f){s.f.x=s.x0+(s.x-s.x0)*w;s.f.y=s.y0+(s.y-s.y0)*w;s.f.z=1.4*(1-w)+2.6*4*w*(1-w)*.6;s.f.p=t*9}pon({tipo:F.CHISPA,c:SO,x:s.f?s.f.x:s.x,y:s.f?s.f.y:s.y,z:s.f?s.f.z:1,vz:0,g:4,w:.2,d:.35});continue}
     if(!s.k){s.k=1;so('z_soplo');chis(s.x,s.y,.2,8,[SO,V2],4);for(let i=0;i<8;i++){const g=R()*6.28;pon({tipo:F.BURBUJA,c:SO,x:s.x+cos(g)*.5,y:s.y+sin(g)*.4,z:.1,vx:cos(g)*2,vy:sin(g)*2,vz:2+R()*2,g:7,w:.3,d:.5})}hiere(e,rL(e,.7),(a,b2)=>lejos(a,b2,s.x,s.y)<.95)}
     s.r=min(1.35,.95+(s.t-VU)*.16);if(s.f){s.f.z=.10+.06*sin(t*5+s.x);s.f.p+=dt*.8;s.f.s=.55}
     if(!s.bum){const c=k?1+.6*sin(t*26):1;ya({tipo:F.QUEMA,c:[.95*c,.36*c,.05],x:s.x,y:s.y,z:.044,w:s.r*2.1,h:s.r*2.1*EY,u:.08});ya({tipo:F.ANILLO,c:[1,.34,.08],x:s.x,y:s.y,z:.05,w:s.r*2,h:s.r*2*EY,u:.24});if(R()<.35){const g=R()*6.28,l=R()*s.r*.8;pon({tipo:F.BURBUJA,c:R()<.3?SV:SO,x:s.x+cos(g)*l,y:s.y+sin(g)*l*.8,z:.06,vz:.5+(k?1.5:0),w:.2+R()*.25,d:.45})}}}
    if((td-=dt)<=0&&!k&&hiere(e,rL(e,.35),(a,b2)=>P.some(s=>s.k&&lejos(a,b2,s.x,s.y)<s.r-.1)))td=.6;
    if(k===0&&P.length>=N&&P.every(s=>s.k)&&t>T+N*E+VU){k=1;te=t;so('z_carga');actor(e,'n_taunt_battlecry',{T:.5,ent:.15,hasta:HI+.4,quieto:1})}
    if(k===1){const u=(t-te)/HI;P.forEach(s=>zona(s.x,s.y,s.r+.55,min(1,u)));if(u<1)return false;k=2;te=t;so('z_golpe');so('z_llama');tiembla(.6);es.onda(1.1);P.forEach(s=>{s.bum=1;if(s.f)s.f.fin=1;for(let i=0;i<4;i++)pon({tipo:F.COLUMNA,c:i%2?SO:V2,x:s.x+(R()-.5)*1.4,y:s.y+(R()-.5)*1.1,z:.1,w:.9,h:1.8,h1:3,w1:.4,d:.5,e:i*.03});aro(s.x,s.y,s.r+.6,SO,.4);chis(s.x,s.y,.6,6,[SO,V2],5)});hiere(e,rG(e,1.05),(a,b2)=>P.some(s=>lejos(a,b2,s.x,s.y)<s.r+.5));return false}
    if(k<2||t<te+.6)return false;e.cd=max(e.cd,1.2);return fin()}) };
  J('c196',bas(2.6,[['h_at_downward','piso'],['c_swiping','der'],['h_at_horizontal','izq']],SO,V2),4.8,[{n:'presion',f:presion},{n:'sopa',f:sopa}]); }

 // ===== El Que Salio Primero: encontro la puerta antes que nadie, y la cerro al salir
 { const P1=[.40,1,.86],P2=[.90,1,.97],OS=[.10,.20,.24],RO=[1,.17,.08];
  const vano=(f,x,y,a,s=1)=>f||figura('puerta',{fijo:1,x,y,z:-2.4,s,c:P1,d:P2,b:[.20,.26,.30],a,t:30,con:.03});
  // puertas: entra por una y sale corriendo por otra; la que rechina es la que se abre
  const puertas=(e,p,fa)=>{ empieza(e);const T=.65,AV=.72-.05*fa,N=4+fa,V=15,q=yo(),D=[];let t=0,k=0,n=0,cu=null;const b0=R()*6.28;for(let i=0;i<4;i++){const b=b0+i*PI/2,[x,y]=libre(q.x+cos(b)*3.0,q.y+sin(b)*2.7,q.x,q.y);D.push({x,y,f:null,ab:0,a:Math.atan2(q.y-y,q.x-x)})}e.a=mira(e);so('z_roca');actor(e,'m_1h_magic_at_03',{T,ent:.2,hasta:T});const es=escena({x:q.x,y:q.y,A:8,modo:0,col:P1,dur:T+N*(AV+.5)+1,en:.6,sal:.6,noche:.55,luz:.2,prio:1});
   pend(dt=>{t+=dt;const fin=()=>{D.forEach(o=>{if(o.f)o.f.fin=1});e.alz=0;e.oculto_=0;acaba(e);return true};if(!vale(e)){if(cu===null&&k){e.x=D[0].x;e.y=D[0].y}return fin()}
    D.forEach((o,i)=>{o.f=vano(o.f,o.x,o.y,o.a);if(o.f){o.f.z=-2.4*(1-sua(0,.5,t-i*.05));o.f.bri=o.ab*.5}if(o.ab>0){for(const s of[-1,1])ya({tipo:F.COLUMNA,c:s>0?P1:P2,x:o.x+s*.16,y:o.y,z:.1,w:.62,h:2.1,u:.35});if(R()<.6)pon({tipo:F.CHISPA,c:P2,x:o.x+(R()-.5)*.8,y:o.y,z:R()*1.8,vx:cos(o.a)*2,vy:sin(o.a)*2,w:.2,d:.5})}});
    if(k===0){if(t<T)return false;k=1;t=T;so('z_golpe');flash(e.x,e.y,1.2,2.6,P1);aro(e.x,e.y,1.4,P1,.4);e.alz=-6;cu=null}
    if(k===1){const o=yo();if(!cu){let i=(R()*4)|0;if(i===e.pi_)i=(i+1+((R()*3)|0))%4;e.pi_=i;const d=D[i],a=Math.atan2(o.y-d.y,o.x-d.x);cu={i,t:0,a,x:d.x,y:d.y,L:tope(d.x,d.y,a,6.6)};so('z_metal')}
     cu.t+=dt;const d=D[cu.i],u=cu.t/AV;d.ab=min(1,u*1.6);e.alz=-6;e.x=d.x;e.y=d.y;if(u<.62){const a=Math.atan2(o.y-d.y,o.x-d.x);cu.a+=dif(a,cu.a)*min(1,dt*8);cu.L=tope(d.x,d.y,cu.a,6.6)}raya(d.x,d.y,cu.a,cu.L*min(1,u*2.2),1.05);if(u<1)return false;k=2;cu.l=0;cu.g=0;e.alz=0;e.a=cu.a;e.nomira=1;so('jefe');so('z_soplo');flash(d.x,d.y,1,2.4,P1);actor(e,'h_at_horizontal',{T:.12,ent:.02,hasta:.7});return false}
    if(k===2){cu.l+=V*dt;const l=min(cu.l,cu.L-.3);e.x=cu.x+cos(cu.a)*l;e.y=cu.y+sin(cu.a)*l;for(let i=0;i<3;i++)pon({tipo:F.ESTELA,c:i?P1:P2,x:e.x-cos(cu.a)*.6,y:e.y-sin(cu.a)*.6,z:.4+i*.6,w:2.2,w1:.4,h:.55,h1:.04,r:giro(cu.a),d:.3});if(!cu.g&&hiere(e,rG(e,.9),(a,b)=>lejos(a,b,e.x,e.y)<.85))cu.g=1;
     if(cu.l<cu.L)return false;D[cu.i].ab=0;cu.f=0;k=3;return false}
    cu.f+=dt;if(cu.f<(n+1<N?.16:.5))return false;if(++n<N){flash(e.x,e.y,1,2.2,P1);aro(e.x,e.y,1.1,P1,.3);k=1;cu=null;e.alz=-6;return false}e.nomira=0;e.cd=max(e.cd,1.5);return fin()}) };
  // ultimo: la oscuridad avanza por la sala; hay que salir por la puerta antes de que llegue
  const ultimo=(e,p,fa)=>{ empieza(e);const T=.8,D=2.9-.18*fa,q=yo();let t=0,k=0,f=null,a=0,L=0,sa=0,mj=-1;for(let i=0;i<10;i++){const b=R()*6.28,l=tope(q.x,q.y,b,4.6);if(l>mj){mj=l;a=b;L=l}}L=max(1.6,L-.5);const px=q.x+cos(a)*L,py=q.y+sin(a)*L,x0=q.x-cos(a)*4.6,y0=q.y-sin(a)*4.6,LT=4.6+L;e.a=mira(e);so('z_carga');actor(e,'n_taunt_battlecry',{T:.5,ent:.15,hasta:T+.5,quieto:1});const es=escena({x:q.x,y:q.y,A:9,modo:0,col:P1,dur:T+D+1,en:.6,sal:.6,noche:.6,luz:.15,prio:1});
   pend(dt=>{t+=dt;const fin=()=>{if(f)f.fin=1;e.meta=null;acaba(e);return true};if(!vale(e))return fin();const o=yo();f=vano(f,px,py,a+PI,1.15);if(f)f.z=-2.7*(1-sua(0,.45,t));
    const u=max(0,(t-T)/D),F_=LT*(u*.35+u*u*.65);for(const s of[-1,1])ya({tipo:F.COLUMNA,c:s>0?P1:SEG,x:px+s*.18,y:py,z:.1,w:.7,h:2.3,u:.35});ya({tipo:F.ANILLO,c:SEG,x:px,y:py,z:.05,w:2.1,h:2.1*EY,u:.3});for(let i=0;i<4;i++){const l=((t*1.6+i/4)%1)*lejos(o.x,o.y,px,py),b=Math.atan2(py-o.y,px-o.x);if(!sa)ya({tipo:F.CHISPA,c:SEG,x:o.x+cos(b)*l,y:o.y+sin(b)*l,z:.12,w:.3,u:.2})}
    e.meta=!sa&&t>T*.6?[px,py]:null;if(!sa&&lejos(o.x,o.y,px,py)<.95&&t>.5){sa=1;so('z_estrella');flash(px,py,1,2.8,SEG);aro(px,py,1.5,SEG,.4)}
    if(t<T)return false;if(!k){k=1;so('jefe');tiembla(.4)}
    // la noche que avanza: muro de sombra con manos de humo
    const nx=-sin(a),ny=cos(a);for(let i=cuan(9,dt);i>0;i--){const s=(R()-.5)*9,b=F_-R()*2.4,x=x0+cos(a)*b+nx*s,y=y0+sin(a)*b+ny*s;pon({tipo:F.HUMO,c:R()<.25?[.10,.26,.28]:[.03,.05,.07],x,y,z:.1+R()*1.1,vx:cos(a)*1.5,vy:sin(a)*1.5,vz:.5,w:1.5,w1:2.6,h:1.3,h1:2.3,r:R()*6,d:.6})}for(let i=-5;i<5;i++){const w0=.25*sin(t*6+i*1.4),w1=.25*sin(t*6+(i+1)*1.4),b=F_;linea(x0+cos(a)*(b+w0)+nx*i*.95,y0+sin(a)*(b+w0)+ny*i*.95,x0+cos(a)*(b+w1)+nx*(i+1)*.95,y0+sin(a)*(b+w1)+ny*(i+1)*.95,.10,.22,RO,.25)}
    if((t*2.6|0)!==((t-dt)*2.6|0))so('z_puno');const fo=(o.x-x0)*cos(a)+(o.y-y0)*sin(a);
    if(!sa&&fo<F_-.15){sa=2;so('z_golpe');flash(o.x,o.y,1,3,RO);tiembla(.6);hiere(e,rG(e,1.4),(m,n)=>lejos(m,n,o.x,o.y)<.6)}
    if(u<1&&!(sa&&u>.92))return false;so('z_roca');es.onda(1);flash(px,py,1,3,P1);if(sa===1)e.cd=max(e.cd,2.2);else e.cd=max(e.cd,1.2);return fin()}) };
  J('c198',bas(2.7,[['h_at_horizontal','der'],['c_punch','piso'],['h_at_backhand','izq']],P1,P2),4.8,[{n:'puertas',f:puertas},{n:'ultimo',f:ultimo}]); }

 // ===== El Ultimo Jardinero: ya no queda jardin, pero el sigue podando
 { const G1=[.55,.95,.25],G2=[.92,1,.65],CA=[1,.50,.10],AC=[.80,.90,.95],RO=[1,.17,.08];
  // tijera: dos hojas enormes salen de sus manos y se cierran; hay que salirse antes del corte
  const tijera=(e,p,fa)=>{ empieza(e);const N=3+fa,AV=1.08-.05*fa,CI=.16,PA=.42,L=6.2,W0=.82;let t=0,v=0,k=0,a=mira(e),A=null,B=null;e.a=a;e.nomira=1;so('z_metal');const es=escena({x:e.x,y:e.y,A:8,modo:0,col:G1,dur:(AV+CI+PA)*N+.6,en:.5,sal:.6,noche:.4,luz:.2,prio:1}),pone=()=>{t=0;k=0;actor(e,'m_1h_magic_at_02',{T:AV,ent:.15,hasta:AV+CI+PA*.8});so('z_metal')};pone();
   pend(dt=>{t+=dt;const fin=()=>{if(A)A.fin=1;if(B)B.fin=1;e.nomira=0;acaba(e);return true};if(!vale(e))return fin();if(t<AV*.42){a+=dif(mira(e),a)*min(1,dt*5);e.a=a}
    const u=min(1,t/AV),ci=max(0,min(1,(t-AV)/CI)),sn=t<AV?W0*sua(0,.4,u)+.05*sin(t*18)*(u>.6?1:0):W0*(1-ci*ci)+(t>AV+CI?W0*.0:0),op=max(.02,sn),x=e.x+cos(a)*.5,y=e.y+sin(a)*.5,h=t>AV+CI?max(0,1-(t-AV-CI)/PA):1;
    const mk=(f,s)=>f||figura('hoja_t',{fijo:1,x,y,z:.7,s:1,c:AC,d:G2,b:[.52,.58,.60],a:a+s*op,t:30,con:.03});A=mk(A,1);B=mk(B,-1);for(const[f,s]of[[A,1],[B,-1]])if(f){f.x=x;f.y=y;f.z=.55+.25*(s>0?1:0);f.a=a+s*op;f.gi=s>0?0:PI;f.s=(v===0?min(1,t/.3):1);f.bri=u>.75&&t<AV?.3:0}
    if(t<AV){abanico(x,y,a,W0*sua(0,.3,u),L);return false}
    for(const s of[1,-1])for(let i=0;i<4;i++){const l=2+i*1.2;if(ci<1)ya({tipo:F.ESTELA,c:G2,x:x+cos(a+s*(op+.08))*l,y:y+sin(a+s*(op+.08))*l,z:.6,w:1.3,h:.5,r:giro(a+s*(op+PI/2)),u:.35})}
    if(ci>=1&&!k){k=1;so('z_tajo');so('z_golpe');so('z_metal');tiembla(.5);es.onda(.8);for(let i=0;i<20;i++){const l=.6+R()*(L-.6);pon({tipo:i%2?F.HOJA:F.CHISPA,c:i%2?G1:AC,x:x+cos(a)*l,y:y+sin(a)*l,z:.5,vx:(R()-.5)*6,vy:(R()-.5)*5,vz:2+R()*3,g:7,w:.34,h:.34,r:R()*6,d:.7})}pon({tipo:F.HAZ,c:G2,x:x+cos(a)*L/2,y:y+sin(a)*L/2,z:.5,w:hip(cos(a)*L,sin(a)*L*EY),h:1,h1:.02,r:Math.atan2(sin(a)*EY,cos(a)),d:.35});hiere(e,rG(e,1.05),(m,n)=>{const d=lejos(m,n,x,y);return d<L&&Math.abs(dif(Math.atan2(n-y,m-x),a))<W0+.04})}
    if(t<AV+CI+PA)return false;if(++v<N){pone();return false}e.cd=max(e.cd,1.3);return fin()}) };
  // calabazas: las siembra, engordan a la vista, y mientras mas gordas mas grande revientan
  const calabazas=(e,p,fa)=>{ empieza(e);const T=.55,N=5+fa,E=.34,CR=1.75,q=yo(),P=[],S=[];let t=0,x0=q.x,y0=q.y;e.a=mira(e);so('z_raiz');actor(e,'c_swiping',{T,ent:.15,hasta:1.1});const b0=R()*6.28,es=escena({x:q.x,y:q.y,A:8,modo:0,col:CA,dur:T+N*E+CR+1.4,en:.5,sal:.6,noche:.45,luz:.25,prio:1});for(let i=0;i<N;i++){const b=b0+i*2.4,l=i===0?.2:1.7+(i%3)*.75,[x,y]=libre(q.x+cos(b)*l,q.y+sin(b)*l*.95,q.x,q.y);P.push({x,y,t:-T-i*E,rm:[1.25,1.75,2.2][i%3],f:null,a:R()*6})}
   pend(dt=>{t+=dt;const fin=()=>{P.forEach(o=>o.f&&(o.f.fin=1));acaba(e);return true};if(!vale(e))return fin();let viv=0,an=null;
    for(const o of P){o.t+=dt;if(o.bum)continue;viv=1;if(o.t<0){if(o.t>-.4){const m=mano(e,'manD'),w=1+o.t/.4;pon({tipo:F.PIEDRA,c:[.85,.72,.40],x:m.x+(o.x-m.x)*w,y:m.y+(o.y-m.y)*w,z:m.z*(1-w)+1.6*4*w*(1-w)*.6,w:.2,h:.2,d:.08})}continue}
     if(!o.f){o.f=figura('calabaza',{fijo:1,x:o.x,y:o.y,z:0,s:.1,c:CA,d:[1,.86,.30],b:[.86,.38,.07],a:o.a,t:20,con:.035});so('z_raiz');polvo(o.x,o.y,4,1.2);if(e.esp&&R()<.6)actor(e,'n_1h_cast_spell_01',{T:.3,ent:.1,hasta:.7})}
     const u=min(1,o.t/CR),s=(.35+.42*o.rm)*(1-Math.pow(1-u,2))*(1+.05*sin(o.t*16)*u),r=o.rm;if(o.f){o.f.s=max(.1,s);o.f.gi=.08*sin(t*7+o.x);o.f.bri=u>.7?(t*14|0)%2?.45:.05:0;o.f.a=o.a+.2*sin(t*2)}zona(o.x,o.y,r,u);
     if(an){for(let i=0;i<6;i++){const w=i/6,v=(i+1)/6,g=k=>[an.x+(o.x-an.x)*k-(o.y-an.y)*.12*sin(k*9),an.y+(o.y-an.y)*k+(o.x-an.x)*.12*sin(k*9)],A=g(w),B=g(v);linea(A[0],A[1],B[0],B[1],.06,.16,[.05,.16,.02],.2)}}an=o;
     if(u<1)continue;o.bum=1;if(o.f)o.f.fin=1;so('z_golpe');so('z_puno');tiembla(.3+.1*r);es.onda(.4+.2*r);gol(o.x,o.y,r,CA,[1,.86,.30],.8);for(let i=0;i<14;i++){const g=R()*6.28,v=2+R()*4*r;pon({tipo:F.PIEDRA,c:i%3?[.90,.42,.08]:[.98,.78,.30],x:o.x,y:o.y,z:.5,vx:cos(g)*v,vy:sin(g)*v*.8,vz:3+R()*4,g:10,w:.30,h:.30,d:.8})}hiere(e,rG(e,.55+.2*r),(m,n)=>lejos(m,n,o.x,o.y)<r);const n=6;for(let i=0;i<n;i++)S.push([o.x,o.y,o.a+i/n*6.283,0])}
    for(let i=S.length-1;i>=0;i--){const s=S[i];s[3]+=dt;s[0]+=cos(s[2])*5.5*dt;s[1]+=sin(s[2])*5.5*dt;const [x,y,g,d]=s;if(d>.75||X.pared(x,y)){S.splice(i,1);continue}ya({tipo:F.LANZA,c:G2,x,y,z:.5,w:.62,h:.34,r:giro(g),u:.2});ya({tipo:F.ESTELA,c:[1,.86,.30],x:x-cos(g)*.3,y:y-sin(g)*.3,z:.5,w:.7,h:.16,r:giro(g),u:.35});if(hiere(e,rL(e,.4),(m,n)=>lejos(m,n,x,y)<.38))S.splice(i,1)}
    if(viv||S.length)return false;e.cd=max(e.cd,1.2);return fin()}) };
  J('c202',bas(2.8,[['h_at_horizontal','der'],['h_at_downward','piso'],['h_at_backhand','izq']],G1,G2),4.8,[{n:'tijera',f:tijera},{n:'calabazas',f:calabazas}]); }
 firmas9(G);
}
