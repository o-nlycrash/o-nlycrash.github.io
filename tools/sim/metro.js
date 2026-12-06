
/* ===================== v291: 🚇 HISTORIA DE TERROR «EL ÚLTIMO METRO» (como el video de @o_nlycrash) =====================
   Despiertas en el último metro de las 2:47. Una señora con un paraguas y un señor de traje te dicen cosas opuestas.
   Las puertas se abren en una estación con TU nombre y tienes 10 segundos para decidir:
     A) Bajarte con la señora → andén abandonado → túnel → jefe: TU DOBLE
     B) Quedarte con el señor  → vagón 7 → vagón 3 → jefe: EL CONDUCTOR
   Voces y sonidos de ElevenLabs (sfx/metro/), subtítulos, objetivo siempre en pantalla, reglas que se explican solas.
   En 3D: vagones, andén y túnel con piezas redondas, personas y monstruos con modelo propio y luz pintada (sin luces pesadas). */
Object.assign(EN,{
 mt_sombra:{n:'Sombra del andén',hp:150,dmg:18,spd:170,r:20,col:'#141821',xp:30,erratic:1,drop:[['ficha_m',.45]]},
 mt_pasajero:{n:'Pasajero dormido',hp:260,dmg:24,spd:160,r:22,col:'#5a6270',xp:38,still:1,drop:[['ficha_m',.5]]},
 mt_chamarra:{n:'El de tu chamarra',hp:600,dmg:26,spd:120,r:22,col:'#2f4a7a',xp:90,behind:1,drop:[['ficha_m',1]]},
 mt_doble:{n:'Tu doble',hp:6400,dmg:36,spd:122,r:44,col:'#2f4a7a',xp:2400,boss:1,stalk:1,summon:'mt_sombra',drop:[['boleto_m',1],['gema',2]]},
 mt_conductor:{n:'El Conductor',hp:6400,dmg:36,spd:118,r:56,col:'#1c2430',xp:2400,boss:1,behind:1,summon:'mt_pasajero',drop:[['boleto_m',1],['gema',2]]}});
Object.assign(LOOT,{ficha_m:['Ficha del metro',12],boleto_m:['Boleto de las 2:47',240]});Object.assign(LICO,{ficha_m:'🪙',boleto_m:'🎫'});
DUNG.push({id:'metro',n:'🚇 El último metro',lvl:20,en:['mt_sombra','mt_pasajero'],boss:'mt_conductor',floor:['#2a2d33','#30343a'],wall:'#06080b',light:'190,215,255',coins:[14,26],dark:.95,horror:1,metro:1});
RFORGE.push([{ficha_m:12,boleto_m:1,gema:3},2500,3,'El último metro']);
const mtLook=()=>{const L=Object.assign({},S.look||{});return{sh:SHIRT[L.shirt|0]||SHIRT[0],pa:PANTS[L.pants|0]||PANTS[0],sk:SKIN[L.skin|0]||SKIN[0],hc:HCOL[L.hcol|0]||HCOL[0]}};

/* ---------------- dibujos 2D ---------------- */
Object.assign(MONX,{
 mt_sombra(g,c,d,t){const w=Math.sin(t*7)*3;g.fillStyle='rgba(10,12,18,.92)';g.beginPath();g.moveTo(-9,22);g.quadraticCurveTo(-13,-6,-6,-30);g.quadraticCurveTo(0,-38,6,-30);g.quadraticCurveTo(13,-6,9,22);g.closePath();g.fill();
  g.strokeStyle='rgba(10,12,18,.92)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-8,-14);g.quadraticCurveTo(-20,4+w,-16,26+w);g.moveTo(8,-14);g.quadraticCurveTo(20,4-w,16,26-w);g.stroke();
  g.fillStyle='rgba(220,230,255,.85)';g.beginPath();g.arc(-3,-27,1.3,0,7);g.arc(3,-27,1.3,0,7);g.fill()},
 mt_pasajero(g,c,d,t){g.fillStyle='#262a31';g.fillRect(-12,8,8,16);g.fillRect(4,8,8,16);g.fillStyle=c;g.beginPath();g.moveTo(-15,-14);g.lineTo(15,-14);g.lineTo(13,12);g.lineTo(-13,12);g.closePath();g.fill();
  g.fillStyle='#e9e3d2';g.save();g.rotate(-.08);g.fillRect(-14,-20,28,20);g.fillStyle='#9a9384';for(let i=0;i<5;i++)g.fillRect(-11,-17+i*3.4,i%2?16:22,1.4);g.restore();
  g.fillStyle=d;g.beginPath();g.ellipse(0,-26,13,3.5,0,0,7);g.fill();g.fillRect(-8,-35,16,9);g.fillStyle='#e9e3d2';g.beginPath();g.arc(-15,-8,3.5,0,7);g.arc(15,-8,3.5,0,7);g.fill()},
 mt_chamarra(g,c,d,t){const L=mtLook();g.fillStyle=L.pa;g.fillRect(-8,8,6,16);g.fillRect(2,8,6,16);g.fillStyle=L.sh;g.beginPath();g.moveTo(-14,-14);g.lineTo(14,-14);g.lineTo(15,12);g.lineTo(-15,12);g.closePath();g.fill();
  g.fillStyle='#ffc94d';g.fillRect(-1,-14,2,26);g.fillStyle=L.hc;g.beginPath();g.arc(0,-27,10,0,7);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-10,-20,20,3)},
 mt_doble(g,c,d,t){const L=mtLook();g.save();g.scale(1.5,1.5);g.fillStyle=L.pa;g.fillRect(-8,8,6,16);g.fillRect(2,8,6,16);g.fillStyle=L.sh;g.beginPath();g.moveTo(-14,-14);g.lineTo(14,-14);g.lineTo(15,12);g.lineTo(-15,12);g.closePath();g.fill();g.fillStyle='#ffc94d';g.fillRect(-1,-14,2,26);
  g.fillStyle=L.sk;g.beginPath();g.arc(0,-27,10,0,7);g.fill();g.fillStyle=L.hc;g.beginPath();g.arc(0,-30,10,Math.PI,0);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(-3.6,-28,2.4,3.2,0,0,7);g.ellipse(3.6,-28,2.4,3.2,0,0,7);g.fill();
  g.strokeStyle='#5a0010';g.lineWidth=1.4;g.beginPath();g.moveTo(-7,-22);g.quadraticCurveTo(0,-17+Math.sin(t*6),7,-22);g.stroke();g.restore()},
 mt_conductor(g,c,d,t){const s=Math.sin(t*3);g.fillStyle='#0e1218';g.fillRect(-10,10,8,16);g.fillRect(2,10,8,16);
  g.fillStyle=c;g.beginPath();g.moveTo(-17,-16);g.lineTo(17,-16);g.lineTo(19,14);g.lineTo(-19,14);g.closePath();g.fill();
  g.fillStyle='#c8a24a';for(let i=0;i<4;i++){g.beginPath();g.arc(-5,-10+i*6,1.4,0,7);g.arc(5,-10+i*6,1.4,0,7);g.fill()}
  g.fillStyle='rgba(255,240,180,'+(.75+.25*s)+')';g.beginPath();g.arc(0,-4,4,0,7);g.fill();
  g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-16,-12);g.quadraticCurveTo(-30,4,-26,24);g.moveTo(16,-12);g.quadraticCurveTo(30,4,26,24);g.stroke();
  g.fillStyle='#cfc6b8';g.beginPath();g.ellipse(0,-29,11,12,0,0,7);g.fill();
  g.fillStyle='#000';g.beginPath();g.ellipse(-4.5,-31,2.6,3.6,0,0,7);g.ellipse(4.5,-31,2.6,3.6,0,0,7);g.fill();
  g.strokeStyle='#3a0a10';g.lineWidth=1.6;g.beginPath();g.moveTo(-8,-23);g.quadraticCurveTo(0,-18,8,-23);g.stroke();for(let i=-6;i<=6;i+=3){g.beginPath();g.moveTo(i,-22);g.lineTo(i,-20.2);g.stroke()}
  g.fillStyle='#1a2a44';g.fillRect(-13,-42,26,7);g.fillStyle='#0c1424';g.beginPath();g.ellipse(0,-35,15,3.5,0,0,7);g.fill();g.fillStyle='#c8a24a';g.fillRect(-3,-41,6,4)}});
function mtSen(g,x,y,t){g.save();g.translate(x,y);g.scale(1.3,1.3);g.fillStyle='#4a3a4a';g.beginPath();g.moveTo(-11,-12);g.lineTo(11,-12);g.lineTo(15,16);g.lineTo(-15,16);g.closePath();g.fill();g.fillStyle='#cdb8a8';g.beginPath();g.arc(0,-22,8,0,7);g.fill();g.fillStyle='#8a8a90';g.beginPath();g.arc(0,-28,8.5,Math.PI,0);g.fill();
 g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.moveTo(14,-4);g.lineTo(14,22);g.stroke();g.fillStyle='#2a3a6a';g.beginPath();g.arc(14,-6,12,Math.PI,0);g.fill();g.fillStyle='rgba(120,170,230,'+(.4+.3*Math.sin(t*6))+')';for(let i=0;i<3;i++){g.beginPath();g.arc(6+i*8,((t*40+i*13)%26)-2,1.4,0,7);g.fill()}g.restore()}
function mtHom(g,x,y,t){g.save();g.translate(x,y);g.scale(1.3,1.3);g.fillStyle='#16161b';g.fillRect(-9,10,7,16);g.fillRect(2,10,7,16);g.fillStyle='#2a2a30';g.beginPath();g.moveTo(-15,-16);g.lineTo(15,-16);g.lineTo(13,12);g.lineTo(-13,12);g.closePath();g.fill();
 g.fillStyle='#f2f2f2';g.beginPath();g.moveTo(-4,-16);g.lineTo(4,-16);g.lineTo(0,-4);g.fill();g.fillStyle='#a8102a';g.beginPath();g.moveTo(-1.6,-14);g.lineTo(1.6,-14);g.lineTo(2.4,0);g.lineTo(0,3);g.lineTo(-2.4,0);g.fill();
 g.fillStyle='#d9ccb8';g.beginPath();g.ellipse(0,-28,9,11,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(0,-37,12,3,0,0,7);g.fill();g.fillRect(-8,-45,16,8);
 g.fillStyle='#000';g.beginPath();g.arc(-3.6,-29,1.6,0,7);g.arc(3.6,-29,1.6,0,7);g.fill();g.restore()}

/* ---------------- piso (2D y textura del 3D) ---------------- */
{const _dfs=dfStyles;dfStyles=function(D){if(D&&D.metro){const R=(DG&&DG.mtRoute)||'';return R==='A'?['m_vagon','m_anden','m_tunel','m_tunel']:R==='B'?['m_vagon','m_vagon','m_vagon3','m_cabina']:['m_vagon','m_vagon','m_vagon','m_vagon']}return _dfs.apply(this,arguments)}}
{const _dfp=dfPaint;dfPaint=function(g,st,AW,y0,h,seed){if(!/^m_/.test(st))return _dfp.apply(this,arguments);const R=gRng(seed>>>0);
 if(st==='m_anden'){g.fillStyle='#3a3d44';g.fillRect(0,y0,AW,h);
  for(let y=y0+200;y<y0+h;y+=40)for(let x=((y/40)|0)%2?-20:0;x<AW;x+=40){g.fillStyle=R()<.5?'#45484f':'#4c4f56';g.fillRect(x+1,y+1,38,38);if(R()<.06){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+6,y+10,20,4)}}
  g.fillStyle='#14161a';g.fillRect(0,y0,AW,170);g.fillStyle='#2a2420';for(let x=10;x<AW;x+=38)g.fillRect(x,y0+40,22,110);g.fillStyle='#8a8f98';g.fillRect(0,y0+62,AW,6);g.fillRect(0,y0+120,AW,6);
  g.fillStyle='#e8c21a';g.fillRect(0,y0+178,AW,12);g.fillStyle='#14161a';for(let x=0;x<AW;x+=26)g.fillRect(x,y0+178,10,12);
  for(const x of[AW*.18,AW*.5,AW*.82]){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y0+330,34,14,0,0,7);g.fill()}
  g.fillStyle='rgba(90,140,190,.18)';g.beginPath();g.ellipse(AW*.22,y0+640,40,14,0,0,7);g.fill()}
 else if(st==='m_vagon'||st==='m_vagon3'||st==='m_cabina'){const v3=st==='m_vagon3',cab=st==='m_cabina';g.fillStyle=cab?'#4a3a40':'#4a505c';g.fillRect(0,y0,AW,h);g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;for(let x=6;x<AW;x+=14){g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+h);g.stroke()}
  for(const sx of[0,AW-70]){g.fillStyle='#1c1f26';g.fillRect(sx,y0,70,h);for(let y=y0+40;y<y0+h-40;y+=78){g.fillStyle=v3?(R()<.5?'#6a4a3a':'#4a3a3a'):(R()<.5?'#c0562a':'#2c5aa0');g.fillRect(sx+10,y,50,62);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(sx+12,y+2,46,10)}}
  g.fillStyle='#e8c21a';g.fillRect(70,y0,4,h);g.fillRect(AW-74,y0,4,h);
  if(v3){g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<14;i++){g.beginPath();g.ellipse(80+R()*(AW-160),y0+R()*h,10+R()*30,4+R()*8,R()*3,0,7);g.fill()}g.fillStyle='rgba(150,20,30,.35)';g.font='bold 26px monospace';g.textAlign='center';g.save();g.translate(AW*.5,y0+h*.55);g.rotate(-.12);g.fillText('NO CONTESTES',0,0);g.restore()}
  if(cab){g.fillStyle='rgba(255,40,30,.08)';g.fillRect(74,y0,AW-148,h)}
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(AW*.6,y0+h*.6,60,16,0,0,7);g.fill()}
 else{g.fillStyle='#1a1714';g.fillRect(0,y0,AW,h);for(let i=0;i<900;i++){g.fillStyle=R()<.5?'#26211c':'#120f0c';g.fillRect(R()*AW,y0+R()*h,3,3)}
  g.fillStyle='#3a2a1e';for(const cx of[AW*.38,AW*.62])for(let y=y0+10;y<y0+h;y+=48)g.fillRect(cx-46,y,92,14);g.fillStyle='#8a8f98';for(const cx of[AW*.38,AW*.62]){g.fillRect(cx-30,y0,6,h);g.fillRect(cx+24,y0,6,h)}
  g.fillStyle='rgba(140,170,200,.14)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(R()*AW,y0+R()*h,30+R()*40,10+R()*10,0,0,7);g.fill()}}}}

{const _dfb=dfBoss;dfBoss=function(g,AW,y,CH,st){if(/^m_/.test(st||''))return;return _dfb.apply(this,arguments)}}
/* ---------------- audio (ElevenLabs) ---------------- */
const MTN=['v_s1','v_s2','v_s3','v_s4','v_s5','v_h1','v_h2','v_h3','v_h4','v_h5','v_h6','musica_ambiente','musica_persecucion','campana','bocina','puertas','frenos','tren','susto','latido','respira','pasos','cruje','foco','goteo','viento','susurros'];
const MTA={b:{},ld:0,src:{},duck:0};
function mtLoad(){if(MTA.ld)return;MTA.ld=1;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(_){return}
 MTN.forEach(n=>{fetch('/sfx/metro/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no))).then(b=>{MTA.b[n]=b}).catch(()=>{MTA.ld=MTA.ld===1?2:MTA.ld})})}
function mtVol(k){if(typeof VOL==='undefined')return 1;if(VOL.mute)return 0;return k==='v'?(VOL.v??1):k==='m'?(VOL.m??1)*.85:(VOL.s??1)}
function mtPlay(n,o){o=o||{};const b=MTA.b[n];if(!b||!ac)return null;try{const s=ac.createBufferSource();s.buffer=b;s.loop=!!o.loop;if(o.rate)s.playbackRate.value=o.rate;const g=ac.createGain();g.gain.value=(o.v??1)*mtVol(o.k||'s');s.connect(g);g.connect(ac.destination);s.start(ac.currentTime+(o.at||0),o.off||0);const h={s,g,n,k:o.k||'s',v:o.v??1};s.onended=()=>{h.done=1};return h}catch(_){return null}}
function mtStop(h,f){if(!h||h.done)return;h.done=1;try{h.g.gain.setTargetAtTime(0,ac.currentTime,f||.25);setTimeout(()=>{try{h.s.stop()}catch(_){}},(f||.25)*5000)}catch(_){}}
function mtStopAll(){Object.keys(MTA.src).forEach(k=>{mtStop(MTA.src[k],.4);MTA.src[k]=null})}
// lazos de fondo: música, ambiente y latido (se ajustan solos; si el audio aún no carga, entra cuando cargue)
function mtLoops(W){if(!ac)return;const now=ac.currentTime,duck=now<MTA.duck?.3:1;for(const slot of['mus','amb','hb']){const w=W[slot],cur=MTA.src[slot];
  if(!w){if(cur){mtStop(cur,.6);MTA.src[slot]=null}continue}
  const [n,v]=w,k=slot==='mus'?'m':'s';if(cur&&!cur.done&&cur.n===n){cur.g.gain.setTargetAtTime(v*mtVol(k)*(slot==='mus'?duck:1),now,.35);continue}
  if(cur)mtStop(cur,.8);MTA.src[slot]=MTA.b[n]?mtPlay(n,{loop:1,v:.0001,k}):null;if(MTA.src[slot])MTA.src[slot].g.gain.setTargetAtTime(v*mtVol(k),now,.8)}}
function mtSfx(n,v,o){return mtPlay(n,Object.assign({v:v??1},o||{}))}
// voz con subtítulo; devuelve cuánto dura
function mtSay(n,who,txt){const b=MTA.b[n],dur=b?b.duration:Math.max(2.5,txt.length*.065);if(b){mtPlay(n,{v:1.15,k:'v'});if(ac)MTA.duck=ac.currentTime+dur+.3}mtSub(who,txt,dur+.8);return dur+.35}

/* ---------------- pantalla: objetivo, subtítulos, reglas, títulos ---------------- */
function mtEl(id,css){const d=DG;if(!d||!d.ov)return null;let e=d.ov.querySelector('#'+id);if(!e){e=document.createElement('div');e.id=id;e.style.cssText=css;d.ov.append(e)}return e}
function mtObj(t){const e=mtEl('mt-obj','position:absolute;left:50%;top:44px;transform:translateX(-50%);z-index:4;max-width:92%;padding:6px 12px;border-radius:12px;background:rgba(8,10,14,.82);border:1.5px solid #e8c21a;color:#ffe9a8;font:700 13px Poppins,sans-serif;text-align:center;pointer-events:none;transition:opacity .3s');if(!e)return;if(e.dataset.t===t)return;e.dataset.t=t;e.style.opacity=t?'1':'0';e.innerHTML=t?'🎯 '+t:''}
function mtSub(who,txt,dur){const e=mtEl('mt-sub','position:absolute;left:50%;bottom:150px;transform:translateX(-50%);z-index:4;max-width:88%;padding:8px 14px;border-radius:12px;background:rgba(0,0,0,.78);color:#fff;font:600 15px Poppins,sans-serif;text-align:center;pointer-events:none;transition:opacity .3s;opacity:0');if(!e)return;
 e.innerHTML=(who?'<b style="color:#ffd23a">'+who+':</b> ':'')+'<i>'+txt+'</i>';e.style.opacity='1';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.opacity='0'},(dur||4)*1000)}
function mtRule(n,txt){const d=DG;if(!d||!d.ov)return;const b=document.createElement('div');b.style.cssText='position:absolute;left:50%;top:84px;transform:translate(-50%,-10px);z-index:5;max-width:90%;padding:9px 14px;border-radius:12px;background:#120d06;border:2px solid #ff5a4a;color:#ffe2d8;font:700 14px Poppins,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:all .35s';
 b.innerHTML='<div style="font:900 11px Poppins;color:#ff5a4a;letter-spacing:1px">📜 REGLA '+n+'</div>'+txt;d.ov.append(b);requestAnimationFrame(()=>{b.style.opacity='1';b.style.transform='translate(-50%,0)'});mtSfx('campana',.35);setTimeout(()=>{b.style.opacity='0';setTimeout(()=>b.remove(),400)},5200)}
function mtTitle(t,sub){const d=DG;if(!d||!d.ov)return;const b=document.createElement('div');b.style.cssText='position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000;color:#e9e3d2;font-family:Poppins,sans-serif;pointer-events:none;transition:opacity 1s';
 b.innerHTML='<div style="font:900 30px Poppins;letter-spacing:3px;text-align:center">'+t+'</div>'+(sub?'<div style="font:600 14px Poppins;color:#ff5a4a;margin-top:6px;text-align:center">'+sub+'</div>':'');d.ov.append(b);setTimeout(()=>{b.style.opacity='0';setTimeout(()=>b.remove(),1100)},1600)}
function mtFade(cb){const d=DG;if(!d||!d.ov){cb&&cb();return}const b=document.createElement('div');b.style.cssText='position:absolute;inset:0;z-index:7;background:#000;opacity:0;transition:opacity .6s;pointer-events:none';d.ov.append(b);requestAnimationFrame(()=>b.style.opacity='1');setTimeout(()=>{try{cb&&cb()}catch(_){}b.style.opacity='0';setTimeout(()=>b.remove(),700)},650)}

/* ---------------- susto a pantalla completa (igual en 2D y 3D) ---------------- */
function mtFace(kind){const W=420,cv=document.createElement('canvas');cv.width=W;cv.height=W;const g=cv.getContext('2d'),L=mtLook(),R=Math.random;
 g.fillStyle='#000';g.fillRect(0,0,W,W);
 const skin=kind==='cond'?'#cfc6b8':kind==='pas'?'#bdb6a6':L.sk;const gr=g.createRadialGradient(W/2,W*.46,20,W/2,W*.5,W*.42);gr.addColorStop(0,skin);gr.addColorStop(.65,shade(skin,.7));gr.addColorStop(1,'#120c0a');
 g.fillStyle=gr;g.beginPath();g.ellipse(W/2,W*.53,W*.3,W*.4,0,0,7);g.fill();
 // grietas
 g.strokeStyle='rgba(40,10,10,.55)';g.lineWidth=1.4;for(let i=0;i<9;i++){let x=W*.25+R()*W*.5,y=W*.25+R()*W*.55;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){x+=(R()-.5)*30;y+=(R()-.5)*30;g.lineTo(x,y)}g.stroke()}
 // cuencas negras con pupila diminuta
 for(const s of[-1,1]){const ex=W/2+s*W*.12,ey=W*.43;const eg=g.createRadialGradient(ex,ey,4,ex,ey,W*.11);eg.addColorStop(0,'#000');eg.addColorStop(.7,'#050000');eg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=eg;g.beginPath();g.ellipse(ex,ey,W*.1,W*.13,s*.15,0,7);g.fill();
  g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=10;g.beginPath();g.arc(ex+s*2,ey-2,3.2,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='rgba(160,0,0,.5)';g.lineWidth=1;for(let i=0;i<6;i++){const a=R()*7;g.beginPath();g.moveTo(ex+Math.cos(a)*W*.09,ey+Math.sin(a)*W*.11);g.lineTo(ex+Math.cos(a)*W*.14,ey+Math.sin(a)*W*.16);g.stroke()}}
 // sonrisa que no cabe
 const my=W*.68;g.fillStyle='#0c0002';g.beginPath();g.moveTo(W*.2,my-W*.05);g.quadraticCurveTo(W/2,my+W*.2,W*.8,my-W*.05);g.quadraticCurveTo(W/2,my+W*.04,W*.2,my-W*.05);g.fill();
 g.fillStyle='#e6dcc4';for(let x=W*.25;x<W*.76;x+=W*.034){const yy=my-W*.035+Math.pow((x-W/2)/(W*.3),2)*(-W*.02)+W*.035;g.beginPath();g.moveTo(x,yy);g.lineTo(x+W*.026,yy);g.lineTo(x+W*.013,yy+W*.045+R()*6);g.fill()}
 // pelo / gorra
 if(kind==='cond'){g.fillStyle='#1a2a44';g.beginPath();g.ellipse(W/2,W*.16,W*.33,W*.1,0,0,7);g.fill();g.fillRect(W*.2,W*.06,W*.6,W*.1);g.fillStyle='#0c1424';g.beginPath();g.ellipse(W/2,W*.22,W*.38,W*.05,0,0,7);g.fill();g.fillStyle='#c8a24a';g.fillRect(W*.46,W*.09,W*.08,W*.05)}
 else if(kind!=='pas'){g.fillStyle=L.hc;g.beginPath();g.ellipse(W/2,W*.2,W*.31,W*.14,0,Math.PI,0);g.fill();g.fillRect(W*.19,W*.18,W*.62,W*.06)}
 else{g.fillStyle='#22252b';g.fillRect(W*.24,W*.06,W*.52,W*.12);g.beginPath();g.ellipse(W/2,W*.18,W*.36,W*.04,0,0,7);g.fill()}
 // viñeta + grano
 const vg=g.createRadialGradient(W/2,W/2,W*.2,W/2,W/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.95)');g.fillStyle=vg;g.fillRect(0,0,W,W);
 const id=g.getImageData(0,0,W,W),a=id.data;for(let i=0;i<a.length;i+=4){const n=(R()-.5)*38;a[i]+=n;a[i+1]+=n;a[i+2]+=n}g.putImageData(id,0,0);return cv}
function mtJump(kind){const d=DG;if(!d||!d.ov)return;try{const face=mtFace(kind),box=document.createElement('div');box.style.cssText='position:absolute;inset:0;z-index:8;pointer-events:none;background:#000;overflow:hidden';
  const mk=()=>{const c=document.createElement('canvas');c.width=face.width;c.height=face.height;c.getContext('2d').drawImage(face,0,0);c.style.cssText='position:absolute;left:50%;top:50%;width:min(140vw,140vh);height:min(140vw,140vh);transform:translate(-50%,-50%) scale(.25);transition:transform .09s cubic-bezier(.2,1.6,.4,1)';return c};
  const c1=mk(),cr=mk(),cb=mk();cr.style.mixBlendMode=cb.style.mixBlendMode='screen';cr.style.filter='sepia(1) saturate(9) hue-rotate(-50deg)';cb.style.filter='sepia(1) saturate(6) hue-rotate(160deg)';cr.style.opacity=cb.style.opacity='0';box.append(c1,cr,cb);d.ov.append(box);
  mtSfx('susto',1.3);if(!MTA.b.susto)scream(1);d.shake=22;try{navigator.vibrate&&navigator.vibrate([90,40,200,40,90])}catch(_){}
  requestAnimationFrame(()=>{[c1,cr,cb].forEach(c=>c.style.transform='translate(-50%,-50%) scale(1.08)')});
  let n=0;const iv=setInterval(()=>{n++;const j=()=>((Math.random()-.5)*28)+'px';c1.style.transform='translate(calc(-50% + '+j()+'),calc(-50% + '+j()+')) scale('+(1.05+Math.random()*.12)+')';cr.style.opacity=cb.style.opacity=(n%2?'.55':'0');cr.style.transform='translate(calc(-50% + 14px),-50%) scale(1.1)';cb.style.transform='translate(calc(-50% - 14px),-50%) scale(1.1)';box.style.background=n%3===0?'#3a0000':'#000';if(n>11){clearInterval(iv);box.style.transition='opacity .35s';box.style.opacity='0';setTimeout(()=>box.remove(),400)}},55)}catch(_){}}
// antes del susto: silencio, respiración y latido
function mtScare(kind,pre,after){const d=DG;MTA.duck=(ac?ac.currentTime:0)+(pre||1.2)+.2;const M=d&&d.mt;if(M)M.hush=(M.t||0)+(pre||1.2);mtSfx('respira',.8);mtSfx('latido',.9);if(d)d.blk=Math.max(d.blk||0,(pre||1.2)*.7);setTimeout(()=>{if(DG!==d)return;mtJump(kind);after&&after()},(pre||1.2)*1000)}

/* ---------------- historia: salas ---------------- */
const mtAng=(a,b)=>{let x=a-b;return Math.abs(Math.atan2(Math.sin(x),Math.cos(x)))};
function mtAt(M,s,fn){M.q.push({t:M.t+s,fn})}
function mtNear(p,o,r){return o&&Math.hypot(o.x-p.x,o.y-p.y)<(r||110)}
const MTRN={A:['Vagón 5','Andén sin nombre','El túnel','El túnel'],B:['Vagón 5','Vagón 7','Vagón 3','Cabina']};
{const _spM=spawnRoom;spawnRoom=function(){const d=DG,D=d&&d.D;if(!D||!D.metro)return _spM.apply(this,arguments);
 mtLoad();d.rooms=4;d.hint0=1;d.doorOpen=false;d.exitConfirm=0;d.shots=[];d.pud=[];d.emet=[];d.blk=0;const r=d.room,W=d.AW,H=d.AH;if(r===0){d.mtRoute='';D.boss='mt_conductor'}const R=d.mtRoute;
 const M=d.mt={t:0,q:[],st:0,npc:{},W:{mus:['musica_ambiente',.55],amb:null,hb:null},lt:9,lo:0,nt:10,tr:9,look:0};
 const add=(k,n,y0,y1,sc)=>{for(let i=0;i<n;i++)addEnemy(k,110+Math.random()*(W-220),y0+Math.random()*(y1-y0),sc||1+r*.12,0)};
 const nm=(R?MTRN[R]:MTRN.A)[r];const el=$('#dg-info');if(el)el.textContent=nm+' · '+(r+1)+'/4';
 if(r===0){d.doorOpen=true;M.npc.sen={x:W*.24,y:470,f:0};M.npc.hom={x:W*.76,y:560,f:0};M.W.amb=['foco',.35];
  mtTitle('02:47 a.m.','Despiertas en el último metro');mtObj('Habla con la señora del paraguas ☂️ (camina hacia ella)');M.st=1;mtAt(M,1.2,()=>mtSfx('cruje',.6))}
 else if(R==='A'&&r===1){M.npc.sen={x:W*.14,y:230,f:0};M.fig={x:W*.84,y:300};M.W.amb=['goteo',.6];add('mt_sombra',4,360,640);add('mt_pasajero',1,420,560);
  mtTitle('ANDÉN SIN NOMBRE','02:47 · el reloj no avanza');mtAt(M,1.8,()=>{mtSub('Señora','Por aquí… y no voltees a verlo.',3.5);mtRule(1,'No mires al que trae tu chamarra 👤 (no lo apuntes)')});}
 else if(R==='A'&&r===2){M.npc.sen={x:W*.5,y:120,f:0};M.W.amb=['viento',.5];add('mt_sombra',5,300,640);add('mt_pasajero',1,300,560);
  mtTitle('EL TÚNEL','Sigue la vía');mtAt(M,1.6,()=>{const t=mtSay('v_s4','Señora','Camina. No corras… Él escucha los pasos.');mtAt(M,t,()=>mtRule(2,'No uses ESQUIVAR 🏃 · y cuando veas la luz del tren 🚆, quítate de la vía'))})}
 else if(R==='B'&&r===1){M.npc.hom={x:W*.86,y:300,f:0};M.W.amb=['foco',.4];add('mt_pasajero',5,160,640);add('mt_sombra',2,200,500);
  mtTitle('VAGÓN 7','Las luces fallan');mtAt(M,1.8,()=>mtRule(3,'Si las luces parpadean 3 veces y se apagan: NO te muevas 💡'))}
 else if(R==='B'&&r===2){M.npc.hom={x:W*.14,y:620,f:0};M.W.amb=['susurros',.7];add('mt_pasajero',3,260,620);add('mt_sombra',2,200,500);addEnemy('mt_chamarra',W/2,170,1.1,0);
  mtTitle('VAGÓN 3','Alguien dice tu nombre');mtAt(M,1.6,()=>{const t=mtSay('v_h4','Señor del traje','¿Oyes tu nombre? No contestes. Nunca contestes.');mtAt(M,t,()=>mtRule(4,'Si la bocina dice tu nombre 🔊, NO toques "Contestar"'))})}
 else if(r===3){d.doorOpen=true;d.bT=-1e9;M.W.mus=null;M.W.amb=[R==='A'?'viento':'foco',.45];M.boss=0;
  if(R==='A'){mtTitle('…','Alguien camina detrás de ti');mtAt(M,1.4,()=>mtSfx('pasos',1));mtAt(M,4.6,()=>mtScare('doble',1.3,()=>{addEnemy('mt_doble',W/2,240,1);d.doorOpen=false;d.bT=d.t;M.boss=1;msg('👤 JEFE: Tu doble');M.W.mus=['musica_persecucion',.6]}))}
  else{M.npc.hom={x:W/2,y:220,f:0};mtTitle('CABINA','La última estación');mtAt(M,1.8,()=>{const t=mtSay('v_h5','Señor del traje','Ya llegamos… a tu estación.');mtAt(M,t+.3,()=>mtScare('cond',1.4,()=>{M.npc.hom=null;addEnemy('mt_conductor',W/2,230,1);d.doorOpen=false;d.bT=d.t;M.boss=1;msg('🚇 JEFE: El Conductor');M.W.mus=['musica_persecucion',.6]}))})}}
 setMusic('dungeon')}}
function mtGo(d){mtFade(()=>{if(DG!==d)return;d.room++;d.p.y=d.AH-110;d.p.x=d.AW/2;d.p.hp=Math.min(d.p.max,d.p.hp+d.p.max*.15);spawnRoom()})}
// la decisión de las puertas (10 s)
function mtChoice(d){const M=d.mt;if(!d.ov||M.ch)return;M.ch=1;const b=document.createElement('div');b.style.cssText='position:absolute;left:0;right:0;bottom:120px;z-index:6;display:flex;flex-direction:column;align-items:center;gap:8px;padding:0 12px';
 b.innerHTML='<div style="font:900 15px Poppins;color:#fff;text-shadow:0 2px 6px #000">🚪 Las puertas se cerrarán en <span id="mt-cd">10</span>…</div><div style="width:min(420px,92%);height:6px;border-radius:3px;background:#222;overflow:hidden"><i id="mt-bar" style="display:block;height:100%;width:100%;background:#ff5a4a;transition:width 1s linear"></i></div>'
  +'<div style="display:flex;gap:8px;width:min(460px,100%)"><button class="btn" id="mt-a" style="flex:1;padding:12px 6px;background:linear-gradient(135deg,#2a3a6a,#1a2340);border:2px solid #8fb0ff;font-size:14px">☂️ A · Bajarme con la señora</button><button class="btn" id="mt-b" style="flex:1;padding:12px 6px;background:linear-gradient(135deg,#3a1a1a,#1a0c0c);border:2px solid #ff8a7a;font-size:14px">🎩 B · Quedarme con el señor</button></div>';
 d.ov.append(b);let left=10,done=0;const cd=b.querySelector('#mt-cd'),bar=b.querySelector('#mt-bar');requestAnimationFrame(()=>bar.style.width='0%');bar.style.transition='width 10s linear';
 const pick=(R,auto)=>{if(done)return;done=1;clearInterval(iv);b.remove();d.mtRoute=R;d.D.boss=R==='A'?'mt_doble':'mt_conductor';M.doors=R==='A'?1:0;
  if(R==='A'){mtSub('','Te bajas. La señora te toma de la muñeca: tiene la mano helada.',3.5);mtAt(M,2.4,()=>mtGo(d))}
  else{if(auto){mtSfx('puertas',.9);M.doors=0;mtSub('','Las puertas se cerraron. Te quedaste.',3)}mtAt(M,auto?2.4:.4,()=>{const t=mtSay('v_h3','Señor del traje','Buena decisión. Siéntate… y cuando se apague la luz, no te muevas.');mtAt(M,t+.4,()=>mtGo(d))})}};
 b.querySelector('#mt-a').onclick=()=>pick('A');b.querySelector('#mt-b').onclick=()=>pick('B');
 const iv=setInterval(()=>{if(DG!==d){clearInterval(iv);return}left--;if(cd)cd.textContent=left;if(left===3)mtSfx('latido',.7);if(left<=0)pick('B',1)},1000)}
// la bocina dice tu nombre (vagón 3)
function mtName(d){if(!d.ov)return;const b=document.createElement('button');b.className='btn';b.style.cssText='position:absolute;left:50%;top:30%;transform:translateX(-50%);z-index:5;background:#2a1a08;border:2px solid #e8c21a;font-size:14.5px;max-width:90%';
 b.textContent='🔊 "Próxima estación… '+(S.name||'tú')+'. '+(S.name||'')+', ¿me oyes?" · Contestar';d.ov.append(b);mtSfx('campana',.8);setTimeout(()=>mtSfx('bocina',.9),900);
 let done=false;b.onclick=()=>{if(done)return;done=true;b.remove();nHurt(.25,'🔊 Contestaste. Ahora saben en qué vagón vas.');for(let i=0;i<2;i++)addEnemy('mt_pasajero',90+Math.random()*(d.AW-180),140,1.2,0)};
 setTimeout(()=>{if(!done){done=true;b.remove();if(DG===d){const g=earn(30);if(g)dmgNum(d.p.x,d.p.y-60,'+'+g+' 🪙 (no contestaste)','#5fe0b5')}}},3600)}
function mtLights(d,dt,hurt){const M=d.mt,p=d.p;M.lt-=dt;if(M.lt<=0&&!M.lo&&!M.fl){M.fl=1;let n=0;mtSfx('foco',.7);const iv=setInterval(()=>{if(DG!==d){clearInterval(iv);return}d.flick=.12;if(++n>=3){clearInterval(iv);M.fl=0;M.lo=2.8;d.blk=2.8;M.nlo=(M.nlo||0)+1;mtSfx('cruje',.8);M.W.hb=['latido',.8];msg('💡 Se fue la luz… NO te muevas')}},420)}
 if(M.lo>0){M.lo-=dt;d.blk=Math.max(d.blk||0,.1);if(p.mov||p.dash>0){M.lm=(M.lm||0)+dt;if(M.lm>.3){M.lm=0;nHurt(hurt||.07,'💡 Te moviste…');const a=p.face+Math.PI;addEnemy('mt_pasajero',Math.max(60,Math.min(d.AW-60,p.x+Math.cos(a)*120)),Math.max(90,Math.min(d.AH-60,p.y+Math.sin(a)*120)),1.1,0)}}
  if(M.lo<=0){M.lo=0;M.lt=8+Math.random()*4;M.lm=0;M.W.hb=null;if(M.nlo===2&&d.room===1&&!M.scared){M.scared=1;const a=p.face;addEnemy('mt_pasajero',Math.max(60,Math.min(d.AW-60,p.x+Math.cos(a)*70)),Math.max(90,Math.min(d.AH-60,p.y+Math.sin(a)*70)),1.1,0);mtJump('pas')}}}}
function mtTrains(d,dt){const M=d.mt,p=d.p;if(p.dash>0&&!M.wd){M.dn=(M.dn||0)+1;mtSfx('pasos',.7);if(M.dn>=2){M.dn=0;const a=p.face+Math.PI;addEnemy('mt_sombra',Math.max(60,Math.min(d.AW-60,p.x+Math.cos(a)*160)),Math.max(90,Math.min(d.AH-60,p.y+Math.sin(a)*160)),1.3,0);msg('🏃 Te oyeron correr…');mtSfx('susurros',1)}}M.wd=p.dash>0;
 const B=d.en.find(e=>EN[e.k]&&EN[e.k].boss&&e.hp>0);M.tr-=dt*(B&&B.hp<B.max*.5?1.5:1);if(M.tr<=0&&!M.trn){M.tr=11+Math.random()*4;M.trn={x:d.AW*(Math.random()<.5?.38:.62),w:150,on:M.t+2.2,end:M.t+2.8,hit:0};msg('🚆 ¡Viene el tren! Quítate de la vía');mtSfx('tren',1.1,{off:.2})}
 const T=M.trn;if(T){if(!T.hit&&M.t>=T.on){T.hit=1;d.shake=18;if(Math.abs(p.x-T.x)<T.w/2+12)nHurt(.3,'🚆 El tren te pasó encima…');d.en.forEach(e=>{if(!EN[e.k].boss&&Math.abs(e.x-T.x)<T.w/2)e.hp-=e.max*.5})}if(M.t>T.end)M.trn=null}}
function metroTick(dt){const d=DG,p=d.p,M=d.mt;if(!M)return;M.lpT=(M.lpT||0)-dt;if(M.lpT<=0){M.lpT=.25;try{mtLoops(M.W)}catch(_){}}if(d.state!=='play')return;M.t+=dt;
 if(M.q.length){const due=M.q.filter(x=>x.t<=M.t);if(due.length){M.q=M.q.filter(x=>x.t>M.t);due.forEach(x=>{try{x.fn()}catch(e){console.error(e)}})}}
 const r=d.room,R=d.mtRoute,W=d.AW;Object.values(M.npc).forEach(n=>{if(n)n.f=Math.atan2(p.x-n.x,p.y-n.y)});
 // sonidos sueltos
 M.amb2=(M.amb2===undefined?6:M.amb2)-dt;if(M.amb2<=0){M.amb2=7+Math.random()*7;const q=Math.random();if(q<.4)mtSfx('cruje',.5);else if(q<.6)mtSfx('pasos',.35);else if(q<.8)mtSfx('susurros',.5);else mtSfx('bocina',.25)}
 // sala 1: el vagón y la decisión
 if(r===0){if(p.y<150)p.y=150;
  if(M.st===1&&mtNear(p,M.npc.sen)){M.st=2;mtObj('Escucha a la señora…');const t=mtSay('v_s1','Señora del paraguas','Despertaste… No hagas ruido. Este tren no para donde tú crees.');mtAt(M,t+.2,()=>{const t2=mtSay('v_s3','Señora del paraguas','No mires al que trae tu chamarra. Si lo miras… se voltea.');mtAt(M,t2,()=>{M.st=3;mtObj('Ahora habla con el señor del traje 🎩')})})}
  if(M.st===3&&mtNear(p,M.npc.hom)){M.st=4;mtObj('Escucha al señor…');const t=mtSay('v_h1','Señor del traje','Cuando se abran las puertas… no te bajes.');
   mtAt(M,t+.6,()=>{mtSfx('frenos',1);d.shake=14;d.flick=.4;mtObj('El tren está frenando…')});
   mtAt(M,t+3.4,()=>{mtSfx('campana',.9);M.sign=1;mtSub('Bocina','Próxima estación… '+(S.name||'tú')+'.',3.2);mtAt(M,1.2,()=>mtSfx('bocina',.8))});
   mtAt(M,t+6.2,()=>{mtSfx('puertas',1);M.doors=1;mtObj('Se abrieron las puertas. ¿Te bajas o te quedas?')});
   mtAt(M,t+7.6,()=>{const a=mtSay('v_s2','Señora del paraguas','Él no es pasajero. Él maneja este tren… Bájate conmigo.');mtAt(M,a+.2,()=>{const b=mtSay('v_h2','Señor del traje','El último que se bajó… sigue esperando el tren de regreso.');mtAt(M,b+.1,()=>{mtObj('Decide: A o B');mtChoice(d)})})})}
  return}
 // objetivo con lo que falta
 M.ot=(M.ot||0)-dt;if(M.ot<=0){M.ot=.5;const n=d.en.filter(e=>e.hp>0).length;if(r<3)mtObj(n?(R==='A'&&r===1?'Cruza el andén · quedan '+n+' 👁️ · no mires al de tu chamarra':R==='A'?'Sigue la vía · quedan '+n+' · no corras':r===1?'Atraviesa el vagón 7 · quedan '+n+' · quieto cuando se apague la luz':'Atraviesa el vagón 3 · quedan '+n+' · no contestes'):'Sube por la puerta de arriba ⬆️');
  else mtObj(M.boss?(n?(R==='A'?'Derrota a TU DOBLE · no te pares en la vía':'Derrota a EL CONDUCTOR · quieto cuando se apague la luz'):'…'):'…')}
 // ruta A
 if(R==='A'&&r===1&&M.fig&&!M.figGone){const dx=M.fig.x-p.x,dy=M.fig.y-p.y,dist=Math.hypot(dx,dy);if(dist<420&&mtAng(Math.atan2(dy,dx),p.face)<.38&&!(d.blk>0)){M.look+=dt;if(M.look>.35&&!M.warn){M.warn=1;msg('👤 No lo mires…');mtSfx('susurros',1)}}else M.look=Math.max(0,M.look-dt*.5);
  if(M.look>1.5){M.figGone=1;const f=M.fig;mtJump('ch');addEnemy('mt_chamarra',f.x,f.y,1.2,0);nHurt(.1,'👤 Se dio la vuelta. Tenía tu cara.')}}
 if(R==='A'&&r>=2)mtTrains(d,dt);
 if(R==='A'&&r===3&&M.boss===1){const B=d.en.find(e=>e.k==='mt_doble'&&e.hp>0);if(B&&B.hp<B.max*.5&&!M.half){M.half=1;mtSub('Tu doble','Yo me quedo con tu boleto. Tú te quedas aquí abajo.',4);mtSfx('susurros',1)}}
 // ruta B
 if(R==='B'&&(r===1||r===3))mtLights(d,dt,r===3?.09:.07);
 if(R==='B'&&r===2){M.nt-=dt;if(M.nt<=0){M.nt=12+Math.random()*5;mtName(d)}}
 if(R==='B'&&r===3&&M.boss===1){const B=d.en.find(e=>e.k==='mt_conductor'&&e.hp>0);if(B&&B.hp<B.max*.5&&!M.half){M.half=1;mtSay('v_h6','El Conductor','Nadie… se baja… de mi tren.');for(let i=0;i<2;i++)addEnemy('mt_pasajero',120+Math.random()*(W-240),160,1.3,0)}}}
{const _xpM=xPre;xPre=function(dt){const r=_xpM(dt);try{if(DG&&DG.D.metro)metroTick(dt)}catch(e){console.error('metro',e)}return r}}
// la música del juego se calla en el metro (suena la de ElevenLabs)
{const _mtM=musTick;musTick=function(){const d=DG;if(d&&d.D&&d.D.metro&&d.state==='play'){try{ambSet('')}catch(_){}return}if(MTA.src.mus||MTA.src.amb||MTA.src.hb)mtStopAll();return _mtM.apply(this,arguments)}}
// luz de lámparas (2D)
function mtLamps(d){const W=d.AW,R=d.mtRoute,r=d.room;if(R==='A'&&r===1)return[[W*.3,420,210],[W*.7,620,210],[W/2,250,150]];if(R==='A'&&r>=2)return[[60,200,120],[W-60,520,120]];return r===0?[[W/2,250,230],[W/2,620,230],[W*.24,470,200],[W*.76,560,200]]:[[W/2,250,230],[W/2,620,230]]}
{const _ddM=darkDraw;darkDraw=function(g){const d=DG;if(!d||!d.D.metro)return _ddM.apply(this,arguments);const on=!(d.blk>0)&&!(d.flick>0);if(!on)return _ddM.apply(this,arguments);
 const sv=d.fx;const extra=mtLamps(d).map(([x,y,r])=>({x,y,ring:1,_l:r}));const M=d.mt;if(M)Object.values(M.npc).forEach(n=>{if(n)extra.push({x:n.x,y:n.y,ring:1,_l:90})});d.fx=sv.concat(extra);try{return _ddM.apply(this,arguments)}finally{d.fx=sv}}}
// piso: anillos para saber con quién hablar, NPC en 2D, letrero y el tren (en 3D solo lo que va pegado al piso)
{const _btM=bossTelDraw;bossTelDraw=function(g,fl){const r=_btM.apply(this,arguments);try{const d=DG;if(!fl||!d||!d.D.metro||!d.mt)return r;const M=d.mt,t=d.t,W=d.AW;
 const ring=(o,c)=>{g.save();g.strokeStyle=c;g.lineWidth=3;g.globalAlpha=.55+.4*Math.sin(t*5);g.beginPath();g.ellipse(o.x,o.y+18,46,18,0,0,7);g.stroke();g.restore()};
 if(d.room===0){if(M.st===1&&M.npc.sen)ring(M.npc.sen,'#ffd23a');if(M.st===3&&M.npc.hom)ring(M.npc.hom,'#ffd23a')}
 if(!MT3G){if(M.npc.sen)mtSen(g,M.npc.sen.x,M.npc.sen.y,t);if(M.npc.hom)mtHom(g,M.npc.hom.x,M.npc.hom.y,t);if(M.fig&&!M.figGone){g.save();g.translate(M.fig.x,M.fig.y);g.scale(1.4,1.4);MONX.mt_chamarra(g,'#000','#111',t);g.restore()}
  if(d.room===0&&M.sign){g.save();g.fillStyle='#0b0d10';g.fillRect(W/2-170,60,340,40);g.strokeStyle='#e8c21a';g.lineWidth=2;g.strokeRect(W/2-170,60,340,40);g.font='bold 15px monospace';g.textAlign='center';g.fillStyle=Math.random()<.2?'#ff3a2a':'#ffd23a';g.fillText('PRÓXIMA ESTACIÓN: '+String(S.name||'TÚ').toUpperCase(),W/2,85);g.restore()}
  if(d.room===0&&M.doors){g.save();g.fillStyle='rgba(255,220,160,.35)';g.fillRect(0,430,26,120);g.restore()}}
 if(M.trn){const T=M.trn,a=Math.max(0,Math.min(1,1-(T.on-M.t)/2.2));g.save();g.fillStyle='rgba(255,240,170,'+(.1+.3*a)+')';g.fillRect(T.x-T.w/2,0,T.w,d.AH);g.strokeStyle='rgba(255,220,90,'+(.5+.5*a)+')';g.lineWidth=3;g.setLineDash([14,10]);g.strokeRect(T.x-T.w/2,2,T.w,d.AH-4);g.setLineDash([]);
  if(!MT3G&&M.t>=T.on-.15){const k=Math.min(1,(M.t-T.on+.15)/.6);g.fillStyle='#8a9098';g.fillRect(T.x-T.w/2+8,-d.AH+k*d.AH*2.2,T.w-16,d.AH);g.fillStyle='#ffe6a0';for(let y=0;y<d.AH;y+=60)g.fillRect(T.x-T.w/2+14,-d.AH+k*d.AH*2.2+y+12,T.w-28,22)}g.restore()}}catch(_){}return r}}

/* ---------------- 3D: modelos ---------------- */
function mtMod(h,H,fn,fl){const f=e=>{const T=T3,g=new T.Group(),b=new T.Group();g.add(b);fn(g3Kit(b),b);return {g,b,s:H/h,h,fl}};return f}
// persona redonda (como tu personaje): o={coat,legs,skin,hair,fem,eyes,hat,tie,grin,hood,paper,umb,tall}
function mtPerson(K,b,o){const T=T3,M=g3Mats(),tl=o.tall||1;
 for(const s of[-1,1]){K.cp(.1,.32,o.legs||'#22252b',.13*s,.34,0,.05);K.sp(.12,'#1a1a20',.13*s,.12,.06,[1,.6,1.3],0)}
 if(o.fem)K.cn(.44,.7,o.coat,0,.66,0,.04,0,16);
 K.cp(.29,.36*tl,o.coat,0,1.0+(tl-1)*.18,0,.05);
 const sy=1.1+(tl-1)*.3;for(const s of[-1,1])K.cp(.085,.42*tl,o.coat,.36*s,sy-.1,0,.05,[0,0,.18*s]);for(const s of[-1,1])K.sp(.09,o.skin,.42*s,sy-.42*tl,0,0,0);
 const hy=1.62+(tl-1)*.55;K.sp(.4,o.skin,0,hy,0,0,.05);
 if(o.hair)K.sp(.42,o.hair,0,hy+.08,-.06,[1,.85,1],.04);
 if(o.bun)K.sp(.17,o.hair,0,hy+.36,-.2,0,.04);
 const ez=.37,ey=hy;const E=o.eyes||'n';for(const s of[-1,1]){const x=.15*s;
  if(E==='n')K.eye(x,ey,ez,.07);else if(E==='closed')K.bx(.13,.025,.02,'#2a2020',x,ey,ez+.02,0);else if(E==='black'){K.sp(.1,'#000000',x,ey,ez-.02,[1,1.35,.6],0);K.sp(.022,'!#ffffff',x,ey+.02,ez+.04,0,0)}else if(E==='glow')K.sp(.06,'!#e8f0ff',x,ey,ez,0,0)}
 if(o.grin){const pts=[];for(let i=0;i<=8;i++){const a=-1+i/4;pts.push([a*.25,hy-.16-(1-a*a)*.08,.37-Math.abs(a)*.08])}K.tb(pts,.03,'#1a0006');for(let i=1;i<8;i++){const a=-1+i/4;K.sp(.025,'#e6dcc4',a*.24,hy-.15-(1-a*a)*.07,.38-Math.abs(a)*.08,0,0)}}
 if(o.hat==='fedora'){K.cy(.5,.5,.04,'#16161b',0,hy+.34,0,.04);K.cy(.28,.32,.3,'#16161b',0,hy+.5,0,.04);K.cy(.325,.325,.05,'#5a1a22',0,hy+.4,0,0)}
 if(o.hat==='cap'){K.cy(.38,.36,.24,'#1a2a44',0,hy+.4,0,.04);K.cy(.33,.33,.04,'#0c1424',0,hy+.28,.2,0);K.sp(.06,'!#d8b25a',0,hy+.44,.36,0,0)}
 if(o.hood)K.sp(.45,o.coat,0,hy+.02,-.12,[1.05,1.05,1],.04);
 if(o.tie){K.bx(.16,.14,.02,'#f2f2f2',0,1.3+(tl-1)*.3,.27,0,[.25,0,0]);K.bx(.07,.36,.02,'#a8102a',0,1.12+(tl-1)*.3,.29,0,[.2,0,0])}
 if(o.zip)K.bx(.03,.55*tl,.02,'#ffc94d',0,1.02+(tl-1)*.2,.29,0,[.12,0,0]);
 if(o.paper)K.bx(.62,.46,.03,'#e9e3d2',0,1.15,.36,0,[.2,0,.06]);
 if(o.umb){K.cy(.015,.015,1.5,'#222222',.48,1.0,.05,0);K.cn(.62,.32,'#2a3a6a',.48,1.85,.05,.04,0,10);K.tb([[.48,.28,.05],[.48,.2,.12],[.42,.22,.16]],.025,'#222222')}
 if(o.lantern){K.cy(.1,.1,.22,'#3a2a1a',-.5,.7,.15,.03);K.sp(.09,'!#ffe6a0',-.5,.7,.15,0,0)}}
Object.assign(G3MOD,{
 mt_sombra:mtMod(2.6,1.9,(K)=>{const c='#0b0c10';K.cp(.36,1.0,c,0,1.25,0,.03);K.cn(.42,.7,c,0,.45,0,0,[Math.PI,0,0],12);K.sp(.3,c,0,2.2,.02,[1,1.15,1],.03);for(const s of[-1,1]){K.sp(.045,'!#e8f0ff',.11*s,2.22,.27,0,0);K.tb([[.3*s,1.7,0],[.6*s,1.1,.15],[.66*s,.35,.25],[.55*s,.05,.3]],.05,c)}},'fly'),
 mt_pasajero:mtMod(2.05,1.65,(K)=>mtPerson(K,null,{coat:'#4a525e',legs:'#262a31',skin:'#c9c2b4',eyes:'closed',hat:'fedora',paper:1})),
 mt_chamarra:mtMod(2.05,1.7,(K)=>{const L=mtLook();mtPerson(K,null,{coat:L.sh,legs:L.pa,skin:L.sk,hair:L.hc,eyes:'black',grin:1,zip:1,hood:1})}),
 mt_doble:mtMod(2.05,2.15,(K)=>{const L=mtLook();mtPerson(K,null,{coat:L.sh,legs:L.pa,skin:shade(L.sk,.85),hair:L.hc,eyes:'black',grin:1,zip:1});K.cp(.07,.6,shade(L.sk,.8),.55,.9,.1,.04,[0,0,.4]);K.cp(.07,.6,shade(L.sk,.8),-.55,.9,.1,.04,[0,0,-.4])}),
 mt_conductor:mtMod(2.85,2.9,(K)=>{mtPerson(K,null,{coat:'#1c2430',legs:'#0e1218',skin:'#cfc6b8',eyes:'black',grin:1,hat:'cap',tall:1.45,lantern:1});for(let i=0;i<4;i++)for(const s of[-1,1])K.sp(.035,'!#c8a24a',.1*s,1.45-i*.16,.3,0,0)})});

/* ---------------- 3D: escenarios ---------------- */
function mtSignTex(txt,col){const T=T3,c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#07090c';g.fillRect(0,0,512,64);g.font='bold 30px monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col||'#ffd23a';g.shadowColor=g.fillStyle;g.shadowBlur=10;g.fillText(txt,256,34);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function mtBuild3D(d,key){const T=T3,M=g3Mats(),TM=M.TM,W=d.AW,H=d.AH,X=x=>g3X(x),Z=y=>g3Z(y),R=d.mtRoute,r=d.room;
 const root=new T.Group(),st=new T.Group(),dy=new T.Group();root.add(st);root.add(dy);const U={lamps:[],streaks:[],sig:[],npc:{}};
 const add=(geo,c,x,y,z,ol,par,rot)=>{const m=g3Mesh(geo,typeof c==='string'?TM(c):c,x,y,z,ol||0,par||st);if(rot)m.rotation.set(rot[0]||0,rot[1]||0,rot[2]||0);return m};
 const glow=(c,x,z,sz,y)=>{const m=new T.Mesh(new T.PlaneGeometry(sz,sz),M.gm(c));m.rotation.x=-Math.PI/2;m.position.set(x,y||.03,z);dy.add(m);return m};
 const ZL=H/60,XW=W/60,typ=r===0||R==='B'?(R==='B'&&r===3?'cab':R==='B'&&r===2?'v3':'vag'):(r===1?'and':'tun');
 if(typ==='vag'||typ==='v3'||typ==='cab'){const seat=typ==='v3'?'#6a4a3a':'#c0562a',seat2=typ==='v3'?'#4a3a3a':'#2c5aa0',lc=typ==='cab'?'#ff5a4a':'#dfe8ff';
  for(const s of[-1,1]){const xw=s<0?X(6):X(W-6),xin=xw-s*.75;
   add(new T.BoxGeometry(.14,1.0,ZL),'#3a4150',xw,.5,ZL/2,.02);add(new T.BoxGeometry(.14,.4,ZL),'#3a4150',xw,2.3,ZL/2,.02);
   add(new T.BoxGeometry(.05,1.1,ZL),M.bm('#06080c'),xw+s*.03,1.55,ZL/2);
   for(let z=.4;z<ZL;z+=1.6)add(new T.BoxGeometry(.18,1.1,.16),'#2a303a',xw,1.55,z);
   for(let y=70;y<H-40;y+=78){const z=Z(y+30),c=((y/78)|0)%2?seat:seat2;add(new T.CapsuleGeometry(.2,.62,4,10),c,xin,.45,z,.04,st,[Math.PI/2,0,0]);add(new T.CapsuleGeometry(.13,.62,4,10),c,xw-s*.35,.82,z,.04,st,[Math.PI/2,0,s*.25]);add(new T.CylinderGeometry(.04,.04,.4,6),'#20232a',xin,.2,z)}
   add(new T.CylinderGeometry(.035,.035,ZL,8),'#c9ced6',xin+s*.05,2.0,ZL/2,0,st,[Math.PI/2,0,0]);for(let z=.5;z<ZL;z+=.9){add(new T.CylinderGeometry(.012,.012,.25,5),'#20232a',xin+s*.05,1.86,z);add(new T.TorusGeometry(.07,.016,6,12),'#e8e0d0',xin+s*.05,1.68,z,0,st,[0,Math.PI/2,0])}
   const lamp=add(new T.BoxGeometry(.12,.06,ZL*.92),M.bm(lc),xw-s*.2,2.45,ZL/2,0,dy);U.lamps.push(lamp);for(let z=1.6;z<ZL;z+=3.2)U.lamps.push(glow(lc,xin-s*.6,z,3.4));
   for(let i=0;i<4;i++){const m=new T.Mesh(new T.BoxGeometry(.02,.05,.9),M.bm('#9fb6d8'));m.position.set(xw+s*.06,1.2+Math.random()*.7,Math.random()*ZL);dy.add(m);U.streaks.push(m)}}
  for(let y=140;y<H-60;y+=230){add(new T.CylinderGeometry(.05,.05,2.55,10),'#c9ced6',0,1.27,Z(y),.03);add(new T.CylinderGeometry(.16,.16,.04,14),'#8a8f98',0,.02,Z(y))}
  // pared del fondo con puerta, letrero y reloj
  add(new T.BoxGeometry(XW,2.6,.15),typ==='cab'?'#2a1e22':'#2a303a',0,1.3,Z(26),.02);add(new T.BoxGeometry(1.3,2.1,.08),'#1a1d24',0,1.05,Z(30),.03);add(new T.BoxGeometry(.7,.6,.03),M.bm(typ==='cab'?'#200606':'#05070a'),0,1.45,Z(33));
  if(typ==='cab'){add(new T.BoxGeometry(XW*.8,.9,.05),M.bm('#030406'),0,1.6,Z(28));U.lamps.push(glow('#ffe6a0',0,Z(60),2.6,1.6));add(new T.CapsuleGeometry(.4,1.6,4,10),'#2a2e36',0,.6,Z(90),.04,st,[0,0,Math.PI/2]);for(let i=0;i<6;i++)add(new T.SphereGeometry(.06,8,6),M.bm(['#ff3a2a','#5fe0b5','#ffd23a'][i%3]),-.9+i*.36,.95,Z(84))}
  if(typ==='v3'){const gc=document.createElement('canvas');gc.width=512;gc.height=128;const gg=gc.getContext('2d');gg.font='bold 64px Poppins,sans-serif';gg.fillStyle='rgba(170,20,30,.9)';gg.textAlign='center';gg.fillText('NO CONTESTES',256,84);const tx=new T.CanvasTexture(gc);tx.colorSpace=T.SRGBColorSpace;const pl=new T.Mesh(new T.PlaneGeometry(3,.75),new T.MeshBasicMaterial({map:tx,transparent:true}));pl.position.set(X(W-6)-.1,1.6,Z(H*.45));pl.rotation.y=-Math.PI/2;dy.add(pl)}
  const sg=new T.Mesh(new T.PlaneGeometry(3.4,.42),new T.MeshBasicMaterial({map:mtSignTex(typ==='cab'?'FUERA DE SERVICIO':'02:47')}));sg.position.set(0,2.35,Z(26)+.09);dy.add(sg);U.sign=sg;U.signT='';
  // puerta lateral (vagón 5): se abre en la estación
  if(r===0){const dz=Z(490);U.dl=add(new T.BoxGeometry(.1,2.0,.7),'#5a6270',X(6)+.08,1.0,dz-.35,.02,dy);U.dr=add(new T.BoxGeometry(.1,2.0,.7),'#5a6270',X(6)+.08,1.0,dz+.35,.02,dy);U.dz=dz;U.dglow=glow('#ffd9a0',X(6)+1.2,dz,3.2);U.dglow.visible=false}}
 else if(typ==='and'){add(new T.BoxGeometry(XW,3.2,.2),'#1c1f25',0,1.6,Z(-4),.02);for(let i=0;i<5;i++)add(new T.BoxGeometry(1.1,.75,.03),['#6a4a3a','#3a4a5a','#5a3a4a'][i%3],-XW/2+1.6+i*2.7,1.7,Z(-4)+.12);
  for(const z of[Z(65),Z(123)])add(new T.CylinderGeometry(.04,.04,XW,8),'#8a8f98',0,.05,z,0,st,[0,0,Math.PI/2]);
  add(new T.BoxGeometry(XW,.06,.2),'#e8c21a',0,.03,Z(184));
  for(const x of[W*.18,W*.5,W*.82]){add(new T.CylinderGeometry(.32,.34,2.9,18),'#59606c',X(x),1.45,Z(322),.03);add(new T.CylinderGeometry(.42,.44,.22,18),'#2e323a',X(x),.11,Z(322),.03);add(new T.CylinderGeometry(.42,.38,.18,18),'#2e323a',X(x),2.9,Z(322),.03)}
  for(const x of[W*.32,W*.68]){add(new T.CapsuleGeometry(.15,1.3,4,10),'#5a3a28',X(x),.5,Z(529),.04,st,[0,0,Math.PI/2]);add(new T.CapsuleGeometry(.1,1.3,4,10),'#5a3a28',X(x),.85,Z(529)-.2,.04,st,[0,0,Math.PI/2]);for(const s of[-1,1])add(new T.CylinderGeometry(.04,.04,.45,6),'#1a1410',X(x)+s*.6,.22,Z(529))}
  const sg=new T.Mesh(new T.PlaneGeometry(3.6,.5),new T.MeshBasicMaterial({map:mtSignTex('ESTACIÓN: '+String(S.name||'TÚ').toUpperCase(),'#e9e3d2')}));sg.position.set(X(W*.5),2.4,Z(322)+.36);dy.add(sg);U.sign=sg;U.signT='x';
  for(const [x,y] of[[W*.3,420],[W*.7,620],[W/2,250]]){add(new T.ConeGeometry(.3,.25,12,1,true),M.bm('#22252b'),X(x),2.8,Z(y));add(new T.CylinderGeometry(.01,.01,.6,4),'#111111',X(x),3.2,Z(y));const bl=add(new T.SphereGeometry(.1,8,6),M.bm('#ffe6b0'),X(x),2.7,Z(y),0,dy);U.lamps.push(bl);U.lamps.push(glow('#ffe6b0',X(x),Z(y),4.2))}
  const pd=new T.Mesh(new T.CircleGeometry(.7,20),new T.MeshBasicMaterial({color:'#1a2836',transparent:true,opacity:.55}));pd.rotation.x=-Math.PI/2;pd.scale.set(1,.35,1);pd.position.set(X(W*.22),.025,Z(640));dy.add(pd)}
 else{const RR=5.8,c0=XW/2-RR+.45;
  for(const s of[-1,1]){const wall=new T.Mesh(new T.CylinderGeometry(RR,RR,ZL+4,24,1,true,s>0?Math.PI*.472:Math.PI*1.278,Math.PI*.25),new T.MeshToonMaterial({color:'#2e2721',gradientMap:M.grad,side:T.DoubleSide}));wall.rotation.x=Math.PI/2;wall.position.set(s*c0,0,ZL/2);dy.add(wall);
   for(let z=.5;z<ZL;z+=3.5){const rib=new T.Mesh(new T.TorusGeometry(RR-.06,.1,6,14,Math.PI*.25),TM('#3e342b'));rib.position.set(s*c0,0,z);rib.rotation.z=s>0?-Math.PI*.028:Math.PI*.778;dy.add(rib)}
   add(new T.CylinderGeometry(.05,.05,ZL+4,6),'#0a0a0a',s*(XW/2+.2),1.5,ZL/2,0,st,[Math.PI/2,0,0]);add(new T.CylinderGeometry(.035,.035,ZL+4,6),'#0a0a0a',s*(XW/2+.1),1.8,ZL/2,0,st,[Math.PI/2,0,0]);
   for(let z=2;z<ZL;z+=5){add(new T.BoxGeometry(.2,.5,.2),'#1a1a1a',s*(XW/2+.25),1.0,z,.02);const L=add(new T.SphereGeometry(.08,8,6),M.bm('#ff2a1a'),s*(XW/2+.12),1.1,z,0,dy);U.sig.push(L);U.sig.push(glow('#ff2a1a',s*(XW/2-.6),z,2.4))}}
  for(const x of[W*.38,W*.62])for(const o of[-.45,.45])add(new T.CylinderGeometry(.05,.05,ZL,8),'#8a8f98',X(x)+o,.06,ZL/2,0,st,[Math.PI/2,0,0]);
  // el tren (escondido hasta que pasa)
  const tr=new T.Group();const bd=TM('#8a9098');g3Mesh(new T.BoxGeometry(2.2,2.2,12),bd,0,1.25,0,.02,tr);g3Mesh(new T.SphereGeometry(1.1,16,10),bd,0,1.25,-6,.02,tr).scale.set(1,1,.45);
  for(const s of[-1,1])for(let z=-5;z<6;z+=1.4)g3Mesh(new T.BoxGeometry(.03,.5,.9),M.bm('#ffe6a0'),s*1.11,1.55,z,0,tr);for(const s of[-1,1])g3Mesh(new T.SphereGeometry(.16,10,8),M.bm('#ffffff'),s*.6,.8,-6.45,0,tr);
  const hg=new T.Mesh(new T.PlaneGeometry(5,5),M.gm('#fff1c0'));hg.position.set(0,1,-7);tr.add(hg);tr.visible=false;dy.add(tr);U.train=tr;U.trainGlow=glow('#fff1c0',0,.5,4);U.trainGlow.visible=false}
 // gente (sus figuras de pie)
 const mk=(o,H)=>{const g=new T.Group(),b=new T.Group();g.add(b);mtPerson(g3Kit(b),b,o);g3Bake(b);g.scale.setScalar(H/2.05);dy.add(g);return g};
 U.npc.sen=mk({coat:'#6a4a6a',legs:'#2a2228',skin:'#e0c8b8',hair:'#b8b8c0',bun:1,fem:1,umb:1},1.6);
 U.npc.hom=mk({coat:'#3e3e4a',legs:'#1e1e26',skin:'#d9ccb8',hat:'fedora',tie:1,eyes:'n'},1.72);
 if(R==='A'&&r===1){const L=mtLook();U.npc.fig=mk({coat:L.sh,legs:L.pa,skin:L.sk,hair:L.hc,zip:1,hood:1,eyes:'black'},1.7)}
 g3Bake(st);return {root,U}}
function mtFrame3D(d){const T=T3,M=d.mt;if(!M)return;const key=d.room+'|'+(d.mtRoute||'');if(G3.mtK!==key){if(G3.mtB){G3.S.remove(G3.mtB.root);G3.mtB.root.traverse(o=>{if(o.geometry&&!o.geometry.__keep)o.geometry.dispose();const m=o.material;if(m&&!m.__keep){if(m.map)m.map.dispose();m.dispose()}})}G3.mtB=mtBuild3D(d,key);G3.S.add(G3.mtB.root);G3.mtK=key}
 const U=G3.mtB.U,t=d.t,off=(d.blk>0||d.flick>0),X=x=>g3X(x),Z=y=>g3Z(y);
 if(!G3.mtLi){G3.mtLi=[];G3.S.traverse(o=>{if(o.isHemisphereLight||o.isDirectionalLight)G3.mtLi.push([o,o.intensity])})}G3.mtLi.forEach(([o,i])=>{o.intensity=off?i*.12:i});
 U.lamps.forEach((l,i)=>{l.visible=!off&&!(i===3&&Math.sin(t*23)>.7)});U.sig.forEach(l=>l.visible=Math.sin(t*3)>-.3);
 U.streaks.forEach((m,i)=>{m.position.z+=(.35+.05*(i%3));if(m.position.z>g3Z(d.AH)+1){m.position.z=-1;m.position.y=1.2+Math.random()*.7}});
 if(U.sign&&U.signT!=='x'){const want=M.sign?('PRÓXIMA: '+String(S.name||'TÚ').toUpperCase()):(U.sign.userData.cab?'':'02:47');const gl=M.sign&&Math.random()<.04;const txt=gl?want.split('').map(c=>Math.random()<.4?String.fromCharCode(33+Math.random()*60|0):c).join(''):want;if((M.sign||gl)&&txt!==U.signT&&(gl||U.signT.indexOf('PRÓX')<0)){const old=U.sign.material.map;U.sign.material.map=mtSignTex(txt,gl?'#ff3a2a':'#ffd23a');U.sign.material.needsUpdate=true;old&&old.dispose();U.signT=txt}}
 if(U.dl){const k=M.doors?Math.min(1,(U.dk||0)+.04):Math.max(0,(U.dk||0)-.04);U.dk=k;U.dl.position.z=U.dz-.35-k*.65;U.dr.position.z=U.dz+.35+k*.65;U.dglow.visible=k>.2}
 for(const k of['sen','hom','fig']){const o=U.npc[k];if(!o)continue;const n=k==='fig'?(M.fig&&!M.figGone?M.fig:null):M.npc[k];o.visible=!!n;if(!n)continue;o.position.set(X(n.x),0,Z(n.y));const f=k==='fig'?Math.atan2(n.x-d.p.x,n.y-d.p.y):n.f;o.rotation.y+=(((f-o.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI)*.15;o.children[0].scale.y=1+Math.sin(t*2+(k==='hom'?1:0))*.015}
 if(U.train){const T2=M.trn;if(T2){const k=(M.t-(T2.on-.35))/.75;U.trainGlow.visible=k<0;if(k<0){const a=Math.max(0,1+(M.t-T2.on)/2.2);U.trainGlow.position.set(X(T2.x),.05,.6);U.trainGlow.scale.setScalar(.4+a*1.2)}U.train.visible=k>=0&&k<=1;if(U.train.visible){U.train.position.set(X(T2.x),0,-8+k*(g3Z(d.AH)+18))}}else{U.train.visible=false;U.trainGlow.visible=false}}}
{const _gfM=g3Frame;g3Frame=function(d,base){const r=_gfM.apply(this,arguments);try{if(d&&d.D&&d.D.metro&&G3&&G3.d===d&&T3)mtFrame3D(d)}catch(e){console.error('metro 3D',e)}return r}}

/* ---------------- final ---------------- */
{const _erM=endRun;endRun=function(why){const d=DG,met=d&&d.D&&d.D.metro&&why==='win'&&d.state==='play',R=d&&d.mtRoute;try{if(d&&d.D&&d.D.metro){mtStopAll();setTimeout(mtStopAll,900)}}catch(_){}const r=_erM.apply(this,arguments);
 if(met)setTimeout(()=>{try{const first=!arcDone('metro');mtPlay('v_s5',{v:1.15,k:'v'});
  const body=R==='A'?'<p>Despiertas en el andén. El reloj ya no dice 02:47. Dice <b>02:48</b>.</p><p class="soft">La señora del paraguas te dice adiós desde el último vagón… y en la ventana de al lado, alguien con tu chamarra te mira. Sonríe.</p>'
   :'<p>Despiertas en tu asiento. El vagón está vacío. El reloj dice <b>02:48</b>.</p><p class="soft">En el asiento de enfrente hay una gorra de conductor. Todavía está tibia.</p>';
  const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.92);opacity:0;transition:opacity 1.2s';ov.innerHTML=('<div style="max-width:420px;margin:16px;padding:18px;border:2px solid #e8c21a;border-radius:16px;background:#0c0e12;color:#e9e3d2;text-align:center;font-family:Poppins,sans-serif"><div style="font-size:56px">🚇</div><h2>'+(R==='A'?'Te bajaste':'Te quedaste')+'</h2>'+body+'<p><i>«Ya pasó… Mira el reloj. Dos cuarenta y ocho.»</i></p><p class="soft">En tu bolsillo hay un boleto que no compraste: <i>Destino: '+esc(S.name||'tú')+'</i>.</p>'+(first?'<p style="color:var(--mint)">Habla con Hosias para terminar la historia.</p>':'<p class="soft">¿Y si eliges la otra opción?</p>')+'<button class="btn" id="mt-ok" style="width:100%">Salir de la estación</button></div>');document.body.append(ov);requestAnimationFrame(()=>ov.style.opacity='1');const b=ov.querySelector('#mt-ok');if(b)b.onclick=()=>ov.remove()}catch(e){console.error(e)}},2600);return r}}
ARCS.metro={n:'El último metro',ic:'🚇',npc:'hosias',tit:'s_metro',ch:[
 {lvl:20,talk:['¿Viste el video del último metro? Dicen que a las 2:47 todavía pasa un tren por la estación vieja, la que cerraron hace años.','Anoche alguien me dejó esto en la puerta: un boleto… con TU nombre.','Dicen que adentro hay una señora con un paraguas y un señor de traje, y que cada uno te dice lo contrario. Escoge bien… y cumple las reglas.'],
  obj:{t:'boss',d:'metro',txt:'Sobrevive al último metro de las 2:47 (⚔️ Mazmorras → 🚇 El último metro)'},end:['¿Saliste? ¿De verdad saliste?','Te ves… igual. Bueno, casi. ¿Siempre tuviste esa chamarra?','Guarda el boleto. Algo me dice que ese tren va a volver a pasar.'],xp:1600,c:900}]};
ARCK.push('metro');
ACH.push(['s_metro','Último pasajero','Termina la historia El último metro',s=>arcDone('metro'),'🚇 Último pasajero']);
{const _odM=openDungeons;openDungeons=function(){const r=_odM.apply(this,arguments);try{const D=DUNG.find(x=>x.id==='metro'),L=rp().lvl|0;if(D&&SH&&!SH.querySelector('#mt-go')){const x=document.createElement('div');x.innerHTML='<div style="box-sizing:border-box;width:100%;margin:10px 0;padding:12px 14px;border:2px solid #e8c21a;border-radius:14px;background:linear-gradient(135deg,#0c0e12,#1a1d24);text-align:center"><div style="font:800 16px Poppins">🚇 Historia: El último metro</div><div class="soft" style="font-size:12px;margin:2px 0 6px">Nivel 20+ · terror · 2 caminos</div><div class="soft" style="font-size:12.5px">2:47 a.m. Una señora, un señor y una estación con tu nombre. ¿Te bajas o te quedas? 🎧 Juega con audífonos.</div><button class="btn" id="mt-go" style="box-sizing:border-box;width:100%;margin-top:10px;background:linear-gradient(90deg,#3a2a08,#7a5a10)"'+(L<20?' disabled':'')+'>'+(L<20?'🔒 Nivel 20':'🚇 Subir al último metro')+'</button></div>';const dl=SH.querySelector('#dlist');if(dl)dl.before(x);else SH.append(x);const b=x.querySelector('#mt-go');if(L>=20)b.onclick=()=>{mtLoad();close();setTimeout(()=>{try{startRun(D)}catch(_){}},80)}}}catch(_){}return r}}
{const _geM=guideExtra;guideExtra=function(tab,R,lootN){let h=_geM(tab,R,lootN);try{if(tab==='inicio')h+=R('🚇','El último metro (historia de terror, nivel 20+)','Hosias te da un boleto con tu nombre. Entra desde ⚔️ Mazmorras. Despiertas en el vagón 5: habla con la señora del paraguas y con el señor del traje (camina hacia el anillo amarillo). Cuando se abren las puertas tienes 10 segundos para elegir: A) bajarte con la señora (andén, túnel y jefe: Tu doble) o B) quedarte con el señor (vagón 7, vagón 3 y jefe: El Conductor). Arriba siempre ves tu objetivo. Reglas: no mires al de tu chamarra, no corras en el túnel, quítate de la vía cuando viene el tren, quédate quieto cuando se va la luz y no contestes a la bocina. Sueltan 🪙 Fichas del metro y el 🎫 Boleto de las 2:47 para forjar un anillo Legendario. Da el título 🚇 Último pasajero. Juega con audífonos 🎧.')}catch(_){}return h}}
setTimeout(()=>{try{NEWS.unshift(['2026-12-06','🚇 Nueva historia de terror: El último metro',['Basada en el video de @o_nlycrash. Nivel 20+: habla con Hosias o entra desde ⚔️ Mazmorras.','Voces y sonidos nuevos: una señora, un señor, y una estación con tu nombre. ¿Te bajas o te quedas? Cada opción es otro camino y otro jefe.','Juega con audífonos 🎧. Funciona en 2D y en 3D.']])}catch(_){}},40);
