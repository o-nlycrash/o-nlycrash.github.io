// El Vórtice: un agujero negro que jala, levanta y hace girar a los monstruos, los aplasta y los avienta. La fisica es de verdad: peso, velocidad, giro, choques entre ellos y contra las paredes.
import {F,pon,ya,estalla} from './fx.js'; import {figura,hayFig} from './figuras.js'; import * as T from 'three';
const R=Math.random,PI=Math.PI,hip=Math.hypot,cos=Math.cos,sin=Math.sin,min=Math.min,max=Math.max,sua=(a,b,x)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const VIO=[.62,.26,1],ROS=[1,.48,.88],BLA=[1,.93,1],OSC=[.24,.08,.42];
export const TV={tira:.26,abre:.56,jala:2.35,junta:.24}; // tiempos: cuando sale de la mano, cuando se abre, cuanto jala y cuanto tarda en cerrarse
// lo que pesa cada cuerpo: un lobo vuela, un golem apenas se levanta
export const peso=e=>max(.65,min(2.6,.7+(e.D.alto-1.35)*.62+(e.D.r-.32)*1.6));
export const cuerpo=e=>e.vo||(e.vo={z:0,vx:0,vy:0,vz:0,g:0,vg:0,t:0,ax:R()*6.28,libre:0,cho:0});
// ---------- lo que se ve en toda la pantalla: el espacio doblado y la espiral en el suelo
export const VIVOS=[]; // vortices abiertos: otros poderes los pueden prender o reventar
export const VISTA={vo:null,vw:null,vr:null,due:null,modo:0,luz:0,col:[.42,.15,.85],noche:0};
export function vortice(K){ const {X,espera,anima,ALZAS,punta,tiembla,estado,giro,dana}=K;
 return ({p,e,D,H})=>{ const x=e.x,y=e.y,A=H.rad,aj=K.ajeno(),mov_=X.movilV,N=mov_?26:46; anima(p,ALZAS[2]); K.suena('vortice');
  // una perla oscura sale del baston y se queda flotando
  espera(TV.tira,()=>{const o=punta(p),t=TV.abre-TV.tira;pon({tipo:F.DESTELLO,c:VIO,x:o.x,y:o.y,z:o.z,w:.5,w1:1.5,d:.2});pon({tipo:F.SOMBRA,c:VIO,x:o.x,y:o.y,z:o.z,vx:(x-o.x)/t,vy:(y-o.y)/t,vz:(1.25-o.z)/t,w:.5,w1:.9,d:t+.03});for(let k=0;k<10;k++)pon({tipo:F.CHISPA,c:k%2?VIO:ROS,x:o.x+(x-o.x)*k/10+(R()-.5)*.2,y:o.y+(y-o.y)*k/10,z:o.z+(1.25-o.z)*k/10+(R()-.5)*.2,w:.2,w1:.03,d:.4,e:k/10*t})});
  espera(TV.abre,()=>abre()); const est={t:0,B:new Map,tb:0,td:.45,fin:0},P=[...Array(N)].map((_,k)=>({a:R()*6.28,l:A*(.35+.75*R()),z:R()*1.9,v:.7+R()*.6,k}));
  const giraP=(a)=>giro(a+PI/2);
  function abre(){ tiembla(.16); VISTA.due=est;VISTA.modo=0;VISTA.col=[.42,.15,.85];VIVOS.push(est);est.x=x;est.y=y;est.A=A; pon({tipo:F.ONDA,c:VIO,x,y,z:.07,w:A*2.2,h:A*1.65,w1:.4,h1:.3,d:.4}); pon({tipo:F.NOVA,c:ROS,x,y,z:1.25,w:.6,w1:4,d:.3});
   // piedras que se despegan del suelo y entran en orbita
   if(hayFig())for(let k=0;k<(mov_?5:9);k++){const q={a:k*2.4+R(),l:A*(.5+.45*R()),z:-.3,s:.20+R()*.24,v:1.6+R()*.7,h:.5+R()*1.5,vx:0,vy:0,vz:0,sue:0},d=k*.06; const f=figura('roca',{fijo:1,x:x+cos(q.a)*q.l,y:y+sin(q.a)*q.l,z:-.3,s:q.s,c:[.62,.26,1],d:[1,.6,.95],b:[.34,.31,.36],e:d,t:4.4,Q:new T.Quaternion,mov(o,u,dt){ const t=est.t; q.g=(q.g||0)+dt*(3+q.v*2);
      if(!est.fin){ const k_=sua(0,.5,t-d); q.l=max(.62,q.l-dt*(.35+1.1/(q.l+.4))*k_); q.a+=dt*q.v*(1.1+2.2/(q.l+.3))*k_; q.z+=((q.h*(.55+.45*(1-q.l/A))+sin(t*3+q.v*9)*.12)-q.z)*min(1,dt*4); o.x=x+cos(q.a)*q.l;o.y=y+sin(q.a)*q.l;o.z=q.z; if(t>TV.jala){q.l=max(.15,q.l-dt*9);q.z+=(1.2-q.z)*min(1,dt*14)} }
      else { if(!q.sue){q.sue=1;const s=5+R()*4;q.vx=cos(q.a)*s;q.vy=sin(q.a)*s;q.vz=3+R()*4} q.vz-=13*dt;const nx=q.x_(o,dt),ny=o.y+q.vy*dt;if(X.pared(nx,ny)){q.vx*=-.35;q.vy*=-.35}else{o.x=nx;o.y=ny}o.z+=q.vz*dt;if(o.z<q.s*.4){o.z=q.s*.4;if(q.vz<-2){q.vz*=-.4;q.vx*=.6;q.vy*=.6}else{q.vz=0;q.vx*=.86;q.vy*=.86;q.g-=dt*(3+q.v*2)}} o.dis=sua(1,1.7,t-est.fin) }
      o.Q.setFromEuler(new T.Euler(q.g*.7,q.g,q.g*.3)) }}); q.x_=(o,dt)=>o.x+q.vx*dt; if(!f)break }
   K.pend(paso) }
  function paso(dt){ est.t+=dt; const t=est.t,f=sua(0,.45,t),cer=sua(TV.jala,TV.jala+TV.junta,t),yo=!aj;
   if(est.fin)return cola(dt);
   if((est.tb-=dt)<=0){est.tb=.12;for(const q of K.en(x,y,A))if(!q.otro&&!q.D.fijo&&q.g&&!est.B.has(q)){est.B.set(q,1);if(q.cg>0&&!q.D.jefe&&!q.rem)K.corta(q)}}
   const L=[...est.B.keys()].filter(q=>q.vivo&&q.g);
   for(const q of L){ const dx=x-q.x,dy=y-q.y,l=hip(dx,dy)||.01,ux=dx/l,uy=dy/l,ce=1-min(1,l/A);
    if(q.D.jefe){ if(!q.rem&&l>.9){const v=.75*f*dt,nx=q.x+ux*v,ny=q.y+uy*v;if(!X.pared(nx,ny)){q.x=nx;q.y=ny}} continue }
    const b=cuerpo(q),m=peso(q); b.libre=0;b.t=.3;q.man=null;q.an=null; if(!q.rem)q.st=max(q.st||0,.3);
    // jalon hacia el centro + giro alrededor, con el freno del aire
    const ar=f*(8+13/(l+.45)+cer*70)/m, vt=f*(5.4/(.75+l*.42))/Math.sqrt(m), va=b.vx*-uy+b.vy*ux, rep=l<1.2&&!cer?(1.2-l)*52:0;
    b.vx+=(ux*(ar-rep)-uy*(vt-va)*5)*dt; b.vy+=(uy*(ar-rep)+ux*(vt-va)*5)*dt; const fr=Math.exp(-2.9*dt); b.vx*=fr;b.vy*=fr;
    if(!q.rem)camina(X,q,b,dt);
    const tz=f*((.25+1.15*ce)/m+(cer*.5)+sin(t*4+b.ax)*.08); b.vz+=((tz-b.z)*22-b.vz*7)*dt; b.z=max(0,b.z+b.vz*dt); b.vg+=((2.2+6*ce)/m*f-b.vg)*min(1,dt*4); b.inc=(b.inc||0)+((.35+.85*ce)/Math.sqrt(m)*f-(b.inc||0))*min(1,dt*5); }
   // no se enciman: chocan entre ellos
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(!a.vo||!b.vo)continue;const dx=b.x-a.x,dy=b.y-a.y,l=hip(dx,dy)||.01,r=(a.D.r+b.D.r)*.92*(1-cer*.5);if(l>r)continue;const k=(r-l)*7,ma=peso(a),mb=peso(b),s=ma+mb;a.vo.vx-=dx/l*k*mb/s;a.vo.vy-=dy/l*k*mb/s;b.vo.vx+=dx/l*k*ma/s;b.vo.vy+=dy/l*k*ma/s}
   if(yo&&(est.td-=dt)<=0&&t<TV.jala){est.td=.75;for(const q of L)if(hip(q.x-x,q.y-y)<A*.9)dana(q,Math.round(D()*.12),{col:'#c38bff'})}
   if(f<1||(K.seg()&7)===0)tiembla(.05+.05*sua(1,TV.jala,t));
   pinta(dt,f,cer); if(t>=TV.jala+TV.junta)revienta(L); return false }
  function pinta(dt,f,cer){ const t=est.t,Z=1.25,lat=1+.035*sin(t*17),s=(2.9+.5*sua(.4,TV.jala,t))*f*lat*(1-.80*cer);
   ya({tipo:F.AGUJERO,c:est.fue?[1,.36,.06]:VIO,x,y,z:Z,w:s,h:s,r:-.16+.05*sin(t*1.3),u:min(1,f*1.2)});
   for(const q of P){ const k=.6+f; q.l-=dt*q.v*(1.0+2.6/(q.l+.35)+cer*14)*f; q.a+=dt*q.v*(1.0+3.6/(q.l+.3))*k; q.z+=(1.25-q.z)*dt*(1.1/(q.l+.3)); if(q.l<.38){if(cer)continue;q.l=A*(.85+.3*R());q.a=R()*6.28;q.z=R()*2} const c=est.fue?(q.k%3?[1,.42,.08]:[1,.85,.4]):q.k%5===0?BLA:q.k%3?VIO:ROS,w=(.45+.55*min(1,1/(q.l+.2)))*(.6+.5*f); ya({tipo:F.ESTELA,c,x:x+cos(q.a)*q.l,y:y+sin(q.a)*q.l,z:q.z,w:w*1.5,h:.20,r:giraP(q.a+.35),u:.12+.5*sua(A*.8,A*1.15,q.l)}) }
   if(R()<.5*f){const a=R()*6.28,l=A*(.7+.35*R());pon({tipo:F.PIEDRA,c:[.32,.29,.34],x:x+cos(a)*l,y:y+sin(a)*l,z:.05,vx:-cos(a)*3-sin(a)*3,vy:-sin(a)*3+cos(a)*3,vz:1.6+R(),g:.5,w:.14+R()*.12,w1:.05,vr:9,d:.7})}
   if(VISTA.due===est){VISTA.vo=[x,y,Z,A*1.25,f*(1-.2*cer)+cer*.9];VISTA.vw=[x,y,A*1.04,f];VISTA.vr=null;VISTA.luz=f*(.55+.1*sin(t*23));if(est.fue)VISTA.col=[1,.34,.06]} }
  function revienta(L){ VIVOS.splice(VIVOS.indexOf(est),1); est.fin=est.t; est.L=L; const yo=!aj; tiembla(.62); K.suena('vorticeb');
   pon({tipo:F.DESTELLO,c:BLA,x,y,z:1.2,w:2,w1:8.5,d:.26}); pon({tipo:F.NOVA,c:ROS,x,y,z:1.2,w:2,w1:9,d:.42}); pon({tipo:F.BOOM,c:VIO,x,y,z:1.1,w:1.6,w1:A*1.5,d:.55,r:R()*6}); for(let k=0;k<3;k++)pon({tipo:F.ONDA,c:k===1?ROS:VIO,x,y,z:.07,w:.6,h:.45,w1:A*(2.1+k*.55),h1:A*(1.58+k*.41),d:.42+k*.12,e:k*.06}); pon({tipo:F.QUEMA,c:OSC,x,y,z:.05,w:A*1.7,h:A*1.28,w1:A*1.75,h1:A*1.31,d:3.2,e:.03});
   for(let k=0;k<9;k++){const a=k/9*6.28+R()*.4;pon({tipo:F.GRIETA,c:VIO,x:x+cos(a)*A*.36,y:y+sin(a)*A*.33,z:.05,w:A*.3,h:.32,w1:A*.8,h1:.5,r:giro(a),d:1.7})}
   estalla(x,y,1.2,mov_?20:36,F.CHISPA,[VIO,ROS,BLA],{v:7.5,w:.2,vz:4,g:7,d:.9});
   for(const q of L){ let a=Math.atan2(q.y-y,q.x-x); if(hip(q.x-x,q.y-y)<.25)a=R()*6.28; if(!q.D.jefe){const b=cuerpo(q),m=peso(q),s=(8.6+R()*2.2)/m; b.vx=cos(a)*s;b.vy=sin(a)*s;b.vz=(4.6+R()*1.4)/Math.sqrt(m);b.vg=(7+R()*5)/m*(R()<.5?-1:1);b.libre=1;b.cho=0;b.pega=yo?()=>dana(q,Math.round(D()*.25),{col:'#ffd98a',gr:1}):null;q.go=1} if(yo){dana(q,Math.round(D()*.64),{gr:1,col:'#d9a2ff'});estado(q,H)} } }
  function cola(dt){ const u=(est.t-est.fin)/.55; if(VISTA.due!==est)return true; if(u>=1){VISTA.due=VISTA.vo=VISTA.vw=VISTA.vr=null;VISTA.luz=0;return true} VISTA.vo=[x,y,1.1,.001,0];VISTA.vr=[.4+u*A*1.7,.55,.95*(1-u)*(1-u)];VISTA.vw=[x,y,A*1.04,max(0,1-u*2.2)];VISTA.luz=1.5*(1-u)*(1-u);return false }
 } }
// un paso sin atravesar paredes; devuelve con que fuerza choco
export function camina(X,q,b,dt){ const sp=hip(b.vx,b.vy),n=max(1,Math.ceil(sp*dt/.16)); let g=0; for(let k=0;k<n;k++){const nx=q.x+b.vx*dt/n,ny=q.y+b.vy*dt/n;if(!X.pared(nx,q.y))q.x=nx;else{g=max(g,Math.abs(b.vx));b.vx*=-.38} if(!X.pared(q.x,ny))q.y=ny;else{g=max(g,Math.abs(b.vy));b.vy*=-.38}} return g }
const Q1=new T.Quaternion,Q2=new T.Quaternion,ex=new T.Vector3,EZ=new T.Vector3(0,0,1),v1=new T.Vector3;
// despues de dibujar al monstruo: si esta en el aire, aqui se mueve, gira, cae, rebota y se levanta
export function vuela(e,dt,X,K){ const b=e.vo,g=e.g; if(!b||!g)return;
 if(b.libre){ if(b.z>0||b.vz>0){ b.vz-=14*dt;b.z+=b.vz*dt;b.g+=b.vg*dt; if(!e.rem){const h=camina(X,e,b,dt);if(h>3.4&&!b.cho){b.cho=1;K.tiembla(.24);K.suena('pega');const a=Math.atan2(b.vy,b.vx);if(e.vivo){K.numero(e.x,e.y,min(e.D.alto,2.3)+.9,'¡Contra la pared!','#ffd98a',1);b.pega&&b.pega()}estalla(e.x,e.y,b.z+.8,12,F.PIEDRA,[[.45,.43,.46],[.30,.28,.32]],{v:3,w:.24,vz:2.6,g:9,d:.7,vr:9});pon({tipo:F.NOVA,c:[1,.85,.6],x:e.x,y:e.y,z:b.z+.8,w:.5,w1:2.4,d:.24})}}
   if(!e.rem&&e.vivo&&!b.suave)e.st=max(e.st||0,.3);
   if(b.z<=0&&b.vz<0){ b.z=0; /* un empujoncito no levanta polvo: solo las caidas de verdad */ for(let k=b.vz>-2.2?6:0;k<6;k++){const a=k*1.05;pon({tipo:F.HUMO,c:[.36,.33,.38],x:e.x+cos(a)*.3,y:e.y+sin(a)*.25,z:.12,vx:cos(a)*1.3,vy:sin(a),vz:.5,w:.3,w1:.9,d:.5})} if(b.vz<-3.2){b.vz*=-.34;b.vx*=.55;b.vy*=.55;b.vg*=.5}else{b.vz=0;b.libre=0;b.t=.55;b.para=1;if(e.vivo&&!e.rem&&!b.suave)e.st=max(e.st||0,.95)} if(b.cae){const f=b.cae;b.cae=null;f()} } } else {b.libre=0;b.t=.3;b.para=1} }
 else if((b.t-=dt)<=0||b.para){ // se acomoda y se pone de pie
   b.vx*=Math.exp(-7*dt);b.vy*=Math.exp(-7*dt);if(!e.rem&&hip(b.vx,b.vy)>.3)camina(X,e,b,dt); const k=min(1,dt*6),o=Math.round(b.g/(2*PI))*2*PI; b.g+=(o-b.g)*k;b.inc=(b.inc||0)*(1-k);b.z=max(0,b.z-dt*4);b.vg=0; if(Math.abs(b.g-o)<.03&&b.inc<.03&&b.z<=0&&b.t<=0){e.vo=null;g.rotation.set(0,0,e.a);return} }
 else e.a+=b.vg*dt*.8;
 if(!g.visible)return; const c=min(1.3,e.D.alto*.48),z=g.position.z+b.z /* cada cuerpo ya trae su altura */; ex.set(cos(b.ax),sin(b.ax),0); Q1.setFromAxisAngle(ex,b.g+(b.inc||0)); Q2.setFromAxisAngle(EZ,e.a); g.quaternion.multiplyQuaternions(Q1,Q2); v1.set(0,0,c).applyQuaternion(Q1); g.position.set(e.x-v1.x,e.y-v1.y,z+c-v1.z) }
