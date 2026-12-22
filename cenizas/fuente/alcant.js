// Alcantarillas: tres valvulas que levantan la compuerta del centro.
import * as T from 'three';
import {ARMAS,paleta} from './armas.js';
import {abreLlave,llave} from './depot.js';
let X,reja,ruedas=[],caja=null,baja=0; const N=3, LUG=['de la cisterna','de la cámara de bombas','del osario'];
export function arrancaAlc(x){ X=x; const P=X.META.alc.P,m=(g,id)=>{const q=new T.Mesh(g,X.matPJ(paleta,id,.6,1.25));q.frustumCulled=false;q.visible=false;X.S.add(q);return q};
  for(let k=0;k<N;k++){const q=m(ARMAS.rueda(),(40+k*6)/255),p=P['w'+k];q.position.set(p[0],p[1]-.10,p[2]+.02);q.rotation.x=.72;q.g=q.o=llave('val'+k)?4.7:0;q.rotation.z=q.o;ruedas.push(q)}
  reja=m(ARMAS.compuerta(),64/255); reja.position.set(P.x[0],P.x[1],.05); if(llave('compuerta')){baja=1}else{caja=[P.x[0]-1.05,P.x[0]+1.05,P.x[1]-.12,P.x[1]+.12];X.cajas.push(caja)} }
function abre(){ if(!caja)return; abreLlave('compuerta'); X.cajas.splice(X.cajas.indexOf(caja),1);caja=null;X.olvida(4); setTimeout(()=>{X.sacudida(.5);X.aviso('Algo enorme se mueve en el centro... ¡La compuerta se abrió!',4.5)},1500); }
function gira(k){ const q=ruedas[k]; if(llave('val'+k))return X.aviso('Esta válvula ya está girada.',2); abreLlave('val'+k); q.g=4.7; X.sacudida(.15); const n=[0,1,2].filter(k=>llave('val'+k)).length; X.aviso(n<N?`La válvula cede y el agua baja. Van ${n} de ${N}.`:'La última válvula cede...',3); X.toco('val'+k); if(n===N)abre(); }
export const valvulas=()=>[0,1,2].map(k=>{const p=X.META.alc.P['w'+k];return{x:p[0],y:p[1]-.95,t:llave('val'+k)?'Válvula '+LUG[k]+' · abierta':'Girar la válvula',f:()=>gira(k)}});
export function pasoAlc(dt,aqui){ if(!reja)return; reja.visible=aqui&&baja<1; for(const q of ruedas){q.visible=aqui;if(q.o!==q.g){q.o+=(q.g-q.o)*Math.min(1,dt*2.2);if(Math.abs(q.g-q.o)<.01)q.o=q.g;q.rotation.z=q.o}} if(!caja&&baja<1&&aqui){baja=Math.min(1,baja+dt*.45);reja.position.z=.05-2.1*baja*baja} }
