/* Jefe mundial: cada 2 horas (horas pares UTC) aparece un jefe gigante durante 20 minutos en el mapa principal.
   La vida es COMPARTIDA entre todos los jugadores (Realtime Database ev/<turno>); cada uno ve su copia, y el daño de todos la baja.
   Al caer, quien haya aportado al menos 1.5% de la vida recibe XP, oro, puntos del Pase y a veces una pieza de equipo.
   Sin conexión funciona en solitario (vida local). Prueba: ?evt=1 lo activa siempre. */
const EVT=(function(){
  const SLOT_MS=7200000,LIVE_MS=1200000,POOL_K=15,MIN_SHARE=.015;
  const BANDS=[{mob:'kraken_menor',zone:'Pantano Podrido',lv:40,min:25,tag:'Nv 25-70'},{mob:'titan',zone:'Tierras Quemadas',lv:100,min:75,tag:'Nv 75-160'},{mob:'senor_nucleo',zone:'Montaña del Vigía',lv:220,min:150,tag:'Nv 150-300'}];
  const FORCE=/[?&]evt=1/.test(location.search);
  let boss=null,slotSpawned=-1,sh={hp:null,mx:null},mine=0,pend=0,lastFlush=0,unsub=null,subSlot=-1,lastAnn=0,done=false;
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const uid=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||null;
  const slotNow=()=>FORCE?999:Math.floor(Date.now()/SLOT_MS);
  const active=()=>FORCE||(Date.now()%SLOT_MS)<LIVE_MS;
  const band=s=>BANDS[s%3];
  const leftMs=()=>FORCE?LIVE_MS:Math.max(0,LIVE_MS-(Date.now()%SLOT_MS));
  const doneKey=s=>'oc_evd_'+s;
  function poolOf(b){return Math.round(b.localMax*POOL_K)}
  function watch(s,b){if(subSlot===s)return;subSlot=s;try{unsub&&unsub()}catch(e){}unsub=null;sh={hp:null,mx:null};mine=0;
    const r=rt();if(!r||FORCE)return;const D=r.DB,ref=D.ref(r.db,'ev/'+s);
    unsub=D.onValue(ref,snap=>{const v=snap.val();if(!v)return;sh.hp=v.hp;sh.mx=v.mx;const u=uid();if(u&&v.d&&typeof v.d[u]==='number')mine=Math.max(mine,v.d[u])});
    D.runTransaction(ref,cur=>cur||{mx:poolOf(b),hp:poolOf(b)}).catch(()=>{})}
  function spawn(s){const bd=band(s),L=LV,m=MOBS[bd.mob],z=L.zones.find(q=>q.n===bd.zone);if(!m||!z)return;
    const cx=((z.x0+z.x1)/2)*TS,cy=((z.y0+z.y1)/2)*TS,spw={x0:cx-300,x1:cx+300,y0:cy-200,y1:cy+200,lv:[bd.lv,bd.lv]};
    const n0=wild.length;spawnOne(L,spw,m,cx,cy);if(wild.length===n0)return;const b=wild[wild.length-1];
    b.lv=bd.lv;b.localMax=Math.round((20+bd.lv*9)*m.hp*1.4);b.max=b.hp=b.localMax;b.ev=s;b.evName='🌍 '+m.n+' (jefe mundial)';b.sx=b.x;b.sy=b.y;boss=b;slotSpawned=s;done=false;
    toast('🌍 ¡JEFE MUNDIAL! '+m.n+' apareció en '+bd.zone+' ('+bd.tag+'). Dura '+Math.ceil(leftMs()/60000)+' min y su vida es de TODOS los jugadores.',7000);watch(s,b)}
  function remove(){if(!boss)return;const i=wild.indexOf(boss);if(i>=0)wild.splice(i,1);if(hero.target===boss)hero.target=null;boss=null}
  /* llamado desde hit() */
  function hit(b,dmg){if(!b.ev)return;if(hero.lv<band(b.ev).min-10){toast('Este jefe es demasiado fuerte para tu nivel (mín. Nv '+(band(b.ev).min-10)+')',1500);return}
    pend+=dmg;mine+=dmg}
  function flush(){if(!boss||!pend)return;const d=Math.round(pend);pend=0;const r=rt(),P=poolOf(boss);
    if(!r||FORCE){sh.hp=(sh.hp==null?P:sh.hp)-d;sh.mx=P;if(sh.hp<0)sh.hp=0;return}
    const D=r.DB,s=boss.ev,u=uid(),cap=Math.floor(P*.08);const dd=Math.min(d,cap);
    D.runTransaction(D.ref(r.db,'ev/'+s+'/hp'),c=>(c==null?undefined:Math.max(0,c-dd))).catch(()=>{});
    if(u)D.runTransaction(D.ref(r.db,'ev/'+s+'/d/'+u),c=>Math.min((c||0)+dd,P)).catch(()=>{})}
  function reward(b,part){const s=b.ev,bd=band(s);if(done)return;done=true;try{localStorage.setItem(doneKey(s),'1')}catch(e){}
    const P=poolOf(b),share=Math.min(1,mine/P*3);if(mine<P*MIN_SHARE){toast('🌍 El jefe cayó, pero no aportaste lo suficiente (mín. 1.5% de su vida) para el premio.',5000);return}
    const lvX=Math.min(hero.lv,bd.lv),f=part?.4:1,xp=Math.round(.5*f*xpNeed(lvX)/100)*100,gold=Math.round(f*bd.lv*bd.lv*5/100)*100;
    addXp(xp);hero.gold+=gold;if(typeof COS!=='undefined')COS.pts(part?10:30);let g='';
    if(!part&&Math.random()<.3+.4*Math.min(1,share)){let t=0;SETS.forEach((q,i)=>{if(q.req<=bd.lv)t=i});const sl=ALLSLOTS[(Math.random()*ALLSLOTS.length)|0],id=gid(sl,t);if(t>0&&!hero.own.has(id)){giveGear(id,true);g=' · 🛡️ '+gearName(id)}}
    toast(part?'🌍 El jefe se escapó, pero peleaste: +'+money(xp)+' XP · +'+money(gold)+' <i class="cn"></i> · +10 pts del Pase':'🏆 ¡Jefe mundial derrotado entre todos! +'+money(xp)+' XP · +'+money(gold)+' <i class="cn"></i> · +30 pts del Pase'+g,7000);try{saveGame()}catch(e){}}
  function tick(){try{
    if(typeof LV==='undefined'||!LV||LV.id!=='sur'){if(boss&&(!LV||boss.lvl!==LV.id)){/* sigue vivo en 'sur' */}return}
    const s=slotNow();
    if(boss&&(boss.ev!==s||!active())){const b=boss;remove();if(mine>=poolOf(b)*MIN_SHARE)reward(b,1);else done=true}
    if(!boss&&active()&&slotSpawned!==s&&!localStorage.getItem(doneKey(s))&&hero.hp>0)spawn(s);
    if(!boss)return;
    const P=poolOf(boss);
    if(sh.hp==null)sh.hp=P;
    const frac=Math.max(0,sh.hp/(sh.mx||P)),target=Math.max(1,Math.round(frac*boss.localMax));
    boss.max=boss.localMax;if(target<boss.hp||T0-(boss.lastHit||-9)>1.5)boss.hp=target;
    if(Date.now()-lastFlush>1000){lastFlush=Date.now();flush()}
    if(sh.hp<=0){const b=boss;remove();reward(b);return}
    if(Date.now()-lastAnn>300000){lastAnn=Date.now();if(hero.lv>=band(s).min-10)toast('🌍 Jefe mundial activo: '+band(s).zone+' ('+Math.ceil(leftMs()/60000)+' min). Mapa principal.',4000)}
  }catch(e){}}
  setInterval(tick,400);
  return{hit,tick,active,get boss(){return boss},get shared(){return sh},BANDS,reward,slotNow}})();
