/* Chat y jugadores en línea.
   - Contador "🟢 N en línea" debajo del minimapa (toca para abrir el chat; punto rojo = mensajes nuevos).
   - Chat GLOBAL (todos) y PRIVADO (susurros). Toca a otro jugador en el mundo → menú: Susurrar, Invitar al grupo, Silenciar.
   - Seguridad: máx. 120 letras, 1 mensaje cada 2 s, se quitan enlaces y malas palabras, y cada quien puede silenciar a otros.
   - Datos (Realtime Database): n2/on/<uid> (presencia), n2/chat/<id> (global), n2/dm/<destino>/<id> (privado; el que lo recibe lo borra).
   - Pruebas sin internet: ?chatloop=<uid> usa BroadcastChannel. */
const CHAT=(function(){
  const MAXL=120,RATE=2000,KEEP=60;
  let lastRead=0;try{lastRead=+localStorage.getItem('oc_chat_read')||0}catch(e){}const markRead=()=>{lastRead=Date.now();try{localStorage.setItem('oc_chat_read',String(lastRead))}catch(e){}};
  let log=[],count=0,unread=0,panel=null,menu=null,pill=null,tab='g',to=null,lastSend=0,started=false,loop=null,startT=Date.now(),mine=[];
  let muted=new Set();try{muted=new Set(JSON.parse(localStorage.getItem('oc_mute')||'[]'))}catch(e){}
  const rt=()=>window.CLOUD&&CLOUD.rt&&CLOUD.rt.db?CLOUD.rt:null;
  const me=()=>(window.CLOUD&&CLOUD.uid&&CLOUD.uid())||(loop&&loop.uid)||null;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const BAD=/\b(puto|puta|pendejo|pendeja|verga|chingar|chinga|mierda|cabron|cabrón|marica|maricon|maricón|nazi|zorra|idiota|estupido|estúpido)\w*/gi;
  const clean=(t,L)=>String(t).replace(/https?:\/\/\S+|www\.\S+|\b\S+\.(com|net|org|gg|io|me)\b\S*/gi,'[enlace]').replace(BAD,m=>'*'.repeat(m.length)).replace(/\s+/g,' ').trim().slice(0,L||MAXL);
  // ---------- transporte ----------
  const T={
    start(){
      if(loop){loop.on('on',v=>setCount(v));return}
      const r=rt();if(!r)return false;const D=r.DB,db=r.db,id=me();
      const pr=D.ref(db,'n2/on/'+id);const pub=()=>D.set(pr,{n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,t:Date.now()}).catch(()=>{});
      try{D.onDisconnect(pr).remove()}catch(e){}pub();setInterval(pub,60000);
      D.onValue(D.ref(db,'n2/on'),s=>{const v=s.val()||{},W=Date.now(),mn=String(hero.name||'Jugador').slice(0,14),seen=new Set([mn]);let c=1;for(const k in v){if(k===id)continue;const o=v[k];if(!o||(o.t&&W-o.t>150000))continue;const nm=String(o.n||k);if(seen.has(nm))continue;seen.add(nm);c++}setCount(c)},()=>{});
      D.onChildAdded(D.query(D.ref(db,'n2/chat'),D.limitToLast(30)),s=>{const m=s.val();if(m)onMsg(m,false,s.key)},()=>toast('💬 El chat no está disponible por ahora',2500));
      D.onChildAdded(D.ref(db,'n2/dm/'+id),s=>{const m=s.val();if(m)onMsg(m,true,s.key);try{D.remove(s.ref)}catch(e){}},()=>{});
      return true},
    pubG(m){if(loop)return loop.send('chat',m);const r=rt();if(!r)return;const D=r.DB,ref=D.push(D.ref(r.db,'n2/chat'));mine.push([ref,Date.now()]);D.set(ref,m).catch(()=>toast('💬 No se pudo enviar',1800));
      while(mine.length&&Date.now()-mine[0][1]>6e5){try{D.remove(mine.shift()[0])}catch(e){mine.shift()}}},
    pubD(uid,m){if(loop)return loop.send('dm:'+uid,m);const r=rt();if(!r)return;const D=r.DB;D.set(D.push(D.ref(r.db,'n2/dm/'+uid)),m).catch(()=>toast('💬 No se pudo enviar',1800))}};
  function useLoop(uid){const bc=new BroadcastChannel('chat_loop'),W={};let peers=new Set([uid]);
    loop={uid,on(k,cb){W[k]=cb},send(k,v){bc.postMessage({k,v,from:uid});if(k==='chat')setTimeout(()=>onMsg(v,false,'l'+Math.random()),0)}};
    bc.onmessage=e=>{const{k,v,from}=e.data;if(k==='hi'){peers.add(from);W.on&&W.on(peers.size);bc.postMessage({k:'hi2',from:uid});return}if(k==='hi2'){peers.add(from);W.on&&W.on(peers.size);return}
      if(k==='chat')onMsg(v,false,'x'+Math.random());else if(k==='dm:'+uid)onMsg(v,true,'d'+Math.random())};
    bc.postMessage({k:'hi',from:uid})}

  // ---------- gremios (rutas gld/, gm/, gc/ de database.rules.json) ----------
  const GU={id:'',name:'',o:'',mem:{},list:null,busy:false,err:'',st:false,
    ok(){return !!rt()&&!!me()},
    slug(n){return String(n).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'').slice(0,16)},
    start(){const id=hero.guild;if(!id||GU.st||!GU.ok())return;GU.st=true;GU.id=id;const r=rt(),D=r.DB,db=r.db,u=me();
      D.onValue(D.ref(db,'gld/'+id),s=>{const v=s.val();if(!v){if(GU.name){toast('🏰 Tu gremio ya no existe',2500)}GU.leaveLocal();return}GU.name=v.n;GU.o=v.o;GU.paint()},()=>{});
      D.onValue(D.ref(db,'gm/'+id),s=>{GU.mem=s.val()||{};if(GU.mem&&!GU.mem[u]&&Object.keys(GU.mem).length){GU.leaveLocal();toast('🏰 Ya no estás en el gremio',2500);return}GU.paint()},()=>{});
      D.onChildAdded(D.query(D.ref(db,'gc/'+id),D.limitToLast(30)),s=>{const m=s.val();if(m)onMsg(Object.assign({},m,{ch:'G'}),false,'G'+s.key)},()=>{})},
    leaveLocal(){hero.guild='';GU.id='';GU.name='';GU.o='';GU.mem={};GU.st=false;try{saveGame()}catch(e){}GU.paint()},
    paint(){if(panel&&panel.style.display==='block'&&tab==='G')render()},
    load(){if(!GU.ok())return;GU.busy=true;const r=rt(),D=r.DB;D.get(D.query(D.ref(r.db,'gld'),D.orderByChild('t'),D.limitToLast(30))).then(s=>{const v=s.val()||{};GU.list=Object.keys(v).map(k=>Object.assign({id:k},v[k])).sort((a,b)=>b.t-a.t);GU.busy=false;GU.err='';GU.paint()}).catch(()=>{GU.busy=false;GU.err='Los gremios aún no están activados en el servidor.';GU.list=[];GU.paint()})},
    create(name){if(hero.guild)return toast('🏰 Ya estás en un gremio',1800);if(!GU.ok())return toast('🏰 Sin conexión',1800);name=String(name||'').replace(/\s+/g,' ').trim().replace(BAD,m=>'*'.repeat(m.length));const id=GU.slug(name);
      if(hero.lv<15)return toast('🏰 Necesitas nivel 15 para fundar un gremio',2200);if(name.length<3||id.length<3)return toast('🏰 Nombre muy corto (mín. 3 letras)',2000);if(/\*/.test(name))return toast('🏰 Ese nombre no se puede usar',2000);if(hero.gold<2000)return toast('🏰 Fundar un gremio cuesta 2000 monedas',2200);
      const r=rt(),D=r.DB,u=me();GU.busy=true;D.set(D.ref(r.db,'gld/'+id),{n:name.slice(0,16),o:u,t:Date.now()}).then(()=>D.set(D.ref(r.db,'gm/'+id+'/'+u),{n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,t:Date.now()})).then(()=>{hero.gold-=2000;hero.guild=id;GU.busy=false;GU.st=false;try{saveGame()}catch(e){}GU.start();toast('🏰 ¡Fundaste el gremio '+esc(name)+'!',2500);tab='G';render()}).catch(()=>{GU.busy=false;toast('🏰 Ese nombre ya existe o los gremios no están activos',2600);GU.load()})},
    join(id){if(hero.guild)return toast('🏰 Ya estás en un gremio',1800);if(!GU.ok())return;const r=rt(),D=r.DB,u=me();D.set(D.ref(r.db,'gm/'+id+'/'+u),{n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,t:Date.now()}).then(()=>{hero.guild=id;GU.st=false;try{saveGame()}catch(e){}GU.start();toast('🏰 Te uniste al gremio',2000);render()}).catch(()=>toast('🏰 No se pudo unir',2000))},
    leave(){if(!hero.guild||!GU.ok())return;const r=rt(),D=r.DB,u=me(),id=hero.guild,others=Object.keys(GU.mem).filter(k=>k!==u);
      const go=()=>D.remove(D.ref(r.db,'gm/'+id+'/'+u)).then(()=>{if(GU.o===u&&!others.length)return D.remove(D.ref(r.db,'gld/'+id))}).catch(()=>{});
      if(GU.o===u&&others.length){const nx=others.sort((a,b)=>(GU.mem[a].t||0)-(GU.mem[b].t||0))[0];D.update(D.ref(r.db,'gld/'+id),{o:nx}).then(go).then(()=>{GU.leaveLocal();toast('🏰 Saliste; el nuevo líder es '+esc(GU.mem[nx]?GU.mem[nx].n:''),2500);render()}).catch(()=>toast('🏰 No se pudo salir',2000));return}
      go().then(()=>{GU.leaveLocal();toast('🏰 Saliste del gremio',2000);render()})},
    kick(u){if(GU.o!==me()||u===me())return;const r=rt();r.DB.remove(r.DB.ref(r.db,'gm/'+hero.guild+'/'+u)).catch(()=>{})},
    pub(m){const r=rt();if(!r||!hero.guild)return;const D=r.DB,ref=D.push(D.ref(r.db,'gc/'+hero.guild));D.set(ref,m).catch(()=>toast('💬 No se pudo enviar',1800))},
    html(){const u=me();let h='';
      if(!GU.ok())return '<div class="note">Conéctate para usar gremios.</div>';
      if(!hero.guild){h+='<div class="note">Un gremio es tu casa con amigos: chat propio, lista de miembros y líder. Fundar uno cuesta <b>2000 monedas</b> y pide <b>nivel 15</b>.</div>';
        h+='<div style="display:flex;gap:6px;margin:6px 0"><input id="gIn" maxlength="16" placeholder="Nombre del nuevo gremio" style="flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid #fff3;background:#0008;color:#fff;font-size:14px"><button class="sb go" data-a="gc">Fundar</button></div>';
        if(GU.list===null){GU.load();h+='<div class="note">Buscando gremios…</div>'}
        else if(GU.err)h+='<div class="note">'+esc(GU.err)+'</div>';
        else h+=GU.list.length?'<div class="sub" style="margin:4px 0">Gremios para unirte:</div><div style="max-height:'+(IS_TOUCH0?'14vh':'160px')+';overflow-y:auto">'+GU.list.map(g=>'<div class="row"><span class="nm">🏰 '+esc(g.n)+'</span><button class="sb" data-a="gj:'+esc(g.id)+'">Unirme</button></div>').join('')+'</div>':'<div class="note">Aún no hay gremios. ¡Funda el primero!</div>';
        return h}
      const ks=Object.keys(GU.mem);
      h+='<div class="sub" style="margin:2px 0"><b>🏰 '+esc(GU.name||'…')+'</b> · '+ks.length+' miembro'+(ks.length===1?'':'s')+(GU.o===u?' · eres el líder 👑':'')+'</div>';
      h+='<div style="max-height:'+(IS_TOUCH0?'9vh':'90px')+';overflow-y:auto;font-size:12px;margin-bottom:4px">'+ks.map(k=>{const m=GU.mem[k];return '<div class="row" style="padding:2px 0"><span class="nm">'+(k===GU.o?'👑 ':'')+esc(m.n||'?')+'<span class="sub" style="display:inline;margin-left:6px">Nv '+(m.lv|0)+'</span></span>'+(GU.o===u&&k!==u?'<button class="sb" data-a="gk:'+k+'">Expulsar</button>':'')+'</div>'}).join('')+'</div>';
      h+='<div style="text-align:right;margin:2px 0"><button class="sb" data-a="gl">Salir del gremio</button></div>';
      return h}};
  setInterval(()=>{try{if(hero.guild&&!GU.st)GU.start()}catch(e){}},2000);
  function setCount(n){count=n;paintPill()}
  // ---------- mensajes ----------
  function onMsg(m,dm,key){if(!m||typeof m.m!=='string'||typeof m.u!=='string')return;if(muted.has(m.u))return;
    const fresh=Date.now()-(m.t||0)<20000;if(!dm&&m.u===me()&&log.some(x=>x.key===key))return;
    const e={key,u:m.u,n:String(m.n||'?').slice(0,14),lv:m.lv|0,m:clean(m.m||'').slice(0,MAXL),dm,k:m.k||'',ch:(['g','c','a','e','G'].includes(m.ch)?m.ch:'g'),t:m.t||Date.now(),own:m.u===me()};
    if(m.k==='inv'){e.m=String(m.m).slice(0,5).toUpperCase().replace(/[^A-Z0-9]/g,'')}
    log.push(e);if(log.length>KEEP)log.shift();
    const open=panel&&panel.style.display==='block';
    if(!e.own&&(!open||(dm?tab!=='d':tab!==e.ch))&&(e.t||0)>lastRead){unread++;if(dm&&fresh)toast(m.k==='inv'?'👥 '+esc(e.n)+' te invita a su grupo (toca 🟢 para aceptar)':'✉ '+esc(e.n)+': '+esc(e.m),3500)}
    if(open&&!e.own&&(dm?tab==='d':tab===e.ch))markRead();paintPill();if(open)render()}
  function send(text){const all=clean(text,360);if(!all)return;const now0=Date.now();if(now0-lastSend<RATE)return toast('💬 Espera un momento entre mensajes',1200);if(!me())return toast('💬 Sin conexión',1500);
    if(tab==='d'&&!to)return toast('💬 Elige a quién susurrar (toca a un jugador)',2200);
    const parts=[];let r=all;while(r.length>115){let k=r.lastIndexOf(' ',115);if(k<60)k=115;parts.push(r.slice(0,k).trim());r=r.slice(k).trim()}if(r)parts.push(r);
    parts.forEach((p,i)=>{if(i===0)sendOne(p,false);else setTimeout(()=>sendOne(p,true),i*500)});lastSend=now0+(parts.length-1)*500}
  function sendOne(t,more){const now=Date.now();
    const m={u:me(),n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,m:t,t:Date.now()};
    if(tab==='d'){if(!to)return toast('💬 Elige a quién susurrar (toca a un jugador)',2200);T.pubD(to.u,m);log.push({key:'o'+now,u:me(),n:'Tú → '+to.n,lv:hero.lv,m:t,dm:true,own:true,t:now});try{if(panel)render()}catch(e){}}
    else if(tab==='G'){if(!hero.guild)return toast('🏰 No tienes gremio',1800);GU.pub(Object.assign({},m,{t:firebaseTs()}))}
    else T.pubG(Object.assign({},m,{t:firebaseTs(),ch:['g','c','a','e'].includes(tab)?tab:'g'}))}
  const firebaseTs=()=>{try{return rt()?rt().DB.serverTimestamp():Date.now()}catch(e){return Date.now()}};
  function invite(p){let id=PT.id;if(!id){PT.create();id=PT.id}if(!id)return toast('👥 Necesitas conexión para invitar',2000);
    T.pubD(p.id,{u:me(),n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,m:id,k:'inv',t:Date.now()});toast('👥 Invitación enviada a '+esc(p.n),2000)}
  function findGroup(){if(!me())return toast('💬 Sin conexión',1500);const now=Date.now();if(now-lastSend<RATE)return toast('💬 Espera un momento',1200);let id=PT.id;if(!id){PT.create();id=PT.id}if(!id)return toast('👥 Necesitas conexión',2000);lastSend=now;
    T.pubG({u:me(),n:String(hero.name||'Jugador').slice(0,14),lv:hero.lv|0,m:id,k:'inv',ch:'e',t:firebaseTs()});toast('📢 Anunciaste tu grupo en el canal Equipo',2000)}
  function mute(p){if(muted.has(p.id)){muted.delete(p.id);toast('🔔 Ya ves de nuevo a '+esc(p.n),1500)}else{muted.add(p.id);toast('🔇 Silenciaste a '+esc(p.n),1500)}try{localStorage.setItem('oc_mute',JSON.stringify([...muted].slice(-60)))}catch(e){}}
  // ---------- interfaz ----------
  function paintPill(){if(!pill)return;if(!document.getElementById('chBadgeCss')){const st=document.createElement('style');st.id='chBadgeCss';st.textContent='@keyframes chB{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}';document.head.appendChild(st)}
    pill.innerHTML='🟢 '+Math.max(1,count)+(matchMedia('(pointer:coarse)').matches?'':' en línea')+(unread?' <b style="display:inline-block;min-width:16px;height:16px;line-height:16px;padding:0 3px;box-sizing:border-box;border-radius:9px;background:#ff2d2d;color:#fff;font-size:10px;text-align:center;margin-left:4px;vertical-align:middle;box-shadow:0 0 8px #ff2d2d;animation:chB 1s infinite">'+(unread>9?'9+':unread)+'</b> 💬':' 💬')+(window.CLK&&matchMedia('(pointer:coarse)').matches?(()=>{const m=/\(([^)]+)\)/.exec(CLK.ev()||'');return m?' <span style="font-size:10px;opacity:.85">🌍'+m[1].replace(/\s/g,'')+'</span>':''})():window.CLK?'<div style="font-size:10px;opacity:.85;line-height:1.25;white-space:normal;text-align:left">'+CLK.now()+'<br>'+CLK.ev()+'</div>':'')}
  setInterval(()=>{try{paintPill()}catch(e){}},20000);
  function placePill(){const mm=document.getElementById('mini');if(!pill||!mm)return;const r=mm.getBoundingClientRect(),vis=getComputedStyle(mm).display!=='none'&&r.width>0&&r.bottom>0;pill.style.display=vis?'block':'none';if(!vis)return;const lc=document.getElementById('lcol');
    if(lc&&!document.body.classList.contains('touch')){if(pill.parentNode!==lc)lc.appendChild(pill);pill.style.position='static';pill.style.width='100%';pill.style.left=pill.style.top='auto';return}
    if(pill.parentNode!==document.body)document.body.appendChild(pill);pill.style.position='fixed';pill.style.left=r.left+'px';pill.style.top=(r.bottom+3)+'px';pill.style.width=r.width+'px'}
  function render(){if(!panel||panel.style.display!=='block')return;
    let h='<h3>💬 Chat <span style="font-weight:400;font-size:11px;opacity:.8">🟢 '+Math.max(1,count)+' en línea</span><span class="x" data-a="x">×</span></h3><div class="tabs"><button class="'+(tab==='g'?'on':'')+'" data-a="t:g">Global</button><button class="'+(tab==='c'?'on':'')+'" data-a="t:c">Comercio</button><button class="'+(tab==='a'?'on':'')+'" data-a="t:a">Ayuda</button><button class="'+(tab==='e'?'on':'')+'" data-a="t:e">Equipo</button><button class="'+(tab==='G'?'on':'')+'" data-a="t:G">🏰 Gremio</button><button class="'+(tab==='d'?'on':'')+'" data-a="t:d">Privado</button><button class="'+(tab==='n'?'on':'')+'" data-a="t:n">Cerca</button></div>';
    if(tab==='n'){const L=(typeof ONL!=='undefined'?ONL.list():[]);h+=L.length?L.map(p=>'<div class="row"><span class="nm">'+esc(p.n)+'<span class="sub">Nv '+(p.lv|0)+'</span></span><button class="sb" data-a="w:'+p.id+'">Susurrar</button><button class="sb" data-a="i:'+p.id+'">Invitar</button><button class="sb" data-a="m:'+p.id+'">'+(muted.has(p.id)?'Oír':'Silenciar')+'</button></div>').join(''):'<div class="note">No hay jugadores cerca. En tu mapa solo ves a quienes están contigo; el chat global llega a todos.</div>'}
    else if(tab==='G'&&!hero.guild){h+=GU.html()}
    else{const rows=log.filter(e=>tab==='d'?e.dm:(!e.dm&&e.ch===tab));
      h+='<div id="chLog" style="max-height:'+(IS_TOUCH0?'16vh':'220px')+';overflow-y:auto;overflow-x:hidden;word-break:break-word;overflow-wrap:anywhere;padding:0 4px 6px 0;margin:4px 0;line-height:1.35">'+(rows.length?rows.map(e=>{const nm='<b style="color:'+(e.own?'#9fe3ff':e.dm?'#d8a8ff':'#ffd98a')+'">'+esc(e.n)+(e.lv&&!e.own?' <span style="opacity:.6;font-weight:400">Nv'+e.lv+'</span>':'')+'</b>';
        return '<div>'+nm+': '+(e.k==='inv'?(e.dm?'te invita a su grupo ':'busca grupo ')+'<button class="sb go" data-a="j:'+esc(e.m)+'">Unirme</button>':esc(e.m))+'</div>'}).join(''):'<div class="note">'+(tab==='d'?'Aquí llegan tus susurros. Toca a un jugador en el mundo y elige Susurrar.':tab==='c'?'Canal de COMERCIO: aquí se compra y vende. Ej: "Vendo espada Nv20, 500 oro".':tab==='a'?'Canal de AYUDA: pregunta dudas del juego y los veteranos te responden.':tab==='e'?'Canal de EQUIPO: toca "Buscar grupo" para anunciar tu grupo y que otros se unan con un toque.':'Aún no hay mensajes. ¡Saluda!')+'</div>')+'</div>';
      if(tab==='G')h=h.replace('<div id="chLog"',GU.html()+'<div id="chLog"');
      if(tab==='e')h+='<div style="margin:2px 0"><button class="sb go" data-a="f">📢 Buscar grupo</button></div>';
      if(tab==='d')h+='<div class="sub" style="margin:2px 0">'+(to?'Para: <b>'+esc(to.n)+'</b> <span data-a="u" style="cursor:pointer;opacity:.7">(cambiar)</span>':'Sin destinatario: toca a un jugador y elige Susurrar.')+'</div>';
      h+='<div style="display:flex;gap:6px"><input id="chIn" maxlength="360" placeholder="'+(tab==='d'?'Susurro…':tab==='G'?'Mensaje al gremio…':'Escribe un mensaje…')+'" style="flex:1;min-width:0;padding:8px;border-radius:8px;border:1px solid #fff3;background:#0008;color:#fff;font-size:14px"><button class="sb go" data-a="s">Enviar</button></div>'}
    const keep=panel.querySelector('#chIn'),v=keep?keep.value:'',f=keep&&document.activeElement===keep;panel.innerHTML=h;const inp=panel.querySelector('#chIn');if(inp){inp.value=v;if(f)inp.focus();inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const tx=inp.value;inp.value='';send(tx);const n=panel.querySelector('#chIn');if(n){n.value='';if(!document.body.classList.contains('touch'))n.blur()}render();if(!document.body.classList.contains('touch')){const a=document.activeElement;if(a&&a.blur)a.blur()}}if(e.key==='Escape')showPanel('#pChat',false)};inp.onkeyup=e=>e.stopPropagation();inp.onfocus=()=>{try{for(const k in keys)keys[k]=false}catch(er){}}}
    const lg=panel.querySelector('#chLog');if(lg){lg.scrollTop=1e6;requestAnimationFrame(()=>{lg.scrollTop=1e6;setTimeout(()=>{lg.scrollTop=1e6},60)})}}
  function open(t){if(!panel)return;if(t)tab=t;const want=panel.style.display!=='block'||!!t;showPanel('#pChat',want);if(panel.style.display==='block'){unread=0;markRead();paintPill();render()}}
  function whisper(p){to={u:p.id,n:p.n};open('d');setTimeout(()=>{const i=panel&&panel.querySelector('#chIn');if(i)i.focus()},50)}
  const peerById=id=>(typeof ONL!=='undefined'?ONL.list():[]).find(p=>p.id===id);
  function showMenu(p,x,y){hideMenu();menu=document.createElement('div');menu.style.cssText='position:fixed;z-index:70;background:rgba(14,17,26,.96);border:1px solid #fff4;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:4px;min-width:130px;color:#fff;font-size:13px';
    menu.innerHTML='<div style="padding:2px 6px;font-weight:700">'+esc(p.n)+' <span style="opacity:.6;font-weight:400">Nv '+(p.lv|0)+'</span></div><button class="sb" data-a="w">💬 Susurrar</button><button class="sb" data-a="i">👥 Invitar al grupo</button><button class="sb" data-a="m">'+(muted.has(p.id)?'🔔 Dejar de silenciar':'🔇 Silenciar')+'</button>';
    document.body.appendChild(menu);const W=innerWidth,H=innerHeight,w=menu.offsetWidth,h=menu.offsetHeight;menu.style.left=Math.max(6,Math.min(W-w-6,x-w/2))+'px';menu.style.top=Math.max(6,Math.min(H-h-6,y-h-18))+'px';
    menu.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();const k=a.dataset.a;if(k==='w')whisper(p);else if(k==='i')invite(p);else if(k==='m')mute(p);hideMenu()};
    menu._t=setTimeout(hideMenu,6000)}
  function hideMenu(){if(menu){clearTimeout(menu._t);menu.remove();menu=null}}
  function init(){
    panel=document.createElement('div');panel.id='pChat';panel.className='panel card';panel.style.maxHeight='50vh';panel.style.height='auto';document.body.appendChild(panel);
    panel.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const[k,x]=a.dataset.a.split(':');
      if(k==='x')showPanel('#pChat',false);else if(k==='t'){tab=x;if(x!=='n')unread=0;markRead();paintPill();render()}
      else if(k==='s'){const i=panel.querySelector('#chIn'),tx=i.value;i.value='';send(tx);const n=panel.querySelector('#chIn');if(n)n.value='';render()}
      else if(k==='w'){const p=peerById(x);if(p)whisper(p)}else if(k==='i'){const p=peerById(x);if(p)invite(p)}else if(k==='m'){const p=peerById(x);if(p){mute(p);render()}}
      else if(k==='f'){findGroup()}else if(k==='gc'){const i=panel.querySelector('#gIn');GU.create(i&&i.value)}else if(k==='gj'){GU.join(x)}else if(k==='gk'){GU.kick(x)}else if(k==='gl'){if(confirm('¿Salir del gremio?'))GU.leave()}else if(k==='u'){to=null;render()}else if(k==='j'){PT.join(x);showPanel('#pChat',false)}});
    pill=document.createElement('button');pill.id='onlPill';pill.title='Chat';pill.style.cssText='position:fixed;z-index:9;display:none;padding:3px 4px;font-size:11px;border-radius:7px;border:1px solid rgba(255,255,255,.2);background:rgba(14,20,30,.85);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;text-align:left';pill.onclick=()=>open();document.body.appendChild(pill);paintPill();
    addEventListener('keydown',e=>{if(e.key==='Enter'&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'')&&!document.body.classList.contains('touch')){e.preventDefault();open('g');setTimeout(()=>{const i=panel.querySelector('#chIn');if(i)i.focus()},30)}});
    document.addEventListener('pointerdown',e=>{if(menu&&!menu.contains(e.target))hideMenu()},true);
    const u=new URLSearchParams(location.search).get('chatloop');if(u)useLoop(u);
    setInterval(()=>{placePill();if(!started&&me()&&(loop||rt())){started=true;T.start()}},800)}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',init);else init();
  return{GU,open,showMenu,hideMenu,peerById,get count(){return count},get unread(){return unread},log:()=>log}
})();
