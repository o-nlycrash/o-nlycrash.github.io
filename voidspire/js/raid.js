/* =========================================================
   RAIDS DE CIUDAD · cada 4 horas (0, 4, 8, 12, 16 y 20 h, hora del Este de EE.UU.) una banda de monstruos de la región
   ataca una ciudad durante 15 minutos: oleadas cada 2,5 min y un Cabecilla al final (min 12).
   Cada jugador ve y pelea sus propias oleadas (se generan en su pantalla). Premio al caer el Cabecilla si mataste 10+ de la banda;
   si termina el tiempo sin caer, premio parcial. Prueba: ?raid=1 la activa ya (ciudad de la capital).
   ========================================================= */
const RAID=(function(){
  const FORCE=/[?&]raid=1/.test(location.search),T0F=Date.now();
  const SLOT_MS=4*36e5,LIVE_MS=15*6e4,WAVE_MS=150000,BOSS_AT=12*6e4,MAXLIVE=26,NEED=10;
  const TZ='America/New_York',DTF=new Intl.DateTimeFormat('en-US',{timeZone:TZ,hourCycle:'h23',hour:'numeric',minute:'numeric'});
  function etHM(ms){let h=0,m=0;DTF.formatToParts(new Date(ms)).forEach(p=>{if(p.type==='hour')h=+p.value%24;if(p.type==='minute')m=+p.value});return[h,m]}
  /* inicio del turno actual: el último múltiplo de 4 h en hora ET */
  function slotStart(now){const[h,m]=etHM(now);return now-(((h%4)*60+m)*6e4)-(now%6e4)}
  const cities=()=>typeof CITY_DEFS!=='undefined'?CITY_DEFS:[];
  function cur(){const now=Date.now();if(FORCE)return{idx:0,id:0,t:now-T0F,city:cities()[0]};
    const st=slotStart(now),t=now-st;if(t>=LIVE_MS)return null;const n=cities().length||1,id=Math.round(st/SLOT_MS);return{idx:((id*3+1)%n+n)%n,id,t,city:cities()[((id*3+1)%n+n)%n]}}
  function next(){const now=Date.now(),st=slotStart(now)+SLOT_MS,n=cities().length||1,id=Math.round(st/SLOT_MS),c=cities()[((id*3+1)%n+n)%n];return{start:st,city:c}}
  let state={id:null,waves:0,boss:null,kills:0,done:0,ann:0,bossDone:0,paid:0};
  const hasMob=b=>b&&b.raid===state.id;
  const alive=()=>wild.filter(b=>b.raid===state.id&&b.hp>0).length;
  const T=(c)=>(c.cx+.5)*TS;
  /* zona de caza más cercana a la ciudad: da el nivel y los monstruos de la banda */
  function nearSp(L,c){let best=null,bd=1e9;(L.spawns||[]).forEach(s=>{const d=Math.hypot((s.x0+s.x1)/2-(c.cx+.5)*TS,(s.y0+s.y1)/2-(c.cy+.5)*TS);if(d>0&&d<bd){bd=d;best=s}});return best}
  function ringPoint(c,L,k){const rx=(c.capital?42:38)*TS,ry=(c.capital?40:36)*TS;for(let i=0;i<40;i++){const a=Math.random()*6.283,x=(c.cx+.5)*TS+Math.cos(a)*(rx+rnd(0,6*TS)),y=(c.cy+.5)*TS+Math.sin(a)*(ry+rnd(0,6*TS));if(!blocked(L,x,y)&&!(L.noSpawn&&L.noSpawn.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3])))return[x,y]}return null}
  function spawnWave(L,c,n,boss){const sp=nearSp(L,c);if(!sp)return 0;let k=0;const lv0=Math.max(8,sp.lv[0]),lv1=Math.max(lv0+4,sp.lv[1]);
    for(let i=0;i<n&&alive()<MAXLIVE+(boss?1:0);i++){const p=ringPoint(c,L,i);if(!p)continue;const m=pickMob(L,sp),before=wild.length;
      spawnOne(L,{x0:p[0]-4,x1:p[0]+4,y0:p[1]-4,y1:p[1]+4,lv:[lv0,lv1]},m,p[0],p[1],null);if(wild.length===before)continue;const b=wild[wild.length-1];b.raid=state.id;b.aggro=1;k++;
      if(boss&&i===0){b.lv=lv1+3;b.max=b.hp=Math.round(b.max*6);b.raidBoss=1;b.raidN='👹 Cabecilla de la banda ('+MOBS[b.mob].n+')';state.boss=b}}return k}
  function clear(){for(let i=wild.length-1;i>=0;i--)if(wild[i].raid!=null){if(hero.target===wild[i])hero.target=null;wild.splice(i,1)}state.boss=null}
  function pay(full){if(state.paid)return;state.paid=1;const c=cur()?cur().city:null,sp=LV.sur?nearSp(LV.sur,c||cities()[0]):null,lvz=sp?(()=>{const l0=Math.max(8,sp.lv[0]),l1=Math.max(l0+4,sp.lv[1]);return Math.round((l0+l1)/2)})():hero.lv;
    if(state.kills<NEED){toast('⚔ La banda se retiró. Mataste '+state.kills+'; hacen falta '+NEED+' para el premio.',5000);return}
    const f=full?1:.4,lvX=Math.min(hero.lv,Math.max(5,lvz)),xp=Math.round(.35*f*xpNeed(lvX)/100)*100,gold=Math.round(f*lvz*lvz*4/100)*100;addXp(xp);hero.gold+=gold;if(typeof COS!=='undefined')COS.pts(full?20:8);let g='';
    if(full&&Math.random()<.35){let t=0;SETS.forEach((q,i)=>{if(q.req<=lvz)t=i});const sl=ALLSLOTS[(Math.random()*ALLSLOTS.length)|0],id=gid(sl,t);if(t>0&&!hero.own.has(id)){giveGear(id,true);g=' · 🛡️ '+gearName(id)}}
    toast((full?'🏆 ¡Raid rechazada! ':'⚔ La banda huyó. ')+'+'+money(xp)+' XP · +'+gp(gold)+' <i class="cn"></i> · +'+(full?20:8)+' pts del Pase'+g,7000);try{saveGame()}catch(e){}}
  function tick(){try{if(typeof LV==='undefined'||!LV||hero.hp<=0||hero.lv<10)return;const r=cur();
    if(!r){if(state.id!=null){if(!state.bossDone&&state.kills>0)pay(false);state.id=null;if(LV.id==='sur')clear()}return}
    if(state.id!==r.id){state={id:r.id,waves:0,boss:null,kills:0,done:0,ann:0,bossDone:0,paid:0}}
    if(!state.ann){state.ann=1;toast('⚔ ¡RAID! Una banda ataca '+r.city.name+' durante '+Math.ceil((LIVE_MS-r.t)/60000)+' min. Oleadas cada pocos minutos y un Cabecilla al final.',7000)}
    if(LV.id!=='sur'||state.bossDone)return;
    const c=r.city,d=Math.hypot(hero.x-(c.cx+.5)*TS,hero.y-(c.cy+.5)*TS);if(d>95*TS)return;
    const wv=Math.floor(r.t/WAVE_MS),want=Math.min(5,wv+1);
    while(state.waves<want&&state.waves<5){state.waves++;const n=5+state.waves*2;const k=spawnWave(LV,c,n,false);if(k)toast('⚔ Oleada '+state.waves+': '+k+' monstruos ante '+c.name,3500)}
    if(!state.boss&&!state.bossSp&&r.t>=BOSS_AT){state.bossSp=1;if(spawnWave(LV,c,6,true))toast('👹 ¡El Cabecilla de la banda llegó a '+c.name+'!',6000)}
    if(state.bossSp&&state.boss&&state.boss.hp<=0&&!state.bossDone){state.bossDone=1;pay(true);setTimeout(clear,20000)}
  }catch(e){}}
  /* cuenta bajas de la banda */
  (function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{if(b&&b.raid!=null&&b.raid===state.id){state.kills++;if(b.raidBoss&&!state.bossDone){state.bossDone=1;state.boss=null;pay(true);setTimeout(clear,20000)}}}catch(e){}return r}})();
  /* aviso anticipado */
  setInterval(()=>{try{if(FORCE||typeof hero==='undefined'||hero.hp<=0||hero.lv<10||cur())return;const n=next(),d=n.start-Date.now();if(d<=300000&&d>240000&&state.warn!==n.start){state.warn=n.start;toast('⏰ En 5 min una banda atacará '+n.city.name+'. ¡Defiéndela!',6000)}}catch(e){}},5000);
  setInterval(tick,1000);
  window.CLKR={txt:()=>{const r=cur();if(r)return'⚔ Raid en '+r.city.name+' ('+Math.ceil((LIVE_MS-r.t)/60000)+' min)';const n=next(),m=Math.round((n.start-Date.now())/6e4);return'⚔ Raid: '+n.city.name+' en '+(m>=60?Math.floor(m/60)+'h ':'')+(m%60)+'m'}};
  return{cur,next,state:()=>state,tick,spawnWave,NEED,cities}
})();
