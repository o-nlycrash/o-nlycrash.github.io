// Equipo y precios, sin graficos. s: ranura, v: vocaciones (0 caballero, 1 paladin, 2 mago, 3 druida), nv: nivel, t: categoria del modelo
export const RAN={arma:'Arma',escudo:'Escudo',casco:'Cabeza',torso:'Cuerpo',botas:'Pies'};
const M=[2,3],F=[0,1],T=[0,1,2,3];
export const EQ={
 espada:{s:'arma',v:[0],nv:1,t:0,atk:24,p:60},larga:{s:'arma',v:[0],nv:5,t:1,atk:30,p:420},vigia:{s:'arma',v:[0],nv:10,t:2,atk:37,p:1600},negra:{s:'arma',v:[0],nv:16,t:3,atk:46,p:5200},
 ballesta:{s:'arma',v:[1],nv:1,t:0,atk:24,p:60},caza:{s:'arma',v:[1],nv:5,t:1,atk:29,poder:1.06,p:420},asedio:{s:'arma',v:[1],nv:10,t:2,atk:36,poder:1.13,p:1600},real:{s:'arma',v:[1],nv:16,t:3,atk:44,poder:1.2,p:5200},
 brasa:{s:'arma',v:[2],nv:1,t:0,vara:[8,18],p:60},ascua:{s:'arma',v:[2],nv:5,t:1,vara:[13,25],poder:1.07,p:420},igneo:{s:'arma',v:[2],nv:10,t:2,vara:[20,35],poder:1.15,p:1600},volcan:{s:'arma',v:[2],nv:16,t:3,vara:[29,48],poder:1.24,p:5200},
 rama:{s:'arma',v:[3],nv:1,t:0,vara:[7,16],p:60},escarcha:{s:'arma',v:[3],nv:5,t:1,vara:[12,23],poder:1.07,p:420},glaciar:{s:'arma',v:[3],nv:10,t:2,vara:[18,33],poder:1.15,p:1600},invernal:{s:'arma',v:[3],nv:16,t:3,vara:[27,45],poder:1.24,p:5200},
 escudo:{s:'escudo',v:[0],nv:1,t:0,arm:1,def:.35,p:50},eshierro:{s:'escudo',v:[0],nv:6,t:1,arm:2,def:.45,p:480},estorre:{s:'escudo',v:[0],nv:12,t:2,arm:4,def:.58,p:2100},
 gorro:{s:'casco',v:T,nv:1,arm:1,p:45},casco:{s:'casco',v:F,nv:3,arm:2,p:160},capucha:{s:'casco',v:M,nv:6,arm:2,poder:1.03,p:420},yelmo:{s:'casco',v:F,nv:10,arm:4,p:1100},yelmoG:{s:'casco',v:T,nv:8,arm:5,p:0,vende:900},mantoB:{s:'torso',v:T,nv:10,arm:6,poder:1.06,p:0,vende:1500},coronaC:{s:'casco',v:T,nv:14,arm:7,poder:1.08,p:0,vende:2600},
 cuero:{s:'torso',v:T,nv:1,arm:2,p:90},malla:{s:'torso',v:F,nv:6,arm:5,p:560},tunica:{s:'torso',v:M,nv:6,arm:4,poder:1.05,p:560},placas:{s:'torso',v:F,nv:12,arm:9,p:2600},manto:{s:'torso',v:M,nv:12,arm:6,poder:1.1,p:2600},
 botas:{s:'botas',v:T,nv:1,arm:1,p:60},grebas:{s:'botas',v:T,nv:7,arm:2,p:460},viento:{s:'botas',v:T,nv:9,arm:1,vel:1.12,p:2400},botasM:{s:'botas',v:T,nv:12,arm:4,vel:1.12,poder:1.03,p:0,vende:2100}};
 // solo salen de los jefes
Object.assign(EQ,{
 filoS:{s:'arma',v:[0],nv:9,t:4,atk:41,p:0,vende:1900},huesosB:{s:'arma',v:[1],nv:9,t:4,atk:40,poder:1.15,p:0,vende:1900},cetroS:{s:'arma',v:[2],nv:9,t:4,vara:[23,39],poder:1.18,p:0,vende:1900},baculoS:{s:'arma',v:[3],nv:9,t:4,vara:[21,37],poder:1.18,p:0,vende:1900},
 eszarza:{s:'escudo',v:[0],nv:13,t:3,arm:5,def:.64,p:0,vende:2600},cornam:{s:'casco',v:T,nv:13,arm:6,poder:1.05,p:0,vende:2300},
 corazaM:{s:'torso',v:F,nv:15,arm:12,p:0,vende:3600},tunicaM:{s:'torso',v:M,nv:15,arm:8,poder:1.14,p:0,vende:3600},
 filoC:{s:'arma',v:[0],nv:18,t:5,atk:52,p:0,vende:6000},infiernoB:{s:'arma',v:[1],nv:18,t:5,atk:50,poder:1.27,p:0,vende:6000},cetroC:{s:'arma',v:[2],nv:18,t:5,vara:[33,54],poder:1.31,p:0,vende:6000},baculoC:{s:'arma',v:[3],nv:18,t:5,vara:[31,51],poder:1.31,p:0,vende:6000}});
for(const k of['filoS','huesosB','cetroS','baculoS','eszarza','cornam','corazaM','tunicaM','filoC','infiernoB','cetroC','baculoC','yelmoG','mantoB','coronaC','botasM'])EQ[k].raro=1;
export const INICIO=['espada','ballesta','brasa','rama'];
// lo que se vende en la tienda y lo que pagan por el botin
export const POCION={vida:{p:50,c:'v',a:[70,110]},mana:{p:56,c:'m',a:[50,80]},vidaG:{p:115,nv:8,c:'v',a:[170,250]},manaG:{p:93,nv:8,c:'m',a:[120,180]}};
export const PAGA={cola:6,hueso:5,oxidada:28,sello:350,ascuaV:17,placaN:42,corona:650,piel:15,colmillo:8,seda:13,corazonB:480,perla:55,ron:22,escama:620,calabaza:2,flecha:1,vida:12,mana:14,vidaG:28,manaG:23};
// runas en la tienda: precio de compra y de venta
export const RUNA={r_dardo:14,r_campo:32,r_rayo:38,r_vida:90,r_para:80,r_fuego:52,r_hielo:52,r_muro:85,r_fin:120}, BLANCA=10;
for(const k in RUNA)PAGA[k]=Math.max(3,Math.round(RUNA[k]*.22)); PAGA.runaB=3;
// compradores que pagan mejor ciertas cosas
export const ESPECIAL={Bram:{piel:22,colmillo:13},Nerea:{seda:20},Bruno:{corazonB:690,hueso:8},'Tobías':{cola:10},Rufo:{corona:920,ascuaV:25,perla:80,escama:880},Borgan:{oxidada:44,placaN:62},Baltasar:{ron:34}};
export const DICE={Bram:'Pieles y colmillos: con eso se pasa el invierno.',Nerea:'La seda buena la pago como pescado grande.',Bruno:'Madera viva y huesos para la cola. Nada más.','Tobías':'Las colas son para... no preguntes por el estofado.',Rufo:'Reliquias, brasas y perlas. En otro puerto valen el doble.',Baltasar:'Ron. Del que no pregunta de dónde viene.'};
export const venta=k=>PAGA[k]||(EQ[k]?EQ[k].vende||Math.max(5,Math.round(EQ[k].p*.3)):0);
// forja: hasta +5
export const TOPE=5, forja=(k,m)=>{const e=EQ[k],b=Math.max(e.p||900,120);return{oro:Math.round(b*[.25,.4,.65,1,1.5][m]/5)*5,hueso:[2,4,6,9,12][m],sello:m===4?1:0}};
export const suma=(k,m)=>{const e=EQ[k];return{atk:e.atk?e.atk+m*2:0,vara:e.vara?e.vara.map(x=>Math.round(x*(1+m*.07))):null,arm:(e.arm||0)+(e.arm?m:0),def:e.def?e.def+m*.02:0,poder:(e.poder||1)+(e.s==='arma'&&!(e.v[0]===0)?m*.02:0),vel:e.vel||1}};
export const bendicion=n=>50+n*25;
