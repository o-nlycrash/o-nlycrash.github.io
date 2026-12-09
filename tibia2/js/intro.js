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
#skip{position:absolute;right:12px;top:10px;font-size:12px;opacity:.7;background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:8px;padding:5px 10px}
#tapn{margin-top:14px;font-size:12px;opacity:.7;animation:ibp 1.4s infinite}
/* panel de nube */
#pCloud{width:min(92vw,420px);max-height:calc(100vh - 16px);overflow-y:auto}
#pCloud .row{display:flex;gap:8px;align-items:center;margin:6px 0}
#pCloud textarea{width:100%;box-sizing:border-box;height:64px;background:#0d1826;color:#cfe;border:1px solid #34506e;border-radius:8px;font-size:11px}
#pCloud .sb{flex:1}
#bCloud.pulse{animation:ibp 1.6s ease-in-out infinite;box-shadow:0 0 0 2px #ffe08a}
.cmodal{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center}
.cmodal>div{background:#101a2a;border:1px solid #34506e;border-radius:14px;padding:16px;max-width:360px;width:88vw;color:#eef2f7;text-align:center;font-size:13.5px;line-height:1.4}
`;document.head.appendChild(st);

/* ---------- DOM ---------- */
const root=document.createElement('div');root.id='intro';
root.innerHTML=`<canvas id="ic"></canvas>
<div class="scr" id="sTitle">
  <div id="logo">CIUDAD ONLYCRASH<small>TIBIA 2.0</small></div>
  <div id="tag">Un reino helado. Un carcelero que ya encerró a medio mundo. <b>Morgath te está esperando.</b></div>
  <button class="ib pulse" id="bPlay">⚔ NUEVA AVENTURA<small>Crea tu héroe en 1 minuto · gratis</small></button>
  <button class="ib" id="bCont" style="display:none"></button>
  <button class="ib g" id="bGoog">☁ Entrar con Google<small>Recupera tu personaje en cualquier dispositivo</small></button>
  <div id="who"></div>
  <div id="feat"><span>🗺️ Mapa enorme</span><span>🏰 7 mazmorras con jefes</span><span>🐺 8 razas</span><span>☠️ PvP estilo Tibia</span><span>📜 Misiones y botín</span></div>
  <div id="foot">Prueba abierta · se guarda en tu navegador · ¿ideas o bugs? cuéntaselas a O_nlyCrash</div>
</div>
<div class="scr" id="sStory"><button id="skip">Saltar ▸▸</button><div id="story"></div><div id="tapn">toca para seguir</div></div>
<div id="cr">
  <div id="crL"><canvas id="pvw" width="132" height="160"></canvas><div><div id="pvn">—</div><div id="pvr"></div></div><div id="pvb"><button id="rotL">⟲</button><button id="rotR">⟳</button></div></div>
  <div id="crR"></div>
  <div id="crF"><button class="ib s" id="bBack">◀ Volver</button><button class="ib s" id="bRnd">🎲 Al azar</button><div><button class="ib" id="bGo">¡Comenzar! ▶</button></div></div>
</div>`;
document.body.appendChild(root);
const $i=s=>root.querySelector(s);

/* ---------- escena de fondo animada ---------- */
const cv=$i('#ic'),cx=cv.getContext('2d');let W=0,H=0,anim=0,T=0,last=0,DT=0;
const flakes=Array.from({length:130},()=>({x:Math.random(),y:Math.random(),z:Math.random(),p:Math.random()*6}));
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random()*.5,p:Math.random()*6}));
const walkers=[];
function size(){const d=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.round(innerWidth*d*.5);H=cv.height=Math.round(innerHeight*d*.5)}
addEventListener('resize',size);
function ridge(seed,base,amp,col,spd){cx.fillStyle=col;cx.beginPath();cx.moveTo(0,H);
  for(let x=0;x<=W;x+=4){const t=(x+T*spd)/W;const y=base-amp*(Math.sin(t*6.3+seed)*.5+Math.sin(t*14+seed*2)*.28+Math.sin(t*31+seed)*.1+.6);cx.lineTo(x,y)}cx.lineTo(W,H);cx.fill()}
function pines(base,col,n,sc,spd){cx.fillStyle=col;for(let i=0;i<n;i++){const x=((i/n*W*1.2-T*spd)%(W*1.2)+W*1.2)%(W*1.2)-W*.1,h=(18+(i*37%22))*sc;
  for(let k=0;k<3;k++){const w=(10-k*2.4)*sc,y=base-k*h*.28;cx.beginPath();cx.moveTo(x-w,y);cx.lineTo(x,y-h*.5);cx.lineTo(x+w,y);cx.fill()}cx.fillRect(x-sc,base,sc*2,sc*4)}}
function scene(){
  const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#050a18');g.addColorStop(.55,'#12304a');g.addColorStop(1,'#2d5f78');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  stars.forEach(s=>{cx.globalAlpha=.4+.5*Math.sin(T*2+s.p);cx.fillStyle='#fff';cx.fillRect(s.x*W,s.y*H,1.4,1.4)});cx.globalAlpha=1;
  /* aurora */
  for(let k=0;k<3;k++){cx.globalAlpha=.13;cx.fillStyle=['#5dffb0','#7a8cff','#c07aff'][k];cx.beginPath();cx.moveTo(0,H*.1);
    for(let x=0;x<=W;x+=10)cx.lineTo(x,H*(.16+k*.06)+Math.sin(x/W*5+T*.5+k)*H*.05);for(let x=W;x>=0;x-=10)cx.lineTo(x,H*(.34+k*.05)+Math.sin(x/W*4-T*.4+k)*H*.07);cx.fill()}cx.globalAlpha=1;
  /* luna */
  cx.fillStyle='#eaf6ff';cx.beginPath();cx.arc(W*.8,H*.2,H*.06,0,7);cx.fill();cx.globalAlpha=.12;cx.beginPath();cx.arc(W*.8,H*.2,H*.12,0,7);cx.fill();cx.globalAlpha=1;
  ridge(1,H*.62,H*.22,'#1b3550',3);ridge(4,H*.7,H*.16,'#142a40',7);
  /* torre con luz */
  const tx=W*.22,ty=H*.66;cx.fillStyle='#0b1522';cx.fillRect(tx-W*.02,ty-H*.2,W*.04,H*.2);cx.beginPath();cx.moveTo(tx-W*.028,ty-H*.2);cx.lineTo(tx,ty-H*.3);cx.lineTo(tx+W*.028,ty-H*.2);cx.fill();
  cx.fillStyle='rgba(255,200,90,'+(.75+.25*Math.sin(T*7))+')';cx.fillRect(tx-W*.004,ty-H*.15,W*.008,H*.03);
  /* ojos de Morgath */
  const ep=.5+.5*Math.sin(T*1.3);if(ep>.25){cx.globalAlpha=Math.min(1,(ep-.25)*1.6);cx.fillStyle='#ff3a2a';const ex=W*.74,ey=H*.44;cx.fillRect(ex,ey,W*.012,H*.012);cx.fillRect(ex+W*.03,ey,W*.012,H*.012);cx.globalAlpha=.18*Math.min(1,(ep-.25)*1.6);cx.beginPath();cx.arc(ex+W*.02,ey+H*.005,H*.05,0,7);cx.fill();cx.globalAlpha=1}
  pines(H*.76,'#0c1c2c',14,H/180,-4);
  /* suelo nevado */
  const gy=H*.8;const g2=cx.createLinearGradient(0,gy,0,H);g2.addColorStop(0,'#dbeaf5');g2.addColorStop(1,'#8fb2cb');cx.fillStyle=g2;cx.fillRect(0,gy,W,H-gy);
  cx.fillStyle='#eef7ff';for(let i=0;i<9;i++){const x=((i*W/8-T*6)%(W+60)+W+60)%(W+60)-30;cx.beginPath();cx.ellipse(x,gy+2,W*.09,H*.012,0,0,7);cx.fill()}
  /* caminantes */
  walkers.forEach(w=>{w.x+=w.v*.05*DT;if(w.x>1.15){w.x=-.15;w.l=randLook();w.k=pickKey()}
    const eq={weapon:w.wp,head:0,chest:0,legs:0,boots:0,shield:0,ring:0,amulet:0},stp=composeStrip(w.k,eq,w.l);if(!stp)return;
    const fr=4+(Math.floor(T*4+w.ph)%2),sc=H/160*.36*w.s,px=w.x*W,py=gy+H*.03+w.y*H*.14;
    cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(px,py,sc*30,sc*8,0,0,7);cx.fill();cx.imageSmoothingEnabled=false;cx.drawImage(stp,fr*132,0,132,160,px-66*sc,py-158*sc,132*sc,160*sc)});
  /* nieve */
  cx.fillStyle='#fff';flakes.forEach(f=>{f.y+=(.05+f.z*.1)*.016*3;f.x+=Math.sin(T+f.p)*.0006;if(f.y>1){f.y=-.02;f.x=Math.random()}cx.globalAlpha=.4+f.z*.5;const s=1+f.z*2;cx.fillRect(f.x*W,f.y*H,s,s)});cx.globalAlpha=1;
  /* viñeta */
  const v=cx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.65)');cx.fillStyle=v;cx.fillRect(0,0,W,H)}
const RKEYS=['human_m','human_f','elf_m','elf_f','orc_m','dwarf_m','darkelf_f','demon_m','undead_m','beast_m','orc_f','demon_f'];
const pickKey=()=>RKEYS[Math.floor(Math.random()*RKEYS.length)];
const rndI=n=>Math.floor(Math.random()*n);
const randLook=()=>({skin:rndI(5),hair:rndI(LOOK_COLS.length),top:rndI(LOOK_COLS.length),legs:rndI(LOOK_COLS.length),boots:-1});
for(let i=0;i<6;i++)walkers.push({x:-.1+i*.2,y:(i%3)/3,s:.9+(i%3)*.12,v:.8+Math.random()*.5,ph:Math.random()*4,k:pickKey(),l:randLook(),wp:i%2?2:1});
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
function buildCr(){
  const R=$i('#crR');
  const swatches=(id,sel,orig)=>'<div class="sw" id="'+id+'">'+(orig?'<button class="o'+(sel<0?' on':'')+'" data-v="-1" title="Original">↺</button>':'')+LOOK_COLS.map((c,i)=>'<button data-v="'+i+'" title="'+LOOK_COLN[i]+'" style="background:'+c+'"'+(sel===i?' class="on"':'')+'></button>').join('')+'</div>';
  R.innerHTML='<h4>Nombre</h4><input type="text" id="inName" maxlength="14" autocomplete="off" placeholder="Tu nombre de aventurero"><div id="crErr"></div>'
   +'<h4>Raza</h4><div class="chs" id="chRace">'+RACES.map(r=>'<button data-v="'+r.id+'">'+r.n+(r.nuevo?'<i>NUEVA</i>':'')+'</button>').join('')+'</div><div id="rn"></div>'
   +'<h4>Género</h4><div class="chs" id="chG"><button data-v="m">♂ Hombre</button><button data-v="f">♀ Mujer</button></div>'
   +'<h4>Piel</h4><div class="chs" id="chSkin">'+LOOK_SKIN.map((s,i)=>'<button data-v="'+i+'">'+(s.c?'<b style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:-1px;border:1px solid rgba(255,255,255,.5);background:'+s.c+'"></b>':'')+s.n+'</button>').join('')+'</div>'
   +'<h4 id="hHair">Pelo</h4><div id="hairBox"></div>'
   +'<h4>Ropa de arriba</h4>'+swatches('swTop',-1,1)+'<h4>Pantalón / falda</h4>'+swatches('swLegs',-1,1)+'<h4>Botas</h4>'+swatches('swBoots',-1,1)
   +'<div class="note" style="font-size:11px;opacity:.65;margin-top:10px">Tu armadura no se ve en el personaje (como en Tibia): solo tu arma. ¡Más peinados llegan pronto!</div>';
  const inp=$i('#inName');inp.oninput=()=>{ST.name=inp.value;inp.classList.remove('bad');$i('#crErr').textContent='';paintCr()};
  const tap=(sel,fn)=>$i(sel).addEventListener('click',e=>{const b=e.target.closest('button');if(b){fn(b.dataset.v);paintCr()}});
  tap('#chRace',v=>{ST.race=v;if(!LOOK_HAIR[v+'_'+ST.g])ST.look.hair=-1});tap('#chG',v=>{ST.g=v;if(!LOOK_HAIR[ST.race+'_'+v])ST.look.hair=-1});tap('#chSkin',v=>ST.look.skin=+v);
  tap('#swTop',v=>ST.look.top=+v);tap('#swLegs',v=>ST.look.legs=+v);tap('#swBoots',v=>ST.look.boots=+v);
  $i('#hairBox').addEventListener('click',e=>{const b=e.target.closest('button');if(b){ST.look.hair=+b.dataset.v;paintCr()}})}
function paintCr(){
  const key=ST.race+'_'+ST.g,hOK=!!LOOK_HAIR[key];
  const mark=(sel,fn)=>[...$i(sel).children].forEach(b=>b.classList.toggle('on',fn(b.dataset.v)));
  mark('#chRace',v=>v===ST.race);mark('#chG',v=>v===ST.g);mark('#chSkin',v=>+v===ST.look.skin);mark('#swTop',v=>+v===ST.look.top);mark('#swLegs',v=>+v===ST.look.legs);mark('#swBoots',v=>+v===ST.look.boots);
  $i('#hHair').textContent=ST.race==='beast'?'Pelaje (usa «Piel»)':'Pelo';
  $i('#hairBox').innerHTML=hOK?'<div class="sw"><button class="o'+(ST.look.hair<0?' on':'')+'" data-v="-1" title="Original">↺</button>'+LOOK_COLS.map((c,i)=>'<button data-v="'+i+'" title="'+LOOK_COLN[i]+'" class="'+(ST.look.hair===i?'on':'')+'" style="background:'+c+'"></button>').join('')+'</div>':'<div class="note" style="font-size:11.5px;opacity:.7">Este personaje lleva casco, capucha, cuernos o es calvo: su pelo no se puede teñir.</div>';
  const R=RACES.find(r=>r.id===ST.race);$i('#rn').innerHTML='<div style="margin-top:6px">'+raceStatsHtml(R)+'<div style="opacity:.8;margin-top:4px">'+R.bonus+'</div></div>';
  $i('#pvn').textContent=(ST.name.trim()||'Sin nombre');$i('#pvr').textContent=R.n+' · '+(ST.g==='m'?'Hombre':'Mujer')}
function drawPv(now){
  if(mode!=='cr')return;requestAnimationFrame(drawPv);if(now-pvLast<110)return;pvLast=now;
  const c=$i('#pvw'),g=c.getContext('2d');g.clearRect(0,0,132,160);
  const st2=composeStrip(ST.race+'_'+ST.g,{weapon:1,head:0,chest:0,legs:0,boots:0,shield:0,ring:1,amulet:0},ST.look);
  if(rotAuto&&now-pvT>2600){pvT=now;rot=(rot+1)%3}
  if(st2){g.imageSmoothingEnabled=false;const f=DIRF[rot]+(rot===1?(Math.floor(now/260)%2):(rot===0?0:0));g.drawImage(st2,f*132,0,132,160,0,0,132,160)}}
function randomize(){const r=RACES[rndI(RACES.length)];ST.race=r.id;ST.g=Math.random()<.5?'m':'f';const l=randLook();ST.look=Object.assign(defLook(),l,{boots:Math.random()<.5?-1:rndI(LOOK_COLS.length)});
  if(!LOOK_HAIR[ST.race+'_'+ST.g])ST.look.hair=-1;if(!ST.name.trim()){ST.name=RNAMES[rndI(RNAMES.length)];$i('#inName').value=ST.name}paintCr()}
function openCreator(){
  if(!$i('#inName'))buildCr();ST.look=defLook();ST.name='';$i('#inName').value='';ST.race='human';ST.g='m';
  show('cr');pvT=performance.now();requestAnimationFrame(drawPv);randomize();ST.name='';$i('#inName').value='';paintCr();rotAuto=1}
const nameOK=n=>/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 _.\-]{2,13}$/.test(n);

/* ---------- historia de inicio ---------- */
function story(){
  const n=hero.name,L=[
   'Hace tres inviernos, el Carcelero del Abismo, <b>Morgath</b>, abrió una grieta bajo el reino.',
   'Desde entonces las bestias bajan de las montañas… y los valientes desaparecen, encerrados en su prisión sin fin.',
   '<b>'+n+'</b>, la Guardia de Ciudad OnlyCrash necesita manos nuevas. Habla con <b>Garrus</b>, junto a la plaza. Y respalda tu aventura con Google (☁): perder tu progreso sería <b>peor que morir</b>.'];
  let i=0,timer=0;const el=$i('#story');show('story');
  const type=()=>{clearInterval(timer);const html=L[i];let p=0;el.innerHTML='';const tmp=document.createElement('div');tmp.innerHTML=html;const txt=tmp.textContent;
    el.dataset.full=html;timer=setInterval(()=>{p+=2;if(p>=txt.length){clearInterval(timer);el.innerHTML=html;el.dataset.done=1;return}
      /* efecto de máquina de escribir respetando las negritas */
      let out='',cnt=0,inTag=false;for(const ch of html){if(ch==='<')inTag=true;if(!inTag){if(cnt>=p)break;cnt++}out+=ch;if(ch==='>')inTag=false}el.innerHTML=out+(out.split('<b>').length>out.split('</b>').length?'</b>':'')},28);el.dataset.done=''};
  const next=()=>{if(!el.dataset.done){clearInterval(timer);el.innerHTML=el.dataset.full;el.dataset.done=1;return}i++;if(i>=L.length){clearInterval(timer);finish();return}type()};
  $i('#sStory').onclick=e=>{if(e.target.id==='skip'){clearInterval(timer);finish();return}next()};type()}

/* ---------- empezar a jugar ---------- */
function finish(){
  root.style.display='none';cancelAnimationFrame(anim);mode='';window.__simPause=false;
  if(typeof hero!=='undefined'&&!hero.q.google&&!(window.CLOUD&&CLOUD.user))qAccept('google');
  setTimeout(()=>toast('🧭 Habla con <b>Garrus</b> (❗) junto a la plaza · en ⚙ Ajustes → ☁ Nube guardas tu progreso',5200),400)}
function begin(isNew){
  if(isNew){
    hero.name=ST.name.trim();hero.race=ST.race;hero.g=ST.g;hero.look=Object.assign(defLook(),ST.look);
    recalcStats(true);ui();saveGame();story()}
  else finish()}

/* ---------- eventos ---------- */
function startNew(){
  const had=hasSave();
  if(had&&!confirm('Ya tienes un personaje guardado. Si creas uno nuevo, se borra el actual. ¿Continuar?'))return;
  if(had){try{localStorage.removeItem(SAVE_KEY);sessionStorage.setItem('tibia2_new','1')}catch(e){}if(hasSave())return;location.reload();return}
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
        localStorage.setItem(SAVE_KEY,cloud.d);location.reload();return}
      if(loc&&(loc.lv|0)>(cs.lv|0)){await CLOUD.push(localStorage.getItem(SAVE_KEY),{n:loc.name,lv:loc.lv})}}}
  else if(loc){await CLOUD.push(localStorage.getItem(SAVE_KEY),{n:loc.name,lv:loc.lv})}
  if(typeof hero!=='undefined')hero.linked=1}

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
paintTitle();show('title');
window.INTRO={ST,openCreator,begin,finish,show,exportCode,importCode};
})();
