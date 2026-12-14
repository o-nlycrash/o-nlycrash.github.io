/* =========================================================
   TAREAS SEMANALES · BOSSTIARY · CHARMS · se ven en el panel 🎟 (pestañas Semana y Charms)
   Datos en hero.pass.x = {w:{id,tasks:[…],bonus}, bt:{jefe:bajas}, cs:{gastados}, ch:{dmg,def,xp,own:[…]}}
   Los puntos de charm salen del Bestiario (25/100/250 bajas por criatura), del Bosstiary y de las tareas.
   ========================================================= */
const TAREAS=(function(){
  const X=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};hero.pass.done=hero.pass.done||[];const x=hero.pass.x=hero.pass.x||{w:null,bt:{},cs:0,ch:{own:[]}};x.bt=x.bt||{};x.ch=x.ch||{own:[]};x.ch.own=x.ch.own||[];return x};
  const dayET=()=>Math.floor((Date.now()-5*36e5)/864e5),weekId=()=>Math.floor((dayET()+3)/7);
  const daysLeft=()=>7-((dayET()+3)%7);
  const isB=id=>MOBS[id]&&MOBS[id].boss&&!MOBS[id].pl;
  const pool=()=>Object.keys(MOBS).filter(id=>{const m=MOBS[id];return m&&!m.boss&&!m.pl&&!m.noq&&m.biomes&&m.biomes.length&&m.lv[0]<=hero.lv+6&&m.lv[1]>=Math.max(1,hero.lv-14)});
  const matPool=()=>Object.keys(MATS);
  function gen(){const x=X(),w=weekId();if(x.w&&x.w.id===w)return x.w;let mp=pool();if(mp.length<3)mp=Object.keys(MOBS).filter(id=>!MOBS[id].boss&&!MOBS[id].pl);
    const pick=(a,n)=>{const c=a.slice(),o=[];while(o.length<n&&c.length)o.push(c.splice((Math.random()*c.length)|0,1)[0]);return o};
    const L=Math.max(1,hero.lv),tasks=[];
    pick(mp,3).forEach(id=>tasks.push({t:'k',id,n:Math.round(30+Math.min(L,120)*.6),h:0,c:0}));
    pick(matPool(),3).forEach(id=>tasks.push({t:'d',id,n:Math.round(10+Math.min(L,120)*.2),h:0,c:0}));
    x.w={id:w,tasks,bonus:0};return x.w}
  const rew=t=>{const L=Math.max(1,hero.lv),k=t.t==='k';return{xp:Math.round((k?.05:.035)*xpNeed(Math.min(L,300))/100)*100,gold:Math.round((k?1.2:.9)*L*L/100+5)*100||500,pts:4,cp:k?3:2}};
  const bonusRew=()=>{const L=Math.max(1,hero.lv);return{xp:Math.round(.25*xpNeed(Math.min(L,300))/100)*100,gold:Math.round(6*L*L/100+10)*100,pts:12,cp:12}};
  const have=id=>(hero.items&&hero.items[id])|0;
  function claimTask(i){const w=gen(),t=w.tasks[i];if(!t||t.c)return;if(t.t==='k'&&t.h<t.n)return;
    if(t.t==='d'){if(have(t.id)<t.n)return;hero.items[t.id]-=t.n;if(hero.items[t.id]<=0)delete hero.items[t.id]}
    t.c=1;const r=rew(t);addXp(r.xp);hero.gold+=r.gold;X().cs-=r.cp;try{if(typeof COS!=='undefined')COS.pts(r.pts)}catch(e){}
    toast('📋 Tarea cumplida: +'+money(r.xp)+' XP · +'+gp(r.gold)+' · +'+r.cp+' pts de charm',3600);try{saveGame()}catch(e){}}
  function claimBonus(){const w=gen();if(w.bonus||!w.tasks.every(t=>t.c))return;w.bonus=1;const r=bonusRew();addXp(r.xp);hero.gold+=r.gold;X().cs-=r.cp;try{if(typeof COS!=='undefined')COS.pts(r.pts)}catch(e){}
    toast('🏅 ¡Semana completa! +'+money(r.xp)+' XP · +'+gp(r.gold)+' · +'+r.cp+' pts de charm',5000);try{saveGame()}catch(e){}}
  /* --- puntos de charm: ganados − gastados --- */
  const BEST=k=>(k>=25?2:0)+(k>=100?4:0)+(k>=250?8:0);
  const BT_T=[5,20,50],BT_PTS=[3,6,10],BT_B=[.02,.04,.06];
  const btTier=n=>(n>=BT_T[2]?3:n>=BT_T[1]?2:n>=BT_T[0]?1:0);
  const earned=()=>{let p=0;Object.keys(hero.kc||{}).forEach(id=>{if(MOBS[id]&&!MOBS[id].boss)p+=BEST(hero.kc[id]|0)});const bt=X().bt;Object.keys(bt).forEach(id=>{const t=btTier(bt[id]);for(let i=0;i<t;i++)p+=BT_PTS[i]});return p};
  const points=()=>earned()-X().cs;
  /* --- charms --- */
  const CH={dmg:{n:'Vigor',ic:'⚔',d:'+8% de daño contra la criatura',cost:20,v:.08},def:{n:'Égida',ic:'🛡',d:'−8% de daño recibido de la criatura',cost:20,v:.08},xp:{n:'Saber',ic:'📚',d:'+6% de XP al matar la criatura',cost:30,v:.06}};
  const reCost=()=>Math.round(300+hero.lv*60);
  const eligible=()=>Object.keys(hero.kc||{}).filter(id=>MOBS[id]&&!MOBS[id].boss&&(hero.kc[id]|0)>=25).sort((a,b)=>MOBS[a].n.localeCompare(MOBS[b].n,'es'));
  function buy(k){const x=X(),c=CH[k];if(!c||x.ch.own.includes(k)||points()<c.cost)return;x.cs+=c.cost;x.ch.own.push(k);toast('🧿 Charm desbloqueado: '+c.n,2800);try{saveGame()}catch(e){}}
  function assign(k,id){const x=X();if(!x.ch.own.includes(k)||!eligible().includes(id))return;const prev=x.ch[k];if(prev&&prev!==id){const c=reCost();if(hero.gold<c){toast('Cambiar de criatura cuesta '+gp(c),2200);return}hero.gold-=c}x.ch[k]=id;try{saveGame()}catch(e){}}
  function unassign(k){const x=X();delete x.ch[k];try{saveGame()}catch(e){}}
  /* bonus que aplica el juego (se suma a los de Prey y Bestiario) */
  function kBonus(id,type){try{const x=X();let v=0;if(x.ch[type]===id&&CH[type]&&x.ch.own.includes(type))v+=CH[type].v;
      if(type==='xp'&&typeof FOSA!=='undefined'&&FOSA.mastery(id))v+=.10;if(type==='dmg'&&isB(id)){const t=btTier(x.bt[id]|0);if(t)v+=BT_B[t-1]}return v}catch(e){return 0}}
  /* conteos */
  (function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{if(b&&b.mob){const w=gen();w.tasks.forEach(t=>{if(t.t==='k'&&t.id===b.mob&&t.h<t.n)t.h++});
      if(isB(b.mob)){const x=X(),old=btTier(x.bt[b.mob]|0);x.bt[b.mob]=(x.bt[b.mob]|0)+1;const nw=btTier(x.bt[b.mob]);if(nw>old)toast('👑 Bosstiary: '+MOBS[b.mob].n+' ×'+x.bt[b.mob]+' · +'+(BT_B[nw-1]*100)+'% de daño y '+BT_PTS[nw-1]+' pts de charm',4500)}}}catch(e){}return r}})();
  const pending=()=>{try{if(hero.lv<5)return false;const w=gen();return w.tasks.some((t,i)=>!t.c&&((t.t==='k'&&t.h>=t.n)||(t.t==='d'&&have(t.id)>=t.n)))||(!w.bonus&&w.tasks.every(t=>t.c))}catch(e){return false}};
  const row=(a,b)=>'<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05)">'+a+b+'</div>';
  function html(tab){let o='';
    if(tab==='sem'){const w=gen();o+='<div class="note">📋 Tareas de la semana (cambian cada lunes, quedan '+daysLeft()+' día(s)). Dan XP, oro, puntos de Pase y puntos de charm. Si haces las 6, premio extra.</div>';
      w.tasks.forEach((t,i)=>{const r=rew(t),nm=t.t==='k'?MOBS[t.id].n:MATS[t.id].n,cur=t.t==='k'?Math.min(t.h,t.n):Math.min(have(t.id),t.n),ok=cur>=t.n;
        o+=row('<span><b>'+(t.t==='k'?'⚔ Matar ':'📦 Entregar ')+t.n+' · '+nm+'</b><br><span style="font-size:12px">'+(t.t==='k'?'Llevas ':'Tienes ')+cur+' / '+t.n+' · '+money(r.xp)+' XP · '+gp(r.gold)+' · '+r.cp+' pts charm</span></span>',t.c?'<span class="sub">✔</span>':ok?'<button class="sb go" data-a="tw:t:'+i+'">'+(t.t==='k'?'Reclamar':'Entregar')+'</button>':'')});
      const b=bonusRew();o+=row('<span><b>🏅 Semana completa</b><br><span style="font-size:12px">'+money(b.xp)+' XP · '+gp(b.gold)+' · '+b.cp+' pts charm</span></span>',w.bonus?'<span class="sub">✔</span>':w.tasks.every(t=>t.c)?'<button class="sb go" data-a="tw:b">Reclamar</button>':'');
      o+='<div style="margin-top:10px"><b>👑 Bosstiary</b></div><div class="note">Cada jefe que derrotas cuenta. A 5, 20 y 50 bajas ganas +2/+4/+6% de daño contra él y puntos de charm.</div>';
      const bs=Object.keys(MOBS).filter(isB);bs.forEach(id=>{const n=X().bt[id]|0,t=btTier(n);if(!n&&bs.length>30&&false)return;o+=row('<span><b>'+MOBS[id].n+'</b><br><span style="font-size:12px">'+n+' bajas · '+(t?'Nivel '+t+' (+'+(BT_B[t-1]*100)+'% daño)':'sin nivel')+(t<3?' · siguiente a '+BT_T[t]:'')+'</span></span>','')})}
    else{const pts=points(),x=X();o+='<div class="note">🧿 Puntos de charm: <b>'+pts+'</b>. Se ganan con el Bestiario (25/100/250 bajas de una criatura), el Bosstiary y las tareas semanales. Un charm vale para <b>una criatura</b> a la vez; cambiarla cuesta '+gp(reCost())+'.</div>';
      const el=eligible();Object.keys(CH).forEach(k=>{const c=CH[k],own=x.ch.own.includes(k),cur=x.ch[k];
        o+=row('<span><b>'+c.ic+' '+c.n+'</b><br><span style="font-size:12px">'+c.d+(own?'':' · '+c.cost+' pts')+(own&&cur?'<br>En: <b>'+MOBS[cur].n+'</b>':'')+'</span></span>',own?'':'<button class="sb'+(pts>=c.cost?' go':'')+'" data-a="tw:c:'+k+'" '+(pts>=c.cost?'':'disabled')+'>Desbloquear</button>');
        if(own){o+='<div style="margin:0 0 6px 6px"><select data-ch="'+k+'" style="max-width:100%;padding:6px;border-radius:8px"><option value="">'+(el.length?'— elegir criatura —':'Mata 25 de una criatura')+'</option>'+el.map(id=>'<option value="'+id+'"'+(cur===id?' selected':'')+'>'+MOBS[id].n+' ('+(hero.kc[id]|0)+')</option>').join('')+'</select></div>'}})}
    return o}
  function act(k,x,y){if(k==='t')claimTask(+x);else if(k==='b')claimBonus();else if(k==='c')buy(x)}
  function pick(k,id){if(id)assign(k,id);else unassign(k)}
  return{html,act,pick,kBonus,pending,points,gen,CH,earned}
})();
