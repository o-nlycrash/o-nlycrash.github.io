/* PvP real entre jugadores en línea (Realtime Database).
   - Cada jugador en una zona NO segura (y con Nv >= 15) aparece para los demás como un "fantasma" atacable (b.rp) en la posición de su personaje real.
   - Al golpearlo, el atacante manda el golpe a pvp/<defensor>/<id>; el defensor lo valida (misma zona, cerca, zona no segura, Nv >= 15, límite de golpes) y recibe daño reducido.
   - Calaveras: las reglas son las de siempre (pvpGate/pvpKill en rpg.js). Si el defensor muere, avisa por pvk/<atacante> y el atacante recibe el crédito (sin botín: el botín lo suelta el defensor en su propia bolsa).
   - Prueba sin internet: PVPR.useLoop(uid) usa BroadcastChannel. */
const PVPR=(function(){
  const gapOk=(a,b)=>true; /* pelea libre: cualquier nivel puede atacar a cualquiera (la calavera castiga al agresor) */
  const DMG_K=.5,CAP=.35,HIT_RATE=8,RANGE=760,FRESH=8000;
  let loop=null,started=false,subs=[],lastRec=0;const st=new Map(),hits=new Map(),last={from:null};
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const me=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||(loop&&loop.uid)||null;
  /* transporte */
  const T={
    send(path,val){if(loop)return loop.send(path,val);const r=rt();if(!r)return;try{const D=r.DB;D.set(D.push(D.ref(r.db,path)),val).catch(()=>{})}catch(e){}},
    watch(path,cb){if(loop)return loop.watch(path,cb);const r=rt();if(!r)return null;const D=r.DB,ref=D.ref(r.db,path);
      return D.onChildAdded(ref,s=>{const v=s.val();cb(v);try{D.remove(s.ref)}catch(e){}})}};
  function useLoop(uid){const bc=new BroadcastChannel('pvp_loop'),ws=[];loop={uid,
    send(path,val){bc.postMessage({path,val});fire(path,val)},
    watch(path,cb){ws.push({path,cb});return()=>{}}};
    function fire(path,val){ws.forEach(w=>{if(path.startsWith(w.path))w.cb(val)})}
    bc.onmessage=e=>fire(e.data.path,e.data.val);return loop}
  const peers=()=>(typeof ONL!=='undefined'&&ONL.list)?ONL.list():[];
  const peerOf=id=>peers().find(p=>p.id===id);
  /* fantasmas atacables */
  function sync(b,dt){const p=peerOf(b.rp);if(!p||b.lvl!==LV.id||p.lv<PVP_LV||hero.lv<PVP_LV||!gapOk(p.lv,hero.lv)||safeAt(p.x,p.y)){const i=wild.indexOf(b);if(i>=0)wild.splice(i,1);if(hero.target===b)hero.target=null;return}
    b.x=p.x;b.y=p.y;b.lv=p.lv;b.nm=p.n;b.skull=p.sk?'red':null;b.dir=p.dir||'s';b.max=110+5*p.lv;
    const rem=Math.max(1,Math.round((p.hp==null?100:p.hp)/100*b.max));
    if(T0-(b.lastHit||-9)>1.2||rem<b.hp)b.hp=rem}
  function reconcile(){if(typeof LV==='undefined'||!LV)return;const meId=me();
    for(const p of peers()){if(p.id===meId||p.lv<PVP_LV||hero.lv<PVP_LV||!gapOk(p.lv,hero.lv)||safeAt(p.x,p.y))continue;
      if(wild.some(b=>b.rp===p.id))continue;
      const bi=Math.max(0,PL_BODIES.indexOf(p.k)),s=st.get(p.id),mx=110+5*p.lv;
      wild.push({mob:'jug'+bi,sp:null,lv:p.lv,shiny:false,x:p.x,y:p.y,hp:mx,max:mx,vx:0,vy:0,t:0,flash:0,frozen:false,flee:0,bob:0,lvl:LV.id,spw:{x0:p.x-9,x1:p.x+9,y0:p.y-9,y1:p.y+9,lv:[p.lv,p.lv]},homeL:LV,st:'idle',stun:0,tele:null,cdE:9,kx:0,ky:0,aggro:0,ph:0,dir:'s',n:0,pl:1,rp:p.id,nm:p.n,hostile:false,skull:p.sk?'red':null,fh:s&&Date.now()-s.t<180000?s.fh:null,unj:s&&Date.now()-s.t<180000?s.unj:0})}
    for(let i=wild.length-1;i>=0;i--){const b=wild[i];if(b.rp&&(b.lvl!==LV.id||!peerOf(b.rp))){if(hero.target===b)hero.target=null;wild.splice(i,1)}}}
  /* atacante: manda el golpe */
  function hit(b,dmg,mult){const id=me();if(!id||!b.rp)return;b.lastHit=T0;st.set(b.rp,{fh:b.fh,unj:b.unj,t:Date.now(),hit:Date.now()});
    T.send('pvp/'+b.rp,{a:id,d:Math.round(dmg),t:Date.now(),c:mult>1.8?1:0})}
  /* defensor: recibe el golpe (validado) */
  function recv(v){if(!v||typeof v.a!=='string'||typeof v.d!=='number'||!(v.d>0))return;
    if(Math.abs(Date.now()-v.t)>FRESH||hero.hp<=0||hero.lv<PVP_LV||safeAt(hero.x,hero.y))return;
    const p=peerOf(v.a);if(!p||p.lv<PVP_LV||!gapOk(p.lv,hero.lv)||Math.hypot(p.x-hero.x,p.y-hero.y)>RANGE)return;
    const n=performance.now(),arr=(hits.get(v.a)||[]).filter(t=>n-t<1000);if(arr.length>=HIT_RATE)return;arr.push(n);hits.set(v.a,arr);
    const d=Math.min(v.d*DMG_K,hero.mhp*CAP/ (60/(60+hero.def)));
    last.from={id:v.a,n:p.n,t:Date.now()};hero.combatT=Math.max(hero.combatT,10);
    const s=st.get(v.a)||{};s.fh='bot';s.t=Date.now();st.set(v.a,s);const g=wild.find(b=>b.rp===v.a);if(g){g.fh='bot';g.aggro=1}
    hurt(d,null,true)}
  /* aviso de muerte */
  let pdie=false;function onMyDeath(){const f=last.from;last.from=null;pdie=!!(f&&Date.now()-f.t<=12000);if(!f||Date.now()-f.t>12000)return;T.send('pvk/'+f.id,{v:me(),n:String(hero.name||'Jugador').slice(0,14),t:Date.now()})}
  function recvKill(v){if(!v||typeof v.v!=='string'||Math.abs(Date.now()-v.t)>15000)return;const s=st.get(v.v);
    if(!s||!s.hit||Date.now()-s.hit>15000||s.kd&&Date.now()-s.kd<60000)return;s.kd=Date.now();
    pvpKill({pl:1,nm:v.n||'un jugador',skull:s.fh==='bot'&&!s.unj?'red':null,unj:s.unj,fh:s.fh})}
  function start(){if(started)return;const id=me();if(!id)return;started=true;subs.push(T.watch('pvp/'+id,recv),T.watch('pvk/'+id,recvKill))}
  setInterval(()=>{try{if(!started)start();if(started&&(typeof LV!=='undefined')&&LV)reconcile()}catch(e){}},300);
  window.addEventListener('rt-ready',()=>{try{start()}catch(e){}});
  /* si muero, aviso al último atacante */
  (function(){const o=window.onDeath;if(typeof o==='function')window.onDeath=function(){try{onMyDeath()}catch(e){}return o.apply(this,arguments)}})();
  return{sync,hit,recv,recvKill,useLoop,start,st,diedByPlayer(){const v=pdie;pdie=false;return v},get active(){return started}}})();
