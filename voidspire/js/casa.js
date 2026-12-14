'use strict';
/* =========================================================
   CASAS · 10+ casas por ciudad (30 en total) que se alquilan con Brisa (Ciudad), Ruth (Escarcha) y Zaid (Khet). Cada jugador ve su propia decoración.
   Muebles comprables con oro, modo decorar (colocar/recoger frente a ti) y muñeco de entrenamiento offline.
   Datos en hero.house = {id, until, stash, items:[{k,ix,iy}], inv:{k:n}, tp:{stat:puntos}, tr:{st,since}}
   ========================================================= */
const CASA=(()=>{
const HOUSES={};HOUSE_LOTS.forEach((l,i)=>{const num=HOUSE_LOTS.filter((q,j)=>q.town===l.town&&j<=i).length;HOUSES[l.id]={n:'Casa '+num,town:l.town,cells:(l.w-2)*(l.h-2),m:HOUSE_TOWNS[l.town].mul}});
const price=(id,d)=>{const H0=HOUSES[id],p7=Math.round(330*H0.cells*H0.m/50)*50;return d===30?Math.round(p7*3.5/50)*50:p7};
const TOWN_OF={'Brisa · Inmobiliaria':'ciudad','Ruth · Inmobiliaria':'escarcha','Zaid · Inmobiliario':'khet','Nefer · Inmobiliaria':'ankra','Cora · Inmobiliaria':'pantano','Elia · Inmobiliaria':'bosque','Brisa Mar · Inmobiliaria':'brisa','Lani · Inmobiliaria':'palma','Samira · Inmobiliaria':'darashia','Brunhilda · Inmobiliaria':'montana'};
/* layer: f = suelo (ocupa casillas), r = alfombra (se pisa), w = pared (solo en la fila de arriba) */
const DECOR={
 cama_azul:{n:'Cama azul',ic:'🛏️',p:600,t:'bed',w:60,d:90,fw:1,fh:2,col:'#4a6ab0'},
 cama_roja:{n:'Cama roja',ic:'🛏️',p:600,t:'bed',w:60,d:90,fw:1,fh:2,col:'#8a3a3a'},
 mesa:{n:'Mesa de madera',ic:'🪵',p:400,t:'table',w:62,d:44,fw:1,fh:1,col:'#8a5a30'},
 mesa_larga:{n:'Mesa larga',ic:'🪵',p:700,t:'table',w:120,d:46,fw:2,fh:1,col:'#6a4a30'},
 taburete:{n:'Taburete',ic:'🪑',p:80,t:'stool',w:26,d:20,fw:1,fh:1},
 cofre:{n:'Cofre decorativo',ic:'🧰',p:500,t:'chest',w:56,d:34,fw:1,fh:1},
 estanteria:{n:'Estantería',ic:'📚',p:700,t:'bookshelf',w:62,d:34,up:140,fw:1,fh:1,col:'#8a5a30'},
 helecho:{n:'Helecho',ic:'🌿',p:150,t:'plant',w:36,d:28,fw:1,fh:1},
 candelabro:{n:'Candelabro',ic:'🕯️',p:250,t:'candles',w:26,d:22,fw:1,fh:1},
 chimenea:{n:'Chimenea',ic:'🔥',p:1500,t:'fireplace',w:124,d:34,up:140,fw:2,fh:1},
 barril:{n:'Barril',ic:'🛢️',p:200,t:'barrel',w:40,d:30,fw:1,fh:1},
 tonel:{n:'Tonel',ic:'🍺',p:220,t:'cask',w:56,d:40,fw:1,fh:1},
 farol:{n:'Farol',ic:'🏮',p:300,t:'lantern',w:24,d:20,fw:1,fh:1},
 columna:{n:'Columna',ic:'🏛️',p:600,t:'column',w:44,d:34,up:150,fw:1,fh:1},
 estatua_piedra:{n:'Estatua de piedra',ic:'🗿',p:3500,t:'statue',w:46,d:38,fw:1,fh:1,col:'#9a9aa8'},
 estatua_oro:{n:'Estatua dorada',ic:'🏆',p:12000,t:'statue',w:46,d:38,fw:1,fh:1,col:'#d9b640'},
 dummy:{n:'Muñeco de entrenamiento',ic:'🎯',p:5000,t:'dummy',w:50,d:40,fw:1,fh:1,lim:1},
 alfombra:{n:'Alfombra roja',ic:'🟥',p:350,t:'mat',w:60,d:30,fw:1,fh:1,layer:'r'},
 piel:{n:'Piel de oso',ic:'🐻',p:900,t:'pelt',w:110,d:46,fw:2,fh:1,layer:'r',col:'#7a5a3a'},
 cuadro:{n:'Cuadro',ic:'🖼️',p:300,t:'painting',w:50,fw:1,fh:1,layer:'w',col:'#5a8a5a'},
 reloj:{n:'Reloj de pared',ic:'🕰️',p:350,t:'clock',w:30,fw:1,fh:1,layer:'w'},
 cortina:{n:'Cortina',ic:'🪟',p:280,t:'curtain',w:50,fw:1,fh:1,layer:'w',col:'#4a6ab0'},
 mapa:{n:'Mapa antiguo',ic:'🗺️',p:400,t:'map',w:60,fw:1,fh:1,layer:'w'},
 escudo:{n:'Escudo de pared',ic:'🛡️',p:500,t:'shield',w:60,fw:1,fh:1,layer:'w'},
 estandarte:{n:'Estandarte',ic:'🚩',p:450,t:'banner',w:40,up:130,fw:1,fh:1,layer:'w',col:'#c9a64a'}
};
Object.values(DECOR).forEach(D=>{D.layer=D.layer||'f'});
const ECOST=.5,TR_MAXH=12;           // Energía que gasta el entrenamiento por hora entrenada, y tope de horas por sesión
const trCost=n=>(n+1)*3;             // horas de entrenamiento por nivel (Kael sigue siendo la vía rápida con oro)
let RT=[];                           // objetos dibujados en el mundo (no se guardan)

const H=()=>hero.house;
const GRACE=typeof HOUSE_GRACE!=='undefined'?HOUSE_GRACE:7*864e5;   // una semana de gracia tras vencer
const active=()=>{const h=hero.house;return !!(h&&h.until>0&&h.until+GRACE>Date.now())};
const overdue=()=>{const h=hero.house;return !!(h&&h.until>0&&h.until<=Date.now()&&active())};
const hid=()=>{const h=hero.house;if(!h)return null;if(!h.id&&h.until>0)h.id='ha';return h.id||null};
const owns=id=>active()&&hid()===id;
const surf=()=>(typeof LEVELS!=='undefined'&&LEVELS&&LEVELS.sur)||null;
const bOf=id=>{const L=surf();return L&&L.buildings.find(b=>b.rent===id)};
const hs=()=>{const h=hero.house||(hero.house={until:0,stash:{}});h.stash=h.stash||{};h.items=h.items||[];h.inv=h.inv||{};h.tp=h.tp||{};return h};
const inside=b=>!!b&&typeof LV!=='undefined'&&LV.id==='sur'&&hero.x>(b.tx+1)*TS&&hero.x<(b.tx+b.w-1)*TS&&hero.y>(b.ty+1)*TS&&hero.y<(b.ty+b.h)*TS;
const myB=()=>{const id=hid();return id&&active()?bOf(id):null};

/* ---------- mundo: poner y quitar objetos ---------- */
function rmObj(L,o){const i=L.objs.indexOf(o);if(i>=0)L.objs.splice(i,1);L.buckets.forEach(a=>{const j=a.indexOf(o);if(j>=0)a.splice(j,1)})}
function clearWorld(){const L=surf();if(!L){RT=[];return}RT.forEach(r=>{rmObj(L,r.o);if(r.li){const j=L.lights.indexOf(r.li);if(j>=0)L.lights.splice(j,1)}});RT=[]}
function mkObj(L,b,it){const D=DECOR[it.k];if(!D)return null;
  const x=(b.tx+1+it.ix+D.fw/2)*TS,y=(b.ty+1+it.iy+D.fh)*TS-8;
  const o=L.add({k:'prop',t:D.t,x,y,w:D.w,d:D.d||34,hw:D.w+30,up:D.up||120,dn:20,col:D.col,h:b.ht,nb:(D.layer==='r'||D.layer==='w')?1:undefined});
  let li=null;const lp=(typeof LIGHTP!=='undefined')&&LIGHTP[D.t];if(lp){L.light(x,y-50,lp[0],lp[1],lp[2],1);li=L.lights[L.lights.length-1]}
  return {o,li}}
function sync(){const L=surf();if(!L)return;clearWorld();if(!active())return;const b=myB();if(!b)return;const h=hs();
  h.items.forEach(it=>{const r=mkObj(L,b,it);if(r)RT.push(r)});try{chunkCache.clear()}catch(e){}}

/* ---------- colocar / recoger ---------- */
function cells(D,ix,iy){const a=[];for(let y=0;y<D.fh;y++)for(let x=0;x<D.fw;x++)a.push([ix+x,iy+y]);return a}
function target(b){const iw=b.w-2,ih=b.h-2,cx=Math.floor(hero.x/TS)-(b.tx+1),cy=Math.floor(hero.y/TS)-(b.ty+1);
  const dx=hero.dir==='e'?1:hero.dir==='w'?-1:0,dy=hero.dir==='s'?1:hero.dir==='n'?-1:0;return{cx,cy,tx:cx+dx,ty:cy+dy,dx,dy,iw,ih}}
function canPlace(b,k,ix,iy){const D=DECOR[k],h=hs(),iw=b.w-2,ih=b.h-2;
  for(const [x,y] of cells(D,ix,iy)){if(x<0||y<0||x>=iw||y>=ih)return 'Ahí no cabe';
    if(D.layer==='w'&&y!==0)return 'Los objetos de pared van en la fila de arriba';
    if(D.layer==='f'&&x===b.door-1&&y===ih-1)return 'Deja libre la entrada';}
  const T=target(b);
  if(D.layer==='f'&&cells(D,ix,iy).some(c=>c[0]===T.cx&&c[1]===T.cy))return 'Muévete un paso: estás encima de ese lugar';
  for(const it of h.items){const E=DECOR[it.k];if(!E||E.layer!==D.layer)continue;
    const ec=cells(E,it.ix,it.iy);if(cells(D,ix,iy).some(c=>ec.some(e=>e[0]===c[0]&&e[1]===c[1])))return 'Ya hay algo ahí'}
  if(D.lim&&h.items.filter(it=>it.k===k).length>=D.lim)return 'Solo cabe uno en la casa';
  return ''}
function place(k){const b=myB();if(!b||!inside(b)){toast('Entra a tu casa para colocar muebles',1500);return}
  const h=hs(),D=DECOR[k];if(!D||!(h.inv[k]>0))return;const T=target(b);
  let ix=T.tx,iy=T.ty;if(T.dx<0)ix=T.tx-(D.fw-1);if(T.dy<0)iy=T.ty-(D.fh-1);
  if(D.layer==='w'){iy=0;ix=T.layer===undefined?T.tx:T.tx}
  const err=canPlace(b,k,ix,iy);if(err){toast('🏠 '+err,1800);return}
  h.inv[k]--;if(!h.inv[k])delete h.inv[k];h.items.push({k,ix,iy});sync();save();paint()}
function pick(){const b=myB();if(!b||!inside(b)){toast('Entra a tu casa para recoger muebles',1500);return}
  const h=hs(),T=target(b);let hit=null;
  for(const lay of ['f','w','r']){for(const it of h.items){const D=DECOR[it.k];if(!D||D.layer!==lay)continue;
    if(cells(D,it.ix,it.iy).some(c=>(c[0]===T.tx&&c[1]===T.ty)||(lay==='r'&&c[0]===T.cx&&c[1]===T.cy))){hit=it;break}}if(hit)break}
  if(!hit){toast('No hay nada frente a ti',1200);return}
  if(hit.k==='dummy'&&h.tr)claim();
  h.items.splice(h.items.indexOf(hit),1);h.inv[hit.k]=(h.inv[hit.k]||0)+1;sync();save();paint()}
function buy(k){const D=DECOR[k];if(!D)return;if(!active()&&!(hero.house&&hero.house.items)){}
  if(hero.gold<D.p){toast('No te alcanza el oro',1200);return}
  const h=hs();hero.gold-=D.p;h.inv[k]=(h.inv[k]||0)+1;toast('🛋 Compraste: '+D.n,1400);save();try{ui()}catch(e){}}
function save(){try{saveGame()}catch(e){}}

/* ---------- muñeco de entrenamiento (offline) ---------- */
const RATE={h:1,s:.5};               // puntos de entrenamiento por hora: muñeco de casa 1, estatuas del Salón .5
const trainHours=()=>{const h=hero.house,t=h&&h.tr;if(!t)return 0;return Math.max(0,Math.min(TR_MAXH,(Date.now()-t.since)/36e5))};
const hallB=()=>{const L=surf();return L&&L.buildings.find(b=>b.id==='salon')};
const inHall=()=>inside(hallB());
function startTrain(st,w){w=w||'h';const h=hs();if(!TRAIN_STATS[st])return;
  if(w==='h'){if(!active()||!h.items.some(it=>it.k==='dummy')){toast('Coloca un muñeco de entrenamiento en tu casa',1800);return}}
  else if(!inHall()){toast('Entra al Salón de Entrenamiento para usar las estatuas',2000);return}
  if(hero.stam<2){toast('Estás sin Energía: descansa para poder entrenar',2000);return}
  if(trainLv(st)>=TRAIN_MAX){toast('Esa stat ya está al máximo',1500);return}
  if(h.tr)claim(true);h.tr={st,since:Date.now(),w};save();toast('🎯 Entrenando '+TRAIN_STATS[st][1]+'. Puedes cerrar el juego (hasta '+TR_MAXH+' h).',3200);paint()}
function claim(silent){const h=hero.house;if(!h||!h.tr)return;const st=h.tr.st,w=h.tr.w||'h';let hrs=trainHours();
  hrs=Math.min(hrs,hero.stam/ECOST);hero.stam=Math.max(0,hero.stam-hrs*ECOST);h.tr=null;
  if(hrs<=0){if(!silent)toast('Aún no acumulaste entrenamiento',1500);save();paint();return}
  const pts=hrs*RATE[w];
  h.tp=h.tp||{};h.tp[st]=(h.tp[st]||0)+pts;hero.train=hero.train||{};let up=0;
  while(trainLv(st)<TRAIN_MAX&&hero.lv>=trainReq(trainLv(st))&&h.tp[st]>=trCost(trainLv(st))){h.tp[st]-=trCost(trainLv(st));hero.train[st]=trainLv(st)+1;up++}
  if(up)recalcStats(false);
  toast('🎯 Entrenaste '+hrs.toFixed(1)+' h: '+TRAIN_STATS[st][0]+' '+TRAIN_STATS[st][1]+(up?' ¡subió '+up+' nivel'+(up>1?'es':'')+'! (ahora '+trainLv(st)+'/'+TRAIN_MAX+')':' (te faltan '+Math.max(0,Math.ceil((trCost(trainLv(st))-h.tp[st])/RATE[w]))+' h para el siguiente nivel)'),5000);
  save();try{ui()}catch(e){}paint()}
/* pestaña "Estatuas" de Maestro Kael (solo se empieza dentro del Salón; la casa rinde el doble) */
function hallHTML(){const h=hs(),ins=inHall();
  let o='<div class="note">Las estatuas del Salón entrenan <b>mientras estás desconectado</b> (hasta '+TR_MAXH+' h). Entrenas la mitad de rápido que con un muñeco en tu casa y gastas media hora de Energía por hora. Para empezar debes estar dentro del Salón. Mismo tope de '+TRAIN_MAX+' niveles que Kael.</div>';
  if(h.tr){const hr=trainHours(),pre=Math.min(hr,hero.stam/ECOST);
    o+='<div class="row"><span class="nm">Entrenando '+TRAIN_STATS[h.tr.st][0]+' '+TRAIN_STATS[h.tr.st][1]+(h.tr.w==='s'?' (estatua)':' (muñeco de casa)')+'<span class="sub">Llevas '+hr.toFixed(1)+' h · gastará '+(pre*ECOST).toFixed(1)+' de Energía</span></span><button class="sb go" data-a="hclaim">Cobrar</button></div>'}
  Object.keys(TRAIN_STATS).forEach(st=>{const n=trainLv(st),tp=(h.tp&&h.tp[st])||0;
    o+='<div class="row"><span class="nm">🗿 '+TRAIN_STATS[st][0]+' '+TRAIN_STATS[st][1]+' <b>'+n+'/'+TRAIN_MAX+'</b><span class="sub">'+(n>=TRAIN_MAX?'Máximo':'Siguiente nivel: '+Math.ceil(trCost(n)/RATE.s)+' h en estatua · llevas '+(tp/RATE.s).toFixed(1)+' h'+(hero.lv<trainReq(n)?' · pide Nv '+trainReq(n):''))+'</span></span><button class="sb" data-a="hstat:'+st+'" '+(n>=TRAIN_MAX||!ins?'disabled':'')+'>Entrenar</button></div>'});
  if(!ins)o+='<div class="note">Estás fuera del Salón: los botones se activan al entrar.</div>';
  return o}

/* ---------- cobro automático del banco (estilo Tibia) ----------
   Al vencer, si hay oro en el BANCO se cobran 30 días solos. Si no alcanza, empieza 1 semana de gracia (la casa sigue abierta)
   y el cobro se reintenta cada pocos segundos: basta con depositar oro. Pasada la semana, la casa se cierra. */
let warned=0;
function toggleAuto(){const h=hs();h.auto=h.auto===false;toast(h.auto===false?'Cobro automático del banco: NO':'Cobro automático del banco: SÍ',1600);save()}
function rentTick(){const h=hero.house;if(!h||!h.id||!(h.until>0))return;const now=Date.now();
  if(h.until>now){warned=0;return}
  if(h.until+GRACE<=now)return;
  const c=price(h.id,30);
  if(h.auto!==false&&hero.bank>=c){hero.bank-=c;h.until+=30*864e5;warned=0;toast('🏦 Alquiler de '+HOUSES[h.id].n+' cobrado del banco: '+gp(c)+' (30 días)',3800);sync();save();return}
  if(!warned){warned=1;toast('⚠️ Alquiler vencido. Deposita '+gp(c)+' en el banco'+(h.auto===false?' y paga en la inmobiliaria':'')+'. Te quedan '+Math.ceil((h.until+GRACE-now)/864e5)+' día(s) de gracia.',6000)}}
setInterval(rentTick,20000);setTimeout(rentTick,4000);

/* ---------- alquiler ---------- */
function rent(id,d){const H0=HOUSES[id];if(!H0||(d!==7&&d!==30))return;const h=hs();
  if(active()&&hid()!==id){toast('Ya tienes alquilada otra casa. Espera a que venza.',2200);return}
  const c=price(id,d);if(hero.gold<c){toast('No te alcanza el oro',1200);return}
  const first=!h.id;hero.gold-=c;h.id=id;h.until=((h.until>0&&Date.now()<h.until+GRACE)?h.until:Date.now())+d*864e5;   // si estaba en gracia, el pago cubre esos días
  if(first&&!h.gift){h.gift=1;h.inv.cama_azul=(h.inv.cama_azul||0)+1;h.inv.mesa=(h.inv.mesa||0)+1;h.inv.taburete=(h.inv.taburete||0)+1;toast('🏠 '+H0.n+' alquilada por '+d+' días. Te regalan una cama, una mesa y un taburete.',3600)}
  else toast('🏠 '+H0.n+' alquilada por '+d+' días',2200);
  sync();save()}

/* ---------- HTML de Brisa ---------- */
function rentRows(){const h=hs(),on=active(),cur=hid();let o='';
  const town=(typeof npcUI!=='undefined'&&npcUI&&TOWN_OF[npcUI.n.n])||'ciudad';
  o+='<h4>'+HOUSE_TOWNS[town].n+' · '+Object.keys(HOUSES).filter(k=>HOUSES[k].town===town).length+' casas</h4>';
  Object.keys(HOUSES).filter(id=>HOUSES[id].town===town).sort((a,b)=>HOUSES[a].cells-HOUSES[b].cells).forEach(id=>{const sz=HOUSES[id].cells;const mine=on&&cur===id;
    const dis=(on&&!mine)?'disabled':'';
    o+='<div class="row"><span class="nm">🏠 '+HOUSES[id].n+(mine?' <b>(tuya)</b>':'')+'<span class="sub">'+sz+' casillas'+(sz<=12?' · pequeña':sz>=25?' · grande':' · mediana')+(mine?(overdue()?' · ⚠️ vencido, gracia: '+Math.ceil((h.until+GRACE-Date.now())/864e5)+' día(s)':' · quedan '+Math.ceil((h.until-Date.now())/864e5)+' día(s)'):'')+'</span></span>'
     +'<button class="sb" data-a="hrent:'+id+':7" '+(dis||hero.gold<price(id,7)?'disabled':'')+'>7 d · '+gp(price(id,7))+'</button>'
     +'<button class="sb go" data-a="hrent:'+id+':30" '+(dis||hero.gold<price(id,30)?'disabled':'')+'>30 d · '+gp(price(id,30))+'</button></div>'});
  if(h.id)o+='<div class="row"><span class="nm">🏦 Cobro automático del banco (30 días)<span class="sub">'+(h.auto===false?'Desactivado: renueva tú':'Al vencer se cobra solo si hay oro en el banco')+'</span></span><button class="sb" data-a="hauto">'+(h.auto===false?'Activar':'Desactivar')+'</button></div>';
  if(on&&HOUSES[cur]&&HOUSES[cur].town!==town)o+='<div class="note">Tienes alquilada una casa en '+HOUSE_TOWNS[HOUSES[cur].town].n+'.</div>';
  return o}
function shopHTML(){let o='<div class="note">Muebles y decoraciones para tu casa. Cómpralos aquí y colócalos desde dentro con el botón 🏠 que aparece al entrar a tu casa.</div>';
  const grp=[['Muebles','f'],['Alfombras','r'],['Pared','w']];
  grp.forEach(g=>{o+='<h4>'+g[0]+'</h4>';Object.keys(DECOR).filter(k=>DECOR[k].layer===g[1]).forEach(k=>{const D=DECOR[k],n=(hs().inv[k]||0);
    o+='<div class="row"><span class="nm">'+D.ic+' '+D.n+(n?'<span class="sub">Tienes '+n+' sin colocar</span>':'')+'</span><button class="sb" data-a="dbuy:'+k+'" '+(hero.gold<D.p?'disabled':'')+'>'+gp(D.p)+' <i class="cn"></i></button></div>'})});
  return o}

/* ---------- panel dentro de la casa ---------- */
let P=null,BTN=null;
function paint(){if(!P||P.style.display!=='block')return;const h=hs(),b=myB(),ins=inside(b);
  let o='<h3>🏠 '+(hid()&&HOUSES[hid()]?HOUSES[hid()].n+' · '+HOUSE_TOWNS[HOUSES[hid()].town].n:'Mi casa')+'<span class="x" data-c="close">×</span></h3>';
  if(!ins){o+='<div class="note">Entra a tu casa para decorar.</div>';P.innerHTML=o;return}
  o+='<div class="note">Mira hacia donde quieres colocar (camina hacia esa dirección) y toca <b>Colocar</b>. Los objetos de pared van en la fila de arriba. Cada jugador ve su propia decoración.</div>';
  o+='<div class="row"><span class="nm">Recoger lo que tienes enfrente</span><button class="sb go" data-c="pick">✋ Recoger</button></div>';
  const inv=Object.keys(h.inv).filter(k=>h.inv[k]>0&&DECOR[k]);
  o+='<h4>Mis muebles sin colocar</h4>'+(inv.length?inv.map(k=>'<div class="row"><span class="nm">'+DECOR[k].ic+' '+DECOR[k].n+' ×'+h.inv[k]+'</span><button class="sb go" data-c="place:'+k+'">Colocar</button></div>').join(''):'<div class="note">No tienes muebles sin colocar. Compra con un inmobiliario (pestaña Muebles).</div>');
  const hasD=h.items.some(it=>it.k==='dummy');
  if(hasD){o+='<h4>🎯 Entrenamiento</h4>';
    if(h.tr){const hr=trainHours(),pre=Math.min(hr,hero.stam/ECOST);
      o+='<div class="row"><span class="nm">Entrenando '+TRAIN_STATS[h.tr.st][0]+' '+TRAIN_STATS[h.tr.st][1]+'<span class="sub">Llevas '+hr.toFixed(1)+' h (de '+TR_MAXH+') · gastará '+(pre*ECOST).toFixed(1)+' de Energía</span></span><button class="sb go" data-c="claim">Cobrar</button></div>'}
    else{o+='<div class="note">Elige qué entrenar y cierra el juego: sigues entrenando hasta '+TR_MAXH+' h. Gasta media hora de Energía por hora entrenada y comparte el tope de '+TRAIN_MAX+' niveles con Kael.</div>';
      Object.keys(TRAIN_STATS).forEach(st=>{const n=trainLv(st),tp=(h.tp&&h.tp[st])||0;
        o+='<div class="row"><span class="nm">'+TRAIN_STATS[st][0]+' '+TRAIN_STATS[st][1]+' <b>'+n+'/'+TRAIN_MAX+'</b><span class="sub">'+(n>=TRAIN_MAX?'Máximo':'Siguiente nivel: '+trCost(n)+' h de entrenamiento · llevas '+tp.toFixed(1)+' h'+(hero.lv<trainReq(n)?' · pide Nv '+trainReq(n):''))+'</span></span><button class="sb" data-c="train:'+st+'" '+(n>=TRAIN_MAX?'disabled':'')+'>Entrenar</button></div>'})}}
  else o+='<h4>🎯 Entrenamiento</h4><div class="note">Compra un <b>Muñeco de entrenamiento</b> con un inmobiliario (pestaña Muebles) y colócalo en tu casa para entrenar mientras estás desconectado.</div>';
  P.innerHTML=o}
function openPanel(){showPanel('#pCasa',true);paint()}
function init(){
  P=document.getElementById('pCasa');
  if(!P){P=document.createElement('div');P.id='pCasa';P.className='panel card';document.body.appendChild(P)}
  P.addEventListener('click',e=>{const t=e.target.closest('[data-c]');if(!t)return;const a=t.dataset.c.split(':');
    if(a[0]==='close')showPanel('#pCasa',false);else if(a[0]==='place')place(a[1]);else if(a[0]==='pick')pick();
    else if(a[0]==='train')startTrain(a[1],'h');else if(a[0]==='claim'){claim();}paint()});
  BTN=document.createElement('button');BTN.id='casaBtn';BTN.textContent='🏠';BTN.title='Decorar mi casa';
  BTN.style.cssText='position:fixed;right:8px;top:52%;width:44px;height:44px;border-radius:50%;border:2px solid #ffd98a;background:rgba(30,24,16,.82);color:#fff;font-size:22px;z-index:9;display:none';
  BTN.onclick=()=>openPanel();document.body.appendChild(BTN);
  setInterval(()=>{const b=myB(),ins=inside(b);BTN.style.display=ins?'block':'none';if(!ins&&P.style.display==='block'&&!b)showPanel('#pCasa',false);
    if(active()===false&&RT.length)sync();if(P.style.display==='block')paint()},600);
  let tries=0;const w=setInterval(()=>{tries++;if(surf()&&typeof hero!=='undefined'&&hero.lv){clearInterval(w);if(hero.house&&hero.house.until>0&&!hero.house.id)hero.house.id='ha';sync();
      if(hero.house&&hero.house.tr)setTimeout(()=>claim(true),1500)}else if(tries>60)clearInterval(w)},700);
}
/* entrar al juego: espera a que exista el mundo */
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
return {toggleAuto,rentTick,overdue,hallHTML,inHall,HOUSES,DECOR,price,owns,active,rent,buy,rentRows,shopHTML,sync,claim,place,pick,startTrain,inside,myB};
})();
