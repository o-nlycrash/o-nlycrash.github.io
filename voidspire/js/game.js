'use strict';
/* =========================================================
   JUEGO · héroe, controles (PC y celular), combate de acción (prototipo), niveles
   ========================================================= */
const cv=$('#c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1,resScale=1;let HQ=true;try{HQ=localStorage.getItem('vs_hq')!=='0'}catch(e){}
const IS_TOUCH0='ontouchstart' in window||navigator.maxTouchPoints>0;
const BASE_DPR=Math.min(+(new URLSearchParams(location.search).get('dpr'))||3,window.devicePixelRatio||1); /* tope 3 (resolución completa del iPhone); ?dpr=2 la baja si algún celular va lento */
function resize(){DPR=BASE_DPR*resScale;W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',resize);resize();
const IS_TOUCH=IS_TOUCH0;if(IS_TOUCH)LMS=.34;

/* ---------- datos ---------- */
const RACES=[
 {id:'human',n:'Humano',sc:1.0,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'elf',n:'Elfo',sc:1.04,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'darkelf',n:'Elfo oscuro',sc:1.0,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'dwarf',n:'Enano',sc:0.8,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'beast',n:'Bestia',sc:1.0,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'orc',n:'Orco',sc:1.1,nuevo:1,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'undead',n:'No muerto',sc:1.0,nuevo:1,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'},
 {id:'demon',n:'Demonio',sc:1.04,nuevo:1,role:'Raza',st:{hp:1,atk:1,def:1,mp:1,spd:1},bonus:'Solo cambia tu apariencia: no da ventajas ni desventajas. Tu rol lo decide la vocación.'}
];
const raceSt=()=>(RACES.find(r=>r.id===hero.race)||RACES[0]).st;
const raceStatsHtml=r=>'<b>'+r.n+'</b><div style="margin-top:3px;font-size:12px;opacity:.85">Solo cambia tu apariencia: no da ventajas. Tu rol lo decide la vocación.</div>';
const SETS=[
 {n:'Ropa de novato',tag:'Nv 1',def:4,atk:6,aura:null,col:'#b9a07a',pcs:['Gorro de lana', 'Túnica simple', 'Pantalón de tela', 'Botas viejas', 'Daga oxidada', '—', 'Anillo de cobre', '—'],vis:0,req:1,buy:1},
 {n:'Set de Cuero',tag:'Nv 8',def:7,atk:10,aura:null,col:'#a9774a',pcs:['Capucha de cuero', 'Jubón de cuero', 'Pantalón de cuero', 'Botas de cuero', 'Daga afilada', 'Escudo de madera', 'Anillo de hueso', 'Amuleto de colmillo'],vis:4,req:8,buy:1},
 {n:'Set de Bronce',tag:'Nv 15',def:14,atk:15,aura:null,col:'#c98a4a',pcs:['Yelmo de bronce', 'Coraza de bronce', 'Grebas de bronce', 'Botas de bronce', 'Espada de bronce', 'Escudo de bronce', 'Anillo de estaño', 'Amuleto de cobre'],vis:5,req:15,buy:1},
 {n:'Set de Hierro',tag:'Nv 24',def:22,atk:19,aura:'#cfe3ff',col:'#a7b3c4',pcs:['Yelmo de hierro', 'Peto de hierro', 'Grebas de hierro', 'Botas de hierro', 'Espada larga', 'Escudo redondo', 'Anillo de plata', 'Amuleto de bronce'],vis:6,req:24,buy:1},
 {n:'Set de Acero',tag:'Nv 34',def:32,atk:28,aura:'#9fd0ff',col:'#8fa6c4',pcs:['Yelmo de acero', 'Peto de acero', 'Grebas de acero', 'Botas de acero', 'Mandoble de acero', 'Escudo de acero', 'Anillo de acero', 'Amuleto de acero'],vis:7,req:34,buy:1},
 {n:'Set del Vacío',tag:'Nv 45 · Épico',def:41,atk:37,aura:'#b06cff',col:'#8d4be0',pcs:['Corona del Vacío', 'Manto del Vacío', 'Pantalón del Vacío', 'Botas del Vacío', 'Espada del Vacío', 'Escudo de sombras', 'Anillo del Vacío', 'Amuleto abisal'],vis:8,req:45,buy:1},
 {n:'Set de Sombra',tag:'Nv 58 · Épico',def:55,atk:49,aura:'#7a5cff',col:'#5f3fc0',pcs:['Casco de sombra', 'Manto de sombra', 'Pantalón de sombra', 'Botas de sombra', 'Hoja de sombra', 'Escudo espectral', 'Anillo de sombra', 'Amuleto espectral'],vis:9,req:58,buy:1},
 {n:'Set del Dragón',tag:'Nv 70 · Legendario',def:68,atk:64,aura:'#ff8a2a',col:'#ef7a1c',pcs:['Yelmo de dragón', 'Coraza de dragón', 'Grebas de dragón', 'Botas de dragón', 'Hacha de fuego', 'Escudo escama', 'Anillo de brasa', 'Amuleto del dragón'],vis:12,req:70,buy:1},
 {n:'Set del Abismo',tag:'Nv 85 · Legendario',def:81,atk:76,aura:'#ff3a6a',col:'#c0204a',pcs:['Yelmo del Abismo', 'Coraza del Abismo', 'Grebas del Abismo', 'Botas del Abismo', 'Hacha del Abismo', 'Escudo del Abismo', 'Anillo del Abismo', 'Amuleto del Abismo'],vis:10,req:85,buy:1},
 {n:'Set del Titán',tag:'Nv 100 · Mítico',def:96,atk:90,aura:'#ffe066',col:'#d9a520',pcs:['Yelmo de titán', 'Coraza de titán', 'Grebas de titán', 'Botas de titán', 'Martillo de titán', 'Escudo de titán', 'Anillo de titán', 'Amuleto de titán'],vis:11,req:100,buy:1}
];
/* ---- sets 10-21 (Nv 110-300): los reinos del Abismo Eterno ---- */
(function(){const N=[['Eclipse','del Eclipse'],['Aurora','de la Aurora'],['Tormenta','de la Tormenta'],['Cristal Eterno','de cristal eterno'],['Fénix','del Fénix'],['Leviatán','del Leviatán'],['Runa Ancestral','de runas ancestrales'],['Serafín','del Serafín'],['Nova','de la Nova'],['Cosmos','del Cosmos'],['Eternidad','de la Eternidad'],['Primigenio','del Primigenio']],
 RQ=[110,125,140,160,180,200,220,240,255,270,285,300],W=['Lanza','Espada solar','Guadaña','Bastón de guerra','Alabarda','Katana','Maza estelar','Hoja doble','Tridente','Martillo','Cimitarra','Espada colosal'],
 hsl=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12,c=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(255*c).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
 N.forEach((nm,k)=>{const req=RQ[k],h=(k*47+20)%360;SETS.push({n:'Set del '+nm[0],tag:'Nv '+req+' · Mítico',def:Math.round(96+(req-100)*.42),atk:Math.round(90+(req-100)*.9),aura:hsl(h,90,70),col:hsl(h,70,52),
  pcs:['Yelmo '+nm[1],'Coraza '+nm[1],'Grebas '+nm[1],'Botas '+nm[1],W[k]+' '+nm[1],'Escudo '+nm[1],'Anillo '+nm[1],'Amuleto '+nm[1]],vis:({Eclipse:13,Aurora:14,Tormenta:15,'Cristal Eterno':16,'Fénix':17,'Leviatán':18,'Runa Ancestral':19,'Serafín':20,Nova:21,Cosmos:22,Eternidad:23,Primigenio:24})[nm[0]]||3,req,buy:1})})})();
const SLOTN=['Casco','Armadura','Piernas','Botas','Arma','Escudo','Anillo','Amuleto'];
const SP={
 ice:{n:'Escarchón',t:'Hielo ❄️',P:[140,200,235],S:[232,248,255],F:[190,235,255],alt:[240,170,220]},
 fire:{n:'Brasito',t:'Fuego 🔥',P:[240,130,60],S:[255,215,140],F:[255,200,60],alt:[90,150,255]},
 plant:{n:'Mossi',t:'Planta 🌿',P:[110,190,100],S:[220,240,170],F:[70,150,70],alt:[230,200,80]},
 volt:{n:'Voltín',t:'Rayo ⚡',P:[245,215,70],S:[255,243,170],F:[60,50,40],alt:[180,120,240]}
};
const bichoCache={};
function bichoCanvas(sp,shiny){
  const key=sp+(shiny?'*':'');if(bichoCache[key])return bichoCache[key];
  const d=SP[sp],P=shiny?d.alt:d.P,S=shiny?[255,255,255]:d.S,F=shiny?d.alt.map(v=>Math.min(255,v+50)):d.F;
  const N=22,g=[];for(let y=0;y<N;y++)g.push(new Array(N).fill(null));
  const px=(x,y,c)=>{if(x>=0&&y>=0&&x<N&&y<N)g[y][x]=c};
  [[7,14],[5,16],[4,17],[3,18],[3,18],[3,18],[3,18],[4,17],[5,16],[6,15]].forEach((r,i)=>{for(let x=r[0];x<=r[1];x++)px(x,6+i,P)});
  for(let y=11;y<=15;y++)for(let x=7;x<=14;x++)px(x,y,S);
  if(sp==='ice'){for(let i=0;i<5;i++){px(5+(i>>1),1+i,F);px(6+(i>>1),1+i,F);px(16-(i>>1),1+i,F);px(15-(i>>1),1+i,F)}px(10,4,F);px(11,4,F);px(10,5,F);px(11,5,F)}
  if(sp==='fire'){[[10,3],[11,3],[10,4],[11,4],[9,5],[10,5],[11,5],[12,5],[10,2]].forEach(a=>px(a[0],a[1],[255,235,120]));[[18,11],[19,10],[19,11],[19,12],[20,9],[20,10],[20,11]].forEach(a=>px(a[0],a[1],F))}
  if(sp==='plant'){[[11,5],[12,4],[13,3],[14,3],[12,3],[13,4],[14,4],[15,3]].forEach(a=>px(a[0],a[1],F));px(10,5,F);px(11,4,F)}
  if(sp==='volt'){for(let i=0;i<5;i++){px(5+i%2,1+i,P);px(16-i%2,1+i,P)}px(5,1,F);px(16,1,F);[[19,10],[18,11],[19,12],[20,12],[19,13],[20,14]].forEach(a=>px(a[0],a[1],P))}
  [[7,9],[13,9]].forEach(a=>{px(a[0],a[1],[255,255,255]);px(a[0]+1,a[1],[255,255,255]);px(a[0],a[1]+1,[255,255,255]);px(a[0]+1,a[1]+1,[20,20,30])});
  px(10,12,[60,30,30]);px(11,12,[60,30,30]);px(5,11,[255,150,150]);px(16,11,[255,150,150]);
  const c=mk(N,N),x=c.getContext('2d'),o=[];
  for(let y=0;y<N;y++)for(let xx=0;xx<N;xx++){if(g[y][xx])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(a=>g[y+a[1]]&&g[y+a[1]][xx+a[0]]))o.push([xx,y])}
  for(let y=0;y<N;y++)for(let xx=0;xx<N;xx++)if(g[y][xx]){const q=g[y][xx];x.fillStyle='rgb('+q[0]+','+q[1]+','+q[2]+')';x.fillRect(xx,y,1,1)}
  x.fillStyle='rgb(35,28,45)';o.forEach(a=>x.fillRect(a[0],a[1],1,1));
  x.globalCompositeOperation='source-atop';x.fillStyle='rgba(0,0,40,.14)';for(let y=14;y<18;y++)x.fillRect(0,y,N,1);
  return bichoCache[key]=c;
}
function iconCanvas(slot,col){
  const c=mk(16,16),x=c.getContext('2d'),dk='#2a1d10',f=(a,b,w,h,cc)=>{x.fillStyle=cc;x.fillRect(a,b,w,h)};
  const L=shade2(col,1.25),D=shade2(col,.6);
  if(slot===0){f(3,4,10,7,col);f(3,3,10,2,L);f(2,10,3,3,D);f(11,10,3,3,D);f(7,7,2,5,D)}
  if(slot===1){f(3,3,10,10,col);f(2,3,3,4,L);f(11,3,3,4,L);f(6,3,4,2,dk);f(7,7,2,6,D)}
  if(slot===2){f(4,2,8,3,L);f(4,5,3,9,col);f(9,5,3,9,col);f(7,5,2,3,D)}
  if(slot===3){f(3,6,4,7,col);f(3,12,6,2,D);f(9,6,4,7,col);f(9,12,6,2,D);f(3,6,4,2,L);f(9,6,4,2,L)}
  if(slot===4){f(7,1,2,10,'#dfe6ee');f(7,1,1,10,'#fff');f(5,10,6,2,L);f(7,12,2,3,D)}
  if(slot===5){f(3,2,10,9,col);f(4,3,8,7,L);f(5,11,6,2,col);f(7,13,2,2,D);f(7,4,2,5,D)}
  if(slot===6){f(5,6,6,6,'#e8c15a');f(7,8,2,2,'#1a1206');f(6,3,4,3,col)}
  if(slot===7){f(7,1,2,6,'#cfd6e0');f(5,7,6,6,col);f(6,8,4,4,L)}
  return c}
function shade2(h,k){const m=h.match(/\w\w/g).map(v=>Math.min(255,Math.round(parseInt(v,16)*k)));return 'rgb('+m.join(',')+')'}

/* ---------- estado ---------- */
let LEVELS=null,LV=null;
const hero={name:'Aventurero',look:defLook(),x:0,y:0,h:0,vh:0,dir:'s',phase:0,moving:false,race:'human',g:'m',set:0,hp:300,mhp:300,st:100,ult:0,
  target:null,swing:0,vx:0,vy:0,cdA:0,combo:0,comboT:0,charge:0,charging:false,blocking:false,dodgeT:0,inv:0,stun:0,hurt:0,lastHit:0,combatT:0,mounts:[],mount:null,trapCd:0,lockT:0,
  scheme:IS_TOUCH?'touch':'pc',ultCd:0,lv:1,xp:0,gold:0,bank:0,items:{},own:new Set(['weapon:1','ring:1']),dur:{head:100,chest:100,legs:100,boots:100,weapon:100,shield:100},q:{},deaths:0,clock:0,skull:null,skullUntil:0,unjust:[],bags:[],potCd:0,soul:0,stam:42,guardT:0,face:1,eq:newEq(),def:4,atk:6};
function syncEq(){recalcStats(false)}
syncEq();
const keys={};let clickTo=null,path=[];
const cam={x:0,y:0,z:IS_TOUCH?.85:1.1,tz:IS_TOUCH?.85:1.1};
const wild=[],team=[],parts=[],floaters=[],rings=[];
let cap=null,toastT=0,T0=0,fade=0,fadeDir=0,fadeCb=null,zoneName='';
const spawned={};
const foes=()=>wild.filter(b=>b.lvl===LV.id);

/* ---------- UI ---------- */
const racesEl=$('#races'),setsEl=$('#sets'),slotsEl=$('#slots');
RACES.forEach(r=>{const b=document.createElement('button');b.innerHTML=r.n+(r.nuevo?'<i>NUEVA</i>':'');b.onclick=()=>{hero.race=r.id;recalcStats(false);ui()};racesEl.appendChild(b)});
SETS.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML=s.n+'<small>'+s.tag+'</small>';b.onclick=()=>{applyPreset(hero.eq,i);syncEq();ui()};setsEl.appendChild(b)});
/* ---- ranuras estilo MMORPG clásico: toca una ranura y elige entre lo que tienes ---- */
const EQ_POS={amulet:'a',head:'b',weapon:'c',chest:'d',shield:'e',ring:'f',legs:'g',boots:'h'};
let selSlot='weapon';
EQ_SLOTS.forEach(s=>{const d=document.createElement('div');d.className='eqs';d.dataset.s=s;d.style.gridArea=EQ_POS[s];d.title=EQ_LABEL[s];d.innerHTML='<canvas width="32" height="32"></canvas><i>'+EQ_LABEL[s]+'</i>';
  d.onclick=()=>{selSlot=s;renderEqUI()};slotsEl.appendChild(d)});
function eqItemStat(s,t){if(t<0)return '';
  if(s==='weapon')return '⚔️ Ataque '+SETS[t].atk;
  if(s==='ring')return '⚔️ +'+ringAtk(t)+' ataque';
  if(s==='amulet')return '🛡️ +'+amuDef(t)+' defensa';
  if(s==='shield')return t>=1?'🛡️ +'+Math.round(SETS[t].def*.3)+' defensa':'';
  return t>=1?'🛡️ +'+(Math.round(SETS[t].def*DEF_FRAC[s])-1)+' defensa':''}
function eqIcon(s,o,px){const c=document.createElement('canvas');c.width=c.height=32;c.style.width=c.style.height=(px||32)+'px';const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(o.t<0&&!(s==='weapon'||s==='ring'))return c;
  const sr=gearSrc(s,o.t),im=sr?IMG(sr):null;
  if(im&&im.complete&&im.naturalWidth)x.drawImage(im,0,0,32,32);else if(o.t>=0){x.drawImage(iconCanvas(EQ_IDX[s],PAL[SETS[o.t].vis].b),0,0);im&&!im.complete&&(im.onload=()=>renderEqUI())}
  return c}
function equipSlot(s,k){
  if(k>0){const id=s+':'+k;if(!ownsGear(id))return;const rr=relicOf(s,k);if(!relicOk(rr)){toast('🔒 Solo para '+VOCS[rr.v].n,1500);return}if(hero.lv<gearReq(id)){toast('🔒 Requiere Nv '+gearReq(id),1400);return}}
  hero.eq[s]=k;syncEq();ui()}
function renderEqUI(){
  const eq=hero.eq;
  [...slotsEl.children].forEach(d=>{const s=d.dataset.s,o=EQO(s)[eq[s]],c=d.querySelector('canvas'),x=c.getContext('2d');x.clearRect(0,0,32,32);
    const ic=eqIcon(s,o);x.drawImage(ic,0,0);d.classList.toggle('sel',s===selSlot);d.classList.toggle('empty',o.t<0||(eq[s]===0));
    d.title=EQ_LABEL[s]+': '+(eq[s]?o.n:'vacío')});
  const L=$('#eqList'),s=selSlot,opts=EQO(s);let h='<h4>'+EQ_LABEL[s]+' · elige qué ponerte</h4>';
  h+='<div class="eqi'+(eq[s]===0?' on':'')+'" data-k="0"><span class="ic"></span><span class="tx"><b>Nada</b><small>Dejar la ranura vacía</small></span></div>';
  let any=false;
  opts.forEach((o,k)=>{if(k===0||(o.t<0))return;const id=s+':'+k;if(!ownsGear(id))return;any=true;const rq=gearReq(id),lock=hero.lv<rq,cur=eq[s]===k;
    const wr=!STARTER(id)&&hero.dur[s]!==undefined&&(s!=='ring'&&s!=='amulet')?' · desgaste '+Math.round(hero.dur[s])+'%':'';
    h+='<div class="eqi'+(cur?' on':'')+(lock?' lock':'')+'" data-k="'+k+'"><span class="ic" data-k="'+k+'"></span><span class="tx"><b>'+o.n+(cur?' ✔':'')+'</b><small>'+eqItemStat(s,o.t)+relicTxt(o)+(rq>1?' · Nv '+rq:'')+(cur?wr:'')+'</small></span></div>'});
  if(!any)h+='<div class="note">Aún no tienes piezas para esta ranura. Las consigues en tiendas, herrería y jefes.</div>';
  L.innerHTML=h;
  L.querySelectorAll('.ic[data-k]').forEach(e=>e.appendChild(eqIcon(s,opts[+e.dataset.k],30)));
  L.querySelectorAll('.eqi').forEach(e=>e.onclick=()=>equipSlot(s,+e.dataset.k))}
let uiTry=0;
function drawPreview(){const cv=$('#pcv'),x=cv.getContext('2d');x.clearRect(0,0,132,160);
  const st=composeStrip(hero.race+'_'+hero.g,hero.eq,hero.look);
  if(st){x.imageSmoothingEnabled=false;x.drawImage(st,0,0,132,160,0,0,132,160);uiTry=0}
  else if(uiTry++<40)setTimeout(drawPreview,150)}
function ui(){
  const R=RACES.find(r=>r.id===hero.race),S=SETS[hero.set],eq=hero.eq;
  [...racesEl.children].forEach((b,i)=>b.classList.toggle('on',RACES[i].id===hero.race));
  [...setsEl.children].forEach((b,i)=>b.classList.toggle('on',i===hero.set&&(i>0||eq.head+eq.chest+eq.legs+eq.boots+eq.shield===0)));
  $('#gM').classList.toggle('on',hero.g==='m');$('#gF').classList.toggle('on',hero.g==='f');
  $('#raceNote').innerHTML='<b>'+R.n+(R.nuevo?' (nueva)':'')+'.</b> '+R.bonus+'';
  drawPreview();
  const st=eqStats(eq);
  $('#stDef').textContent=hero.def+(st.full?' ✦':'');$('#stAtk').textContent=hero.atk;
  renderEqUI();
  const mh=$('#meLv');if(mh)mh.textContent=hero.lv;
  $('#meRace').textContent=R.n+' · '+(st.full?SETS[st.full].n:'Equipo mixto');$('#meName').textContent=hero.name}
function toast(t,ms){const e=$('#toast');e.innerHTML=t;e.style.display='block';toastT=performance.now()+(ms||1600)}
$('#gM').onclick=()=>{hero.g='m';ui()};$('#gF').onclick=()=>{hero.g='f';ui()};
function showPanel(id,on){const p=$(id);if(!p)return;const want=(on===undefined?p.style.display!=='block':on);if(want)document.querySelectorAll('.panel').forEach(q=>{if(q!==p)q.style.display='none'});p.style.display=want?'block':'none'}
$('#bEq').onclick=()=>{showPanel('#pBi',false);showPanel('#pMap',false);showPanel('#pEq');const d=$('#skDet');if(d&&hero.newSk)d.open=true;renderSkPick();hero.newSk=false;paintHot()};$('#xEq').onclick=()=>showPanel('#pEq',false);
$('#bBi').onclick=()=>{showPanel('#pEq',false);showPanel('#pMap',false);showPanel('#pBi');renderBichos()};$('#xBi').onclick=()=>showPanel('#pBi',false);
$('#bMap').onclick=()=>{showPanel('#pEq',false);showPanel('#pBi',false);showPanel('#pMap');drawBigMap()};$('#xMap').onclick=()=>showPanel('#pMap',false);

$('#mini').onclick=()=>$('#bMap').click();
$('#bSet').onclick=()=>showPanel('#pSet');$('#xSet').onclick=()=>showPanel('#pSet',false);
$('#sGu').onclick=()=>{showPanel('#pSet',false);$('#bGu').click()};$('#sCloud').onclick=()=>{showPanel('#pSet',false);const c=$('#bCloud');c&&c.click()};
const MOODN=['Día','Atardecer','Noche','Ciclo'];
$('#bAm')&&($('#bAm').onclick=()=>{mood=(mood+1)%4;$('#bAm').title='Ambiente: '+MOODN[mood];toast('🌗 Ambiente: '+MOODN[mood],1100)});

function goFull(){const d=document,el=d.documentElement,fs=d.fullscreenElement||d.webkitFullscreenElement;
  if(fs){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return}
  const rq=el.requestFullscreen||el.webkitRequestFullscreen;
  if(!rq){toast('Tu navegador no permite pantalla completa aquí. En iPhone: Compartir → Añadir a pantalla de inicio.',3200);return}
  Promise.resolve(rq.call(el)).then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>toast('No se pudo activar pantalla completa en este navegador',2200))}

$('#sFs')&&($('#sFs').onclick=()=>{showPanel('#pSet',false);goFull()});
const qlTxt=()=>{const b=$('#sQl');if(b)b.textContent='✋ Looteo rápido: '+(QLMODE?'SÍ ('+QL_NAMES[QLMODE]+')':'NO')};qlTxt();$('#sQl')&&($('#sQl').onclick=()=>{setQlMode(QLMODE+1);qlTxt();toast(QLMODE?'Looteo rápido: al pasar junto a un cadáver tomas '+QL_NAMES[QLMODE]:'Looteo rápido desactivado',2200)});
const hqTxt=()=>{const b=$('#sHq');if(b)b.textContent=HQ?'🖼 Calidad: ALTA fija (tocar para Auto)':'🖼 Calidad: Auto (tocar para ALTA fija)'};hqTxt();
$('#sHq')&&($('#sHq').onclick=()=>{HQ=!HQ;try{localStorage.setItem('vs_hq',HQ?'1':'0')}catch(e){}if(HQ){resScale=1;resize()}hqTxt();toast(HQ?'Calidad alta fija: no baja sola':'Calidad automática: baja si va lento',1800)});
let fsTried=false;addEventListener('touchend',()=>{if(IS_TOUCH&&!fsTried){fsTried=true;const d=document;if(!(d.fullscreenElement||d.webkitFullscreenElement)){const el=d.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq){try{Promise.resolve(rq.call(el)).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}}}},{once:false});

// ---- paneles movibles (solo PC) con candado ----
(function(){if(typeof IS_TOUCH!=='undefined'&&IS_TOUCH)return;
 const q=$('#qtrack'),r=$('#right');if(q&&r)r.appendChild(q);
 function mk(el,key){if(!el)return;const g=document.createElement('div');g.className='dgrip';g.innerHTML='<b class="mv" title="Arrastrar">✥</b><b class="pin" title="Fijar / soltar">📌</b>';el.appendChild(g);
  let st={};try{st=JSON.parse(localStorage.getItem('dp_'+key)||'{}')}catch(e){}
  const apply=()=>{if(st.x!=null){el.style.left=Math.max(0,Math.min(innerWidth-60,st.x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-40,st.y))+'px';el.style.right='auto'}
   el.classList.toggle('dlocked',!!st.l);g.querySelector('.pin').classList.toggle('on',!!st.l)};
  const save=()=>{try{localStorage.setItem('dp_'+key,JSON.stringify(st))}catch(e){}};apply();
  g.querySelector('.pin').onclick=e=>{e.stopPropagation();st.l=!st.l;save();apply()};
  g.querySelector('.mv').onpointerdown=e=>{if(st.l)return;e.preventDefault();e.stopPropagation();const rc=el.getBoundingClientRect(),dx=e.clientX-rc.left,dy=e.clientY-rc.top;
   const mv=ev=>{st.x=ev.clientX-dx;st.y=ev.clientY-dy;apply()};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);save()};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
  addEventListener('resize',apply)}
 mk($('#lcol'),'lcol');mk(r,'right');
})();
function applyScheme(){document.body.classList.toggle('touch',hero.scheme==='touch')}
const ZS=IS_TOUCH?[1.1,.7]:[1.9,1.45];
if(!IS_TOUCH){const zb=document.querySelectorAll('#zoomPills button');zb[0].dataset.z='1.9';zb[0].textContent='Cerca';zb[1].dataset.z='1.45';zb[1].textContent='Lejano'}
document.querySelectorAll('#zoomPills button').forEach(b=>b.onclick=()=>setZoom(+b.dataset.z));setZoom(IS_TOUCH?1.1:1.45);
/* los botones nunca se quedan con el foco: si no, Espacio/Enter (ataque) o Tab (objetivo) los 'pulsaban' y la cámara saltaba */
document.addEventListener('focusin',e=>{if(e.target&&e.target.tagName==='BUTTON')e.target.blur()});
document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&e.target&&e.target.tagName==='BUTTON')e.preventDefault()},true);
function setZoom(z){cam.tz=z;document.querySelectorAll('#zoomPills button').forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.z-z)<.01))}
function renderBichos(){const g=$('#bgrid');g.innerHTML='';team.forEach(b=>{const d=document.createElement('div');d.className='b';const c=mk(22,22);c.getContext('2d').drawImage(b.mob?mobIcon(b.mob):bichoCanvas(b.sp,b.shiny),0,0);c.style.width='56px';c.style.height='56px';d.appendChild(c);d.insertAdjacentHTML('beforeend','<div><b>'+(b.mob?MOBS[b.mob].n:SP[b.sp].n)+(b.shiny?' ✨':'')+'</b></div><div>Nv '+b.lv+' · '+(b.mob?'Criatura':SP[b.sp].t)+'</div>');g.appendChild(d)});$('#bnote').style.display=team.length?'none':'block';$('#bn').textContent=team.length}

/* ---------- habilidades por raza (kits en skills.js) ---------- */
hero.cds={};hero.grpT={a:0,h:0,s:0};hero.page=0;hero.bf={atk:1,def:1,spd:1,t:0};hero.abs=0;hero.absT=0;hero.hot=null;recalcStats(true);
const unlockedSk=()=>kitOf(hero.race).filter(s=>hero.lv>=s.lv&&skOk(s));
/* barra de habilidades: 9 casillas (3 barras de 3) que el jugador llena a mano; hero.bar guarda los ids */
function ensureBar(){const u=unlockedSk();
 if(!Array.isArray(hero.bar)){hero.bar=Array(9).fill(null);if(hero._oldSave)u.slice(0,9).forEach((s,i)=>{hero.bar[i]=s.id});else if(u.length)hero.bar[0]=u[0].id}
 const had=hero.bar.some(x=>x);hero.bar=hero.bar.slice(0,9);while(hero.bar.length<9)hero.bar.push(null);
 for(let i=0;i<9;i++)if(hero.bar[i]&&!u.some(s=>s.id===hero.bar[i]))hero.bar[i]=null;
 if(had&&!hero.bar.some(x=>x)&&u.length)hero.bar[0]=u[0].id;
 return hero.bar}
const pagesNow=()=>{const b=ensureBar(),u=unlockedSk();let last=0;b.forEach((x,i)=>{if(x)last=i});const n=Math.max(1,Math.ceil((last+1)/3)),p=[];for(let i=0;i<n;i++)p.push([0,1,2].map(j=>{const id=b[i*3+j];return id?u.find(s=>s.id===id)||null:null}));return p};
const slotSkill=j=>{const p=pagesNow();if(hero.page>=p.length)hero.page=0;return p[hero.page][j]||null};
const hotEl=[...document.querySelectorAll('#hot .slot')],skBtn=['#bS1','#bS2','#bS3'].map(s=>$(s));
const unplacedSk=()=>{const b=ensureBar();return unlockedSk().some(x=>!b.includes(x.id))};
function openSkillPick(){try{$('#bEq').onclick();const d=$('#skDet');if(d)d.open=true;renderSkPick()}catch(e){}}
function paintHot(){const n=pagesNow().length;for(let j=0;j<3;j++){const s=slotSkill(j),ic=s?s.ic:'+';hotEl[j].querySelector('.ic').textContent=ic;hotEl[j].classList.toggle('emp',!s);hotEl[j].classList.toggle('hint',!s&&unplacedSk());skBtn[j].querySelector('.ic').textContent=ic;hotEl[j].title=skBtn[j].title=s?s.n+' · '+s.mp+' maná':'Vacío: elige una habilidad en 🛡️ Equipo → Habilidades'}
  document.querySelectorAll('.pg').forEach(e=>e.textContent=(hero.page+1)+'/'+n);hotEl[3].style.display=$('#bSw').style.display=n<2?'none':'';const dot=$('#bEq');if(dot)dot.classList.toggle('dot',!!hero.newSk)}
function swapPage(){const n=pagesNow().length;hero.page=(hero.page+1)%n;paintHot();toast('Barra '+(hero.page+1)+'/'+n+': '+pagesNow()[hero.page].map(s=>s.ic+' '+s.n).join(' · '),1500)}
/* apuntar habilidades: tocar = automatico; mantener y arrastrar = apuntas tu (soltar lanza; volver al centro cancela) */
let manAim=null,aimV=null;
const AIM_DRAG=14,aimable=s=>!!s&&s.fx.some(e=>(['aoe','stun','slow','dot','drain'].includes(e.t)&&e.at&&e.at!=='self')||['line','shot','blink'].includes(e.t));
function bindAim(el,getS){let st=null;el.style.touchAction='none';
  el.addEventListener('pointerdown',ev=>{ev.preventDefault();const s=getS();if(!aimable(s)||hero.stun>0){useSkill(s);return}
    st={id:ev.pointerId,x:ev.clientX,y:ev.clientY,drag:false,s,a:0,d:0,len:0};try{el.setPointerCapture(ev.pointerId)}catch(e){}});
  el.addEventListener('pointermove',ev=>{if(!st||ev.pointerId!==st.id)return;const dx=ev.clientX-st.x,dy=ev.clientY-st.y,len=Math.hypot(dx,dy);st.len=len;
    if(len>AIM_DRAG||st.drag){if(!st.drag){st.drag=true;if(typeof hideSkTip==='function')hideSkTip()}st.a=Math.atan2(dy,dx);st.d=len*3;aimV={s:st.s,a:st.a,d:st.d}}});
  const end=(ev,ok)=>{if(!st||ev.pointerId!==st.id)return;const o=st;st=null;aimV=null;
    if(!o.drag){if(ok)useSkill(o.s);return}
    if(ok&&o.len>AIM_DRAG){manAim={a:o.a,d:o.d};try{useSkill(o.s)}finally{manAim=null}}};
  el.addEventListener('pointerup',ev=>end(ev,true));el.addEventListener('pointercancel',ev=>end(ev,false))}
function drawAimV(){const v=aimV;if(!v)return;const s=v.s,hy=heightAt(LV,hero.x,hero.y)*ELEV,hx=hero.x,hyy=hero.y-hy;ctx.save();ctx.globalAlpha=.32;
  s.fx.forEach(e=>{const c=e.c||'#fff';ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=3;
    if(e.t==='line'||e.t==='shot'||e.t==='blink'){const len=e.len||e.d||230,w=(e.w||46)/2,ca=Math.cos(v.a),sa=Math.sin(v.a);ctx.beginPath();ctx.moveTo(hx-sa*w,hyy+ca*w);ctx.lineTo(hx-sa*w+ca*len,hyy+ca*w+sa*len);ctx.lineTo(hx+sa*w+ca*len,hyy-ca*w+sa*len);ctx.lineTo(hx+sa*w,hyy-ca*w);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(['aoe','stun','slow','dot','drain'].includes(e.t)&&e.at==='cone'){const R=Math.round(e.r*1.3);ctx.beginPath();ctx.moveTo(hx,hyy);ctx.arc(hx,hyy,R,v.a-.8,v.a+.8);ctx.closePath();ctx.fill();ctx.stroke()}
    else if(['aoe','stun','slow','dot','drain'].includes(e.t)&&e.at==='tgt'){const rg=Math.max(300,e.r*1.4),d=Math.max(60,Math.min(rg,v.d)),R=Math.round(e.r*.85),tx=hx+Math.cos(v.a)*d,ty=hyy+Math.sin(v.a)*d;ctx.beginPath();ctx.arc(tx,ty,R,0,7);ctx.fill();ctx.stroke();ctx.setLineDash([10,10]);ctx.beginPath();ctx.moveTo(hx,hyy);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([])}});
  ctx.restore()}
hotEl.forEach((e,i)=>{if(i<3)bindAim(e,()=>slotSkill(i));else e.addEventListener('pointerdown',ev=>{ev.preventDefault();if(i===3)swapPage();else useUlt()})});
skBtn.forEach((b,j)=>bindAim(b,()=>slotSkill(j)));
$('#bSw').addEventListener('pointerdown',ev=>{ev.preventDefault();swapPage()});
$('#bUlt').addEventListener('pointerdown',ev=>{ev.preventDefault();useUlt()});


/* ---------- selector de habilidades (Equipo → Habilidades) ---------- */
let skSel=null;
function renderSkPick(){const el=$('#skPick');if(!el)return;const u=unlockedSk(),b=ensureBar();
 let h='<div class="note">Toca una habilidad y luego la casilla donde la quieres. Toca una casilla llena para vaciarla.</div><div class="skl">';
 u.forEach(s=>{const on=b.includes(s.id);h+='<button class="skb'+(skSel===s.id?' sel':'')+(on?'':' nw')+'" data-s="'+s.id+'"><span>'+s.ic+'</span> '+s.n+' <small>🔵'+s.mp+(on?'':' · sin colocar')+'</small></button>'});
 h+='</div>';
 for(let p=0;p<3;p++){h+='<div class="skrow"><b>Barra '+(p+1)+'</b>';for(let j=0;j<3;j++){const id=b[p*3+j],s=id&&u.find(x=>x.id===id);h+='<button class="sks" data-i="'+(p*3+j)+'">'+(s?s.ic:'·')+'<small>'+(j+1)+'</small></button>'}h+='</div>'}
 const sel=skSel&&u.find(x=>x.id===skSel),nx=kitOf(hero.race).find(s=>s.lv>hero.lv&&!s.q);
 h+='<div class="note skt">'+(sel?skTipHtml(sel):'')+'</div>'+(nx?'<div class="note">Próxima: '+nx.ic+' '+nx.n+' al nivel '+nx.lv+'</div>':'');
 el.innerHTML=h}
(function(){const el=$('#skPick');if(!el)return;el.addEventListener('click',e=>{const sb=e.target.closest('.skb'),ss=e.target.closest('.sks');
 if(sb)skSel=skSel===sb.dataset.s?null:sb.dataset.s;
 else if(ss){const b=ensureBar(),i=+ss.dataset.i;if(skSel){b.forEach((x,k)=>{if(x===skSel)b[k]=null});b[i]=skSel;skSel=null}else b[i]=null;hero.page=Math.min(hero.page,pagesNow().length-1);paintHot();saveGame()}
 else return;renderSkPick()})})();

/* ---------- descripción de habilidades (PC: pasar el mouse · celular: mantener presionado) ---------- */
const skTip=document.createElement('div');skTip.id='skTip';document.body.appendChild(skTip);
const avgDmg=()=>Math.round(hero.atk*hero.bf.atk*.9+5.5);
function skTipHtml(s){if(!s)return '<b>Vacío</b><br><span class="d">Elige una habilidad en Equipo → Habilidades.</span>';
  const d=avgDmg(),rows=[];s.fx.forEach(e=>{
   if(e.t==='aoe')rows.push('💥 Daño en área '+(e.at==='cone'?'(cono hacia donde miras)':e.at==='tgt'?'(cae sobre el enemigo marcado)':'(a tu alrededor)')+': ~'+Math.round(d*e.m)+' (×'+e.m+') · radio '+e.r+' px'+(e.kb?' · empuja':''));
   else if(e.t==='line')rows.push('➡️ '+(e.dash?'Embiste':'Golpe en línea')+': ~'+Math.round(d*e.m)+' (×'+e.m+') · alcance '+e.len+' px');
   else if(e.t==='shot')rows.push('🎯 Disparo'+(e.pierce?' que atraviesa':'')+': ~'+Math.round(d*e.m)+' (×'+e.m+') · alcance '+e.len+' px');
   else if(e.t==='dot')rows.push('☠️ Daño continuo: ~'+Math.max(2,Math.round(d*e.dps))+'/s durante '+e.s+' s'+(e.r?' · radio '+e.r+' px':''));
   else if(e.t==='heal')rows.push('💚 Cura '+Math.round(e.p*100)+'% de tu vida (~'+Math.round(hero.mhp*e.p)+')');
   else if(e.t==='hot')rows.push('💚 Cura '+Math.round(e.p*100)+'% de tu vida en '+e.s+' s (~'+Math.round(hero.mhp*e.p)+')');
   else if(e.t==='shield')rows.push('🛡️ Escudo de ~'+Math.round(hero.mhp*e.abs)+' de vida por '+e.s+' s');
   else if(e.t==='slow')rows.push('🐌 Ralentiza al '+Math.round((1-e.f)*100)+'% durante '+e.s+' s · radio '+e.r+' px');
   else if(e.t==='stun')rows.push('💫 Aturde '+e.s+' s · radio '+e.r+' px');
   else if(e.t==='blink')rows.push('✨ Salto de '+e.d+' px');
   else if(e.t==='haste')rows.push('💨 Velocidad +'+Math.round((e.m-1)*100)+'% durante '+e.s+' s');else if(e.t==='light')rows.push('💡 Iluminas mucho más a tu alrededor durante '+e.s+' s');
   else if(e.t==='buff'){const b=[];if(e.atk)b.push('daño +'+Math.round((e.atk-1)*100)+'%');if(e.def)b.push('defensa +'+Math.round((e.def-1)*100)+'%');if(e.spd)b.push('velocidad +'+Math.round((e.spd-1)*100)+'%');rows.push('⬆️ '+b.join(', ')+' durante '+e.s+' s')}
   else if(e.t==='drain')rows.push('🩸 Roba vida: ~'+Math.round(d*e.m)+' de daño y recuperas el '+Math.round(e.pct*100)+'%');
   else if(e.t==='net')rows.push('🕸️ Lanza la red para atrapar bichos');});
  return '<b>'+s.ic+' '+s.n+'</b> <span class="d">· Nv '+s.lv+'</span><br><span class="d">💧 '+s.mp+' maná · ⏱ '+(s.cd||0)+' s de recarga</span><br>'+rows.join('<br>')}
const ULT_TIP='<b>⚡ Furia</b><br><span class="d">Se carga al pelear (0-100).</span><br>💥 Daño enorme en área: ~'+'@D@'+' (×3.6) · radio 270 px';
function showSkTip(el,html){skTip.innerHTML=html;skTip.style.display='block';const r=el.getBoundingClientRect(),w=skTip.offsetWidth,h=skTip.offsetHeight;
  skTip.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';skTip.style.top=Math.max(6,r.top-h-8)+'px'}
const hideSkTip=()=>{skTip.style.display='none'};
function tipFor(i){return i<3?skTipHtml(slotSkill(i)):i===3?'<b>🔄 Cambiar barra</b><br><span class="d">Alterna entre tus habilidades (3 por página).</span>':ULT_TIP.replace('@D@',Math.round(avgDmg()*3.6))}
hotEl.forEach((e,i)=>{e.addEventListener('mouseenter',()=>showSkTip(e,tipFor(i)));e.addEventListener('mouseleave',hideSkTip)});
[...skBtn,$('#bSw'),$('#bUlt')].forEach((b,i)=>{let tm=0;b.addEventListener('pointerdown',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!aimV)showSkTip(b,tipFor(i))},380)});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>{clearTimeout(tm);setTimeout(hideSkTip,1400)}))});
function fxRing(r,c,w){rings.push({x:hero.x,y:hero.y,r:8,mr:r,t:0,c:c||'#fff',w:w||5})}
let lastAim=null;
function aimAngle(){if(manAim){turnTo(hero.x+Math.cos(manAim.a)*100,hero.y+Math.sin(manAim.a)*100);return lastAim=manAim.a}const t=pickTarget(520);if(t){turnTo(t.x,t.y);return lastAim=Math.atan2(t.y-hero.y,t.x-hero.x)}return lastAim=faceAngle()}
const inR=(b,r)=>Math.hypot(b.x-hero.x,b.y-hero.y)<r+20;
/* forma de las habilidades de área: self = alrededor de ti, cone = onda hacia donde miras, tgt = golpe sobre el enemigo marcado o el punto delante */
let AREA_C=null;
function area(e){const at=e.at||'self',a=aimAngle(),c=e.c||'#fff';let cx=hero.x,cy=hero.y,R=e.r,dm=1,t;
  if(at==='cone'){R=Math.round(e.r*1.3);dm=1.05;t=b=>{const dx=b.x-hero.x,dy=b.y-hero.y,d=Math.hypot(dx,dy);if(d>R+20)return false;if(d<46)return true;let da=Math.abs(Math.atan2(dy,dx)-a);da=Math.min(da,Math.PI*2-da);return da<=.8}}
  else if(at==='tgt'){const tg=manAim?null:pickTarget(Math.max(340,e.r*1.6)),rg=Math.max(300,e.r*1.4),dd=manAim?Math.max(60,Math.min(rg,manAim.d)):rg*.6;if(tg){cx=tg.x;cy=tg.y}else{cx=hero.x+Math.cos(a)*dd;cy=hero.y+Math.sin(a)*dd}R=Math.round(e.r*.85);dm=1.12;t=b=>Math.hypot(b.x-cx,b.y-cy)<R+20}
  else t=b=>inR(b,e.r);
  AREA_C={x:at==='cone'?hero.x+Math.cos(a)*R*.5:cx,y:at==='cone'?hero.y+Math.sin(a)*R*.5:cy,at};
  const vis=(o)=>{o=o||{};if(at==='cone'){for(let i=-3;i<=3;i++){const aa=a+i*.25;VFX.streak(hero.x+Math.cos(aa)*30,hero.y+Math.sin(aa)*30,hero.x+Math.cos(aa)*R,hero.y+Math.sin(aa)*R,c,i===0?20:10)}
      for(let i=0;i<22;i++){const aa=a+rnd(-.8,.8),d=rnd(30,R);parts.push({x:hero.x+Math.cos(aa)*d,y:hero.y+Math.sin(aa)*d-20,vx:Math.cos(aa)*40,vy:Math.sin(aa)*40-10,l:.45,c,s:4,g:0,add:1})}
      VFX.shock(hero.x+Math.cos(a)*R*.55,hero.y+Math.sin(a)*R*.55,R*.7,c,{cr:0,dust:o.dust})}
    else if(at==='tgt'){rings.push({x:cx,y:cy,r:8,mr:R,t:0,c,w:5});VFX.proj(hero.x,hero.y-30,cx,cy-30,c,{w:1});VFX.shock(cx,cy,R,c,o)}
    else{fxRing(R,c,o.w||5);VFX.shock(hero.x,hero.y,R,c,o)}};
  return {at,a,cx,cy,R,dm,t,vis}}
const FX={
 haste(e){hero.hasteT=e.s;hero.hasteM=e.m;fxRing(70,e.c,3);VFX.rune(hero.x,hero.y,54,e.c||'#fff',.6);VFX.motes(hero.x,hero.y-20,e.c||'#fff',14,1.2)},
 light(e){hero.lightT=e.s;fxRing(110,e.c,4);VFX.rune(hero.x,hero.y,70,e.c||'#fff',.7);VFX.pillar(hero.x,hero.y,e.c||'#fff',150,30);VFX.motes(hero.x,hero.y-30,e.c||'#fff',18,1.4)},
 aoe(e){const A=area(e);hero.swing=.3;A.vis();VFX.slash(hero.x,hero.y,A.a,e.c||'#fff',{v:2,r:72});if(e.r>=190)VFX.rune(A.cx,A.cy,A.R*.8,e.c||'#fff');if(e.m>=2.2){VFX.pillar(A.cx,A.cy,e.c||'#fff',170,40);VFX.shake(5,.2)};const l=foes().filter(A.t);l.forEach(b=>hit(b,e.m*A.dm,e.kb||260));if(!l.length)floaters.push({x:hero.x,y:hero.y-70,t:0,txt:'¡Al aire!',c:'#aaa'})},
 line(e){const a=aimAngle(),dx=Math.cos(a),dy=Math.sin(a),ox=hero.x,oy=hero.y;
  if(e.dash){const st=Math.round(e.len/15);for(let i=0;i<st;i++){const nx=hero.x+dx*15,ny=hero.y+dy*15;if(blocked(LV,nx,hero.y,hero.h))break;hero.x=nx;if(blocked(LV,hero.x,ny,hero.h))break;hero.y=ny}hero.inv=.25}
  VFX.slash(hero.x,hero.y,a,e.c||'#fff',{v:0,r:72,w:1.3});if(e.dash)VFX.streak(ox,oy,hero.x,hero.y,e.c||'#fff',36);else VFX.streak(ox,oy,ox+dx*e.len,oy+dy*e.len,e.c||'#fff',22);
  hero.swing=.3;for(let i=0;i<10;i++)parts.push({x:ox+dx*e.len*i/10,y:oy+dy*e.len*i/10-20,vx:0,vy:-20,l:.35,c:e.c||'#fff',s:4,g:0,add:1});
  foes().forEach(b=>{const t=(b.x-ox)*dx+(b.y-oy)*dy,pp=Math.abs((b.x-ox)*dy-(b.y-oy)*dx);if(t>-30&&t<e.len+30&&pp<(e.w||60))hit(b,e.m,e.kb||200)})},
 shot(e){const a=aimAngle(),dx=Math.cos(a),dy=Math.sin(a);hero.swing=.25;
  const hs=foes().map(b=>({b,t:(b.x-hero.x)*dx+(b.y-hero.y)*dy,pp:Math.abs((b.x-hero.x)*dy-(b.y-hero.y)*dx)})).filter(o=>o.t>0&&o.t<e.len&&o.pp<46).sort((p,q)=>p.t-q.t);
  const end=e.pierce?e.len:(hs[0]?hs[0].t:e.len);for(let i=0;i<14;i++)parts.push({x:hero.x+dx*end*i/14,y:hero.y+dy*end*i/14-30,vx:0,vy:0,l:.3,c:e.c||'#fff',s:4,g:0,add:1});
  VFX.proj(hero.x,hero.y,hero.x+dx*end,hero.y+dy*end,e.c||'#fff',{arrow:wType(hero.race)==='bow',w:e.pierce?1.5:1});VFX.burst(hero.x+dx*30,hero.y-30+dy*30,e.c||'#fff',.5);(e.pierce?hs:hs.slice(0,1)).forEach(o=>hit(o.b,e.m,e.kb||160));if(!hs.length)floaters.push({x:hero.x,y:hero.y-70,t:0,txt:'¡Falló!',c:'#aaa'})},
 heal(e){heal(e.p);if(VOC()==='druid'&&typeof PT!=='undefined')PT.healParty(e.p,0)},
 hot(e){hero.hot={p:e.p,t:e.s,left:e.s};if(VOC()==='druid'&&typeof PT!=='undefined')PT.healParty(e.p,e.s);VFX.halo(hero.x,hero.y,'#7dffb0');VFX.crosses(hero.x,hero.y-10,'#7dffb0',10)},
 buff(e){const b=hero.bf;b.atk=e.atk||1;b.def=e.def||1;b.spd=e.spd||1;b.t=e.s;fxRing(80,e.c,4);VFX.rune(hero.x,hero.y,62,e.c||'#fff',.7);VFX.pillar(hero.x,hero.y,e.c||'#fff',130,28);VFX.motes(hero.x,hero.y-20,e.c||'#fff',16,1.2)},
 shield(e){hero.abs=hero.mhp*e.abs;hero.absT=e.s;fxRing(70,e.c,6);VFX.dome(hero.x,hero.y,e.c||'#bfe0ff');VFX.motes(hero.x,hero.y-20,e.c||'#bfe0ff',12,1)},
 dot(e){const A=area(e);A.vis({cr:0,dust:e.c});VFX.puff(A.cx,A.cy-10,e.c||'#8fe06a',12,A.R*.6);foes().forEach(b=>{if(A.t(b))b.dot={dps:Math.max(2,Math.round(dmgBase()*e.dps*A.dm)),t:e.s,acc:0}})},
 slow(e){const A=area(e);A.vis({cr:1,dust:'#e8f6ff'});foes().forEach(b=>{if(A.t(b))b.slow={f:e.f,t:e.s}})},
 stun(e){const A=area(e);A.vis();VFX.shake(3,.15);foes().forEach(b=>{if(A.t(b)){b.stun=e.s;b.tele=null;VFX.stars(b.x,b.y-60);floaters.push({x:b.x,y:b.y-84,t:0,txt:'¡Aturdido!',c:'#ffd24a'})}})},
 drain(e){const A=area(e);A.vis();foes().forEach(b=>{if(A.t(b))VFX.proj(b.x,b.y,hero.x,hero.y,e.c||'#d04a6a',{w:.8})});let tot=0;foes().forEach(b=>{if(A.t(b)){const bf=b.hp;hit(b,e.m*A.dm,100);tot+=Math.max(0,bf-b.hp)}});if(tot>0){const g=Math.round(tot*e.pct);hero.hp=Math.min(hero.mhp,hero.hp+g);floaters.push({x:hero.x,y:hero.y-90,t:0,txt:'+'+g,c:'#ff7a9a'})}},
 blink(e){VFX.smoke(hero.x,hero.y,e.c||'#c8b8ff');setTimeout(()=>{VFX.smoke(hero.x,hero.y,e.c||'#c8b8ff')},0);const a=aimAngle(),dx=Math.cos(a),dy=Math.sin(a);fxRing(60,'#c8b8ff',3);for(let i=0;i<Math.round(e.d/15);i++){const nx=hero.x+dx*15,ny=hero.y+dy*15;if(blocked(LV,nx,hero.y,hero.h))break;hero.x=nx;if(blocked(LV,hero.x,ny,hero.h))break;hero.y=ny}hero.inv=.2;fxRing(60,'#c8b8ff',3)},
 net(){return tryCatch()}
};
function runFx(sk){let r;sk.fx.forEach(e=>{if(FX[e.t](e)===false)r=false});return r}
function tickFx(dt){if(hero.hasteT>0)hero.hasteT-=dt;if(hero.lightT>0)hero.lightT-=dt;const b=hero.bf;if(b.t>0){b.t-=dt;if(b.t<=0){b.atk=b.def=b.spd=1}}
  if(hero.absT>0){hero.absT-=dt;if(hero.absT<=0)hero.abs=0}
  if(hero.hot&&hero.hot.left>0){hero.hot.left-=dt;hero.hp=Math.min(hero.mhp,hero.hp+hero.mhp*hero.hot.p/hero.hot.t*dt)}
  for(const k in hero.cds){hero.cds[k]=Math.max(0,hero.cds[k]-dt)}}
function skSpr(s,x0,y0){try{const key=sprKey(s),p=s.fx.find(e=>['aoe','stun','slow','dot','drain'].includes(e.t)),l=s.fx.find(e=>e.t==='shot'||e.t==='line');
  if(p){const q=AREA_C&&p.at?AREA_C:{x:hero.x,y:hero.y};VFX.spr(q.x,q.y-8,key,Math.min(560,p.r*2.3),{dur:.7})}
  else if(l){const a=lastAim===null?0:lastAim,len=l.t==='line'&&l.dash?Math.hypot(hero.x-x0,hero.y-y0)||l.len:Math.min(l.len,460),n=Math.max(2,Math.min(4,Math.round(len/130))),sz=l.t==='shot'?130:Math.max(120,l.w*2);
    for(let i=0;i<n;i++){const t=(i+.6)/n,px=(l.dash?x0:hero.x)+Math.cos(a)*len*t,py=(l.dash?y0:hero.y)+Math.sin(a)*len*t-24;VFX.spr(px,py,key,sz,{delay:i*.05,dur:.45,ang:key==='slash'?a:0})}}
  else VFX.spr(hero.x,hero.y-34,key,190,{dur:.7})}catch(e){}}
/* sin agotamiento por grupo: cada poder solo tiene su propia recarga (GRP_CD en 0) */
const GRP_CD={a:0,h:0,s:0},GRP_N={a:'ataque',h:'curación',s:'apoyo'};
const AMB_N=['¡Buen día, aventurero!','Cuidado con los monstruos del bosque.','Dicen que hay un tesoro bajo la ciudad.','Hoy hace buen tiempo.','¿Ya visitaste al herrero?','Las casas aquí se alquilan rápido.','Escuché rugidos en las cuevas anoche.','Que la suerte te acompañe.','El mercado está lleno hoy.','Mi primo se hizo rico cazando.','No olvides tus pociones.','¿Buscas un gremio? Pregunta en el chat.','Los guardias nos protegen bien.','Hay un jefe nuevo en la zona, dicen.'],
 AMB_V=['¡Frutas frescas!','¡Lleve su mercancía!','Buen precio, buen precio.','¡Hoy hay ofertas!','Pase, pase, aventurero.','Lo mejor de la región.'];
function skGrp(s){const t=(s.fx||[]).map(f=>f.t);if(t.includes('heal'))return 'h';if(t.length&&t.every(x=>x==='buff'||x==='shield'||x==='haste'||x==='light'))return 's';return 'a'}
function useSkill(s){if(hero.mount&&s)hero.mount=null;if(!s){if(unplacedSk()){openSkillPick();toast('⚡ Elige una habilidad para esta casilla',1600)}else toast('Casilla vacía: aún no tienes más habilidades. Las nuevas llegan al subir de nivel.',1800);return}
  if(hero.stun>0||(hero.cds[s.id]||0)>0)return;
  const grp=skGrp(s);if(T0<(hero.grpT[grp]||0)){if(T0-(hero._exT||0)>.6){hero._exT=T0;toast('⏳ Agotado ('+GRP_N[grp]+')',500)}return}
  if(hero.mp<s.mp){toast('Sin maná',700);return}
  VFX.col=(s.fx[0]&&s.fx[0].c)||null;const x0=hero.x,y0=hero.y,r=runFx(s);VFX.col=null;if(r===false)return;hero.mp-=s.mp;hero.cds[s.id]=s.cd;hero.grpT[grp]=T0+GRP_CD[grp];hero.skT=T0+1.6;skGain('mag',s.mp);skSpr(s,x0,y0);
  const dist=Math.hypot(hero.x-x0,hero.y-y0),ka=ANIM.kindOf(s);ANIM.play(ka,{ang:dist>8?Math.atan2(hero.y-y0,hero.x-x0):(lastAim===null?undefined:lastAim),dist,c:(s.fx[0]&&s.fx[0].c)||'#ffffff'})}
let _hsig='';
function useUlt(){if(hero.stun>0)return;if(hero.ult<100){toast('Furia: '+Math.floor(hero.ult)+'/100',800);return}hero.ult=0;ANIM.play('leap',{c:'#ffd24a',d:.9});try{VFX.spr(hero.x,hero.y-8,'holy',560,{dur:.9})}catch(e){}VFX.col='#ffd24a';aoe(270,3.6,'ult',true);VFX.col=null;VFX.pillar(hero.x,hero.y,'#ffd24a',230,56);VFX.rune(hero.x,hero.y,230,'#ffd24a',.9);VFX.shock(hero.x,hero.y,290,'#ffd24a');VFX.slash(hero.x,hero.y,faceAngle(),'#ffe48a',{v:2,r:100,w:1.8});VFX.shake(9,.35);VFX.hitstop(.09)}
const VOC_BK={knight:2.4,paladin:2.2,monk:1.7,druid:.9,sorcerer:1.1}; /* caballero y paladín viven del básico; los magos de sus hechizos */
const BK=()=>BASIC_K*(VOC_BK[VOC()]||1)*skArma(),hitB=(b,m,k)=>{hero._bas=1;try{hit(b,m,k)}finally{hero._bas=0}};
const BASIC_K=.6; /* ataque básico base; cada vocación lo multiplica (VOC_BK): caballero/paladín viven del básico, los magos de sus poderes */
function gapK(b){const d=(b&&b.lv||0)-hero.lv;return d>6?Math.max(.15,1-(d-6)*.045):1}
function dmgBase(){return hero.atk*hero.bf.atk*rnd(.7,1.1)+rnd(3,8)}
/* Daño clásico (promedio igual que antes): golpe físico = al azar entre nivel/5 y un máximo; poder = entre 64% y 100% del máximo */
function dmgRoll(mult){const avg=(hero.atk*hero.bf.atk*.9+5.5)*mult;if(hero._bas){const lo=Math.min(hero.lv/5,avg*.5);return rnd(lo,2*avg-lo)}const hi=avg/.82;return rnd(.64*hi,hi)}
/* línea de visión: las paredes (y puertas cerradas) cortan la vista, el ataque y el daño */
function sight(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/28);for(let i=1;i<n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,tx=Math.floor(x/TS),ty=Math.floor(y/TS);if(tx<0||ty<0||tx>=LV.w||ty>=LV.h)return false;const k=ty*LV.w+tx;if(SOLIDT[LV.t[k]])return false;const sp=LV.spec.get(k);if(sp&&(sp.k==='door'||sp.k==='gate')&&sp.open<.6)return false}return true}
function hit(b,mult,kb){if(!hero._bas&&T0<(hero.skT||0))mult*=skMag();if(b.pl&&!pvpGate(b))return;if(!sight(hero.x,hero.y,b.x,b.y))return;wearGear('atk',.12);if(b.mob)mult*=1+bestK(b.mob)+preyK(b.mob,'dmg');const dmg=Math.max(1,Math.round(dmgRoll(mult)*gapK(b)));if(b.mob==='muneco'){b.dl=(b.dl||[]).filter(x=>T0-x[0]<6);b.dl.push([T0,dmg]);toast('🎯 Daño '+dmg+' · ~'+Math.round(b.dl.reduce((a,x)=>a+x[1],0)/Math.max(2,T0-b.dl[0][0]))+' por segundo',700)}if(b.rp&&typeof PVPR!=='undefined')PVPR.hit(b,dmg,mult);if(b.ev&&typeof EVT!=='undefined'){if(hero.lv<EVT.bandOf(b.ev).min-10){EVT.hit(b,dmg);return}EVT.hit(b,dmg);b.lastHit=T0}if(b.gh){SHM.sendDmg(b,dmg);b.hp=Math.max(1,b.hp-dmg)}else if(b.id&&typeof SHM!=='undefined')SHM.contrib(b,dmg);
  if(!b.gh)b.hp=(b.rp||b.ev)?Math.max(1,b.hp-dmg):(b.mob&&!MOBS[b.mob].tame)?b.hp-dmg:Math.max(Math.ceil(b.max*.04),b.hp-dmg);b.flash=.18;b.flee=0;b.aggro=1;ANIM.hurt(b,mult);
  floaters.push({x:b.x,y:b.y-60,t:0,txt:(mult>1.8?'💥':'')+'-'+dmg,c:mult>1.8?'#ff8a2a':'#fff0d0',big:mult>1.8?1:0,sx:rnd(-14,14)});
  VFX.burst(b.x,b.y-30,VFX.col||(mult>1.8?'#ffb04a':'#fff0d0'),mult>1.8?1.5:.8);if(mult>1.8){VFX.shake(3.5,.14);if(mult>2.2)VFX.hitstop(.05)}
  if(kb){const a=Math.atan2(b.y-hero.y,b.x-hero.x);b.kx=Math.cos(a)*kb;b.ky=Math.sin(a)*kb}
  hero.ult=Math.min(100,hero.ult+(mult>1.8?9:5));
  if(typeof PT!=='undefined'&&!b.rp)PT.onHit(b,dmg,mult>1.8);
  if(b.mob&&b.hp<=0)killMob(b);
  if(b.hp<=b.max*.25&&!b.weak&&!b.pl){b.weak=1;floaters.push({x:b.x,y:b.y-84,t:0,txt:'¡Débil! 🕸️',c:'#8ff0a8'})}}
function aoe(r,mult,kind,ult){const l=foes().filter(b=>Math.hypot(b.x-hero.x,b.y-hero.y)<r+20);hero.swing=.3;rings.push({x:hero.x,y:hero.y,r:10,mr:r,t:0,c:ult?'#ffd24a':'#fff',w:ult?8:5});
  l.forEach(b=>hit(b,mult,ult?420:260));if(!l.length)floaters.push({x:hero.x,y:hero.y-70,t:0,txt:'¡Al aire!',c:'#aaa'})}
function lunge(){const a=faceAngle();const dx=Math.cos(a),dy=Math.sin(a);let ox=hero.x,oy=hero.y;
  for(let i=0;i<10;i++){const nx=hero.x+dx*15,ny=hero.y+dy*15;if(blocked(LV,nx,hero.y,hero.h))break;hero.x=nx;if(blocked(LV,hero.x,ny,hero.h))break;hero.y=ny}
  hero.inv=.2;hero.swing=.3;rings.push({x:hero.x,y:hero.y,r:6,mr:70,t:0,c:'#cfe3ff',w:4});VFX.streak(ox,oy,hero.x,hero.y,'#cfe3ff',34);VFX.slash(hero.x,hero.y,a,'#cfe3ff',{r:70});
  foes().forEach(b=>{const t=((b.x-ox)*dx+(b.y-oy)*dy);const perp=Math.abs((b.x-ox)*dy-(b.y-oy)*dx);if(t>-30&&t<230&&perp<60)hit(b,1.9,200)})}
function heal(p){VFX.halo(hero.x,hero.y,'#7dffb0');VFX.crosses(hero.x,hero.y-10,'#7dffb0',12);hero.hp=Math.min(hero.mhp,hero.hp+hero.mhp*p);floaters.push({x:hero.x,y:hero.y-90,t:0,txt:'+'+Math.round(hero.mhp*p),c:'#7dffb0'});for(let i=0;i<14;i++)parts.push({x:hero.x+rnd(-20,20),y:hero.y-rnd(0,40),vx:rnd(-15,15),vy:-rnd(40,90),l:.9,c:'#7dffb0',s:3,g:-20,add:1})}
function shout(){VFX.shock(hero.x,hero.y,220,'#ffb04a');VFX.rune(hero.x,hero.y,180,'#ffb04a',.6);VFX.shake(4,.2);rings.push({x:hero.x,y:hero.y,r:10,mr:220,t:0,c:'#ffb04a',w:5});foes().forEach(b=>{if(Math.hypot(b.x-hero.x,b.y-hero.y)<230){b.stun=2.4;b.tele=null;floaters.push({x:b.x,y:b.y-84,t:0,txt:'¡Aturdido!',c:'#ffd24a'})}})}
function faceAngle(){return hero.dir==='e'?0:hero.dir==='w'?Math.PI:hero.dir==='s'?Math.PI/2:-Math.PI/2}
function turnTo(x,y){const dx=x-hero.x,dy=y-hero.y;hero.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n')}
function pickTarget(r){const t=hero.target;if(t&&wild.includes(t)&&t.lvl===LV.id&&Math.hypot(t.x-hero.x,t.y-hero.y)<r+60&&sight(hero.x,hero.y,t.x,t.y))return t;
  let best=null,bd=r;foes().forEach(b=>{const d=Math.hypot(b.x-hero.x,b.y-hero.y);if(d<bd&&sight(hero.x,hero.y,b.x,b.y)){bd=d;best=b}});return best}
/* efecto por tipo de arma: r=alcance, cd=velocidad (menor=mas rapido), d=dano, a=area del golpe final */
const WMOD={sword:{r:1,cd:1,d:1,a:1},dagger:{r:.85,cd:.72,d:.8,a:.8},hammer:{r:1,cd:1.35,d:1.6,a:1.25},axe:{r:1,cd:1.2,d:1.45,a:1.1},claw:{r:.95,cd:.82,d:.92,a:.9},bow:{r:1.4,cd:1.1,d:1.05,a:.7,rg:1},staff:{r:1.3,cd:1.15,d:1.2,a:1,rg:1},scythe:{r:1.15,cd:1.1,d:1.15,a:1.3}};
const wMod=()=>WMOD[wType(hero.race)]||WMOD.sword;
/* alcance real de cada ataque (px): ligero y pesado; el círculo de rango usa esto */
function atkReach(heavy){const W=wMod(),ty=wType(hero.race);if(W.rg)return heavy?(ty==='bow'?300:270):170*W.r;return heavy?125*W.a:170*W.r}
const ATK={sword:['slashA','slashB','smash'],dagger:['stab','stab','thrust'],hammer:['smash','smash','smash'],axe:['chop','chop','smash'],claw:['claw','claw','claw'],bow:['bowshot','bowshot','bowshot'],staff:['staffcast','staffcast','staffcast'],scythe:['sweep','sweep','smash']};
/* efecto visual propio de cada arma cuerpo a cuerpo */
function meleeFx(ty,a,combo,last){const x=hero.x,y=hero.y,dx=Math.cos(a),dy=Math.sin(a),later=(f,ms)=>setTimeout(()=>{try{f()}catch(e){}},ms);
  if(ty==='dagger'){VFX.slash(x,y,a-.15,'#d8f0ff',{v:0,r:46,dur:.18});later(()=>VFX.slash(x,y,a+.15,'#d8f0ff',{v:1,r:46,dur:.18}),70)}
  else if(ty==='hammer'){later(()=>{VFX.shock(x+dx*70,y+dy*70,last?130:95,'#ffd9a0');VFX.shake(last?4:2.5,.14);rings.push({x:x+dx*70,y:y+dy*70,r:6,mr:last?100:70,t:0,c:'#ffd9a0',w:4})},200)}
  else if(ty==='axe'){later(()=>VFX.slash(x,y,a,'#ffb080',{v:2,r:last?84:70,w:1.4}),140)}
  else if(ty==='claw'){for(let k=-1;k<=1;k++)VFX.slash(x+dx*6,y+dy*6+k*7,a+k*.22,'#ffd0d0',{v:combo&1,r:50,dur:.2})}
  else if(ty==='scythe'){VFX.slash(x,y,a,'#b0ffd0',{v:2,r:110,w:1.7,dur:.34});if(last)VFX.shock(x,y,150,'#b0ffd0',{cr:0})}
  else VFX.slash(x,y,a,last?'#ffe8b0':'#ffffff',{v:combo,r:last?84:60,w:last?1.5:1})}
/* disparo a distancia: sale a mitad de la animación (al soltar la cuerda / lanzar el hechizo) y el daño llega cuando el proyectil llega */
function fireRanged(ty,t,ang,last,W){const bow=ty==='bow',col=bow?'#e8dcb0':'#b48aff',d=bow?.27:.26;
  {const aim=t&&wild.includes(t)?Math.atan2(t.y-hero.y,t.x-hero.x):ang;if(!bow)VFX.castorb(hero.x,hero.y,aim,d,col)}
  setTimeout(()=>{if(hero.hp<=0)return;const a=t&&wild.includes(t)?Math.atan2(t.y-hero.y,t.x-hero.x):ang,L=t&&wild.includes(t)?Math.hypot(t.x-hero.x,t.y-hero.y):170*W.r,x0=hero.x+Math.cos(a)*24,y0=hero.y+Math.sin(a)*24;
    const go=(off)=>{const aa=a+off,tx=hero.x+Math.cos(aa)*L,ty2=hero.y+Math.sin(aa)*L;
      VFX.proj(x0,y0-30,tx,ty2-30,col,{arrow:bow,w:last?1.6:1.15,after:()=>{if(off)return;if(t&&wild.includes(t)){hitB(t,(last?1.5*W.d:1*W.d)*BK(),last?120:30);VFX.burst(t.x,t.y-30,col,.6)}}})};
    go(0);if(last&&bow){go(.12);go(-.12)}
    VFX.burst(x0,y0-30,col,bow?.12:.35);if(!bow)VFX.shock(x0,y0,40,col,{cr:0})},d*1000)}
function lightAttack(){if(hero.mount)hero.mount=null;if(hero.cdA>0||hero.stun>0||hero.blocking||cap||hero.dodgeT>0)return false;
  const W=wMod(),ty=wType(hero.race),seq=ATK[ty]||ATK.sword,t=pickTarget(W.rg?215*W.r:100*W.r);
  if(!t){hero.swing=.22;hero.cdA=.3*W.cd;const a=faceAngle();ANIM.play(seq[0],{d:W.rg?undefined:.3,ang:a});if(W.rg)fireRanged(ty,null,a,false,W);else meleeFx(ty,a,hero.combo,false);return false}
  hero.target=t;skGain('arma',1);turnTo(t.x,t.y);hero.aimT=.6;hero.combo=hero.comboT>0?(hero.combo+1)%3:0;hero.comboT=1.1;hero.swing=.25;hero.cdA=1.4*W.cd;
  const ang=Math.atan2(t.y-hero.y,t.x-hero.x),last=hero.combo===2;
  ANIM.play(seq[hero.combo],{ang,d:W.rg?undefined:(hero.combo===2?.5:.34)});
  if(W.rg){fireRanged(ty,t,ang,last,W);return true}
  meleeFx(ty,ang,hero.combo,last);if(last&&ty!=='scythe')VFX.shock(hero.x,hero.y,120,'#ffe8b0',{cr:0});
  if(Math.hypot(t.x-hero.x,t.y-hero.y)>80){const a=ang;const nx=hero.x+Math.cos(a)*26,ny=hero.y+Math.sin(a)*26;if(!blocked(LV,nx,ny,hero.h)){hero.x=nx;hero.y=ny}}
  if(last)foes().forEach(b=>{if(Math.hypot(b.x-hero.x,b.y-hero.y)<90*W.a)hitB(b,1.35*W.d*BK(),140)});else{hitB(t,1*W.d*BK(),60*Math.min(1.4,W.d));if(ty==='scythe')foes().forEach(b=>{if(b!==t&&Math.hypot(b.x-hero.x,b.y-hero.y)<115){let da=Math.atan2(b.y-hero.y,b.x-hero.x)-ang;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<1.2)hitB(b,.7*W.d*BK(),80)}})}return true}
function heavyAttack(){if(hero.mount)hero.mount=null;if(hero.cdA>0||hero.stun>0||hero.st<25||cap)return false;const W=wMod(),t=pickTarget(200*Math.min(1.6,W.r));hero.st-=25;hero.cdA=.9*W.cd;hero.swing=.35;
  if(W.rg){const ty=wType(hero.race),bow=ty==='bow',HRG=atkReach(true),tt=pickTarget(HRG),a=tt?Math.atan2(tt.y-hero.y,tt.x-hero.x):faceAngle(),col=bow?'#e8dcb0':'#b48aff';if(tt){turnTo(tt.x,tt.y);hero.target=tt;hero.aimT=.8}
    ANIM.play(bow?'bowshot':'staffcast',{ang:a,d:.6,c:col});
    if(!bow)VFX.castorb(hero.x,hero.y,a,.28,col);
    setTimeout(()=>{if(hero.hp<=0)return;const x0=hero.x+Math.cos(a)*24,y0=hero.y+Math.sin(a)*24;
      if(bow){for(let k=-2;k<=2;k++){const aa=a+k*.16;VFX.proj(x0,y0-30,hero.x+Math.cos(aa)*HRG,hero.y+Math.sin(aa)*HRG-30,col,{arrow:true,w:1.3})}
        foes().forEach(b=>{const d=Math.hypot(b.x-hero.x,b.y-hero.y);if(d<HRG){let da=Math.atan2(b.y-hero.y,b.x-hero.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<.45)hit(b,2*W.d,200)}})}
      else{const tx=tt&&wild.includes(tt)?tt.x:hero.x+Math.cos(a)*HRG*.85,ty2=tt&&wild.includes(tt)?tt.y:hero.y+Math.sin(a)*HRG*.85;
        VFX.proj(x0,y0-30,tx,ty2-30,col,{w:2.2,after:()=>{VFX.shock(tx,ty2,150,col);VFX.shake(3.5,.15);rings.push({x:tx,y:ty2,r:8,mr:130,t:0,c:col,w:5});foes().forEach(b=>{if(Math.hypot(b.x-tx,b.y-ty2)<130)hit(b,2.3*W.d,300)})}})}},280);return true}
  if(t){turnTo(t.x,t.y);hero.target=t;hero.aimT=.7}ANIM.play('heavy',{ang:t?Math.atan2(t.y-hero.y,t.x-hero.x):undefined,c:'#ffd0a0'});hero.swing=.5;setTimeout(()=>{if(hero.hp<=0)return;VFX.slash(hero.x,hero.y,t?Math.atan2(t.y-hero.y,t.x-hero.x):faceAngle(),'#ffd0a0',{v:2,r:92,w:1.7});VFX.shock(hero.x,hero.y,125,'#ffd0a0');VFX.shake(4.5,.18);rings.push({x:hero.x,y:hero.y,r:8,mr:110,t:0,c:'#ffd0a0',w:5});foes().forEach(b=>{if(Math.hypot(b.x-hero.x,b.y-hero.y)<125*W.a)hit(b,2.3*W.d,340)});},230);return true}
function dodge(){if(hero.dodgeT>0||hero.stun>0)return;hero.dodgeT=.3;hero.inv=.34;
  let ix=0,iy=0;if(keys['a']||keys['arrowleft'])ix--;if(keys['d']||keys['arrowright'])ix++;if(keys['w']||keys['arrowup'])iy--;if(keys['s']||keys['arrowdown'])iy++;
  if(joyV){ix=joyV[0];iy=joyV[1]}if(!ix&&!iy){const a=faceAngle();ix=Math.cos(a);iy=Math.sin(a)}const m=Math.hypot(ix,iy);hero.dvx=ix/m*560;hero.dvy=iy/m*560;
  VFX.puff(hero.x,hero.y-4,'#dfeaf2',7,80);for(let i=0;i<6;i++)parts.push({x:hero.x,y:hero.y-6,vx:rnd(-30,30),vy:rnd(-20,10),l:.4,c:'#dfeaf2',s:4,g:0})}
function setBlock(v){if(v&&(hero.st<5||hero.stun>0))return;hero.blocking=v}
/* botón de ataque: toque = ligero, mantener = pesado */
const atkBtn=$('#bAtk');let atkDown=0;
atkBtn.addEventListener('pointerdown',e=>{e.preventDefault();atkBtn.setPointerCapture&&atkBtn.setPointerCapture(e.pointerId);atkDown=performance.now();hero.charging=true});
const atkUp=e=>{if(!hero.charging)return;hero.charging=false;const held=(performance.now()-atkDown)/1000;lightAttack();atkBtn.style.setProperty('--ch','0deg')};
atkBtn.addEventListener('pointerup',atkUp);atkBtn.addEventListener('pointercancel',()=>{hero.charging=false});

/* ---------- captura ---------- */
function chance(b){return Math.max(.08,Math.min(.95,(.18+.77*(1-b.hp/b.max))*(b.shiny?.7:1)))}
function tryCatch(){
  if(cap)return false;const b=pickTarget(260);if(!b){toast('No hay bichos cerca',1000);return false}
  if(b.pl){toast('No puedes atrapar a un jugador',1000);return false}
  if(b.mob&&!MOBS[b.mob].tame){toast('A este monstruo no se le puede atrapar: derrótalo',1500);return false}
  if(team.length>=6){toast('Equipo lleno (6/6)',1100);return false}
  hero.target=b;b.frozen=true;b.tele=null;cap={b,t:0,ph:'throw',n:0,p:chance(b),x0:hero.x,y0:hero.y-40};return true}

/* ---- plaza viva: chorro de la fuente y palomas que picotean y salen volando si te acercas ---- */
const FOUNT={x:80*TS,y:55*TS},FOUNT2={x:34*TS,y:64.6*TS},birds=[];let birdAcc=0;
function plazaFx(dt){
  if(LV.id!=='sur')return;
  const f2=Math.hypot(hero.x-FOUNT2.x,hero.y-FOUNT2.y)<760;if(f2){const rate=dt*(IS_TOUCH?22:40),cnt=Math.floor(rate)+(Math.random()<rate%1?1:0);for(let i=0;i<cnt;i++)parts.push({x:FOUNT2.x+rnd(-5,5),y:FOUNT2.y-46,vx:rnd(-34,34),vy:-rnd(85,130),l:rnd(.55,.85),c:Math.random()<.5?'#d8f0ff':'#8fd0ff',s:2,g:340,add:1,am:.75})}
  const dF=Math.hypot(hero.x-FOUNT.x,hero.y-FOUNT.y);if(dF>760)return;
  /* chorro de agua */
  const rate=dt*(IS_TOUCH?22:40),cnt=Math.floor(rate)+(Math.random()<rate%1?1:0);for(let i=0;i<cnt;i++)parts.push({x:FOUNT.x+rnd(-5,5),y:FOUNT.y-46,vx:rnd(-34,34),vy:-rnd(85,130),l:rnd(.55,.85),c:Math.random()<.5?'#d8f0ff':'#8fd0ff',s:2,g:340,add:1,am:.75});
  /* palomas */
  if(!birds.length&&!birdAcc){for(let i=0;i<(IS_TOUCH?4:7);i++)spawnBird(true);birdAcc=1}
  for(const b of birds){b.t+=dt;
    if(b.st==='fly'){b.x+=b.vx*dt;b.y+=b.vy*dt;b.fz+=(b.fv||0)*dt;b.fv=(b.fv||0)+60*dt*(b.fz<90?1:-.3);b.ph+=dt*22;if(b.t>2.8){b.st='gone';b.t=0}}
    else if(b.st==='gone'){if(b.t>7){spawnBird(false,b)}}
    else{ // en el suelo
      if(Math.hypot(hero.x-b.x,hero.y-b.y)<115){const a=Math.atan2(b.y-hero.y,b.x-hero.x);b.st='fly';b.t=0;b.vx=Math.cos(a)*120+rnd(-30,30);b.vy=Math.sin(a)*60-20;b.fz=2;b.fv=70;b.dir=b.vx>0?1:-1;continue}
      if(b.mode==='peck'){if(b.t>b.dur){b.mode='hop';b.t=0;b.dur=rnd(.5,1.4);const a=rnd(0,6.28);b.hx=Math.cos(a)*38;b.hy=Math.sin(a)*14;b.dir=b.hx>0?1:-1}}
      else{const k=Math.min(1,dt*2.4);const mx=b.hx*k,my=b.hy*k;if(!blocked(LV,b.x+mx,b.y+my)){b.x+=mx;b.y+=my}b.hx-=mx;b.hy-=my;b.ph+=dt*10;if(b.t>b.dur){b.mode='peck';b.t=0;b.dur=rnd(1,3)}}}}
}
function spawnBird(first,b){for(let k=0;k<40;k++){const a=rnd(0,6.28),r=rnd(200,460),x=FOUNT.x+Math.cos(a)*r,y=FOUNT.y+80+Math.sin(a)*r*.6;if(blocked(LV,x,y)||Math.hypot(x-hero.x,y-hero.y)<220)continue;
  const o=b||{};Object.assign(o,{x,y,fz:0,st:'ground',mode:'peck',t:rnd(0,2),dur:rnd(1,3),hx:0,hy:0,dir:Math.random()<.5?-1:1,ph:rnd(0,6),c:Math.random()<.25?['#e6e2da','#bdb8ae']:['#9aa4b4','#6e7888']});if(!b)birds.push(o);return}}
function birdsDraw(sx,sy,z){if(LV.id!=='sur'||!birds.length)return;ctx.save();
  for(const b of birds){if(b.st==='gone')continue;const x=sx(b.x),y=sy(b.y),u=Math.max(2,Math.round(2.2*z));if(x<-30||x>W+30||y<-30||y>H+30)continue;
    ctx.fillStyle='rgba(20,30,50,.22)';ctx.beginPath();ctx.ellipse(x,y+1,u*2.6,u*.9,0,0,6.3);ctx.fill();
    const fy=y-b.fz*z,d=b.dir||1,peck=b.st==='ground'&&b.mode==='peck'&&Math.sin(b.t*9)>0,hop=b.st==='ground'&&b.mode==='hop'?Math.abs(Math.sin(b.ph))*u*.8:0;
    const by=fy-u*2-hop;
    if(b.st==='fly'){ctx.fillStyle=b.c[0];ctx.fillRect(x-u*2,by,u*4,u*1.6);const w=Math.sin(b.ph)*u*2.4;ctx.fillStyle=b.c[1];ctx.fillRect(x-u*1.2,by-Math.abs(w),u*2.4,u*.9);ctx.fillRect(x-u*1.2,by+u*1.4,u*2.4,u*.9)}
    else{ctx.fillStyle=b.c[0];ctx.fillRect(x-u*2,by,u*4,u*2);ctx.fillStyle=b.c[1];ctx.fillRect(x-u*(d>0?2:0.6),by+u*.5,u*2.6,u*1.2);
      ctx.fillStyle='#c8d0de';ctx.fillRect(x+d*u*2-(d>0?0:u*1.2),by-(peck?-u*.6:u*1.2),u*1.2,u*1.2);ctx.fillStyle='#f0a040';ctx.fillRect(x+d*u*3.1-(d>0?0:u*.6),by-(peck?-u*.9:u*.7),u*.6,u*.5);
      ctx.fillStyle='#d8884a';ctx.fillRect(x-u*.6,by+u*2,u*.4,u*.8);ctx.fillRect(x+u*.4,by+u*2,u*.4,u*.8)}}
  ctx.restore()}
function updateCap(dt){if(!cap)return;cap.t+=dt;const b=cap.b;
  if(cap.ph==='throw'&&cap.t>.5){cap.ph='shake';cap.t=0}
  else if(cap.ph==='shake'&&cap.t>.62){cap.t=0;cap.n++;if(cap.n>=3){cap.ph=Math.random()<cap.p?'ok':'fail';cap.t=0}}
  else if(cap.ph==='ok'&&cap.t>.9){const i=wild.indexOf(b);if(i>=0)wild.splice(i,1);team.push({sp:b.sp,mob:b.mob,lv:b.lv,shiny:b.shiny});hero.target=null;toast('🎉 ¡Atrapaste a '+bName(b)+(b.shiny?' ✨ brillante':'')+' Nv '+b.lv+'!',2200);renderBichos();cap=null;const L=b.homeL;setTimeout(()=>spawnOne(L,b.spw,b.mob?MOBS[b.mob]:null),6000)}
  else if(cap.ph==='fail'&&cap.t>.5){b.frozen=false;b.hp=Math.min(b.max,b.hp+Math.round(b.max*.15));b.weak=0;b.aggro=1;toast('¡Se escapó de la red!',1200);cap=null}}

/* ---------- bichos salvajes ---------- */
function spawnOne(L,spw,fm,fx,fy,sid){const m=fm||pickMob(L,spw),lv=m.boss?m.lv[0]:spw.lv[0]+Math.floor(Math.random()*(spw.lv[1]-spw.lv[0]+1)),hp0=Math.round((20+lv*9)*m.hp*(m.wb?WB_HP:1));
  for(let k=0;k<30;k++){const x=fx&&k<1?fx:rnd(spw.x0,spw.x1),y=fy&&k<1?fy:rnd(spw.y0,spw.y1);if(blocked(L,x,y)||(L.noSpawn&&L.noSpawn.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3])))continue;
    wild.push({mob:m.id,sp:null,lv,shiny:false,x,y,hp:hp0,max:hp0,base:m.boss?hp0:0,vx:0,vy:0,t:0,flash:0,frozen:false,flee:0,bob:Math.random()*6,lvl:L.id,spw,homeL:L,st:'idle',stun:0,tele:null,cdE:rnd(0,1.5),kx:0,ky:0,aggro:0,ph:Math.random()*4,dir:'s',n:0,id:sid||null});if(sid&&typeof SHM!=='undefined')SHM.admit(wild[wild.length-1]);return}}
function ensureSpawned(L){if(spawned[L.id])return;spawned[L.id]=1;L.spawns.forEach((s,si)=>{for(let i=0;i<s.n;i++)spawnOne(L,s,null,null,null,L.id+':'+si+':'+i)});
  const br=L.rooms&&L.rooms.length?L.rooms[L.rooms.length-1]:null;
  spawnPlayers(L);
  if(L.dummies){const ns=L.noSpawn;L.noSpawn=null;L.dummies.forEach(d=>{spawnOne(L,{n:1,x0:d.x-4,x1:d.x+4,y0:d.y-4,y1:d.y+4,lv:[1,1]},MOBS.muneco,d.x,d.y,null)});L.noSpawn=ns}
  if(L.wb){const m=MOBS[L.wb.mob];spawnOne(L,{n:1,x0:(L.wb.x-6)*TS,y0:(L.wb.y-4)*TS,x1:(L.wb.x+6)*TS,y1:(L.wb.y+4)*TS,lv:m.lv},m,(L.wb.x+.5)*TS,(L.wb.y+.5)*TS,L.id+':wb')}
  if(br&&br.boss&&BOSS_OF[L.id]){const m=MOBS[BOSS_OF[L.id]];spawnOne(L,{n:1,x0:(br.x+1)*TS,y0:(br.y+1)*TS,x1:(br.x+br.w-1)*TS,y1:(br.y+br.h-1)*TS,lv:m.lv},m,(br.cx+.5)*TS+110,(br.cy+.5)*TS+90,L.id+':boss')}}
const bName=b=>b.fosaN?b.fosaN:b.raidN?b.raidN:b.ev?b.evName:b.pl?b.nm+(b.skull?' ☠':''):b.mob?MOBS[b.mob].n:SP[b.sp].n;
const bIcon=b=>b.mob?mobIcon(b.mob):bichoCanvas(b.sp,b.shiny);
function rewardKill(b,m,shared,uids){
  const rawXp=(10+b.lv*6)*m.xp*MOB_XP_K,gp=(!shared&&typeof PT!=='undefined')?PT.onKill(b,rawXp):null;
  const xp=gp?gp.xp:Math.max(1,Math.round(rawXp*xpMult(b.lv)*stamMult()));const pn=(shared&&uids&&typeof PT!=='undefined')?PT.inParty(uids):1,xp1=pn>1?Math.round(xp*(1+.1*(pn-1))):xp,xp2=Math.round(xp1*(1+preyK(b.mob,'xp'))*(b.mob&&b.mob===bossDay()?1.5:1));addXp(xp2);floaters.push({x:b.x,y:b.y-70,t:0,txt:'+'+xp2+' XP'+(gp||pn>1?' 👥':shared?' 🌐':''),c:gp||pn>1?'#b8f0a0':'#9fe3ff'});
  for(let k=0;k<18;k++)parts.push({x:b.x,y:b.y-30,vx:rnd(-120,120),vy:rnd(-160,-20),l:.7,c:m.boss?'#ffd24a':'#dfeaf2',s:3,g:320});
  questKill(b.mob);if(b.mob)preyKill(b.mob);
  if(m.boss)toast('🏆 ¡Derrotaste a '+m.n+'! +'+xp2+' XP y botín de jefe',3200)}
function killMob(b){const m=MOBS[b.mob],i=wild.indexOf(b);ANIM.die(b);{const nO=(m&&m.boss)?10:(IS_TOUCH?3:4);for(let k=0;k<nO;k++)parts.push({x:b.x+rnd(-8,8),y:b.y-26+rnd(-8,8),vx:rnd(-90,90),vy:-rnd(50,140),l:2.2,c:k%2?'#ffe27a':'#9dffb8',s:3,g:0,add:1,h:1,am:.9})}if(i>=0)wild.splice(i,1);if(hero.target===b)hero.target=null;
  if(m.pl){pvpKill(b);dropLoot(b,m);for(let k=0;k<18;k++)parts.push({x:b.x,y:b.y-30,vx:rnd(-120,120),vy:rnd(-160,-20),l:.7,c:'#dfeaf2',s:3,g:320});
    const o=b.popts,L0=b.homeL;setTimeout(()=>{if(o)spawnPlayer(L0,b.spw.x0+200,b.spw.y0+120,Object.assign({},o,{hostile:o.hostile}))},180000);return}
  const S=(typeof SHM!=='undefined')?SHM.kill(b,m):{reward:true};
  if(S.reward)rewardKill(b,m,!!S.own,S.parts);
  dropLoot(b,m,S);
  const L=b.homeL,spw=b.spw;setTimeout(()=>spawnOne(L,spw,m.boss?m:null,m.boss?b.sx:null,m.boss?b.sy:null,b.id),m.boss?(m.wb?1800000:900000):(55000+Math.random()*25000))}

/* ---------- niveles ---------- */
function zoneAt(L,tx,ty){for(const z of L.zones)if(tx>=z.x0&&tx<=z.x1&&ty>=z.y0&&ty<=z.y1)return z;return null}
function goTo(id,x,y,quick){
  const apply=()=>{LV=LEVELS[id];hero.x=x;hero.y=y;hero.h=heightAt(LV,x,y);hero.vh=hero.h;hero.vx=hero.vy=0;clickTo=null;path=[];hero.target=null;cap=null;hero.lockT=.7;
    ensureSpawned(LV);cam.x=x;cam.y=y-H*.1/cam.z;zoneName='';chunkBudget=40;envUpdate(LV,T0)};
  if(quick){apply();return}
  fadeDir=1;fadeCb=()=>{apply();fadeDir=-1}}
function arrive(from,to){const a=LEVELS[to].arr[from]||LEVELS[to].arr.default||LEVELS[to].start;return a}
function takeStairs(sp){const to=sp.to;if(!LEVELS[to])return;if(sp.req&&!(hero.q&&hero.q[sp.req]&&hero.q[sp.req].s==='d')){if(hero.lockT<=0){hero.lockT=2;const rq=typeof questById==='function'&&questById(sp.req);toast('🔒 Sellado: termina la misión «'+(rq?rq.n:sp.req)+'» para entrar.',3200)}return}if(sp.dir==='down'&&LEVELS[to].minLv&&hero.lv<LEVELS[to].minLv){if(hero.lockT<=0){hero.lockT=2;toast('🌀 La Grieta te rechaza: pide nivel '+LEVELS[to].minLv+' (tienes '+hero.lv+').',2400)}return}const a=arrive(LV.id,to);toast(sp.dir==='up'?'⬆ Subes':'⬇ Bajas: '+(LEVELS[to].name),1300);goTo(to,a.x,a.y)}
function fallPit(sp){const to=sp.to,L2=LEVELS[to];let x,y;
  if(sp.tx2){x=sp.tx2;y=sp.ty2}else{const rs=L2.rooms.length?L2.rooms.slice(0,-1):[];const r=rs[Math.floor(Math.random()*rs.length)];if(r){x=(r.cx+.5)*TS;y=(r.cy+.5)*TS}else{const a=arrive(LV.id,to);x=a.x;y=a.y}}
  hurt(.07*hero.mhp,'¡Caíste por un hoyo!');goTo(to,x,y)}
function hurt(d,msg,src){if(hero.inv>0&&!src)return;if(hero.mount&&d>0){hero.mount=null;toast('Te caíste de la montura',1200)}let dmg=src?d*60/(60+hero.def):d;dmg/=hero.bf.def;if(src&&dmg>0){dmg*=skEsc();skGain('esc',1)}if(hero.abs>0){const ab=Math.min(hero.abs,dmg);hero.abs-=ab;dmg-=ab}if(hero.blocking&&hero.st>0&&src){dmg*=.25;hero.st=Math.max(0,hero.st-14);if(hero.st<=0){hero.blocking=false;hero.stun=.9;toast('¡Guardia rota!',900)}}
  hero.hp-=dmg;hero.hurt=.25;hero.lastHit=T0;if(src)wearGear('def',.35);floaters.push({x:hero.x,y:hero.y-80,t:0,txt:'-'+Math.round(dmg),c:'#ff6a5a'});if(msg)toast(msg,1400);
  if(hero.hp<=0){hero.hp=0;die()}}
function die(){onDeath()}

/* ---------- pathfinding (clic para caminar) ---------- */
function tileWalk(L,tx,ty){if(tx<0||ty<0||tx>=L.w||ty>=L.h)return false;const i=ty*L.w+tx;if(SOLIDT[L.t[i]])return false;
  const s=L.spec.get(i);if(s&&(s.k==='door'||s.k==='gate'))return true;if(s&&s.k==='trap'&&s.type!=='pit'&&!s.hidden)return true;return !blocked(L,tx*TS+32,ty*TS+34)}
function findPath(L,sx,sy,gx,gy){
  const stx=sx/TS|0,sty=sy/TS|0;let gtx=gx/TS|0,gty=gy/TS|0;
  if(!tileWalk(L,gtx,gty)){let f=0;for(let r=1;r<=2&&!f;r++)for(let dy=-r;dy<=r&&!f;dy++)for(let dx=-r;dx<=r;dx++)if(tileWalk(L,gtx+dx,gty+dy)){gtx+=dx;gty+=dy;f=1;break}if(!f)return null}
  if(stx===gtx&&sty===gty)return[[gx,gy]];
  const lim=70,x0=Math.max(0,Math.min(stx,gtx)-lim),y0=Math.max(0,Math.min(sty,gty)-lim),x1=Math.min(L.w-1,Math.max(stx,gtx)+lim),y1=Math.min(L.h-1,Math.max(sty,gty)+lim),w=x1-x0+1,h=y1-y0+1;
  const prev=new Int32Array(w*h).fill(-2),q=new Int32Array(w*h),hs=(x,y)=>heightAt(L,x*TS+32,y*TS+32);
  let qh=0,qt=0;const s0=(sty-y0)*w+(stx-x0);prev[s0]=-1;q[qt++]=s0;const goal=(gty-y0)*w+(gtx-x0);let found=false;
  while(qh<qt){const c=q[qh++];if(c===goal){found=true;break}const cx=c%w+x0,cy=(c/w|0)+y0,ch=hs(cx,cy);
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<x0||ny<y0||nx>x1||ny>y1)continue;const ni=(ny-y0)*w+(nx-x0);if(prev[ni]!==-2)continue;
      if(!tileWalk(L,nx,ny))continue;if(dx&&dy&&(!tileWalk(L,cx+dx,cy)||!tileWalk(L,cx,cy+dy)))continue;if(Math.abs(hs(nx,ny)-ch)>.6)continue;prev[ni]=c;q[qt++]=ni}}
  if(!found)return null;const pts=[];let c=goal;while(c!==s0&&c>=0){pts.push([((c%w)+x0+.5)*TS,(((c/w)|0)+y0+.5)*TS]);c=prev[c]}pts.reverse();
  if(pts.length&&Math.hypot(pts[pts.length-1][0]-gx,pts[pts.length-1][1]-gy)<TS*1.2)pts[pts.length-1]=[gx,gy];
  // suavizar: quitar puntos intermedios alineados
  return pts}

/* ---------- entrada ---------- */
let atkKey=0;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.repeat&&(k===' '||k==='e'||k==='q'))return;keys[k]=true;
  if(k===' '){e.preventDefault();if(!atkKey){atkKey=performance.now();hero.charging=true}}
  if(k==='q'||k==='4')swapPage();
  if(k==='e')interact();
  if(k==='v')toggleMount();if(k==='tab'){e.preventDefault();cycleTarget()}if(k==='c')$('#bEq').click();if(k==='b')$('#bBi').click();if(k==='m')$('#bMap').click();if(k==='h')$('#bGu').click();
  if('123'.includes(k)&&k.length===1&&!e.ctrlKey)useSkill(slotSkill(+k-1));if(k==='r')useUlt();
  if(DEV&&k==='['){applyPreset(hero.eq,(hero.set+3)%4);syncEq();ui()}if(DEV&&k===']'){applyPreset(hero.eq,(hero.set+1)%4);syncEq();ui()}
  if(k==='f')usePotion('hp');if(k==='g')usePotion('mp');if(k==='i')$('#bInv').click();if(k==='j')$('#bQu').click();
  if(k==='+'||k==='=')stepZoom(1);if(k==='-')stepZoom(-1);
  if(k==='escape'){showPanel('#pNpc',false);showPanel('#pInv',false);showPanel('#pQu',false);showPanel('#pGu',false);showPanel('#pEq',false);showPanel('#pBi',false);showPanel('#pMap',false);hero.target=null}});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=false;
  if(k===' '&&atkKey){const held=(performance.now()-atkKey)/1000;atkKey=0;hero.charging=false;lightAttack()}
  });
function interact(){if(typeof lootNearest==='function'&&lootNearest())return;const n=nearestNpc(130);if(n)openNpc(n);else toast('No hay nadie cerca para hablar',900)}
function stepZoom(d){const zs=ZS;let i=zs.findIndex(z=>Math.abs(z-cam.tz)<.01);i=Math.max(0,Math.min(1,(i<0?0:i)+(d>0?-1:1)));setZoom(zs[i])}
cv.addEventListener('wheel',e=>{e.preventDefault();stepZoom(e.deltaY<0?1:-1)},{passive:false});
function screenToWorld(sx,sy){return[(sx-W/2)/cam.z+cam.x,(sy-H/2)/cam.z+cam.y]}
let ptrDown=false,ptrT=0;
function inJoyZone(e){return e.pointerType==='touch'&&e.clientX<W*.3&&e.clientY>H*.45}
function inCmbZone(e){return e.pointerType==='touch'&&e.clientX>W*.62&&e.clientY>H*.5}
cv.addEventListener('pointerdown',e=>{if(inJoyZone(e)||inCmbZone(e))return;ptrDown=true;ptrT=performance.now();
  const[wx,wy]=screenToWorld(e.clientX,e.clientY);
  let best=null,bd=60/cam.z+34;foes().forEach(b=>{const d=Math.hypot(b.x-wx,b.y-12-wy);if(d<bd){bd=d;best=b}});
  if(best){hero.target=best;if(hero.scheme==='pc'&&Math.hypot(best.x-hero.x,best.y-hero.y)<150)lightAttack();return}
  if(e.button===2){return}
  const tn=LV.npcs.find(n=>Math.hypot(n.x-wx,n.y-30-wy)<50);if(tn&&NPC_INFO[tn.n]&&Math.hypot(tn.x-hero.x,tn.y-hero.y)<150){openNpc(tn);return}
  {const tp=(typeof ONL!=='undefined'&&typeof CHAT!=='undefined')?ONL.list().find(p=>Math.hypot(p.x-wx,p.y-30-wy)<55):null;if(tp){CHAT.showMenu(tp,e.clientX,e.clientY);return}}
  hero.target=null;setWalk(wx,wy)});
function setWalk(wx,wy){const p=findPath(LV,hero.x,hero.y,wx,wy);if(p){path=p;clickTo=p[0]}else{path=[];clickTo=[wx,wy]}}
cv.addEventListener('contextmenu',e=>{e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(!ptrDown||inJoyZone(e)||inCmbZone(e)||hero.target)return;if(performance.now()-ptrT<250)return;const[wx,wy]=screenToWorld(e.clientX,e.clientY);path=[];clickTo=[wx,wy]});
addEventListener('pointerup',()=>{ptrDown=false});addEventListener('pointercancel',()=>{ptrDown=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
function cycleTarget(){const l=foes().map(b=>({b,d:Math.hypot(b.x-hero.x,b.y-hero.y)})).filter(o=>o.d<700).sort((a,b)=>a.d-b.d);if(!l.length)return;const i=l.findIndex(o=>o.b===hero.target);hero.target=l[(i+1)%l.length].b}
const joy=$('#joy');let joyV=null;
if(IS_TOUCH){joy.style.display='block'}
joy.addEventListener('touchstart',e=>{e.preventDefault();joyMove(e)},{passive:false});joy.addEventListener('touchmove',e=>{e.preventDefault();joyMove(e)},{passive:false});joy.addEventListener('touchend',()=>{joyV=null;joy.firstElementChild.style.transform=''});
function joyMove(e){const r=joy.getBoundingClientRect(),t=e.touches[0];let dx=t.clientX-(r.left+r.width/2),dy=t.clientY-(r.top+r.height/2);const m=Math.hypot(dx,dy),mx=50;if(m>mx){dx*=mx/m;dy*=mx/m}joyV=[dx/mx,dy/mx];joy.firstElementChild.style.transform='translate('+dx+'px,'+dy+'px)'}

/* ---------- actualización ---------- */
function updateEnemies(dt){
  foes().forEach(b=>{if(b.rp){PVPR.sync(b,dt);b.bob+=dt*6;if(b.flash>0)b.flash-=dt;return}b.bob+=dt*6;if(b.flash>0)b.flash-=dt;if(b.gh){SHM.ghostTick(b,dt);return}
    if(b.mob){if(b.sx===undefined){b.sx=b.x;b.sy=b.y}const mvx=b.x-(b.lx===undefined?b.x:b.lx),mvy=b.y-(b.ly===undefined?b.y:b.ly);b.lx=b.x;b.ly=b.y;b.mv=Math.hypot(mvx,mvy)>.25;
      if(b.mv){b.ph+=dt*5.5*MOBS[b.mob].spd;const ax=b.aggro?hero.x-b.x:mvx,ay=b.aggro?hero.y-b.y:mvy;b.dir=(Math.abs(ax)>Math.abs(ay)*.5||ay<0)?(ax>=0?'e':'w'):'s';b.vd=Math.abs(ay)>Math.abs(ax)*1.5?(ay>0?'f':'b'):null}}
    if(b.frozen)return;
    if(b.dot&&b.dot.t>0){b.dot.t-=dt;b.dot.acc+=dt;if(b.dot.acc>=1){b.dot.acc-=1;const dd=b.dot.dps;if(b.id&&typeof SHM!=='undefined')SHM.contrib(b,dd);b.hp=(b.mob&&!MOBS[b.mob].tame)?b.hp-dd:Math.max(Math.ceil(b.max*.04),b.hp-dd);b.aggro=1;floaters.push({x:b.x,y:b.y-60,t:0,txt:'-'+dd,c:'#9be07a'});if(b.mob&&b.hp<=0){killMob(b);return}}}
    if(b.kx||b.ky){const nx=b.x+b.kx*dt,ny=b.y+b.ky*dt;if(!blocked(LV,nx,b.y))b.x=nx;if(!blocked(LV,b.x,ny))b.y=ny;b.kx*=Math.max(0,1-dt*7);b.ky*=Math.max(0,1-dt*7);if(Math.abs(b.kx)<8)b.kx=0;if(Math.abs(b.ky)<8)b.ky=0}
    if(b.stun>0){b.stun-=dt;return}
    const sl=(b.slow&&b.slow.t>0)?(b.slow.t-=dt,b.slow.f):1;
    const TG=(typeof SHM!=='undefined')?SHM.target(b):null,tX=TG?TG.x:hero.x,tY=TG?TG.y:hero.y,tHp=TG?TG.hp:hero.hp;
    const dx=tX-b.x,dy=tY-b.y,d=Math.hypot(dx,dy),safe=TG?TG.safe:(LV.id==='sur'&&(zoneAt(LV,hero.x/TS|0,hero.y/TS|0)||{}).pvp==='safe');
    if(b.tele){b.tele.t+=dt;if(b.tele.t>=b.tele.dur){const t=b.tele;b.tele=null;b.cdE=(b.mob?MOBS[b.mob].cd:1.8)+(t.hide?.2:0);ANIM.strike(b,t);if(b.mob&&MOBS[b.mob].boss&&t.r>=190){VFX.shock(t.x,t.y,t.r*.7,'#ff6a5a',{cr:1});VFX.shake(3.5,.14)}
        if(Math.hypot(hero.x-t.x,hero.y-t.y)<t.r&&hero.inv<=0&&sight(t.x,t.y,hero.x,hero.y)){hurt((10+b.lv*3)*(b.mob?MOBS[b.mob].dmg*(MOBS[b.mob].boss?1:MOB_DMG_K):1)*(b.ev?.65:1)*(b.mob?1-preyK(b.mob,'def'):1),null,true);const a=Math.atan2(hero.y-b.y,hero.x-b.x);hero.vx+=Math.cos(a)*220;hero.vy+=Math.sin(a)*220}
        if(typeof SHM!=='undefined')SHM.teleHit(b,t,(10+b.lv*3)*(b.mob?MOBS[b.mob].dmg*(MOBS[b.mob].boss?1:MOB_DMG_K):1)*(b.ev?.65:1));
        if(!t.hide)rings.push({x:t.x,y:t.y,r:6,mr:t.r,t:0,c:'#ff6a5a',w:4})}return}
    b.cdE-=dt;
    b.sT=(b.sT||0)-dt;if(b.sT<=0){b.sT=.2+Math.random()*.1;b.see=(d>700)?false:sight(b.x,b.y,tX,tY)}
    if(b.aggro&&!b.see&&!b.pl){b.lost=(b.lost||0)+dt;if(b.lost>3.5){b.aggro=0;b.lost=0}}else b.lost=0;
    if(!safe&&((d<((b.mob&&!b.pl&&!b.aggro&&b.lv>hero.lv+12&&hero.lv<18&&!MOBS[b.mob].boss)?170:340)&&b.see)||b.aggro)&&tHp>0&&(!b.pl||b.hostile||b.aggro)){b.aggro=d<620?1:0;
      const M=b.mob?MOBS[b.mob]:null,rg=M&&M.ai==='ranged',want=rg?240:(M?36*M.sc+40:78),spm=M?M.spd:1;
      if(d>want){const sp=(b.hp<b.max*.22?70:105)*spm*sl,nx=b.x+dx/d*sp*dt,ny=b.y+dy/d*sp*dt;if(!blocked(LV,nx,b.y))b.x=nx;if(!blocked(LV,b.x,ny))b.y=ny}
      else if(rg&&d<160){const sp=85*spm,nx=b.x-dx/d*sp*dt,ny=b.y-dy/d*sp*dt;if(!blocked(LV,nx,b.y))b.x=nx;if(!blocked(LV,b.x,ny))b.y=ny}
      if(M&&M.ai==='charger'&&d>150&&d<430&&b.cdE<=0&&!(b.kx||b.ky)){b.kx=dx/d*520;b.ky=dy/d*520;b.cdE=2.2}
      if(b.see&&d<(rg?300:(M?M.reach:112))&&b.cdE<=0){b.n=(b.n||0)+1;
        if(M&&M.boss&&b.n%3===0)b.tele={t:0,dur:1.25,x:b.x,y:b.y,r:200};
        else if(rg)b.tele={t:0,dur:1.0,x:tX,y:tY,r:M.rad};
        else if(M&&M.boss)b.tele={t:0,dur:1,x:b.x+dx/d*38*M.sc,y:b.y+dy/d*38*M.sc,r:M.rad};
        else b.tele={t:0,dur:M&&M.ai==='fast'?.22:.3,hide:1,x:b.x+dx/d*38*(M?M.sc:1),y:b.y+dy/d*38*(M?M.sc:1),r:(M?M.rad:66)+14}}}
    else{b.t+=dt;if(b.t>rnd(1.6,3.4)){b.t=0;const a=Math.random()*6.28,s=Math.random()<.4?0:rnd(20,45);b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s}
      const nx=b.x+b.vx*dt,ny=b.y+b.vy*dt;const sp=b.spw;if(!blocked(LV,nx,ny)&&nx>sp.x0-120&&nx<sp.x1+120&&ny>sp.y0-120&&ny<sp.y1+120){b.x=nx;b.y=ny}else{b.vx*=-1;b.vy*=-1}}
    b.hp=Math.min(b.max,b.hp+dt*(b.aggro?.2:1.2))});
}
function update(dt){
  dt*=VFX.scale();VFX.update(dt);ONL.tick(dt);
  T0+=dt;
  if(fadeDir){fade+=fadeDir*dt*5;if(fadeDir>0&&fade>=1){fade=1;const cb=fadeCb;fadeCb=null;if(cb)cb()}if(fadeDir<0&&fade<=0){fade=0;fadeDir=0}}
  const frozen=fadeDir>0;
  // timers
  ANIM.tick();hero.cdA-=dt;hero.comboT-=dt;hero.inv-=dt;hero.stun-=dt;hero.hurt-=dt;hero.trapCd-=dt;hero.lockT-=dt;hero.dodgeT-=dt;tickFx(dt);hero.clock+=dt;hero.potCd-=dt;stamTick(dt);
  hero.charge=0;
  if(hero.charging){hero.rng={r:atkReach(false),h:false,a:1}}else if(hero.rng){hero.rng.a-=dt*3.2;if(hero.rng.a<=0)hero.rng=null}
  hero.mp=Math.min(hero.mmp,hero.mp+dt*manaRegen());hero.st=Math.min(100,hero.st+(hero.blocking?-9:(hero.dodgeT>0?0:24))*dt);if(hero.blocking&&hero.st<=0){hero.blocking=false;hero.stun=.7}
  if(hero.mount&&LV.under)hero.mount=null;
  hero.combatT=Math.max(0,hero.combatT-dt);if(T0-hero.lastHit<10)hero.combatT=Math.max(hero.combatT,10-(T0-hero.lastHit));
  if((frameNo&15)===0&&foes().some(b=>b.aggro&&Math.hypot(b.x-hero.x,b.y-hero.y)<480))hero.combatT=10;
  if(exitWait){if(hero.combatT>0)exitT=Math.max(exitT,hero.combatT);exitT-=dt;if(Math.ceil(exitT)!==exitShown){exitShown=Math.ceil(exitT);if(exitT>0)toast('🚪 Saliendo en '+exitShown+' s… '+(hero.combatT>0?'estás en combate, aguanta':'no te muevas del peligro')+' (pulsa Salir otra vez para cancelar)',1100)}
    if(exitT<=0){exitWait=false;doExit()}}
  if(T0-hero.lastHit>5&&hero.hp>0)hero.hp=Math.min(hero.mhp,hero.hp+dt*hero.mhp*.015);if((hero.food||0)>0&&hero.hp>0){hero.food-=dt;hero.hp=Math.min(hero.mhp,hero.hp+dt*hero.mhp*.004)}
  // movimiento
  if(!isFinite(hero.vx))hero.vx=0;if(!isFinite(hero.vy))hero.vy=0;if(!isFinite(hero.x)||!isFinite(hero.y)){const st=LV&&LV.start;if(st){hero.x=st.x;hero.y=st.y}}
  if(LV&&!(hero.lockT>0)&&blocked(LV,hero.x,hero.y,hero.h)){hero.stuckT=(hero.stuckT||0)+dt;if(hero.stuckT>1.5){let f=null;for(let r=8;r<=TS*60&&!f;r+=r<TS?8:TS)for(let k=0;k<24&&!f;k++){const an=k/24*6.2832,nx=hero.x+Math.cos(an)*r,ny=hero.y+Math.sin(an)*r;if(!blocked(LV,nx,ny,hero.h))f={x:nx,y:ny}}const st=f||LV.start;if(st){hero.x=st.x;hero.y=st.y;hero.vx=hero.vy=0;clickTo=null;path=[]}hero.stuckT=0}}else hero.stuckT=0;
  let ix=0,iy=0;if(keys['a']||keys['arrowleft'])ix--;if(keys['d']||keys['arrowright'])ix++;if(keys['w']||keys['arrowup'])iy--;if(keys['s']||keys['arrowdown'])iy++;
  if(joyV){ix=joyV[0];iy=joyV[1]}
  if(ix||iy){clickTo=null;path=[]}
  else if(clickTo){const dx=clickTo[0]-hero.x,dy=clickTo[1]-hero.y,m=Math.hypot(dx,dy);if(m<9){if(path.length>1){path.shift();clickTo=path[0]}else{clickTo=null;path=[]}}else{ix=dx/m;iy=dy/m}}
  // modo PC: acercarse y atacar al objetivo fijado
  const tg=hero.target,tgOk=tg&&wild.includes(tg)&&tg.lvl===LV.id;
  if(hero.scheme==='pc'&&tgOk&&!cap&&!ix&&!iy){const dx=tg.x-hero.x,dy=tg.y-hero.y,m=Math.hypot(dx,dy),W0=wMod(),RR=W0.rg?170*W0.r*.85:100;if(m>RR){ix=dx/m;iy=dy/m}else if(hero.cdA<=0&&hero.hp>0&&hero.stun<=0)lightAttack()}
  const tile=LV.t[((hero.y/TS)|0)*LV.w+((hero.x/TS)|0)],slow=SLOWT[tile]||1;
  const maxS=(cap||frozen||hero.stun>0?0:1)*190*slow*raceSt().spd*hero.bf.spd*(hero.hasteT>0?hero.hasteM:1)*(hero.blocking?.5:1)*(hero.mount&&MOUNTS[hero.mount]?MOUNTS[hero.mount].spd:1);
  const m=Math.hypot(ix,iy),kk=Math.min(1,m);
  let tvx=m>.05?ix/m*maxS*kk:0,tvy=m>.05?iy/m*maxS*kk:0;
  if(hero.dodgeT>0){tvx=hero.dvx*(hero.dodgeT/.3);tvy=hero.dvy*(hero.dodgeT/.3)}
  const acc=(hero.dodgeT>0?9000:(m>.05?1800:2800))*dt;
  hero.vx+=Math.max(-acc,Math.min(acc,tvx-hero.vx));hero.vy+=Math.max(-acc,Math.min(acc,tvy-hero.vy));
  const px0=hero.x,py0=hero.y;const spd=Math.hypot(hero.vx,hero.vy);hero.moving=(spd>18||((ix||iy)&&spd>2))&&!cap;
  if(hero.moving){const mx=hero.x+hero.vx*dt,my=hero.y+hero.vy*dt,hh=hero.h,nud=[5,-5,10,-10,16,-16];
    if(!blocked(LV,mx,hero.y,hh))hero.x=mx;else{let okk=false;if(Math.abs(hero.vx)>Math.abs(hero.vy)*.5){for(const d of nud){if(!blocked(LV,mx,hero.y+d,hh)&&!blocked(LV,hero.x,hero.y+d*.5,hh)){hero.x=mx;hero.y+=Math.sign(d)*Math.min(Math.abs(hero.vx)*dt*.9,Math.abs(d));okk=true;break}}}if(!okk){hero.vx=0;if(clickTo&&!path.length)clickTo=null}}
    if(!blocked(LV,hero.x,my,hero.h))hero.y=my;else{let okk=false;if(Math.abs(hero.vy)>Math.abs(hero.vx)*.5){for(const d of nud){if(!blocked(LV,hero.x+d,my,hero.h)&&!blocked(LV,hero.x+d*.5,hero.y,hero.h)){hero.y=my;hero.x+=Math.sign(d)*Math.min(Math.abs(hero.vy)*dt*.9,Math.abs(d));okk=true;break}}}if(!okk){hero.vy=0;if(clickTo&&!path.length)clickTo=null}}
    if(hero.dodgeT<=0&&!(hero.aimT>0&&hero.target&&wild.includes(hero.target))){const ax=Math.abs(hero.vx),ay=Math.abs(hero.vy),horiz=hero.dir==='e'||hero.dir==='w';
      if(ax+ay>1){let cd;if(horiz){if(ay>ax*2.2)cd=hero.vy>0?'s':'n';else cd=hero.vx>0?'e':'w'}else{if(ax>ay*.75)cd=hero.vx>0?'e':'w';else cd=hero.vy>0?'s':'n'}
        /* la cara solo cambia si la nueva direccion se mantiene un instante: evita parpadeos de espaldas/frente al caminar de lado o en diagonal */
        if(cd===hero.dir){hero._cd=null;hero._ct=0}else if(hero._cd===cd){hero._ct+=dt;if(hero._ct>=.16){hero.dir=cd;hero._cd=null;hero._ct=0}}else{hero._cd=cd;hero._ct=0}}}
    hero.phase+=dt*(spd/190)*6.2}
  else{hero.phase=0;if(spd<18){hero.vx=0;hero.vy=0}}
  skullBlock(px0,py0);hero.h=heightAt(LV,hero.x,hero.y);hero.vh+=(hero.h-hero.vh)*Math.min(1,dt*24);
  if(hero.swing>0)hero.swing-=dt;if(hero.aimT>0)hero.aimT-=dt;
  revealTick();pickupTick(dt);bagTick();skullTick(dt);_saveT+=dt;if(_saveT>6){_saveT=0;saveGame()}
  // escaleras / trampas
  const tx=hero.x/TS|0,ty=hero.y/TS|0,sp=LV.sp(tx,ty);
  if(sp&&!frozen){
    if(sp.k==='stairs'&&hero.lockT<=0)takeStairs(sp);
    else if(sp.k==='portal'&&hero.lockT<=0){hero.lockT=2;toast('🌀 La Grieta del Vacío está sellada. Se abre en las Fases 4-5 (jefes y raids).',2600)}
    else if(sp.k==='trap'&&hero.trapCd<=0){const st=trapState(sp,T0);
      if(sp.type==='pit'){hero.trapCd=1;fallPit(sp)}else if(st===2){hero.trapCd=1.1;hurt(sp.type==='fire'?.17*hero.mhp:.12*hero.mhp,sp.type==='fire'?'🔥 ¡Quemadura!':'⚠ ¡Espinas!')}}}
  // puertas y techos
  LV.doors.forEach(d=>{const dist=Math.hypot((d.tx+.5)*TS-hero.x,(d.ty+.5)*TS-hero.y);let tgt=dist<TS*1.9?1:0;if(tgt&&d.b&&d.b.rent&&hero.y>(d.ty+.5)*TS&&!(typeof CASA!=='undefined'&&CASA.owns(d.b.rent))){tgt=0;if(dist<TS*1.4&&performance.now()>(window.__casaT||0)){window.__casaT=performance.now()+4000;toast('🔒 Casa en alquiler: habla con Brisa en la plaza',2200)}}d.open+=(tgt-d.open)*Math.min(1,dt*7);if(Math.abs(d.open-tgt)<.02)d.open=tgt});
  LV.buildings.forEach(b=>{if(b.img){const r=bldRect(b),nx0=b.tx*TS,nx1=(b.tx+b.w)*TS,ny0=b.ty*TS,ny1=(b.ty+b.h)*TS,near=hero.x>nx0&&hero.x<nx1&&hero.y>ny0&&hero.y<ny1;b.ia+=((near?0:1)-b.ia)*Math.min(1,dt*6);if(b.ia<.01)b.ia=0}
  const inside=(tx>=b.tx&&tx<b.tx+b.w&&ty>=b.ty&&ty<b.ty+b.h);b.a+=((inside?0:1)-b.a)*Math.min(1,dt*6);b.wa=b.wa===undefined?1:b.wa;b.wa+=((inside?.28:1)-b.wa)*Math.min(1,dt*6)});
  // cámara
  const zf=(H>W)?Math.max(.62,Math.min(1,W/760)):1;{const qz=Math.max(.25/DPR,Math.round(Math.max(IS_TOUCH?.46:0,cam.tz*zf)*DPR*4)/4/DPR);cam.z+=(qz-cam.z)*Math.min(1,dt*7);if(Math.abs(qz-cam.z)<.003)cam.z=qz};
  const ttx=hero.x,tty=hero.y-hero.vh*ELEV-H*.1/cam.z;cam.x+=(ttx-cam.x)*Math.min(1,dt*6);cam.y+=(tty-cam.y)*Math.min(1,dt*6);
  const hw=W/2/cam.z,hh2=H/2/cam.z,WPX=LV.w*TS,HPX=LV.h*TS;
  cam.x=WPX<hw*2?WPX/2:Math.max(hw,Math.min(WPX-hw,cam.x));cam.y=HPX<hh2*2?HPX/2:Math.max(hh2,Math.min(HPX-hh2,cam.y));
  // zona
  const z=zoneAt(LV,tx,ty);if(z&&z.n!==zoneName){zoneName=z.n;showZone(z);if(z.pvp==='safe'&&LV.id==='sur'&&z.x1-z.x0>40)try{revealRect(LV,z.x0,z.y0,z.x1,z.y1)}catch(e){}}
  {const nz=LV.id==='sur'&&z&&(z.n==='Glaciar del Norte'||z.n==='Aldea Escarcha'||z.n==='Muelle de Aldea Escarcha')?1:0;snowK+=(nz-snowK)*Math.min(1,dt*1.2)}
  // enemigos, npcs
  if(!frozen){if(typeof SHM!=='undefined')SHM.tick(dt);updateEnemies(dt)}
  if(hero.target&&(!wild.includes(hero.target)||hero.target.lvl!==LV.id))hero.target=null;
  LV.npcs.forEach(n=>{if(n.amb){if(Math.abs(n.x-hero.x)>1400||Math.abs(n.y-hero.y)>1400)return;n.t=(n.t||0)+dt;n.ph=n.ph||0;
    if(!n.tx||Math.hypot(n.tx-n.x,n.ty-n.y)<10||n.t>14){const w=n.pts[(Math.random()*n.pts.length)|0];n.tx=w[0]+rnd(-24,24);n.ty=w[1]+rnd(-16,16);n.t=0;n.wait=Math.random()<.4?rnd(1.5,4.5):0}
    n.cool=Math.max(0,(n.cool||0)-dt);if(n.sayT>0)n.sayT-=dt;
    if(!(n.sayT>0)&&n.cool<=0&&Math.hypot(n.x-hero.x,n.y-hero.y)<110){const P=n.n==='Mercader'?AMB_V:AMB_N;n.say=P[(Math.random()*P.length)|0];n.sayT=3.6;n.cool=22+Math.random()*20}
    if(n.wait>0){n.wait-=dt;n.mv=false;n.ph=0;return}
    const dx=n.tx-n.x,dy=n.ty-n.y,mm=Math.hypot(dx,dy)||1,s=34,mx=n.x+dx/mm*s*dt,my=n.y+dy/mm*s*dt;n.mv=true;let bl=0;if(!blocked(LV,mx,n.y))n.x=mx;else bl=1;if(!blocked(LV,n.x,my))n.y=my;else bl=1;if(bl)n.tx=0;n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n');n.ph+=dt*5;return}
  n.t=(n.t||0)+dt;n.ph=n.ph||0;if(!n.tx||n.t>rnd(2.5,5)){n.t=0;n.tx=n.home[0]+rnd(-50,50);n.ty=n.home[1]+rnd(-20,24);n.idle=Math.random()<.45}
    const dx=n.tx-n.x,dy=n.ty-n.y,mm=Math.hypot(dx,dy);n.mv=!n.idle&&mm>6;if(n.mv){const s=42,mx=n.x+dx/mm*s*dt,my=n.y+dy/mm*s*dt;if(!blocked(LV,mx,n.y))n.x=mx;else n.idle=true;if(!blocked(LV,n.x,my))n.y=my;else n.idle=true;n.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n');n.ph+=dt*5}else n.ph=0});
  if(team.length){const p=team[0];p.x=p.x===undefined?hero.x-30:p.x;p.y=p.y===undefined?hero.y:p.y;const dx=hero.x-30-p.x,dy=hero.y+8-p.y,d=Math.hypot(dx,dy);if(d>400){p.x=hero.x-30;p.y=hero.y}else if(d>40){p.x+=dx*Math.min(1,dt*3);p.y+=dy*Math.min(1,dt*3)}p.b=(p.b||0)+dt*6}
  updateCap(dt);plazaFx(dt);
  const S=SETS[hero.set];
  if(S.aura&&Math.random()<.5){parts.push({x:hero.x+rnd(-18,18),y:hero.y-hero.vh*ELEV-rnd(0,20),vx:rnd(-12,12),vy:-rnd(30,70),l:rnd(.6,1.2),c:S.aura,s:rnd(2,4),g:-20,add:1})}
  /* aura natural de cada raza: motitas suaves alrededor de los pies (no tapan al personaje) */
  if(Math.random()<Math.min(1,dt*24)){const RC={human:['#ffe08a','#fff3c4'],elf:['#9dffb0','#d6ffa8'],darkelf:['#b07cff','#7a5cff'],dwarf:['#ffb04a','#e8e0d0'],beast:['#d9a066','#ffd9a0'],orc:['#ff6a4a','#9be05a'],undead:['#7dffb0','#bfe8ff'],demon:['#ff5a3a','#ffb04a']}[hero.race];
    if(RC){const a=Math.random()*6.283,rr=rnd(19,30);parts.push({x:hero.x+Math.cos(a)*rr,y:hero.y-2+Math.sin(a)*rr*.32,vx:-Math.sin(a)*14,vy:-rnd(16,38),l:rnd(.8,1.5),c:RC[Math.random()<.6?0:1],s:Math.random()<.3?3:2,g:-6,add:1,am:.7})}}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];if(p.h){p.ht=(p.ht||0)+dt;if(p.ht>.35){const dx=hero.x-p.x,dy=hero.y-28-p.y,d=Math.hypot(dx,dy)||1,sp=240+(p.ht-.35)*900,k=Math.min(1,dt*9);p.vx+=(dx/d*sp-p.vx)*k;p.vy+=(dy/d*sp-p.vy)*k;if(d<16)p.l=0}else{p.vx*=.96;p.vy*=.96}}p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g||0)*dt;if(p.l<=0)parts.splice(i,1)}
  for(let i=floaters.length-1;i>=0;i--){floaters[i].t+=dt;if(floaters[i].t>1.2)floaters.splice(i,1)}
  for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.t+=dt;if(r.t>.4)rings.splice(i,1)}
  if(toastT&&performance.now()>toastT){$('#toast').style.display='none';toastT=0}
  uiTick+=dt;if(uiTick>(IS_TOUCH?.25:.1)){uiTick=0;uiRefresh()}
}
let uiTick=0,miniT=0;
function showZone(z){const e=$('#zone');e.innerHTML='<span>'+z.ic+'</span> <b>'+z.n+'</b> <small>'+z.lv+'</small>';e.className='card show '+z.pvp;clearTimeout(showZone.t);showZone.t=setTimeout(()=>e.classList.remove('show'),3400)}
function uiRefresh(){
  const near=foes().map(b=>({b,d:Math.hypot(b.x-hero.x,b.y-hero.y)})).filter(o=>o.d<700).sort((a,b)=>a.d-b.d).slice(0,5);
  const sig=near.map(o=>(o.b.mob||o.b.sp)+o.b.lv+Math.round(o.b.hp/o.b.max*50)+(hero.target===o.b?'T':'')).join('|');const bl=$('#bl');if(sig!==uiRefresh.sig){uiRefresh.sig=sig;bl.innerHTML='';if(!near.length)bl.innerHTML='<div style="opacity:.55">Nada cerca…</div>';
  near.forEach(o=>{const b=o.b,d=document.createElement('div');if(hero.target===b)d.style.background='rgba(216,154,43,.25)';d.style.cursor='pointer';d.onclick=()=>hero.target=b;
    const c=mk(22,22);c.getContext('2d').drawImage(bIcon(b),0,0);d.appendChild(c);
    d.insertAdjacentHTML('beforeend','<div class="n">'+bName(b)+(b.shiny?'✨':'')+' <span style="opacity:.6">Nv'+b.lv+'</span><div class="bar" style="margin-top:2px"><i style="width:'+Math.round(b.hp/b.max*100)+'%;background:'+(b.hp/b.max>.5?'#4cd07a':b.hp/b.max>.25?'#e8c04a':'#e0554e')+'"></i></div></div>');bl.appendChild(d)})}
  const t=hero.target,tgE=$('#target');
  if(t&&wild.includes(t)&&t.lvl===LV.id){tgE.style.display='block';tgE.innerHTML=(MOB_ART[t.mob]?'<img src="img/mobs/'+MOB_ART[t.mob]+'.png" width="46" height="46" alt="" style="float:left;margin:0 6px 2px 0;object-fit:contain">':'')+'<b>'+bName(t)+(t.shiny?' ✨':'')+'</b> · Nv '+t.lv+'<div class="bar"><i style="width:'+Math.round(t.hp/t.max*100)+'%;background:#e0554e"></i></div>'+(t.mob&&!MOBS[t.mob].tame?'':'<div style="font-size:11px;opacity:.85;margin-top:3px">Captura: <b>'+Math.round(chance(t)*100)+'%</b> '+(chance(t)<.4?'(bájale la vida)':'')+'</div>')}else tgE.style.display='none';
  $('#hp').style.width=Math.round(hero.hp/hero.mhp*100)+'%';
  $('#hpn').textContent=Math.ceil(hero.hp)+'/'+hero.mhp;$('#bn').textContent=team.length;
  {const sg=hero.race+'|'+hero.lv+'|'+hero.page+'|'+ensureBar().join(',')+'|'+(hero.newSk?1:0);if(sg!==_hsig){_hsig=sg;paintHot()}}
  for(let j=0;j<3;j++){const s=slotSkill(j),h=s?Math.round(Math.max(0,Math.min(1,(hero.cds[s.id]||0)/s.cd))*100)+'%':'100%',low=!s||hero.mp<s.mp;

    hotEl[j].firstElementChild.style.height=h;skBtn[j].firstElementChild.style.height=h;hotEl[j].classList.toggle('dis',low);skBtn[j].classList.toggle('dis',low)}
  const ur=hero.ult>=100;hotEl[4].firstElementChild.style.height=ur?'0%':'100%';hotEl[4].classList.toggle('rdy',ur);$('#bUlt').classList.toggle('rdy',ur);
  $('#mp').style.width=Math.round(hero.mp/hero.mmp*100)+'%';$('#mpn').textContent=Math.floor(hero.mp);
  $('#ultf').style.width=Math.round(hero.ult)+'%';
  atkBtn.style.setProperty('--ch',Math.round(hero.charge*360)+'deg');
  rpgHud();
}

/* ---------- dibujo ---------- */
const FR={s:0,n:2,e:4,w:4};
/* ciclo de caminata: apoyo-paso-apoyo-paso(espejo) para que las piernas alternen */
function stepOf(dir,phase,mv){if(!mv)return {f:0,m:false};const i=Math.floor(phase)&3;return {f:i&1,m:i===3&&(dir==='s'||dir==='n')}}
function swayFx(x,y,ph,mv){if(!mv)return;ctx.translate(x,y);ctx.rotate(Math.sin(ph*Math.PI/2)*.03);ctx.scale(1+Math.abs(Math.sin(ph*Math.PI))*.015,1.01-Math.abs(Math.sin(ph*Math.PI))*.035);ctx.translate(-x,-y)}
function drawStrip(src,frame,x,y,sc,flip,alpha){const im=IMG(src);if(!ok(im))return;
  const w=132*sc,h=160*sc;ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(flip){ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(im,frame*132,0,132,160,-w/2,y-h,w,h)}else ctx.drawImage(im,frame*132,0,132,160,x-w/2,y-h,w,h);ctx.restore()}
const SETN=['novato','hierro','vacio','dragon'];
/* cada NPC tiene su propia ropa y colores (piel, pelo, camisa, pantalón, botas) sacados de su nombre: nunca se repiten y los NPC nuevos se ven distintos solos. Se puede fijar uno a mano con n.look={skin,hair,top,legs,boots} */
const EMPTYEQ={head:0,chest:0,legs:0,boots:0,weapon:0,shield:0,ring:0,amulet:0};
function npcLook(n){if(n._lk)return n._lk;if(n.look)return n._lk=Object.assign(defLook(),n.look);
  const nm=String(n.n||'').split(' · ')[0],mix=(m)=>{let h=2166136261>>>0;for(let i=0;i<nm.length;i++){h^=nm.charCodeAt(i);h=Math.imul(h,16777619)>>>0}h^=m;h=Math.imul(h^(h>>>15),2246822519)>>>0;h=Math.imul(h^(h>>>13),3266489917)>>>0;return (h^(h>>>16))>>>0};
  const key=n.k,human=/^(human|elf|darkelf|dwarf)_/.test(key),C=LOOK_COLS.length;
  const TOPS=[1,5,1,5,0],LEGS=[0,1,0],top=TOPS[mix(3)%TOPS.length];let legs=LEGS[mix(5)%LEGS.length];if(legs===top)legs=legs===0?1:0;
  /* NPC: ropa apagada (marrones/grises) para que los colores de los jugadores resalten */
  return n._lk=Object.assign(defLook(),{skin:human?[0,1,2,3,4][mix(1)%5]:0,hair:LOOK_HAIR[key]?mix(2)%6:-1,top,legs,boots:mix(7)%2===0?-1:0})}
function drawChar(key,setI,dir,phase,x,y,sc,mv,alpha){
  const stepF=mv?(Math.floor(phase)%2):0,bob=mv?Math.abs(Math.sin(phase*Math.PI))*3:Math.sin(performance.now()/500+x)*.8,base=FR[dir]+stepF;
  shadowE(ctx,x,y+1,26*sc*.56*1.3,8*sc*.56*1.2,.28);
  ctx.save();swayFx(x,y,phase,mv);drawStrip('a/chars/'+key+'_'+SETN[setI]+'.webp',base,x,y-bob,.56*sc,dir==='w',alpha);ctx.restore()}
function drawHeroChar(key,eq,dir,phase,x,y,sc,mv,alpha,look){
  const st=composeStrip(key,eq,look);if(!st)return;
  const so=stepOf(dir,phase,mv),stepF=so.f,bob=mv?Math.abs(Math.sin(phase*Math.PI))*2.4:Math.sin(performance.now()/500+x)*.8,fr=FR[dir]+stepF;
  shadowE(ctx,x,y+1,26*sc*.56*1.3,8*sc*.56*1.2,.28);
  const w=132*.56*sc,h=160*.56*sc,flp=dir==='w'||so.m,bi=(mv&&MESH.n<16&&bodyInfoCache[key])?bodyInfoCache[key][fr]:null;ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';if(!bi)swayFx(x,y,phase,mv);
  if(flp){ctx.translate(x,0);ctx.scale(-1,1)}
  if(bi){const ls=Math.sin(phase*Math.PI),dx=dir==='e'?1:dir==='w'?-1:0,side=dx!==0;
    MESH.draw(ctx,st,fr*132,MESH.boxOf(st,fr),flp?-w/2:x-w/2,y-bob-h,.56*sc,MESH.field(bi,{ls,lift:.035,stride:side?.05:.015,armL:ls*.2,armR:ls*.2,lean:dx*.022,headL:-dx*.015*Math.abs(ls)},flp),5,9)}
  else ctx.drawImage(st,fr*132,0,132,160,flp?-w/2:x-w/2,y-bob-h,w,h);ctx.restore()}
const flashC=mk(132,160);
function mobH(b){const m=MOBS[b.mob],st=mobStrip(b.mob);return 160*.56*(st&&!st.real?m.prov.sc:m.sc)*.92}
let exitWait=false,exitT=0,exitShown=-1;
function tryExit(){
  if(exitWait){exitWait=false;toast('Salida cancelada',1200);return}
  const need=Math.max(hero.combatT,hero.skull?15:0);
  if(need<=0){doExit();return}
  exitWait=true;exitT=need;exitShown=-1;toast('🚪 No puedes salir en combate ni con calavera: espera '+Math.ceil(need)+' s. Si cierras la pestaña igual, tu personaje se queda en el juego y puede morir',4200)}
function doExit(){window.__exited=true;hero.combatT=0;try{saveGame()}catch(e){}try{ONL.leave()}catch(e){}
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#05070bf2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:#fff;font:600 18px system-ui;text-align:center;padding:20px';
  d.innerHTML='<div style="font-size:42px">🚪</div><div>Sesión guardada. ¡Hasta pronto!</div><div style="font:400 13px system-ui;opacity:.7">Puedes cerrar esta pestaña.</div><button style="padding:12px 22px;border-radius:12px;border:0;background:#ffd24a;font:700 15px system-ui" onclick="location.reload()">Volver al juego</button>';document.body.appendChild(d)}
function toggleMount(){
  if(hero.mount){const i=hero.mounts.indexOf(hero.mount);if(hero.mounts.length>1&&i>=0&&i+1<hero.mounts.length){hero.mount=hero.mounts[i+1];toast('🐾 Montura: '+MOUNTS[hero.mount].n+' (+'+Math.round((MOUNTS[hero.mount].spd-1)*100)+'% velocidad)',1800);return}hero.mount=null;toast('Desmontaste',900);return}
  if(!hero.mounts.length){toast('Todavía no tienes montura… dicen que alguien en lo profundo del Bosque Antiguo sabe de lobos blancos',3200);return}
  if(hero.combatT>0||T0-hero.lastHit<5){toast('No puedes montar en combate',1400);return}
  if(LV.under){toast('No puedes montar bajo tierra',1400);return}
  hero.mount=hero.mounts[0];toast('🐺 Montas al '+MOUNTS[hero.mount].n+' (+'+Math.round((MOUNTS[hero.mount].spd-1)*100)+'% velocidad). Atacar o recibir daño te desmonta',3000)}
function syncMountBtn(){const b=$('#bMt');if(b)b.style.display=hero.mounts.length?'':'none'}
function drawMount(id,x,y,dir,phase,mv){const M=MOUNTS[id],st=M&&mobStrip(M.mob);if(!st)return;const m=MOBS[M.mob],s=.56*(st.real?m.sc:m.prov.sc)*M.sc,w=132*s,h=160*s,so=stepOf(dir,phase,mv),fr=FR[dir]+so.f,bob=mv?Math.abs(Math.sin(phase*Math.PI))*3:Math.sin(T0*2)*.8;
  shadowE(ctx,x,y+1,34*s*1.4,10*s*1.2,.3);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(dir==='w'||so.m){ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(st.im,fr*132,0,132,160,-w/2,y-bob-h,w,h)}else ctx.drawImage(st.im,fr*132,0,132,160,x-w/2,y-bob-h,w,h);ctx.restore()}
/* animación real (cuadros dibujados) de monstruos: a/mobanim/<id>.webp = 6 columnas x 2 filas (arriba caminar, abajo ataque), mirando a la derecha */
const MANIM={};
/*MANIM-START*/
MANIM.lobo_nieve={cw:88,ch:112,k:.86};MANIM.lobo_ventisca={cw:88,ch:112,k:1.08};
MANIM.rata_gigante={cw:59,ch:37,k:1};MANIM.cocodrilo={cw:112,ch:92,k:1};MANIM.oso_polar={cw:106,ch:103,k:1};MANIM.ahogado={cw:93,ch:87,k:1};MANIM.duende_hielo={cw:75,ch:67,k:1};MANIM.trasgo={cw:94,ch:89,k:1};
MANIM.arana_bosque={cw:75,ch:56,k:1};MANIM.ghoul={cw:102,ch:101,k:1};MANIM.bruja_cienaga={cw:94,ch:91,k:1};MANIM.cangrejo={cw:69,ch:56,k:1};MANIM.pirata_muerto={cw:108,ch:100,k:1};MANIM.yeti={cw:122,ch:127,k:1};MANIM.golem_hielo={cw:128,ch:119,k:1};MANIM.gargola={cw:89,ch:84,k:1};MANIM.troll={cw:122,ch:125,k:1};MANIM.cria_arana={cw:41,ch:31,k:1};MANIM.arana_tejedora={cw:86,ch:64,k:1};
MANIM.momia={cw:76,ch:92,k:1};MANIM.escorpion={cw:94,ch:71,k:1};MANIM.chacal={cw:73,ch:58,k:1};MANIM.diablillo={cw:78,ch:60,k:1};MANIM.elemental_lava={cw:123,ch:111,k:1};MANIM.esqueleto={cw:87,ch:94,k:1};MANIM.cultista={cw:98,ch:94,k:1};MANIM.golem_cristal={cw:122,ch:113,k:1};MANIM.sirena_corrupta={cw:98,ch:86,k:1};MANIM.guardian_coral={cw:101,ch:91,k:1};MANIM.anguila_electrica={cw:108,ch:101,k:1};MANIM.caballero_oscuro={cw:105,ch:100,k:1};
MANIM.inquisidor={cw:109,ch:102,k:1};MANIM.perro_infernal={cw:80,ch:54,k:1};MANIM.acechador_vacio={cw:105,ch:93,k:1};
MANIM.centinela_vacio={cw:118,ch:110,k:1};MANIM.vidente_vacio={cw:111,ch:92,k:1};MANIM.esqueleto_gigante={cw:121,ch:127,k:1};MANIM.planidera={cw:91,ch:88,k:1};MANIM.sabueso_osario={cw:76,ch:58,k:1};MANIM.guardian_escarcha={cw:111,ch:110,k:1};
MANIM.hechicero_glacial={cw:110,ch:91,k:1};MANIM.coloso_magma={cw:124,ch:130,k:1};MANIM.salamandra_ardiente={cw:95,ch:62,k:1};MANIM.invocador_brasas={cw:112,ch:104,k:1};MANIM.guardian_titan={cw:128,ch:123,k:1};MANIM.serafin_caido={cw:115,ch:112,k:1};
MANIM.bestia_primordial={cw:128,ch:110,k:1};MANIM.pantera_selva={cw:83,ch:60,k:1};MANIM.gorila_esmeralda={cw:109,ch:116,k:1};
MANIM.chaman_selva={cw:100,ch:92,k:1};MANIM.bucanero_maldito={cw:96,ch:99,k:1};MANIM.guardian_ruinas={cw:118,ch:125,k:1};
MANIM.capitan_naufrago={cw:152,ch:150,k:1};MANIM.carcelero={cw:176,ch:164,k:1};MANIM.emperatriz_escarcha={cw:171,ch:166,k:1};MANIM.faraon={cw:156,ch:141,k:1};MANIM.heraldo_vacio={cw:186,ch:170,k:1};MANIM.kraken_menor={cw:182,ch:153,k:1};MANIM.morgath={cw:200,ch:201,k:1};MANIM.reina_arana={cw:201,ch:191,k:1};MANIM.rey_hielo={cw:162,ch:151,k:1};
MANIM.rey_huesos={cw:203,ch:193,k:1};MANIM.rey_lich={cw:179,ch:174,k:1};MANIM.senor_magma={cw:220,ch:208,k:1};
MANIM.senor_nucleo={cw:198,ch:204,k:1};MANIM.titan_cristal={cw:188,ch:182,k:1};MANIM.titan={cw:237,ch:225,k:1};
MANIM.barbaverde={cw:145,ch:136,k:1};MANIM.cangrejo_gigante={cw:90,ch:75,k:1};MANIM.cangrejo_rey={cw:158,ch:124,k:1};MANIM.capitan_espectral={cw:135,ch:86,k:1};MANIM.coloso_cristal={cw:69,ch:83,k:1};MANIM.coloso_lava={cw:148,ch:136,k:1};MANIM.contrabandista={cw:73,ch:70,k:1};MANIM.diablillo_fuego={cw:77,ch:66,k:1};MANIM.elemental_magma={cw:89,ch:88,k:1};MANIM.espectro_escarcha={cw:50,ch:62,k:1};MANIM.golem_obsidiana={cw:68,ch:88,k:1};MANIM.lobo_artico={cw:74,ch:52,k:1};MANIM.oso_escarcha={cw:106,ch:93,k:1};MANIM.pirata_esqueleto={cw:75,ch:73,k:1};MANIM.reina_ventisca={cw:187,ch:125,k:1};MANIM.salamandra_ceniza={cw:74,ch:49,k:1};MANIM.sirena_maldita={cw:60,ch:56,k:1};MANIM.titan_ceniza={cw:121,ch:153,k:1};MANIM.yeti_alfa={cw:117,ch:136,k:1};MANIM.yeti_ventisca={cw:112,ch:104,k:1};MANIM.venado_bravo={cw:90,ch:84,k:1};
/*MANIM-END*/
/* vistas de frente / de espalda de monstruos de pie: a/mobs/fb/<id>_f|b.webp (alto = 2x el del cuadro lateral); [alto lateral, margen inferior] */
const MVIEW={"ahogado":[84,1],"bruja_cienaga":[85,0],"bucanero_maldito":[92,0],"caballero_oscuro":[96,0],"capitan_naufrago":[140,3],"carcelero":[140,0],"centinela_vacio":[110,0],"chaman_selva":[89,0],"coloso_magma":[121,3],"cultista":[84,0],"diablillo":[57,1],"duende_hielo":[64,1],"elemental_lava":[110,0],"emperatriz_escarcha":[160,1],"esqueleto":[85,0],"esqueleto_gigante":[119,0],"faraon":[140,1],"gargola":[74,1],"ghoul":[85,0],"golem_cristal":[109,0],"golem_hielo":[108,0],"gorila_esmeralda":[96,0],"guardian_coral":[91,0],"guardian_escarcha":[100,1],"guardian_ruinas":[112,5],"guardian_titan":[107,2],"hechicero_glacial":[90,1],"heraldo_vacio":[170,0],"inquisidor":[88,0],"invocador_brasas":[91,0],"momia":[84,1],"morgath":[190,0],"pirata_muerto":[90,1],"planidera":[88,0],"rey_hielo":[150,1],"rey_huesos":[180,1],"rey_lich":[161,3],"senor_magma":[179,5],"senor_nucleo":[200,4],"serafin_caido":[101,0],"titan":[220,0],"titan_cristal":[180,0],"trasgo":[71,0],"troll":[109,0],"vidente_vacio":[92,0],"yeti":[111,1]};
const MVIMG={};function mvImg(id,v){const k=id+v;let i=MVIMG[k];if(!i){i=new Image();i.src='a/mobs/fb/'+id+'_'+v+'.webp?v='+(window.BUILD||'');MVIMG[k]=i}return i.complete&&i.naturalWidth>0?i:null}
const MANIMG={};function manimImg(id){let i=MANIMG[id];if(!i){i=new Image();i.src='a/mobanim/'+id+'.webp?v='+(window.BUILD||'');MANIMG[id]=i}return i.complete&&i.naturalWidth>0?i:null}

const flashM=document.createElement('canvas');flashM.width=160;flashM.height=160;
function manimFrame(b,MA){const A=b.an;
  if(A&&A.k==='strike'){const u=Math.min(.999,Math.max(0,(T0-A.t0)/A.d));return{r:1,c:Math.floor(u*6)}}
  if(b.tele){const k=Math.min(1,Math.max(0,b.tele.t/b.tele.dur));return{r:1,c:k<.5?0:1}}
  if(A&&A.k==='hit')return{r:0,c:2};
  if(b.mv)return{r:0,c:Math.floor((b.ph||0)*1.6)%6};
  return{r:0,c:Math.floor(T0*2.2+(b.bob||0))%6===0?1:0}}
const MANIMV={};
/*MANIMV-START*/MANIMV.barbaverde={b:{cw:100,ch:135,k:1},f:{cw:89,ch:140,k:1}};MANIMV.cangrejo_rey={b:{cw:185,ch:169,k:0.82},f:{cw:162,ch:150,k:0.82}};MANIMV.coloso_cristal={b:{cw:89,ch:93,k:1},f:{cw:68,ch:92,k:1}};MANIMV.coloso_lava={b:{cw:103,ch:143,k:1},f:{cw:114,ch:155,k:1}};MANIMV.elemental_magma={b:{cw:73,ch:88,k:1},f:{cw:70,ch:91,k:1}};MANIMV.golem_obsidiana={b:{cw:79,ch:105,k:1},f:{cw:84,ch:109,k:1}};MANIMV.oso_escarcha={b:{cw:72,ch:82,k:1},f:{cw:64,ch:78,k:1}};MANIMV.reina_ventisca={b:{cw:153,ch:135,k:1},f:{cw:85,ch:133,k:1}};MANIMV.titan_ceniza={b:{cw:140,ch:164,k:1},f:{cw:130,ch:159,k:1}};MANIMV.yeti_alfa={b:{cw:124,ch:156,k:1},f:{cw:135,ch:156,k:1}};MANIMV.yeti_ventisca={b:{cw:82,ch:104,k:1},f:{cw:75,ch:107,k:1}};/*MANIMV-END*/
function drawMobAnim(b,m,MA,im,P,alp){const V=MANIMV[b.mob];
  if(V){const A=b.an;let vd=null;
    if(A&&A.k==='strike'){if(Math.abs(A.ay)*1.33>Math.abs(A.ax))vd=A.ay>0?'f':'b'}
    else if(!(A&&A.k==='hit')&&b.mv&&b.vd)vd=b.vd;
    if(vd&&V[vd]){const vi=manimImg(b.mob+'_'+vd);if(vi){drawMobAnim0(b,m,V[vd],vi,P,alp,1);return}}}
  drawMobAnim0(b,m,MA,im,P,alp,0)}
function drawMobAnim0(b,m,MA,im,P,alp,vert){
  const s=MA.k,w=MA.cw*s,h=MA.ch*s;
  {const MV=!vert&&MVIEW[b.mob];if(MV&&b.vd&&b.mv&&!b.tele&&!(b.an&&(b.an.k==='strike'||b.an.k==='hit'))){const vi=mvImg(b.mob,b.vd);if(vi){
    const hh=MV[0]*s,ww=vi.naturalWidth/2*(hh/(vi.naturalHeight/2))/1,bob=Math.abs(Math.sin(b.ph*Math.PI))*1.5,by=b.y+3*s-MV[1]*s-bob,sw=Math.sin(b.ph*Math.PI*2)*.035;
    shadowE(ctx,b.x+P.dx*.6,b.y+1,w*.36*(1-P.up*.01),w*.1,.28*(alp===undefined?1:alp));
    ctx.save();if(alp!==undefined)ctx.globalAlpha=alp;ctx.imageSmoothingEnabled=false;
    ctx.translate(b.x+P.dx,b.y+P.dy-P.up);ctx.rotate(P.rot);ctx.scale(P.sx,P.sy);ctx.translate(-b.x,-b.y);
    ctx.translate(b.x,by);ctx.rotate(sw);ctx.scale(1,1+Math.abs(Math.sin(b.ph*Math.PI))*.02);
    ctx.drawImage(vi,-ww/2,-hh,ww,hh);
    if(b.flash>0){ctx.globalCompositeOperation='source-atop';ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-ww/2,-hh,ww,hh);ctx.globalCompositeOperation='source-over'}
    ctx.restore();return}}}
  if(b.dir==='e')b.fx=1;else if(b.dir==='w')b.fx=-1;else if(!b.fx)b.fx=hero.x>=b.x?1:-1;
  if(b.an&&b.an.k==='strike'&&Math.abs(b.an.ax)>.3)b.fx=b.an.ax>0?1:-1;
  const fr=manimFrame(b,MA),sx=fr.c*MA.cw,sy=fr.r*MA.ch,flp=!vert&&b.fx<0,bob=b.mv?Math.abs(Math.sin(b.ph*Math.PI))*1.5:0;
  shadowE(ctx,b.x+P.dx*.6,b.y+1,w*.36*(1-P.up*.01),w*.1,.28*(alp===undefined?1:alp));
  ctx.save();if(alp!==undefined)ctx.globalAlpha=alp;ctx.imageSmoothingEnabled=false;
  ctx.translate(b.x+P.dx,b.y+P.dy-P.up);ctx.rotate(P.rot);ctx.scale(P.sx,P.sy);ctx.translate(-b.x,-b.y);
  let src=im,qx=sx,qy=sy;
  if(b.flash>0){const g=flashM.getContext('2d');g.clearRect(0,0,160,160);g.drawImage(im,sx,sy,MA.cw,MA.ch,0,0,MA.cw,MA.ch);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,0,MA.cw,MA.ch);g.globalCompositeOperation='source-over';src=flashM;qx=0;qy=0}
  if(flp){ctx.translate(b.x,0);ctx.scale(-1,1);ctx.drawImage(src,qx,qy,MA.cw,MA.ch,-w/2,b.y+3*s-bob-h,w,h)}
  else ctx.drawImage(src,qx,qy,MA.cw,MA.ch,b.x-w/2,b.y+3*s-bob-h,w,h);
  ctx.restore()}
/* cadáver del monstruo: tumbado, se pudre y queda en huesos antes de desaparecer */
function drawBody(d){const age=T0-d.born,hz=heightAt(LV,d.x,d.y)*ELEV,B=d.boss?1.7:1;ctx.save();ctx.translate(0,-hz);
  if(age<600){const rot=age<300;
    ctx.fillStyle=rot?'rgba(110,20,24,.5)':'rgba(60,50,20,.45)';ctx.beginPath();ctx.ellipse(d.x,d.y+3,30*B,10*B,0,0,7);ctx.fill();
    drawMob(d.o,0,{dx:0,dy:0,up:0,rot:d.sg*1.5,sx:1.1,sy:.86,alpha:1},rot?1:.78);
    if(!rot){ctx.fillStyle='rgba(120,140,70,.22)';ctx.beginPath();ctx.ellipse(d.x,d.y-6,26*B,10*B,0,0,7);ctx.fill();ctx.fillStyle='#222';for(let k=0;k<3;k++){const a=T0*3+k*2.1+d.seed;ctx.fillRect(d.x+Math.cos(a)*(14+k*3)*B,d.y-16*B+Math.sin(a*1.3)*7,1.6,1.6)}}}
  else{const s=B;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(d.x,d.y+2,22*s,7*s,0,0,7);ctx.fill();
    ctx.strokeStyle='#e4dcc6';ctx.lineWidth=2.4*s;ctx.lineCap='round';for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(d.x+k*6*s,d.y-6*s);ctx.quadraticCurveTo(d.x+k*7*s,d.y-13*s,d.x+k*4*s,d.y-4*s);ctx.stroke()}
    ctx.beginPath();ctx.moveTo(d.x-16*s,d.y-5*s);ctx.lineTo(d.x+16*s,d.y-5*s);ctx.stroke();
    ctx.fillStyle='#e8e2d2';ctx.beginPath();ctx.arc(d.x+d.sg*20*s,d.y-8*s,5.5*s,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(d.x+d.sg*19*s-3,d.y-10*s,2,2);ctx.fillRect(d.x+d.sg*19*s+1,d.y-10*s,2,2)}
  ctx.restore()}
function drawMob(b,wr,PP,alp){const m=MOBS[b.mob],st=mobStrip(b.mob);if(!st)return;const P=PP||ANIM.mobPose(b);
  {const MA=MANIM[b.mob],mi=MA&&manimImg(b.mob);if(mi){drawMobAnim(b,m,MA,mi,P,alp);return}}
  const s=.56*(st.real?m.sc:m.prov.sc),w=132*s,h=160*s,so=stepOf(b.dir||'s',b.ph,b.mv),fr=FR[b.dir||'s']+so.f,bob=b.mv?Math.abs(Math.sin(b.ph*Math.PI))*2:Math.sin(T0*2+b.bob)*.7;
  shadowE(ctx,b.x+P.dx*.6,b.y+1,26*s*1.4*(1-P.up*.01),8*s*1.2,.28*(alp===undefined?1:alp));ctx.save();if(alp!==undefined)ctx.globalAlpha=alp;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';swayFx(b.x,b.y,b.ph,b.mv);
  ctx.translate(b.x+P.dx,b.y+P.dy-P.up);ctx.rotate(P.rot);ctx.scale(P.sx,P.sy);ctx.translate(-b.x,-b.y);
  let src=st.im,sx=fr*132;
  if(b.flash>0){const g=flashC.getContext('2d');g.clearRect(0,0,132,160);g.drawImage(st.im,sx,0,132,160,0,0,132,160);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,0,132,160);g.globalCompositeOperation='source-over';src=flashC;sx=0}
  if(wr){ctx.translate(b.x,b.y);ctx.rotate(Math.sin(wr*18)*.12);ctx.translate(-b.x,-b.y)}
  const flp=b.dir==='w'||so.m,wp=PP===undefined&&MESH.n<16?ANIM.mobWarp(b,P):null;
  if(wp){const box=MESH.boxOf(st.im,fr),f=MESH.field(box,wp,flp),big=h>150;if(flp){ctx.translate(b.x,0);ctx.scale(-1,1)}
    MESH.draw(ctx,src,sx,box,flp?-w/2:b.x-w/2,b.y-bob-h,s,f,big?8:7,big?11:9)}
  else if(flp){ctx.translate(b.x,0);ctx.scale(-1,1);ctx.drawImage(src,sx,0,132,160,-w/2,b.y-bob-h,w,h)}else ctx.drawImage(src,sx,0,132,160,b.x-w/2,b.y-bob-h,w,h);ctx.restore()}
function bichoDraw(sp,shiny,x,y,sc,flash,bob,wrap){const c=bichoCanvas(sp,shiny),s=3.1*sc;
  shadowE(ctx,x,y+1,18*sc,6*sc,.26);ctx.save();ctx.imageSmoothingEnabled=false;
  const bb=Math.abs(Math.sin(bob))*3;ctx.translate(x,y-bb);if(wrap)ctx.rotate(Math.sin(wrap*18)*.18);
  ctx.drawImage(c,-11*s,-22*s,22*s,22*s);
  if(flash>0){ctx.globalCompositeOperation='source-atop';ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(-11*s,-22*s,22*s,22*s)}ctx.restore()}
function drawNetSprite(x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle='#e8d9a8';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.lineWidth=1.3;for(let i=0;i<6;i++){const a=i/6*3.14;ctx.beginPath();ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);ctx.lineTo(-Math.cos(a)*r,-Math.sin(a)*r);ctx.stroke()}ctx.beginPath();ctx.arc(0,0,r*.55,0,7);ctx.stroke();ctx.restore()}
function drawNet(){if(!cap)return;const b=cap.b,e=heightAt(LV,b.x,b.y)*ELEV;
  if(cap.ph==='throw'){const k=cap.t/.5,x=cap.x0+(b.x-cap.x0)*k,y=cap.y0+(b.y-24-e-cap.y0)*k-Math.sin(k*3.14)*70;drawNetSprite(x,y,10+k*12,k*9)}
  else{const sh=cap.ph==='shake'?Math.sin(cap.t*20)*(1-cap.t/.62)*7:0;drawNetSprite(b.x+sh,b.y-24-e,24,0);
    ctx.fillStyle='#fff';ctx.font='700 14px system-ui';ctx.textAlign='center';for(let i=0;i<cap.n;i++)ctx.fillText('•',b.x-14+i*14,b.y-64-e);
    if(cap.ph==='ok')for(let i=0;i<3;i++){const a=cap.t*8+i*2.1;ctx.fillStyle='#ffe38a';ctx.fillRect(b.x+Math.cos(a)*30-2,b.y-24-e+Math.sin(a)*30-2,5,5)}
    if(cap.ph==='fail'){ctx.strokeStyle='rgba(255,255,255,'+(1-cap.t*2)+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y-24-e,24+cap.t*70,0,7);ctx.stroke()}}}
const E=[];
function render(){
  frameNo++;MESH.reset();chunkBudget=Math.max(chunkBudget,CS<1?(IS_TOUCH?5:9):CS>1?(IS_TOUCH?1:2):(IS_TOUCH?2:4));
  const L=LV,z=cam.z;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#05070b';ctx.fillRect(0,0,W,H);
  const zz=z*DPR;let ncs=CS;if(csMax>1&&(zz>1.15||(CS>1&&zz>1.0)))ncs=Math.min(csMax,zz>1.9||(CS>=2&&zz>1.7)?2:1.5);else if(zz>.86)ncs=1;else if(zz<.66)ncs=.5;if(ncs!==CS){CS=ncs}
  const OX=Math.round(DPR*(W/2-cam.x*z+VFX.out.sx)),OY=Math.round(DPR*(H/2-cam.y*z+VFX.out.sy)),SS=DPR*z;ctx.setTransform(SS,0,0,SS,OX,OY);
  const vx0=cam.x-W/2/z,vx1=cam.x+W/2/z,vy0=cam.y-H/2/z,vy1=cam.y+H/2/z;
  envUpdate(L,T0);
  // suelo por chunks
  const cx0=Math.max(0,Math.floor(vx0/CHPX)),cx1=Math.min(Math.floor((L.w*TS-1)/CHPX),Math.floor(vx1/CHPX)),cy0=Math.max(0,Math.floor((vy0)/CHPX)),cy1=Math.min(Math.floor((L.h*TS-1)/CHPX),Math.floor((vy1+PADT)/CHPX));
  ctx.imageSmoothingEnabled=true;ctx.setTransform(1,0,0,1,0,0);
  for(let cy=cy0;cy<=cy1;cy++)for(let cx=cx0;cx<=cx1;cx++){const c=chunkFor(L,cx,cy);if(c){const x0=Math.round(OX+c.bx*SS),y0=Math.round(OY+c.by*SS),x1=Math.round(OX+(c.bx+CHPX)*SS)+1,y1=Math.round(OY+(c.by+CHPX+PADT)*SS)+1;ctx.drawImage(c,0,0,c.width,c.height,x0,y0,x1-x0,y1-y0)}else{const mc=MINIC[L.get(cx*8+4,cy*8+4)]||[60,64,76];ctx.fillStyle='rgb('+mc[0]+','+mc[1]+','+mc[2]+')';ctx.fillRect(Math.round(OX+cx*CHPX*SS),Math.round(OY+cy*CHPX*SS),Math.ceil(CHPX*SS)+1,Math.ceil(CHPX*SS)+1)}}
  ctx.setTransform(SS,0,0,SS,OX,OY);
  // decals: agua, trampas, clic, telegrafías
  const tx0=Math.max(0,Math.floor(vx0/TS)-1),tx1=Math.min(L.w-1,Math.ceil(vx1/TS)+1),ty0=Math.max(0,Math.floor(vy0/TS)-1),ty1=Math.min(L.h-1,Math.ceil((vy1+ELEV*2)/TS)+2);
  if(z>.5){ctx.fillStyle='rgba(255,255,255,.55)';for(let y=ty0;y<=ty1;y++)for(let x=tx0;x<=tx1;x++){if(L.t[y*L.w+x]===T.WATER){const h=hash2(x,y,7),a=Math.sin(T0*1.6+h*20);if(a>.55){ctx.globalAlpha=(a-.55)*1.1;ctx.fillRect(x*TS+h*40,y*TS+((h*977)%1)*50+6,16,2)}}}ctx.globalAlpha=1}
  L.traps.forEach(sp=>{const X=sp.tx*TS,Y=sp.ty*TS;if(X>vx0-80&&X<vx1+40&&Y>vy0-80&&Y<vy1+40){const e=L.ht[sp.ty*L.w+sp.tx]*ELEV;ctx.save();ctx.translate(0,-e);drawTrap(ctx,sp,T0);ctx.restore()}});
  if(clickTo&&hero.scheme==='pc'){const tt=(performance.now()%700)/700,tgp=path.length?path[path.length-1]:clickTo;ctx.save();ctx.strokeStyle='rgba(255,230,140,'+(1-tt*.6)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(tgp[0],tgp[1]-heightAt(L,tgp[0],tgp[1])*ELEV,20-tt*8,8-tt*3,0,0,7);ctx.stroke();ctx.restore()}
  foes().forEach(b=>{if(b.tele&&!b.tele.hide){const k=b.tele.t/b.tele.dur,e=heightAt(L,b.tele.x,b.tele.y)*ELEV;ctx.fillStyle='rgba(255,60,50,'+(.12+.25*k)+')';ctx.strokeStyle='rgba(255,90,70,.85)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(b.tele.x,b.tele.y-e,b.tele.r,b.tele.r*.55,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,60,50,.4)';ctx.beginPath();ctx.ellipse(b.tele.x,b.tele.y-e,b.tele.r*k,b.tele.r*k*.55,0,0,7);ctx.fill()}});
  drawAimV();
  rings.forEach(r=>{const k=r.t/.4,rr=r.r+(r.mr-r.r)*k;ctx.save();ctx.globalAlpha=1-k;ctx.strokeStyle=r.c;ctx.lineWidth=r.w;ctx.beginPath();ctx.ellipse(r.x,r.y-heightAt(L,r.x,r.y)*ELEV,rr,rr*.55,0,0,7);ctx.stroke();ctx.restore()});
  if(hero.rng){const q=hero.rng,e=heightAt(L,hero.x,hero.y)*ELEV;ctx.save();ctx.globalAlpha=Math.max(0,q.a)*(q.h?.46:.32);ctx.strokeStyle=q.h?'#ffd27a':'#ffffff';ctx.fillStyle=q.h?'#ffd27a':'#ffffff';ctx.lineWidth=2;ctx.setLineDash([12,10]);ctx.beginPath();ctx.ellipse(hero.x,hero.y-e,q.r,q.r*.55,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha*=.1;ctx.fill();ctx.restore()}
  VFX.drawGround(ctx);
  drawPickups(ctx,L,vx0,vx1,vy0,vy1,T0);
  // entidades
  E.length=0;
  for(let y=ty0;y<=ty1;y++)for(let x=tx0;x<=tx1;x++){const i=y*L.w+x,t=L.t[i];if((t===T.WALL||t===T.ROCK)&&L.edge[i]===1)E.push([(y+1)*TS,0,x,y])}
  L.doors.forEach(d=>{if(d.tx>=tx0&&d.tx<=tx1&&d.ty>=ty0&&d.ty<=ty1)E.push([d.dir==='ns'?d.ty*TS+1:(d.ty+.5)*TS,1,d])});
  const bx0=Math.floor((vx0-200)/CHPX),bx1=Math.floor((vx1+200)/CHPX),by0=Math.floor((vy0-100)/CHPX),by1=Math.floor((vy1+500)/CHPX);
  for(let cy=by0;cy<=by1;cy++)for(let cx=bx0;cx<=bx1;cx++){const bk=L.buckets.get(cy*1000+cx);if(!bk)continue;for(let k=0;k<bk.length;k++){const o=bk[k];if(o._f===frameNo)continue;o._f=frameNo;
    if(o.bx1<vx0||o.bx0>vx1||o.by1<vy0-100||o.by0>vy1+ELEV*2)continue;E.push([(o.k==='prop'&&(o.t==='mat'||o.t==='pelt'))?o.y-1e9:o.y,2,o])}}/* alfombras y pieles: van en el suelo, siempre debajo de personajes y muebles */
  L.buildings.forEach(b=>{if(!b.img)return;const r=bldRect(b);if(r&&r.x+r.w>vx0&&r.x<vx1&&r.y+r.h>vy0&&r.y<vy1+ELEV*2)E.push([(b.ty+b.h)*TS+2,7,b])});
  L.npcs.forEach(n=>E.push([n.y,3,n]));
  foes().forEach(b=>E.push([b.y,4,b]));ANIM.dying.forEach(d=>{if(d.lvl===L.id)E.push([d.y,9,d])});ANIM.bodies.forEach(d=>{if(d.lvl===L.id&&T0>=d.born&&Math.abs(d.x-cam.x)<900&&Math.abs(d.y-cam.y)<700)E.push([d.y-2,10,d])});
  team.forEach((p,i)=>{if(i===0&&p.x!==undefined)E.push([p.y,5,p])});
  if(typeof CP!=='undefined'&&CP.on())E.push([CP.s.y,10,CP.s]);
  ONL.list().forEach(p=>E.push([p.y,8,p]));
  E.push([hero.y,6]);
  E.sort((a,b)=>a[0]-b[0]);
  const R=RACES.find(r=>r.id===hero.race),key=hero.race+'_'+hero.g;
  for(let i=0;i<E.length;i++){const e=E[i];
    if(e[1]===0){const wi=L.winfo.get(e[3]*L.w+e[2]);let a=wi&&e[3]===wi.b.ty+wi.b.h-1?(wi.b.wa===undefined?1:wi.b.wa):1;if(a>.02)drawWallBlock(ctx,L,e[2],e[3],a)}
    else if(e[1]===1){const d=e[2];let a=1;if(d.b){a=d.b.wa===undefined?1:d.b.wa;}if(a>.02)drawDoor(ctx,L,d,a)}
    else if(e[1]===2){const o=e[2],f=DRAW[o.k];if(o.k==='bld')continue;if(f){ctx.save();if(o.h)ctx.translate(0,-o.h*ELEV);f(ctx,o,T0);ctx.restore()}}
    else if(e[1]===7){drawBldImg(ctx,e[2])}
    else if(e[1]===3){const n=e[2],hz=heightAt(L,n.x,n.y)*ELEV;ctx.save();ctx.translate(0,-hz);{const lk=npcLook(n);if(composeStrip(n.k,EMPTYEQ,lk))drawHeroChar(n.k,EMPTYEQ,n.dir||'s',n.ph||0,n.x,n.y,n.sc,n.mv,1,lk);else drawChar(n.k,n.set,n.dir||'s',n.ph||0,n.x,n.y,n.sc,n.mv)};ctx.restore()}
    else if(e[1]===4){const b=e[2],hz=heightAt(L,b.x,b.y)*ELEV;ctx.save();ctx.translate(0,-hz);const wr=(cap&&cap.b===b&&cap.ph!=='throw')?cap.t:0;
      if(hero.target===b){ctx.strokeStyle='#ff4d4d';ctx.lineWidth=2.5;ctx.setLineDash([6,4]);ctx.beginPath();ctx.ellipse(b.x,b.y+2,30,11,0,0,7);ctx.stroke();ctx.setLineDash([])}
      if(b.rp){}else if(b.mob)drawMob(b,wr);else bichoDraw(b.sp,b.shiny,b.x,b.y,1,b.flash,b.bob,wr);if(b.stun>0){ctx.fillStyle='#ffd24a';ctx.font='700 16px system-ui';ctx.textAlign='center';ctx.fillText('✦',b.x+Math.sin(T0*8)*12,b.y-(b.mob?mobH(b)+6:74))}ctx.restore()}
    else if(e[1]===10){drawBody(e[2])}
    else if(e[1]===9){const d=e[2],hz=heightAt(L,d.x,d.y)*ELEV,P=ANIM.deathPose(d);ctx.save();ctx.translate(0,-hz);drawMob(d,0,P,Math.max(0,P.alpha));ctx.restore()}
    else if(e[1]===8){const p=e[2],hz=heightAt(L,p.x,p.y)*ELEV;ctx.save();ctx.translate(0,-hz);ONL.draw(p);ctx.restore()}
    else if(e[1]===10){CP.draw()}
    else if(e[1]===5){const p=e[2],hz=heightAt(L,p.x,p.y)*ELEV;ctx.save();ctx.translate(0,-hz);bichoDraw(p.sp,p.shiny,p.x,p.y,.8,0,p.b||0);ctx.restore()}
    else{const S=SETS[hero.set],hz=hero.vh*ELEV;ctx.save();ctx.translate(0,-hz);
      if(typeof COS!=='undefined'){const on=hero.cos&&hero.cos.on;COS.aura(hero.x,hero.y,on&&on.aura);COS.trail('me',hero.x,hero.y,on&&on.trail)}
      if(S.aura){const g=ctx.createRadialGradient(hero.x,hero.y,4,hero.x,hero.y,60);g.addColorStop(0,S.aura+'88');g.addColorStop(1,S.aura+'00');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(hero.x,hero.y,60,24,0,0,7);ctx.fill()}
      const al=hero.inv>0&&hero.dodgeT>0?.45:(hero.hurt>0&&Math.floor(hero.hurt*40)%2?.5:1);
      if(hero.mount&&MOUNTS[hero.mount]){drawMount(hero.mount,hero.x,hero.y,hero.dir,hero.phase,hero.moving);ctx.translate(0,-30)}
      {const HP=ANIM.heroPose();if(!(HP&&!hero.mount&&ANIM.drawHero(key,hero.eq,hero.dir,hero.x,hero.y,R.sc,al,HP,hero.look)))drawHeroChar(key,hero.eq,hero.dir,hero.phase,hero.x,hero.y,R.sc,hero.moving,al,hero.look)}
      if(hero.blocking){ctx.strokeStyle='rgba(120,200,255,.9)';ctx.lineWidth=4;ctx.beginPath();const fa=faceAngle();ctx.ellipse(hero.x+Math.cos(fa)*22,hero.y-40+Math.sin(fa)*10,22,30,0,fa-1.2,fa+1.2);ctx.stroke()}
      ctx.restore()}}
  VFX.drawAir(ctx,T0);
  drawNet();
  // techos
  L.buildings.forEach(b=>{if(b.img||b.noroof)return;const X=b.tx*TS,Y=b.ty*TS;if(X+b.w*TS>vx0-60&&X<vx1+60&&Y+b.h*TS>vy0-200&&Y<vy1+60)drawRoof(ctx,L,b)});
  // partículas
  ctx.save();ctx.globalCompositeOperation='lighter';parts.filter(p=>p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(p.am||1,p.l*1.6));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.restore();
  parts.filter(p=>!p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(1,p.l*2));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.globalAlpha=1;
  // luces
  renderLighting(ctx,L,cam,W,H,DPR,hero,T0);
  // capa de pantalla
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.textAlign='center';
  const sx=x=>(x-cam.x)*z+W/2,sy=y=>(y-cam.y)*z+H/2;
  birdsDraw(sx,sy,z);
  function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
  function plate(t,x,y,col,fs){if(window.CINE_NOPLATE)return;ctx.font='700 '+fs+'px system-ui';const w=ctx.measureText(t).width+14;ctx.fillStyle='rgba(12,16,26,.72)';rr(x-w/2,y-fs,w,fs+8,6);ctx.fill();ctx.fillStyle=col;ctx.fillText(t,x,y+2)}
  L.buildings.forEach(b=>{if(!b.n)return;const dx=(b.tx+(b.door||0)+(b.door2?1:.5))*TS,x=sx(dx),y=sy((b.ty+b.h-1)*TS-b.ht*ELEV-62);if(x>-100&&x<W+100&&y>-40&&y<H+40&&Math.hypot(sx(hero.x)-x,sy(hero.y)-y)>84){plate(b.id==='casa'?'Casa':b.n,x,y,'#ffd98a',Math.max(12,14*Math.min(1,z+.2)))}});
  L.npcs.forEach(n=>{if(n.amb){if(n.sayT>0&&n.say)plate(n.say,sx(n.x),sy(n.y-heightAt(L,n.x,n.y)*ELEV-.56*130*(n.sc||1)-4),'#fff4c8',11);return}if(n.inside&&!n.inside.noroof&&(n.inside.img?n.inside.ia:n.inside.a)>.3)return;plate(n.n,sx(n.x),sy(n.y-heightAt(L,n.x,n.y)*ELEV-.56*130*(n.sc||1)-4),'#cfe8ff',11);const qm=questMark(n.n);if(qm){ctx.font='700 18px system-ui';ctx.fillStyle='#ffd24a';ctx.fillText(qm,sx(n.x),sy(n.y-heightAt(L,n.x,n.y)*ELEV-.56*130*(n.sc||1)-4)-16+Math.sin(T0*5)*2)}});
  ONL.list().forEach(p=>{if(wild.some(w=>w.rp===p.id&&w.lvl===L.id))return;const Rp=RACES.find(r=>r.id===(p.k||'').split('_')[0])||RACES[0];{const tx=(p.sk?'☠ ':'')+(p.exp?'💤 ':'')+p.n+(p.g?' ‹'+p.g+'›':''),px=sx(p.x),py=sy(p.y-heightAt(L,p.x,p.y)*ELEV-.56*135*Rp.sc)-6;if(typeof COS!=='undefined')COS.nameplate(tx,px,py,'#9fe3ff',11,p.lv,p.cs&&p.cs[1]);else plate(tx+' · Nv '+p.lv,px,py,'#9fe3ff',11)}});
  if(!window.CINE_NOPLATE){const tx=(hero.skull?'☠ ':'')+hero.name+(hero.guild&&typeof CHAT!=='undefined'&&CHAT.GU.name?' ‹'+CHAT.GU.name+'›':''),px=sx(hero.x),py=sy(hero.y-hero.vh*ELEV-.56*135*R.sc)-6,cl=hero.skull==='red'?'#ff6a6a':'#ffffff';if(typeof COS!=='undefined')COS.nameplate(tx,px,py,cl,12,hero.lv,hero.cos&&hero.cos.on&&hero.cos.on.name);else plate(tx,px,py,cl,12)}
  foes().forEach(b=>{if(!window.CINE_NOPLATE&&Math.hypot(b.x-hero.x,b.y-hero.y)<460){const x=sx(b.x),y=sy(b.y-heightAt(L,b.x,b.y)*ELEV-(b.mob?mobH(b):3.1*22))-8;ctx.font='600 10px system-ui';const t=bName(b)+(b.shiny?'✨':'')+' Nv'+b.lv,w=ctx.measureText(t).width+10;ctx.fillStyle=b.pl?(b.skull?'rgba(110,12,12,.8)':'rgba(10,64,100,.8)'):'rgba(12,16,26,.6)';rr(x-w/2,y-10,w,15,5);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(t,x,y+1);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x-w/2,y+6,w,3);ctx.fillStyle=b.hp/b.max>.5?'#4cd07a':b.hp/b.max>.25?'#e8c04a':'#e0554e';ctx.fillRect(x-w/2,y+6,w*b.hp/b.max,3)}});
  floaters.forEach(f=>{const x=sx(f.x),y=sy(f.y)-f.t*40;ctx.globalAlpha=Math.min(1,(1.2-f.t)*2.2);const pop=f.t<.12?1+(.12-f.t)*5:1;ctx.font='800 '+Math.round((f.big?26:19)*pop)+'px system-ui';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.85)';const fx=x+(f.sx||0)*Math.min(1,f.t*3);ctx.strokeText(f.txt,fx,y);ctx.fillStyle=f.c;ctx.fillText(f.txt,fx,y);if(f.coin){const w=ctx.measureText(f.txt).width;ctx.imageSmoothingEnabled=false;ctx.drawImage(COIN_CV,x+w/2+3,y-15,18,18)}ctx.globalAlpha=1});
  // nieve solo en superficie al aire libre
  if(L.id==='sur'&&snowK>.02){ctx.globalAlpha=snowK;ctx.fillStyle='rgba(255,255,255,.85)';for(const f of flakes)ctx.fillRect(f.x,f.y,f.s,f.s);ctx.globalAlpha=1}
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(10,20,40,0)');vg.addColorStop(1,'rgba(10,20,40,'+(ENV.d>.5?.5:.25)+')');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(hero.hurt>0){ctx.fillStyle='rgba(200,0,0,'+Math.min(.35,hero.hurt*1.4)+')';ctx.fillRect(0,0,W,H)}
  if(fade>0){ctx.fillStyle='rgba(0,0,0,'+Math.min(1,fade)+')';ctx.fillRect(0,0,W,H)}
}
let snowK=1;const NOSNOW=['Desierto Dorado','Cordillera Ígnea','Costa Rota','Marismas Podridas','Oasis de Khet','Muelle de Costa Rota','Tierras Quemadas','Pantano Podrido','Grieta del Vacío'];
const flakes=[];for(let i=0;i<(IS_TOUCH?45:110);i++)flakes.push({x:Math.random()*2000,y:Math.random()*1200,s:Math.random()<.2?3:2,v:30+Math.random()*50,w:Math.random()*6});
function flakeStep(dt){flakes.forEach(f=>{f.y+=f.v*dt;f.w+=dt;f.x+=Math.sin(f.w)*10*dt;if(f.y>H){f.y=-4;f.x=Math.random()*W}if(f.x>W)f.x=0})}

/* ---------- minimapa y mapa grande ---------- */
const mini=$('#mini'),mx=mini.getContext('2d');const MK=2;mini.width=300*MK;mini.height=212*MK;/* minimapa a doble resolución: nítido en celular */
function drawMini(){mx.setTransform(MK,0,0,MK,0,0);const L=LV,m=miniOf(L),cw=300,ch=212,big=L.w>260,sc=big?cw/110:Math.min(cw/L.w,ch/L.h),ox=big?cw/2-hero.x/TS*sc:(cw-L.w*sc)/2,oy=big?ch/2-hero.y/TS*sc:(ch-L.h*sc)/2;
  mx.fillStyle='#05070b';mx.fillRect(0,0,cw,ch);mx.imageSmoothingEnabled=false;mx.drawImage(m,ox,oy,L.w*sc,L.h*sc);drawFog(mx,L,ox,oy,sc);
  mx.strokeStyle='rgba(255,255,255,.5)';mx.lineWidth=1;const vw=W/cam.z/TS,vh=H/cam.z/TS;mx.strokeRect(ox+(cam.x/TS-vw/2)*sc,oy+(cam.y/TS-vh/2)*sc,vw*sc,vh*sc);
  drawMiniMarks(mx,L,ox,oy,sc);drawPlaceIcons(mx,L,ox,oy,sc,false);drawMapMarks(mx,L,ox,oy,sc,false);drawLiveMarks(mx,L,ox,oy,sc,false);mx.fillStyle='#ff3b3b';mx.beginPath();mx.arc(ox+hero.x/TS*sc,oy+hero.y/TS*sc,3,0,7);mx.fill();mx.strokeStyle='#fff';mx.lineWidth=1.5;mx.stroke()}
function drawBigMap(){const c=$('#bigmap'),x=c.getContext('2d'),L=LV,m=miniOf(L),sc=Math.min(c.width/L.w,c.height/L.h),ox=(c.width-L.w*sc)/2,oy=(c.height-L.h*sc)/2;
  x.fillStyle='#05070b';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;x.drawImage(m,ox,oy,L.w*sc,L.h*sc);drawFog(x,L,ox,oy,sc);
  x.font='700 11px system-ui';x.textAlign='center';
  if(L.id==='sur'||L.zoneLabels){const sn=new Set();L.zones.forEach(z=>{if(z.n==='Tierras Salvajes'||sn.has(z.n))return;sn.add(z.n);if(!fogSeen(L,((z.x0+z.x1)/2)|0,((z.y0+z.y1)/2)|0)&&!DEV)return;const cx=ox+(z.x0+z.x1)/2*sc,cy=oy+(z.y0+z.y1)/2*sc,w=x.measureText(z.n).width+10;x.fillStyle='rgba(10,14,24,.7)';x.fillRect(cx-w/2,cy-9,w,15);x.fillStyle=z.pvp==='safe'?'#8ff0a8':z.pvp==='free'?'#ff8a8a':'#ffd98a';x.fillText(z.n,cx,cy+3)})}
  drawPlaceIcons(x,L,ox,oy,sc,true);drawMapMarks(x,L,ox,oy,sc,true);drawLiveMarks(x,L,ox,oy,sc,true);
  x.fillStyle='#ff3b3b';x.beginPath();x.arc(ox+hero.x/TS*sc,oy+hero.y/TS*sc,5,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
  $('#mapTitle').textContent=L.name}

/* ---------- arranque ---------- */
let last=performance.now();
let emaDt=.016,adT=0,goodT=0;
let csMax=2,lagT=0,lagE=.016,okT=0,csDrops=0;
/* contador de FPS (prueba): fps, peor cuadro del último segundo, resolución del suelo y DPR */
const FPSB=document.createElement('div');FPSB.style.cssText='position:fixed;right:6px;top:calc(max(8px,env(safe-area-inset-top)) + 42px);z-index:60;pointer-events:none;font:700 11px/1.2 system-ui;color:#fff;background:rgba(0,0,0,.55);padding:2px 8px;border-radius:9px;white-space:nowrap';document.body.appendChild(FPSB);
const VERB=document.createElement('div');VERB.textContent='v'+String(window.BUILD||'');VERB.style.cssText='position:fixed;left:6px;bottom:calc(env(safe-area-inset-bottom) + 2px);z-index:60;pointer-events:none;font:600 9px/1 system-ui;color:#fff;opacity:.35;text-shadow:0 0 2px #000';document.body.appendChild(VERB);
let fpsN=0,fpsT=0,fpsW=0;function fpsTick(raw){fpsN++;fpsT+=raw;if(raw>fpsW)fpsW=raw;if(fpsT>=1){const f=Math.round(fpsN/fpsT);FPSB.textContent=String(window.BUILD||'').slice(-3)+' · '+f+' fps · '+Math.round(fpsW*1000)+'ms · x'+CS+' · d'+DPR.toFixed(1);FPSB.style.color=f>=50?'#9f9':f>=30?'#fd6':'#f88';fpsN=0;fpsT=0;fpsW=0}}
function adapt(raw,dt){if(HQ){if(resScale<1){resScale=1;resize()}
  /* si el suelo nítido hace ir lento, vuelve solo al suelo normal (la calidad alta del resto no cambia) */
  /* si el suelo nítido hace ir lento baja un escalón (2 → 1.5 → 1), pero lo recupera solo cuando vuelve a ir fluido (si no, el suelo se quedaba borroso para siempre) */
  lagE+=(Math.min(.1,raw)-lagE)*.05;if(CS>1&&lagE>.034){lagT+=raw;if(lagT>2.5){csMax=csMax>1.5?1.5:1;csDrops++;lagT=0;okT=0}}else lagT=Math.max(0,lagT-raw);
  if(csMax<2){if(lagE<.024){okT+=raw;if(okT>12*csDrops){csMax=csMax<1.5?1.5:2;okT=0}}else okT=0}return}emaDt+=(Math.min(.1,raw)-emaDt)*.08;adT+=dt;
  if(adT>1.2){adT=0;if(emaDt>.028&&resScale>.55){resScale=Math.max(.55,resScale-.1);resize();goodT=0}
    else if(emaDt<.0185){goodT+=1.2;if(goodT>8&&resScale<1){resScale=Math.min(1,resScale+.1);resize();goodT=0}}else goodT=0}}
function loop(now){if(window.__simPause){last=now;requestAnimationFrame(loop);return}
  let raw=(now-last)/1000;if(!isFinite(raw)||raw<0)raw=.016;const dt=Math.min(.05,raw);last=now;/* si el reloj trae un valor raro el personaje no se queda congelado (velocidad NaN) */adapt(raw,dt);fpsTick(raw);update(dt);flakeStep(dt);render();miniT+=dt;if(miniT>(IS_TOUCH?.4:.12)){miniT=0;drawMini()}requestAnimationFrame(loop)}
function start(){if(LV)return;
  LEVELS=buildWorld();Object.values(LEVELS).forEach(computeEdges);
  window.LEVELS=LEVELS;
  const q=new URLSearchParams(location.search);
  if(q.get('raza'))hero.race=q.get('raza');if(q.get('g'))hero.g=q.get('g');if(q.get('set')){applyPreset(hero.eq,+q.get('set'));syncEq()}if(q.get('z'))setZoom(+q.get('z'));if(q.get('m'))mood=+q.get('m');
  const id=q.get('lvl')||'sur';LV=LEVELS[id];let sx=LV.start.x,sy=LV.start.y;if(q.get('tx')){sx=(+q.get('tx')+.5)*TS;sy=(+q.get('ty')+.5)*TS}
  goTo(id,sx,sy,true);
  if(q.get('panel')==='guia')showPanel('#pGu',true);if(q.get('panel')==='eq')showPanel('#pEq',true);if(q.get('panel')==='map'){showPanel('#pMap',true);drawBigMap()}
  loadGame();{const q2=new URLSearchParams(location.search);if(q2.get('lv')){hero.lv=Math.max(1,Math.min(MAXLV,+q2.get('lv')));hero.xp=0}if(q2.get('gold'))hero.gold=+q2.get('gold');recalcStats(true)}
  if(!DEV){$('#sets').style.display='none';$('#setsH').style.display='none';$('#races').style.display='none';$('#gM').parentNode.style.display='none';$('#raceNote').style.display='none';$('#races').previousElementSibling.style.display='none'}
  initRpgUI();
  {const bm=$('#bMt');if(bm)bm.onclick=toggleMount;const se=$('#sExit');if(se)se.onclick=()=>{showPanel('#pSet',false);tryExit()};syncMountBtn()}
  if(!q.get('lvl')&&!q.get('tx')&&hero._resume&&LEVELS[hero._resume.l]){const rs=hero._resume;hero._resume=null;try{goTo(rs.l,rs.x,rs.y,true)}catch(e){}}
  if(hero._ghost){const gh=hero._ghost;hero._ghost=null;
    if(gh.hp<.6){setTimeout(()=>{toast('💀 Cerraste el juego en pleno combate: tu personaje se quedó ahí y cayó.',6000);onDeath()},900)}
    else setTimeout(()=>{hero.hp=Math.max(1,hero.mhp*gh.hp*.7);toast('⚔ Cerraste el juego en combate: tu personaje se quedó peleando y salió herido. La próxima vez espera la cuenta para salir.',6000)},900)}
  hero.scheme=IS_TOUCH?'touch':'pc';applyScheme();paintHot();ui();renderBichos();$('#loading').style.display='none';
  window.__dbg={update,addXp,usePotion,onDeath,recalcStats,giveGear,giveSkull,pvpGate,pickups,saveGame,loadGame,npcAction,openNpc,qAccept,qTurn,questKill,dropLoot,xpNeed,spawnPlayer,killMob,hit,spawnOne,syncEq,hero,wild,team,cam,get LV(){return LV},LEVELS,goTo,blocked,findPath,heightAt,foes,lightAttack,heavyAttack,dodge,useSkill,useUlt,hurt,tryCatch,keys,get stats(){return{chunks:chunkCache.size,fr:frameNo}}};
  requestAnimationFrame(loop);
}
(function boot(){let n=0;const need=['a/env/snow.webp','a/env/dirt.webp'];const done=()=>{if(++n===need.length){resetTextures();start()}};
  need.forEach(s=>{const i=IMG(s);if(i.complete)done();else{i.onload=done;i.onerror=done}});
  setTimeout(()=>{if(!LV){resetTextures();start()}},5000)})();
// ---- Guía / Ayuda ----
const GUIDE={
 'Empezar':`<p><b>⚙ Ajustes</b> (arriba a la derecha): <b>🖼 Calidad</b> (ALTA fija por defecto: la imagen no baja sola; si te va lento, cámbiala a Auto), <b>⛶ Pantalla completa</b> (quita la barra del navegador), cámara cerca/lejos, habilidades, esta Guía y ☁ nube. El mapa pequeño de la esquina se toca (o tecla M) para abrir el grande. El día, el atardecer y la noche cambian solos con la hora del juego. Los controles se eligen solos: celular = botones de pelea, PC = clic y atajos. Las casillas con <b>+</b> están vacías: tócalas para elegir una habilidad (brillan en dorado cuando tienes habilidades sin colocar). Al derrotar enemigos salen orbes de luz que vuelan hacia ti.</p><p><b>Controles PC:</b> WASD o clic para caminar · clic en un bicho = fijar y atacar · Espacio ataque básico (lento y flojo: el daño fuerte son tus poderes) · E hablar · 1-3 habilidades · Q o 4 cambia la barra · R furia · Tab objetivo · M mapa · C equipo · B bichos · H esta guía.</p><p><b>Paneles (PC):</b> el mapa con sus iconos y la lista de batalla/misiones se mueven con el ✥ de su esquina y se bloquean con el 📌.</p><p><b>Móvil:</b> joystick a la izquierda y a la derecha el botón ⚔️ con 3 habilidades y el 🔄 para cambiar de página.</p><p><b>Cómo subes de nivel:</b> matando monstruos y jefes (más XP cuanto más fuertes) y completando mazmorras. Los humanos ganan +5% de XP.</p><p><b>Ciudad segura:</b> en las zonas verdes nadie te ataca; ahí están las tiendas, el banco y la taberna. Colores de los carteles: verde segura, amarillo caza (PvP a cualquier nivel), rojo PvP libre.</p>`,
 'Razas':`<table><tr><th>Raza</th><th>Rol y estadísticas</th></tr>${RACES.map(r=>`<tr><td>${r.n}${r.nuevo?' <span class="tg">NUEVA</span>':''}</td><td>Solo apariencia (sin bonus)</td></tr>`).join('')}</table><p><b>🔒 Apariencias de pago:</b> No muerto y Demonio solo se pueden elegir al crear un personaje <b>nuevo</b> si las compras (US$4.99 cada una o US$7.99 las dos, pago único con Stripe, hace falta entrar con Google ☁). Solo cambian cómo se ve tu personaje: sin ventaja en combate. Los personajes que ya existen conservan la suya gratis.</p><p>La raza y el género se eligen <b>una sola vez</b>, al crear tu personaje (cambiarlos será de pago más adelante). Todas las razas son iguales en poder: tu rol, armas y poderes dependen de tu <b>vocación</b>.</p>`,
 'Tu personaje y la nube':`<p><b>Equipo (C):</b> tu personaje con las ranuras alrededor (amuleto, casco, arma, armadura, escudo, anillo, piernas, botas); toca una ranura y a la derecha sale la lista de lo que tienes para ponerte, con sus estadísticas y nivel requerido. <b>Compañeros y monturas:</b> los bichos atrapables se quitaron; más adelante se conseguirán por misiones (monturas y compañeros de pelea con estadísticas y habilidad propia). <b>Ventanas:</b> en PC se abren abajo a la izquierda y en el celular abajo (vertical) o a la izquierda (horizontal), para no taparte al personaje. <b>Combate:</b> el arma se mueve en tu mano al atacar: el combo hace tajo, contratajo y golpe de arriba hacia abajo, y cada habilidad tiene su propio movimiento (saltos, giros, embestidas con estela, lanzar el arma, rugidos, posturas de escudo y curación) además de sus efectos (tajos, impactos, runas, proyectiles, auras y sacudida de cámara). Los monstruos respiran, se agachan antes de golpear (señal para esquivar), embisten, se sacuden al recibir golpes, se tambalean al aturdirse y caen al morir; los jefes saltan y azotan el suelo. Si sale 🔄 «Nueva versión», tócalo para actualizar.</p><p><b>Pantalla de inicio:</b> muestra cuevas, jefes y monstruos con personajes al azar, y tiene música de fondo. Toca la pantalla para activarla y usa el botón 🔊 de arriba a la derecha para silenciarla (se recuerda). La música se apaga al empezar a jugar.</p><p><b>Crear personaje:</b> al empezar eliges <b>nombre</b> (3-14 letras o números), <b>raza</b>, <b>género</b>, color de <b>piel</b>, de <b>pelo</b> (si tu personaje tiene pelo; los que llevan casco, capucha o cuernos no) y de <b>ropa</b> (arriba, pantalón/falda y botas). El botón 🎲 lo hace al azar. En tu personaje solo se ve el <b>arma</b>; casco, armadura, piernas, botas y escudo cuentan para tus estadísticas pero no se dibujan.</p><p><b>Guardado:</b> el juego guarda solo, cada pocos segundos, <b>en este navegador</b>. Si borras los datos del navegador o juegas desde otro dispositivo, lo perderías. Por eso existe el botón <b>☁</b> del menú:</p><ul><li><b>Conectar con Google</b>: respalda tu personaje en la nube y lo recuperas en cualquier dispositivo (en la pantalla de inicio: «Entrar con Google»).</li><li><b>Código de guardado</b>: copia el código y guárdalo; pegándolo en otro dispositivo cargas tu personaje.</li></ul><p>La misión <b>Respaldo de aventurero</b> te regala un <b>Amuleto del Alma</b>, 1.500 de oro y XP cuando conectas Google. La moneda del juego es el <b>oro</b>: una moneda con runa de hielo y gema violeta.</p>`,
 'Equipo':`<table><tr><th>Set</th><th>Nivel</th><th>Def / Atq</th></tr>${SETS.map(s=>`<tr><td>${s.n}</td><td>${s.tag}</td><td>${s.def} / ${s.atk}</td></tr>`).join('')}</table><p><b>Tu personaje se ve con lo que llevas puesto (los sets altos suman hombreras, capa y adornos en el casco)</b>: el casco, la armadura, las piernas y las botas cambian de color según el set, y el arma va en su mano. <b>Todas las piezas tienen su icono</b> (cada set tiene su propio arte). Toca cualquier icono de tu equipo o de la tienda y verás tu personaje de lado con el arma en la mano. <b>Cada raza usa su tipo de arma</b>: humano espada, elfo arco, elfo oscuro dagas, enano martillo, bestia garras, orco hacha, no muerto guadaña y demonio bastón. Dentro de cada set el ataque base es el mismo, pero cada tipo se siente distinto: el arco y el bastón pegan a distancia (el arco tensa la cuerda y dispara flechas con punta y plumas; el bastón junta un orbe mágico y lo lanza), las dagas y garras son rápidas y de alcance corto, el martillo y el hacha son lentos pero golpean más fuerte, y la guadaña barre en área grande. <b>Alcance del ataque básico:</b> cuerpo a cuerpo unos 170 px a tu alrededor, bastón unos 220 y arco unos 240; el arco ya no llega tan lejos como antes. La armadura es igual para todas las razas. En 🛡️ Equipo (C) pones cada pieza que compres, forjes o encuentres en su ranura (${SLOTN.join(', ')}) con las flechas ‹ ›, o usas un set rápido. Cada pieza solo da estadísticas. Si juntas las 4 piezas de armadura del mismo set, activas su <b>bonus</b> (+10% defensa) y su aura de color (desde el Set de Hierro). Hay 22 sets (hasta Nv 300): se compran con Brokk (oro) o se <b>forjan</b> mucho más baratos si traes los materiales; también caen de monstruos y jefes. Cada set pide un nivel y el siguiente aparece unos ~10-20 niveles después: nadie puede saltarse a la última armadura. Mezclar sets sí se puede, pero sin bonus.</p>`,
 'Monstruos':`<p><b>Si mueres</b>, tu mochila queda donde caíste: vuelve por ella (alejarte y regresar), toca 💀 <b>Lootear</b> y elige <b>✋ Tomar todo</b> o objeto por objeto. Los monstruos son <b>compartidos</b>: todos los jugadores de la zona ven y pelean contra los mismos, y el botín del cadáver es de quien lo lootea. Se matan (los que no son atrapables) y dan <b>XP</b>; reaparecen a los ~20 s (los jefes a los 4 min). Al morir sueltan <b>oro, materiales, pociones y a veces equipo</b> (ver pestaña Botín y muerte). Los jugadores (☠ y azules) son PvP fuera de ciudades y a cualquier nivel; atacar a un novato (menos de Nv 15) te da calavera blanca (ver pestaña PvP y calaveras).</p><p><b>🌍 Jefe mundial:</b> los miércoles, viernes, sábado y domingo a las 8:00 PM (hora del Este, ET) aparece un jefe gigante durante 20 minutos: Kraken Menor en el Pantano Podrido (Nv 25-70), El Titán en las Tierras Quemadas (Nv 75-160) y el Señor del Núcleo en la Montaña del Vigía (Nv 150-300), rotando. Su vida es <b>compartida entre todos los jugadores</b>: tu pantalla ve su propia copia, pero el daño de todos la baja. Solo cuesta mucho; con 3 o 4 jugadores cae en pocos minutos. Si se escapa, quien haya aportado el 1.5% igual recibe un premio chico (40% de XP y oro, 10 puntos). Si cae, quien haya aportado al menos el 1.5% de su vida recibe XP, oro, 30 puntos del Pase y a veces una pieza de equipo. Si tu nivel es menor que el mínimo menos 10, no puedes dañarlo.</p><p><b>Comportamientos:</b> <i>rápido</i> golpea veloz; <i>embiste</i> se lanza hacia ti (esquiva con Q); <i>a distancia</i> marca un círculo en el suelo y golpea ahí (sal de él); <i>bruto</i> lento y con golpe de área grande. Los jefes hacen una onda enorme cada 3 ataques.</p><p><b>Defensa:</b> tu equipo reduce el daño que reciben de monstruos (Set de Hierro ≈ -27%, Vacío ≈ -40%, Dragón ≈ -47%). Cada jefe está pensado para el set de su zona: con menos equipo es muy peligroso en solitario.</p><table><tr><th>Monstruo</th><th>Nv</th><th>Tipo</th></tr>${Object.values(MOBS).map(m=>'<tr><td>'+(m.boss?'👑 ':'')+m.n+'</td><td>'+(m.boss?m.lv[0]:m.lv[0]+'-'+m.lv[1])+'</td><td>'+({melee:'cuerpo a cuerpo',fast:'rápido',charger:'embiste',ranged:'a distancia',brute:'bruto'})[m.ai]+(m.tame?' · atrapable 🕸️':'')+'</td></tr>').join('')}</table><p><b>🚫 Filtro de loot:</b> en el cadáver, toca 🚫 junto a un material para ignorarlo: <b>Tomar todo</b> (y E) ya no lo recoge y no te llena la mochila. Toca ↩ para volver a tomarlo. Se guarda en tu dispositivo.</p>`,
 'Habilidades':`<p><b>Cada vocación (Caballero, Paladín, Druida, Hechicero, Monje) tiene su propio kit de 9 habilidades.</b> Eliges la vocación al crear tu personaje y la raza solo da un pequeño estilo. Empiezas con 1 habilidad básica (Nv 1) y vas desbloqueando las demás al subir de nivel (Nv 2, 4, 6, 10, 15, 22, 30, 40 y 50); la de Nv 4 es tu herramienta de captura. Al desbloquear una habilidad nueva te avisamos (punto rojo en 🛡️) y <b>tú eliges dónde ponerla</b>: <b>🛡️ Equipo → Habilidades</b>, toca la habilidad y luego la casilla de la barra que quieras (3 barras de 3). El botón <b>🔄</b> (o <b>Q</b> / <b>4</b> en PC) cambia de barra y solo aparece cuando usas más de una.</p><p><b>🎲 Daño:</b> cada golpe básico pega un número al azar entre tu nivel÷5 y un máximo que depende de tu ataque (arma) y de tu habilidad de Combate; los poderes pegan entre 64% y 100% de su máximo, que sube con tu Nivel mágico. Por eso el daño varía de golpe a golpe y sube con el nivel.</p><p><b>🎭 Cada vocación tiene su papel:</b> el <b>Hechicero</b> es el que más daño hace con poderes (y el mejor contra varios enemigos). El <b>Paladín</b> pega fuerte con su ataque básico a distancia. El <b>Caballero</b> y el <b>Monje</b> viven del cuerpo a cuerpo: básico fuerte, resistencia y poderes de área cortos. El <b>Druida</b> hace menos daño, pero sus curaciones son las más potentes y frena a los enemigos: es el apoyo del grupo. <b>Sus curaciones (Curación intensa y Savia vital) también curan a tus compañeros de grupo que estén cerca</b>, con el 80% de su efecto sobre la vida de cada uno.</p><p><b>⚔ Ataque básico:</b> es automático y depende de tu vocación. <b>Caballero y Paladín</b> hacen la mayor parte de su daño con el básico (los poderes son un extra); el <b>Monje</b> reparte mitad y mitad; <b>Druida y Hechicero</b> viven de sus poderes y su maná.</p><p>Mira todo tu kit (y el de las otras razas) en <b>⚙ Ajustes → ⚔ Habilidades</b>.</p><p><b>Ataque:</b> botón grande ⚔️ (un golpe básico cada ~1,4 s, lento y flojo; ya no hay golpe pesado). En PC: <b>Espacio</b>; habilidades con <b>1-3</b>; <b>R</b> = Furia.</p><p><b>⭕ Círculo de rango:</b> al atacar (o mientras mantienes el botón) aparece alrededor de tu personaje un círculo punteado y casi transparente con el alcance real del ataque. Se desvanece solo y no tapa el mapa.</p><p><b>Maná 🔵:</b> tu pozo de maná es grande y cada poder cuesta poco (puedes lanzar varios seguidos), pero se recupera lento: pociones de maná y comida lo rellenan. Las razas guerreras (Orco, Enano, Bestia) tienen más vida y menos maná; las mágicas (No muerto, Demonio, Elfo) al revés. Ya no existen el esquive ni el bloqueo.</p><p><b>Formas de las habilidades de área:</b> 🌀 <i>a tu alrededor</i> (las básicas), 📐 <i>cono</i> (una ola hacia donde miras, golpea a los de enfrente) y 🎯 <i>sobre el enemigo marcado</i> (cae encima del monstruo que tienes marcado). Mira el texto de cada poder para ver cuál es.</p><p><b>Apuntar tú mismo:</b> toca un poder y se lanza solo al enemigo más cercano. Si lo <i>mantienes y arrastras</i> el dedo, ves la zona marcada en el suelo; al soltar se lanza hacia allá, y si regresas el dedo al centro se cancela.</p>`,
 'Progreso':`<p><b>Empiezas en Nv 1</b> con daga y anillo de cobre. Cada monstruo que matas da <b>XP</b>: depende de su nivel (si es mucho más débil que tú da casi nada; si es más fuerte, da extra). Al subir de nivel: <b>vida y maná al máximo</b>, vida y maná que dependen de tu vocación (Caballero: mucha vida y poco maná; Druida/Hechicero: al revés; Paladín y Monje en medio), +0.3 ataque y +0.2 defensa por nivel. Nivel máximo: ${MAXLV}.</p><p>XP para subir: Nv 1→2: ${xpNeed(1)} · 9→10: ${money(xpNeed(9))} · 19→20: ${money(xpNeed(19))} · 44→45: ${money(xpNeed(44))} · 99→100: ${money(xpNeed(99))} · 199→200: ${money(xpNeed(199))} · 299→300: ${money(xpNeed(299))}. Es un camino largo: ~1,7 h para el Nv 20, ~9 h para el 50 y ~45 h para el 100 y ~300 h para el 300 (cazando monstruos de tu nivel). Del 100 al 300 el camino es el Abismo Eterno: un reino nuevo cada 10 niveles.</p><p><b>⚡ Energía:</b> tienes 42 h; gastas 1 h por cada 2 h jugadas y recuperas 1 h por cada hora sin jugar. Con más de 36 h ganas <b>+25% de XP</b>; con 14 h o menos, <b>−25%</b>. Se ve en la mochila. No hay tope de XP ni de oro.</p><p><b>Maná:</b> se regenera <b>muy lento</b> (menos de 1 por segundo). Compra <b>pociones de maná</b> en la Alquimia y úsalas con 🔷 (tecla G). Pociones de vida 🧪: tecla F.</p><p><b>Requisitos de equipo:</b> Cuero Nv 8 · Bronce 15 · Hierro 24 · Acero 34 · Vacío 45 · Sombra 58 · Dragón 70 · Abismo 85 · Titán 100. <b>PvP:</b> desde el Nv 15.</p><p><b>Cámara:</b> dos vistas (rueda del mouse, + y −). En PC: Lejano (la normal) y Cerca (más acercada). En celular: Cerca y Lejos.</p>`,
 'Botín y muerte':`<p><b>📜 Misiones de taberna:</b> el tabernero de cada ciudad (menos la capital) da 3 encargos en cadena con los monstruos de su región.</p><p><b>🎯 Prey, bestiario y jefe del día:</b> en el Maestro del Gremio eliges criaturas con bono por 2 h (+XP, +daño o -daño recibido; 2 casillas). El Bestiario cuenta tus bajas: a 25/100/250 ganas +5/+10/+15% de daño y oro contra esa criatura. Cada día hay un jefe del día: da +50% de XP al derrotarlo.</p><p><b>⏱ Recargas:</b> cada poder tiene solo su propia recarga: si uno está listo puedes lanzarlo de inmediato después de otro, sin pausa entre poderes. Con el Nivel mágico tus poderes pegan más fuerte (son su "versión" mejorada).</p><p><b>★ Grandes misiones:</b> la cadena "Leyendas de VoidSpire" son 6 misiones épicas de una sola vez (niveles 12, 28, 40, 52, 72 y 90) con mucha XP y premios fuertes. Las dan Lirael, Brokk, el Anciano Ventisca, Garrus y el Vigía Dorian; la siguiente se desbloquea al terminar la anterior.</p><p><b>✋ Looteo rápido:</b> en ⚙ Ajustes puedes activarlo y tocar el botón para cambiar el filtro: oro, materiales y pociones → oro y materiales → solo oro → apagado. Al acercarte a un cadáver tomas solo lo que el filtro permite (el equipo y las rarezas los eliges tú). Si tienes un 🎯 Prey activo, al matar ese monstruo sale un aviso con su bono. Respeta tu capacidad de carga.</p><p><b>🎒 Capacidad (peso):</b> tu mochila tiene un límite que sube con tu nivel y tu vocación (Caballero y Monje cargan más, los magos menos). Pociones y materiales pesan; el equipo puesto también. Si está llena, no recoges más botín y no puedes comprar: vende o guarda en el depot. La ves en la Mochila.</p><p><b>📈 Habilidades que suben con el uso:</b> <b>Combate</b> sube con cada golpe básico (más daño básico), <b>Nivel mágico</b> con el maná que gastas (más daño de tus poderes) y <b>Escudo</b> al recibir golpes (menos daño). Cada raza las sube a distinta velocidad: Orco/Enano/Bestia suben rápido Combate y Escudo, No muerto/Demonio/Elfo el Nivel mágico. Las ves en la Mochila y en el Maestro del Gremio; se guardan con tu personaje.</p><p><b>⚔ Gremio:</b> en el ayuntamiento de cada ciudad (palacio en la capital) está el Maestro del Gremio: te muestra los poderes de tu vocación y a qué nivel se desbloquean.</p><p><b>🎯 Entrenamiento:</b> junto al templo de cada ciudad hay muñecos que no mueren: pégales para ver tu daño por golpe y por segundo. <b>🗺 Ciudades:</b> al entrar a una ciudad se descubre su mapa y salen los iconos (depot, banco, templo…). Cada ciudad tiene su propia paleta: banco, alquimia, herrería, taberna, ayuntamiento, templo y casas con colores distintos según el lugar (verdes en el pantano, azules en el hielo, turquesas y ocres en el desierto…). <b>🍖 Comida:</b> cómprala en la Alquimia y come: durante unos minutos regeneras vida y maná más rápido (el maná regenera 2,5× más). <b>🕳 Alcantarillas:</b> cada ciudad tiene una escotilla cerca del templo que baja a sus alcantarillas, un lugar de caza para empezar. <b>⚔ Ataque básico:</b> pega poco, lento (≈1,4 s) y solo a corta distancia. El daño fuerte sale de tus poderes: gastan maná, así que llevas pociones y comida; sin poderes te matan. </p><p>Los monstruos sueltan <b><i class="cn"></i> oro</b>, <b>materiales</b>, a veces <b>pociones</b> y, rara vez, <b>equipo</b>. Los monstruos dejan su <b>cadáver</b> en el suelo: acércate y pulsa <b>E</b> (o el botón 💀) para lootear. El cadáver se queda unos 5 minutos fresco, otros 5 pudriéndose y 1 minuto en huesos, aunque ya lo hayas looteado y aunque reaparezcan otros monstruos; el botín sin recoger dura 10 minutos (15 los jefes). Los jefes de mazmorra sueltan mucho más: Esencia del Vacío, Corazón de jefe y 1-2 piezas de equipo.</p><p>Los materiales sirven para <b>misiones</b>, para <b>forjar equipo</b> con Brokk y para vender. En la mochila 🎒 (tecla I) ves de dónde sale cada uno.</p><p><b>🪬 Amuleto del Alma:</b> cómpralo en la Alquimia (el precio sube con tu nivel, máx. 3). Si mueres con uno no pierdes <b>nada</b> (XP, oro, mochila ni equipo) y el amuleto se consume. Con calavera roja no protege.</p><p><b>Sin amuleto, al morir:</b> pierdes el 10% de tu XP, algo de durabilidad, y sueltas una <b>💼 loot bag</b> con el 30-50% de tu oro y todos tus materiales y pociones. Tienes <b>5 minutos</b> para recuperarla (un chip arriba te marca la dirección). Con <b>calavera roja</b> sueltas todo, también el equipo.</p><p><b>Banco:</b> lo que depositas con Aldric no se pierde al morir. <b>Durabilidad:</b> el equipo se desgasta; con poca durabilidad da menos defensa/ataque (hasta −40%). Brokk lo repara por oro. <b>⚒ Afinar (Herrería):</b> mejora cada pieza de +1 a +10 pagando oro (+2.5% de ataque o defensa por nivel); el afinado va con la pieza y no se pierde al morir. La daga y el anillo de cobre no se rompen.</p>`,
 'Chat y jugadores':`<p>Debajo del minimapa ves <b>🟢 N en línea</b>: toca ahí para abrir el <b>chat</b>. <b>Global</b> lo lee todo el mundo; <b>Comercio</b> es para comprar y vender; <b>Ayuda</b> para preguntar dudas; <b>Equipo</b> para buscar grupo (toca <b>📢 Buscar grupo</b> y otros se unen con un toque); <b>🏰 Gremio</b>: funda uno (nivel 15, 2000 monedas) o únete a otro; tiene chat propio, lista de miembros y un líder que puede expulsar (si el líder sale, pasa al miembro más antiguo); <b>Privado</b> son susurros; <b>Cerca</b> lista a los jugadores de tu mapa. En PC, pulsa <b>Enter</b> para escribir.</p><p>Toca a otro jugador para un menú: <b>Susurrar</b>, <b>Invitar al grupo</b> (le llega un botón Unirme) o <b>Silenciar</b>. No se puede escribir más de 120 letras, uno cada 2 segundos, y se ocultan enlaces y groserías.</p><p><b>⚔ Jefes en grupo:</b> cuantos más jugadores peleen cerca de un jefe, más vida tiene (sube solo y baja a los 25 s si alguien se va). Así 2, 3 o 5 amigos siguen teniendo pelea. En el mapa pequeño ves con una ☠ roja al jefe del evento y con un cuadrito celeste las mochilas de otros jugadores.</p>`,
 'Historia':`<p>Hace tres inviernos, <b>Morgath</b>, el Carcelero del Abismo, abrió una grieta bajo el reino. La saga se cuenta en misiones que se desbloquean por nivel y en orden (mira 📜 Misiones):</p><p><b>Cap. 1</b> (Nv 14) Garrus · <b>Cap. 2</b> (Nv 22) Anciano Ventisca · <b>Cap. 3</b> (Nv 24) Lirael · <b>Cap. 4</b> (Nv 34 y 38) Brokk y el Vigía Dorian · <b>Cap. 5</b> (Nv 46 y 48) Garrus: la Fortaleza y Morgath. Al terminar ganas el diseño de nombre <b>⚔ Héroe</b>. Hay un <b>Epílogo</b> (Nv 60) con el Heraldo del Vacío.</p>`,
 'Casas y pesca':`<p><b>🏦 Cobro del alquiler:</b> al vencer, si tienes oro en el <b>banco</b> se cobran solos 30 días. Si no alcanza, tienes <b>1 semana de gracia</b> con la casa abierta: deposita oro y se cobra al instante. Puedes apagarlo en la inmobiliaria.</p><p><b>🏠 Casa:</b> cada una de las 10 ciudades tiene unas 11 casas, de pequeñas a grandes: cuanto más espacio, más cuesta. Las alquila el inmobiliario de cada ciudad (Brisa en la capital, Ruth en Escarcha, Zaid en Khet…) por 7 o 30 días (oro); solo puedes tener una y las demás puertas se quedan cerradas para ti. Incluye un <b>baúl</b> para guardar materiales y pociones (hasta 400) que <b>no se pierden al morir</b>; si se vence, tus cosas se quedan guardadas hasta renovar.</p><p><b>🛋 Decorar:</b> en Brisa → pestaña <b>Muebles</b> compras camas, mesas, cuadros, estatuas y más con oro (el primer alquiler regala cama, mesa y taburete). Dentro de tu casa toca el botón 🏠 (a la derecha), mira hacia donde quieras y pulsa <b>Colocar</b>; con <b>Recoger</b> los quitas. Cada jugador ve su propia decoración. Los objetos de pared van en la fila de arriba y la entrada siempre se queda libre.</p><p><b>🎯 Muñeco de entrenamiento:</b> cómpralo en Brisa y colócalo en tu casa. Elige Vida, Maná, Ataque o Defensa y <b>cierra el juego</b>: entrenas hasta 12 h gastando media hora de Energía por hora. Al volver se cobra solo (o pulsa Cobrar). Tiene el mismo tope de 15 niveles que Maestro Kael, que es la vía rápida con oro.</p><p><b>🎣 Pesca:</b> <b>Teo</b> está en la orilla del Lago del Pescador. Lanza la caña y pulsa <b>¡PICA!</b> a tiempo. Subes de nivel de pesca y salen mejores peces, y a veces un cofre. Vende el pescado a Teo o a cualquier mercader.</p>`,
 'Templos':`<p><b>⛪ Residencia:</b> las 10 ciudades tienen un templo con un sacerdote. Habla con él y pulsa <b>Ser residente</b>: esa ciudad pasa a ser tu hogar y, cuando mueras, <b>despertarás en su templo</b>. Es gratis y puedes mudarte cuando quieras hablando con el sacerdote de otra ciudad. Por defecto eres residente de la Ciudad de OnlyCrash. Al morir apareces <b>dentro del templo, junto al sacerdote</b>. Él también vende el <b>Amuleto del Alma</b> (pestaña Amuleto).</p>`,
 'Monedas y oro':`<p>El oro ahora funciona así: las cantidades son más grandes y se cuentan en monedas.</p><ul><li><b>🪙 Moneda de oro</b> = 1 gp</li><li><b>⚪ Moneda de platino</b> = 100 gp</li><li><b>💎 Moneda de cristal</b> = 10.000 gp</li></ul><p>Pasa el dedo/mouse por tu oro (arriba a la izquierda) o abre un NPC para ver el desglose en monedas. Precios, botín, banco, Mercado, intercambio y alquileres usan todos <b>gp</b>.</p>`,
 'Depot y banco':`<p><b>🏦 Banco:</b> el oro que guardas con el Tesorero (Aldric en la Ciudad, Wyn en Escarcha y Amun en Khet) <b>no se pierde al morir</b> y es el mismo en todas las ciudades.</p><p><b>📦 Sala del Depot:</b> cada ciudad tiene su <b>Sala del Depot</b> (en la Ciudad al sur de la plaza, en Escarcha junto al banco y en Khet al sur del pueblo). Entra y párate en una casilla frente a un cofre: sale un botón 📦 para abrir <b>tu depot de esa ciudad</b> (hasta 1000 objetos, no se pierden al morir). Cada ciudad tiene su propio depot: lo que dejes en Khet lo recoges en Khet.</p><p><b>🤝 Intercambio:</b> las casillas van en pares con un mostrador en medio. Dos jugadores se paran cada uno en su lado y pulsan 🤝: ponen los objetos (de su depot) y el oro que ofrecen, los dos confirman y se intercambian. Si alguien cambia su oferta hay que confirmar de nuevo. Necesitas haber iniciado sesión con Google.</p><p><b>🏪 Mercado:</b> pestaña <b>Mercado</b> del banco (el Mercado es global; necesitas haber iniciado sesión con Google en Ajustes → Nube). Vendes cosas de tu depot a otros jugadores poniendo un precio total (comisión de 2% al publicar, máximo 10 ofertas) y compras sus ofertas. Lo que compras llega al depot de la ciudad donde lo recojas y el oro de tus ventas lo cobras al volver a abrir el Mercado. El Mercado es global: lo ven jugadores de todas las ciudades.</p>`,
 'Entrenador':`<p>Al sur de la ciudad está el <b>Salón de Entrenamiento</b>, donde trabaja <b>Maestro Kael</b>. Pagando oro puedes entrenar <b>vida, maná, ataque y defensa</b>: cada nivel da +1.5% (hasta 15 niveles, +22.5%) y piden un nivel mínimo. Es un buen uso para el oro y <b>no se pierde al morir</b>.</p><p><b>🗿 Estatuas:</b> dentro del Salón, en la pestaña <b>Estatuas</b> de Kael, elige una stat y <b>cierra el juego</b>: entrenas gratis hasta 12 h (a media velocidad que con un muñeco de casa) gastando media hora de <b>Energía</b> por hora. Al volver se cobra solo, o pulsa Cobrar.</p>`,
 'PvP y calaveras':`<p><b>👥 Grupos:</b> toca el botón <b>👥</b> de la barra de abajo → <b>Crear grupo</b> te da un código de 5 letras; tu amigo lo escribe en <b>Unirme</b>. Hasta 5 jugadores comparten la XP. Ya en grupo, ves a tus compañeros con su barra de vida: en PC bajo la lista de batalla y en celular arriba a la derecha (los lejanos salen apagados). <b>⚔ Dónde hay PvP:</b> solo fuera de las ciudades, en zonas de caza (amarillo) y la Grieta del Vacío (rojo), a cualquier nivel. Atacar a un novato (menos de Nv 15) te da calavera blanca, y si un jugador mata a un novato, el novato no pierde nada. Los jugadores aparecen como objetivos atacables.</p><p><b>Zonas seguras</b> (ciudad, aldeas, muelle): nadie ataca a nadie. <b>Zonas de caza</b> (amarillo): si atacas a un jugador que no te atacó primero ganas <b>⚪ calavera blanca</b> (10 min sin entrar a ciudades ni al banco). <b>PvP libre</b> (rojo, Grieta del Vacío): sin castigo.</p><p><b>🧑‍🤝‍🧑 Contra jugadores reales:</b> en las zonas de caza y de PvP libre ves a los demás jugadores como objetivos atacables, con las mismas reglas de calavera. El daño entre jugadores se reduce a la mitad y un golpe nunca quita más del 35% de la vida. Si alguien te ataca primero, puedes defenderte sin calavera. En ciudades y zonas seguras nadie puede atacar.</p><p>Si matas a 3 inocentes en 24 h recibes <b>🔴 calavera roja</b> (24 h): al morir lo sueltas todo y los guardias te atacan en las ciudades. Matar a alguien con calavera roja no tiene castigo. PvP libre a cualquier nivel.</p>`,
 'Monturas y salir':`<p><b>🐺 Monturas:</b> se consiguen con <b>misiones secretas</b> (nadie te las marca con ❗; hay que oír rumores en la taberna y explorar). Con una montura pulsas <b>V</b> (PC) o el botón 🐺 y corres hasta un 28% más. No se puede montar en combate ni bajo tierra, y <b>atacar o recibir daño te desmonta</b>: sirve para viajar, no para pelear.</p><p><b>🐾 Compañeros de combate:</b> se ganan con misiones: <b>El cachorro herido</b> (Lyra, Nv 10: cachorro de lobo), <b>Un diablillo con carácter</b> (Brokk, Nv 36: ataca a distancia con fuego) y <b>La sombra del Vacío</b> (Garrus, Nv 70), <b>El grifo huérfano</b> (Lyra, Nv 140), <b>La serpiente de la luna</b> (Garrus, Nv 220) y <b>El cometa domesticado</b> (Brokk, Nv 270). Te siguen y atacan a tu objetivo con un golpe suave (20-38% de tu ataque) y no te quitan XP. Tienen vida (barra verde): si los golpean y caen, <b>duermen 3 minutos 💤</b> y luego vuelven con la vida llena; si tienes otro compañero despierto, sale en su lugar. Se curan solos fuera de combate. El botón 🐾 los cambia o los guarda; al montar desaparecen.</p><p><b>👥 Grupos (desde Nv 10):</b> botón 👥 → Crear grupo y pásale el código de 5 letras a tus amigos (hasta 5 jugadores). Cuando alguien del grupo mata un monstruo (o un jefe), la XP se reparte entre los que estén <b>en el mismo mapa y cerca</b>, con <b>+10% de XP total por cada compañero extra</b>. También ves el daño que tus compañeros le hacen al mismo monstruo, y cuando lo rematan desaparece de tu pantalla. Para compartir hay que tener al menos <b>2/3 del nivel del más alto</b> (así nadie sube gratis a un nivel bajo ni se aprovechan dos personas); el que no cumple solo recibe lo que mate él. Nadie recibe bonus por monstruos más fuertes que su nivel. El botín y las misiones cuentan solo para quien mató.</p><p><b>📍 Dónde apareces:</b> al volver al juego sigues exactamente donde lo dejaste (mapa y posición).</p><p><b>🚪 Salir del juego:</b> en ⚙ Ajustes hay <b>Salir del juego</b>. Si estás en combate (10 s tras el último golpe) o tienes calavera, hay que esperar la cuenta. <b>Si cierras la pestaña en combate, tu personaje se queda en el juego</b>: al volver puede haber muerto o salir herido. Los demás jugadores ven a tu personaje dormido 💤 unos segundos.</p>`,
 'Juego anterior':`<p>Si jugaste la versión clásica, entra con la misma cuenta de Google (☁) y en ⚙ Ajustes pulsa <b>Traer mi progreso del juego anterior</b>. Recibes oro según tu nivel y, si hiciste compras, más oro y el título de <b>Fundador</b> (y <b>Benefactor</b> si apoyaste al creador). Se hace una sola vez y tu progreso viejo no se borra.</p>`,
 'Cosméticos y Pase':`<p>En el botón <b>🎟</b> (bajo el minimapa) está <b>🎨 Cosméticos y Pase</b>: hay <b>auras</b> (bajo tus pies), <b>estelas</b> (al caminar) y <b>diseños de nombre</b> (sobre tu cabeza, junto a tu nivel). Son solo adornos: no dan poder. Todos los ven los demás jugadores.</p><p>La tienda se paga con <b>dinero real</b> (una sola vez, por Stripe; necesitas ☁ tu cuenta de Google). Algunos son <b>exclusivos</b>: solo salen en el <b>Pase Premium</b> o dentro de un <b>Pack</b> (cada pack trae un nombre que no se vende suelto). Otros se ganan jugando (Fundador, Benefactor). Toca <b>Ponerme</b> para usar uno y otra vez para quitarlo, o <b>Quitar el que llevo</b>.</p><p><b>Pase de temporada:</b> 20 niveles; cada monstruo que matas da 1 punto y cada jefe 15 (40 puntos por nivel). La pista gratis da oro, pociones y cosméticos; la Premium da un premio en cada uno de los 20 niveles (oro y pociones más fuertes) y 5 cosméticos exclusivos que no se venden, el compañero 🐾 Lobito de escarcha (nivel 8) y un 🪬 Amuleto del Alma (nivel 16). Cada premio muestra su ícono animado.</p>`,
 'Raids y Ecos':`<p><b>⚔️ Raids de ciudad:</b> cada 4 horas (hora del Este: 0, 4, 8, 12, 16, 20) una ciudad es atacada durante 15 minutos. Llegan 5 oleadas de monstruos y a los 12 minutos aparece un <b>cabecilla</b>. Desde el Nv 10, acércate a la ciudad atacada y derrota al menos 10 enemigos para cobrar XP, oro, puntos del Pase y a veces equipo. Cinco minutos antes se avisa cuál ciudad será.</p><p><b>✨ Ecos del Vacío:</b> cada 10–16 minutos, desde el Nv 12, aparece cerca de ti una esfera de luz (dura 3 min). Entra y vence a los 7 monstruos reforzados en 90 segundos para un premio extra.</p>`,
 'Ayudantes':`<p><b>🧑‍🍳 Ayudantes</b> (desde nivel 20): en 🎟 → <b>Ayudantes</b> contratas por 7 días reales (hasta 28) a un <b>comerciante</b> (vende tus materiales desde donde estés), un <b>cocinero</b> (un pastel cada 5 min) o un <b>banquero</b> (deposita y retira oro). No te atienden en combate y el banquero no atiende con calavera.</p>`,
 'Mercader errante':`<p><b>🛒 Mercader errante</b> (desde nivel 10): en 🎟 → <b>Mercader</b> hay 4 ofertas que cambian cada lunes: lote de pociones con descuento, <b>Elixir de Saber</b> (+25% XP), <b>Elixir de Poder</b> (+15% daño) y un cofre de materiales. Cada oferta se compra una vez por semana; los elixires duran 30 min de combate.</p>`,
 'Imbuing':`<p><b>🔮 Imbuing</b> (desde nivel 15): en 🎟 → <b>Imbuing</b> encantas tu <b>arma</b> (Sed de sangre: roba vida · Vacío: roba maná · Golpe feroz: más daño) y tu <b>armadura</b> (Égida de piedra: menos daño recibido · Savia viva: regenera en combate). Hay 3 grados; cuestan oro, duran 20 min de <b>combate</b> y se acumulan hasta 60. Un encantamiento por ranura.</p>`,
 'Semana, Bosstiary y Charms':`<p><b>📋 Tareas semanales:</b> en 🎟 → <b>Semana</b> hay 3 de cazar y 3 de entregar materiales; cambian cada lunes. Dan XP, oro, puntos del Pase y puntos de charm, con premio extra si haces las 6.</p><p><b>👑 Bosstiary:</b> cada jefe que derrotas cuenta. A 5, 20 y 50 bajas ganas +2%, +4% y +6% de daño contra él, más puntos de charm.</p><p><b>🧿 Charms:</b> con los puntos de charm (los das el Bestiario, el Bosstiary y las tareas) desbloqueas Vigor (+8% daño), Égida (−8% daño recibido) y Saber (+6% XP). Cada uno vale para una criatura a la vez (necesitas 25 bajas) y cambiarlo cuesta oro.</p>`,
 'Fosa de Almas':`<p>Al derrotar criaturas (desde el Nv 10) a veces sueltan un <b>💠 Núcleo de alma</b> de su especie. Con el sacerdote → pestaña <b>Portales</b> gastas un núcleo y el portal te lleva a un claro fuera de la ciudad: 4 olas de esa criatura reforzada y una <b>ola final</b> enorme (4 min máximo, y solo se entra sin calavera ni combate). Si ganas cobras XP y oro, y ganas la <b>🧠 Maestría</b> de la criatura: +10% de XP contra ella para siempre. Si pierdes o se acaba el tiempo, el núcleo se consume.</p>`,
 'Portales':`<p>Cada templo tiene un <b>Portal del Vacío</b> (habla con el sacerdote → pestaña Portales). Lleva a los templos de otras ciudades, pero solo a las que ya descubriste caminando. El precio sube con la distancia y tu nivel. No funciona en combate ni con calavera.</p><p><b>🌍 Portal del jefe mundial:</b> mientras dura el evento del jefe mundial (miércoles, viernes, sábado y domingo, 8 PM ET) y el jefe esté en el mismo mapa, el sacerdote te lleva cerca de él por la mitad del precio de un viaje normal.</p>`,
 'Diario y logros':`<p><b>📅 Recompensa diaria:</b> desde el Nv 5, en el botón 🎟 → pestaña <b>Diario</b> reclamas oro y puntos del Pase una vez al día (el día cambia a medianoche, hora del Este de EE.UU.). Cada día seguido sube el premio hasta el día 7, que da 50% más; si faltas un día la racha empieza de nuevo. El 🎟 muestra un punto rojo cuando tienes algo por reclamar.</p><p><b>🏆 Logros:</b> pestaña <b>Logros</b>: niveles, monstruos y jefes derrotados, misiones, casa, gremio, montura, compañero y racha diaria. Cada uno da oro y puntos del Pase al reclamarlo. No dan cosméticos (esos son de pago) ni ventajas de combate.</p>`,
 'Sonido':`<p>El juego tiene <b>música</b> que cambia según dónde estés (ciudad, campo, cuevas, Grieta/Abismo y pelea de jefe) y <b>efectos</b> de golpes, pociones, monedas y subir de nivel. Puedes bajar o apagar cada uno en ⚙ Ajustes → Sonido.</p><p><b>✨ Rarezas:</b> cuando cae una montura o mascota rara suena una fanfarria con destello dorado, y al abrir tu mochila de muerte suena un tintineo con destello.</p>`,
 'Misiones y tiendas':`<p><b>🧭 Camino del novato:</b> tras tu primera misión con Garrus, 3 misiones cortas (Nv 2-3) te llevan por la ciudad: pociones, herrería, banco, templo y el Gremio. Los puntos de colores del minimapa marcan el siguiente objetivo (azul = visitar o recoger misión, verde = entregar, amarillo = cazar). </p><p><b>💨 Hechizos de utilidad (todas las vocaciones):</b> al terminar el Camino del novato, Brokk te enseña <b>Carrera</b> (Nv 3: +70% de velocidad 15 s, 30 s de espera) a cambio de 4 pieles de lobo, y Mirela te enseña <b>Luz</b> (Nv 4: iluminas mucho más a tu alrededor 90 s, útil de noche y en cuevas) si alejas 6 ratas gigantes. Aparecen en 🛡️ Equipo → Habilidades como cualquier poder.</p><p>Los NPC con <b>❗</b> tienen una misión; <b>❓</b> = ya puedes entregarla. Tu lista: 📜 (tecla J). Hay ${QUESTS.filter(q=>!q.daily).length} misiones del Nv 1 al ${Math.max(...QUESTS.map(q=>q.lv))}. Las de la Grieta (Nv 50-90) y las del Abismo Eterno (Nv 100-300) son cacerías de jefe en cadena: dan equipo, pociones, oro y mucha XP. Hay además 3 compañeros nuevos (Nv 140, 220 y 270).</p><p><b>📅 Cacerías diarias:</b> desde el Nv 15 los guardias, Lyra, Brokk y Khet ofrecen una cacería repetible (matar 30 monstruos de tu zona) que puedes hacer <b>una vez al día</b> cada una, con XP y oro. Solo aparecen las de tu tramo de nivel (si te pasas por mucho, dejan de salir).</p><table><tr><th>Misión</th><th>Nv</th><th>Quién</th></tr>${QUESTS.filter(q=>!q.daily).map(q=>`<tr><td>${q.n}</td><td>${q.lv}</td><td>${q.g}</td></tr>`).join('')}</table><p><b>Mirela (Alquimia), Lyra y Khet:</b> pociones y compra de materiales. <b>Brokk (Herrería):</b> reparar, forjar, comprar piezas de hierro y vender. <b>Aldric:</b> banco.</p><table><tr><th>Poción</th><th>Restaura</th><th>Precio</th><th>Nv</th></tr>${Object.keys(POTS).map(k=>`<tr><td>${POTS[k].n}</td><td>${POTS[k].v}</td><td>${gp(POTS[k].p)} <i class="cn"></i></td><td>${POTS[k].req}</td></tr>`).join('')}</table><p><b>🏠 Ciudad de residencia:</b> al terminar el tutorial eliges dónde vivir (Ciudad de OnlyCrash, Villa Fronda, Puerto Cieno o Puerto Palma). Ahí despiertas al morir. Puedes mudarte cuando quieras a cualquiera de las 10 ciudades: habla con su sacerdote, pestaña <b>Templo</b>, y pulsa <b>Hacerme residente</b>.</p><p><b>📖 Historia y Crónicas del Vacío:</b> habla con el tabernero de cada ciudad (y con Garrus en la capital) y abre la pestaña <b>Historia</b>: cuenta el pasado de la ciudad y de su sello. Las misiones <b>Crónicas del Vacío</b> son una cadena de 11 capítulos que empieza con Garrus y te lleva por las 9 ciudades (cada tabernero te manda con el siguiente) hasta volver a la capital; el último capítulo da un arma de premio.</p><p><b>🔒 Cámara de los Sellos:</b> al terminar las Crónicas del Vacío se abre una escalera sellada en la capital (al este del templo, Nv 34+). Abajo hay 2 pisos de cripta con esqueletos, cultistas, ghouls y el <b>Guardián del Décimo Sello</b>. Tres misiones de Garrus dan equipo de premio y cosméticos que solo se ganan aquí: <b>Aura de los Sellos</b>, <b>Estela de Cronista</b> y el <b>Nombre de Guardián de los Sellos</b> (se equipan en Cosméticos). Sin haber terminado las Crónicas la escalera no te deja pasar.</p><p><b>📜 Poderes de misión:</b> cada vocación tiene 5 poderes extra que se aprenden al cumplir una misión (y tener el nivel): «La Cámara de los Sellos» (Nv 42), «El Titán» (Nv 90), «Señor de la Tormenta» (Nv 140), «Sumo Sacerdote Eclipse» (Nv 220) y «El Primigenio» (Nv 290). Son poderes fuertes con recarga larga y maná alto (como un ataque final o una gran cura). Los ves marcados con 📜 en Habilidades y en la pestaña Poderes del gremio; al aprenderlos aparece un aviso y los colocas en tu barra en 🛡️ Equipo → Habilidades.</p><p><b>✨ Reliquias:</b> piezas únicas que no se compran. Traen un bonus extra (% de ataque, defensa, vida o maná) sobre un set base, y las de arma son exclusivas de tu vocación (espada de Caballero, arco de Paladín, bastón de Druida u Hechicero, garras de Monje). Dónde: las 3 misiones de la Cámara de los Sellos, la última «Cacería mayor» de cada ciudad (una reliquia por ciudad), las misiones «El Titán» (Nv 90) y «Sumo Sacerdote Eclipse» (Nv 220), que dan un arma única de tu vocación, «Señor de la Tormenta» (Nv 140) y «El Primigenio» (Nv 290), que también dan un arma única de tu vocación, el Guardián del Décimo Sello (15%), el Rey Lich (12%) y cada jefe del Abismo (Nv 110-300), que suelta una pieza única con 6% de probabilidad. Tope total de bonus: +15% ataque, +20% defensa, +15% vida y +20% maná (se probó con simulaciones de bots). Se ven en 🛡️ Equipo con su bonus ✨.</p><p><b>🗺 Cadenas por ciudad:</b> cada ciudad tiene ahora 3 misiones en la taberna (zona cercana) y 3 más de <b>zona profunda</b> con los monstruos más fuertes de su región; la última de cada cadena da un equipo de premio. Empiezan al terminar las de taberna (en la capital, habla con el Guardia).</p>`,
 'Mapa y zonas':`<p>El mundo mide 720×528 casillas (5 masas de tierra con las 10 ciudades) (la Isla Esmeralda, a la que se viaja en barco, tiene su propio mapa). Abre el mapa grande con <b>M</b> (o tocando el minimapa). El mapa empieza <b>oculto</b> y se va descubriendo mientras caminas; los nombres de las zonas aparecen al explorarlas. <b>Toca un punto del mapa y tu personaje camina hasta allí</b>. Las misiones activas ponen marcas en el mapa: <b>❗ amarillo</b> = dónde cazar o conseguir lo que pide, <b>❓ verde</b> = entrega, <b>❗ azul</b> = misión disponible. Se ven aunque esa zona aún no esté descubierta.</p><p><b>🌲 Naturaleza:</b> en la nieve hay pinos cubiertos de nieve y arbustos nevados; en la selva y la costa, palmeras y arbustos con bayas; en los pantanos, árboles retorcidos con musgo colgante y hongos que brillan, y arbustos oscuros; en el desierto, árboles muertos y arbustos secos; en las Tierras Quemadas, árboles quemados con brasas. Las rocas son grises, oscuras (ceniza), con musgo (cuevas, selva y pantano) o con nieve según la zona.</p><table><tr><th>Zona</th><th>Nivel</th><th>Qué hay</th></tr>
 <tr><td>Ciudad de OnlyCrash</td><td><span class="tg">segura</span></td><td>Alquimia, banco, herrería, taberna, casas y torre del vigía</td></tr>
 <tr><td>Aldea Escarcha (oeste)</td><td><span class="tg">segura</span></td><td>Aldea con taberna, herrería y casas</td></tr>
 <tr><td>Oasis de Khet (este)</td><td><span class="tg">segura</span></td><td>Aldea del desierto con alquimia y casas</td></tr>
 <tr><td>Muelles de los puertos</td><td><span class="tg">segura</span></td><td>Muelle con barco y el Capitán Ragnar (viajes a otros mapas, ver pestaña Viajes y mapas)</td></tr>
 <tr><td>Pradera Nevada</td><td>2-6</td><td>Zona inicial junto a la ciudad</td></tr><tr><td>Lago del Pescador</td><td>1+</td><td>Pesca y bichos suaves</td></tr>
 <tr><td>Bosque Helado / Bosque Antiguo</td><td>8-18</td><td>Bosques nevados al oeste</td></tr><tr><td>Costa Rota</td><td>10-18</td><td>Playa y naufragios</td></tr>
 <tr><td>Montaña del Vigía · Cordillera del Norte/Este</td><td>18-30</td><td>Montañas con minas y gruta</td></tr>
 <tr><td>Pantano Podrido · Marismas Podridas</td><td>15-25</td><td>Pantanos venenosos</td></tr>
 <tr><td>Glaciar Eterno</td><td>22-32</td><td>Hielo del norte</td></tr><tr><td>Desierto Dorado</td><td>25-35</td><td>Dunas y la Tumba del Sol</td></tr>
 <tr><td>Tierras Quemadas · Cordillera Ígnea</td><td>30+</td><td>Ceniza y lava; Forja del Abismo</td></tr><tr><td>🌀 Grieta del Vacío (portal en Tierras Quemadas)</td><td>50-100</td><td>5 reinos de 2 pisos cada uno, PvP libre. Cada piso 2 tiene un jefe y su salida lleva al siguiente reino: Umbral del Vacío (50) · Cementerio de Gigantes (60) · Fortaleza de Hielo Negro (70) · Núcleo del Magma (80) · Trono del Titán (90). El portal pide nivel 48 y cada reino pide 10 niveles más.</td></tr><tr><td>🕳️ Abismo Eterno (continúa desde el Trono del Titán)</td><td>100-300</td><td>20 reinos de 2 pisos con 3 monstruos y 1 jefe cada uno, PvP libre, uno cada 10 niveles: ${ABISMO.map((r,i)=>r[0]+' ('+(100+i*10)+')').join(' · ')}. Cada reino pide su nivel menos 2. Sus monstruos sueltan <b>Esquirlas del Abismo</b> para forjar los sets de Nv 110+.</td></tr></table>`,
 'Viajes y mapas':`<p><b>⚓ El barco:</b> en los <b>puertos</b> (Puerto Cieno, Aldea Escarcha, Ankrahmun, Darashia, Puerto Palma e Isla Brisa; todos zona segura) está el <b>Capitán Ragnar</b>. Las ciudades del interior (Capital, Villa Fronda, Kar-Dun y Oasis de Khet) no tienen puerto: se llega a pie por los caminos. Isla Brisa solo se alcanza en barco. Acércate y pulsa <b>E</b> (o toca su botón) → pestaña <b>Viajes</b>. Cada viaje <b>se paga</b>, y el mismo Capitán te espera en el puerto de cada mapa nuevo: para <b>volver o ir a otro mapa pagas otra vez</b>. Puedes viajar de un mapa a otro sin pasar por la ciudad.</p><p><b>Tarifa:</b> depende del nivel del mapa más difícil de los dos puertos (ida y vuelta cuestan igual). <b>Nivel mínimo:</b> si no lo tienes, el botón sale apagado. No se puede zarpar en pleno combate. Si mueres en un mapa nuevo reapareces en su puerto (sin pagar), no en la ciudad.</p><table><tr><th>Mapa</th><th>Nivel mínimo</th><th>Tarifa</th><th>Qué hay</th></tr>${FERRY.maps.map(m=>`<tr><td>${m.n}</td><td>${m.lv}</td><td>${m.lv>1?gp(FERRY.price(m.lv))+' oro':'desde '+gp(60)+' oro'}</td><td>${m.info}</td></tr>`).join('')}</table><p><b>🏝 Isla Esmeralda</b> (primer mapa nuevo): puerto seguro con el Capitán Ragnar y la Vigía Marisol; la <b>Selva Esmeralda</b> (Nv 22-32: panteras, gorilas y chamanes, con pantanos lentos) y, al norte por el camino de tierra, las <b>Ruinas del Norte</b> (Nv 26-36: bucaneros malditos y guardianes). Dejan los materiales de siempre (colmillos, garras, mena, cristal, huesos). El mapa grande (M) de la isla también empieza oculto y se descubre caminando. </p><p><b>❄ Isla de Hielo</b> (Nv 30-42): puerto seguro (Puerto Escarcha) con la Cazadora Ingrid; la <b>Taiga Helada</b> (Nv 30-38: lobos árticos, osos polares y espectros de escarcha) y, al norte, el <b>Glaciar Cristalino</b> (Nv 34-42: yetis, colosos de cristal helado y un templo helado). <b>Mazmorra:</b> Cripta de la Ventisca (2 pisos, entrada en el glaciar cerca del altar, Nv 34-44) con la <b>Reina de la Ventisca</b> de jefa. <b>Misiones:</b> 3 en cadena con la Cazadora Ingrid en el puerto.</p><p><b>🌋 Isla Volcánica</b> (Nv 36-48): Puerto Ceniza con el Vigía Cenizo; las <b>Laderas de Ceniza</b> (Nv 36-44: salamandras y diablillos de fuego) y el <b>Cráter del Volcán</b> (Nv 40-48: elementales de magma y gólems de obsidiana, con lagos de lava y la forja). No se camina sobre la lava. <b>Mazmorra:</b> Cámaras de Obsidiana (2 pisos, entrada en el cráter al oeste de la forja, Nv 40-50) con el <b>Coloso de Lava</b> de jefe. <b>Misiones:</b> 3 en cadena con el Vigía Cenizo en el puerto.</p><p><b>🏴‍☠️ Archipiélago Pirata</b> (Nv 34-46): Puerto Pirata con el Contramaestre Bruno; <b>Islotes Piratas</b> (Nv 34-42: cangrejos gigantes, contrabandistas, sirenas y piratas esqueleto) unidos por puentes de madera, y al norte la <b>Isla Calavera</b> (Nv 38-46: capitán espectral y tesoro). <b>Mazmorra:</b> Bodega del Naufragio (2 pisos, entrada en la Isla Calavera al este del altar, Nv 38-48) con <b>Barbaverde el Condenado</b> de jefe. <b>Misiones:</b> 3 en cadena con el Contramaestre Bruno en el puerto. En todas las islas el mapa grande empieza oculto y se descubre caminando.</p><p><b>📜 La historia de los tres sellos:</b> en cada puerto hay además un NPC con la historia de su jefe (Anciano Skarn, Herrera Brasa y Marinero Tuerto). Al cumplir las 3 cadenas (Ingrid, Cenizo y Bruno) el <b>Vigía Dorian</b>, en la ciudad, te da <b>Epílogo II · Los tres sellos</b> (Nv 48): tráele 10 esencias del Vacío (las sueltan los jefes, los espectros de escarcha y los capitanes espectrales) y recibes oro, pociones y una pieza de equipo.</p><p><b>🐉 Jefes mundiales de grupo:</b> en cada isla vaga un jefe enorme que solo cae con <b>3 a 5 jugadores</b> (👥 crea un grupo): el <b>Yeti Alfa</b> (Isla de Hielo, Nv 40), el <b>Titán de Ceniza</b> (Isla Volcánica, Nv 46) y el <b>Rey Cangrejo Abisal</b> (Archipiélago, Nv 42). Reaparecen cada 10 minutos y sueltan el doble de equipo, esencia del vacío y corazones. Cada isla tiene una misión de cacería con buena recompensa.</p><p><b>🎣 Pesca de isla y encargos:</b> cada puerto tiene un pescador (Ulla, Brasco, Rufo). Con ellos pescas peces exclusivos de la isla (trucha de glaciar, pez cristal, pez de magma, anguila de lava, atún pirata, langosta roja) y se venden bien. Los ancianos y herreros de cada isla tienen misiones secundarias de pesca y recolección.</p><p><b>🌍 Evento mundial con ranking:</b> los <b>miércoles, viernes, sábado y domingo a las 8:00 PM (hora del Este de EE.UU., ET)</b> aparece un jefe mundial durante 20 min, y rota entre el continente y las 3 islas (Yeti Alfa, Titán de Ceniza, Rey Cangrejo). El reloj ET y el próximo evento están bajo el minimapa. Su vida es compartida entre todos los jugadores; al caer ves el <b>ranking de daño</b> del top 5 y tu puesto. Hace falta aportar al menos 1.5% de su vida para el premio. Con poca probabilidad suelta un <b>drop raro ⭐</b> (equipo 2 niveles por encima). El top 3 del ranking gana cosméticos de Campeón (#1 aura + nombre + estela, #2 nombre + estela, #3 estela).</p><p><b>🌐 Monstruos compartidos:</b> en los mapas abiertos (continente e islas) todos los jugadores ven los <b>mismos monstruos</b>. Si peleas junto a otros, los monstruos pueden atacar a cualquiera de ustedes. Cada jugador que aporte al menos 8% del daño recibe la XP completa y las misiones cuentan. Las mazmorras siguen siendo privadas. Si hay algún problema puedes jugar solo abriendo el juego con <b>?solo=1</b> al final del enlace.<br><b>🏰 Mazmorras compartidas:</b> las mazmorras tampoco son privadas: si entras con otros, los monstruos son los mismos para todos (las grietas/rifts siguen siendo solo tuyas). <b>💀 Mochila al morir:</b> si hay más jugadores en el mapa, lo que sueltes queda en un cadáver visible que cualquiera puede saquear (el primero que llegue se lleva lo que quiera; dura 5 min). <b>👥 Grupo:</b> matar juntos en party da +10% de XP por cada compañero extra. <b>🐾 Rarezas de jefes:</b> los jefes mundiales de las islas pueden soltar (muy poco probable) una montura (V cambia entre varias) o una mascota.</p><p><b>💀 Botín:</b> los monstruos ya no sueltan el botín en el suelo: dejan un <b>cadáver</b>. Acércate y pulsa <b>E</b> (o el botón 💀 Lootear) para abrirlo y tomar lo que quieras o ✋ Tomar todo. El cadáver lo ven todos los jugadores del mapa: el que hizo más daño lo loot-ea primero (10 s de protección 🔒) y después puede tomarlo cualquiera. El cadáver se queda unos 5 min fresco, 5 podrido y 1 en huesos; el botín sin recoger dura 10 min (15 los jefes). Los jefes y eventos tienen un <b>drop raro ⭐</b> con poca probabilidad (4% jefes, 8% jefes de grupo). Los monstruos reaparecen más lento (~1 min, jefes 15 min, jefes de grupo 30 min).</p><p><b>🎵 Música:</b> cada isla tiene su propia música y ambiente: viento helado, rumor del volcán y mar con aire pirata.</p>`,
 'Mazmorras':`<table><tr><th>Mazmorra</th><th>Nivel</th><th>Entrada</th></tr>
 <tr><td>Cloacas (2 niveles) · jefe: el Carcelero</td><td>5-20</td><td>Ciudad</td></tr><tr><td>Cueva de los Naufragios · jefe</td><td>12-18</td><td>Costa Rota</td></tr>
 <tr><td>Cripta Olvidada (2 niveles) · Rey Lich</td><td>20-32</td><td>Marismas, suroeste</td></tr><tr><td>Mina de Cristal (2 niveles) · jefe</td><td>20-32</td><td>Norte de la ciudad</td></tr>
 <tr><td>Gruta Helada (2 niveles) · Corazón de Hielo</td><td>26-36</td><td>Glaciar, norte</td></tr><tr><td>Tumba del Sol (2 niveles) · Faraón</td><td>28-40</td><td>Desierto Dorado</td></tr>
 <tr><td>Nido de la Reina Araña (2 niveles) · Reina Araña</td><td>14-24</td><td>Bosque Antiguo, suroeste (30,86)</td></tr>
 <tr><td>Forja del Abismo (2 niveles) · Corazón de Magma</td><td>36-42+</td><td>Cordillera Ígnea</td></tr>
 <tr><td>Templo Hundido (2 niveles) · Kraken Menor</td><td>40-52</td><td>Marismas Podridas (58,116)</td></tr>
 <tr><td>Fortaleza de Morgath (3 pisos) · Morgath, el Señor Oscuro</td><td>46-60+</td><td>Cordillera del Norte (126,14)</td></tr></table><p>Cuidado con las trampas: pinchos, fuego y fosos (un foso te baja al nivel de abajo). Villano de la historia: <b>Morgath, el Carcelero del Abismo</b>. Cada reino del Abismo Eterno tiene sus propios monstruos (tanque, rápido, a distancia y jefe) con arte único.</p>`,
 'Ciudades y NPC':`<p><b>🏰 Murallas:</b> la Ciudad de OnlyCrash, la Aldea Escarcha y el Oasis de Khet están rodeadas por un muro redondeado con torres y puertas (cada una con farolas). Todo lo que necesitas —casas, banco, Sala del Depot, templo, tiendas— está dentro, en zona segura; afuera están los monstruos. Cada ciudad tiene su centro propio: <b>fuente</b> en la Ciudad, <b>hoguera</b> en Escarcha y <b>estanque</b> en Khet. El Puerto de la Isla Esmeralda también tiene su muro con una puerta al norte y el muelle abierto al mar. </p><p>Habla con los NPC con <b>E</b> cuando estés cerca. Las puertas se abren al acercarte; los interiores tienen muebles, chimeneas y luz propia.</p><table><tr><th>Lugar</th><th>NPC</th></tr><tr><td>Alquimia</td><td>Mirela</td></tr><tr><td>Banco</td><td>Tesorero Aldric</td></tr><tr><td>Herrería</td><td>Brokk</td></tr><tr><td>Taberna</td><td>Lirael</td></tr><tr><td>Muelle</td><td>Capitán Ragnar: su barco te lleva a otros mapas (pestaña Viajes)</td></tr></table>`
};
(()=>{const tabs=$('#gtabs'),body=$('#gbody');Object.keys(GUIDE).forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{[...tabs.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');body.innerHTML=GUIDE[k]};tabs.appendChild(b);if(i===0)b.click()})})();
$('#bGu').onclick=()=>{showPanel('#pEq',false);showPanel('#pBi',false);showPanel('#pMap',false);showPanel('#pGu')};$('#xGu').onclick=()=>showPanel('#pGu',false);

/* ---------- panel de habilidades (Ajustes) ---------- */
(function(){const p=document.createElement('div');p.id='pSk';p.className='panel card';document.body.appendChild(p);let rc=null;
 function render(){rc=rc||hero.race;const k=kitOf(rc),mine=rc===hero.race;
  p.innerHTML='<h3>⚔ Habilidades <span class="x" id="xSk">×</span></h3><div class="pills" style="flex-wrap:wrap;gap:4px">'+RACES.map(r=>'<button data-r="'+r.id+'" class="'+(r.id===rc?'on':'')+'" style="flex:none;padding:5px 7px">'+r.n+'</button>').join('')+'</div>'
  +'<div style="margin:6px 0">'+raceStatsHtml(RACES.find(r=>r.id===rc))+'</div><div style="opacity:.75;margin:6px 0 4px">'+(mine?'Tu raza · Nv '+hero.lv+'. La básica está en la barra 1; las demás se desbloquean al subir de nivel.':'Kit de otra raza (solo para mirar).')+'</div>'
  +'<table style="width:100%">'+k.map(s=>{const lock=mine&&(hero.lv<s.lv||!skOk(s));return '<tr style="'+(lock?'opacity:.45':'')+'"><td style="font-size:18px">'+s.ic+'</td><td><b>'+s.n+(s.q?' 📜':'')+'</b><br><span style="opacity:.8;font-size:10.5px">'+fxDesc(s.fx)+'</span></td><td style="white-space:nowrap">'+(lock?'🔒 ':'')+'Nv '+s.lv+(s.q?' · misión':'')+'<br><span style="opacity:.8;font-size:10.5px">🔵'+s.mp+' · ⏱'+s.cd+'s</span></td></tr>'}).join('')+'</table>'}
 p.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){rc=b.dataset.r;render()}else if(e.target.id==='xSk')showPanel('#pSk',false)});
 const open=$('#sSk');if(open)open.onclick=()=>{showPanel('#pSet',false);rc=hero.race;render();showPanel('#pSk')}})();
