/* En línea: ves a los demás jugadores en tiempo real (Realtime Database, ruta live/m_<mapa>/<uid>).
   Cada jugador publica su posición ~4 veces por segundo (solo si cambia) y un latido cada 2.5 s; los demás se suavizan y se dibujan con su raza, apariencia y arma. */
const ONL=(function(){
  const peers=new Map();let zone=null,unsub=null,myRef=null,lastSend=0,lastSig='',lastChk=0,status='';
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const me=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||null;
  /* cuentas propias: mis uids anteriores (este navegador) y mi cuenta de Google, para no verme a mí mismo duplicado */
  const myUids=()=>{try{return JSON.parse(localStorage.getItem('oc_uids')||'[]')}catch(e){return[]}};
  const acct=()=>((window.CLOUD&&CLOUD.user&&CLOUD.user.uid)||'').slice(0,8);
  function noteUid(){const m=me();if(!m)return;try{const a=myUids();if(!a.includes(m)){a.push(m);localStorage.setItem('oc_uids',JSON.stringify(a.slice(-8)))}}catch(e){}}
  const isMine=(k,d)=>{const mid=me()||'',mine=new Set(myUids().map(x=>x.slice(0,6))),ma=acct();
    if(k.slice(0,6)!==mid.slice(0,6)&&mine.has(k.slice(0,6)))return true;
    if(ma&&d.a&&d.a===ma)return true;
    if(d.u&&String(d.u).split(',').some(x=>x&&(x===mid.slice(0,6)||mine.has(x))))return true;
    return false};
  let joinedUid=null;
  function leave(){try{unsub&&unsub()}catch(e){}unsub=null;if(myRef){try{rt().DB.remove(myRef)}catch(e){}myRef=null}peers.clear();zone=null}
  function join(z){const r=rt(),id=me();if(!r||!id)return;leave();zone=z;joinedUid=id;noteUid();const D=r.DB;
    myRef=D.ref(r.db,'live/m_'+z+'/'+id);
    try{D.onDisconnect(myRef).remove()}catch(e){}
    unsub=D.onValue(D.ref(r.db,'live/m_'+z),snap=>{const v=snap.val()||{},now=performance.now(),mid=me();status='ok';
      for(const k in v){if(k===mid)continue;const d=v[k];if(!d||typeof d.x!=='number'||(d.exp&&Date.now()>d.exp))continue;
        if(isMine(k,d)){peers.delete(k);continue}
        if(d.n===String(hero.name||'Jugador').slice(0,14)&&d.k===hero.race+'_'+hero.g&&Math.abs((d.lv|0)-hero.lv)<=3){peers.delete(k);continue} /* mi propia sesión anterior (otro uid al entrar con Google): no mostrar */
        let p=peers.get(k);
        if(!p){p={id:k,x:d.x,y:d.y,ph:0,seen:now,t:d.t};peers.set(k,p)}
        if(d.t!==p.t){p.t=d.t;p.seen=now;p.at=now}
        p.bx=d.x;p.by=d.y;p.vx=d.vx||0;p.vy=d.vy||0;p.tx=d.x;p.ty=d.y;p.dir=d.d||'s';p.mv=!!d.mv;p.n=d.n||'Jugador';p.k=d.k||'human_m';p.lk=d.lk;p.sh=d.sh||null;p.w=d.w|0;p.lv=d.lv|0;p.g=typeof d.g==='string'?d.g.slice(0,16):'';p.sk=d.sk|0;p.hp=typeof d.hp==='number'?d.hp:100;p.cs=Array.isArray(d.cs)?d.cs:null;p.exp=d.exp||0;ANIM.onRemote(p,d.an,Date.now()-(d.t||0))}
      for(const k of [...peers.keys()])if(!(k in v)||k===mid)peers.delete(k)},e=>{status='err:'+((e&&e.code)||e)})}
  let px=null,py=null,pt=0;
  let discMode='';
  const tagged=()=>hero.combatT>0||!!hero.skull;
  function send(now){if(!myRef||now-lastSend<100)return;
    const x=Math.round(hero.x),y=Math.round(hero.y),mv=hero.moving?1:0;
    let vx=0,vy=0;if(px!==null&&now>pt){vx=Math.round((hero.x-px)/((now-pt)/1000));vy=Math.round((hero.y-py)/((now-pt)/1000))}px=hero.x;py=hero.y;pt=now;
    if(Math.abs(vx)>400)vx=0;if(Math.abs(vy)>400)vy=0;
    const an=ANIM.pack(),sig=x+','+y+','+hero.dir+','+mv+','+(an?an[4]:0)+','+Math.round(hero.hp/Math.max(1,hero.mhp)*20)+','+(typeof SHM!=='undefined'?SHM.sig():'');
    if(sig===lastSig&&now-lastSend<2500)return;lastSig=sig;lastSend=now;
    const l=hero.look||{};
    const pay={sh:(typeof SHM!=='undefined')?SHM.out(now):{v:1},a:acct(),u:myUids().slice(-4).map(x=>x.slice(0,6)).join(','),n:String(hero.name||'Jugador').slice(0,14),x,y,vx,vy,d:hero.dir,mv,k:hero.race+'_'+hero.g,lk:[l.skin|0,l.hair===undefined?-1:l.hair,l.top===undefined?-1:l.top,l.legs===undefined?-1:l.legs,l.boots===undefined?-1:l.boots],w:hero.eq.weapon|0,lv:hero.lv,g:(typeof CHAT!=='undefined'&&hero.guild&&CHAT.GU.name)?String(CHAT.GU.name).slice(0,16):'',t:Date.now(),sk:hero.skull?1:0,hp:Math.max(0,Math.round(hero.hp/Math.max(1,hero.mhp)*100)),an,cs:(typeof COS!=='undefined')?COS.pack():['','']};
    rt().DB.set(myRef,pay).catch(e=>{status='err:'+((e&&e.code)||e)});
    try{const D=rt().DB;if(tagged()){if(now-(send.od||0)>1200){send.od=now;D.onDisconnect(myRef).set(Object.assign({},pay,{mv:0,vx:0,vy:0,exp:Date.now()+15000}));discMode='ghost'}}else if(discMode==='ghost'){D.onDisconnect(myRef).remove();discMode=''}}catch(e){}}
  let toldErr=0,known=new Set();
  function tick(dt){const now=performance.now();
    if(!toldErr&&status.startsWith('err')){toldErr=1;toast('🌐 En línea: no pude conectar ('+status.slice(4)+')',3500)}
    if(!toldErr&&window.CLOUD&&CLOUD.rtErr&&!rt()){toldErr=1;toast('🌐 En línea: sin sesión de invitado ('+CLOUD.rtErr+')',3500)}
    if(rt()&&me()&&(!zone||zone!==LV.id)&&now-lastChk>400){lastChk=now;join(LV.id)}
    if(zone&&joinedUid&&me()&&me()!==joinedUid){leave();return}
    if(!zone)return;send(now);
    for(const p of peers.values()){if(p.at!==undefined&&p.mv){const a=Math.min(.35,(now-p.at)/1000);p.tx=p.bx+p.vx*a;p.ty=p.by+p.vy*a}const k=Math.min(1,dt*16);if(Math.hypot(p.tx-p.x,p.ty-p.y)>600){p.x=p.tx;p.y=p.ty}else{p.x+=(p.tx-p.x)*k;p.y+=(p.ty-p.y)*k}
      const mv=Math.hypot(p.tx-p.x,p.ty-p.y)>3||p.mv;p.mvNow=mv;if(mv)p.ph+=dt*6.2;if(!known.has(p.id)){known.add(p.id);toast('👥 '+p.n+' está aquí',1600)}}}
  const list=()=>{const now=performance.now(),W=Date.now(),best=new Map();
    for(const p of peers.values()){if(!(p.exp?W<p.exp:(now-p.seen<9000&&(!p.t||W-p.t<45000))))continue;
      /* mismo personaje (nombre+raza+apariencia) con dos uids (PC con Google + sesión vieja): dejar solo el más reciente */
      const key=p.n+'|'+p.k+'|'+(p.lk||[]).join(','),o=best.get(key);if(!o||(p.t||0)>(o.t||0))best.set(key,p)}
    return [...best.values()]};
  function draw(p){if(typeof COS!=='undefined'&&p.cs){COS.aura(p.x,p.y,p.cs[0]);COS.trail('p_'+(p.id||p.n),p.x,p.y,p.cs[2])}const R=RACES.find(r=>r.id===(p.k||'').split('_')[0])||RACES[0],look=p.lk?{skin:p.lk[0],hair:p.lk[1],top:p.lk[2],legs:p.lk[3],boots:p.lk[4]}:defLook();
    const eq={weapon:p.w,head:0,chest:0,legs:0,boots:0,shield:0,ring:0,amulet:0},P=ANIM.heroPose(p);
    if(P&&ANIM.drawHero(p.k,eq,p.dir,p.x,p.y,R.sc,1,P,look))return;
    drawHeroChar(p.k,eq,p.dir,p.ph,p.x,p.y,R.sc,p.mvNow,1,look)}
  window.addEventListener('beforeunload',()=>{try{if(myRef&&!tagged())rt().DB.remove(myRef)}catch(e){}});
  return {tick,list,draw,leave,count:()=>list().length,get status(){return status||(rt()?'conectando':'sin conexión')}}})();