/* Grupos: hasta 5 jugadores comparten la XP de cada monstruo que mate cualquiera del grupo (estilo Tibia).
   - Reciben XP los miembros del grupo en el mismo mapa y a menos de 1600 px de quien mató.
   - Nivel mínimo para compartir: 2/3 del nivel más alto cercano (evita subir a un nivel bajo "de mochila").
   - Cada uno recibe: XP base x su penalización de nivel (sin bonus por monstruos más fuertes) x (1 + 10% por compañero extra) / N.
   - Jefes también se reparten; el botín y las misiones cuentan solo para quien mató. */
const PT=(()=>{
  const MAXM=5,RANGE=1600,FRESH=12000;
  let pid=null,members=new Map(),unsub=null,loop=null,lastHb=0,lastSeq=0,baseline=false,lastEv=new Map(),lastHh=new Map(),lastHl=new Map(),hq=[],hqT=0,panel=null;
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const me=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||(loop&&loop.uid)||null;
  // ---- transporte: Realtime Database, o BroadcastChannel para pruebas (?ptloop=1) ----
  const T={
    path:p=>'pt/'+pid+(p?'/'+p:''),
    set(p,v){if(loop)return loop.set(T.path(p),v);const r=rt();if(r)r.DB.set(r.DB.ref(r.db,T.path(p)),v).catch(()=>{})},
    del(p){if(loop)return loop.set(T.path(p),null);const r=rt();if(r)r.DB.remove(r.DB.ref(r.db,T.path(p))).catch(()=>{})},
    watch(cb){if(loop)return loop.watch(T.path(''),cb);const r=rt();if(!r)return null;return r.DB.onValue(r.DB.ref(r.db,T.path('')),s=>cb(s.val()))},
    od(p){if(loop)return;try{const r=rt();r.DB.onDisconnect(r.DB.ref(r.db,T.path(p))).remove()}catch(e){}}
  };
  function useLoop(uid){const bc=new BroadcastChannel('pt_loop'),tree={},watchers=[];loop={uid,
    set(path,val){apply(path,val);bc.postMessage({path,val})},
    watch(prefix,cb){const w={prefix,cb};watchers.push(w);fire(w);return()=>{const i=watchers.indexOf(w);if(i>=0)watchers.splice(i,1)}}};
    function apply(path,val){if(val===null)delete tree[path];else tree[path]=val;watchers.forEach(fire)}
    function fire(w){const out={};for(const k in tree)if(k.startsWith(w.prefix+'/')){const parts=k.slice(w.prefix.length+1).split('/');let o=out;for(let i=0;i<parts.length-1;i++)o=o[parts[i]]=o[parts[i]]||{};o[parts[parts.length-1]]=tree[k]}w.cb(Object.keys(out).length?out:null)}
    bc.onmessage=e=>apply(e.data.path,e.data.val)}
  // ---- grupo ----
  const code=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
  const active=()=>!!pid&&members.size>1;
  function enter(id,isNew){pid=id;members.clear();lastEv.clear();lastHh.clear();lastHl.clear();hq=[];baseline=false;if(unsub){try{unsub()}catch(e){}unsub=null}
    unsub=T.watch(v=>{const now=performance.now(),mm=(v&&v.m)||{};
      for(const k in mm){const d=mm[k];if(!d)continue;let o=members.get(k);if(!o){o={id:k,seen:now,t:0};members.set(k,o)}if(d.t!==o.t){o.t=d.t;o.seen=now}Object.assign(o,{n:d.n,lv:d.lv|0,x:d.x,y:d.y,map:d.map,hp:d.hp,mh:d.mh})}
      for(const k of [...members.keys()])if(!(k in mm))members.delete(k);
      if(members.size>MAXM&&!members.has('__x')){const ids=[...members.keys()].sort();if(!ids.slice(0,MAXM).includes(me())){toast('👥 Ese grupo está lleno (máx. 5)',2500);leave(true);return}}
      const ev=(v&&v.ev)||{};
      for(const k in ev){const e=ev[k];if(!e)continue;const prev=lastEv.get(k);lastEv.set(k,e.seq);if(!baseline||k===me()||prev===undefined&&!baseline)continue;if(e.seq!==prev)onRemoteKill(k,e)}
      const hh=(v&&v.hh)||{};
      for(const k in hh){const e=hh[k];if(!e)continue;const prev=lastHh.get(k);lastHh.set(k,e.seq);if(!baseline||k===me()||e.seq===prev)continue;onRemoteHits(k,e)}
      const hl=(v&&v.hl)||{};
      for(const k in hl){const e=hl[k];if(!e)continue;const prev=lastHl.get(k);lastHl.set(k,e.seq);if(!baseline||k===me()||e.seq===prev)continue;onRemoteHeal(k,e)}
      baseline=true;panelRefresh()});
    hb(true);T.od('m/'+me());T.od('ev/'+me());T.od('hh/'+me());T.od('hl/'+me());if(isNew)toast('👥 Grupo creado. Código: '+id+' (compártelo)',5000);panelRefresh()}
  function create(){if(!me())return toast('👥 Necesitas conexión para crear un grupo',2500);enter(code(),true)}
  function join(c){c=String(c||'').trim().toUpperCase();if(c.length!==5)return toast('👥 El código tiene 5 letras/números',2200);if(!me())return toast('👥 Necesitas conexión',2200);enter(c,false);toast('👥 Te uniste al grupo '+c,3000)}
  function leave(quiet){if(pid&&me()){try{T.del('m/'+me());T.del('ev/'+me());T.del('hh/'+me());T.del('hl/'+me())}catch(e){}}if(unsub){try{unsub()}catch(e){}unsub=null}pid=null;members.clear();lastEv.clear();lastHh.clear();lastHl.clear();hq=[];baseline=false;if(!quiet)toast('👥 Saliste del grupo',2000);panelRefresh()}
  let lastHs=-1;function hb(force){const now=performance.now();if(!pid||!me())return;const hs=Math.round(hero.hp/Math.max(1,hero.mhp)*40);if(!force&&now-lastHb<(hs!==lastHs?700:2000))return;lastHb=now;lastHs=hs;T.set('m/'+me(),{n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv,x:Math.round(hero.x),y:Math.round(hero.y),map:LV.id,t:Date.now(),hp:Math.max(0,Math.round(hero.hp)),mh:Math.round(hero.mhp)})}
  // ---- reparto ----
  const fresh=m=>m.id===me()||performance.now()-m.seen<FRESH;
  function eligible(map,x,y){const c=[];members.forEach(m=>{const mine=m.id===me();const mm=mine?{map:LV.id,x:hero.x,y:hero.y,lv:hero.lv}:m;if(fresh(m)&&mm.map===map&&Math.hypot(mm.x-x,mm.y-y)<RANGE)c.push({id:m.id,lv:mine?hero.lv:m.lv})});
    if(!c.length)return c;const hi=Math.max(...c.map(z=>z.lv)),min=Math.ceil(hi*2/3);return c.filter(z=>z.lv>=min)}
  const share=(raw,mlv,N)=>Math.max(1,Math.round(raw*Math.min(1,xpMult(mlv))*stamMult()*(1+.1*(N-1))/N));
  // lo llama killMob: devuelve la XP propia y avisa a los demás
  function onKill(b,raw){hb(true);const el=eligible(LV.id,b.x,b.y),mineIn=el.some(z=>z.id===me());
    if(!active()||!mineIn||el.length<2)return null;
    T.set('ev/'+me(),{seq:(lastSeq=Date.now()),raw:Math.round(raw),mob:b.mob||'',mlv:b.lv,x:Math.round(b.x),y:Math.round(b.y),map:LV.id});
    return{xp:share(raw,b.lv,el.length),n:el.length}}
  function onRemoteKill(k,e){if(e.map!==LV.id)return;{const km0=members.get(k);if(km0&&fresh(km0)&&Math.hypot(km0.x-hero.x,km0.y-hero.y)<RANGE)onRemoteDeath(e)}const el=eligible(e.map,e.x,e.y);if(el.length<2||!el.some(z=>z.id===me()))return;
    const xp=share(e.raw,e.mlv,el.length);addXp(xp);const km=members.get(k);floaters.push({x:hero.x,y:hero.y-80,t:0,txt:'+'+xp+' XP 👥',c:'#b8f0a0'});if(km)toast('👥 +'+xp+' XP del grupo ('+km.n+')',1400)}
  // ---- golpes compartidos: ves el daño que tus compañeros le hacen a "tu copia" del monstruo ----
  // Los monstruos viven en cada pantalla; se emparejan por tipo, nivel y cercanía. El daño espejo nunca mata
  // (deja 1 de vida) y la copia desaparece sola cuando el compañero lo remata; la XP ya se reparte aparte.
  const near=(mob,lv,x,y,r)=>{let best=null,bd=r;for(const w of wild){if(w.mob!==mob||w.lvl!==LV.id||w.hp<=0||Math.abs(w.lv-lv)>1)continue;const d=Math.hypot(w.x-x,w.y-y);if(d<bd){bd=d;best=w}}return best};
  function onHit(b,dmg,crit){if(!active()||!b.mob||b.pl)return;hq.push({m:b.mob,l:b.lv,x:Math.round(b.x),y:Math.round(b.y),d:dmg,c:crit?1:0});if(hq.length>8)hq.shift()}
  function flush(){const now=performance.now();if(!hq.length||now-hqT<200||!pid||!me())return;hqT=now;T.set('hh/'+me(),{seq:Date.now(),map:LV.id,l:hq.splice(0,8)})}
  function onRemoteHits(k,e){if(e.map!==LV.id||(typeof SHM!=='undefined'&&SHM.active()))return;const m=members.get(k);if(!m||!fresh(m)||Math.hypot(m.x-hero.x,m.y-hero.y)>RANGE)return;
    for(const h of e.l||[]){const w=near(h.m,h.l,h.x,h.y,230);if(!w)continue;w.hp=Math.max(1,w.hp-h.d);w.flash=.12;w.aggro=w.aggro||0;
      floaters.push({x:w.x,y:w.y-60,t:0,txt:'-'+h.d,c:h.c?'#ffb070':'#c8e8ff',big:h.c?1:0,sx:Math.random()*20-10});VFX.burst(w.x,w.y-30,'#c8e8ff',.5)}}
  function onRemoteDeath(e){if(!e.mob||(typeof SHM!=='undefined'&&SHM.active()))return;const w=near(e.mob,e.mlv,e.x,e.y,260);if(w){const i=wild.indexOf(w);if(i>=0){ANIM.die(w);wild.splice(i,1);if(hero.target===w)hero.target=null;const L=w.homeL;if(L&&w.spw)setTimeout(()=>spawnOne(L,w.spw,MOBS[w.mob]),6000)}}}
  // ---- curas de grupo: las curaciones del Druida también curan a sus compañeros cercanos (80% de su efecto, % de la vida de cada uno) ----
  const HEAL_RANGE=520,HEAL_K=.8;
  function healParty(p,hotS){if(!active()||!pid||!me())return;T.set('hl/'+me(),{seq:Date.now(),map:LV.id,x:Math.round(hero.x),y:Math.round(hero.y),p:Math.round(p*1000)/1000,hot:hotS||0})}
  function onRemoteHeal(k,e){const m=members.get(k);if(!m||e.map!==LV.id||!fresh(m)||hero.hp<=0)return;if(Math.hypot((e.x||m.x)-hero.x,(e.y||m.y)-hero.y)>HEAL_RANGE)return;const p=(+e.p||0)*HEAL_K;if(p<=0)return;
    if(e.hot>0){hero.hot={p,t:e.hot,left:e.hot};VFX.halo(hero.x,hero.y,'#7dffb0')}else heal(p);toast('💚 '+(m.n||'Druida')+' te cura',1200)}
  // ---- panel ----
  function panelRefresh(){if(!panel||panel.style.display==='none')return;const inP=!!pid;let h='<div style="display:flex;justify-content:space-between;align-items:center"><b>👥 Grupo</b><button class="sb" data-a="x">✕</button></div>';
    if(!inP)h+='<div class="note" style="margin:6px 0">Hasta 5 jugadores comparten la XP de cada monstruo. Todos deben estar cerca y tener al menos 2/3 del nivel del más alto.</div><button class="sb go" data-a="new">Crear grupo</button><div style="margin-top:8px"><input id="ptCode" maxlength="5" placeholder="CÓDIGO" style="width:90px;text-transform:uppercase;padding:5px;border-radius:6px;border:1px solid #888;background:#111;color:#fff"> <button class="sb" data-a="join">Unirme</button></div>';
    else{const el=eligible(LV.id,hero.x,hero.y).map(z=>z.id);h+='<div class="note" style="margin:6px 0">Código: <b style="font-size:16px;letter-spacing:2px">'+pid+'</b> — pásalo a tus amigos</div>';
      const ids=[...members.keys()].sort();h+=ids.map(id=>{const m=members.get(id),mine=id===me(),lv=mine?hero.lv:m.lv,nm=mine?(hero.name||'Tú')+' (tú)':m.n;return'<div class="row"><span class="nm">'+nm+'<span class="sub">Nv '+lv+(el.includes(id)?' · ✔ comparte XP':' · ✖ lejos o nivel muy distinto')+'</span></span></div>'}).join('');
      h+='<div class="note" style="margin:6px 0">+10% de XP total por cada compañero extra; se reparte entre los que cumplen.</div><button class="sb" data-a="leave">Salir del grupo</button>'}
    panel.innerHTML=h}
  function openPanel(){if(!panel){panel=document.createElement('div');panel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:rgba(18,22,32,.96);border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:12px;min-width:250px;max-width:86vw;color:#fff;font-size:13px';document.body.appendChild(panel);
      panel.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;if(k==='x')panel.style.display='none';else if(k==='new')create();else if(k==='join'){join(panel.querySelector('#ptCode').value)}else if(k==='leave')leave();panelRefresh()})}
    panel.style.display=panel.style.display==='none'||!panel.style.display?'block':'none';panelRefresh()}

  // ---- ventana de grupo siempre visible: PC bajo la lista de batalla; celular a la derecha bajo el engranaje ----
  const esc=t=>String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  function hudHtml(compact){const ids=[...members.keys()].sort((a,b)=>a===me()?-1:b===me()?1:a<b?-1:1);let h='';
    ids.forEach(id=>{const m=members.get(id),mine=id===me();const hp=mine?hero.hp:m.hp,mh=mine?hero.mhp:m.mh,lv=mine?hero.lv:m.lv,nm=String(mine?(hero.name||'Tú'):m.n||'?').slice(0,compact?9:12);
      const stale=!mine&&!fresh(m),far=!mine&&!stale&&(m.map!==LV.id||Math.hypot(m.x-hero.x,m.y-hero.y)>RANGE),pc=(typeof hp==='number'&&mh>0)?Math.max(0,Math.min(100,hp/mh*100)):100,col=pc>60?'#5bd16a':pc>30?'#e8c33a':'#e5483f';
      h+='<div class="ptr'+(stale||far?' off':'')+'"><div class="ptn"><span>'+(mine?'★ ':'')+esc(nm)+'</span><small>'+(stale?'💤':far?'lejos':'Nv '+lv)+'</small></div><div class="ptb"><i style="width:'+pc+'%;background:'+col+'"></i></div></div>'});return h}
  let hudKey='';
  function hudTick(){const on=!!pid&&members.size>0,pc=document.getElementById('ptHud'),tc=document.getElementById('ptTouch');if(!pc||!tc)return;
    const touch=document.body.classList.contains('touch');
    if(!on){pc.classList.remove('on');tc.classList.remove('on');hudKey='';return}
    const h=hudHtml(touch);if(h===hudKey)return;hudKey=h;
    pc.innerHTML='<div class="pth">👥 GRUPO <small>'+pid+'</small></div>'+h;tc.innerHTML=hudHtml(true);
    pc.classList.toggle('on',!touch);tc.classList.toggle('on',touch)}
  {const pc=document.getElementById('ptHud');if(pc)pc.onclick=()=>openPanel();const tc=document.getElementById('ptTouch');if(tc)tc.onclick=()=>openPanel()}
  setInterval(()=>{hb();hudTick()},500);
  setInterval(flush,200);
  const iv=setInterval(()=>{hb();const b=document.getElementById('bPt');if(b&&!b._pt){b._pt=1;b.onclick=openPanel}if(b){b.style.opacity=pid?1:.8;b.style.display=(pid||hero.lv>=10)?'':'none'}if(panel&&panel.style.display==='block')panelRefresh()},1000);
  window.addEventListener('beforeunload',()=>{try{if(pid&&me()){T.del('m/'+me());T.del('ev/'+me())}}catch(e){}});
  {const u=new URLSearchParams(location.search).get('ptloop');if(u)useLoop(u)}
  function inParty(uids){if(!active())return 1;let n=0;uids.forEach(u=>{if(u===me()||(members.has(u)&&fresh(members.get(u))))n++});return Math.max(1,n)}
  return{inParty,healParty,onHit,create,join,leave,onKill,active,useLoop,openPanel,get id(){return pid},members};
})();
