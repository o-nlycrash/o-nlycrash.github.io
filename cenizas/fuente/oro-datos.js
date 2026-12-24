// En que se va el oro: grabados, lujos, dados, obras del reino, mercader viajero y fondo del clan. Datos puros: los usan el juego y el servidor.
import {EQ,FAMI,PFAM,PAGA} from './objetos.js';
const num=(x,d=1)=>String(+x.toFixed(d)).replace('.',',');
// ---------- grabados: una bonificacion al azar para la pieza que llevas puesta. Se puede repetir las veces que quieras
export const GRAN=25, PASOG=[.36,.30,.20,.10,.04], ESTG=['Tosco','Fino','Noble','Magistral','Legendario'];
// s: lugares; c: que cambia; v: por calidad
export const GRAB={
 filo:{n:'Filo cruel',s:['arma','botas'],c:'cr',v:[1,1.8,2.6,3.6,5],d:'golpe crítico +% %'},
 sed:{n:'Sed de sangre',s:['arma'],c:'lv',v:[.3,.6,.9,1.4,2],d:'robo de vida +% %'},
 pozo:{n:'Pozo sin fondo',s:['arma'],c:'lm',v:[.3,.6,.9,1.3,1.8],d:'robo de maná +% %'},
 peso:{n:'Peso muerto',s:['arma','casco'],c:'dmg',v:[1,1.5,2.2,3,4],d:'haces % % más daño'},
 terco:{n:'Terquedad',s:['escudo','torso','botas'],c:'red',v:[.6,1,1.5,2.1,3],d:'recibes % % menos daño'},
 mano:{n:'Mano firme',s:['escudo','casco'],v:[1,1,2,3,4],c:'hab',d:'+% a tu habilidad principal'},
 brasa:{n:'Contra el fuego',s:['escudo','torso'],c:'fuego',v:[3,5,7,10,14],d:'protección de fuego +% %'},
 nieve:{n:'Contra el hielo',s:['escudo','torso'],c:'hielo',v:[3,5,7,10,14],d:'protección de hielo +% %'},
 tumba:{n:'Contra la muerte',s:['escudo','torso'],c:'muerte',v:[3,5,7,10,14],d:'protección de muerte +% %'},
 latido:{n:'Latido lento',s:['torso','casco'],c:'rec',v:[.08,.14,.2,.28,.4],d:'recuperas % % más vida y maná',x:100},
 paso:{n:'Paso corto',s:['botas'],c:'vel',v:[1,2,3,4,6],d:'velocidad +% %'}};
export const texG=(k,q)=>GRAB[k].d.replace('%',num(GRAB[k].v[q]*(GRAB[k].x||1)));
export const costoG=n=>Math.max(3000,Math.round(n*n*6/100)*100);
export const tiraG=(s,r=Math.random)=>{const L=Object.keys(GRAB).filter(k=>GRAB[k].s.includes(s)),k=L[Math.floor(r()*L.length)];let x=r(),q=0;while(q<4&&(x-=PASOG[q])>0)q++;return[k,q]};
// suma lo grabado: solo vale mientras lleves la misma pieza
export function aplicaG(V,gra,eq,i,rec){ for(const s in gra||{}){const x=gra[s],g=x&&GRAB[x[0]];if(!g||!g.s.includes(s)||!eq[s]||eq[s][0]!==x[2])continue;const n=g.v[x[1]]||0; if(g.c==='vel')V.vel*=1+n/100;else if(g.c==='rec')rec(n);else if(g.c==='hab')V[i>1?'hm':'ha']+=n;else if(['fuego','hielo','muerte'].includes(g.c))V.res[g.c]=Math.min(60,(V.res[g.c]||0)+n);else V[g.c]+=n} }
// ---------- lujos: no dan ventaja. t: titulo, a: aura, m: montura (corre como el caballo de guerra)
export const LUJO={t_adin:{n:'Adinerado',t:'Título',p:4e5},m_azabache:{n:'Corcel azabache',t:'Montura',p:15e5},a_monedas:{n:'Lluvia de monedas',t:'Aura',p:4e6},t_magn:{n:'Magnate',t:'Título',p:6e6},m_nevado:{n:'Oso de los hielos',t:'Montura',p:12e6},m_rubi:{n:'Dragón carmesí',t:'Montura',p:35e6},t_rey:{n:'Rey del oro',t:'Título',p:6e7},
 t_fund:{n:'Fundador',t:'Título',p:0}};
export const TITX={t_adin:'Adinerado',t_magn:'Magnate',t_rey:'Rey del oro',t_fund:'Fundador'};
// ---------- dados: los dos tiran dos dados. Gana el numero mas alto y el empate es de la casa
export const DADO={ci:[9,11,13],n:'Zurdo',nv:20,min:100,tope:n=>Math.round(Math.max(1000,n*n*4)/100)*100,dia:n=>Math.round(Math.max(10000,n*n*32)/100)*100,gana:44};
export const tiraD=(r=Math.random)=>[0,0,0,0].map(()=>1+Math.floor(r()*6));
// ---------- obras del reino: entre todos juntan la meta y sirve para todos durante un dia
export const OBRA={templo:{n:'Campanas del templo',d:'Todos ganan 10 % más experiencia durante 24 horas',ex:.10},merc:{n:'Caminos despejados',d:'Los monstruos sueltan 20 % más monedas durante 24 horas',or:.20},gremio:{n:'Rastreadores del gremio',d:'Las piezas raras salen 20 % más durante 24 horas',ra:.20}}, OBM=15e4, OBMIN=1000;
// ---------- clan: el fondo solo sube. Cada grado da 1 % mas de experiencia a sus miembros
export const FONDO=[15e4,5e5,15e5,4e6,1e7,25e6,6e7], gradoC=f=>{let g=0;while(g<FONDO.length&&f>=FONDO[g])g++;return g};
// ---------- mercader viajero: cambia de ciudad y de mercancia cada lunes. c: cuantos hay para todo el mundo; cada quien compra uno de cada
export const SEMV=7*864e5, semV=t=>Math.floor((t-4*864e5)/SEMV), ciuV=s=>[2,8,0,13,5,10,3,9,14,1,6,11,4,12,7][((s%15)+15)%15];
export const puesto=s=>{ let x=(s*2654435761)>>>0; const r=()=>{x=(Math.imul(x^x>>>15,2246822519)+0x9e3779b9)>>>0;return x/4294967296}, R=[]; const F=FAMI.map((f,j)=>j).filter(j=>j>2);
 for(let v=0;v<4;v++){const j=F[Math.floor(r()*F.length*(v<2?.5:1))],q=FAMI[j].q,k=PFAM[Math.floor(r()*PFAM.length)]+'_'+q;if(R.some(z=>z.k===k))continue;R.push({k,n:1,p:Math.round(EQ[k].vende*7/1000)*1000,c:1})}
 const J=Object.keys(EQ).filter(k=>k[2]==='_'&&/^a[mn]_/.test(k)&&EQ[k].raro),jk=J[Math.floor(r()*J.length)];R.push({k:jk,n:1,p:Math.round(EQ[jk].vende*5/1000)*1000,c:1});
 const M=['cuernod','escamad','nucleog','venda','colmilloo','aguijon','perla','cuerno'];for(let v=0;v<2;v++){const k=M.splice(Math.floor(r()*M.length),1)[0];R.push({k,n:15,p:Math.round(PAGA[k]*15*4/100)*100,c:6})}
 R.push({k:'sello',n:2,p:6000,c:8},{k:'am_alma',n:1,p:9000,c:6}); return R };
