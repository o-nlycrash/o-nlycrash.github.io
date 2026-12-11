/* Jefe mundial: cada 2 horas (horas pares UTC) aparece un jefe gigante durante 20 minutos en el mapa principal.
   La vida es COMPARTIDA entre todos los jugadores (Realtime Database ev/<turno>); cada uno ve su copia, y el daño de todos la baja.
   Al caer, quien haya aportado al menos 1.5% de la vida recibe XP, oro, puntos del Pase y a veces una pieza de equipo.
   Sin conexión funciona en solitario (vida local). Prueba: ?evt=1 lo activa siempre. */
const EVT=(function(){
  const LIVE_MS=1200000,POOL_K=15,MIN_SHARE=.015;
  const BANDS=[{mob:'kraken_menor',zone:'Pantano Podrido',lv:40,min:25,K:20,tag:'Nv 25-70'},{mob:'titan',zone:'Tierras Quemadas',lv:100,min:75,K:16,tag:'Nv 75-160'},{mob:'senor_nucleo',zone:'Montaña del Vigía',lv:220,min:150,K:18,tag:'Nv 150-300'},
    {mob:'yeti_alfa',zone:'Glaciar Cristalino',lvl:'hie1',x:38,y:16,lv:40,min:30,K:8,tag:'Nv 30-70 · Isla de Hielo'},
    {mob:'titan_ceniza',zone:'Cráter del Volcán',lvl:'vol1',x:42,y:21,lv:46,min:36,K:7,tag:'Nv 36-80 · Isla Volcánica'},
    {mob:'cangrejo_rey',zone:'Isla Calavera',lvl:'pir1',x:46,y:30,lv:42,min:32,K:8,tag:'Nv 32-75 · Archipiélago'}];
  const FORCE=/[?&]evt=1/.test(location.search);
  let nameSent=0,boss=null,slotSpawned=-1,sh={hp:null,mx:null},mine=0,pend=0,lastFlush=0,unsub=null,subSlot=-1,lastAnn=0,done=false;
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const uid=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||null;
  /* Horario: miércoles, viernes, sábado y domingo a las 8:00 PM hora del Este de EE.UU. (ET), 20 min. */
  const TZ='America/New_York',EV_DOW=[3,5,6,0],EV_H=20;
  const DTF=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',weekday:'short'});
  const WD={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6},WDN=['dom','lun','mar','mié','jue','vie','sáb'];
  function etp(ms){const o={};DTF.formatToParts(new Date(ms)).forEach(p=>{o[p.type]=p.value});return{y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24,mi:+o.minute,dow:WD[o.weekday]}}
  function etToMs(y,m,d,h,mi){let g=Date.UTC(y,m-1,d,h,mi);for(let i=0;i<3;i++){const p=etp(g),as=Date.UTC(p.y,p.m-1,p.d,p.h,p.mi);g+=Date.UTC(y,m-1,d,h,mi)-as}return g}
  function evList(now){const out=[],p=etp(now),base=Date.UTC(p.y,p.m-1,p.d);for(let k=-1;k<9;k++){const t=new Date(base+k*864e5),y=t.getUTCFullYear(),m=t.getUTCMonth()+1,d=t.getUTCDate();
      if(EV_DOW.includes(t.getUTCDay()))out.push({start:etToMs(y,m,d,EV_H,0),slot:Math.floor(base/864e5)+k,dow:t.getUTCDay()})}return out}
  function sched(now){now=now||Date.now();const L=evList(now);let cur=null,next=null;for(const e of L){if(now>=e.start&&now<e.start+LIVE_MS)cur=e;else if(e.start>now&&!next)next=e}return{cur,next}}
  const slotNow=()=>{if(FORCE)return 999;const s=sched();return(s.cur||s.next).slot};
  const active=()=>FORCE||!!sched().cur;
  const band=s=>BANDS[s%BANDS.length];
  const leftMs=()=>{if(FORCE)return LIVE_MS;const c=sched().cur;return c?Math.max(0,c.start+LIVE_MS-Date.now()):0};
  const fmtET=ms=>{const p=etp(ms),h=p.h%12||12;return h+':'+String(p.mi).padStart(2,'0')+(p.h<12?' AM':' PM')};
  window.CLK={now:()=>'🕒 '+fmtET(Date.now())+' ET',
    ev:()=>{if(FORCE)return'🌍 Evento activo';const s=sched(),n=Date.now();if(s.cur)return'🌍 ¡Jefe activo! '+Math.ceil(leftMs()/60000)+' min';const e=s.next,d=e.start-n,h=Math.floor(d/36e5),m=Math.floor(d%36e5/6e4),t=etp(n),same=etp(e.start).d===t.d;
      return'🌍 Jefe '+(same?'hoy':WDN[e.dow])+' '+fmtET(e.start)+(d<864e5?' ('+(h?h+'h ':'')+m+'m)':'')}};
  const doneKey=s=>'oc_evd_'+s;
  /* Reserva de vida compartida = vida local × K de la banda (K calculado con tools/sim-jefes.js para que 3 jugadores tarden ~10 min, 5 ~7 min y 1 solo no alcance en 20 min). */
  function poolOf(b){return Math.round(b.localMax*((band(b.ev)||{}).K||POOL_K))}
  /* Con más jugadores peleando contra el jefe, cada golpe resta menos de la reserva (N^(alfa-1)): la reserva rinde N^alfa, no N. */
  function nEvt(){if(!boss)return 1;let n=(hero.hp>0&&Math.hypot(hero.x-boss.x,hero.y-boss.y)<BOSS_SC_R*1.3)?1:0;
    try{for(const p of ONL.list())if(p.hp>0&&Math.hypot(p.x-boss.x,p.y-boss.y)<BOSS_SC_R*1.3)n++}catch(e){}return Math.max(1,Math.min(25,n))}
  const evK=()=>Math.pow(nEvt(),EVT_ALPHA-1);
  function watch(s,b){if(subSlot===s)return;subSlot=s;try{unsub&&unsub()}catch(e){}unsub=null;sh={hp:null,mx:null};mine=0;
    const r=rt();if(!r||FORCE)return;const D=r.DB,ref=D.ref(r.db,'ev/'+s);
    unsub=D.onValue(ref,snap=>{const v=snap.val();if(!v)return;sh.hp=v.hp;sh.mx=v.mx;const u=uid();if(u&&v.d&&typeof v.d[u]==='number')mine=Math.max(mine,v.d[u])});
    D.runTransaction(ref,cur=>cur||{mx:poolOf(b),hp:poolOf(b)}).catch(()=>{})}
  function spawn(s){const bd=band(s),L=LV,m=MOBS[bd.mob],z=L.zones.find(q=>q.n===bd.zone);if(!m||!z)return;
    const cx=bd.x!=null?(bd.x+.5)*TS:((z.x0+z.x1)/2)*TS,cy=bd.y!=null?(bd.y+.5)*TS:((z.y0+z.y1)/2)*TS,spw={x0:cx-300,x1:cx+300,y0:cy-200,y1:cy+200,lv:[bd.lv,bd.lv]};
    const n0=wild.length;spawnOne(L,spw,m,cx,cy);if(wild.length===n0)return;const b=wild[wild.length-1];
    b.lv=bd.lv;b.localMax=Math.round((20+bd.lv*9)*m.hp*1.4);b.max=b.hp=b.localMax;b.ev=s;b.evName='🌍 '+m.n+' (jefe mundial)';b.sx=b.x;b.sy=b.y;boss=b;slotSpawned=s;done=false;
    toast('🌍 ¡JEFE MUNDIAL! '+m.n+' apareció en '+bd.zone+' ('+bd.tag+'). Dura '+Math.ceil(leftMs()/60000)+' min, su vida es de TODOS los jugadores y habrá ranking de daño.',7000);watch(s,b)}
  function remove(){if(!boss)return;const i=wild.indexOf(boss);if(i>=0)wild.splice(i,1);if(hero.target===boss)hero.target=null;boss=null}
  /* llamado desde hit() */
  function hit(b,dmg){if(!b.ev)return;if(hero.lv<band(b.ev).min-10){toast('Este jefe es demasiado fuerte para tu nivel (mín. Nv '+(band(b.ev).min-10)+')',1500);return}
    const k=evK();pend+=dmg*k;mine+=dmg*k}
  function flush(){if(!boss||!pend)return;const d=Math.round(pend);pend=0;const r=rt(),P=poolOf(boss);
    if(!r||FORCE){sh.hp=(sh.hp==null?P:sh.hp)-d;sh.mx=P;if(sh.hp<0)sh.hp=0;return}
    const D=r.DB,s=boss.ev,u=uid(),cap=Math.floor(P*.08);const dd=Math.min(d,cap);
    D.runTransaction(D.ref(r.db,'ev/'+s+'/hp'),c=>(c==null?undefined:Math.max(0,c-dd))).catch(()=>{});
    if(u){D.runTransaction(D.ref(r.db,'ev/'+s+'/d/'+u),c=>Math.min((c||0)+dd,P)).catch(()=>{});if(!nameSent){nameSent=1;try{D.set(D.ref(r.db,'ev/'+s+'/n/'+u),String(hero.name).slice(0,16)).catch(()=>{})}catch(e){}}}}
  function ranking(s){const r=rt();if(!r||FORCE)return;const D=r.DB;try{D.get(D.ref(r.db,'ev/'+s)).then(sn=>{const v=sn.val();if(!v||!v.d)return;const u=uid(),P=v.mx||1,arr=Object.keys(v.d).map(k=>({k,d:v.d[k],n:(v.n&&v.n[k])||'Jugador'})).sort((a,b)=>b.d-a.d),top=arr.slice(0,5);
      const pos=arr.findIndex(x=>x.k===u)+1;let t='🏆 Ranking de daño: '+top.map((x,i)=>(i+1)+'. '+(x.k===u?'TÚ':x.n)+' '+Math.round(x.d/P*100)+'%').join(' · ');if(pos>5)t+=' · Tu puesto: #'+pos;toast(t,9000);
      if(pos>=1&&pos<=3&&typeof COS!=='undefined'){const won=[];if(pos===1&&COS.give('aura_campeon',1))won.push('Aura de Campeón');if(pos<=2&&COS.give('nm_campeon',1))won.push('Nombre de Campeón');if(COS.give('tr_campeon',1))won.push('Estela de Campeón');if(won.length)setTimeout(()=>toast('🎨 ¡Premio del ranking (#'+pos+')! Nuevo: '+won.join(' + ')+' · equípalo en 🎟',7000),9500)}}).catch(()=>{})}catch(e){}}
  function reward(b,part){const s=b.ev,bd=band(s);if(done)return;done=true;nameSent=0;setTimeout(()=>ranking(s),4500);try{localStorage.setItem(doneKey(s),'1')}catch(e){}
    const P=poolOf(b),share=Math.min(1,mine/P*3);if(mine<P*MIN_SHARE){toast('🌍 El jefe cayó, pero no aportaste lo suficiente (mín. 1.5% de su vida) para el premio.',5000);return}
    const lvX=Math.min(hero.lv,bd.lv),f=part?.4:1,xp=Math.round(.5*f*xpNeed(lvX)/100)*100,gold=Math.round(f*bd.lv*bd.lv*5/100)*100;
    addXp(xp);hero.gold+=gold;if(typeof COS!=='undefined')COS.pts(part?10:30);let g='';
    if(!part&&Math.random()<.3+.4*Math.min(1,share)){let t=0;SETS.forEach((q,i)=>{if(q.req<=bd.lv)t=i});const sl=ALLSLOTS[(Math.random()*ALLSLOTS.length)|0],id=gid(sl,t);if(t>0&&!hero.own.has(id)){giveGear(id,true);g=' · 🛡️ '+gearName(id)}}
    if(!part&&typeof WBRARE!=='undefined'&&WBRARE[bd.mob]){const R=WBRARE[bd.mob];if(!hero.mounts.includes(R.mount)&&Math.random()<.04+.04*Math.min(1,share)){collectPickup({kind:'mount',id:R.mount,n:1})}else if(!(hero.comps||[]).includes(R.pet)&&Math.random()<.06+.06*Math.min(1,share)){collectPickup({kind:'pet',id:R.pet,n:1})}}
    if(!part&&Math.random()<.06+.06*Math.min(1,share)){const sl=ALLSLOTS[(Math.random()*ALLSLOTS.length)|0],t2=Math.min(SETS.length-1,bossTier(bd.lv)+2),id=gid(sl,t2);if(!hero.own.has(id)){giveGear(id,true);g+=' · ⭐ RARO: '+gearName(id)}}
    toast(part?'🌍 El jefe se escapó, pero peleaste: +'+money(xp)+' XP · +'+money(gold)+' <i class="cn"></i> · +10 pts del Pase':'🏆 ¡Jefe mundial derrotado entre todos! +'+money(xp)+' XP · +'+money(gold)+' <i class="cn"></i> · +30 pts del Pase'+g,7000);try{saveGame()}catch(e){}}
  function tick(){try{
    if(typeof LV==='undefined'||!LV)return;
    const s=slotNow(),bn=band(s);
    if(LV.id!==(bn.lvl||'sur')){if(!boss&&active()&&hero.lv>=bn.min-10&&Date.now()-lastAnn>300000&&hero.hp>0){lastAnn=Date.now();toast('🌍 Jefe mundial activo en '+(bn.lvl?bn.tag.split(' · ')[1]+' (viaja en barco con el Capitán Ragnar)':bn.zone)+'. Quedan '+Math.ceil(leftMs()/60000)+' min.',5000)}return}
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
  /* aviso antes del evento: 10 min y 1 min */
  let warnK='';
  setInterval(()=>{try{if(FORCE||typeof hero==='undefined'||hero.hp<=0)return;const n=sched().next;if(!n)return;const d=n.start-Date.now(),bn=band(n.slot);
    const k10=n.slot+':10',k1=n.slot+':1';
    if(d>0&&d<=600000&&d>540000&&warnK!==k10&&warnK!==k1){warnK=k10;toast('⏰ En 10 min sale un JEFE MUNDIAL ('+bn.zone+'). ¡Prepárate y junta gente!',6000)}
    else if(d>0&&d<=60000&&warnK!==k1){warnK=k1;toast('⏰ ¡En 1 minuto sale el JEFE MUNDIAL! ('+bn.zone+')',6000)}}catch(e){}},5000);
  setInterval(tick,400);
  return{bandOf:band,hit,tick,active,get boss(){return boss},get shared(){return sh},BANDS,reward,slotNow,nEvt,evK}})();
