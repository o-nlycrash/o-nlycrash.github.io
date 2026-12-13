'use strict';
/* =========================================================
   SALA DEL DEPOT (como Tibia): en cada ciudad hay un edificio con casillas. Al pararte en una casilla (frente a un cofre)
   abres TU depot de esa ciudad. Las casillas van en pares con un mostrador en medio: dos jugadores se paran cada uno en su lado
   y se pasan objetos y oro (intercambio con confirmación de los dos, en tiempo real por Firebase).
   Nodo RTDB: tr/<ciudad>/p<par>/<a|b> = {u,n,it:{id:n},g,okh,sent,got,t}
   ========================================================= */
const SALA=(()=>{
const TN={ciudad:'Ciudad de OnlyCrash',escarcha:'Aldea Escarcha',khet:'Oasis de Khet'};
const MAXT=8,WAIT=45000,STALE=300000;
const R={b:null,data:{a:null,b:null},off:null,err:'',busy:0,frz:null,sentAt:0,joinedKey:''};
let P,BOX,tab='Depot',lastKey='';
const ok=()=>!!(window.CLOUD&&CLOUD.user&&CLOUD.rt&&CLOUD.uid&&CLOUD.uid());
const nm=()=>(hero.name||'Jugador').slice(0,14);
const surf=()=>typeof LEVELS!=='undefined'&&LEVELS.sur&&LV===LEVELS.sur;
const save=()=>{try{saveGame()}catch(e){}};
const dd=t=>{const d=hero.depot||(hero.depot={});return d[t]||(d[t]={})};
const name=i=>stashInfo(i).n,ico=i=>stashInfo(i).ic;
const pairRef=b=>CLOUD.rt.DB.ref(CLOUD.rt.db,'tr/'+b.town+'/p'+b.p);
const myRef=b=>CLOUD.rt.DB.ref(CLOUD.rt.db,'tr/'+b.town+'/p'+b.p+'/'+b.side);
const oth=()=>R.b?(R.b.side==='a'?'b':'a'):'a';
const me=()=>R.data[R.b.side],ot=()=>R.data[oth()];
/* en qué casilla está el héroe */
function boothAt(){
  if(!surf()||typeof SALAS==='undefined')return null;
  const tx=Math.floor(hero.x/TS),ty=Math.floor((hero.y-4)/TS);
  for(const s of SALAS)for(let p=0;p<s.pairs*(s.rows||1);p++)for(const side of ['a','b']){const c=salaStand(s,p,side);if(c.x===tx&&c.y===ty)return {town:s.town,p,side,key:s.town+p+side}}
  return null}
const sortIt=it=>{const o={};Object.keys(it||{}).sort().forEach(k=>{if(it[k]>0)o[k]=it[k]});return o};
const sideStr=d=>d?JSON.stringify(sortIt(d.it))+':'+(d.g||0):'-';
const canon=()=>'A'+sideStr(R.data.a)+'|B'+sideStr(R.data.b);
const both=()=>!!(R.data.a&&R.data.b&&R.data.a.u&&R.data.b.u);

/* ---------- presencia / escucha ---------- */
async function join(b){
  if(!ok()||R.b&&R.b.key===b.key)return;
  R.b=b;R.data={a:null,b:null};R.err='';R.frz=null;
  try{const {DB}=CLOUD.rt;
    await DB.set(myRef(b),{u:CLOUD.uid(),n:nm(),it:{},g:0,okh:'',sent:'',got:'',t:Date.now()});
    try{DB.onDisconnect(myRef(b)).remove()}catch(e){}
    R.off=DB.onValue(pairRef(b),snap=>{if(!R.b||R.b.key!==b.key)return;const v=snap.val()||{};R.data={a:v.a||null,b:v.b||null};step();redraw()},e=>{R.err='No se pudo conectar ('+((e&&e.code)||e)+')';redraw()});
  }catch(e){R.err=/PERMISSION/i.test((e&&e.code)||String(e))?'El intercambio aún no está activado en el servidor.':'No se pudo conectar ('+((e&&e.code)||e)+')';R.joinedKey='';R.b=null;redraw()}}
async function leave(){
  const b=R.b;if(!b)return;R.b=null;
  try{if(R.off)R.off()}catch(e){}R.off=null;
  if(ok()&&!(hero.tradeP&&hero.tradeP.st===2)){try{await CLOUD.rt.DB.remove(myRef(b))}catch(e){}}
  R.data={a:null,b:null}}
async function upd(o){if(!R.b||!ok())return;o.t=Date.now();try{await CLOUD.rt.DB.update(myRef(R.b),o)}catch(e){R.err='No se pudo enviar ('+((e&&e.code)||e)+')';redraw()}}

/* ---------- ofertas ---------- */
function setOffer(it,g){const m=me();if(!m)return;const o=Object.assign({},m,{it:sortIt(it),g:Math.max(0,Math.min(g|0,hero.gold))});R.data[R.b.side]=o;upd({it:o.it,g:o.g,okh:''});redraw()}
function offAdd(id,n){const m=me();if(!m||m.okh)return;const it=Object.assign({},m.it||{});const have=dd(R.b.town)[id]||0;
  if(!it[id]&&Object.keys(sortIt(it)).length>=MAXT){toast('Máximo '+MAXT+' tipos de objeto por oferta',1500);return}
  it[id]=Math.min(have,(it[id]||0)+(n==='all'?have:+n||1));setOffer(it,m.g||0)}
function offRem(id,n){const m=me();if(!m||m.okh)return;const it=Object.assign({},m.it||{});it[id]=n==='all'?0:Math.max(0,(it[id]||0)-(+n||1));setOffer(it,m.g||0)}
function offGold(v){const m=me();if(!m||m.okh)return;setOffer(m.it||{},v==='clear'?0:(m.g||0)+(+v||0))}
function accept(){if(!both())return;const m=me();if(!m)return;
  const t=R.b.town,d=dd(t);for(const k in sortIt(m.it))if((d[k]||0)<m.it[k]){toast('Ya no tienes eso en el depot',1500);return}
  if((m.g||0)>hero.gold){toast('No tienes tanto oro encima',1500);return}
  const c=canon();upd({okh:c});}
function unaccept(){upd({okh:''})}

/* ---------- ejecución: deducir lo mío → ver que el otro también → recibir lo suyo ---------- */
function step(){
  if(!R.b||!both())return;const m=me(),o=ot(),c=canon(),t=R.b.town;
  if(m.okh===c&&o.okh===c){
    if(m.sent!==c&&!(hero.tradeP&&hero.tradeP.c===c)){
      const d=dd(t),it=sortIt(m.it);
      for(const k in it)if((d[k]||0)<it[k]){upd({okh:''});toast('Intercambio cancelado: te falta algo',1800);return}
      if((m.g||0)>hero.gold){upd({okh:''});toast('Intercambio cancelado: te falta oro',1800);return}
      for(const k in it){d[k]-=it[k];if(d[k]<=0)delete d[k]}hero.gold-=(m.g||0);
      R.frz={my:{it,g:m.g||0},rc:{it:sortIt(o.it),g:o.g||0}};R.sentAt=Date.now();
      hero.tradeP={st:1,c,town:t,my:R.frz.my,rc:R.frz.rc,ts:Date.now()};save();try{ui()}catch(e){}
      upd({sent:c});return}
    if(m.sent===c&&o.sent===c&&m.got!==c&&hero.tradeP&&hero.tradeP.c===c){
      const rc=hero.tradeP.rc,d=dd(t);for(const k in rc.it)d[k]=(d[k]||0)+rc.it[k];hero.gold+=rc.g;
      hero.tradeP=null;save();try{ui()}catch(e){}
      toast('🤝 Intercambio listo con '+o.n,2600);upd({got:c});return}
  }
  if(m.got&&(o.got===m.got||o.sent!==m.got)){upd({it:{},g:0,okh:'',sent:'',got:''});R.frz=null}}
/* si el otro nunca confirma el envío, devuelvo lo mío */
function watchdog(){
  const tp=hero.tradeP;if(!tp||tp.st!==1)return;
  if(Date.now()-(R.sentAt||tp.ts)<WAIT)return;
  const o=R.b&&R.data[oth()];
  if(o&&o.sent===tp.c)return;
  const d=dd(tp.town);for(const k in tp.my.it)d[k]=(d[k]||0)+tp.my.it[k];hero.gold+=tp.my.g;hero.tradeP=null;save();try{ui()}catch(e){}
  if(R.b)upd({okh:'',sent:'',got:''});toast('El otro jugador no confirmó: te devolví lo tuyo',2600);redraw()}

/* ---------- panel ---------- */
const row=(k,n,act)=>'<div class="row"><span class="nm">'+ico(k)+' '+name(k)+' ×'+n+'</span><button class="sb" data-s="'+act+':'+k+':1">×1</button><button class="sb" data-s="'+act+':'+k+':10">×10</button><button class="sb go" data-s="'+act+':'+k+':all">Todo</button></div>';
function depotHTML(){DEPOT.setTown(R.b?R.b.town:lastTown);return DEPOT.html().replace(/data-a="(ddep|dwd|ddepall)/g,'data-s="$1')}
let lastTown='ciudad';
function listOf(it){const k=Object.keys(sortIt(it));return k.length?k.map(x=>'<div class="row"><span class="nm">'+ico(x)+' '+name(x)+' ×'+it[x]+'</span></div>').join(''):'<div class="note" style="margin:2px 0">Nada</div>'}
function tradeHTML(){
  if(!ok())return '<div class="note">🔒 Para intercambiar inicia sesión con Google en <b>Ajustes → Nube</b>.</div>';
  if(R.err)return '<div class="note" style="color:#ff9a8a">'+R.err+'</div>';
  if(!R.b)return '<div class="note">Conectando…</div>';
  const m=me(),o=ot(),t=R.b.town;
  if(!both())return '<div class="note">🤝 Esperando a otro jugador en la casilla de <b>enfrente</b> (al otro lado del mostrador). Cuando llegue, los dos ponen lo que ofrecen y confirman.</div>';
  const c=canon(),mOk=m.okh===c,oOk=o.okh===c,busy=hero.tradeP&&hero.tradeP.c===c;
  let h='<div class="note">🤝 Intercambiando con <b>'+(o.n||'?')+'</b>. Si cualquiera cambia su oferta, hay que volver a confirmar.</div>';
  h+='<h4>Tu oferta'+(mOk?' ✔':'')+'</h4>'+listOf(m.it)+'<div class="row"><span class="nm"><i class="cn"></i> Oro: <b>'+gp(m.g||0)+'</b></span>'+[['+100','10'],['+1.000','100'],['+10.000','1000']].map(x=>'<button class="sb" data-s="og:'+x[1]+'" '+(mOk?'disabled':'')+'>'+x[0]+'</button>').join('')+'<button class="sb" data-s="og:clear" '+(mOk?'disabled':'')+'>0</button></div>';
  const ks=Object.keys(sortIt(m.it||{}));
  if(ks.length&&!mOk)h+=ks.map(k=>'<div class="row"><span class="nm" style="opacity:.8">quitar '+ico(k)+' '+name(k)+'</span><button class="sb" data-s="or:'+k+':1">−1</button><button class="sb" data-s="or:'+k+':all">Quitar</button></div>').join('');
  h+='<h4>Oferta de '+(o.n||'?')+(oOk?' ✔':'')+'</h4>'+listOf(o.it)+'<div class="row"><span class="nm"><i class="cn"></i> Oro: <b>'+gp(o.g||0)+'</b></span></div>';
  h+='<div style="text-align:center;margin:8px 0">'+(busy?'<span class="note">Intercambiando…</span>':mOk?'<button class="sb" data-s="unok">Quitar mi confirmación</button> <span class="note">Esperando al otro…</span>':'<button class="sb go" data-s="ok">✔ Confirmar intercambio</button>')+'</div>';
  const d=dd(t),inv=Object.keys(d).filter(k=>d[k]>0&&!(m.it&&m.it[k]>=d[k]));
  if(!mOk)h+='<h4>Tu depot de '+TN[t]+' (toca para ofrecer)</h4>'+(inv.length?inv.map(k=>row(k,d[k]-((m.it&&m.it[k])||0),'oa')).join(''):'<div class="note">No queda nada por ofrecer. Guarda cosas en la pestaña Depot.</div>');
  return h}
function paint(){
  if(!P||P.style.display!=='block')return;
  const t=R.b?R.b.town:lastTown;
  let h='<h3>📦 Sala del Depot · '+TN[t]+' <span class="x" data-s="close">×</span></h3><div class="tabs">'+['Depot','Intercambio'].map(x=>'<button class="'+(x===tab?'on':'')+'" data-s="tab:'+x+'">'+x+'</button>').join('')+'</div>';
  h+=tab==='Depot'?depotHTML():tradeHTML();
  const sc=P.scrollTop;P.innerHTML=h;P.scrollTop=sc}
function redraw(){try{paint()}catch(e){}}
function onClick(e){const t=e.target.closest('[data-s]');if(!t||t.disabled)return;const a=t.dataset.s.split(':'),k=a[0];
  if(k==='close'){showPanel('#pSala',false);return}
  if(k==='tab'){tab=a[1];if(tab==='Intercambio'&&R.b===null&&lastB)join(lastB)}
  else if(k==='ddep'){DEPOT.setTown(R.b.town);DEPOT.dep(a[1],a[2])}
  else if(k==='dwd'){DEPOT.setTown(R.b.town);DEPOT.wd(a[1],a[2])}
  else if(k==='ddepall'){DEPOT.setTown(R.b.town);DEPOT.depAll()}
  else if(k==='oa')offAdd(a[1],a[2]);else if(k==='or')offRem(a[1],a[2]);else if(k==='og')offGold(a[1]);
  else if(k==='ok')accept();else if(k==='unok')unaccept();
  paint()}
let lastB=null;
function openPanel(t){if(t)tab=t;showPanel('#pSala',true);paint()}
function tick(){
  const b=boothAt();BOX.style.display=b?'flex':'none';
  if(b){lastB=b;lastTown=b.town;if(b.key!==lastKey){lastKey=b.key;if(R.b)leave();if(ok())join(b);toast('📦 Casilla del depot de '+TN[b.town]+' · abre tu cofre con el botón',2200)}}
  else if(lastKey){lastKey='';lastB=null;leave();if(P.style.display==='block')showPanel('#pSala',false);DEPOT.setTown(null)}
  if(b&&R.b){if(Date.now()-((me()||{}).t||0)>120000)upd({});}
  watchdog();if(P.style.display==='block'&&b)paint()}
/* si me cerré en mitad de un intercambio: completo (st 2) o devuelvo */
function recover(){const tp=hero.tradeP;if(!tp)return;
  if(Date.now()-tp.ts<WAIT*2)return;
  const d=dd(tp.town);for(const k in tp.my.it)d[k]=(d[k]||0)+tp.my.it[k];hero.gold+=tp.my.g;hero.tradeP=null;save();try{ui()}catch(e){}
  toast('Un intercambio quedó a medias: te devolví lo tuyo',3000)}
function init(){
  P=document.createElement('div');P.id='pSala';P.className='panel card';document.body.appendChild(P);P.addEventListener('click',onClick);
  BOX=document.createElement('div');BOX.id='salaBox';BOX.style.cssText='position:fixed;right:8px;top:44%;display:none;flex-direction:column;gap:8px;z-index:9';
  [['📦','Abrir mi depot','Depot'],['🤝','Intercambiar','Intercambio']].forEach(x=>{const b=document.createElement('button');b.textContent=x[0];b.title=x[1];
    b.style.cssText='width:44px;height:44px;border-radius:50%;border:2px solid #ffd98a;background:rgba(30,24,16,.82);color:#fff;font-size:22px';
    b.onclick=()=>{if(x[2]==='Intercambio'&&!R.b&&lastB)join(lastB);openPanel(x[2])};BOX.appendChild(b)});
  document.body.appendChild(BOX);setInterval(tick,250);
  let tries=0;const w=setInterval(()=>{tries++;if(typeof hero!=='undefined'&&hero.lv){clearInterval(w);setTimeout(recover,2500)}else if(tries>60)clearInterval(w)},700)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
return {boothAt,join,leave,accept,offAdd,offRem,offGold,openPanel,R,canon,step};
})();
