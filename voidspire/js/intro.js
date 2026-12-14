/* ============================================================
   Pantalla de inicio, creación de personaje, intro y nube (Google)
   ============================================================ */
(function(){
const Q=new URLSearchParams(location.search);
const SKIP=Q.get('nointro')||Q.get('dev')||Q.get('lv')||Q.get('raza')||Q.get('panel')||Q.get('tx');
const RNAMES=['Kaelen','Thorn','Mirabel','Brynja','Ragnar','Elowen','Draven','Sylva','Orin','Zhara','Hakon','Lyra','Garrick','Nyx','Fenrir','Aldara'];
const GEN_N={m:'♂ Hombre',f:'♀ Mujer'};
let mode='',tabAuto=0;

/* ---------- estilos ---------- */
const st=document.createElement('style');st.textContent=`
#intro{position:fixed;inset:0;z-index:100;background:#05070b;color:#eef2f7;font-family:system-ui,Segoe UI,Roboto,sans-serif;overflow:hidden;display:none}
#intro canvas#ic{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#intro .scr{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:12px;box-sizing:border-box}
#intro .scr.on{display:flex}
#logo{font-family:Georgia,'Times New Roman',serif;font-weight:900;letter-spacing:.04em;line-height:.95;font-size:min(9.6vw,62px);background:linear-gradient(#fff6c8,#ffd25a 45%,#d9801f);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #3b1d05) drop-shadow(0 0 18px rgba(255,170,60,.45))}
#logo small{display:block;font-size:.34em;letter-spacing:.5em;margin-top:6px;color:#cfeaff;text-shadow:0 2px 0 #06223a,0 0 14px rgba(120,200,255,.6);-webkit-text-fill-color:#cfeaff}
#tag{max-width:560px;margin:10px auto 14px;font-size:clamp(12px,2.3vw,15px);line-height:1.35;color:#cfe3f5;text-shadow:0 1px 4px #000}
#tag b{color:#ff8a7a}
.ib{display:block;width:min(78vw,320px);margin:6px auto;padding:12px 14px;border-radius:12px;border:2px solid #3b1d05;font-weight:800;font-size:clamp(14px,2.6vw,17px);cursor:pointer;color:#2a1403;background:linear-gradient(#ffe08a,#e8a329);box-shadow:0 3px 0 #7a4a0c,0 6px 16px rgba(0,0,0,.5);transition:transform .08s}
.ib:active{transform:translateY(2px)}
.ib.s{background:linear-gradient(#37506b,#22344a);color:#eaf4ff;border-color:#0c1520;box-shadow:0 3px 0 #0c1520,0 6px 16px rgba(0,0,0,.5);font-weight:700}
.ib.g{background:#fff;color:#222;border-color:#cfd4da;box-shadow:0 3px 0 #9aa3ad,0 6px 16px rgba(0,0,0,.5);font-weight:700}
.ib small{display:block;font-weight:500;font-size:.72em;opacity:.8;margin-top:1px}
.ib.pulse{animation:ibp 1.6s ease-in-out infinite}
@keyframes ibp{50%{transform:scale(1.035);filter:brightness(1.12)}}
#feat{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:620px;margin:10px auto 0}
#feat span{font-size:11.5px;padding:4px 9px;border-radius:99px;background:rgba(10,18,30,.7);border:1px solid rgba(160,200,255,.28)}
#foot{position:absolute;left:0;right:0;bottom:8px;font-size:10.5px;opacity:.65;text-align:center;text-shadow:0 1px 3px #000}
#who{font-size:11.5px;color:#9fe3b5;margin-top:2px;min-height:14px}
#cap{position:absolute;top:12px;left:12px;font-size:12px;padding:5px 11px;border-radius:99px;background:rgba(8,12,20,.72);border:1px solid rgba(255,255,255,.25);transition:opacity .35s;opacity:0;text-align:left;max-width:calc(100vw - 80px)}
#mus{position:absolute;right:10px;top:8px;z-index:5;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(8,12,20,.72);color:#fff;font-size:17px;cursor:pointer;padding:0}
#musHint{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:11px;opacity:.85;text-shadow:0 1px 3px #000;pointer-events:none;animation:ibp 1.8s infinite}
/* creador */
#cr{display:none;position:absolute;inset:0;background:linear-gradient(#0b1422,#0a0f18);grid-template-columns:minmax(150px,36%) 1fr;grid-template-rows:1fr auto;gap:0}
#cr.on{display:grid}
#crL{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;background:radial-gradient(circle at 50% 60%,#25405c,#0a1220 70%);border-right:1px solid rgba(255,255,255,.1)}
#pvw{height:min(52vh,330px);aspect-ratio:132/160;image-rendering:pixelated;filter:drop-shadow(0 8px 6px rgba(0,0,0,.6))}
#pvn{font-weight:800;font-size:15px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#pvr{font-size:11px;opacity:.75}
#pvb{display:flex;gap:6px}#pvb button{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;border-radius:8px;padding:4px 10px;font-size:14px}
#crR{overflow-y:auto;padding:10px 14px 6px;-webkit-overflow-scrolling:touch}
#crR h4{margin:12px 0 5px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#8fb8dd;font-weight:700}
#crR h4:first-child{margin-top:0}
#crR input[type=text]{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:2px solid #34506e;background:#0d1826;color:#fff;font-size:16px;font-weight:700}
#crR input.bad{border-color:#e0554e}
.chs{display:flex;flex-wrap:wrap;gap:5px}
.chs button{padding:6px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#eef2f7;font-size:12.5px;cursor:pointer}
.chs button.on{background:#e8a329;color:#2a1403;border-color:#ffe08a;font-weight:800}
.chs button i{font-style:normal;font-size:9px;color:#7fe3a6;margin-left:3px}.chs button.on i{color:#5a3a00}
.sw{display:flex;flex-wrap:wrap;gap:5px}
.sw button{width:30px;height:30px;border-radius:50%;border:2px solid rgba(255,255,255,.25);cursor:pointer;padding:0}
.sw button.on{border-color:#fff;box-shadow:0 0 0 2px #e8a329}
.sw button.o{background:repeating-linear-gradient(45deg,#556,#556 4px,#889 4px,#889 8px);font-size:11px;color:#fff}
#rn{font-size:11.5px;color:#9fe3b5;margin-top:5px;min-height:28px}
#crF{grid-column:1/3;display:flex;gap:8px;justify-content:center;align-items:center;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:rgba(5,8,14,.92);border-top:1px solid rgba(255,255,255,.1)}
#crF .ib{margin:0;width:auto;padding:10px 18px}
#crErr{color:#ff8a7a;font-size:12px;min-height:15px;text-align:center}
@media (max-height:460px){#intro .ib{padding:7px 12px;margin:4px auto}#intro .ib small,#feat{display:none}#tag{margin:4px auto 6px}#logo{font-size:min(8vw,42px)}#foot{display:none}}
@media (orientation:portrait){#cr{grid-template-columns:1fr;grid-template-rows:auto 1fr auto}#crL{flex-direction:row;border-right:0;border-bottom:1px solid rgba(255,255,255,.1);padding:6px}#pvw{height:min(24vh,170px)}#crF{grid-column:1}}
/* historia */
#story{max-width:560px;font-size:clamp(15px,3vw,21px);line-height:1.5;font-family:Georgia,serif;text-shadow:0 2px 6px #000;min-height:6em}
#story b{color:#ff8a7a}
#skip{position:absolute;right:58px;top:10px;font-size:12px;opacity:.7;background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:8px;padding:5px 10px}
#tapn{margin-top:14px;font-size:12px;opacity:.7;animation:ibp 1.4s infinite}
/* panel de nube */
#pCloud{width:min(92vw,420px);max-height:calc(100vh - 16px);overflow-y:auto}
#pCloud .row{display:flex;gap:8px;align-items:center;margin:6px 0}
#pCloud textarea{width:100%;box-sizing:border-box;height:64px;background:#0d1826;color:#cfe;border:1px solid #34506e;border-radius:8px;font-size:11px}
#pCloud .sb{flex:1}
#bCloud.pulse{animation:ibp 1.6s ease-in-out infinite;box-shadow:0 0 0 2px #ffe08a}
.cmodal{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center}
.cmodal>div{background:#101a2a;border:1px solid #34506e;border-radius:14px;padding:16px;max-width:360px;width:88vw;color:#eef2f7;text-align:center;font-size:13.5px;line-height:1.4}
@media (min-width:900px) and (min-height:560px){#logo{font-size:clamp(70px,8vw,128px);letter-spacing:.09em}#logo small{font-size:.26em;margin-top:12px;letter-spacing:.6em}#tag{max-width:760px;font-size:clamp(16px,1.5vw,22px);margin:18px auto 24px}.ib{width:clamp(340px,26vw,460px);padding:16px 18px;font-size:clamp(19px,1.6vw,25px);margin:10px auto;border-radius:14px}#who{font-size:15px;margin-top:6px}#feat{max-width:900px;gap:10px;margin-top:22px}#feat span{font-size:clamp(14px,1.1vw,17px);padding:7px 15px}#foot{font-size:13px;bottom:12px}#cap{font-size:15px}#mus{width:46px;height:46px;font-size:21px}#musHint{font-size:14px;bottom:44px}}
`;document.head.appendChild(st);

/* ---------- DOM ---------- */
const root=document.createElement('div');root.id='intro';
root.innerHTML=`<canvas id="ic"></canvas>
<div class="scr" id="sTitle">
  <div id="cap"></div><div id="logo">VOIDSPIRE<small>RPG DE MAZMORRAS</small></div>
  <div id="tag">Baja a cuevas malditas, derrota jefes legendarios y forma tu leyenda. <b>Morgath te está esperando.</b></div>
  <button class="ib pulse" id="bPlay">⚔ NUEVA AVENTURA<small>Crea tu héroe en 1 minuto · gratis</small></button>
  <button class="ib" id="bCont" style="display:none"></button>
  <button class="ib g" id="bGoog">☁ Entrar con Google<small>Recupera tu personaje en cualquier dispositivo</small></button>
  <div id="who"></div>
  <div id="feat"><span>🕳️ Cuevas y mazmorras</span><span>👑 7 jefes legendarios</span><span>🐺 8 razas únicas</span><span>⚔️ PvP entre jugadores</span><span>💎 Botín y equipo</span></div>
  <div id="foot">Prueba abierta · se guarda en tu navegador · ¿ideas o bugs? cuéntaselas a O_nlyCrash</div>
</div>
<button id="mus" aria-label="Música">🔈</button><div id="musHint">🎵 toca la pantalla para activar la música</div>
<div class="scr" id="sStory"><button id="skip">Saltar ▸▸</button><div id="story"></div><div id="tapn">toca para seguir</div></div>
<div id="cr">
  <div id="crL"><canvas id="pvw" width="132" height="160"></canvas><div><div id="pvn">—</div><div id="pvr"></div></div><div id="pvb"><button id="rotL">⟲</button><button id="rotR">⟳</button></div></div>
  <div id="crR"></div>
  <div id="crF"><button class="ib s" id="bBack">◀ Volver</button><button class="ib s" id="bRnd">🎲 Al azar</button><div><button class="ib" id="bGo">¡Comenzar! ▶</button></div></div>
</div>`;
document.body.appendChild(root);
const $i=s=>root.querySelector(s);
/* ---------- música de fondo (generada con código, sin archivos) ---------- */
const MUS=(function(){
  let ac=null,mg=null,rev=null,dl=null,on=false,timer=0,nextT=0,step=0,muted=false;
  try{muted=localStorage.getItem('oc_mute')==='1'}catch(e){}
  const F=m=>440*Math.pow(2,(m-69)/12),SD=60/84/2;
  const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
  const MEL=[[76,0,74,0,72,0,69,0],[72,0,0,74,72,0,69,0],[67,0,72,0,76,0,79,0],[74,0,71,0,67,0,74,0]];
  function ir(){const n=ac.sampleRate*2.6,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
  function note(f,t,dur,type,vol,o){o=o||{};const os=ac.createOscillator(),g=ac.createGain();os.type=type;os.frequency.value=f;if(o.det)os.detune.value=o.det;
    let out=os;if(o.lp){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;os.connect(l);out=l}
    out.connect(g);const a=o.atk||.01,r=o.rel||.3;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setValueAtTime(vol,t+Math.max(a,dur-r));g.gain.linearRampToValueAtTime(0,t+dur);
    g.connect(mg);if(o.send){const s=ac.createGain();s.gain.value=o.send;g.connect(s);s.connect(rev);if(o.dly)s.connect(dl)}os.start(t);os.stop(t+dur+.05)}
  function hit(t,vol,hp,dur){const n=ac.sampleRate*dur,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=ac.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(mg);s.start(t)}
  function kick(t,vol){const os=ac.createOscillator(),g=ac.createGain();os.frequency.setValueAtTime(120,t);os.frequency.exponentialRampToValueAtTime(38,t+.28);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);os.connect(g);g.connect(mg);os.start(t);os.stop(t+.55)}
  function sched(s,t){
    const bar=Math.floor(s/8)%8,ci=Math.floor(s/16)%4,lp=Math.floor(s/64),st=s%8,ch=CH[ci];
    if(s%16===0)ch.forEach(m=>{[-7,7].forEach(d=>note(F(m),t,SD*16+.6,'sawtooth',.028,{det:d,lp:850,atk:1.2,rel:1.6,send:.5}))});
    if(st===0||st===4)note(F(ch[0]-24),t,SD*3.6,'triangle',.2,{atk:.02,rel:.5});
    note(F(ch[[0,1,2,1][s%4]]+(s%8<4?24:12)),t,SD*1.6,'triangle',.05,{atk:.01,rel:.4,send:.6,dly:1});
    if(lp>=1||bar>=4){const m=MEL[ci][st];if(m)note(F(m+(lp%2?12:0)),t,SD*2.4,'sine',.085,{atk:.04,rel:.8,send:.8,dly:1})}
    if(lp>=1){if(st===0||st===5)kick(t,.5);if(st===3||st===7)hit(t,.05,6500,.06);if(st===4)hit(t,.09,1800,.14)}
    else if(st===0)kick(t,.32)}
  function tick(){if(!ac)return;while(nextT<ac.currentTime+.3){sched(step,nextT);nextT+=SD;step++}}
  function boot(){if(ac)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();
    const cp=ac.createDynamicsCompressor();mg=ac.createGain();mg.gain.value=0;mg.connect(cp);cp.connect(ac.destination);
    rev=ac.createConvolver();rev.buffer=ir();const rg=ac.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(cp);
    dl=ac.createDelay(1.5);dl.delayTime.value=SD*3;const fb=ac.createGain();fb.gain.value=.38;const dg=ac.createGain();dg.gain.value=.5;dl.connect(fb);fb.connect(dl);dl.connect(dg);dg.connect(rev);dg.connect(cp)}
  function play(){if(muted||on)return;boot();if(!ac)return;ac.resume();on=true;nextT=ac.currentTime+.1;step=0;clearInterval(timer);timer=setInterval(tick,60);mg.gain.cancelScheduledValues(ac.currentTime);mg.gain.setValueAtTime(mg.gain.value,ac.currentTime);mg.gain.linearRampToValueAtTime(.55,ac.currentTime+3);paint()}
  function stop(sec){if(!ac||!on)return;on=false;sec=sec||.4;mg.gain.cancelScheduledValues(ac.currentTime);mg.gain.setValueAtTime(mg.gain.value,ac.currentTime);mg.gain.linearRampToValueAtTime(0,ac.currentTime+sec);setTimeout(()=>{if(!on){clearInterval(timer)}},sec*1000+100);paint()}
  function paint(){const b=document.getElementById('mus');if(b){b.textContent=muted?'🔇':(on?'🔊':'🔈');b.title=muted?'Música apagada':'Música'}const h=document.getElementById('musHint');if(h)h.style.display=(!on&&!muted)?'block':'none'}
  function toggle(){muted=!muted;try{localStorage.setItem('oc_mute',muted?'1':'0')}catch(e){}if(muted)stop(.3);else play();paint()}
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(on)ac.resume()});
  return{play,stop,toggle,paint,get on(){return on}}})();
['pointerup','click','keydown','touchend'].forEach(e=>document.addEventListener(e,()=>{if(root.style.display!=='none')MUS.play()},{passive:true}));

$i('#mus').onclick=e=>{e.stopPropagation();MUS.toggle()};MUS.paint();

/* ---------- escena de fondo: cuevas, jefes y monstruos (ilustraciones) + personajes al azar ---------- */
const cv=$i('#ic'),cx=cv.getContext('2d');let W=0,H=0,anim=0,T=0,last=0,DT=0;
const SC=[
 {id:'ice',cap:'❄️ Trono Helado · jefe: Rey de Hielo',p:'snow',c:'#eaf6ff',fy:.42},
 {id:'lava',cap:'🔥 Forja Maldita · jefe: Señor del Magma',p:'ember',c:'#ffa63a',fy:.4},
 {id:'crypt',cap:'💀 Cripta Maldita · jefe: Rey Lich',p:'wisp',c:'#c58cff',fy:.4},
 {id:'swamp',cap:'🐊 Pantano Podrido · bestias y brujas',p:'fly',c:'#e8ff7a',fy:.45},
 {id:'snow',cap:'🏔️ Montañas del Norte · yetis, trolls y lobos',p:'snow',c:'#ffffff',fy:.4}];
SC.forEach((s,i)=>{s.im=new Image();s.ok=false;s.im.onload=()=>{s.ok=true};const go=()=>{s.im.src='a/title/'+s.id+'.webp?v=20261209x'};i<2?go():setTimeout(go,1500*i)});
const PN=Math.min(90,Math.round(innerWidth*innerHeight/9000)+30);
const parts=Array.from({length:PN},()=>({x:Math.random(),y:Math.random(),z:Math.random(),p:Math.random()*6}));
let si=0,sT=0,capEl=null;const SDUR=8,FADE=1.3;
const walkers=[];
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(innerWidth*d*.6);H=cv.height=Math.round(innerHeight*d*.6)}
addEventListener('resize',size);
function drawScene(s,t,alpha){
  if(!s.ok)return;const iw=s.im.width,ih=s.im.height,k=t/SDUR;
  const sc=Math.max(W/iw,H/ih)*(1.06+.07*k),dw=iw*sc,dh=ih*sc;
  const ox=(dw-W)*(.5+.4*Math.sin(s.dir*(k-.5)*1.6)),oy=(dh-H)*s.fy;
  cx.globalAlpha=alpha;cx.drawImage(s.im,-ox,-oy,dw,dh);cx.globalAlpha=1}
SC.forEach((s,i)=>s.dir=i%2?1:-1);
function particles(s){
  cx.fillStyle=s.c;
  parts.forEach(f=>{
    if(s.p==='snow'){f.y+=(.04+f.z*.09)*DT;f.x+=Math.sin(T+f.p)*.0007;if(f.y>1){f.y=-.02;f.x=Math.random()}cx.globalAlpha=.35+f.z*.5;const z=1+f.z*2.2;cx.fillRect(f.x*W,f.y*H,z,z)}
    else if(s.p==='ember'){f.y-=(.05+f.z*.1)*DT;f.x+=Math.sin(T*1.5+f.p)*.0012;if(f.y<-.02){f.y=1.02;f.x=Math.random()}cx.globalAlpha=(.3+.6*Math.abs(Math.sin(T*3+f.p)))*(.4+f.y*.6);const z=1+f.z*2.4;cx.fillRect(f.x*W,f.y*H,z,z)}
    else if(s.p==='wisp'){f.y-=(.02+f.z*.04)*DT;f.x+=Math.sin(T*.8+f.p)*.0009;if(f.y<-.05){f.y=1.05;f.x=Math.random()}cx.globalAlpha=.18+.22*Math.sin(T*1.5+f.p);const z=2+f.z*5;cx.fillRect(f.x*W,f.y*H,z,z)}
    else{f.x+=Math.sin(T*.6+f.p)*.0008;f.y+=Math.cos(T*.5+f.p*2)*.0005;if(f.x<0)f.x=1;if(f.x>1)f.x=0;cx.globalAlpha=Math.max(0,Math.sin(T*2+f.p*3))*.9;const z=1.5+f.z*2.5;cx.fillRect(f.x*W,f.y*H,z,z)}});
  cx.globalAlpha=1}
function scene(){
  cx.fillStyle='#05070b';cx.fillRect(0,0,W,H);
  sT+=DT;if(sT>=SDUR){sT-=SDUR;si=(si+1)%SC.length;setCap()}
  const s=SC[si],nx=SC[(si+1)%SC.length];
  drawScene(s,sT,1);
  if(sT>SDUR-FADE)drawScene(nx,0,(sT-(SDUR-FADE))/FADE);
  particles(s);
  /* caminantes al azar sobre el suelo de la ilustración */
  const por=H>W,gy=H*(por?.87:.8);
  walkers.forEach(w=>{w.x+=w.v*.045*DT;if(w.x>1.15){w.x=-.15;w.l=randLook();w.k=pickKey()}
    const eq={weapon:w.wp,head:0,chest:0,legs:0,boots:0,shield:0,ring:0,amulet:0},stp=composeStrip(w.k,eq,w.l,1);if(!stp)return;
    const fr=4+(Math.floor(T*4+w.ph)%2),sz=Math.min(H/160*.33,W/160*.5)*w.s,px=w.x*W,py=gy+w.y*H*(por?.09:.13);
    cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(px,py,sz*28,sz*7,0,0,7);cx.fill();cx.imageSmoothingEnabled=false;cx.drawImage(stp,fr*132,0,132,160,px-66*sz,py-158*sz,132*sz,160*sz)});
  /* sombras para que el texto se lea */
  const v=cx.createRadialGradient(W/2,H*.45,H*.2,W/2,H*.5,H*.95);v.addColorStop(0,'rgba(0,0,0,.35)');v.addColorStop(1,'rgba(0,0,0,.72)');cx.fillStyle=v;cx.fillRect(0,0,W,H)}
function setCap(){if(!capEl)capEl=$i('#cap');if(!capEl)return;capEl.style.opacity=0;setTimeout(()=>{capEl.textContent=SC[si].cap;capEl.style.opacity=1},350)}
const RKEYS=['human_m','human_f','elf_m','elf_f','orc_m','dwarf_m','darkelf_f','demon_m','undead_m','beast_m','orc_f','demon_f'];
const pickKey=()=>RKEYS[Math.floor(Math.random()*RKEYS.length)];
const rndI=n=>Math.floor(Math.random()*n);
const randLook=()=>({skin:rndI(5),hair:rndI(LOOK_COLS.length),top:rndI(LOOK_COLS.length),legs:rndI(LOOK_COLS.length),boots:-1});
for(let i=0;i<6;i++)walkers.push({x:-.1+i*.2,y:(i%3)/2,s:.9+(i%3)*.12,v:.8+Math.random()*.5,ph:Math.random()*4,k:pickKey(),l:randLook(),wp:i%2?2:1});
walkers.sort((a,b)=>a.y-b.y);
function loop(now){anim=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000||0);last=now;T+=dt;DT=dt;if(mode==='cr')return;scene()}
function show(m){mode=m;['sTitle','sStory'].forEach(i=>$i('#'+i).classList.toggle('on',i==='s'+m[0].toUpperCase()+m.slice(1)));$i('#cr').classList.toggle('on',m==='cr')}

/* ---------- acceso a la partida guardada ---------- */
const hasSave=()=>{try{return !!localStorage.getItem(SAVE_KEY)}catch(e){return false}};
function saveInfo(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY));return s&&{n:s.name||'Aventurero',lv:s.lv||1}}catch(e){return null}}
function paintTitle(){
  const si=hasSave()?saveInfo():null,b=$i('#bCont');
  b.style.display=si?'block':'none';if(si){b.className='ib pulse';b.innerHTML='▶ CONTINUAR<small>'+si.n+' · Nv '+si.lv+'</small>';$i('#bPlay').className='ib s';$i('#bPlay').innerHTML='⚔ Nueva aventura<small>Crea otro héroe (borra el actual)</small>'}
  else{$i('#bPlay').className='ib pulse';$i('#bPlay').innerHTML='⚔ NUEVA AVENTURA<small>Crea tu héroe en 1 minuto · gratis</small>'}
  $i('#who').textContent=(window.CLOUD&&CLOUD.user)?'☁ Conectado: '+(CLOUD.user.email||CLOUD.user.name):'';
  $i('#bGoog').style.display=(window.CLOUD&&CLOUD.user)?'none':'block'}

/* ---------- creador ---------- */
const ST={name:'',race:'human',g:'m',look:defLook()};
let rot=0,rotAuto=1,pvT=0,pvLast=0;
const DIRF=[0,4,2];/* frente, lado, espalda */
/* apariencias de pago: solo bloqueadas para personajes NUEVOS (los ya creados conservan la suya). Se desbloquean con hero.cos.own 'race_<id>' */
const PAID_RACES=['undead','demon'];
const raceOpen=id=>!PAID_RACES.includes(id)||((hero.cos&&hero.cos.own)||[]).includes('race_'+id)||(window.ACC_PREM||[]).some(k=>k==='n_race_'+id||k==='n_race_both');
const RACE_USD={one:'4.99',both:'7.99'};
function raceBuyDialog(id){
  const R=RACES.find(r=>r.id===id)||{n:id},signed=!!(window.CLOUD&&CLOUD.user&&CLOUD.buy);
  let o=document.getElementById('raceBuy');if(o)o.remove();
  o=document.createElement('div');o.id='raceBuy';o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:14px';
  const btn='display:block;width:100%;margin:8px 0 0;padding:11px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:#2b2540;color:#fff;font:600 14px system-ui;text-align:center';
  o.innerHTML='<div style="max-width:340px;width:100%;background:#17141f;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:16px;color:#fff;font:13px/1.45 system-ui"><b style="font-size:16px">🔒 Apariencia '+R.n+'</b><div style="opacity:.85;margin-top:6px">Solo cambia cómo se ve tu personaje: no da ventaja en combate. Es para personajes <b>nuevos</b>; los que ya existen conservan la suya. Pago único con Stripe, sin reembolso por cambio de opinión. Si eres menor de edad, pide permiso a un adulto.</div>'
   +(signed?'<button data-p="n_race_'+id+'" style="'+btn+'">Solo '+R.n+' — US$'+RACE_USD.one+'</button><button data-p="n_race_both" style="'+btn+'">No muerto + Demonio — US$'+RACE_USD.both+'</button>':'<div style="margin-top:10px;padding:9px;border-radius:9px;background:#3a2a14">Para comprar necesitas entrar con Google (botón ☁ de la pantalla de inicio).</div>')
   +'<button data-p="" style="'+btn+';background:transparent">Cancelar</button></div>';
  document.body.appendChild(o);
  o.addEventListener('click',async e=>{if(e.target===o){o.remove();return}const b=e.target.closest('button');if(!b)return;const p=b.dataset.p;o.remove();if(!p)return;
    try{const url=await CLOUD.buy(p,(ST.name||'Nuevo').slice(0,14));if(url)location.href=url}catch(er){toast(er&&er.code==='functions/already-exists'?(er.message||'Ya lo tienes'):er&&er.code==='functions/resource-exhausted'?er.message:'No se pudo abrir el pago ('+((er&&er.code)||'error')+')',3500)}})}
window.addEventListener('acc-prem',()=>{try{const b=document.querySelectorAll('#chRace button');RACES.forEach((r,i)=>{if(b[i])b[i].innerHTML=(raceOpen(r.id)?'':'🔒 ')+r.n+(r.nuevo?'<i>NUEVA</i>':'')})}catch(e){}});
function buildCr(){
  const R=$i('#crR');
  const swatches=(id,sel,orig)=>'<div class="sw" id="'+id+'">'+(orig?'<button class="o'+(sel<0?' on':'')+'" data-v="-1" title="Original">↺</button>':'')+LOOK_COLS.map((c,i)=>'<button data-v="'+i+'" title="'+LOOK_COLN[i]+'" style="background:'+c+'"'+(sel===i?' class="on"':'')+'></button>').join('')+'</div>';
  R.innerHTML='<h4>Nombre</h4><input type="text" id="inName" maxlength="14" autocomplete="off" placeholder="Tu nombre de aventurero"><div id="crErr"></div>'
   +'<h4>Raza</h4><div class="chs" id="chRace">'+RACES.map(r=>'<button data-v="'+r.id+'">'+(raceOpen(r.id)?'':'🔒 ')+r.n+(r.nuevo?'<i>NUEVA</i>':'')+'</button>').join('')+'</div><div id="rn"></div>'
   +'<h4>Vocación</h4><div class="chs" id="chVoc">'+Object.keys(VOCS).map(k=>'<button data-v="'+k+'">'+VOCS[k].ic+' '+VOCS[k].n+'</button>').join('')+'</div><div id="vn" style="font-size:12px;opacity:.85;margin-top:4px"></div>'
   +'<h4>Género</h4><div class="chs" id="chG"><button data-v="m">♂ Hombre</button><button data-v="f">♀ Mujer</button></div>'
   +'<h4>Piel</h4><div class="chs" id="chSkin">'+LOOK_SKIN.map((s,i)=>'<button data-v="'+i+'">'+(s.c?'<b style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px;border:1px solid rgba(255,255,255,.5);background:'+s.c+'"></b>':'')+s.n+'</button>').join('')+'</div>'
   +'<h4 id="hHair">Pelo</h4><div id="hairBox"></div>'
   +'<h4>Ropa de arriba</h4>'+swatches('swTop',-1,1)+'<h4>Pantalón / falda</h4>'+swatches('swLegs',-1,1)+'<h4>Botas</h4>'+swatches('swBoots',-1,1)
   +'<div class="note" style="font-size:11px;opacity:.65;margin-top:10px">Tu equipo se ve en tu personaje. ¡Más peinados llegan pronto!</div>';
  const inp=$i('#inName');inp.oninput=()=>{ST.name=inp.value;inp.classList.remove('bad');$i('#crErr').textContent='';paintCr()};
  const tap=(sel,fn)=>$i(sel).addEventListener('click',e=>{const b=e.target.closest('button');if(b){fn(b.dataset.v);paintCr()}});
  tap('#chRace',v=>{if(!raceOpen(v)){raceBuyDialog(v);return}ST.race=v;if(!LOOK_HAIR[v+'_'+ST.g])ST.look.hair=-1});tap('#chVoc',v=>{ST.voc=v});tap('#chG',v=>{ST.g=v;if(!LOOK_HAIR[ST.race+'_'+v])ST.look.hair=-1});tap('#chSkin',v=>ST.look.skin=+v);
  tap('#swTop',v=>ST.look.top=+v);tap('#swLegs',v=>ST.look.legs=+v);tap('#swBoots',v=>ST.look.boots=+v);
  $i('#hairBox').addEventListener('click',e=>{const b=e.target.closest('button');if(b){ST.look.hair=+b.dataset.v;paintCr()}})}
function paintCr(){
  const key=ST.race+'_'+ST.g,hOK=!!LOOK_HAIR[key];
  const mark=(sel,fn)=>[...$i(sel).children].forEach(b=>b.classList.toggle('on',fn(b.dataset.v)));
  mark('#chRace',v=>v===ST.race);mark('#chG',v=>v===ST.g);mark('#chVoc',v=>v===(ST.voc||'knight'));$i('#vn').textContent=VOCS[ST.voc||'knight'].d;mark('#chSkin',v=>+v===ST.look.skin);mark('#swTop',v=>+v===ST.look.top);mark('#swLegs',v=>+v===ST.look.legs);mark('#swBoots',v=>+v===ST.look.boots);
  $i('#hHair').textContent=ST.race==='beast'?'Pelaje (usa «Piel»)':'Pelo';
  $i('#hairBox').innerHTML=hOK?'<div class="sw"><button class="o'+(ST.look.hair<0?' on':'')+'" data-v="-1" title="Original">↺</button>'+LOOK_COLS.map((c,i)=>'<button data-v="'+i+'" title="'+LOOK_COLN[i]+'" class="'+(ST.look.hair===i?'on':'')+'" style="background:'+c+'"></button>').join('')+'</div>':'<div class="note" style="font-size:11.5px;opacity:.7">Este personaje lleva casco, capucha, cuernos o es calvo: su pelo no se puede teñir.</div>';
  const R=RACES.find(r=>r.id===ST.race);$i('#rn').innerHTML='<div style="margin-top:6px">'+raceStatsHtml(R)+'</div>';
  $i('#pvn').textContent=(ST.name.trim()||'Sin nombre');$i('#pvr').textContent=R.n+' · '+(ST.g==='m'?'Hombre':'Mujer')}
function drawPv(now){
  if(mode!=='cr')return;requestAnimationFrame(drawPv);if(now-pvLast<110)return;pvLast=now;
  const c=$i('#pvw'),g=c.getContext('2d');g.clearRect(0,0,132,160);
  const st2=composeStrip(ST.race+'_'+ST.g,{weapon:1,head:0,chest:0,legs:0,boots:0,shield:0,ring:1,amulet:0},ST.look,1);
  if(rotAuto&&now-pvT>2600){pvT=now;rot=(rot+1)%3}
  if(st2){g.imageSmoothingEnabled=false;const f=DIRF[rot]+(rot===1?(Math.floor(now/260)%2):(rot===0?0:0));g.drawImage(st2,f*132,0,132,160,0,0,132,160)}}
function randomize(){const op=RACES.filter(x=>raceOpen(x.id)),r=op[rndI(op.length)];ST.race=r.id;ST.voc=Object.keys(VOCS)[rndI(5)];ST.g=Math.random()<.5?'m':'f';const l=randLook();ST.look=Object.assign(defLook(),l,{boots:Math.random()<.5?-1:rndI(LOOK_COLS.length)});
  if(!LOOK_HAIR[ST.race+'_'+ST.g])ST.look.hair=-1;if(!ST.name.trim()){ST.name=RNAMES[rndI(RNAMES.length)];$i('#inName').value=ST.name}paintCr()}
function openCreator(){
  if(!$i('#inName'))buildCr();ST.look=defLook();ST.name='';$i('#inName').value='';ST.race='human';ST.voc='knight';ST.g='m';
  show('cr');pvT=performance.now();requestAnimationFrame(drawPv);randomize();ST.name='';$i('#inName').value='';paintCr();rotAuto=1}
const nameOK=n=>/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 _.\-]{2,13}$/.test(n);

/* ---------- historia de inicio ---------- */
function story(){
  const n=hero.name,L=[
   'Hace tres inviernos, el Carcelero del Abismo, <b>Morgath</b>, abrió una grieta bajo el reino.',
   'Desde entonces las bestias bajan de las montañas… y los valientes desaparecen, encerrados en su prisión sin fin.',
   '<b>'+n+'</b>, la Guardia de VoidSpire necesita manos nuevas. Habla con <b>Garrus</b>, junto a la plaza. Y respalda tu aventura con Google (☁): perder tu progreso sería <b>peor que morir</b>.'];
  let i=0,timer=0;const el=$i('#story');show('story');
  const type=()=>{clearInterval(timer);const html=L[i];let p=0;el.innerHTML='';const tmp=document.createElement('div');tmp.innerHTML=html;const txt=tmp.textContent;
    el.dataset.full=html;timer=setInterval(()=>{p+=2;if(p>=txt.length){clearInterval(timer);el.innerHTML=html;el.dataset.done=1;return}
      /* efecto de máquina de escribir respetando las negritas */
      let out='',cnt=0,inTag=false;for(const ch of html){if(ch==='<')inTag=true;if(!inTag){if(cnt>=p)break;cnt++}out+=ch;if(ch==='>')inTag=false}el.innerHTML=out+(out.split('<b>').length>out.split('</b>').length?'</b>':'')},28);el.dataset.done=''};
  const next=()=>{if(!el.dataset.done){clearInterval(timer);el.innerHTML=el.dataset.full;el.dataset.done=1;return}i++;if(i>=L.length){clearInterval(timer);finish();return}type()};
  $i('#sStory').onclick=e=>{if(e.target.id==='skip'){clearInterval(timer);finish();return}next()};type()}

/* ---------- empezar a jugar ---------- */
function finish(){
  MUS.stop(1.2);root.style.display='none';cancelAnimationFrame(anim);mode='';window.__simPause=false;
  if(typeof hero!=='undefined'&&!hero.q.google&&!(window.CLOUD&&CLOUD.user))qAccept('google');
  setTimeout(()=>toast('🧭 Habla con <b>Garrus</b> (❗) junto a la plaza · en ⚙ Ajustes → ☁ Nube guardas tu progreso',5200),400)}
function begin(isNew){
  if(isNew){
    hero.name=ST.name.trim();hero.race=ST.race;hero.voc=ST.voc||'knight';hero.g=ST.g;hero.look=Object.assign(defLook(),ST.look);
    recalcStats(true);ui();saveGame();story()}
  else finish()}

/* ---------- eventos ---------- */
function startNew(){
  const had=hasSave();
  if(had&&!confirm('Ya tienes un personaje guardado. Si creas uno nuevo, se borra el actual. ¿Continuar?'))return;
  if(had){try{localStorage.removeItem(SAVE_KEY);sessionStorage.setItem('tibia2_new','1')}catch(e){}window.__exited=true;try{localStorage.removeItem(SAVE_KEY)}catch(e){}if(hasSave()){alert('No pude borrar el personaje anterior. Cierra otras pestañas del juego e intenta de nuevo.');window.__exited=false;return}location.reload();return}
  openCreator()}
$i('#bPlay').onclick=startNew;
$i('#bCont').onclick=()=>begin(false);
$i('#bBack').onclick=()=>{show('title');paintTitle()};
$i('#bRnd').onclick=()=>randomize();
$i('#rotL').onclick=()=>{rotAuto=0;rot=(rot+2)%3};$i('#rotR').onclick=()=>{rotAuto=0;rot=(rot+1)%3};
$i('#bGo').onclick=()=>{const n=ST.name.trim();
  if(!nameOK(n)){const i=$i('#inName');i.classList.add('bad');$i('#crErr').textContent='El nombre debe tener entre 3 y 14 letras o números.';i.focus();i.scrollIntoView({block:'center'});return}
  begin(true)};
$i('#bGoog').onclick=async()=>{const b=$i('#bGoog');
  if(!window.CLOUD||!CLOUD.ready){alert('La nube no está disponible ahora (¿sin internet?). Puedes jugar igual: tu progreso se guarda en este navegador.');return}
  b.disabled=true;try{const ok=await CLOUD.signIn();if(ok)await afterSignIn(true)}catch(e){alert('No se pudo conectar con Google. Intenta de nuevo.')}b.disabled=false;paintTitle()};

/* ---------- nube: elegir entre guardado local y de la nube ---------- */
function modal(html,btns){return new Promise(res=>{const m=document.createElement('div');m.className='cmodal';m.innerHTML='<div>'+html+'<div style="margin-top:12px;display:flex;flex-direction:column;gap:6px">'+btns.map((b,i)=>'<button class="ib '+(b.c||'s')+'" data-i="'+i+'" style="width:100%;margin:0">'+b.t+'</button>').join('')+'</div></div>';
  m.onclick=e=>{const b=e.target.closest('button');if(b){m.remove();res(+b.dataset.i)}};document.body.appendChild(m)})}
async function afterSignIn(fromTitle){
  const cloud=await CLOUD.pull();let loc=null;try{loc=JSON.parse(localStorage.getItem(SAVE_KEY)||'null')}catch(e){}
  if(cloud&&cloud.d){let cs;try{cs=JSON.parse(cloud.d)}catch(e){cs=null}
    if(cs){const same=loc&&(loc.savedAt||0)>=(cs.savedAt||0)&&(loc.name===cs.name);
      if(!loc||(cs.lv|0)>(loc.lv|0)&&!same){
        if(loc){const c=await modal('<b>Encontré tu personaje en la nube</b><br>☁ '+(cs.name||'Aventurero')+' · Nv '+(cs.lv||1)+'<br>💾 Este dispositivo: '+(loc.name||'Aventurero')+' · Nv '+(loc.lv||1),[{t:'☁ Usar el de la nube',c:''},{t:'💾 Quedarme con este dispositivo',c:'s'}]);if(c===1){await CLOUD.push(localStorage.getItem(SAVE_KEY),{n:loc.name,lv:loc.lv});return}}
        if(!loc&&fromTitle){const c=await modal('<b>Encontré un personaje en tu cuenta</b><br>☁ '+(cs.name||'Aventurero')+' · Nv '+(cs.lv||1),[{t:'☁ Continuar con '+(cs.name||'Aventurero'),c:''},{t:'✨ Crear un personaje nuevo<small>Al empezar uno nuevo, el de la nube se reemplaza</small>',c:'s'}]);if(c===1){if(typeof hero!=='undefined')hero.linked=1;return}}
        localStorage.setItem(SAVE_KEY,cloud.d);location.reload();return}
      if(loc&&(loc.lv|0)>(cs.lv|0)){await CLOUD.push(localStorage.getItem(SAVE_KEY),{n:loc.name,lv:loc.lv})}}}
  else if(loc){await CLOUD.push(localStorage.getItem(SAVE_KEY),{n:loc.name,lv:loc.lv})}
  if(typeof hero!=='undefined'){hero.linked=1;if(!hero.imp&&CLOUD.oldProfile)CLOUD.oldProfile().then(p=>{if(p&&typeof toast==='function')toast('🎁 Encontré tu progreso del juego anterior: ⚙ Ajustes → "Traer mi progreso"',6000)}).catch(()=>{})}}

/* ---------- panel ☁ dentro del juego ---------- */
function buildCloudPanel(){
  const p=document.createElement('div');p.id='pCloud';p.className='panel card';document.body.appendChild(p);
  const b=document.createElement('button');b.className='btn';b.id='bCloud';b.title='Nube y guardado';b.textContent='☁';b.style.display='none';document.body.appendChild(b);
  b.onclick=()=>{renderCloud();showPanel('#pCloud')};
  p.addEventListener('click',async e=>{const t=e.target.closest('[data-c]');if(!t)return;const k=t.dataset.c;
    if(k==='x')showPanel('#pCloud',false);
    else if(k==='in'){if(!CLOUD.ready){alert('La nube no está disponible ahora (¿sin internet?).');return}try{const ok=await CLOUD.signIn();if(ok)await afterSignIn()}catch(er){alert('No se pudo conectar con Google.')}renderCloud()}
    else if(k==='out'){await CLOUD.signOut();renderCloud()}
    else if(k==='now'){saveGame();const ok=await pushNow();toast(ok?'☁ Respaldo guardado':'☁ No se pudo respaldar ahora (se reintentará)',1800);renderCloud()}
    else if(k==='copy'){const ta=p.querySelector('textarea');ta.value=exportCode();ta.select();try{await navigator.clipboard.writeText(ta.value);toast('📋 Código copiado',1500)}catch(er){document.execCommand&&document.execCommand('copy')}}
    else if(k==='load'){const v=p.querySelector('textarea').value.trim();if(!v)return;if(importCode(v)){location.reload()}else alert('Ese código no es válido.')}});
  CLOUD.on(()=>{if(p.style.display==='block')renderCloud();refreshPulse()})}
function renderCloud(){
  const p=$('#pCloud'),u=window.CLOUD&&CLOUD.user,ago=CLOUD&&CLOUD.last?Math.max(0,Math.round((Date.now()-CLOUD.last)/60000)):null;
  p.innerHTML='<h3>Nube y guardado <span class="x" data-c="x">×</span></h3>'
   +(u?'<div class="note" style="color:#9fe3b5">☁ Conectado como <b>'+(u.email||u.name)+'</b>'+(ago!==null?' · último respaldo hace '+ago+' min':'')+(CLOUD.err?'<br><span style="color:#ffb27a">⚠ La nube aún no acepta guardados ('+CLOUD.err+'). Tu progreso sigue seguro en este dispositivo.</span>':'')+'</div><div class="row"><button class="sb go" data-c="now">☁ Respaldar ahora</button><button class="sb" data-c="out">Cerrar sesión</button></div>'
     :'<div class="note">Tu personaje se guarda <b>solo en este navegador</b>. Si borras los datos del navegador o cambias de dispositivo, <b style="color:#ffb27a">lo perderías</b>. Conecta Google para respaldarlo.</div><div class="row"><button class="sb go" data-c="in">☁ Conectar con Google</button></div>')
   +'<h4>Código de guardado</h4><div class="note">Otra forma de no perder tu avance: copia este código y guárdalo (o pégalo en otro dispositivo).</div><textarea placeholder="Pega aquí un código para cargarlo"></textarea><div class="row"><button class="sb" data-c="copy">📋 Copiar mi código</button><button class="sb" data-c="load">⬇ Cargar código</button></div>'}
function exportCode(){saveGame();try{return 'T2:'+btoa(unescape(encodeURIComponent(localStorage.getItem(SAVE_KEY)||'')))}catch(e){return ''}}
function importCode(c){try{if(!c.startsWith('T2:'))return false;const j=decodeURIComponent(escape(atob(c.slice(3))));const o=JSON.parse(j);if(!o||typeof o.lv!=='number')return false;localStorage.setItem(SAVE_KEY,j);return true}catch(e){return false}}
async function pushNow(){const j=localStorage.getItem(SAVE_KEY);if(!j||!window.CLOUD||!CLOUD.user)return false;return CLOUD.push(j,{n:hero.name,lv:hero.lv})}
function refreshPulse(){const on=!(window.CLOUD&&CLOUD.user),b=$('#bCloud'),s=$('#bSet');if(b)b.classList.toggle('pulse',on);if(s)s.classList.toggle('pulse',on)}
/* respaldo automático cada ~60 s y recordatorios */
let nagT=0;setInterval(()=>{if(typeof hero==='undefined'||mode)return;
  if(window.CLOUD&&CLOUD.user){if(CLOUD._d)pushNow();hero.linked=1}
  else{nagT++;if(nagT%10===0)toast('☁ Tu progreso solo está en este navegador. Toca ☁ y conecta Google para no perderlo.',4200)}},60000);
addEventListener('pagehide',()=>{try{if(window.CLOUD&&CLOUD.user&&CLOUD._d)pushNow()}catch(e){}});

/* ---------- arranque ---------- */
const waitFor=(f,cb)=>{const t=setInterval(()=>{if(f()){clearInterval(t);cb()}},60)};
if(SKIP){waitFor(()=>typeof LV!=='undefined'&&LV,()=>{buildCloudPanel();refreshPulse()});return}
window.__simPause=true;root.style.display='block';size();last=performance.now();requestAnimationFrame(loop);
$('#loading').style.display='none';
waitFor(()=>typeof LV!=='undefined'&&LV,()=>{
  buildCloudPanel();refreshPulse();
  if(sessionStorage.getItem('tibia2_new')){sessionStorage.removeItem('tibia2_new');openCreator()}
  else{show('title');paintTitle()}
  if(window.CLOUD)CLOUD.on(()=>{paintTitle();refreshPulse()});
  addEventListener('cloud-ready',paintTitle)});
paintTitle();show("title");setTimeout(setCap,300);
window.INTRO={ST,openCreator,begin,finish,show,exportCode,importCode};
})();
