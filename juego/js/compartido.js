/* Monstruos compartidos (como Tibia): en cada mapa abierto, UN jugador (el "anfitrión": el uid menor entre los que están ahí) simula
   a los monstruos y publica su estado; los demás los ven (fantasmas "gh"), los dañan mandando el daño al anfitrión y reciben XP por daño aportado.
   Todo viaja por el nodo de presencia live/m_<mapa>/<uid>.sh (ya permitido por las reglas): no hace falta tocar las reglas de la base de datos.
   Si estás solo en el mapa, nada cambia: todo es local como antes. Apagar: ?solo=1 (o localStorage oc_solo=1). */
const SHM=(function(){
  const OFF=/[?&]solo=1/.test(location.search)||(()=>{try{return localStorage.getItem('oc_solo')==='1'}catch(e){return false}})();
  const me=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||null;
  const MINSHARE=.08,PROT_MS=10000,KEEP=8;
  let role='solo',hostId=null,roleLv='',stash=[],q=0,lastPub=0,lastSnapQ=-1,lastHostQ={},told='';
  let dmSeq=0,hhSeq=0,kSeq=0,tkSeq=0,gvSeq=0,cpv=0,cidN=0,iidN=0;
  let dmL=[],hhL=[],kL=[],tkL=[],gvL=[],dcL=[],dcSeq=0;
  const seen=new Map();let snap=null,ghosts=new Map();
  const ok=()=>!OFF&&typeof LV!=='undefined'&&LV&&!/^gr[A-Y]/.test(LV.id)&&!!me();
  const caps=()=>{if(!ok())return[];try{return ONL.list().filter(p=>p.sh&&p.sh.v)}catch(e){return[]}};
  const peerById=id=>caps().find(p=>p.id===id);
  const fresh=t=>Date.now()-t<4000;
  const nseen=(k,s)=>{const o=seen.get(k)||0;if(s>o){seen.set(k,s);return true}return false};
  /* ---- rol ---- */
  function elect(){const ps=caps();if(!ps.length)return{r:'solo',h:null,n:0};const ids=[me(),...ps.map(p=>p.id)].sort();return{r:ids[0]===me()?'host':'guest',h:ids[0],n:ps.length}}
  function toStash(){for(let i=wild.length-1;i>=0;i--){const b=wild[i];if(b.lvl===LV.id&&b.id&&!b.gh){wild.splice(i,1);stash.push(b)}}}
  function dropGhosts(){for(let i=wild.length-1;i>=0;i--)if(wild[i].gh)wild.splice(i,1);ghosts.clear()}
  function restore(adopt){dropGhosts();for(const b of stash){if(adopt&&adopt.has(b.id)){const s=adopt.get(b.id);b.x=s.x;b.y=s.y;b.hp=Math.max(1,s.hp)}wild.push(b)}stash=[]}
  function setRole(r,h){
    if(r===role&&LV.id===roleLv)return;
    const wasGuest=role==='guest',adopt=new Map();
    if(wasGuest){for(const g of ghosts.values())adopt.set(g.id,{x:g.x,y:g.y,hp:g.hp})}
    if(wasGuest)restore(r==='host'?adopt:null);
    role=r;hostId=h;roleLv=LV.id;lastHostQ={};lastSnapQ=-1;
    if(r==='guest')toStash();
    const tag=r+':'+LV.id;if(r!=='solo'&&told!==tag){told=tag;toast('🌐 Monstruos compartidos: este mapa lo ves junto a '+caps().length+' jugador(es) más',3200)}
    if(r==='solo')told=''}
  function admit(b){if(role==='guest'&&b.id&&b.lvl===LV.id&&!b.gh){const i=wild.indexOf(b);if(i>=0){wild.splice(i,1);stash.push(b)}}}
  /* ---- objetivo de los monstruos (anfitrión): el jugador más cercano ---- */
  const safeAt=(x,y)=>{const z=zoneAt(LV,x/TS|0,y/TS|0);return LV.id==='sur'&&z&&z.pvp==='safe'};
  function target(b){if(role!=='host')return null;const c=[];if(hero.hp>0)c.push({x:hero.x,y:hero.y,hp:hero.hp,self:true,id:me(),safe:safeAt(hero.x,hero.y)});
    for(const p of caps())if(p.hp>0)c.push({x:p.x,y:p.y,hp:p.hp,self:false,id:p.id,safe:safeAt(p.x,p.y)});
    if(!c.length)return{x:hero.x,y:hero.y,hp:0,self:true,id:me(),safe:true};
    let best=null,bd=1e9;for(const t of c){let d=Math.hypot(t.x-b.x,t.y-b.y);if(b.tgt===t.id&&d<560)d-=140;if(t.safe)d+=400;if(d<bd){bd=d;best=t}}
    b.tgt=best.id;return best}
  function hitPeer(uid,dmg,ax,ay){hhL.push([uid,Math.round(dmg),++hhSeq,Math.round(ax*100)/100,Math.round(ay*100)/100,Date.now()]);if(hhL.length>KEEP)hhL.shift()}
  function teleHit(b,t,base){if(role!=='host')return;const M=b.mob?MOBS[b.mob]:null;
    for(const p of caps()){if(p.hp<=0||Math.hypot(p.x-t.x,p.y-t.y)>=t.r||!sight(t.x,t.y,p.x,p.y))continue;const a=Math.atan2(p.y-b.y,p.x-b.x);hitPeer(p.id,base,Math.cos(a),Math.sin(a))}}
  /* ---- contribución de daño y muerte ---- */
  function contrib(b,dmg){if(!b.id)return;const u=me()||'yo';b.con=b.con||{};b.con[u]=(b.con[u]||0)+Math.max(0,dmg)}
  function kill(b,m){const con=b.con||{},ids=Object.keys(con),tot=ids.reduce((a,u)=>a+con[u],0),mu=me()||'yo';
    if(role!=='host'||!b.id||!tot||!ids.some(u=>u!==mu))return{reward:true};
    const arr=ids.map(u=>[u,con[u]]).sort((a,c)=>c[1]-a[1]),parts=arr.filter(x=>x[1]/tot>=MINSHARE).map(x=>x[0]),owner=arr[0][0];
    kL.push([++kSeq,b.id,b.mob,b.lv,Math.round(b.x),Math.round(b.y),parts,owner,Date.now()]);if(kL.length>KEEP)kL.shift();
    return{reward:parts.includes(mu),own:owner,prot:Date.now()+PROT_MS,parts}}
  /* ---- guest: daño hacia el anfitrión ---- */
  function sendDmg(b,dmg){if(role!=='guest')return;dmL.push([b.id,Math.round(dmg),++dmSeq,Date.now()]);if(dmL.length>KEEP+4)dmL.shift()}
  /* ---- cadáveres compartidos ---- */
  const canLoot=c=>!c.prot||Date.now()>c.prot||!c.own||c.own===me();
  function take(c,it){if(!canLoot(c)){toast('🔒 Ese cadáver todavía es de otro jugador ('+Math.ceil((c.prot-Date.now())/1000)+' s)',1600);return}
    it.pend=Date.now();tkL.push([c.cid,it.iid,++tkSeq,Date.now()]);if(tkL.length>KEEP)tkL.shift()}
  function tagCorpse(c,S){c.cid=(me()||'x')+':'+(++cidN);c.items.forEach(i=>{i.iid=++iidN});if(S&&S.own){c.own=S.own;c.prot=S.prot}cpv++}
  /* ---- mochila al morir: cadáver visible y saqueable por todos (el dueño tiene prioridad unos segundos) ---- */
  const DEATH_PROT=30000,DEATH_LIFE=300;
  function mkDeath(x,y,name,items,own){const c={lvl:LV.id,x,y,items:items.map(i=>({k:i[0],id:i[1]||null,n:i[2],rare:0})),t:0,boss:false,ph:Math.random()*6,n:'Mochila de '+name,rare:false,life:DEATH_LIFE};
    c.cid=(me()||'x')+':'+(++cidN);c.items.forEach(i=>{i.iid=++iidN});c.own=own;c.prot=Date.now()+DEATH_PROT;cpv++;corpses.push(c);return c}
  function deathCorpse(bag,name){if(role==='solo')return false;const items=[];if(bag.gold)items.push(['gold','',bag.gold]);
    Object.keys(bag.items).forEach(k=>items.push(['mat',k,bag.items[k]]));bag.gear.forEach(id=>items.push(['gear',id,1]));
    if(!items.length)return true;
    if(role==='host')mkDeath(bag.x,bag.y,name,items,me());
    else{dcL.push([Math.round(bag.x),Math.round(bag.y),String(name).slice(0,14),items,++dcSeq,Date.now()]);if(dcL.length>3)dcL.shift()}
    return true}
  /* ---- publicación (se llama desde ONL.send) ---- */
  function build(){const ps=[{x:hero.x,y:hero.y}].concat(caps().map(p=>({x:p.x,y:p.y}))),o=[];
    for(const b of wild){if(b.lvl!==LV.id||!b.id||b.gh||b.hp<=0||b.ev)continue;let near=false;for(const p of ps){if((b.x-p.x)*(b.x-p.x)+(b.y-p.y)*(b.y-p.y)<1100*1100){near=true;break}}if(!near)continue;
      const T=b.tele;o.push([b.id,b.mob,Math.round(b.x),Math.round(b.y),Math.round(b.hp),b.max,b.lv,b.dir==='e'?1:b.dir==='w'?2:0,(b.aggro?1:0)|(b.stun>0?2:0)|(b.mv?4:0),T?[Math.round(T.x),Math.round(T.y),T.r,Math.round(T.t*100)/100,T.dur,b.n|0]:0]);if(o.length>=50)break}
    return o}
  function packCorpses(){const o=[];for(const c of corpses){if(c.lvl!==LV.id||!c.cid)continue;o.push([c.cid,Math.round(c.x),Math.round(c.y),c.own||'',c.prot?Math.max(0,Math.round(c.prot-Date.now())):0,c.boss?1:0,c.n||'',Math.round(c.t),c.items.map(i=>[i.iid,i.k,i.id||'',i.n,i.rare|0]),c.life||0])}return o}
  function out(now){const o={v:1};
    if(role==='host'){if(now-lastPub>190){lastPub=now;snapC=build();q++;cpC=packCorpses()}o.h=1;o.q=q;o.m=snapC||[];o.c=cpC||[];o.k=kL;o.hh=hhL;o.gv=gvL}
    else if(role==='guest'){o.dm=dmL;o.tk=tkL;o.dc=dcL}
    return o}
  let snapC=null,cpC=null;
  const sig=()=>role+q+'.'+dmSeq+'.'+hhSeq+'.'+kSeq+'.'+tkSeq+'.'+gvSeq+'.'+cpv+'.'+dcSeq;
  /* ---- tick ---- */
  function mkGhost(e){const sp={x0:e[2]-40,x1:e[2]+40,y0:e[3]-40,y1:e[3]+40,lv:[e[6],e[6]],n:1};
    return{gh:1,id:e[0],mob:e[1],sp:null,lv:e[6],shiny:false,x:e[2],y:e[3],tx:e[2],ty:e[3],hp:e[4],max:e[5],vx:0,vy:0,t:0,flash:0,frozen:false,flee:0,bob:Math.random()*6,lvl:LV.id,spw:sp,homeL:LV,st:'idle',stun:0,tele:null,cdE:0,kx:0,ky:0,aggro:0,ph:Math.random()*4,dir:'s',n:0,sx:e[2],sy:e[3]}}
  function hostTick(){const now=Date.now();
    for(const p of caps()){const s=p.sh;
      for(const e of s.dm||[]){if(!nseen('dm:'+p.id,e[2])||now-e[3]>3500)continue;const b=wild.find(w=>w.id===e[0]&&w.lvl===LV.id&&!w.gh);if(!b||b.hp<=0)continue;
        const d=Math.min(e[1],Math.round(b.max*.3));b.hp-=d;b.flash=.14;b.aggro=1;b.tgt=p.id;b.flee=0;b.con=b.con||{};b.con[p.id]=(b.con[p.id]||0)+d;
        floaters.push({x:b.x,y:b.y-60,t:0,txt:'-'+d,c:'#c8e8ff',sx:rnd(-14,14)});VFX.burst(b.x,b.y-30,'#c8e8ff',.5);ANIM.hurt(b,1);if(b.hp<=0){killMob(b)}}
      for(const e of s.dc||[]){if(!nseen('dc:'+p.id,e[4])||now-e[5]>10000)continue;mkDeath(e[0],e[1],e[2],e[3],p.id)}
      for(const e of s.tk||[]){if(!nseen('tk:'+p.id,e[2])||now-e[3]>4000)continue;const c=corpses.find(k=>k.cid===e[0]);
        if(!c){continue}const okk=canLootBy(c,p.id)&&Math.hypot(p.x-c.x,p.y-c.y)<260;
        if(!okk){gvL.push([p.id,e[1],'deny','',0,0,++gvSeq,now]);if(gvL.length>KEEP)gvL.shift();continue}
        const i=c.items.findIndex(x=>x.iid===e[1]);if(i<0)continue;const it=c.items.splice(i,1)[0];gvL.push([p.id,it.iid,it.k,it.id||'',it.n,it.rare|0,++gvSeq,now]);if(gvL.length>KEEP)gvL.shift();cpv++;
        if(!c.items.length){corpses.splice(corpses.indexOf(c),1);if(typeof lootC!=='undefined'&&lootC===c){showPanel('#pLoot',false)}}else if(typeof lootC!=='undefined'&&lootC===c)renderLoot()}}}
  function canLootBy(c,uid){return !c.prot||Date.now()>c.prot||!c.own||c.own===uid}
  function guestTick(dt){const hp=peerById(hostId);if(!hp||!hp.sh||!hp.sh.h)return;const s=hp.sh,now=Date.now();
    /* daño recibido, XP por muertes y botín concedido */
    for(const e of s.hh||[]){if(e[0]!==me()||!nseen('hh:'+hostId,e[2])||now-e[5]>3500)continue;hurt(e[1],null,true);hero.vx+=e[3]*220;hero.vy+=e[4]*220}
    for(const e of s.k||[]){if(!nseen('k:'+hostId,e[0]))continue;const g=wild.find(w=>w.gh&&w.id===e[1]);if(g){ANIM.die(g);const i=wild.indexOf(g);if(i>=0)wild.splice(i,1);ghosts.delete(g.id);if(hero.target===g)hero.target=null}
      if(e[6].includes(me())&&now-e[8]<20000){const m=MOBS[e[2]];if(m)rewardKill({lv:e[3],mob:e[2],x:e[4],y:e[5],id:e[1]},m,true,e[6])}}
    for(const e of s.gv||[]){if(e[0]!==me()||!nseen('gv:'+hostId,e[6])||now-e[7]>6000)continue;
      if(e[2]==='deny'){toast('🔒 Ese cadáver todavía es de otro jugador',1600);continue}
      collectPickup({kind:e[2],id:e[3]||null,n:e[4]});if(e[5])toast('⭐ ¡Drop raro!',3000)}
    /* monstruos */
    if(s.q!==lastSnapQ){lastSnapQ=s.q;const cur=new Set();
      for(const e of s.m||[]){cur.add(e[0]);let g=ghosts.get(e[0]);if(!g){g=mkGhost(e);ghosts.set(e[0],g);wild.push(g)}
        g.tx=e[2];g.ty=e[3];g.hp=e[4];g.max=e[5];g.lv=e[6];g.dir=e[7]===1?'e':e[7]===2?'w':'s';g.aggro=(e[8]&1)?1:0;g.mvS=!!(e[8]&4);
        const T=e[9];if(T&&(!g.tele||g.teleN!==T[5])){g.teleN=T[5];g.tele={t:T[3],dur:T[4],x:T[0],y:T[1],r:T[2]}}}
      for(const [id,g] of [...ghosts]){if(!cur.has(id)){const i=wild.indexOf(g);if(i>=0)wild.splice(i,1);ghosts.delete(id);if(hero.target===g)hero.target=null}}
      /* cadáveres espejo */
      const have=new Set();for(const e of s.c||[]){have.add(e[0]);let c=corpses.find(k=>k.cid===e[0]);
        if(!c){c={lvl:LV.id,x:e[1],y:e[2],items:[],t:e[7],boss:!!e[5],ph:Math.random()*6,n:e[6],rare:false,cid:e[0],m:1,life:e[9]||0};corpses.push(c)}
        c.x=e[1];c.y=e[2];c.own=e[3]||null;c.prot=e[4]?Date.now()+e[4]:0;c.t=e[7];c.items=e[8].map(i=>({iid:i[0],k:i[1],id:i[2]||null,n:i[3],rare:i[4]}));c.rare=c.items.some(i=>i.rare);
        if(typeof lootC!=='undefined'&&lootC===c){if(!c.items.length){showPanel('#pLoot',false)}else renderLoot()}}
      for(let i=corpses.length-1;i>=0;i--){const c=corpses[i];if(c.m&&c.lvl===LV.id&&!have.has(c.cid)){if(typeof lootC!=='undefined'&&lootC===c){showPanel('#pLoot',false)}corpses.splice(i,1)}}}}
  function ghostTick(b,dt){const k=Math.min(1,dt*9),dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);
    if(d>500){b.x=b.tx;b.y=b.ty}else{b.x+=dx*k;b.y+=dy*k}b.mv=d>3||b.mvS;if(b.mv)b.ph+=dt*5.5*MOBS[b.mob].spd;
    if(b.tele){b.tele.t+=dt;if(b.tele.t>=b.tele.dur){const t=b.tele;b.tele=null;ANIM.strike(b,t);if(MOBS[b.mob].boss&&t.r>=190){VFX.shock(t.x,t.y,t.r*.7,'#ff6a5a',{cr:1});VFX.shake(3.5,.14)}rings.push({x:t.x,y:t.y,r:6,mr:t.r,t:0,c:'#ff6a5a',w:4})}}}
  function tick(dt){
    if(!ok()){if(role!=='solo'||stash.length||ghosts.size){const l=LV&&LV.id;roleLv='';role='guest';setRole('solo',null);if(l)roleLv=l}return}
    const e=elect();
    if(e.r!==role||roleLv!==LV.id){
      if(role==='guest'&&roleLv!==LV.id){/* cambié de mapa: restaurar lo guardado del mapa anterior */restore(null);role='solo'}
      setRole(e.r,e.h)}
    else hostId=e.h;
    if(role==='host')hostTick();else if(role==='guest')guestTick(dt)}
  return{deathCorpse,tick,target,teleHit,contrib,kill,sendDmg,take,tagCorpse,canLoot,admit,ghostTick,out,sig,hitPeer,canLootBy,
    active:()=>role!=='solo',get role(){return role},get ghosts(){return ghosts},get stashN(){return stash.length}}})();
