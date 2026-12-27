// Los cinco papeles de los ataques propios: cada boton de la barra roja acepta solo los del suyo
export const PAPEL=['Básico','Rápida','Truco','Control','Fuerte','Supremo'], PDE=['El botón rojo grande. No gasta maná y cada golpe acorta la espera del supremo.','Daño que sale seguido: es lo que más vas a usar.','Para moverte o quitártelos de encima.','Prepara el combo: junta, levanta o atrapa.','El remate. Guárdalo para cuando estén juntos o en el aire.','Uno solo, y se tiene que notar.'];
// el hueco 12 es el basico (boton rojo grande, Espacio y clic); del 0 al 4 las cinco habilidades
export const BAS=12, RAP=new Set(['escudob','abanicof','fuegoh','raicesv','craneob','ganchom','hielosm','arcoe','rayoar']), hueco1=H=>H.esc===1?BAS:H.esc===2?(RAP.has(H.id)?0:1):H.esc-1, papel=H=>H.esc===1?0:hueco1(H)+1;
const L=[['tajop flechar chispav semilla animar doblep'],['embestida escudob clavaf abanicof fuegoh empujonm rafagah raicesv craneob manoe patadag ganchom hielosm arcoe rayoar parpam escudol anilloh'],['ganchoc demoledor trampal cadenasl ingravido vortice congela tornado jaulah garrasa pasov truenop murof relojr'],['torbellinoa grietam cometaf estrellasl tormentae meteorom estampidao avalancha enjambrea dragone cienp caidad hidram orbeh'],['coloso amanecer eclipse arbolm portalm mandala ventiscae mentea serpl']], E={};
L.forEach((l,n)=>l[0].split(' ').forEach(k=>E[k]=n+1)); export const escalon=k=>E[k]||0;
// espera de cada uno; lo que no esta aqui usa la de su papel
const CD=[0,1.2,4.5,11,20,60], CDX={embestida:5,escudob:4,abanicof:4.5,clavaf:5,empujonm:6,raicesv:6,manoe:5.5,craneob:4.5,ganchoc:9,demoledor:12,vortice:13,ingravido:12,cadenasl:12,trampal:10,jaulah:10,garrasa:12,tornado:13,congela:11,pasov:8,truenop:10,torbellinoa:18,grietam:18,cometaf:18,tormentae:18,meteorom:22,avalancha:20,dragone:22,caidad:22,cienp:17,hielosm:4,arcoe:4.5,rayoar:6,parpam:7,escudol:14,anilloh:9,murof:12,relojr:15,hidram:20,orbeh:18,ventiscae:60,mentea:70,serpl:60};
// cuanto cambia el daño de cada papel respecto a cuando todos salian cada poco, y el ajuste de cada vocacion (sale de dps.mjs)
const KF=[0,.55,1.05,1,1.2,2.2], KV=globalThis.KV_||[.98,1.0,.78,.88,.71,.88], KB=[1.4,1.8,1.3,1.05,1.2,1.05], KM=[0,0,.7,1,1.5,1.8], GCD=[0,.4,1,1,1.1,1.3];
// contra jefes: quien vive de pegar a grupos rinde menos con uno solo, y aqui se empareja
export const JEFE=globalThis.JE_||[1.85,1.68,1.12,1.75,1.2,.95];
export const BAJA=[0,.3,.8]; // segundos que cada basico que pega le quita a la espera del supremo
// a que nivel se aprende cada uno: al principio seguidos, para que nadie pase niveles con un solo ataque; despues, espaciados
const NIV={1:1,10:14,20:4,30:9,25:18,60:22,40:28,55:38,120:50,45:75,75:110,80:150};
// los de siempre que no tienen reemplazo: luz, buscar a alguien y correr
export const UTIL=H=>['luz','busca','prisa','prisag'].includes(H.b);
// apoyos que tambien alcanzan al grupo: a los companeros les llega esto (GRU en equipo-datos.js)
const GRUA={bastion:9,flechasg:9,espejos:9,cortezav:9,pactoh:9,puertas:9};
// la primera de cada espacio se aprende sola y gratis al llegar a su nivel; las demas las ensena el maestro
export const GRATIS=new Set('tajop flechar chispav semilla animar doblep escudob abanicof fuegoh raicesv craneob ganchom embestida clavaf empujonm rafagah manoe patadag ganchoc trampal ingravido congela jaulah pasov torbellinoa estrellasl tormentae estampidao enjambrea cienp coloso amanecer eclipse arbolm portalm mandala'.split(' '));
export function escalona(H,i,manaDe){ if(E[H.id]||H.ap){ const n0=H.niv; H.niv=H.t==='cura'&&n0===10?6:NIV[n0]||n0; if(manaDe)H.mana=Math.max(3,Math.round(H.mana*manaDe(i,H.niv)/manaDe(i,n0))); if(GRUA[H.id]){H.gru=1;H.rad=GRUA[H.id]} }  if(H.ap&&H.t==='cura'&&i>1&&i<5)H.cd=9; const n=E[H.id]; if(!n)return; H.esc=n; H.gra=GRATIS.has(H.id)?1:0; H.cd=CDX[H.id]||CD[n]; H.g=GCD[n]; H.mana=n===1?0:Math.max(3,Math.round(H.mana*KM[n])); const f=H.f,k=KF[n]*KV[i]*(n===1?KB[i]:1); if(f)H.f=(...a)=>f(...a).map(x=>x*k); if(n===5)H.gr=3; }
// barra: el boton 1 para los basicos ... el 5 para el supremo; del 6 al 10 los apoyos
export const cabe=(H,n)=>!H||(H.runa?n>9&&n<BAS:H.esc?n===hueco1(H):n>4&&n<10);
// el supremo se anuncia: se oscurece alrededor, cruza su nombre y brilla el que lo lanza
let el,tm=0; export function anuncia(H,ico,c){ if(typeof document==='undefined')return; if(!el){el=document.createElement('div');el.id='sup';el.setAttribute('aria-hidden','true');document.body.append(el)} const h=([...ico.matchAll(/stroke="#([0-9a-f]{6})"/gi)].pop()||[])[1],q=(h?[0,2,4].map(k=>parseInt(h.slice(k,k+2),16)/255):c||[1,.8,.4]).map(v=>Math.round(70+v*185)).join(); el.style.setProperty('--s',q); el.innerHTML=`<i></i><b><span>${ico}</span><em>${H.n}</em></b>`; el.className='';void el.offsetWidth;el.className='va'; const cv=document.getElementById('c');if(cv){cv.classList.remove('golpe');void cv.offsetWidth;cv.classList.add('golpe')} clearTimeout(tm);tm=setTimeout(()=>{el.className='';cv&&cv.classList.remove('golpe')},1500) }
