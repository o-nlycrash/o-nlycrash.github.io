// Reglas del combate, sin graficos: vocaciones, experiencia, habilidades, formulas y guardado.
const rnd=(a,b)=>a+Math.random()*(b-a), ent=(a,b)=>Math.floor(rnd(a,b+1));
import {EQ,INICIO,suma as datos} from './objetos.js'; import {TOMO3} from './tomo3.js'; import {TOMO4} from './tomo4.js';
export const VOC=[
 {n:'Caballero',arma:'Espada',vida:170,vn:15,mana:55,mn:5,rv:1.2,rm:1,atk:10,arm:7,esc:1,alc:1.35,b:{arma:1.1,escudo:1.1,magia:3}},
 {n:'Paladín',arma:'Ballesta',vida:150,vn:10,mana:60,mn:15,rv:1,rm:1.4,atk:10,arm:6,esc:0,alc:5.6,dist:1,b:{arma:1.1,escudo:1.1,magia:1.4}},
 {n:'Mago',arma:'Bastón',vida:125,vn:5,mana:75,mn:30,rv:.6,rm:2,arm:4,esc:0,alc:5.2,vara:[8,18],b:{arma:2,escudo:1.5,magia:1.1}},
 {n:'Druida',arma:'Bastón',vida:130,vn:5,mana:75,mn:30,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,16],b:{arma:1.8,escudo:1.5,magia:1.1}}];
// a,b: daño minimo y maximo segun nivel, habilidad del arma + ataque, y magia
const L5=h=>h.n/5, fis=(p,q)=>(h,V)=>[L5(h)+(h.arma[0]+V.atk)*p,L5(h)+(h.arma[0]+V.atk)*q], mag=(x,y,z,w)=>(h,V)=>[(L5(h)+h.magia[0]*x+y)*(V.poder||1),(L5(h)+h.magia[0]*z+w)*(V.poder||1)];
// t: uno (un enemigo), yo (alrededor), zona (alrededor del enemigo), cono, linea, cura, bufo. frena/aturde/raiz/quema en segundos
export const HECH=[
 [{id:'golpe',n:'Golpe brutal',mana:15,niv:1,cd:6,alc:1.45,t:'uno',f:fis(.55,1.15)},{id:'cura',n:'Cerrar heridas',mana:20,niv:1,cd:1,t:'cura',f:mag(4,25,7.95,51)},{id:'giro',n:'Giro de acero',mana:25,niv:2,cd:4,rad:2.1,t:'yo',f:fis(.4,.95)},
  {id:'espadav',n:'Espada voladora',mana:20,niv:4,cd:6,alc:5,t:'uno',f:fis(.5,1.0)},{id:'carga',n:'Carga',mana:25,niv:6,cd:2,t:'bufo',b:'prisa',s:7,x:'corres mucho más rápido'},{id:'desafio',n:'Desafío',mana:25,niv:8,cd:2,rad:5.5,t:'bufo',b:'reto',s:8,x:'los enemigos cercanos van contra ti y te hacen 20 % menos daño'},
  {id:'tajo',n:'Tajo sangriento',mana:30,niv:10,cd:6,alc:2.3,ang:1.05,t:'cono',f:fis(.55,1.1),dot:[5,.13,'sangra']},{id:'furia',n:'Furia de sangre',mana:40,niv:13,cd:2,t:'bufo',b:'fuerza',s:12,x:'35 % más daño'},{id:'rompe',n:'Rompesuelos',mana:50,niv:16,cd:8,rad:3.1,t:'yo',f:fis(.6,1.2),aturde:1.8},{id:'aniquila',n:'Aniquilación',mana:65,niv:20,cd:30,alc:1.6,t:'uno',f:fis(1.9,3.2)}],
 [{id:'santo',n:'Virote sagrado',mana:20,niv:1,cd:2,alc:5.6,t:'uno',f:mag(1.8,14,3,24)},{id:'cura',n:'Luz sanadora',mana:20,niv:1,cd:1,t:'cura',f:mag(4,22,7,42)},{id:'lluvia',n:'Lluvia de virotes',mana:35,niv:2,cd:4,alc:5.6,rad:1.9,t:'zona',f:fis(.4,.9)},
  {id:'etereo',n:'Lanza etérea',mana:18,niv:4,cd:2,alc:6,t:'uno',f:fis(.5,1.0)},{id:'paso',n:'Paso ligero',mana:30,niv:6,cd:2,t:'bufo',b:'prisa',s:8,x:'corres mucho más rápido'},{id:'triple',n:'Disparo triple',mana:40,niv:8,cd:4,alc:5.8,t:'varios',k:3,f:fis(.4,.8)},
  {id:'gracia',n:'Gracia divina',mana:65,niv:10,cd:1,t:'cura',f:mag(7,60,11,100)},{id:'halcon',n:'Ojo de halcón',mana:50,niv:13,cd:10,t:'bufo',b:'ojo',s:12,x:'35 % más daño y nunca fallas'},{id:'perfora',n:'Virote perforante',mana:55,niv:16,cd:8,alc:7,anc:.75,t:'linea',f:fis(.9,1.7)},{id:'caldera',n:'Círculo sagrado',mana:100,niv:20,cd:4,rad:3.3,t:'yo',f:mag(5,40,8,72)}],
 [{id:'llama',n:'Llamarada',mana:20,niv:1,cd:2,alc:5.2,t:'uno',f:mag(1.4,12,2.2,22)},{id:'cura',n:'Aliento cálido',mana:20,niv:1,cd:1,t:'cura',f:mag(1.8,14,3.2,24)},{id:'estallido',n:'Estallido de fuego',mana:40,niv:2,cd:4,alc:5.2,rad:2.1,t:'zona',f:mag(1.8,16,3,30)},
  {id:'cadena',n:'Relámpago en cadena',mana:35,niv:4,cd:4,alc:5.4,t:'cadena',k:3,f:mag(1.6,14,2.5,26)},{id:'manto',n:'Escudo de maná',mana:50,niv:6,cd:14,t:'bufo',b:'manto',s:16,x:'el daño gasta tu maná en vez de tu vida'},{id:'ola',n:'Ola de fuego',mana:55,niv:8,cd:4,alc:4.6,ang:.62,t:'cono',f:mag(2.2,18,3.6,34),dot:[4,.12,'quema']},
  {id:'viento',n:'Viento arcano',mana:45,niv:10,cd:2,t:'bufo',b:'prisa',s:9,x:'corres mucho más rápido'},{id:'haz',n:'Gran haz de energía',mana:80,niv:13,cd:6,alc:7.2,anc:.85,t:'linea',f:mag(3,28,4.8,52)},{id:'sombra',n:'Toque de sombra',mana:75,niv:16,cd:2,alc:5,t:'uno',f:mag(4.4,46,7,80)},{id:'meteoros',n:'Lluvia de meteoros',mana:170,niv:20,cd:40,g:4,alc:5.4,rad:4.2,t:'zona',f:mag(5,55,8,95)}],
 [{id:'hielo',n:'Lanza de hielo',mana:20,niv:1,cd:2,alc:5.2,t:'uno',f:mag(1.4,10,2.2,18),frena:2.5},{id:'cura',n:'Savia de la tierra',mana:25,niv:1,cd:1,t:'cura',rad:3.2,f:mag(3.2,26,5.6,44)},{id:'ventisca',n:'Ventisca',mana:40,niv:2,cd:4,rad:2.6,t:'yo',f:mag(1.6,12,2.7,24),frena:4},
  {id:'zarza',n:'Zarza venenosa',mana:25,niv:4,cd:2,alc:5.2,t:'uno',f:mag(1.2,9,1.9,17),dot:[7,.24,'envenena']},{id:'raices',n:'Raíces',mana:35,niv:6,cd:10,alc:5.4,rad:1.7,t:'zona',f:mag(.9,6,1.4,11),raiz:4},{id:'bosque',n:'Abrazo del bosque',mana:75,niv:8,cd:2,t:'cura',rad:4.4,f:mag(5.5,55,9,92)},
  {id:'escarcha',n:'Ola de escarcha',mana:50,niv:10,cd:4,alc:4.6,ang:.62,t:'cono',f:mag(2,16,3.3,30),frena:4},{id:'ciervo',n:'Espíritu del ciervo',mana:45,niv:13,cd:2,t:'bufo',b:'prisa',s:9,x:'corres mucho más rápido'},{id:'brotes',n:'Brotes de vida',mana:85,niv:16,cd:22,rad:4.4,t:'bufo',b:'brota',s:10,x:'tú y tus aliados cercanos recuperan vida cada segundo'},{id:'invierno',n:'Invierno eterno',mana:180,niv:20,cd:40,g:4,rad:4.4,t:'yo',f:mag(4.6,50,7.4,86),frena:5}]];
// segundo tomo: poderes de niveles intermedios y altos
[[{id:'embate',n:'Embate de escudo',mana:20,niv:5,cd:6,alc:1.5,t:'uno',f:fis(.35,.75),aturde:2},{id:'torbellino',n:'Filo danzante',mana:45,niv:12,cd:6,rad:2.4,t:'yo',f:fis(.75,1.45),x3:1},{id:'voluntad',n:'Voluntad de hierro',mana:70,niv:18,cd:1,t:'cura',f:mag(7,90,12,155)},
  {id:'onda',n:'Onda de choque',mana:60,niv:24,cd:8,alc:5.6,anc:1.3,t:'linea',f:fis(.85,1.6),aturde:1.2},{id:'pielp',n:'Piel de piedra',mana:80,niv:28,cd:34,t:'bufo',b:'piedra',s:8,x:'recibes 60 % menos daño'},{id:'titan',n:'Furia del titán',mana:120,niv:32,cd:24,rad:3.7,t:'yo',f:fis(1.5,2.6),aturde:1}],
 [{id:'clava',n:'Virote clavado',mana:22,niv:5,cd:8,alc:5.8,t:'uno',f:fis(.4,.85),raiz:3},{id:'granada',n:'Granada sagrada',mana:50,niv:12,cd:8,alc:5.4,rad:2.1,t:'zona',f:mag(2.6,22,4.2,40)},{id:'diluvio',n:'Diluvio de virotes',mana:85,niv:18,cd:8,alc:5.8,rad:2.7,t:'zona',f:fis(1.0,1.9),x3:1},
  {id:'alba',n:'Luz del alba',mana:120,niv:24,cd:2,t:'cura',rad:4.4,f:mag(8,90,13,155)},{id:'juicio',n:'Lanza del juicio',mana:95,niv:28,cd:18,alc:6,t:'uno',f:fis(1.9,3.2)},{id:'cielo',n:'Cielo dorado',mana:180,niv:32,cd:40,g:4,rad:4.5,t:'yo',f:mag(7.5,65,11.5,115)}],
 [{id:'saeta',n:'Saeta de energía',mana:26,niv:5,cd:2,alc:5.8,t:'uno',f:mag(1.9,15,2.9,27)},{id:'anillof',n:'Anillo de fuego',mana:60,niv:12,cd:4,rad:2.8,t:'yo',f:mag(2.6,20,4,36),dot:[4,.12,'quema']},{id:'drena',n:'Drenar vida',mana:70,niv:18,cd:8,alc:5,t:'uno',f:mag(3.2,32,5.2,58),roba:.45},
  {id:'tormenta',n:'Tormenta eléctrica',mana:125,niv:24,cd:8,alc:5.6,rad:3,t:'zona',f:mag(4.2,42,6.6,74),aturde:.8},{id:'flujo',n:'Flujo arcano',mana:15,niv:28,cd:50,t:'bufo',b:'flujo',s:12,x:'recuperas maná diez veces más rápido'},{id:'solneg',n:'Sol negro',mana:270,niv:32,cd:40,g:4,alc:5.6,rad:4.4,t:'zona',f:mag(8.4,95,12.6,158)}],
 [{id:'roca',n:'Puño de tierra',mana:28,niv:5,cd:4,alc:5.4,t:'uno',f:mag(1.9,14,2.9,26),aturde:.7},{id:'corteza',n:'Corteza viva',mana:60,niv:12,cd:32,t:'bufo',b:'piedra',s:8,x:'recibes 60 % menos daño'},{id:'espinas',n:'Ola de espinas',mana:80,niv:18,cd:4,alc:4.8,ang:.62,t:'cono',f:mag(3,26,4.7,46),dot:[6,.13,'envenena']},
  {id:'granizo',n:'Granizo',mana:115,niv:24,cd:8,alc:5.6,rad:3,t:'zona',f:mag(4,38,6.2,68),frena:3},{id:'renacer',n:'Gran renacer',mana:170,niv:28,cd:2,t:'cura',rad:5,f:mag(11,130,18,215)},{id:'ira',n:'Ira de la naturaleza',mana:260,niv:32,cd:40,g:4,rad:4.6,t:'yo',f:mag(7.8,86,11.8,145),raiz:2}]].forEach((L,i)=>{HECH[i].push(...L);HECH[i].sort((a,b)=>a.niv-b.niv)});
for(const TM of[TOMO3,TOMO4])TM(fis,mag).forEach((L,i)=>{HECH[i].push(...L);HECH[i].sort((a,b)=>a.niv-b.niv)});
// runas: las usa cualquiera con el nivel y la magia que piden; gastan la piedra, no el mana. por: quien sabe grabarlas, gm: mana al grabar, gn: cuantas salen
const run=(x,y,z,w)=>h=>[L5(h)+h.magia[0]*x+y,L5(h)+h.magia[0]*z+w];
// como ahora hay 2 s entre ataques, cada poder de ataque pega un 15 % mas
for(const L of HECH)for(const H of L)if(H.f&&H.t!=='cura'){const f=H.f;H.f=(h,V)=>f(h,V).map(x=>x*1.15)}
export const RUNAS=[{id:'r_dardo',n:'Runa de dardo',niv:4,ml:0,cd:2,alc:6,t:'uno',f:run(.9,11,1.7,22),por:[2,3],gm:60,gn:5},{id:'r_vida',n:'Runa de sanación',niv:8,ml:1,cd:1,t:'cura',f:run(6,75,10.5,130),por:[3],gm:140,gn:2},
 {id:'r_campo',n:'Runa de campo ígneo',niv:8,ml:1,cd:2,alc:6,rad:1.35,t:'zona',f:run(.7,8,1.2,15),campo:10,por:[2],gm:90,gn:3},{id:'r_rayo',n:'Runa de rayo',niv:10,ml:2,cd:2,alc:6,t:'cadena',k:3,f:run(1.2,14,2.2,28),por:[2],gm:120,gn:4},
 {id:'r_para',n:'Runa de parálisis',niv:12,ml:2,cd:6,alc:6,t:'uno',f:run(.2,1,.3,3),raiz:5,frena:9,por:[3],gm:150,gn:2},{id:'r_fuego',n:'Runa de gran fuego',niv:12,ml:3,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[2],gm:180,gn:3},
 {id:'r_hielo',n:'Runa de avalancha',niv:12,ml:3,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.4,20,2.5,38),frena:3,por:[3],gm:180,gn:3},{id:'r_muro',n:'Runa de muro',niv:14,ml:3,cd:2,t:'muro',s:12,x:'levanta un muro de cristal frente a ti que nadie cruza',por:[2],gm:200,gn:2},
 {id:'r_fin',n:'Runa del último aliento',niv:16,ml:4,cd:2,alc:6,t:'uno',f:run(4.6,62,7.6,108),por:[2],gm:260,gn:2},
 {id:'r_espina',n:'Runa de espinas',niv:15,ml:3,cd:2,alc:6,t:'uno',f:run(1.1,14,2,27),dot:[6,.2,'envenena'],por:[3],gm:130,gn:5,fx:'r_dardo',ti:[.45,1,.35]},{id:'r_piedra',n:'Runa de lluvia de piedras',niv:18,ml:4,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[3],gm:180,gn:3,fx:'r_fuego',ti:[.72,.55,.25]},
 {id:'r_trueno',n:'Runa de tormenta',niv:18,ml:4,cd:2,alc:6,rad:2.3,t:'zona',f:run(1.5,23,2.7,43),por:[2],gm:180,gn:3,fx:'r_hielo',ti:[.72,.45,1]},{id:'r_santa',n:'Runa sagrada',niv:20,ml:3,cd:2,alc:6,t:'uno',f:run(2.6,30,4.4,56),por:[1],gm:200,gn:4,fx:'r_dardo',ti:[1,.84,.4]},
 {id:'r_explo',n:'Runa de explosión',niv:24,ml:6,cd:2,alc:6,rad:1.5,t:'zona',f:run(2.6,36,4.4,66),por:[2,3],gm:290,gn:3,fx:'r_fuego',ti:[1,.75,.3]},{id:'r_vidas',n:'Runa de sanación suprema',niv:24,ml:4,cd:1,t:'cura',f:run(14,170,22,290),por:[3],gm:400,gn:1,fx:'r_vida',ti:[.5,.85,1]}].map(q=>({...q,runa:1,mana:0}));
export const HUECOS=14, PAG=7;
// ritmo del juego: 1 = lento clasico, 2 = el doble de experiencia y de practica
export const RITMO=2;
// experiencia por etapas, segun el nivel del heroe: rapido al empezar y luego parejo; pasado el 100 afloja un poco
const ETA=[[8,1.6],[20,1],[100,1],[300,1.4],[500,1.5]]; export const etapaExp=n=>{if(n<=8)return 1.6;for(let i=1;i<ETA.length;i++)if(n<=ETA[i][0]){const[a,b]=ETA[i-1],[c,d]=ETA[i];return b+(d-b)*(n-a)/(c-a)}return 1.5};
export const expDe=n=>Math.round((((n-6)*n+17)*n-12)/6*100);
const CADA={arma:50,escudo:100}; export const pide=(k,niv,V)=>k==='magia'?400*Math.pow(V.b.magia,niv):(V.dist&&k==='arma'?30:CADA[k])*Math.pow(V.b[k],niv-10);
const LL='cenizas-heroes-1'+(globalThis.CZ?CZ.suf:''), nuevo=i=>({exp:0,n:1,v:VOC[i].vida,m:VOC[i].mana,arma:[10,0],escudo:[10,0],magia:[0,0]});
const num=x=>typeof x==='number'&&isFinite(x)&&x>=0, bien=h=>h&&num(h.exp)&&h.exp<1e12&&['arma','escudo','magia'].every(k=>Array.isArray(h[k])&&num(h[k][0])&&h[k][0]<400&&num(h[k][1]))&&num(h.v)&&num(h.m);
let D; try{D=JSON.parse(localStorage.getItem(LL))}catch(e){} D=VOC.map((_,i)=>Array.isArray(D)&&bien(D[i])?D[i]:nuevo(i));
export const vmax=(h,i)=>VOC[i].vida+VOC[i].vn*(h.n-1), mmax=(h,i)=>VOC[i].mana+VOC[i].mn*(h.n-1);
const nivel=h=>{while(h.exp>=expDe(h.n+1))h.n++;while(h.n>1&&h.exp<expDe(h.n))h.n--};
D.forEach((h,i)=>{h.exp=Math.floor(h.exp);h.n=1;nivel(h);h.v=Math.min(h.v,vmax(h,i));h.m=Math.min(h.m,mmax(h,i));if(h.v<1){h.v=vmax(h,i);h.m=mmax(h,i)}});
// hechizos que ya sabe: los primeros vienen de nacimiento y el resto se aprende con el maestro. Quien jugaba antes conserva los suyos
D.forEach((h,i)=>{const ok=HECH[i].map(H=>H.id);h.sab=Array.isArray(h.sab)?h.sab.filter((x,j,a)=>ok.includes(x)&&a.indexOf(x)===j):HECH[i].filter(H=>H.niv<=h.n).map(H=>H.id);for(const H of HECH[i])if(H.niv<=2&&!h.sab.includes(H.id))h.sab.push(H.id);h.ad=Array.isArray(h.ad)?h.ad.filter(x=>/^[0-3]-[01]$/.test(x)):[]});
export const conoce=(i,H)=>!!H.runa||D[i].sab.includes(H.id), aprendibles=i=>HECH[i].filter(H=>H.niv<=D[i].n&&!conoce(i,H));
export function aprende(i,H){const h=D[i];if(conoce(i,H))return;h.sab.push(H.id);const k=h.barra.indexOf(null);if(k>=0&&!h.barra.includes(H.id))h.barra[k]=H.id;guarda()}
// barra: que hechizos lleva a mano cada heroe
D.forEach((h,i)=>{const ok=[...HECH[i].filter(H=>conoce(i,H)),...RUNAS].map(H=>H.id),corta=Array.isArray(h.barra)&&h.barra.length<HUECOS;let b=Array.isArray(h.barra)?h.barra.slice(0,HUECOS).map((x,j,a)=>ok.includes(x)&&a.indexOf(x)===j?x:null):[];while(b.length<HUECOS)b.push(null);if(!Array.isArray(h.barra))HECH[i].filter(H=>H.niv<=h.n&&conoce(i,H)).slice(0,HUECOS).forEach((H,j)=>b[j]=H.id);if(corta)for(const H of HECH[i])if(H.niv<=h.n&&conoce(i,H)&&!b.includes(H.id)){const k=b.indexOf(null);if(k>=0)b[k]=H.id}h.barra=b});
export const deBarra=(i,n)=>{const k=D[i].barra[n];return k&&(k[1]==='_'?RUNAS:HECH[i]).find(H=>H.id===k)};
export function pon(i,n,id){const b=D[i].barra,j=b.indexOf(id);if(j===n){b[n]=null}else{if(j>=0)b[j]=b[n];b[n]=id}guarda()}
// equipo puesto: [objeto, mejora]; los numeros finales salen de aqui
D.forEach((h,i)=>{const o=h.eq&&typeof h.eq==='object'?h.eq:null,q={};for(const s of['arma','escudo','casco','torso','botas']){const x=o&&o[s];q[s]=Array.isArray(x)&&EQ[x[0]]&&EQ[x[0]].s===s&&EQ[x[0]].v.includes(i)?[x[0],Math.max(0,Math.min(5,x[1]|0))]:null}if(!q.arma)q.arma=[INICIO[i],0];if(!o&&i===0)q.escudo=['escudo',0];h.eq=q;h.ben=Math.max(0,Math.min(5,h.ben|0))});
const EST=[];export const est=i=>EST[i]||(EST[i]=(()=>{const V=Object.create(VOC[i]);V.poder=1;V.vel=1;V.def=0;let arm=VOC[i].arm;for(const s in D[i].eq){const x=D[i].eq[s];if(!x)continue;const d=datos(...x);if(d.atk)V.atk=d.atk;if(d.vara)V.vara=d.vara;arm+=d.arm;V.poder*=d.poder;V.vel*=d.vel;if(d.def)V.def=d.def}V.arm=arm;return V})());
export const pone=(i,s,x)=>{D[i].eq[s]=x;EST[i]=null;guarda()};
export const heroes=D; export const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch(e){}}; 
export const nuevos=[]; export function gana(i,e){ const h=D[i],a=h.n; h.exp+=e; nivel(h); if(h.n>a){h.v=vmax(h,i);h.m=mmax(h,i)} nuevos.length=0;for(const H of HECH[i])if(H.niv>a&&H.niv<=h.n){nuevos.push(H);if(!conoce(i,H))continue;const k=h.barra.indexOf(null);if(k>=0&&!h.barra.includes(H.id))h.barra[k]=H.id} return h.n-a; }
export function practica(i,k,c=1){ const h=D[i],s=h[k]; s[1]+=c*RITMO; let u=0; while(s[1]>=pide(k,s[0],VOC[i])){s[1]-=pide(k,s[0],VOC[i]);s[0]++;u++} return u; }
// golpe normal: null = fallo
export function golpe(i){ const h=D[i],V=est(i); if(V.vara)return ent(...V.vara)+Math.round(L5(h)); if(V.dist&&Math.random()<.10)return null; const mx=(V.dist?.09:.085)*V.atk*h.arma[0]+L5(h); return Math.round(rnd(L5(h),mx)); }
export const rango=i=>{const h=D[i],V=est(i),l=Math.round(L5(h));return V.vara?[V.vara[0]+l,V.vara[1]+l]:[l,Math.round((V.dist?.09:.085)*V.atk*h.arma[0]+L5(h))]};
export function hechizo(i,H,k=1){ if(H.runa)k=1; const [a,b]=H.f(D[i],est(i)); return Math.round(rnd(a,b)*k); }
// daño que recibe el heroe: el escudo puede parar, la armadura descuenta
export function recibe(i,mx,rg,k=1,manto=false){ const h=D[i],V=est(i); let d=rg?ent(...rg):ent(0,mx); if(V.def)d-=ent(0,Math.round(h.escudo[0]*V.def)); const ar=V.arm>14?14+(V.arm-14)*.4:V.arm; /* la armadura alta rinde menos por punto */ d-=ent(Math.floor(ar/2),Math.floor(ar))*.5; d=Math.max(0,Math.round(d*k)); let q=d; if(manto){const m=Math.min(h.m,q);h.m-=m;q-=m} h.v=Math.max(0,h.v-q); return d; }
// caer cuesta 10% de experiencia y de lo entrenado
export function cae(i){ const h=D[i],a=h.n,b=h.ben,k=.1*(1-.15*b),q=Math.floor(h.exp*k); h.exp-=q; for(const s of['arma','escudo','magia'])h[s][1]*=1-k; nivel(h); h.v=vmax(h,i);h.m=mmax(h,i); h.ben=0; guarda(); return{exp:q,niv:a-h.n,ben:b,oro:.2*(1-.15*b)}; }
