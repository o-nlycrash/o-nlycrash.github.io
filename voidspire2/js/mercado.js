'use strict';
/* =========================================================
   MERCADO de jugadores por ciudad (como el Market de Tibia). Se usa desde el banco (pestaña Mercado).
   - Vendes desde el depot de la ciudad; lo comprado llega al depot de esa ciudad.
   - Ofertas en Realtime Database: mk/<ciudad>/<id> = {u,n,i,q,p,t,[b,bn,bd,sc]}. Pago por oferta completa.
   - Comisión 2% al publicar (mín. 1). Máx. 10 ofertas activas por jugador. Requiere sesión de Google (Ajustes → Nube).
   ========================================================= */
const MKT=(()=>{
const TOWN_OF={'Tesorero Aldric':'ciudad','Tesorera Wyn':'escarcha','Tesorero Amun':'khet','Tesorero Hakim':'ankra','Tesorera Mara':'pantano','Tesorero Elarion':'bosque','Tesorero Marino':'brisa','Tesorera Nalani':'palma','Tesorero Jamal':'darashia','Tesorero Durgan':'montana'};
const TN={ciudad:'Ciudad de OnlyCrash',escarcha:'Aldea Escarcha',khet:'Oasis de Khet',pantano:'Puerto Cieno',bosque:'Villa Fronda',brisa:'Isla Brisa',palma:'Puerto Palma',darashia:'Darashia',montana:'Kar-Dun'};
const MAXO=10,FEE=.02;
const S={offers:[],busy:0,err:'',town:'ciudad',at:0,loadedTown:''};
const town=()=>(typeof npcUI!=='undefined'&&npcUI&&TOWN_OF[npcUI.n.n])||'ciudad';
const ok=()=>!!(window.CLOUD&&CLOUD.user&&CLOUD.rt&&CLOUD.uid&&CLOUD.uid());
const me=()=>CLOUD.uid();
const nm=()=>(hero.name||'Jugador').slice(0,14);
const D=t=>{const d=hero.depot||(hero.depot={});return d[t]||(d[t]={})};
const redraw=()=>{try{if(npcUI&&npcUI.tab==='Mercado')renderNpc()}catch(e){}};
const rf=(t,id)=>CLOUD.rt.DB.ref(CLOUD.rt.db,'mk/global'+(id?'/'+id:''));
const save=()=>{try{saveGame()}catch(e){}};
const fail=e=>{const c=(e&&e.code)||String(e);S.err=/PERMISSION/i.test(c)?'El Mercado aún no está activado en el servidor.':'No se pudo conectar ('+c+')';};
async function refresh(force){const t=town();if(!ok()||S.busy)return;if(!force&&S.loadedTown===t&&Date.now()-S.at<15000)return;
  S.busy=1;S.err='';redraw();
  try{const {DB}=CLOUD.rt;const snap=await DB.get(DB.query(rf(t),DB.orderByChild('t'),DB.limitToLast(150)));const a=[];
    snap.forEach(c=>{const v=c.val();if(v)a.push(Object.assign({id:c.key},v))});S.offers=a.sort((x,y)=>y.t-x.t);S.town=t;S.loadedTown=t;S.at=Date.now();
    await settle(t,a)}
  catch(e){fail(e);S.at=Date.now();S.loadedTown=t}
  S.busy=0;redraw()}
/* recuperar lo pendiente: compras que no llegaron, cobros de ventas y limpieza */
async function settle(t,a){const {DB}=CLOUD.rt,u=me();
  for(const o of a){
    if(o.b===u&&!o.bd){const r=await DB.runTransaction(rf(t,o.id),c=>(c&&c.b===u&&!c.bd)?Object.assign(c,{bd:true}):undefined);
      if(r.committed){D(t)[o.i]=(D(t)[o.i]||0)+o.q;save();toast('📦 Te llegó al depot: '+nameOf(o.i)+' ×'+o.q,2600)}}
    if(o.u===u&&o.b&&!o.sc){const r=await DB.runTransaction(rf(t,o.id),c=>(c&&c.u===u&&c.b&&!c.sc)?Object.assign(c,{sc:true}):undefined);
      if(r.committed){hero.gold+=o.p;save();toast('💰 Vendiste '+nameOf(o.i)+' ×'+o.q+' por '+gp(o.p)+' <i class="cn"></i>',3000);try{ui()}catch(e){}}}
    if(o.bd&&o.sc&&(o.u===u||o.b===u)){try{await DB.remove(rf(t,o.id))}catch(e){}}}
  S.offers=S.offers.filter(o=>!(o.bd&&o.sc))}
const nameOf=i=>stashInfo(i).n;
async function buy(id){const t=town(),o=S.offers.find(x=>x.id===id);if(!o||!ok()||S.busy)return;
  if(o.u===me()){toast('Es tu propia oferta',1200);return}
  if(hero.gold<o.p){toast('No te alcanza el oro',1400);return}
  S.busy=1;redraw();
  try{const {DB}=CLOUD.rt,u=me();const r=await DB.runTransaction(rf(t,id),c=>(c&&!c.b)?Object.assign(c,{b:u,bn:nm()}):undefined);
    if(!r.committed){toast('Esa oferta ya no está disponible',1800)}
    else{hero.gold-=o.p;D(t)[o.i]=(D(t)[o.i]||0)+o.q;save();try{ui()}catch(e){}
      toast('🛒 Comprado: '+nameOf(o.i)+' ×'+o.q+'. Está en tu depot de '+TN[t],3200);
      try{await DB.update(rf(t,id),{bd:true})}catch(e){}}}
  catch(e){fail(e)}
  S.busy=0;await refresh(true)}
async function sell(i){const t=town();if(!ok()){toast('Inicia sesión con Google (Ajustes → Nube) para usar el Mercado',2600);return}
  const have=D(t)[i]||0;if(!have)return;
  if(S.offers.filter(o=>o.u===me()&&!o.b).length>=MAXO){toast('Máximo '+MAXO+' ofertas activas',1800);return}
  let q=parseInt(prompt('¿Cuántas unidades vendes? (tienes '+have+')',String(have)),10);if(!q||q<1)return;q=Math.min(q,have);
  let pg=parseInt(String(prompt('Precio TOTAL por las '+q+' unidades, en gp (oro). Comisión 2%.',String(100*GM))).replace(/[^0-9]/g,''),10);if(!pg||pg<1)return;let p=Math.max(1,Math.round(pg/GM));p=Math.min(p,100000000);
  const fee=Math.max(1,Math.round(p*FEE));if(hero.gold<fee){toast('Necesitas '+fee+' de oro para la comisión',1800);return}
  S.busy=1;redraw();
  D(t)[i]-=q;if(D(t)[i]<=0)delete D(t)[i];hero.gold-=fee;
  try{const {DB}=CLOUD.rt;const nr=DB.push(rf(t));await DB.set(nr,{u:me(),n:nm(),i,q,p,t:Date.now()});save();try{ui()}catch(e){}
    toast('🏷 Oferta publicada: '+nameOf(i)+' ×'+q+' por '+gp(p)+' gp',2600)}
  catch(e){D(t)[i]=(D(t)[i]||0)+q;hero.gold+=fee;fail(e)}
  S.busy=0;await refresh(true)}
async function cancel(id){const t=town(),o=S.offers.find(x=>x.id===id);if(!o||!ok()||S.busy)return;
  S.busy=1;redraw();
  try{const {DB}=CLOUD.rt,u=me();const r=await DB.runTransaction(rf(t,id),c=>(c&&c.u===u&&!c.b)?null:undefined);
    if(r.committed){D(t)[o.i]=(D(t)[o.i]||0)+o.q;save();toast('Oferta cancelada: vuelve a tu depot',2000)}else toast('Ya se vendió',1500)}
  catch(e){fail(e)}
  S.busy=0;await refresh(true)}
function html(){const t=town();refresh(false);
  let h='<div class="note">🏪 <b>Mercado global</b>: lo ven jugadores de todas las ciudades. Vendes desde el <b>depot de '+TN[t]+'</b> y lo que compras llega al depot de la ciudad donde lo recojas. Comisión de 2% al publicar.</div>';
  if(!ok())return h+'<div class="note">🔒 Para usar el Mercado inicia sesión con Google en <b>Ajustes → Nube</b>.</div>';
  h+='<div style="text-align:right;margin:4px 0"><button class="sb" data-a="mrefresh">'+(S.busy?'Cargando…':'↻ Actualizar')+'</button></div>';
  if(S.err)h+='<div class="note" style="color:#ff9a8a">'+S.err+'</div>';
  const u=me(),mine=S.offers.filter(o=>o.u===u&&!o.b&&S.loadedTown===t),open=S.offers.filter(o=>!o.b&&o.u!==u&&S.loadedTown===t);
  h+='<h4>Tus ofertas ('+mine.length+'/'+MAXO+')</h4>'+(mine.length?mine.map(o=>'<div class="row"><span class="nm">'+stashInfo(o.i).ic+' '+nameOf(o.i)+' ×'+o.q+'<span class="sub">'+gp(o.p)+' <i class="cn"></i></span></span><button class="sb" data-a="mcancel:'+o.id+'">Cancelar</button></div>').join(''):'<div class="note">No tienes ofertas activas.</div>');
  h+='<h4>Ofertas de otros jugadores</h4>'+(open.length?open.slice(0,60).map(o=>'<div class="row"><span class="nm">'+stashInfo(o.i).ic+' '+nameOf(o.i)+' ×'+o.q+'<span class="sub">'+o.n+' · '+gp(o.p)+' <i class="cn"></i></span></span><button class="sb go" data-a="mbuy:'+o.id+'" '+(hero.gold<o.p||S.busy?'disabled':'')+'>Comprar</button></div>').join(''):'<div class="note">'+(S.busy?'Buscando…':'No hay ofertas por ahora.')+'</div>');
  const d=D(t),ks=Object.keys(d).filter(k=>d[k]>0&&stashIds().includes(k));
  h+='<h4>Vender desde tu depot</h4>'+(ks.length?ks.map(k=>'<div class="row"><span class="nm">'+stashInfo(k).ic+' '+nameOf(k)+' ×'+d[k]+'</span><button class="sb" data-a="msell:'+k+'" '+(S.busy?'disabled':'')+'>Vender</button></div>').join(''):'<div class="note">Tu depot de aquí está vacío. Guarda cosas en la Sala del Depot de esta ciudad.</div>');
  return h}
return {html,refresh,buy,sell,cancel};
})();
