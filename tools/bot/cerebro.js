/* CEREBRO del jugador virtual de VoidSpire. Se inyecta en la página; expone window.BOT.
   Un bot = una persona: percibe monstruos, elige poder, esquiva, bebe pociones, cuida el maná, kitea si es a distancia,
   compra pociones/equipo, forja, vende, acepta y entrega misiones, equipa lo mejor y sube de zona. Todo con el tiempo virtual. */
window.BOT=(function(){
 const D=window.__dbg,h=D.hero;
 const R=(seed)=>{let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}};
 const OFF=['aoe','shot','line','cone','tgt','drain','dot','stun','slow','net','light','monk'],DEFS=['shield','buff','haste','self'],HEAL=['heal','hot'];
 function make(cfg){
  const rnd=R(cfg.seed||1),S={sdbg:[],t:0,i:0,lastShop:-999,lastQuest:-999,lastDodge:0,lastPath:0,goal:null,tgt:null,lastTo:null,lastPos:[h.x,h.y],lastChk:0,stuck:0,
   kills0:0,pots:{hp:0,mp:0},dmgIn:0,dmgOut:0,dodges:0,casts:{},heavy:0,light:0,flee:0,shops:0,forged:0,bought:0,quests:{acc:0,done:0},deaths0:h.deaths||0,viol:[],exc:{},lvTimes:{},samples:[],lastHp:h.hp,trips:0,sold:0};
  const viol=m=>{if(S.viol.length<15&&!S.viol.includes(m))S.viol.push(m)};
  const exc=(w,e)=>{const k=w+': '+String(e).slice(0,70)+' @'+String(e&&e.stack).split('\n').slice(1,3).join('|').replace(/https?:[^ )]*\//g,'').slice(0,100);S.exc[k]=(S.exc[k]||0)+1};
  const L=()=>D.LV,kit=()=>kitOf(h.race).filter(s=>s.lv<=h.lv&&skOk(s));
  const isR=()=>h.voc==='paladin'||h.voc==='druid'||h.voc==='sorcerer';
  const fxs=s=>s.fx.map(f=>f.t);
  const alive=()=>D.wild.filter(b=>b.hp>0&&b.mob&&!b.pl&&!b.ally&&b.mob!=='muneco'&&(!cfg.raidOnly||b.raid!=null));
  /* ---- tienda ---- */
  const npcOf=role=>Object.keys(NPC_INFO).find(n=>NPC_INFO[n].role===role);
  const act=(role,tab,a)=>{const n=npcOf(role);if(!n)return;const keep=typeof npcUI!=='undefined'?npcUI:null;npcUI={n:{n,x:h.x,y:h.y},tab:tab||''};try{npcAction(a)}finally{npcUI=keep}};
  function setGearBest(){let ch=false;for(const sl of ALLSLOTS){let best=h.eq[sl];for(const id of h.own){const g=gearOpt(id);if(!g||g.slot!==sl)continue;if(gearReq(id)>h.lv)continue;try{if(!relicOk(relicOf(sl,g.i)))continue}catch(e){}if(g.i>best)best=g.i}if(best!==h.eq[sl]){h.eq[sl]=best;ch=true}}if(ch)D.recalcStats(true);return ch}
  function shop(){S.shops++;
   try{act('shop','Comprar','sellall')}catch(e){exc('sellall',e)}
   // pociones: la mejor disponible, hasta 20 de vida y 15 de maná
   for(const kind of ['hp','mp']){const ks=Object.keys(POTS).filter(k=>POTS[k].k===kind&&POTS[k].req<=h.lv).sort((a,b)=>POTS[b].v-POTS[a].v);const k=ks[0];if(!k)continue;const have=itemCount(k),want=kind==='hp'?20:12;
     const n=Math.min(want-have,Math.floor(h.gold*.5/POTS[k].p));if(n>0){try{act('shop','Comprar','buy:'+k+':'+n);S.bought+=n}catch(e){exc('buy',e)}}}
   // equipo: forjar con materiales o comprar la mejor pieza posible por hueco (tier por nivel)
   for(const sl of ALLSLOTS){let T=0;SETS.forEach((st,i)=>{if(st.req<=h.lv)T=i});for(let t=T;t>=Math.max(1,T-1);t--){const id=sl+':'+t;if(h.own.has(id)||h.eq[sl]>=t)break;
     let did=false;try{const rc=recipe(sl,t);if(Object.keys(rc.mats).every(m=>itemCount(m)>=rc.mats[m])&&h.gold>=rc.gold){act('smith','Forjar','forge:'+sl+':'+t);did=h.own.has(id);if(did)S.forged++}}catch(e){exc('forge',e)}
     if(!did){try{const pr=gearBuy(id);if(h.gold>=pr*1.3&&gearReq(id)<=h.lv){act('smith','Comprar','buyg:'+sl+':'+t);if(h.own.has(id)){S.bought++;did=true}}}catch(e){exc('buyg',e)}}
     if(did)break}}
   setGearBest();
   // reparar
   try{act('smith','Reparar','rep:all')}catch(e){}
  }
  function quests(){try{for(const q of QUESTS){if(!h.q[q.id]&&qAvailable(q)){qAccept(q.id);S.quests.acc++}else if(h.q[q.id]&&h.q[q.id].s==='a'&&qComplete(q)){qTurn(q.id);S.quests.done++}}}catch(e){exc('quests',e)}}
  const mgOf=()=>Math.max(3,Math.floor(h.lv*.25))+2;
  const dangerAt=(x,y,r)=>D.wild.some(b=>b.hp>0&&b.mob&&!b.pl&&b.lv>h.lv+mgOf()&&Math.hypot(b.x-x,b.y-y)<r);
  /* ---- zona de caza ---- */
  function pickGoal(){const mgx=mgOf();const sp=(L().spawns||[]).filter(s=>s.lv[0]<=h.lv+3&&s.lv[1]>=h.lv-5);const pool=(sp.length?sp:(L().spawns||[])).slice().sort((a,b)=>Math.hypot((a.x0+a.x1)/2-h.x,(a.y0+a.y1)/2-h.y)-Math.hypot((b.x0+b.x1)/2-h.x,(b.y0+b.y1)/2-h.y)).slice(0,10);if(!pool.length)return null;
   const hot=(L().spawns||[]).filter(s=>s.lv[0]>h.lv+mgx+6);
   const safePath=(x,y)=>{let p=null;try{p=findPath(L(),h.x,h.y,x,y)}catch(e){}if(!p)return true;for(let i=0;i<p.length;i+=3){const q=p[i];if(hot.some(s=>q[0]>s.x0-120&&q[0]<s.x1+120&&q[1]>s.y0-120&&q[1]<s.y1+120)||dangerAt(q[0],q[1],350))return false}return true};
   for(let i=0;i<pool.length;i++){const s=pool[i];for(let k=0;k<4;k++){const x=s.x0+rnd()*(s.x1-s.x0),y=s.y0+rnd()*(s.y1-s.y0);if(!D.blocked(L(),x,y,h.h)&&!dangerAt(x,y,450)){if(safePath(x,y))return[x,y];break}}}
   for(let i=0;i<30;i++){const s=pool[(rnd()*pool.length)|0],x=s.x0+rnd()*(s.x1-s.x0),y=s.y0+rnd()*(s.y1-s.y0);if(!D.blocked(L(),x,y,h.h)&&!dangerAt(x,y,450))return[x,y]}return null}
  function walk(to){if(!to){clickTo=null;path=[];S.lastTo=null;return}if(!S.lastTo||Math.hypot(S.lastTo[0]-to[0],S.lastTo[1]-to[1])>40||S.i%30===0){setWalk(to[0],to[1]);S.lastTo=to}}
  /* ---- combate ---- */
  function fight(near,dt){
   const m=MOBS[S.tgt.mob]||{},d=Math.hypot(S.tgt.x-h.x,S.tgt.y-h.y),melee=!isR(),cnt=near.length;
   turnTo(S.tgt.x,S.tgt.y);h.aimX=S.tgt.x;h.aimY=S.tgt.y;
   // esquivar cuando hay uno pegado y el golpe es fuerte
   const close=near.filter(b=>Math.hypot(b.x-h.x,b.y-h.y)<70).length;
   if(close&&h.dodgeT<=0&&h.st>=18&&rnd()<.06){D.dodge();S.dodges++}
   const hpf=h.hp/h.mhp,mpf=h.mmp?h.mp/h.mmp:1;
   if(hpf<.5&&h.potCd<=0&&usePotion('hp'))S.pots.hp++;
   if(mpf<.2&&h.potCd<=0&&usePotion('mp'))S.pots.mp++;
   // furia
   if(h.ult>=100&&d<260){try{D.useUlt()}catch(e){exc('ult',e)}}
   // poderes
   for(const s of kit()){if((h.cds[s.id]||0)>0||h.mp<s.mp)continue;const f=fxs(s);let go=false;
     if(f.some(x=>HEAL.includes(x)))go=hpf<.6;
     else if(f.includes('shield'))go=close>0&&hpf<.85&&!(h.shieldT>0);
     else if(f.some(x=>DEFS.includes(x))&&!f.some(x=>OFF.includes(x)))go=cnt>0&&d<200&&rnd()<.3;
     else go=d<(f.includes('aoe')||f.includes('cone')?(s.fx[0].r||120):300)&&(!f.includes('stun')||cnt>1||hpf<.6||m.boss);
     if(go){try{D.useSkill(s);S.casts[s.n]=(S.casts[s.n]||0)+1}catch(e){exc('skill',e)}}}
   // ataque básico / pesado
   const rng=melee?64:240;
   if(d<rng){try{if(h.st>=60&&rnd()<.25){if(D.heavyAttack())S.heavy++}else if(D.lightAttack())S.light++}catch(e){exc('atk',e)}}
   // movimiento: melé se pega, a distancia kitea
   if(melee){if(d>48)walk([S.tgt.x,S.tgt.y]);else walk(null)}
   else{if(d<110&&close){const a=Math.atan2(h.y-S.tgt.y,h.x-S.tgt.x);walk([h.x+Math.cos(a)*160,h.y+Math.sin(a)*160])}else if(d>230)walk([S.tgt.x,S.tgt.y]);else walk(null)}
  }
  function step(dt){
   S.t+=dt;S.i++;
   try{
   if(!isFinite(h.x)||!isFinite(h.y)||!isFinite(h.hp)||!isFinite(h.gold)||!isFinite(h.xp)||!isFinite(h.mp))viol('NaN en héroe t='+Math.round(S.t));
   if(h.gold<0)viol('oro negativo '+h.gold);if(h.hp>h.mhp*1.01+1)viol('hp>mhp');if(h.mp>h.mmp*1.01+1)viol('mp>mmp');if(D.wild.length>2500)viol('monstruos de más '+D.wild.length);if(h.lv>1&&h.xp<0)viol('xp negativa');
   if(h.hp<S.lastHp)S.dmgIn+=S.lastHp-h.hp;S.lastHp=h.hp;
   if((h.deaths||0)>(S.dN||0)){S.dN=h.deaths||0;{const k=S.foe?S.foe+' (hero '+h.lv+', '+S.foeN+' cerca)':'?';S.cause=S.cause||{};S.dpos=S.dpos||[];if(S.dpos.length<40)S.dpos.push([S.foe,S.lastX,S.lastY]);S.cause[k]=(S.cause[k]||0)+1;S.nearN=0}}
   if(h.hp<=0){S.dead=(S.dead||0)+dt;if(S.dead>4){S.dead=0;try{respawnAt();h.hp=h.mhp}catch(e){exc('respawn',e)}}}else S.dead=0;
   const lvPrev=S.lvLast||h.lv;if(h.lv!==lvPrev){for(let l=lvPrev+1;l<=h.lv;l++)S.lvTimes[l]=Math.round(S.t)}S.lvLast=h.lv;
   if(h.hp>0&&S.i%2===0){
    // compras y misiones cada cierto tiempo (se "viaja" a la ciudad, se registra el viaje)
    if(S.t-S.lastQuest>20){S.lastQuest=S.t;quests()}
    if(!cfg.noShop&&S.t-S.lastShop>(cfg.shopEvery||180)&&h.gold>60){S.lastShop=S.t;S.trips++;const keep=[h.x,h.y];shop()}
    if(h.hp<h.mhp*.35&&h.potCd<=0&&usePotion('hp'))S.pots.hp++;
    const near=alive().filter(b=>Math.hypot(b.x-h.x,b.y-h.y)<420);{let bd=1e9,fb=null;for(const b of near){const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<bd){bd=d;fb=b}}if(fb&&bd<160){S.foe=fb.mob+'@L'+fb.lv;S.lastX=h.x|0;S.lastY=h.y|0;S.foeN=near.filter(b=>Math.hypot(b.x-h.x,b.y-h.y)<160).length}}
    const mg0=Math.max(3,Math.floor(h.lv*.25));if(!S.tgt||S.tgt.hp<=0||!D.wild.includes(S.tgt)){S.tgt=null;let bd=1e9;for(const b of near){const m=MOBS[b.mob];if(!m||m.boss&&!cfg.bosses||b.lv>h.lv+mg0||b.ev)continue;const d=Math.hypot(b.x-h.x,b.y-h.y)-(h.lv-b.lv>8?200:0);if(d<bd){bd=d;S.tgt=b}}
      if(!S.tgt){const far=alive().filter(b=>{const m=MOBS[b.mob];return m&&!m.boss&&!b.ev&&b.lv<=h.lv+4&&Math.hypot(b.x-h.x,b.y-h.y)<4000&&!dangerAt(b.x,b.y,350)}).sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];if(far)S.tgt=far}}
    if(!near.some(b=>b.lv>h.lv+mgOf()&&Math.hypot(b.x-h.x,b.y-h.y)<500))S.safe=[h.x,h.y];
    const mg=Math.max(3,Math.floor(h.lv*.25)),danger=near.find(b=>b.lv>h.lv+mg+2&&Math.hypot(b.x-h.x,b.y-h.y)<300);
    if(danger&&!cfg.bosses){S.flee++;S.tgt=null;if(h.dodgeT<=0&&h.st>=18&&rnd()<.1)D.dodge();S.fleeing=S.t;const sf=S.safe;if(sf&&Math.hypot(sf[0]-danger.x,sf[1]-danger.y)>350)walk(sf);else{const a2=Math.atan2(h.y-danger.y,h.x-danger.x);walk([h.x+Math.cos(a2)*300,h.y+Math.sin(a2)*300])}S.goal=null}
    else if(S.tgt)fight(near,dt);
    else{let cp=null;try{cp=nearestCorpse(520)}catch(e){}
      if(cp&&cp.items&&cp.items.length&&!cp.m&&!cp.bagRef)walk([cp.x,cp.y]);else{if(!S.goal||Math.hypot(S.goal[0]-h.x,S.goal[1]-h.y)<60||S.t-S.lastPath>60){S.goal=pickGoal();S.lastPath=S.t}walk(S.goal)}}
    if(S.t-S.lastChk>2){if(S.lastTo&&S.t-(S.fleeing||-99)>4&&Math.hypot(h.x-S.lastPos[0],h.y-S.lastPos[1])<8&&(!S.tgt||Math.hypot(S.tgt.x-h.x,S.tgt.y-h.y)>(isR()?300:90))){S.stuck++;if(cfg.dbg&&S.sdbg.length<6)S.sdbg.push({t:Math.round(S.t),pos:[h.x|0,h.y|0],goal:S.goal&&S.goal.map(Math.round),clk:clickTo&&clickTo.map(Math.round),pl:path.length,near:near.length,flee:S.flee,lv:h.lv,hp:Math.round(h.hp)});S.goal=pickGoal();S.tgt=null;S.lastTo=null}S.lastPos=[h.x,h.y];S.lastChk=S.t}
   }
   if(S.t-(S.lastS||0)>=60){S.lastS=S.t;S.samples.push({min:Math.round(S.t/60),lv:h.lv,gold:Math.round(h.gold),dth:(h.deaths||0)-S.deaths0,hpMax:Math.round(h.mhp),atk:Math.round(h.atk)})}
   }catch(e){exc('step',e)}
  }
  return{S,step,shop,quests,setGearBest,report(){return{voc:h.voc,lv:h.lv,gold:Math.round(h.gold),deaths:(h.deaths||0)-S.deaths0,stuck:S.stuck,casts:S.casts,pots:S.pots,dodges:S.dodges,heavy:S.heavy,light:S.light,trips:S.trips,bought:S.bought,forged:S.forged,quests:S.quests,lvTimes:S.lvTimes,samples:S.samples,viol:S.viol,exc:S.exc,sdbg:S.sdbg,cause:S.cause,dpos:S.dpos,dmgIn:Math.round(S.dmgIn),mhp:Math.round(h.mhp),atk:Math.round(h.atk),def:Math.round(h.def)}}}
 }
 /* avance con tiempo virtual: los setTimeout del juego se simulan */
 function runner(clock){const _st=window.setTimeout,_dn=Date.now,b0=_dn(),q=[];let vt=0;if(clock)Date.now=()=>b0+vt*1000;window.__simPause=true;
  window.setTimeout=(fn,ms)=>{q.push({t:vt+(ms||0)/1000,fn});return 0};
  const tick=dt=>{D.update(dt);if(window.VFX)VFX.update(dt);vt+=dt;for(let k=q.length-1;k>=0;k--)if(q[k].t<=vt){const e=q.splice(k,1)[0];try{e.fn()}catch(_){}}};
  return{tick,restore(){window.setTimeout=_st;Date.now=_dn}}}
 return{make,runner}
})();
