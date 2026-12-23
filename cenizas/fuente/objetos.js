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
// equipo de los niveles altos: seis familias por diez piezas. Las tres primeras se compran en las ciudades; las demas solo las sueltan los monstruos y los jefes
export const FAMI=[{q:'r',nv:25,n:'rúnica',m:'rúnico',c:['#5a6f9c','#b9d2ff','#7fb0ff','#2c3a5c']},{q:'e',nv:35,n:'élfica',m:'élfico',c:['#6fa07a','#e6ffd8','#d8e87a','#2f5238']},{q:'d',nv:50,n:'dracónica',m:'dracónico',c:['#a83a28','#ffc27a','#ffb02a','#4a1c18']},{q:'o',nv:70,n:'de obsidiana',m:'de obsidiana',c:['#2a2736','#c08bff','#8a4ae0','#17151f']},{q:'c',nv:95,n:'del eclipse',m:'del eclipse',c:['#1f2a3c','#ffd96a','#ffa01a','#0f1420']},{q:'v',nv:125,n:'del vacío',m:'del vacío',c:['#5a1f5c','#ffb8f4','#ff4ad0','#240d2c']}];
{const P=[9000,20000,45000,0,0,0],VD=[2600,5200,10500,22000,42000,80000],AT=[52,57,63,70,78,88],BA=[50,55,61,68,76,86],VA=[[37,59],[44,69],[53,82],[64,98],[78,118],[96,143]],PO=[1.33,1.38,1.44,1.51,1.59,1.68],TK=[13,15,17,20,23,27],TM=[9,10,12,14,16,19],CK=[7,8,9,11,13,15],BO=[4,5,6,7,8,10],ES=[6,7,8,10,12,14],PT=[1.17,1.19,1.22,1.25,1.28,1.32];
 FAMI.forEach((f,j)=>{const u=(k,o,z)=>{EQ[k+'_'+f.q]={nv:f.nv,t:5+j+1,p:Math.round(P[j]*z/100)*100,vende:Math.round(VD[j]*z/10)*10,fam:j,...(P[j]?{}:{raro:1}),...o}}; u('esp',{s:'arma',v:[0],atk:AT[j]},1);u('bal',{s:'arma',v:[1],atk:BA[j],poder:PO[j]-.04},1);u('cet',{s:'arma',v:[2],vara:VA[j],poder:PO[j]},1);u('bac',{s:'arma',v:[3],vara:VA[j].map(x=>Math.round(x*.94)),poder:PO[j]},1);
  u('esc',{s:'escudo',v:[0],arm:ES[j],def:.66+j*.03},.5);u('yel',{s:'casco',v:F,arm:CK[j]},.4);u('cap',{s:'casco',v:M,arm:CK[j]-2,poder:1.04+j*.015},.4);u('cor',{s:'torso',v:F,arm:TK[j]},.7);u('tun',{s:'torso',v:M,arm:TM[j],poder:PT[j]},.7);u('bot',{s:'botas',v:T,arm:BO[j],vel:1.12+j*.02},.45)})}
for(const k of['filoS','huesosB','cetroS','baculoS','eszarza','cornam','corazaM','tunicaM','filoC','infiernoB','cetroC','baculoC','yelmoG','mantoB','coronaC','botasM'])EQ[k].raro=1;
export const INICIO=['espada','ballesta','brasa','rama'];
// lo que se vende en la tienda y lo que pagan por el botin
export const POCION={vida:{p:50,c:'v',a:[70,110]},mana:{p:56,c:'m',a:[50,80]},vidaG:{p:115,nv:8,c:'v',a:[170,250]},manaG:{p:93,nv:8,c:'m',a:[120,180]}};
export const PAGA={pelot:34,cuerno:52,escamal:46,aguijon:58,venda:70,colmilloo:62,nucleog:120,flechae:38,escamad:190,cuernod:260,cola:6,hueso:5,oxidada:28,sello:350,ascuaV:17,placaN:42,corona:650,piel:15,colmillo:8,seda:13,corazonB:480,perla:55,ron:22,escama:620,calabaza:2,flecha:1,vida:12,mana:14,vidaG:28,manaG:23};
// runas en la tienda: precio de compra y de venta
export const RUNA={r_dardo:14,r_campo:32,r_rayo:38,r_vida:90,r_para:80,r_fuego:52,r_hielo:52,r_muro:85,r_fin:120,r_espina:24,r_piedra:52,r_trueno:52,r_santa:46,r_explo:75,r_vidas:210}, BLANCA=10;
for(const k in RUNA)PAGA[k]=Math.max(3,Math.round(RUNA[k]*.22)); PAGA.runaB=3;
// compradores que pagan mejor ciertas cosas
export const ESPECIAL={Bram:{piel:22,colmillo:13},Nerea:{seda:20},Bruno:{corazonB:690,hueso:8},'Tobías':{cola:10},Rufo:{corona:920,ascuaV:25,perla:80,escama:880},Borgan:{oxidada:44,placaN:62},Baltasar:{ron:34}};
export const DICE={Bram:'Pieles y colmillos: con eso se pasa el invierno.',Nerea:'La seda buena la pago como pescado grande.',Bruno:'Madera viva y huesos para la cola. Nada más.','Tobías':'Las colas son para... no preguntes por el estofado.',Rufo:'Reliquias, brasas y perlas. En otro puerto valen el doble.',Baltasar:'Ron. Del que no pregunta de dónde viene.'};
export const venta=k=>PAGA[k]||(EQ[k]?EQ[k].vende||Math.max(5,Math.round(EQ[k].p*.3)):0);
// forja: hasta +5
export const TOPE=5, forja=(k,m)=>{const e=EQ[k],b=Math.max(e.p||900,120);return{oro:Math.round(b*[.25,.4,.65,1,1.5][m]/5)*5,hueso:[2,4,6,9,12][m],sello:m===4?1:0}};
export const suma=(k,m)=>{const e=EQ[k];return{atk:e.atk?e.atk+m*2:0,vara:e.vara?e.vara.map(x=>Math.round(x*(1+m*.07))):null,arm:(e.arm||0)+(e.arm?m:0),def:e.def?e.def+m*.02:0,poder:(e.poder||1)+(e.s==='arma'&&!(e.v[0]===0)?m*.02:0),vel:e.vel||1}};
export const bendicion=n=>50+n*25;
