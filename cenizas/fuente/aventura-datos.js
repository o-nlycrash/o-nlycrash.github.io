// La Senda de las Cinco Puertas: aventura en equipo. Datos y cuentas que usan el juego y el servidor.
import {ZONAS} from './aventura-mapa.js'; import {EQ} from './objetos.js'; export {ZONAS};
export const SENDA='La Senda de las Cinco Puertas', MINJ=3, MAXJ=5, VIDAS=10, DURAV=45*6e4, LISTO=45e3;
export const DIF=[{n:'Senda abierta',min:70,nv:80,q:'c'},{n:'Senda profunda',min:180,nv:200,q:'m'},{n:'Senda sin retorno',min:320,nv:350,q:'s'}];
// quien sale en cada zona, por dificultad
export const QUIEN=[[['lagartom','elfo','ara2'],['matri','lagaf','raizc'],['cazae','devor','ent']],[['caid2','acol2','gargola'],['liche','verdu','vampn'],['lichea','huesog','sombr']],[['demoniete','golem','quem2'],['averno','demonio','magma'],['infer','diabl','magma']],[['golemh','yeti','dragonh'],['venti','coloh','yetip'],['jineh','sierp','coloh']],[['cultista','demoniete','gargola'],['viden','acech','gargolap'],['segad','dragv','acech']]];
export const JEFE=[['Yrma, la Raíz Primera','entB',{ti:[.95,1.2,.75],col:[.5,1,.35]}],['Ormund, el Juramento Roto','lichB',{ti:[.9,1.1,1.25],col:[.45,1,.75]}],['Cindra, la Brasa Eterna','dragB',{ti:[1.5,.62,.42],col:[1,.45,.12]}],['Vrimar, el Aliento Blanco','goleB',{ti:[.6,1.1,1.8],col:[.45,.8,1]}],['Nhar, el que Cierra las Puertas','angeB',{ti:[.75,.5,1.15],col:[.75,.35,1]}]];
export const claveJ=(z,d)=>'av_'+z+'_'+d, ULT=ZONAS.length-1;
// vida pensada para tres; con mas gente crece sola. El ultimo aguanta mas del doble
const DPS=n=>22*Math.pow(n/10,1.65); export const vidaAv=(z,d)=>Math.round(DPS(DIF[d].nv)*[1,.85,.8][d]*(z===ULT?235:115+z*9)/100)*100;
// el ultimo se encierra dos veces y llama a los suyos: mientras quede uno, nada lo toca
export const FASES=[.66,.33], GUAR=[4,6];
export const semAv=t=>Math.floor((t-5*36e5-4*864e5)/6048e5); // cambia el lunes, como lo demas de la semana
// premio de la semana: oro, pociones, sellos y una pieza segura de tu vocacion; con suerte, dos
export function premioSenda(v,d,su,R=Math.random){ const D=DIF[d],n=D.nv,L=[['oro',Math.round(n*(420+R()*260))],[n<100?'vidaU':n<250?'vidaS':'vidaR',8],[n<100?'manaU':n<250?'manaS':'manaR',8],['sello',2]]; const P=Object.keys(EQ).filter(k=>k.endsWith('_'+D.q)&&(!EQ[k].v||EQ[k].v.includes(v))); const saca=()=>P.length&&L.push([P.splice(Math.floor(R()*P.length),1)[0],1]); saca(); if(R()<.30*su)saca(); return L }
