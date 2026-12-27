// Lo que comparten las habilidades nuevas de paladin, druida, invocador y monje
import {F,pon,ya} from './fx.js'; import {cuerpo} from './vortice.js';
export const R=Math.random,PI=Math.PI,hip=Math.hypot,cos=Math.cos,sin=Math.sin,min=Math.min,max=Math.max,sua=(a,b,x)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
export const BLA=[1,.96,.92],ORO=[1,.80,.34],AMB=[1,.52,.14],FUE=[1,.42,.08],ACE=[.74,.85,1],RAY=[.52,.48,1],CEL=[.36,.78,1],VER=[.42,.95,.38],HOJ=[.36,.74,.28],TIE=[.46,.36,.26],HIE=[.55,.86,1],ANI=[.32,.95,.78],VIO=[.62,.26,1],CAR=[1,.20,.12],VEN=[.62,1,.22];
export function utiles(K,U,Z){ const {X,lista,ve,suena,estado}=K,{vale,ang}=U,{pend,llega}=Z,MV=X.movilV,aj=()=>K.ajeno();
 const cada=(t,dt,s)=>(t/s|0)!==((t-dt)/s|0), agarra=q=>{const b=cuerpo(q);b.libre=0;b.t=.3;b.para=0;q.man=q.an=null;if(!q.rem)q.st=max(q.st||0,.3);return b}, sujeta=(q,x,y)=>{if(!X.pared(x,y)){q.x=x;q.y=y;return 1}};
 const cerca=(x,y,A,no)=>lista().filter(q=>q!==no&&!q.D.fijo&&hip(q.x-x,q.y-y)<=A+q.D.r&&ve({x,y},q)).sort((a,b)=>hip(a.x-x,a.y-y)-hip(b.x-x,b.y-y));
 const alto=q=>1+(q.vo?q.vo.z:0), corte=(q,c,r,w=2.4,e=0)=>pon({tipo:F.ESTELA,c,x:q.x,y:q.y,z:alto(q),w:w*.4,w1:w,h:.5,h1:.08,r,d:.22,e});
 // algo mio que dura: se corta si lo vuelvo a lanzar, si muero o si se acaba el apoyo. f(t,dt,k); k sube al empezar y baja al final
 const dura=(p,b,s,f,fin)=>{const w='du_'+b,n=p[w]=(p[w]||0)+1,m=U.mio(p);if(m)K.pon_bufo(p,b,s);let t=0;pend(dt=>{t+=dt;if(p[w]===n&&t<s&&p.g&&p.vivo!==false&&(!m||t<.3||p.buf&&p.buf[b]>0)){f(t,dt,min(1,t/.3)*min(1,(s-t)/.4));return false}fin&&fin(p[w]===n);return true})};
 const mueve=(p,x,y,s,f,fin)=>{const m=U.mio(p),o={x:p.x,y:p.y},q=llega(p,Math.atan2(y-p.y,x-p.x),hip(x-p.x,y-p.y));let t=0;pend(dt=>{t+=dt;const u=min(1,t/s),w=u*(2-u),a=o.x+(q.x-o.x)*w,b=o.y+(q.y-o.y)*w;if(m){p.x=a;p.y=b}f&&f(a,b,dt,u);if(u<1)return false;fin&&fin(q.x,q.y);return true})};
 return{MV,aj,cada,agarra,sujeta,cerca,alto,corte,dura,mueve} }
