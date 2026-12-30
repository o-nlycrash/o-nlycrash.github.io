// La primera pelea: quien empieza cae directo en la calle del cementerio. Tres tandas cortas, un mini jefe y luego el templo, donde se explica lo que mas importa saber.
import {heroes,guarda,vmax} from './reglas.js'; import {TIPOS} from './combate.js'; import {F,pon} from './fx.js'; import {ec} from './eco.js'; import {precioAlma} from './objetos.js'; import {tienda} from './tienda.js'; import {OBJ,suma,cobra} from './depot.js';
const $=i=>document.getElementById(i),hip=Math.hypot; let C=null,k=-1,t=0,M=[],luz=null,lt=0,av=0; const h=()=>heroes[C.yo.i], quedan=()=>M.some(e=>e.vivo);
export const INI=[21.5,-37.2], TEMPLO=[21.9,-15.6];
export const enTuto=()=>k>=0;
function tipos(){ if(TIPOS.tu_rata)return; const q=(b,x)=>({...TIPOS[b],exp:0,botin:[],oculto:1,vuelve:1e9,...x});
 TIPOS.tu_rata=q('rata',{vida:45,max:5}); TIPOS.tu_esq=q('esqueleto',{vida:55,max:6,vel:1.45,cad:2.6});
 TIPOS.tu_jefe=q('esqueleto',{n:'El Sepulturero',jefe:1,vida:330,max:11,vel:1.35,cad:2.8,alc:2.1,r:.5,esc:3.3,alto:3.3,ti:[.75,1.1,1.25],col:[.5,.9,1],gana:'¡Venciste al Sepulturero!',golpe:{cada:4.6,rad:2.1,min:22,max:34}}) }
const sale=(q,x,y)=>{const e=C.CO.creaM(q,x,y,'');if(!e)return;e.sac=9;e.a=-1.57;M.push(e);for(let i=0;i<8;i++)pon({tipo:F.HUMO,c:[.40,.46,.52],x:x+(Math.random()-.5),y:y+(Math.random()-.5)*.6,z:.2,vx:0,vy:0,vz:1,w:.6,w1:1.5,d:.9})};
const lejos=(d,s=1)=>{const p=C.yo;let x=p.x+s*d;if(x>39||x<-10)x=p.x-s*d;return[x,Math.max(-38.2,Math.min(-36.2,p.y))]};
const P=[
 {tx:()=>'¡Los muertos salieron del cementerio! '+(C.toca?'Arrastra el dedo por la pantalla y camina hasta la luz.':'Camina hasta la luz con W A S D o con clic en el suelo.'),en(){luz=[C.yo.x+4.2,-37.2]},va:()=>luz,ok:()=>hip(C.yo.x-luz[0],C.yo.y-luz[1])<1.3,ya(){luz=null}},
 {tx:()=>C.toca?'¡Una rata! Deja apretado el botón rojo grande para pegarle.':'¡Una rata! Haz clic en ella, o deja apretado Espacio y apunta con el ratón.',en(){sale('tu_rata',...lejos(4));C.pulsa(1)},ya(){C.pulsa(0)},va:()=>M.find(e=>e.vivo),ok:()=>!quedan()},
 {tx:()=>'¡Vienen tres juntos! Cada tercer golpe seguido es un remate y pega más fuerte.'+(C.toca?' Arrastra el botón rojo para apuntar.':' Pegas hacia donde está el ratón.'),en(){const[x,y]=lejos(5);sale('tu_esq',x,y);sale('tu_esq',x+.9,y+.9);sale('tu_esq',x+.9,y-.7)},va:()=>M.find(e=>e.vivo),ok:()=>!quedan()},
 {tx:()=>'¡El Sepulturero! Cuando el suelo se ponga rojo, sal de ahí corriendo. Si te baja la vida, '+(C.toca?'toca la poción roja.':'pulsa F1: es la poción roja.'),en(){TIPOS.tu_jefe.vida=C.yo.i===4?210:C.yo.i>5?260:330;sale('tu_jefe',...lejos(6,-1));C.suena('jefe')},va:()=>M.find(e=>e.vivo),ok:()=>!quedan()},
 {tx:()=>'¡Le ganaste a tu primer jefe! Sigue la flecha hasta el templo y '+(C.toca?'toca':'pulsa E en')+' «Hablar con Padre Osric». Pídele ayuda: te cura gratis.',en(){premio()},va:()=>TEMPLO,ok:()=>tienda.abierta&&C.enTemplo()}];
function premio(){ if(ec('tut'),1){} const q=h(); if(!q.tut){q.tut=1;cobra(250);suma('vida',5);C.exp(120);guarda();C.suena('mision');C.CO.aviso('Ganaste 250 de oro, 5 pociones de vida y experiencia.',4)} }
function pone(n){ if(k>=0&&P[k]&&P[k].ya)P[k].ya(); k=n;t=0; if(n>=P.length||n<0)return acaba(1); P[n].en&&P[n].en(); $('gut').textContent=P[n].tx(); $('gun').textContent=(n+1)+' de '+P.length; $('gux').textContent='Saltar'; const g=$('gui');g.hidden=false;g.classList.remove('nu');void g.offsetWidth;g.classList.add('nu') }
function acaba(ens){ if(k>=0&&P[k]&&P[k].ya)P[k].ya(); k=-1;luz=null;for(const e of M)if(e.vivo)C.CO.quitaM(e);M=[]; $('gui').hidden=$('gfl').hidden=true; h().gui=1;if(ens)h().v=vmax(h(),C.yo.i);guarda(); if(ens)leccion(()=>C.sigue());else C.sigue() }
export function arrancaT(c){ C=c; tipos(); h().gui='t'; guarda(); C.lleva(...INI); C.CO.traeMonstruos(1); $('gux').onclick=()=>acaba(0); pone(0) }
export function pasoT(dt,flecha,tapa){ t+=dt; const q=P[k]; $('gui').style.visibility=tapa?'hidden':''; if(luz&&(lt-=dt)<=0){lt=.12;pon({tipo:F.CHISPA,c:[1,.8,.35],x:luz[0]+(Math.random()-.5)*1.1,y:luz[1]+(Math.random()-.5)*.8,z:.1,vx:0,vy:0,vz:1.6,w:.2,w1:.04,d:.9});if((av=(av+1)%7)===0)pon({tipo:F.ANILLO,c:[1,.75,.3],x:luz[0],y:luz[1],z:.06,w:.5,h:.38,w1:2.6,h1:2,d:.9})}
 const p=h(),m=vmax(p,C.yo.i); if(k<4&&p.v<m*.3&&quedan()){p.v=Math.round(m*.6);C.CO.curado&&C.CO.curado(1);C.CO.aviso('Alguien te cuida: recuperas vida. En una pelea de verdad usa la poción roja a tiempo.',4)}
 for(const e of M)if(e.vivo&&e.sac<2)e.sac=9; if(t>.8&&q.ok())return pone(k+1); const d=q.va&&q.va(); flecha(!tapa&&d&&(d.length?d:[d.x,d.y])) }
// ---------- lo que hay que saber: tarjetas que se pasan
const TAR=()=>{const n=Math.max(8,h().n);return[
 ['cura','Curarte es gratis','El sacerdote de cualquier templo te devuelve toda la vida y el maná. No cobra nunca y puedes volver las veces que quieras.'],
 ['renacer','Tu ciudad','Si caes, revives en el templo de la ciudad donde eres residente. Ahora es el Pueblo de las Cenizas. Para vivir en otra ciudad pagas una sola vez, en su templo.'],
 [OBJ.am_alma.i,'Tu mochila','Desde el nivel 8, si caes se te cae la mochila con todo, oro incluido. El amuleto del alma lo evita: póntelo y se rompe él en vez de caerse la mochila. Lo vende el sacerdote, uno a la vez. Al nivel 8 cuesta '+precioAlma(8).toLocaleString('es')+' de oro.'],
 ['gracia','Tu experiencia','Al caer también pierdes un poco de experiencia. Las bendiciones del templo bajan esa pérdida. Puedes llevar hasta cinco y se gastan al caer.'],
 [OBJ.oro.i,'Tu oro','El oro que guardas en el banco nunca se pierde. Guárdalo antes de ir a una cueva difícil.'],
 ['mapa','Y ahora, a jugar','Abre el mapa y toca un lugar: caminas solo hasta allá. Los vecinos con «!» dan misiones, tu maestro te enseña habilidades y el herrero vende equipo. Tobías tiene tu primera misión.']]};
export function leccion(fin){ let i=0; const L=TAR(),d=document.createElement('div'); d.id='tuc'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); tienda.cierra&&tienda.cierra(); document.body.append(d); C&&C.para&&C.para(1);
 const cierra=()=>{d.remove();C&&C.para&&C.para(0);fin&&fin()}, pinta=()=>{const[ic,ti,tx]=L[i];d.innerHTML=`<div class="tj"><i>${ic[0]==='<'?ic:(C&&C.ico(ic))||OBJ.mapa&&OBJ.mapa.i||''}</i><h3></h3><p></p><nav>${L.map((_,j)=>`<u${j===i?' class="ya"':''}></u>`).join('')}</nav><div class="bo"><button class="at"${i?'':' hidden'}>Atrás</button><button class="sg"></button></div></div>`;d.querySelector('h3').textContent=ti;d.querySelector('p').textContent=tx;const s=d.querySelector('.sg');s.textContent=i<L.length-1?'Siguiente':'¡Listo!';s.onclick=()=>{if(++i>=L.length)cierra();else pinta()};d.querySelector('.at').onclick=()=>{i--;pinta()};s.focus({preventScroll:true})}; pinta() }
export const pruebaT={get k(){return k},pone,P,M:()=>M,acaba};
if(typeof __PRUEBA__!=='undefined'&&__PRUEBA__)globalThis.TUTO=pruebaT;
