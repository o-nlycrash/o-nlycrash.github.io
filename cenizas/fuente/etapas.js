// El camino de quien empieza (nivel 1 a 20) y el aviso de los lugares que todavia te quedan grandes.
import * as MU from './mundo.js'; import {nivelS} from './niveles.js';
const $=i=>document.getElementById(i);
// etapas: nombre, de que nivel a que nivel, misiones en el orden en que conviene hacerlas, donde se caza
export const ETA=[
 {n:'Cripta bajo el cementerio',a:1,b:6,m:['ratas','colas','luz','huesos','acero','guardian'],en:[31.5,-35.2]},
 {n:'Bosque de las Sombras',a:6,b:9,m:['lobos','abrigos','redes','bandidos','aranas'],en:[192,-17]},
 {n:'Puerto Bruma y sus alcantarillas',a:8,b:12,m:['faro','quilla','llave','plaga','negro','valvulas','ahogados','marea'],en:[274.2,-27.4]},
 {n:'Fosas de Ceniza, bajo la cripta',a:10,b:15,m:['brasas','caidos','senor'],en:[142,-6]},
 {n:'Valdoria, la capital',a:10,b:20,m:['valdoria_h','valdoria_j','mon_caballo','valdoria_t'],en:[1760,900]}];
export const HASTA=20;
// que tanto te queda grande un lugar: 0 bien, 1 dificil, 2 peligroso
export const riesgo=(L,n)=>!L?0:L>n*1.35+6?2:L>n*1.12+3?1:0, COL=['#9fdc8a','#ffd45e','#ff7a62'];
// de que nivel son los monstruos donde estas (0: no hay)
const SALA=[[330,10],[257,0],[170,7],[110,12],[60,4]];
export function nivelAqui(x,y){ if(x<900){for(const[a,n]of SALA)if(x>a)return n;return 0} if(!MU.hayMundo())return 0; if(MU.abajo(x)){const p=MU.pisoEn(x,y);return p&&!p.ave?p.ni:0} if(MU.casaActual()||MU.ciudadEn(x,y,8))return 0; const R=MU.regionEn(x,y); return R?nivelS(MU.datos(),x-MU.X0,y,R):0 }
// el siguiente paso: lo dice misiones.js, que sabe como va cada una. q(id): estado; niv: nivel
export function siguiente(est,niv){ if(niv>HASTA)return null; for(const e of ETA){ if(niv+1<e.a)break; for(const id of e.m){const s=est(id);if(s==='di'||s==='cu'||s==='co')return{id,s,e}} } const e=[...ETA].reverse().find(e=>niv>=e.a)||ETA[0]; return{id:'',s:'caza',e} }
export function hojaCamino(est,niv){ if(niv>HASTA)return''; const v=ETA.map(e=>{const c=e.m.filter(k=>est(k)==='ok').length;return{e,c,ya:c===e.m.length||niv>e.b+3}}),ac=v.findIndex(q=>!q.ya&&niv+1>=q.e.a); return'<h3>Tu camino<span>Hasta el nivel '+HASTA+'</span></h3><ol class="cam">'+v.map((q,i)=>`<li class="${q.ya?'ya':i===ac?'aq':niv+1<q.e.a?'no':''}"><b>${q.e.n}</b><small>Nivel ${q.e.a} a ${q.e.b} · ${q.c} de ${q.e.m.length} misiones</small>${i===ac?`<button data-w="${i}">Ver en el mapa</button>`:''}</li>`).join('')+'</ol>' }
// aviso al entrar a un lugar peligroso, y el nivel del lugar junto a su nombre
let C,t=0,ult='',seg='',ov=0,VI=new Map(); const lee=()=>{const n=nivelAqui(C.yo.x,C.yo.y);return n?Math.max(1,Math.round(n)):0};
export function pasoEtapa(dt){ if(!C||(t-=dt)>0)return; t=.4; if((ov-=.4)<=0&&!$('pel').hidden)$('pel').hidden=true; const n=lee(),yo=C.nivel(),r=riesgo(n,yo),s=n+'|'+r; if(s!==ult){ult=s;const e=$('luni');e.textContent=n?'niv. '+n:'';e.style.color=COL[r]}
  const k=C.lugar(); if(r<2){seg='';if($('pel').hidden===false&&ov<3)$('pel').hidden=true;return} if(k===seg||C.quieto())return; seg=k; const a=performance.now(); if(a-(VI.get(k)||-1e9)<12e4)return; VI.set(k,a); $('pel').innerHTML=`<b>Zona peligrosa</b><span>Monstruos de nivel ${n}. Tú eres nivel ${yo}.</span>`; $('pel').hidden=false; ov=5.2; C.suena() }
export function arrancaEtapas(c){ C=c }
