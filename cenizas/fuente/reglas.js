// Reglas del combate, sin graficos: vocaciones, experiencia, habilidades, formulas y guardado.
const rnd=(a,b)=>a+Math.random()*(b-a), ent=(a,b)=>Math.floor(rnd(a,b+1));
import {LISTA} from './runas.js'; import {aplicaE} from './encanta-datos.js'; import {aplicaG} from './oro-datos.js'; import {EQ,INICIO,TOPE,setDe,suma as datos} from './objetos.js'; import {TOMOS} from './tomo.js'; import {PROPIOS} from './propios-datos.js'; import {APOYOS} from './apoyos-datos.js'; import {escalona,cabe,UTIL,BAS,hueco1} from './escalones.js'; import {esRem} from './estilo.js'; import {TOMO5} from './invocador.js'; import {EQUI} from './equipo-datos.js'; import {CUERPO,FUE,MAN,ESP,rango as ranA,limpiaA} from './arbol.js';
export const VOR5=typeof __VORT__!=='undefined'&&__VORT__;
export const VOC=[
 {n:'Caballero',arma:'Espada',vida:170,vn:15,mana:55,mn:5,rv:1.2,rm:1,atk:10,arm:7,esc:1,alc:1.35,b:{arma:1.1,escudo:1.1,magia:3}},
 {n:'Paladín',arma:'Ballesta',vida:150,vn:10,mana:60,mn:15,rv:1,rm:1.4,atk:10,arm:6,esc:0,alc:5.6,dist:1,b:{arma:1.1,escudo:1.1,magia:1.4}},
 {n:'Mago',arma:'Bastón',vida:125,vn:5,mana:75,mn:30,rv:.6,rm:2,arm:4,esc:0,alc:5.2,vara:[8,18],b:{arma:2,escudo:1.5,magia:1.1}},
 {n:'Druida',arma:'Bastón',vida:130,vn:6,mana:75,mn:30,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,16],b:{arma:1.8,escudo:1.5,magia:1.1}},
 {n:'Invocador',arma:'Farol',vida:125,vn:6,mana:75,mn:28,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,15],b:{arma:2,escudo:1.5,magia:1.1}},
 {n:'Monje',arma:'Puños',vida:155,vn:10,mana:60,mn:10,rv:1.1,rm:1.2,atk:10,arm:6,esc:0,alc:1.35,b:{arma:1.1,escudo:1.1,magia:1.4}}];
// a,b: daño minimo y maximo segun nivel, habilidad del arma + ataque, y magia
const L5=h=>h.n/5, /* la fuerza del arma sigue subiendo con el nivel, para no quedarse atras de la magia */ alt=h=>1+Math.max(0,h.n-40)/480, fis=(p,q)=>(h,V)=>[L5(h)+(h.arma[0]+(V.ha||0)+V.atk)*p*alt(h),L5(h)+(h.arma[0]+(V.ha||0)+V.atk)*q*alt(h)], mag=(x,y,z,w)=>(h,V)=>[(L5(h)+(h.magia[0]+(V.hm||0))*x+y)*(V.poder||1),(L5(h)+(h.magia[0]+(V.hm||0))*z+w)*(V.poder||1)];
// t: uno (un enemigo), yo (alrededor), zona (alrededor del enemigo), cono, linea, cura, bufo. frena/aturde/raiz/quema en segundos
export const HECH=TOMOS(fis,mag); for(const L of HECH)L.sort((a,b)=>a.niv-b.niv);
HECH.splice(4,0,TOMO5(fis,mag)); // el monje viene de TOMOS y queda en el 5
HECH[4].push(...EQUI(mag)[4]); HECH[4].sort((a,b)=>a.niv-b.niv);
// en la pagina de prueba, los ataques son los propios; curas y apoyos se quedan
if(typeof __VORT__!=='undefined'&&__VORT__){HECH[2].push({id:'vortice',n:'Vórtice',mana:320,niv:45,cd:7,alc:6.2,rad:4.4,t:'zona',f:mag(9,96,14,166),aturde:.6,solo:1,gr:2,el:'muerte'});const P_=PROPIOS(fis,mag),A_=APOYOS((i,k)=>h=>[vmax(h,i)*k*.92,vmax(h,i)*k*1.08],fis,mag);HECH.forEach((L,i)=>{const N_=L.filter(H=>H.id==='vortice'||H.b==='invoca'||UTIL(H));L.length=0;L.push(...N_,...P_[i],...A_[i]);for(const H of L)escalona(H,i,(v,n)=>VOC[v].mana+VOC[v].mn*(n-1));L.sort((a,b)=>a.niv-b.niv)})}
// runas: las usa cualquiera con el nivel y la magia que piden; gastan la piedra, no el mana. por: quien sabe grabarlas, gm: mana al grabar, gn: cuantas salen
const run=(x,y,z,w)=>(h,V={})=>[L5(h)+(h.magia[0]+(V.hm||0))*x+y,L5(h)+(h.magia[0]+(V.hm||0))*z+w];
// como ahora hay 2 s entre ataques, cada poder de ataque pega un 15 % mas
// el paladin se quedaba atras pasado el nivel 50: sus poderes suben un poco mas con el nivel; el druida se adelantaba pasado el 150
// cuanto pega cada vocacion segun el nivel, para que las cinco rindan parecido. Sale de equi6.mjs (calibra)
// maná: cuanto cuesta cada hechizo respecto a lo escrito. Al principio menos, para que la barra dure una pelea; arriba la reserva ya es grande. man0: lo de antes, para que la magia se entrene igual
const COS=[[.55,.58],[.70,.90],[.70,.92],[.70,.92],[.76,.95],[.60,.72]];
HECH.forEach((L,i)=>{for(const H of L){H.man0=H.f&&H.t!=='cura'?Math.max(H.mana,H.t==='uno'?20:45):H.mana; /* lo que entrena: los baratos entrenan como los de siempre */const[a,b]=COS[i],q=H.mana*(a+(b-a)*Math.min(1,H.niv/150));H.mana=q<60?Math.round(q):Math.round(q/5)*5}});
export const AJN=[1,5,10,16,23,30,40,60,80,120,160,220,300,400,500], AJV=globalThis.AJV_||[[1.1,1.067,1.035,1.004,0.929,0.893,0.85,1.215,1.187,1.03,0.925,1.318,1.523,1.574,1.787],[1.1,1.067,1.035,1.004,0.974,0.926,0.869,0.794,0.797,0.847,0.847,1.211,1.482,1.516,1.768],[1.016,1.571,1.462,1.471,1.257,1.194,1.033,0.949,0.83,0.814,0.796,0.96,1.135,1.158,1.385],[1.062,1.596,1.33,1.433,1.192,1.35,1.185,1.164,1.026,0.867,0.764,1.046,1.056,1.238,1.379],[0.767,0.761,0.871,0.871,0.924,0.852,0.839,0.86,0.864,0.85,0.866,1.109,1.302,1.423,1.723],[1.034,0.992,0.952,0.944,0.957,1.036,0.935,1.215,1.187,1.092,0.971,1.384,1.523,1.464,1.644]];
export const ajuV=(i,n,T=AJV)=>{const A=T[i];if(n<=AJN[0])return A[0];for(let k=1;k<AJN.length;k++)if(n<=AJN[k]){const u=Math.log(n/AJN[k-1])/Math.log(AJN[k]/AJN[k-1]);return A[k-1]+(A[k]-A[k-1])*u}return A[A.length-1]};
// cuanto pega cada hechizo segun a que nivel se aprende (fijo para siempre); lo otro crece con el heroe. Sale de calibra8.mjs, que cuida que nada pegue menos al subir de nivel
// ajuste de los poderes propios por nivel; sale de calv.mjs, contra el ritmo del juego de antes
const KN=globalThis.KN_||[[0.7,0.56,0.75,0.9,0.94,0.9,1.24,0.82,0.91,1.16,1.49,1.28,1.34,1.29,1.26],[0.82,0.49,0.6,0.71,0.87,0.86,1.07,1.1,1.25,1.39,1.29,1.11,1.04,1.06,1.04],[1.39,0.2,0.32,0.4,0.41,0.53,0.64,0.71,0.78,0.86,0.99,1.04,1.03,0.93,0.96],[1.19,0.26,0.42,0.44,0.58,0.5,0.54,0.58,0.53,0.77,0.89,0.82,0.92,0.79,0.76],[2.0,0.8,0.7,0.87,0.78,0.91,0.95,0.89,0.91,1.04,1.14,1.19,1.15,1.03,1.08],[1.71,1.23,1.35,1.55,1.51,1.49,1.62,1.17,1.19,1.64,1.99,1.72,1.78,1.87,1.81]];
export const POT=globalThis.POT_||[[1,1,1,1,0.4,0.816,0.4,1,0.873,0.961,0.942,1,1,1,1],[1,1,1,1,1,1,0.94,1.055,1.323,1.7,1.324,1,1,1,1],[1.097,1,1.002,1.648,0.58,1.025,0.434,1.021,0.858,1.365,1,1,1,1,1],[1.208,1,1.113,1.7,0.97,1,0.474,1.079,0.62,1.014,0.681,1,1,1,1],[1.015,1.411,1.7,1.281,1.7,1.004,1.093,1.675,1.199,1.089,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]], tramo=n=>{let k=0;while(k<AJN.length-1&&n>AJN[k])k++;return k};
HECH.forEach((L,i)=>{for(const H of L)if(H.f&&H.t!=='cura'){const f=H.f,z=tramo(H.niv);H.f=(h,V)=>{const q=ajuV(i,h.n)*(VOR5?Math.max(ajuV(i,h.n,KN),/* que el basico no se desinfle al subir los primeros niveles */H.esc===1?KN[i][0]/(1+.16*(h.n-1)):0):POT[i][z]);return f(h,V).map(x=>x*q)}}})
export const RUNAS=LISTA(run);
export const HUECOS=VOR5?13:14, PAG=VOR5?5:7; // de a 5 por barra; los dos ultimos huecos son para runas
// ritmo del juego: 1 = lento clasico, 2 = el doble de experiencia y de practica
export const RITMO=2;
// experiencia por etapas, segun el nivel del heroe: rapido al empezar y luego parejo; pasado el 100 afloja un poco
const ETA=[[8,1.6],[20,1],[100,1],[300,1.4],[500,1.5]]; export const etapaExp=n=>{if(n<=8)return 1.6;for(let i=1;i<ETA.length;i++)if(n<=ETA[i][0]){const[a,b]=ETA[i-1],[c,d]=ETA[i];return b+(d-b)*(n-a)/(c-a)}return 1.5};
export const expDe=n=>Math.round((((n-6)*n+17)*n-12)/6*100);
const CADA={arma:50,escudo:100}; export const pide=(k,niv,V)=>k==='magia'?400*Math.pow(V.b.magia,niv):(V.dist&&k==='arma'?30:CADA[k])*Math.pow(V.b[k],niv-10);
const LL='cenizas-heroes-1'+(globalThis.CZ?CZ.suf:''), nuevo=i=>({exp:0,n:1,v:VOC[i].vida,m:VOC[i].mana,arma:[10,0],escudo:[10,0],magia:[0,0]});
const num=x=>typeof x==='number'&&isFinite(x)&&x>=0, bien=h=>h&&num(h.exp)&&h.exp<1e12&&['arma','escudo','magia'].every(k=>Array.isArray(h[k])&&num(h[k][0])&&h[k][0]<400&&num(h[k][1]))&&num(h.v)&&num(h.m);
let D; try{D=JSON.parse(localStorage.getItem(LL))}catch(e){} D=VOC.map((_,i)=>Array.isArray(D)&&bien(D[i])?D[i]:nuevo(i));
const arbM=(h,k,x)=>h.arb&&h.arb[k]?Math.round(x*(1+h.arb[k]*CUERPO[k].x/100)):x; export const vmax=(h,i)=>arbM(h,'v',VOC[i].vida+VOC[i].vn*(h.n-1)), mmax=(h,i)=>arbM(h,'m',VOC[i].mana+VOC[i].mn*(h.n-1));
const nivel=h=>{while(h.exp>=expDe(h.n+1))h.n++;while(h.n>1&&h.exp<expDe(h.n))h.n--};
D.forEach((h,i)=>{h.exp=Math.floor(h.exp);h.n=1;nivel(h);h.v=Math.min(h.v,vmax(h,i));h.m=Math.min(h.m,mmax(h,i));if(h.v<1){h.v=vmax(h,i);h.m=mmax(h,i)}});
// hechizos que ya sabe: los primeros vienen de nacimiento y el resto se aprende con el maestro. Quien jugaba antes conserva los suyos
D.forEach((h,i)=>{const ok=HECH[i].map(H=>H.id);if(typeof __DEMO__!=='undefined'&&__DEMO__)h.sab=[...ok];if(VOR5&&h.pv===1){/* la habilidad rapida paso del nivel 14 al 4 */if(Array.isArray(h.sab))for(const H of HECH[i])if(H.esc===2&&H.niv<=h.n&&!h.sab.includes(H.id))h.sab.push(H.id);h.pv=2}if(VOR5&&!h.pv){/* los poderes cambiaron por los propios: quien ya jugaba recibe todos los de su nivel */if(Array.isArray(h.sab))for(const H of HECH[i])if(H.niv<=h.n&&!H.nue&&!h.sab.includes(H.id))h.sab.push(H.id);h.pv=2;if(Array.isArray(h.barra)){const r=h.barra.filter(k=>k&&k[1]==='_'&&!HECH[i].some(H=>H.id===k)).slice(0,2);h.barra=Array(10).fill(null);h.barra.push(r[0]||null,r[1]||null)}}if(!h.tm&&Array.isArray(h.sab)){for(const H of HECH[i])if(H.niv<=h.n&&!H.nue&&!h.sab.includes(H.id))h.sab.push(H.id)}h.tm=1;h.sab=Array.isArray(h.sab)?h.sab.filter((x,j,a)=>ok.includes(x)&&a.indexOf(x)===j):HECH[i].filter(H=>H.niv<=h.n&&!H.nue).map(H=>H.id);for(const H of HECH[i])if(H.niv<=2&&!h.sab.includes(H.id))h.sab.push(H.id);h.ad=Array.isArray(h.ad)?h.ad.filter(x=>/^[0-5]-[01]$/.test(x)):[]});
export const conoce=(i,H)=>!!H.runa||D[i].sab.includes(H.id), aprendibles=i=>HECH[i].filter(H=>H.niv<=D[i].n&&!conoce(i,H));
const sola=H=>VOR5&&['luz','busca','prisag'].includes(H.b); /* luz, buscar y la carrera de grupo no ocupan sitio solas */
export function aprende(i,H){const h=D[i];if(conoce(i,H))return;h.sab.push(H.id);const k=h.barra.findIndex((x,n)=>x===null&&(!VOR5||cabe(H,n)));if(k>=0&&!sola(H)&&!h.barra.includes(H.id))h.barra[k]=H.id;guarda()}
// barra: que hechizos lleva a mano cada heroe
D.forEach((h,i)=>{const ok=[...HECH[i].filter(H=>conoce(i,H)),...RUNAS].map(H=>H.id),corta=Array.isArray(h.barra)&&h.barra.length<HUECOS;let b=Array.isArray(h.barra)?h.barra.slice(0,HUECOS).map((x,j,a)=>ok.includes(x)&&a.indexOf(x)===j?x:null):[];while(b.length<HUECOS)b.push(null);if(!Array.isArray(h.barra))HECH[i].filter(H=>H.niv<=h.n&&conoce(i,H)).slice(0,HUECOS).forEach((H,j)=>b[j]=H.id);if(corta)for(const H of HECH[i])if(H.niv<=h.n&&conoce(i,H)&&!b.includes(H.id)){const k=b.indexOf(null);if(k>=0)b[k]=H.id}if(VOR5){const de=k=>[...HECH[i],...RUNAS].find(H=>H.id===k);/* barras de antes: cada habilidad pasa a su hueco nuevo */for(const x of [...b])if(x&&de(x)&&de(x).esc){const z=hueco1(de(x));if(!b[z]||!cabe(de(b[z]),z))b[z]=x}b=b.map((x,n)=>x&&cabe(de(x),n)?x:null);for(const H of HECH[i])if(H.niv<=h.n&&!sola(H)&&conoce(i,H)&&!b.includes(H.id)){const n=b.findIndex((x,n)=>!x&&cabe(H,n));if(n>=0)b[n]=H.id}}h.barra=b});
export const deBarra=(i,n)=>{const k=D[i].barra[n];return k&&(k[1]==='_'?RUNAS:HECH[i]).find(H=>H.id===k)};
export function pon(i,n,id){const b=D[i].barra,j=b.indexOf(id);if(j===n){b[n]=null}else{if(j>=0)b[j]=b[n];b[n]=id}guarda()}
// equipo puesto: [objeto, mejora]; los numeros finales salen de aqui
D.forEach((h,i)=>{const o=h.eq&&typeof h.eq==='object'?h.eq:null,q={};for(const s of['arma','escudo','casco','torso','botas','amuleto','anillo']){const x=o&&o[s];q[s]=Array.isArray(x)&&EQ[x[0]]&&EQ[x[0]].s===s&&EQ[x[0]].v.includes(i)?[x[0],Math.max(0,Math.min(TOPE,x[1]|0))]:null}if(!q.arma)q.arma=[INICIO[i],0];if(!o&&i===0)q.escudo=['escudo',0];h.eq=q;h.asc=Math.max(0,Math.min(2,h.asc|0));h.ben=Math.max(0,Math.min(5,h.ben|0))});
// ascenso: el maestro de tu vocacion te da un titulo. rec: cuanto recuperas, dmg: % de daño, pier: parte de la experiencia que pierdes al caer
export const ASC=[{rec:1,dmg:0,pier:.10},{rec:1.4,dmg:3,pier:.08,nv:20,p:20000},{rec:1.8,dmg:7,pier:.06,nv:200,p:600000}], TITULO=[['Caballero','Guardián de Acero','Señor de la Guerra'],['Paladín','Paladín del Alba','Campeón de la Luz'],['Mago','Archimago','Archimago Supremo'],['Druida','Druida Ancestral','Voz del Bosque'],['Invocador','Señor de las Almas','La Legión'],['Monje','Maestro del Loto','Puño del Cielo']];
export const titulo=i=>TITULO[i][D[i].asc||0], asciende=i=>{const h=D[i],q=ASC[(h.asc||0)+1];if(!q||h.n<q.nv)return false;h.asc=(h.asc||0)+1;EST[i]=null;guarda();return true};
const EST=[];export const est=i=>EST[i]||(EST[i]=(()=>{const V=Object.create(VOC[i]);V.poder=1;V.vel=1;V.def=0;V.red=0;V.dmg=ASC[D[i].asc].dmg;V.ha=V.he=V.hm=V.cr=V.lv=V.lm=0;V.res={};let rv=0,rm=0;let arm=VOC[i].arm;for(const s in D[i].eq){const x=D[i].eq[s];if(!x)continue;const d=datos(...x);if(d.atk)V.atk=d.atk;if(d.vara)V.vara=d.vara;arm+=d.arm;V.poder*=d.poder;V.vel*=d.vel;if(d.def)V.def=d.def;V.red+=d.red;V.dmg+=d.dmg;rv+=d.rv;rm+=d.rm;for(const q of['ha','he','hm','cr','lv','lm'])V[q]+=d[q];if(d.res)for(const q in d.res)V.res[q]=Math.min(60,(V.res[q]||0)+d.res[q])} aplicaE(V,D[i].enc,D[i].eq,n=>{rv+=n;rm+=n}); aplicaG(V,D[i].gra,D[i].eq,i,n=>{rv+=n;rm+=n}); const st=V.set=setDe(D[i].eq);if(st){V.dmg+=st.dmg;V.red+=st.red}{const a=D[i].arb;if(a){V.dmg+=(a.f||0)*CUERPO.f.x;V.red+=(a.d||0)*CUERPO.d.x}} V.arm=arm;V.rv=VOC[i].rv*(ASC[D[i].asc].rec+rv);V.rm=VOC[i].rm*(ASC[D[i].asc].rec+rm);return V})());
// arbol de poder: los hechizos mejorados cambian ellos mismos su fuerza, su mana y su espera, y asi todo lo que los lee queda al dia
export function ponArb(i,a){ const h=D[i]; h.arb=limpiaA(a,k=>HECH[i].some(H=>H.id===k&&H.f)); for(const H of HECH[i]){ if(!H.f)continue; const r=ranA(h.arb,H.id); if(!H.f0){if(!r)continue;H.f0=H.f;H.mana0=H.mana;H.cd0=H.cd} H.f=r?(...q)=>H.f0(...q).map(x=>x*(1+FUE[r])):H.f0; H.mana=Math.round(H.mana0*MAN[r]); H.cd=H.cd0*ESP[r] } EST[i]=null }
D.forEach((h,i)=>ponArb(i,h.arb));
export const pone=(i,s,x)=>{D[i].eq[s]=x;EST[i]=null;guarda()};
export const ponExp=(i,e)=>{const h=D[i];h.exp=e;nivel(h);h.v=Math.min(h.v,vmax(h,i));h.m=Math.min(h.m,mmax(h,i))}, rehace=i=>{EST[i]=null};
export const heroes=D; export const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch(e){}}; 
export const nuevos=[]; export function gana(i,e){ const h=D[i],a=h.n; if(!(h.cj>=1))h.cj=a; h.exp+=e; nivel(h); if(h.n>a){h.v=vmax(h,i);h.m=mmax(h,i)} nuevos.length=0;for(const H of HECH[i])if(H.niv>a&&H.niv<=h.n){nuevos.push(H);if(!conoce(i,H))continue;const k=h.barra.findIndex((x,n)=>x===null&&(!VOR5||cabe(H,n)));if(k>=0&&!sola(H)&&!h.barra.includes(H.id))h.barra[k]=H.id} return h.n-a; }
export function practica(i,k,c=1){ const h=D[i],s=h[k]; s[1]+=c*RITMO; let u=0; while(s[1]>=pide(k,s[0],VOC[i])){s[1]-=pide(k,s[0],VOC[i]);s[0]++;u++} return u; }
// golpe normal: null = fallo
// en los primeros niveles caballero y paladin casi no tienen hechizos: viven de su arma, que pega mas y no gasta mana
export const AJB=globalThis.AJB_||[[1.455,2.168,2.78,3.066,2.578,2.335,2.085,1.77,1.615,1.396,1.278,1.174,1.072,1,1],[2.02,2.679,3.138,3.941,3.315,3.004,2.683,2.277,2.083,1.801,1.648,1.511,1.378,1.278,1.209],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1.455,2.168,2.78,3.066,2.578,2.335,2.085,1.77,1.615,1.396,1.278,1.174,1.072,1,1]], basico=(i,n)=>ajuV(i,n,AJB);
export function golpe(i){ const [a,b]=rango_(i); if(D[i]&&est(i).dist&&Math.random()<.10)return null; return Math.round(rnd(a,b)*basico(i,D[i].n)); }
export const rango_=i=>{const h=D[i],V=est(i),l=L5(h);return V.vara?[V.vara[0]+l,V.vara[1]+l]:[l,(V.dist?.09:.085)*V.atk*(h.arma[0]+V.ha)+l]};
export const rango=i=>rango_(i).map(x=>Math.round(x*basico(i,D[i].n)));
export function hechizo(i,H,k=1){ if(H.runa)k=1; const [a,b]=H.f(D[i],est(i)); return Math.round(rnd(a,b)*k); }
// con el escudo de mana, cada punto de daño gasta un poco menos de uno de mana
export const MANA_M=.6;
// daño que recibe el heroe: el escudo puede parar, la armadura descuenta
// egida: lo que para antes de tocar tu mana o tu vida
const ABS=[0,0,0,0,0,0]; export const ponAbs=(i,s)=>{ABS[i]=s}, absDe=i=>ABS[i];
export function recibe(i,mx,rg,k=1,manto=false,el='acero',mc=MANA_M){ const h=D[i],V=est(i); let d=rg?ent(...rg):ent(0,mx); if(V.def)d-=ent(0,Math.round((h.escudo[0]+V.he)*V.def)); const ar=V.arm>14?14+(V.arm-14)*.4:V.arm; /* la armadura alta rinde menos por punto */ d-=ent(Math.floor(ar/2),Math.floor(ar))*.5; d=Math.max(0,Math.round(d*k*(1-V.red/100)*(1-(V.res[el]||0)/100))); let q=d; if(ABS[i]>0){const a=Math.min(ABS[i],q);ABS[i]-=a;q-=a} if(manto){const m=Math.min(h.m/mc,manto===true?q:q*manto);h.m-=m*mc;q-=m} h.v=Math.max(0,h.v-q); return d; }
// caer cuesta 10 % de experiencia hasta el nivel 28; de ahi en adelante la parte baja, para que siempre sea como media hora de caza sin bendiciones
export const pierde=(n,asc,ben,al)=>ASC[asc||0].pier*Math.min(1,Math.pow(28/n,2))*(1-.15*ben)*(al?.5:1);
export function cae(i){ const h=D[i],a=h.n,b=h.ben,al=h.eq.amuleto&&EQ[h.eq.amuleto[0]].alma?1:0,k=pierde(a,h.asc,b,al),q=Math.floor(h.exp*k); h.exp-=q; for(const s of['arma','escudo','magia'])h[s][1]*=1-k; nivel(h); h.v=vmax(h,i);h.m=mmax(h,i); h.ben=0; if(al){h.eq.amuleto=null;EST[i]=null} guarda(); return{exp:q,niv:a-h.n,ben:b,al,oro:al?0:.2*(1-.15*b)}; }
