/* Cosméticos y Pase de temporada. Solo adornos: auras, estelas y títulos (nada que dé poder de combate).
   - Se compran con oro (sumidero de economía), se ganan con el pase o los da el juego (Fundador/Benefactor).
   - Los demás jugadores ven tu aura y tu título.
   - Pase de temporada: puntos al matar monstruos (jefes valen más). Pista gratis (oro, pociones, cosméticos) y pista Premium (más cosméticos; los Fundadores con pase del juego anterior la tienen incluida). */
const COS=(function(){
  const CAT={
    aura_hielo:{k:'aura',n:'Aura de hielo',c:'#9fe3ff',gold:20000},aura_brasa:{k:'aura',n:'Aura de brasas',c:'#ff7a3a',gold:25000,real:'n_aura_brasa'},
    aura_neon:{k:'aura',n:'Aura de neón',c:'#ff4dd8',gold:0},aura_vacio:{k:'aura',n:'Aura del Vacío',c:'#9a6bff',gold:60000,real:'n_aura_vacio'},aura_fundador:{k:'aura',n:'Aura de Fundador',c:'#ffd24a',gold:0},
    tr_nieve:{k:'trail',n:'Estela de nieve',c:'#ffffff',gold:12000},tr_dorado:{k:'trail',n:'Remolino dorado',c:'#ffd24a',gold:0},tr_neon:{k:'trail',n:'Estela de neón',c:'#ff4dd8',gold:0},tr_brasa:{k:'trail',n:'Estela de brasas',c:'#ff9a4a',gold:18000},
    t_fundador:{k:'title',n:'Fundador',gold:0},t_benef:{k:'title',n:'Benefactor',gold:0},t_invierno:{k:'title',n:'Cazador de Invierno',gold:0},t_neon:{k:'title',n:'Rey del Neón',gold:0}};
  const KIND={aura:'Auras',trail:'Estelas',title:'Títulos'};
  // Pase de temporada 1 (Invierno/Neón): 20 niveles, 40 puntos por nivel. Matar = 1 punto, jefe = 15.
  const PTS=40,SEASON='Temporada 1 · hasta el 28 de febrero de 2027';
  const PASS=[];for(let i=1;i<=20;i++)PASS.push({f:null,p:null});
  const F=(i,r)=>PASS[i-1].f=r,P=(i,r)=>PASS[i-1].p=r;
  [[1,{gold:1500}],[3,{items:{hp3:5}}],[5,{cos:'tr_nieve'}],[7,{gold:3000}],[9,{items:{mp3:5}}],[11,{gold:4000}],[13,{cos:'aura_hielo'}],[15,{items:{hp4:6,mp4:6}}],[17,{gold:6000}],[20,{cos:'t_invierno'}]].forEach(a=>F(a[0],a[1]));
  [[2,{cos:'tr_neon'}],[6,{cos:'aura_neon'}],[10,{cos:'tr_dorado'}],[14,{cos:'t_neon'}],[18,{cos:'aura_brasa'}],[20,{cos:'aura_vacio'}]].forEach(a=>P(a[0],a[1]));
  const st=()=>{hero.cos=hero.cos||{own:[],on:{}};hero.cos.own=hero.cos.own||[];hero.cos.on=hero.cos.on||{};return hero.cos};
  const ps=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};hero.pass.done=hero.pass.done||[];return hero.pass};
  const lvl=()=>Math.min(20,Math.floor(ps().pts/PTS));
  const has=id=>st().own.includes(id);
  function give(id,quiet){if(!CAT[id]||has(id))return false;st().own.push(id);if(!quiet)toast('🎨 Nuevo cosmético: '+CAT[id].n,3000);return true}
  function equip(id){const c=CAT[id];if(!c||!has(id))return;const o=st().on;o[c.k]=o[c.k]===id?'':id}
  function buy(id){const c=CAT[id];if(!c||!c.gold||has(id))return false;if(hero.gold<c.gold){toast('No te alcanza el oro',1500);return false}hero.gold-=c.gold;give(id);try{saveGame()}catch(e){}return true}
  // lo que ven los demás
  const pack=()=>{const o=st().on;return[o.aura||'',o.title||'']};
  const titleOf=id=>CAT[id]&&CAT[id].n;
  function nameExtra(titleId){const t=titleOf(titleId);return t?' ✦ '+t:''}
  // aura bajo los pies
  function aura(x,y,id){const c=CAT[id];if(!c||c.k!=='aura')return;const t=performance.now()/1000,r=52+Math.sin(t*2.4)*5;
    const g=ctx.createRadialGradient(x,y,4,x,y,r);g.addColorStop(0,c.c+'99');g.addColorStop(.6,c.c+'33');g.addColorStop(1,c.c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,r,r*.4,0,0,7);ctx.fill();
    ctx.fillStyle=c.c+'cc';for(let i=0;i<5;i++){const a=t*1.3+i*1.256,rr=r*.7;ctx.beginPath();ctx.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.4-6-((t*18+i*9)%22),1.8,0,7);ctx.fill()}}
  // estela al caminar
  let lastTr=0;
  function tick(){const id=st().on.trail,c=CAT[id];if(!c||!hero.moving)return;const n=performance.now();if(n-lastTr<110)return;lastTr=n;
    try{VFX.burst(hero.x+(Math.random()-.5)*14,hero.y-4,c.c,.35)}catch(e){}}
  // puntos del pase
  function pts(n){const p=ps(),l0=lvl();if(p.pts>=PTS*20)return;p.pts=Math.min(PTS*20,p.pts+n);const l1=lvl();if(l1>l0)toast('🎟 ¡Pase de temporada: nivel '+l1+'! Reclama tu premio en el botón 🎟',3500)}
  function claim(i,track){const p=ps(),key=i+track;if(p.done.includes(key)||lvl()<i)return;if(track==='p'&&!p.prem){toast('🔒 Es del pase Premium',1600);return}
    const r=PASS[i-1][track];if(!r)return;p.done.push(key);
    if(r.gold){hero.gold+=r.gold;toast('🪙 +'+r.gold.toLocaleString('es'),1800)}
    if(r.items)for(const k in r.items)hero.items[k]=(hero.items[k]||0)+r.items[k];
    if(r.cos)give(r.cos);try{saveGame()}catch(e){}}
  // ---- dinero real (Stripe) ----
  const REAL={n_pase:{n:'Pase Premium de temporada 1',usd:'4.99'},n_aura_vacio:{n:'Aura del Vacío',usd:'1.99'},n_aura_brasa:{n:'Aura de brasas',usd:'1.99'}};
  function applyShop(list){if(!Array.isArray(list))return;let n=0;list.forEach(k=>{if(k==='n_pase'&&!ps().prem){ps().prem=1;n++}else if(k==='n_aura_vacio'&&give('aura_vacio',1))n++;else if(k==='n_aura_brasa'&&give('aura_brasa',1))n++});if(n){toast('💎 Compra entregada. ¡Gracias por apoyar el juego!',4000);try{saveGame()}catch(e){}render()}}
  async function sync(){if(!window.CLOUD||!CLOUD.user||!CLOUD.shopSync)return;applyShop(await CLOUD.shopSync())}
  async function buyReal(k){const r=REAL[k];if(!r)return;if(!window.CLOUD||!CLOUD.user||!CLOUD.buy)return toast('Conecta tu cuenta de Google (☁) para comprar',2600);
    if(!confirm(r.n+' — US$'+r.usd+'\n\nEs un objeto virtual del juego (cosmético, sin ventaja en combate), se paga una sola vez por Stripe y no se reembolsa por cambio de opinión. Si eres menor de edad, pide permiso a un adulto. Se abrirá la página de pago.\n\n¿Continuar?'))return;
    try{const url=await CLOUD.buy(k,hero.name);if(url)location.href=url}catch(e){toast(e&&e.code==='functions/resource-exhausted'?e.message:e&&e.code==='functions/already-exists'?'Ya lo tienes':'No se pudo abrir el pago ('+((e&&e.code)||'error')+')',3500)}}
  window.addEventListener('cloud-ready',()=>setTimeout(sync,2500));setTimeout(sync,6000);if(/[?&]pago=ok/.test(location.search))setTimeout(sync,3500),setTimeout(sync,12000);
  // ---- panel ----
  let panel=null,tab='cos';
  const rtxt=r=>!r?'':[r.gold?'🪙 '+r.gold.toLocaleString('es'):'',r.items?Object.keys(r.items).map(k=>(r.items[k]+'× '+(/^hp/.test(k)?'poción de vida':/^mp/.test(k)?'poción de maná':k)+' '+(k.match(/\d+/)||[''])[0])).join(', '):'',r.cos?'🎨 '+CAT[r.cos].n:''].filter(Boolean).join(' · ');

  // vistas previas animadas (tu personaje con el aura / la estela / el título puesto)
  const PW=64,PH=58;
  function prevTag(id,x){return '<canvas class="cvp" data-id="'+id+'" width="'+PW*2+'" height="'+PH*2+'" style="width:'+PW+'px;height:'+PH+'px;border-radius:8px;background:rgba(255,255,255,.06);flex:none"></canvas>'}
  let prevOn=0,prevP={};
  function drawPrev(cv,t){const id=cv.dataset.id,c=CAT[id];if(!c)return;const g=cv.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,PW,PH);g.imageSmoothingEnabled=false;
    let st=null;try{st=composeStrip(hero.race+'_'+hero.g,hero.eq,hero.look||defLook())}catch(e){}
    const sw=36,sh=43,fx=PW/2-sw/2,fy=PH-sh-5;
    if(c.k==='title'){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(3,PH/2-11,PW-6,22);g.textAlign='center';g.fillStyle='#fff';g.font='bold 9px sans-serif';g.fillText(String(hero.name||'Tú').slice(0,12),PW/2,PH/2-1);g.fillStyle='#ffd24a';g.font='8px sans-serif';g.fillText('✦ '+(titleOf(id)||c.n).slice(0,14),PW/2,PH/2+8);return}
    if(c.k==='aura'){const r=24+Math.sin(t*2.4)*2.5,cx=PW/2,cy=PH-9;
      const gr=g.createRadialGradient(cx,cy,2,cx,cy,r);gr.addColorStop(0,c.c+'dd');gr.addColorStop(.6,c.c+'66');gr.addColorStop(1,c.c+'00');g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,r,r*.4,0,0,7);g.fill()}
    let fr=0,bob=0,px=0;
    if(c.k==='trail'){fr=4+(Math.floor(t*6)%2);bob=Math.abs(Math.sin(t*6))*1.5;px=3}
    if(st)g.drawImage(st,fr*132,0,132,160,fx+px,fy-bob,sw,sh);
    if(c.k==='aura'){const r=24+Math.sin(t*2.4)*2.5,cx=PW/2,cy=PH-9;g.fillStyle=c.c+'cc';for(let i=0;i<5;i++){const a=t*1.3+i*1.256,rr=r*.7;g.beginPath();g.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.4-3-((t*14+i*7)%18),1.3,0,7);g.fill()}}
    if(c.k==='trail'){const P=prevP[id]||(prevP[id]=[]);if(!P.last||t-P.last>.09){P.last=t;P.push({x:PW/2-4+(Math.random()-.5)*8,y:PH-8+(Math.random()-.5)*4,vx:-8-Math.random()*8,vy:(Math.random()-.5)*10-(id==='tr_nieve'?-5:6),t:t})}
      for(let i=P.length-1;i>=0;i--){const q=P[i],a=1-(t-q.t)/.7;if(a<=0){P.splice(i,1);continue}g.globalAlpha=a;g.fillStyle=c.c;const sz=id==='tr_nieve'?2.2:1.8;g.fillRect(q.x+q.vx*(t-q.t),q.y+q.vy*(t-q.t),sz,sz)}g.globalAlpha=1}}
  function startPrev(){if(prevOn)return;prevOn=1;const loop=()=>{if(!panel||panel.style.display==='none'||tab!=='cos'){prevOn=0;return}
    const t=performance.now()/1000;panel.querySelectorAll('canvas.cvp').forEach(cv=>drawPrev(cv,t));requestAnimationFrame(loop)};requestAnimationFrame(loop)}
  function render(){if(!panel||panel.style.display==='none')return;const c=st(),p=ps(),l=lvl();
    let h='<div style="display:flex;justify-content:space-between;align-items:center"><b>🎨 Cosméticos y Pase</b><button class="sb" data-a="x">✕</button></div><div style="display:flex;gap:6px;margin:6px 0"><button class="sb'+(tab==='cos'?' go':'')+'" data-a="t:cos">Cosméticos</button><button class="sb'+(tab==='pass'?' go':'')+'" data-a="t:pass">Pase</button></div>';
    if(tab==='cos'){h+='<div class="note">Solo adornos: no dan poder. Tus aura y título los ven los demás jugadores. 🪙 '+hero.gold.toLocaleString('es')+'</div>';
      for(const k in KIND){h+='<div style="margin-top:6px"><b>'+KIND[k]+'</b></div>';for(const id in CAT){const x=CAT[id];if(x.k!==k)continue;const own=has(id),on=c.on[k]===id;
        h+='<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:2px 0"><span style="display:flex;align-items:center;gap:6px">'+prevTag(id,x)+x.n+'</span>'+(own?'<button class="sb'+(on?' go':'')+'" data-a="e:'+id+'">'+(on?'Puesto':'Ponerme')+'</button>':(x.gold?'<button class="sb" data-a="b:'+id+'">🪙 '+x.gold.toLocaleString('es')+'</button>':'<span class="sub">Se gana en el pase/evento</span>')+(x.real?' <button class="sb go" data-a="r:'+x.real+'">💎 US$'+REAL[x.real].usd+'</button>':''))+'</div>'}}}
    else{const next=l>=20?'Completo':(p.pts%PTS)+' / '+PTS;h+='<div class="note"><b>'+SEASON+'</b><br>Nivel '+l+' / 20 · puntos al siguiente: '+next+'<br>Matar monstruos = 1 punto, jefes = 15.</div>'+(p.prem?'<div class="note">💎 Tienes el pase Premium</div>':'<div class="note">Pista Premium: más cosméticos, solo adorno. <button class="sb go" data-a="r:n_pase">💎 Comprar · US$4.99</button><br><span class="sub">Los Fundadores con pase del juego anterior ya la tienen.</span></div>');
      h+='<div style="max-height:46vh;overflow:auto">';for(let i=1;i<=20;i++){const e=PASS[i-1];['f','p'].forEach(t=>{const r=e[t];if(!r)return;const done=p.done.includes(i+t),ok=l>=i&&(t==='f'||p.prem);
        h+='<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin:2px 0;opacity:'+(l>=i?1:.55)+'"><span>Nv '+i+(t==='p'?' 💎':'')+': '+rtxt(r)+'</span>'+(done?'<span class="sub">✔</span>':'<button class="sb'+(ok?' go':'')+'" data-a="c:'+i+':'+t+'">'+(ok?'Reclamar':'🔒')+'</button>')+'</div>'})}h+='</div>'}
    panel.innerHTML=h;if(tab==='cos')startPrev()}
  function open(){if(!panel){panel=document.createElement('div');panel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:rgba(18,22,32,.96);border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:12px;min-width:270px;max-width:88vw;max-height:84vh;overflow:auto;color:#fff;font-size:13px;display:none';document.body.appendChild(panel);
      panel.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const [k,x,y]=a.dataset.a.split(':');if(k==='x')panel.style.display='none';else if(k==='t')tab=x;else if(k==='e')equip(x);else if(k==='b')buy(x);else if(k==='c')claim(+x,y);else if(k==='r')buyReal(x);render()})}
    panel.style.display=panel.style.display==='block'?'none':'block';render()}
  // engancha: puntos al matar y estela
  (function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{pts(MOBS[b.mob]&&MOBS[b.mob].boss?15:1)}catch(e){}return r}})();
  setInterval(()=>{try{tick()}catch(e){}},60);
  const sp=document.getElementById('pSet');if(sp){const h=document.createElement('div');h.innerHTML='<button id="sCos" style="padding:9px;font-size:13px;width:100%;margin-top:6px">🎨 Cosméticos y Pase de temporada</button>';sp.appendChild(h);h.querySelector('#sCos').onclick=()=>{showPanel('#pSet',false);open()}}
  // botón 🎟 en el dock (aparece desde Nv 5 o al tener puntos); punto rojo si hay premio por reclamar
  (function(){const dk=document.getElementById('dock'),q=document.getElementById('bQu');if(!dk||!q)return;const b=document.createElement('button');b.className='btn';b.id='bPass';b.title='Pase de temporada';b.style.cssText='display:none;position:relative';b.innerHTML='🎟<i id="bPassDot" style="display:none;position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 0 2px #0008"></i>';q.insertAdjacentElement('afterend',b);b.onclick=()=>open();
    function claimable(){const p=ps(),l=lvl();return PASS.some((r,i)=>(i+1)<=l&&((r.f&&!p.done.includes((i+1)+'f'))||(p.prem&&r.p&&!p.done.includes((i+1)+'p'))))}
    setInterval(()=>{try{const show=(hero.lv>=5||ps().pts>0);b.style.display=show?'':'none';document.getElementById('bPassDot').style.display=show&&claimable()?'block':'none'}catch(e){}},1000)})();
  return{sync,applyShop,CAT,give,equip,buy,pts,open,claim,aura,pack,nameExtra,titleOf,has,lvl,get state(){return{cos:st(),pass:ps()}},grantFounder(benef,pass){give('t_fundador',1);give('aura_fundador',1);give('tr_dorado',1);if(benef)give('t_benef',1);if(pass){ps().prem=1}}}
})();
