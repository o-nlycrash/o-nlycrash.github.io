/* Conexión en línea de Mundo de Alba: inicio de sesión, crear personaje, guardado en la nube, jugadores y chat.
   Modo local (sin servidor) si la dirección trae ?voc=... o ?offline=1. */
(function(){
const P=new URLSearchParams(location.search);
const NET=window.NET={mode:'local',online:false,q:null,char:null,user:null,players:new Map(),ws:null};
const legacy=P.has('voc')||P.get('offline')==='1';
const SERVER=(P.get('server')||'https://mundo-online.mashauriona.workers.dev').replace(/\/$/,'');
NET.server=SERVER;
const $=id=>document.getElementById(id);
const VOCS=[
 {k:'caballero',n:'Caballero',i:'🛡️',d:'Guerrero resistente: pega fuerte de cerca y aguanta mucho daño.',c:[['met','Armadura'],['tab','Tabardo']]},
 {k:'paladin',n:'Paladín',i:'🏹',d:'Combate a distancia con apoyo de luz. Equilibrado y versátil.',c:[['tab','Tabardo'],['met','Armadura'],['hair','Pelo']]},
 {k:'hechicero',n:'Hechicero',i:'🔮',d:'Magia de daño devastador. Frágil, pero el que más pega.',c:[['robe','Túnica'],['tun','Ropa'],['hair','Pelo']]},
 {k:'druida',n:'Druida',i:'🌿',d:'Sanador y mago de la naturaleza: cura al grupo y controla.',c:[['robe','Túnica'],['hair','Pelo']]},
 {k:'monje',n:'Monje',i:'👊',d:'Luchador veloz de puños. Esquiva y golpea rápido.',c:[['tun','Ropa'],['pant','Pantalón'],['hair','Pelo']]}
];
const PAL=['#9c3a32','#c9772e','#c9a43a','#4f8a52','#2f8479','#3b6ea8','#6a4a9a','#a85a8e','#d9d6cc','#7d7f88','#2f3a50','#5c4332'];
const PALH=['#1c1410','#4a2f1d','#8a5a2d','#d8b05a','#e6dcc2','#a3331f','#6f6f80','#3b2a6a'];
const hexs=c=>c.replace('#','');
function colorStr(cl){return Object.keys(cl).filter(k=>cl[k]).map(k=>k+':'+hexs(cl[k])).join(',')}
/* ---------- servidor ---------- */
let tok=null;try{tok=localStorage.getItem('mundo_tok')}catch(e){}
async function api(path,body,method){
 const o={method:method||(body?'POST':'GET'),headers:{'content-type':'application/json'}};if(tok)o.headers.authorization='Bearer '+tok;
 if(body!==undefined)o.body=typeof body==='string'?body:JSON.stringify(body);
 const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),12000);o.signal=ctl.signal;
 try{const r=await fetch(SERVER+path,o);let j={};try{j=await r.json()}catch(e){}return{s:r.status,j}}catch(e){return{s:0,j:{err:'No se pudo conectar con el servidor'}}}finally{clearTimeout(to)}}
NET.api=api;
/* ---------- estilos ---------- */
function css(){const s=document.createElement('style');s.textContent=`
#auth{position:fixed;inset:0;z-index:50;background:#0b0a10;color:#efe6d2;font:15px/1.4 system-ui,sans-serif;overflow:auto}
#auth .bg{position:fixed;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1.8s;filter:saturate(1.05)}
#auth .bg.on{opacity:1}
#auth .shade{position:fixed;inset:0;background:radial-gradient(ellipse at 30% 40%,#0000 0,#000a 75%),linear-gradient(#0008,#000c)}
#auth .wrap{position:relative;min-height:100%;display:flex;align-items:center;justify-content:center;padding:18px;gap:5vw;flex-wrap:wrap}
#auth .hero{max-width:430px;text-align:left}
#auth h1{margin:0;font:900 clamp(34px,7vw,64px)/1 Georgia,serif;letter-spacing:1px;color:#ffe9a8;text-shadow:0 3px 0 #6b4a16,0 6px 24px #000}
#auth h1 small{display:block;font:700 clamp(12px,2vw,15px) system-ui;letter-spacing:5px;color:#d9c08a;margin-bottom:6px;text-shadow:0 2px 8px #000}
#auth .tag{margin:12px 0 14px;color:#e6dcc0;text-shadow:0 2px 8px #000;font-size:16px}
#auth .chips{display:flex;flex-wrap:wrap;gap:7px}#auth .chips span{background:#000a;border:1px solid #c9a45a66;border-radius:20px;padding:5px 11px;font:700 12px system-ui;color:#ffe9b8}
#auth .card{width:min(400px,94vw);background:#15110ef0;border:2px solid #8a6b3a;border-radius:16px;padding:18px 18px 16px;box-shadow:0 18px 60px #000c,inset 0 0 0 1px #ffffff10}
#auth .card h2{margin:0 0 10px;font:800 21px Georgia,serif;color:#ffe27a}
#auth .tabs{display:flex;gap:6px;margin-bottom:12px}
#auth .tabs button{flex:1;padding:9px;border-radius:10px;border:1px solid #8a6b3a88;background:#241c14;color:#cdbd9a;font:700 14px system-ui}
#auth .tabs button.on{background:#8a6b3a;color:#fff}
#auth label{display:block;font:700 12px system-ui;color:#cdbd9a;margin:10px 0 4px}
#auth input[type=text],#auth input[type=password]{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #8a6b3a88;background:#0d0a08;color:#fff;font:16px system-ui;outline:0}
#auth input:focus{border-color:#ffe27a}
#auth .go{width:100%;margin-top:14px;padding:13px;border-radius:12px;border:0;background:linear-gradient(#f0c24a,#b4821c);color:#2a1c04;font:900 16px system-ui;letter-spacing:.5px;box-shadow:0 4px 0 #6b4a16,0 8px 18px #0008;cursor:pointer}
#auth .go:active{transform:translateY(2px);box-shadow:0 2px 0 #6b4a16}
#auth .go:disabled{opacity:.55}
#auth .alt{width:100%;margin-top:10px;padding:10px;border-radius:12px;border:1px solid #8a6b3a;background:transparent;color:#ffe9b8;font:700 14px system-ui;cursor:pointer}
#auth .err{min-height:18px;color:#ff8a7a;font:700 13px system-ui;margin-top:8px}
#auth .note{font:12px/1.35 system-ui;color:#a89a7a;margin-top:10px}
#auth .mk{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start}
#auth .pv{width:min(320px,86vw);height:min(400px,52vh);border-radius:16px;border:2px solid #8a6b3a;background:radial-gradient(ellipse at 50% 80%,#3a2d1c,#0e0b09);position:relative;overflow:hidden}
#auth .pv canvas{width:100%;height:100%;display:block}
#auth .pv i{position:absolute;left:0;right:0;bottom:8px;text-align:center;font:700 11px system-ui;color:#a89a7a;font-style:normal}
#auth .vs{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:6px}
#auth .vs button{padding:8px 2px;border-radius:10px;border:1px solid #8a6b3a66;background:#241c14;color:#cdbd9a;font:700 11px system-ui}
#auth .vs button b{display:block;font-size:22px;margin-bottom:2px}#auth .vs button.on{background:#8a6b3a;color:#fff;border-color:#ffe27a}
#auth .vd{min-height:36px;color:#cdbd9a;font-size:13px}
#auth .sw{display:flex;flex-wrap:wrap;gap:6px}
#auth .lk{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
#auth .lk button{padding:7px 4px;border-radius:9px;border:2px solid #0006;background:#241d14;color:#e8dcc0;font:600 13px inherit;cursor:pointer}
#auth .lk button.on{border-color:#ffe27a;background:#4a3a1c}
#auth .sw button{width:26px;height:26px;border-radius:50%;border:2px solid #0006;cursor:pointer;padding:0}
#auth .sw button.on{border-color:#fff;box-shadow:0 0 0 2px #ffe27a}
#auth .sw button.orig{background:conic-gradient(#b3322a,#e8c12c,#3f9e48,#2f78c4,#7a45b8,#b3322a);}
#auth .key{background:#0d0a08;border:1px dashed #c9a45a;border-radius:10px;padding:10px;margin:10px 0;font:700 15px ui-monospace,monospace;color:#ffe9b8;word-break:break-all}
@media (max-height:520px){#auth .wrap{align-items:flex-start}#auth .hero .tag,#auth .hero .chips{display:none}#auth .pv{height:70vh}}
`;document.head.appendChild(s)}
/* ---------- fondo ---------- */
function bgs(root){const imgs=['tex/login_1.jpg','tex/login_2.jpg','tex/login_3.jpg'],els=imgs.map(u=>{const d=document.createElement('div');d.className='bg';d.style.backgroundImage='url('+u+')';root.appendChild(d);return d});
 let i=0;els[0].classList.add('on');setInterval(()=>{els[i].classList.remove('on');i=(i+1)%els.length;els[i].classList.add('on')},6500)}
/* ---------- vista previa 3D ---------- */
function Preview(box){const T=THREE;let R,sc,cam,cur=null,raf=0,ok=true,rot=0,bufs={};
 try{R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.NeutralToneMapping;box.appendChild(R.domElement)}catch(e){ok=false;return{set(){},stop(){}}}
 sc=new T.Scene();cam=new T.PerspectiveCamera(28,1,.1,50);cam.position.set(0,1.25,5.4);cam.lookAt(0,1.05,0);
 sc.add(new T.HemisphereLight(0xfff0d8,0x403828,1.5));const dl=new T.DirectionalLight(0xffe2b0,2.4);dl.position.set(3,5,4);sc.add(dl);const rl=new T.DirectionalLight(0x88aaff,.8);rl.position.set(-4,2,-3);sc.add(rl);
 const clk=new T.Clock();
 function size(){const w=box.clientWidth||300,h=box.clientHeight||360;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 size();addEventListener('resize',size);
 let token=0;
 async function set(voc,cl){const my=++token;try{
   const HC=Hero.resolve(voc,cl),file=HC?HC.file:'models/knight2.glb';
   if(!bufs[file])bufs[file]=await (await fetch(file)).arrayBuffer();
   if(my!==token)return;
   if(cur&&cur.voc===voc&&cur.file===file&&cur.cfgOK){apply(cur.V,voc,cl);return}
   const buf=bufs[file].slice(0);const V=HC?await Hero.load(buf,HC.cfg,HC.atk,voc):await Vocation.load(buf);if(my!==token)return;
   if(cur){sc.remove(cur.holder);cur=null}
   const g=V.root;g.rotation.y=-Math.PI/2;g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),k=2.3/(bb.max.y-bb.min.y);g.scale.setScalar(k);g.position.y=-bb.min.y*k;
   const holder=new T.Group();holder.add(g);sc.add(holder);V.holder=holder;
   if(V.play)try{V.play('idle')}catch(e){}
   cur={V,voc,file,cfgOK:true,holder};apply(V,voc,cl);
  }catch(e){console.warn('preview',e)}}
 function apply(V,voc,cl){const HC=Hero.resolve(voc,cl);if(V.setWeapon&&window.RPGD&&RPGD.VOC[voc]){V.setWeapon(RPGD.VOC[voc].wpn);V.setShield(RPGD.VOC[voc].shield||null)}if(HC&&V.setColors)V.setColors(cl||{});else if(V.setZones){V.setZones(Object.assign({head:null,torso:null,legs:null,feet:null},cl||{}))}}
 function loop(){raf=requestAnimationFrame(loop);const dt=Math.min(.05,clk.getDelta());if(cur){rot+=dt*.55;cur.V.holder.rotation.y=Math.sin(rot)*.8;try{cur.V.update(dt)}catch(e){}}R.render(sc,cam)}
 loop();
 return{set,stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);try{R.dispose();R.domElement.remove()}catch(e){}}}}
/* ---------- flujo de pantallas ---------- */
function run(){return new Promise(async resolve=>{
 css();
 const root=document.createElement('div');root.id='auth';document.body.appendChild(root);bgs(root);
 const sh=document.createElement('div');sh.className='shade';root.appendChild(sh);
 const wrap=document.createElement('div');wrap.className='wrap';root.appendChild(wrap);
 const ld=$('load');
 let pv=null;
 const hero=()=>'<div class="hero"><h1><small>EL RPG ONLINE</small>MUNDO DE ALBA</h1><div class="tag">Explora un mundo enorme, domina tu vocación y vive aventuras con tus amigos.</div><div class="chips"><span>🏰 20 ciudades</span><span>⚔️ 5 vocaciones</span><span>🕳️ Mazmorras y raids</span><span>👥 Juega con amigos</span></div></div>';
 function login(msg){
  if(pv){pv.stop();pv=null}
  wrap.innerHTML=hero()+'<div class="card"><div class="tabs"><button data-m="in" class="on">Entrar</button><button data-m="up">Crear cuenta</button></div><label>Usuario</label><input type="text" id="au" autocomplete="username" maxlength="16" autocapitalize="none" spellcheck="false"><label>Contraseña</label><input type="password" id="ap" autocomplete="current-password" maxlength="64"><div class="err" id="ae"></div><button class="go" id="ag">ENTRAR</button><button class="alt" id="agu">⚡ Jugar rápido (sin registro)</button><div class="note">Con tu usuario y contraseña entras desde el celular o la compu y tu personaje te espera.</div></div>';
  let mode='in';const e=$('ae'),au=$('au'),ap=$('ap'),go=$('ag');if(msg)e.textContent=msg;
  wrap.querySelector('.tabs').onclick=ev=>{const m=ev.target.dataset.m;if(!m)return;mode=m;for(const b of wrap.querySelectorAll('.tabs button'))b.classList.toggle('on',b.dataset.m===m);go.textContent=m==='in'?'ENTRAR':'CREAR CUENTA';ap.autocomplete=m==='in'?'current-password':'new-password';e.textContent=''};
  async function submit(body,guest){go.disabled=true;$('agu').disabled=true;e.textContent='Conectando…';
   const r=await api(mode==='in'&&!guest?'/api/login':'/api/register',body);
   go.disabled=false;$('agu').disabled=false;
   if(r.s===200){tok=r.j.token;NET.user=r.j.user;NET.guestPass=r.j.pass||null;try{localStorage.setItem('mundo_tok',tok)}catch(x){}return after()}
   e.textContent=r.s===0?'':(r.j.err||'Error');if(r.s===0)offline(e)}
  go.onclick=()=>submit({user:au.value.trim(),pass:ap.value});
  $('agu').onclick=()=>{mode='up';submit({guest:1},true)};
  ap.onkeydown=ev=>{if(ev.key==='Enter')go.click()};au.onkeydown=ev=>{if(ev.key==='Enter')ap.focus()};
 }
 function offline(e){e.innerHTML='No se pudo conectar con el servidor. <a href="?offline=1&voc=caballero" style="color:#ffe27a">Jugar sin conexión (solo tú)</a>'}
 async function after(){
  const r=await api('/api/me');
  if(r.s===401){tok=null;try{localStorage.removeItem('mundo_tok')}catch(x){}return login('Tu sesión venció. Entra de nuevo.')}
  if(r.s===0){login();const e=$('ae');if(e)offline(e);return}
  NET.user=r.j.user;
  if(r.j.char){NET.char=r.j.char;return enter()}
  creator();
 }
 function creator(){
  let voc='hechicero',look=0,cl={lk:'#000000'},name='';
  wrap.innerHTML='<div class="mk"><div class="pv" id="pv"><i>Arrastra… o solo míralo girar</i></div><div class="card"><h2>Crea tu personaje</h2><label>Nombre</label><input type="text" id="cn" maxlength="14" placeholder="Ej: Aldara" autocomplete="off" spellcheck="false"><label>Vocación</label><div class="vs" id="vs"></div><div class="vd" id="vd"></div><div id="cc"></div><div class="err" id="ce"></div><button class="go" id="cg">¡EMPEZAR AVENTURA!</button></div></div>';
  pv=Preview($('pv'));
  const vs=$('vs');VOCS.forEach(v=>{const b=document.createElement('button');b.dataset.k=v.k;b.innerHTML='<b>'+v.i+'</b>'+v.n;vs.appendChild(b)});
  function draw(){for(const b of vs.children)b.classList.toggle('on',b.dataset.k===voc);const V=VOCS.find(v=>v.k===voc);$('vd').textContent=V.d;
   const cc=$('cc');cc.innerHTML='<label>Aspecto</label><div class="lk" id="lk"></div>';const lk=$('lk');
   Hero.LOOKS.forEach((L,i)=>{const b=document.createElement('button');b.textContent=(L.g==='f'?'♀ ':'♂ ')+L.n;if(look===i)b.classList.add('on');b.onclick=()=>{look=i;cl={lk:'#'+('0000'+i.toString(16).padStart(2,'0'))};draw()};lk.appendChild(b)});
   pv.set(voc,cl)}
  vs.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;voc=b.dataset.k;draw()};
  draw();
  $('cg').onclick=async()=>{const e=$('ce'),n=$('cn').value.trim().replace(/\s+/g,' ');if(n.length<3){e.textContent='Escribe un nombre de al menos 3 letras';return}
   const g=$('cg');g.disabled=true;e.textContent='Creando…';
   const c={};for(const k of Object.keys(cl))c[k]=hexs(cl[k]);
   const r=await api('/api/char',{name:n,voc,cl:c});g.disabled=false;
   if(r.s===200){NET.char=r.j.char;e.textContent='';return NET.guestPass?guestKey():enter()}
   e.textContent=r.j.err||'No se pudo crear'};
  $('cn').onkeydown=ev=>{if(ev.key==='Enter')$('cg').click()};
 }
 function guestKey(){if(pv){pv.stop();pv=null}
  wrap.innerHTML='<div class="card"><h2>Guarda tu acceso</h2><p>Como jugaste rápido, esta es tu cuenta. Anótala para entrar desde otro dispositivo o si borras los datos del navegador:</p><div class="key">Usuario: '+NET.user+'<br>Contraseña: '+NET.guestPass+'</div><button class="go" id="gk">LISTO, ENTRAR AL MUNDO</button></div>';$('gk').onclick=enter}
 async function enter(){
  if(pv){pv.stop();pv=null}
  wrap.innerHTML='<div class="card" style="text-align:center"><h2>Entrando a '+NET.char.name+'…</h2><div class="note">Cargando tu personaje</div></div>';
  const r=await api('/api/save');const key='mundo_rpg_'+NET.char.voc;
  try{if(r.s===200&&r.j.save)localStorage.setItem(key,r.j.save);else localStorage.removeItem(key)}catch(e){}
  const q=new URLSearchParams(P);q.set('voc',NET.char.voc);const cs=colorStr(NET.char.cl||{});if(cs)q.set('cl',cs);q.delete('reset');NET.q=q;NET.mode='online';
  root.style.transition='opacity .6s';root.style.opacity=0;setTimeout(()=>root.remove(),650);
  resolve();
 }
 // arranque
 if(ld)ld.style.display='none';
 if(tok){wrap.innerHTML='<div class="card" style="text-align:center"><h2>Mundo de Alba</h2><div class="note">Conectando…</div></div>';after()}else login();
})}
NET.ready=legacy?Promise.resolve():run();
/* ---------- en línea dentro del juego ---------- */
let ctx=null,ws=null,syncT=0,lastSave='',posT=0,lastP=null,kicked=false,rcT=0,rcN=0;
const cleanup=()=>{for(const[n,p]of NET.players){try{ctx.scene.remove(p.c.root);p.c.el.remove()}catch(e){}}NET.players.clear()};
function chatPush(k,x,n){if(window.CHAT)CHAT.push(k,x,n)}
function status(){if(window.CHAT&&CHAT.status)CHAT.status(NET.online,NET.players.size+1)}
NET.sendChat=t=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:'chat',x:t}));else chatPush('s','Sin conexión: no se pudo enviar.')};
async function addPlayer(p){if(!ctx||NET.players.has(p.name)||p.name===NET.char.name)return;
 NET.players.set(p.name,{pending:true});
 try{const cl={};for(const k in (p.cl||{}))cl[k]='#'+p.cl[k];
  const c=await ctx.spawn({x:p.x,z:p.z,name:p.name+' · Nv '+p.lvl,h:2.3,spd:4.8,voc:p.voc,cl});
  ctx.scene.add(c.root);const e={c,x:p.x,z:p.z,tx:p.x,tz:p.z,r:p.r||0,m:0,lvl:p.lvl,name:p.name,voc:p.voc};NET.players.set(p.name,e);ctx.setYaw(c,p.r||0);status()}
 catch(err){NET.players.delete(p.name)}}
function removePlayer(n){const p=NET.players.get(n);if(!p)return;if(p.c){ctx.scene.remove(p.c.root);try{p.c.el.remove()}catch(e){}const i=ctx.CHR.indexOf(p.c);if(i>=0)ctx.CHR.splice(i,1);const j=ctx.MIX.indexOf(p.c.V);if(j>=0)ctx.MIX.splice(j,1)}NET.players.delete(n);status()}
function connect(){
 if(kicked)return;
 ws=new WebSocket(SERVER.replace(/^http/,'ws')+'/ws?token='+tok);NET.ws=ws;
 ws.onopen=()=>{NET.online=true;rcN=0;status()};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
  if(m.t==='hi'){for(const p of m.players)addPlayer(p);status();chatPush('s','Conectado. Jugadores en línea: '+(m.players.length+1))}
  else if(m.t==='join')addPlayer(m.p);
  else if(m.t==='leave')removePlayer(m.name);
  else if(m.t==='snap'){for(const a of m.p){const p=NET.players.get(a[0]);if(p&&p.c){p.tx=a[1];p.tz=a[2];p.r=a[3];p.m=a[4];if(a[5]!==p.lvl){p.lvl=a[5];p.c.el.textContent=p.name+' · Nv '+p.lvl}}}}
  else if(m.t==='chat')chatPush(m.k,m.x,m.n)};
 ws.onclose=ev=>{NET.online=false;status();if(ev.code===4000){kicked=true;cleanup();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:60;background:#000d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 18px system-ui;text-align:center;padding:20px';d.innerHTML='Tu cuenta se abrió en otro lugar.<br><br><button style="padding:10px 20px;border-radius:10px;font:700 15px system-ui" onclick="location.reload()">Volver a entrar</button>';document.body.appendChild(d);return}
  const wait=Math.min(15000,1500*Math.pow(1.6,rcN++));clearTimeout(rcT);rcT=setTimeout(connect,wait)};
}
function saveNow(keep){if(kicked||!tok||NET.mode!=='online')return;try{const s=localStorage.getItem('mundo_rpg_'+NET.char.voc);if(!s||s===lastSave)return;lastSave=s;fetch(SERVER+'/api/save',{method:'PUT',headers:{authorization:'Bearer '+tok,'content-type':'application/json'},body:s,keepalive:!!keep}).catch(()=>{lastSave=''})}catch(e){}}
NET.start=c=>{if(NET.mode!=='online')return;ctx=c;connect();setInterval(()=>saveNow(false),20000);addEventListener('pagehide',()=>saveNow(true));document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow(true)})};
NET.tick=dt=>{if(!ctx)return;
 posT+=dt;if(posT>=.2&&ws&&ws.readyState===1){posT=0;const P=ctx.PL,mv=lastP?Math.hypot(P.x-lastP[0],P.z-lastP[1])>.02:0;lastP=[P.x,P.z];const R=window.RPG&&RPG.state&&RPG.state();ws.send(JSON.stringify({t:'pos',x:P.x,z:P.z,r:P.yaw||0,m:mv?1:0,l:R?R.lvl:1}))}
 const me=ctx.PL;
 for(const[n,p]of NET.players){if(!p.c)continue;const k=Math.min(1,dt*7);p.x+=(p.tx-p.x)*k;p.z+=(p.tz-p.z)*k;
  const far=Math.hypot(p.x-me.x,p.z-me.z)>70;p.c.root.visible=!far;
  p.c.root.position.x=p.x;p.c.root.position.z=p.z;p.c.x=p.x;p.c.z=p.z;
  let d=p.r-(p.c.yaw||0);d=Math.atan2(Math.sin(d),Math.cos(d));ctx.setYaw(p.c,(p.c.yaw||0)+d*Math.min(1,dt*10));
  const moving=Math.hypot(p.tx-p.x,p.tz-p.z)>.15||p.m;p.c.play(moving?'walk':'idle')}};
})();
