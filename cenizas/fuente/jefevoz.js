// Lo que dicen los jefes al pelear: su voz y la frase escrita encima
import {VZ} from './jefevoz-datos.js'; import {hablaJefe,traeVoz} from './son.js';
const VPJ='',GAP=7,VUELVE=16; export const FRASE={e:null,t:0,d:0,x:''}; let ult=-99;
export const cercaJ=e=>{if(e.D.fir&&VZ[e.D.fir]&&!e.vjL){e.vjL=1;traeVoz(VPJ+`vozj_${e.D.fir.slice(1)}.mp3`)}};
// la primera vez que hace cada ataque siempre la dice; despues, a ratos
export function dileJ(e,n,d,seg){ const L=VZ[e.D.fir],q=L&&L[n]; if(!q||d>12)return; const D=e.dij||(e.dij={}),u=seg-ult; if(ult>seg)ult=-99; if(D[n]?u<VUELVE||Math.random()<.45:u<GAP&&u>=0)return; D[n]=1;ult=seg;
 FRASE.e=e;FRASE.t=0;FRASE.d=Math.max(1.7,q[1]+.5);FRASE.x=q[2]; hablaJefe(VPJ+`vozj_${e.D.fir.slice(1)}.mp3`,q[0],q[1],Math.pow(1-Math.min(1,d/16),.6)) }
