// Primeros minutos: una indicacion a la vez, con flecha hacia donde hay que ir. Solo sale a quien empieza.
import {heroes,guarda,vmax} from './reglas.js'; import {cuenta,mochila} from './depot.js'; import {de_} from './misiones.js'; import {ventana} from './depot.js'; import {tienda} from './tienda.js';
const $=i=>document.getElementById(i),hip=Math.hypot; let C=null,k=-1,t=0,ini=null,tt=0; const h=()=>heroes[C.yo.i], todo=()=>mochila().reduce((a,o)=>a+o[1],0), vec=n=>C.NPCS.find(p=>p.n===n), ratas=()=>(h().bes||{}).rata||0;
const CRIPTA=[31.5,-35.2], P=[
 {tx:()=>C.toca?'Arrastra el dedo por la pantalla para caminar.':'Camina con W A S D, o haz clic en el suelo.',en(){ini=[C.yo.x,C.yo.y]},ok:()=>hip(C.yo.x-ini[0],C.yo.y-ini[1])>2.5},
 {tx:()=>'Tobías necesita ayuda. Sigue la flecha y '+(C.toca?'toca':'pulsa E en')+' «Hablar con Tobías».',va(){const p=vec('Tobías');return p&&[p.x,p.y]},ok:()=>{const m=de_('Tobías');return !m||m.t!=='nueva'}},
 {tx:()=>'Las ratas están en la cripta. Sigue la flecha hasta el cementerio y baja.',va:()=>C.yo.x<60?CRIPTA:null,ok:()=>C.yo.x>60&&C.yo.x<115},
 {tx:()=>C.toca?'Toca una rata, o el botón rojo, y tu personaje la atacará solo.':'Haz clic en una rata, o pulsa Espacio, y tu personaje la atacará solo.',en(){ini=ratas()},ok:()=>ratas()>ini},
 {tx:()=>'¡Bien! Acércate al cuerpo y '+(C.toca?'toca':'pulsa Q o')+' «Abrir cuerpo». Elige qué te llevas, o toma todo.',en(){ini=todo()},ok:()=>todo()>ini,max:40},
 {tx:()=>'Con poca vida usa la poción roja'+(C.toca?'':' (F1)')+'. La azul'+(C.toca?'':' (F2)')+' es maná, para lanzar hechizos.',ok:()=>0,max:9},
 {tx:()=>'Acaba con 8 ratas y vuelve con Tobías por tu recompensa. Con el oro, Borgan te vende mejores armas.',ok:()=>0,max:11}];
function pon(n){ k=n; t=0; h().gui=n>=P.length?-1:n; guarda(); if(n>=P.length||n<0){k=-1;$('gui').hidden=$('gfl').hidden=true;return} P[n].en&&P[n].en(); $('gut').textContent=P[n].tx(); $('gun').textContent=(n+1)+' de '+P.length; $('gui').hidden=false; $('gui').classList.remove('nu');void $('gui').offsetWidth;$('gui').classList.add('nu') }
export function arrancaGuia(c){ C=c; $('gux').onclick=()=>pon(P.length); const q=h(); if(q.gui===-1)return; if(q.gui===undefined&&(q.exp>0||q.n>1||C.prueba)){q.gui=-1;return} pon(Math.max(0,q.gui|0)); }
export function pasoGuia(dt){ if(k<0)return; t+=dt; const q=P[k],tapa=ventana.abierta||tienda.abierta||C.ocupado(); $('gui').style.visibility=tapa?'hidden':''; if(q.ok()||q.max&&t>q.max&&!tapa)return pon(k+1); if(h().n>=6)return pon(P.length); if((tt-=dt)>0)return; tt=.05;
  const d=!tapa&&q.va&&q.va(),f=$('gfl'); if(!d||hip(d[0]-C.yo.x,d[1]-C.yo.y)<1.6){f.hidden=true;return} let[x,y]=C.aPant(d[0],d[1]); const W=C.ancho(),H=innerHeight,[a,b]=C.aPant(C.yo.x,C.yo.y+.9),l=hip(x-a,y-b)||1,R=Math.min(W,H)*.27; const ux=(x-a)/l,uy=(y-b)/l,r=Math.min(R,l*.8); f.hidden=false; f.style.transform=`translate(${a+ux*r}px,${b+uy*r}px) rotate(${Math.atan2(uy,ux)}rad)`; }
export const pruebaG={pon,paso:pasoGuia,get k(){return k}};
