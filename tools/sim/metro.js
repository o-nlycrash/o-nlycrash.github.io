
/* ===================== v290: 🚇 MISIÓN DE HISTORIA «EL ÚLTIMO METRO» (basada en el video de @o_nlycrash) =====================
   Andén → Vagón 7 → Vagón 3 → Túnel. Oscuro, reglas raras, luces que fallan y algo que te sigue.
   Funciona igual en 2D y en 3D (piso pintado + postes, asientos y luces en 3D). */
Object.assign(EN,{
 mt_sombra:{n:'Sombra del andén',hp:150,dmg:18,spd:170,r:20,col:'#141821',xp:30,erratic:1,drop:[['ficha_m',.45]]},
 mt_pasajero:{n:'Pasajero dormido',hp:260,dmg:24,spd:160,r:22,col:'#5a6270',xp:38,still:1,drop:[['ficha_m',.5]]},
 mt_chamarra:{n:'El de tu chamarra',hp:600,dmg:26,spd:120,r:22,col:'#2f4a7a',xp:90,behind:1,drop:[['ficha_m',1]]},
 mt_senor:{n:'El señor que no parpadea',hp:3400,dmg:30,spd:95,r:30,col:'#2a2a30',xp:900,stalk:1,drop:[['ficha_m',3],['gema',1]]},
 mt_conductor:{n:'El Conductor',hp:6400,dmg:36,spd:118,r:56,col:'#1c2430',xp:2400,boss:1,behind:1,summon:'mt_sombra',drop:[['boleto_m',1],['gema',2]]}});
Object.assign(LOOT,{ficha_m:['Ficha del metro',12],boleto_m:['Boleto de las 2:47',240]});Object.assign(LICO,{ficha_m:'🪙',boleto_m:'🎫'});
DUNG.push({id:'metro',n:'🚇 El último metro',lvl:20,en:['mt_sombra','mt_pasajero'],boss:'mt_conductor',floor:['#2a2d33','#30343a'],wall:'#06080b',light:'190,215,255',coins:[14,26],dark:.965,horror:1,metro:1});
// anillo con lo que sueltan ahí
RFORGE.push([{ficha_m:12,boleto_m:1,gema:3},2500,3,'El último metro']);
// ---------- dibujos propios ----------
Object.assign(MONX,{
 mt_sombra(g,c,d,t){const w=Math.sin(t*7)*3;g.fillStyle='rgba(10,12,18,.92)';g.beginPath();g.moveTo(-9,22);g.quadraticCurveTo(-13,-6,-6,-30);g.quadraticCurveTo(0,-38,6,-30);g.quadraticCurveTo(13,-6,9,22);g.closePath();g.fill();
  g.strokeStyle='rgba(10,12,18,.92)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-8,-14);g.quadraticCurveTo(-20,4+w,-16,26+w);g.moveTo(8,-14);g.quadraticCurveTo(20,4-w,16,26-w);g.stroke();
  g.fillStyle='rgba(220,230,255,.85)';g.beginPath();g.arc(-3,-27,1.3,0,7);g.arc(3,-27,1.3,0,7);g.fill()},
 mt_pasajero(g,c,d,t){// pasajero dormido: abrigo, sombrero, periódico tapándole la cara
  g.fillStyle='#262a31';g.fillRect(-12,8,8,16);g.fillRect(4,8,8,16);g.fillStyle=c;g.beginPath();g.moveTo(-15,-14);g.lineTo(15,-14);g.lineTo(13,12);g.lineTo(-13,12);g.closePath();g.fill();
  g.fillStyle='#e9e3d2';g.save();g.rotate(-.08);g.fillRect(-14,-20,28,20);g.fillStyle='#9a9384';for(let i=0;i<5;i++)g.fillRect(-11,-17+i*3.4,i%2?16:22,1.4);g.restore();
  g.fillStyle=d;g.beginPath();g.ellipse(0,-26,13,3.5,0,0,7);g.fill();g.fillRect(-8,-35,16,9);g.fillStyle='#e9e3d2';g.beginPath();g.arc(-15,-8,3.5,0,7);g.arc(15,-8,3.5,0,7);g.fill()},
 mt_chamarra(g,c,d,t){// alguien con tu misma chamarra, siempre de espaldas
  g.fillStyle='#1d2330';g.fillRect(-8,8,6,16);g.fillRect(2,8,6,16);g.fillStyle=c;g.beginPath();g.moveTo(-14,-14);g.lineTo(14,-14);g.lineTo(15,12);g.lineTo(-15,12);g.closePath();g.fill();
  g.fillStyle='#ffc94d';g.fillRect(-1,-14,2,26);g.fillStyle=shade(c,1.3);g.beginPath();g.moveTo(-10,-14);g.quadraticCurveTo(0,-8,10,-14);g.lineTo(8,-20);g.lineTo(-8,-20);g.fill();
  g.fillStyle='#1a1410';g.beginPath();g.arc(0,-27,10,0,7);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-10,-20,20,3)},
 mt_senor(g,c,d,t){// traje, corbata roja y ojos que no parpadean
  g.fillStyle='#16161b';g.fillRect(-9,10,7,16);g.fillRect(2,10,7,16);g.fillStyle=c;g.beginPath();g.moveTo(-15,-16);g.lineTo(15,-16);g.lineTo(13,12);g.lineTo(-13,12);g.closePath();g.fill();
  g.fillStyle='#f2f2f2';g.beginPath();g.moveTo(-4,-16);g.lineTo(4,-16);g.lineTo(0,-4);g.fill();g.fillStyle='#a8102a';g.beginPath();g.moveTo(-1.6,-14);g.lineTo(1.6,-14);g.lineTo(2.4,0);g.lineTo(0,3);g.lineTo(-2.4,0);g.fill();
  g.fillStyle='#d9ccb8';g.beginPath();g.ellipse(0,-28,9,11,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(-9,-38,18,5);
  g.fillStyle='#fff';g.beginPath();g.arc(-3.6,-29,2.6,0,7);g.arc(3.6,-29,2.6,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(-3.6,-29,1.1,0,7);g.arc(3.6,-29,1.1,0,7);g.fill();
  g.strokeStyle='#5a4a3a';g.lineWidth=1;g.beginPath();g.moveTo(-3,-21);g.lineTo(3,-21);g.stroke()},
 mt_conductor(g,c,d,t){// gorra de conductor, linterna en el pecho y una sonrisa que no cabe
  const s=Math.sin(t*3);g.fillStyle='#0e1218';g.fillRect(-10,10,8,16);g.fillRect(2,10,8,16);
  g.fillStyle=c;g.beginPath();g.moveTo(-17,-16);g.lineTo(17,-16);g.lineTo(19,14);g.lineTo(-19,14);g.closePath();g.fill();
  g.fillStyle='#c8a24a';for(let i=0;i<4;i++){g.beginPath();g.arc(-5,-10+i*6,1.4,0,7);g.arc(5,-10+i*6,1.4,0,7);g.fill()}
  g.fillStyle='rgba(255,240,180,'+(.75+.25*s)+')';g.beginPath();g.arc(0,-4,4,0,7);g.fill();
  g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-16,-12);g.quadraticCurveTo(-30,4,-26,24);g.moveTo(16,-12);g.quadraticCurveTo(30,4,26,24);g.stroke();
  g.fillStyle='#cfc6b8';g.beginPath();g.ellipse(0,-29,11,12,0,0,7);g.fill();
  g.fillStyle='#000';g.beginPath();g.ellipse(-4.5,-31,2.6,3.6,0,0,7);g.ellipse(4.5,-31,2.6,3.6,0,0,7);g.fill();
  g.strokeStyle='#3a0a10';g.lineWidth=1.6;g.beginPath();g.moveTo(-8,-23);g.quadraticCurveTo(0,-18,8,-23);g.stroke();for(let i=-6;i<=6;i+=3){g.beginPath();g.moveTo(i,-22);g.lineTo(i,-20.2);g.stroke()}
  g.fillStyle='#1a2a44';g.fillRect(-13,-42,26,7);g.fillStyle='#0c1424';g.beginPath();g.ellipse(0,-35,15,3.5,0,0,7);g.fill();g.fillStyle='#c8a24a';g.fillRect(-3,-41,6,4)}});
// ---------- piso de cada vagón (2D y textura del 3D) ----------
{const _dfs=dfStyles;dfStyles=function(D){if(D&&D.metro)return['m_anden','m_vagon','m_vagon','m_tunel'];return _dfs.apply(this,arguments)}}
{const _dfp=dfPaint;dfPaint=function(g,st,AW,y0,h,seed){if(!/^m_/.test(st))return _dfp.apply(this,arguments);const R=gRng(seed>>>0);
 if(st==='m_anden'){g.fillStyle='#3a3d44';g.fillRect(0,y0,AW,h);
  for(let y=y0+200;y<y0+h;y+=40)for(let x=((y/40)|0)%2?-20:0;x<AW;x+=40){g.fillStyle=R()<.5?'#45484f':'#4c4f56';g.fillRect(x+1,y+1,38,38);if(R()<.06){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+6,y+10,20,4)}}
  g.fillStyle='#14161a';g.fillRect(0,y0,AW,170);g.fillStyle='#2a2420';for(let x=10;x<AW;x+=38)g.fillRect(x,y0+40,22,110);g.fillStyle='#8a8f98';g.fillRect(0,y0+62,AW,6);g.fillRect(0,y0+120,AW,6);
  g.fillStyle='#e8c21a';g.fillRect(0,y0+178,AW,12);g.fillStyle='#14161a';for(let x=0;x<AW;x+=26)g.fillRect(x,y0+178,10,12);
  for(const x of[AW*.18,AW*.5,AW*.82]){g.fillStyle='#22252b';g.fillRect(x-22,y0+300,44,44);g.fillStyle='#2e323a';g.fillRect(x-18,y0+304,36,36)}
  g.fillStyle='#3a2a22';for(const x of[AW*.32,AW*.68]){g.fillRect(x-50,y0+520,100,18);g.fillStyle='#1a1410';g.fillRect(x-46,y0+538,6,12);g.fillRect(x+40,y0+538,6,12);g.fillStyle='#3a2a22'}
  g.fillStyle='rgba(90,140,190,.18)';g.beginPath();g.ellipse(AW*.22,y0+640,40,14,0,0,7);g.fill()}
 else if(st==='m_vagon'){g.fillStyle='#262a33';g.fillRect(0,y0,AW,h);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;for(let x=6;x<AW;x+=14){g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+h);g.stroke()}
  for(const sx of[0,AW-70]){g.fillStyle='#14161b';g.fillRect(sx,y0,70,h);for(let y=y0+40;y<y0+h-40;y+=78){g.fillStyle=R()<.5?'#c0562a':'#2c5aa0';g.fillRect(sx+10,y,50,62);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(sx+12,y+2,46,10)}}
  g.fillStyle='#e8c21a';g.fillRect(70,y0,4,h);g.fillRect(AW-74,y0,4,h);
  g.fillStyle='#1b1e24';g.fillRect(AW/2-60,y0,120,26);g.fillStyle='#ff3a2a';g.font='bold 15px monospace';g.textAlign='center';g.fillText('02:47',AW/2,y0+19);
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(AW*.6,y0+h*.6,60,16,0,0,7);g.fill()}
 else{g.fillStyle='#1a1714';g.fillRect(0,y0,AW,h);for(let i=0;i<900;i++){g.fillStyle=R()<.5?'#26211c':'#120f0c';g.fillRect(R()*AW,y0+R()*h,3,3)}
  const rx=[AW*.38,AW*.62];g.fillStyle='#3a2a1e';for(let y=y0+10;y<y0+h;y+=48)g.fillRect(AW*.3,y,AW*.4,16);g.fillStyle='#8a8f98';rx.forEach(x=>g.fillRect(x-4,y0,8,h));
  g.fillStyle='rgba(140,170,200,.14)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(R()*AW,y0+R()*h,30+R()*40,10+R()*10,0,0,7);g.fill()}
  g.strokeStyle='#0a0a0a';g.lineWidth=3;for(const x of[18,AW-18]){g.beginPath();g.moveTo(x,y0);for(let y=y0;y<y0+h;y+=60)g.quadraticCurveTo(x+(x<AW/2?10:-10),y+30,x,y+60);g.stroke()}}}}
// ---------- estado y reglas ----------
const MTR=['👤 No mires a la persona de espaldas que trae tu chamarra.','💡 Si las luces parpadean tres veces, quédate quieto hasta que vuelvan.','🔊 Si la bocina dice tu nombre, NO contestes.','👁️ Nunca le des la espalda al señor que no parpadea.','🚆 En el túnel no corras… y si ves luz al fondo, quítate de la vía.'];
const mtAng=(a,b)=>{let x=a-b;return Math.abs(Math.atan2(Math.sin(x),Math.cos(x)))};
function mtJump(kind){// susto: cara a pantalla completa (sale igual en 2D y en 3D porque va encima de todo)
 const d=DG;if(!d||!d.ov)return;try{const cv=document.createElement('canvas');cv.width=360;cv.height=360;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none;object-fit:cover';const g=cv.getContext('2d');
  g.fillStyle='#000';g.fillRect(0,0,360,360);g.fillStyle=kind==='cond'?'#cfc6b8':'#d9ccb8';g.beginPath();g.ellipse(180,190,120,150,0,0,7);g.fill();
  g.fillStyle='#000';g.beginPath();g.ellipse(132,160,30,42,0,0,7);g.ellipse(228,160,30,42,0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(140,152,5,0,7);g.arc(236,152,5,0,7);g.fill();
  g.fillStyle='#1a0004';g.beginPath();g.moveTo(90,250);g.quadraticCurveTo(180,330,270,250);g.quadraticCurveTo(180,280,90,250);g.fill();g.fillStyle='#e8e0d0';for(let x=100;x<262;x+=14){g.beginPath();g.moveTo(x,256);g.lineTo(x+7,256);g.lineTo(x+3.5,272);g.fill()}
  if(kind==='cond'){g.fillStyle='#1a2a44';g.fillRect(60,30,240,50);g.fillStyle='#0c1424';g.fillRect(40,74,280,16)}
  const vg=g.createRadialGradient(180,180,80,180,180,260);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.9)');g.fillStyle=vg;g.fillRect(0,0,360,360);
  d.ov.append(cv);scream(1);d.shake=18;try{navigator.vibrate&&navigator.vibrate([80,40,160])}catch(_){}setTimeout(()=>{cv.style.transition='opacity .25s';cv.style.opacity='0';setTimeout(()=>cv.remove(),300)},520)}catch(_){}}
function mtChime(){snd(660,.35,'sine',.05);setTimeout(()=>snd(523,.5,'sine',.05),330)}
function mtRumble(v){snd(42+Math.random()*8,1.4,'sawtooth',v||.03)}
function mtRules(d){if(!d.ov)return;d.rpause=1;const b=document.createElement('div');b.style.cssText='position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.78)';
 b.innerHTML='<div style="max-width:420px;margin:14px;padding:16px 18px;border:3px solid #e8c21a;border-radius:14px;background:#0c0e12;color:#e9e3d2;font-family:Poppins,sans-serif"><div style="text-align:center;font-weight:900;font-size:18px;color:#e8c21a">📜 REGLAS DEL ÚLTIMO METRO</div><div style="text-align:center;font-size:12px;color:#ff5a4a;margin-bottom:8px">02:47 a.m. · El reloj no avanza</div>'
  +MTR.map((r,i)=>'<div style="font-size:13.5px;margin:6px 0">'+(i+1)+'. '+r+'</div>').join('')+'<div style="font-size:12px;opacity:.7;margin-top:8px;text-align:center">Lo encontraste pegado en la puerta del vagón. Alguien escribió abajo, con prisa: “cúmplelas TODAS”.</div><button class="btn" style="width:100%;margin-top:10px">Subir al vagón</button></div>';
 d.ov.append(b);let done=0;const go=()=>{if(done)return;done=1;b.remove();d.rpause=0;d.last=performance.now();mtChime()};b.querySelector('button').onclick=go;setTimeout(go,25000)}
{const _spM=spawnRoom;spawnRoom=function(){const d=DG,D=d&&d.D;if(!D||!D.metro)return _spM.apply(this,arguments);
 d.rooms=4;d.hint0=1;d.doorOpen=false;d.exitConfirm=0;d.shots=[];d.pud=[];d.emet=[];d.mt={t:0,look:0,lt:9,lo:0,nt:12,tr:10,sx:0};const W=d.AW,r=d.room,add=(k,n,y0,y1,sc)=>{for(let i=0;i<n;i++)addEnemy(k,110+Math.random()*(W-220),y0+Math.random()*(y1-y0),sc||1+r*.12,0)};
 if(r===0){d.mt.fig={x:W*.88,y:205};d.mt.sen={x:W*.2,y:600};add('mt_sombra',4,330,620);add('mt_pasajero',1,420,560);msg('🚇 Andén · 2:47 a.m.');setTimeout(()=>{if(DG===d&&d.room===0)mtRules(d)},700)}
 else if(r===1){add('mt_pasajero',5,160,640);add('mt_sombra',2,200,500);msg('🔦 Vagón 7 · los pasajeros dormidos solo se mueven cuando NO los alumbras');mtRumble(.04)}
 else if(r===2){addEnemy('mt_senor',W/2,200,1,0);add('mt_pasajero',3,260,620);msg('🚃 Vagón 3 · alguien te está viendo');mtRumble(.04)}
 else{addEnemy(D.boss,W/2,200,1);msg('🚇 El túnel · ¡JEFE: El Conductor!');setMusic('boss');setTimeout(()=>{if(DG===d)mtJump('cond')},900)}
 if(r<3)setMusic('dungeon');const el=$('#dg-info');if(el)el.textContent=['Andén','Vagón 7','Vagón 3','Túnel'][r]+' · '+(r+1)+'/4'}}
function metroTick(dt){const d=DG,p=d.p,M=d.mt;if(!M||d.state!=='play')return;M.t+=dt;const r=d.room;
 // ambiente: el tren cruje, la bocina chilla, pasos detrás de ti
 M.amb=(M.amb===undefined?3:M.amb)-dt;if(M.amb<=0){M.amb=5+Math.random()*6;const q=Math.random();if(q<.35)mtRumble();else if(q<.6){snd(2400,.5,'sawtooth',.012);setTimeout(()=>snd(2100,.4,'sawtooth',.01),250)}else if(q<.85){for(let i=0;i<4;i++)setTimeout(()=>snd(70,.08,'square',.05),i*420)}else mtChime()}
 // 1) andén: no mires al de tu chamarra
 if(r===0&&M.fig&&!M.figGone){const dx=M.fig.x-p.x,dy=M.fig.y-p.y,dist=Math.hypot(dx,dy);if(dist<400&&mtAng(Math.atan2(dy,dx),p.face)<.36&&!(d.blk>0)){M.look+=dt;if(M.look>.4&&!M.warn){M.warn=1;msg('👤 No lo mires…')}}else M.look=Math.max(0,M.look-dt*.5);
  if(M.look>1.6){M.figGone=1;mtJump('ch');addEnemy('mt_chamarra',M.fig.x,M.fig.y,1,0);nHurt(.1,'👤 Se dio la vuelta. Tenía tu cara.')}}
 // la señora del paraguas te susurra
 if(r===0&&M.sen&&!M.said&&Math.hypot(M.sen.x-p.x,M.sen.y-p.y)<120){M.said=1;msg('☂️ «No te subas al vagón 3… y si lo haces, no le des la espalda.»')}
 // 2) vagón 7: luces que parpadean tres veces y se apagan
 if(r===1||r===3){M.lt-=dt;if(M.lt<=0&&!M.lo&&!M.fl){M.fl=1;let n=0;const iv=setInterval(()=>{if(DG!==d||d.room!==r){clearInterval(iv);return}d.flick=.12;snd(120,.06,'square',.04);if(++n>=3){clearInterval(iv);M.fl=0;M.lo=2.6;d.blk=2.6;snd(60,.8,'sawtooth',.05);msg('💡 Se fue la luz… no te muevas')}},420)}
  if(M.lo>0){M.lo-=dt;d.blk=Math.max(d.blk||0,.1);if(p.mov||p.dash>0){M.lm=(M.lm||0)+dt;if(M.lm>.3){M.lm=0;nHurt(.07,'💡 Te moviste…');const a=p.face+Math.PI;if(r===1)addEnemy('mt_pasajero',Math.max(60,Math.min(d.AW-60,p.x+Math.cos(a)*120)),Math.max(90,Math.min(d.AH-60,p.y+Math.sin(a)*120)),1.1,0)}}if(M.lo<=0){M.lo=0;M.lt=8+Math.random()*4;M.lm=0}}}
 // 3) vagón 3: la bocina dice tu nombre
 if(r===2){M.nt-=dt;if(M.nt<=0){M.nt=13+Math.random()*5;mtName(d)}}
 // 4) nunca le des la espalda al señor
 if(r===2){const s=d.en.find(e=>e.k==='mt_senor'&&e.hp>0);if(s){const back=mtAng(Math.atan2(s.y-p.y,s.x-p.x),p.face)>1.9;s.spd=back?EN.mt_senor.spd*2.4:EN.mt_senor.spd;if(back&&!M.bw){M.bw=1;msg('👁️ Le diste la espalda… viene más rápido')}if(!back)M.bw=0;
   if(back&&Math.hypot(s.x-p.x,s.y-p.y)<s.r+30){M.bk=(M.bk||0)+dt;if(M.bk>.6){M.bk=0;nHurt(.12,'👁️ Ya lo tenías detrás.')}}}}
 // 5) túnel: no corras y quítate de la vía cuando venga el tren
 if(r===3){if(p.dash>0&&!M.wd){M.dn=(M.dn||0)+1;if(M.dn>=2){M.dn=0;const a=p.face+Math.PI;addEnemy('mt_sombra',Math.max(60,Math.min(d.AW-60,p.x+Math.cos(a)*160)),Math.max(90,Math.min(d.AH-60,p.y+Math.sin(a)*160)),1.3,0);msg('🚆 Te oyeron correr…');scream(0)}}M.wd=p.dash>0;
  const B=d.en.find(e=>e.k==='mt_conductor'&&e.hp>0);M.tr-=dt*(B&&B.hp<B.max*.5?1.5:1);if(M.tr<=0&&!M.trn){M.tr=11+Math.random()*4;M.trn={x:d.AW*(Math.random()<.5?.38:.62),w:150,on:M.t+1.8,end:M.t+2.3,hit:0};msg('🚆 ¡Viene el tren! Quítate de la vía');snd(900,.9,'sawtooth',.03)}
  const T=M.trn;if(T){if(!T.hit&&M.t>=T.on){T.hit=1;d.shake=16;mtRumble(.08);if(Math.abs(p.x-T.x)<T.w/2+12){nHurt(.3,'🚆 El tren te pasó encima…')}d.en.forEach(e=>{if(!EN[e.k].boss&&Math.abs(e.x-T.x)<T.w/2)e.hp-=e.max*.5})}if(M.t>T.end)M.trn=null}}}
function mtName(d){if(!d.ov)return;const b=document.createElement('button');b.className='btn';b.style.cssText='position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:3;background:#2a1a08;border:2px solid #e8c21a;font-size:14.5px';
 b.textContent='🔊 "Próxima estación… '+(S.name||'tú')+'. '+(S.name||'')+', ¿me oyes?" · Contestar';d.ov.append(b);mtChime();setTimeout(()=>snd(300,.7,'sawtooth',.018),700);
 let done=false;b.onclick=()=>{if(done)return;done=true;b.remove();nHurt(.25,'🔊 Contestaste. Ahora saben en qué vagón vas.');for(let i=0;i<2;i++)addEnemy('mt_pasajero',90+Math.random()*(d.AW-180),140,1.2,0)};
 setTimeout(()=>{if(!done){done=true;b.remove();if(DG===d){const g=earn(30);if(g)dmgNum(d.p.x,d.p.y-60,'+'+g+' 🪙 (no contestaste)','#5fe0b5')}}},3200)}
// luz de las lámparas del techo en 2D (en 3D son luces de verdad)
function mtLamps(d){const W=d.AW;return d.room===0?[[W*.3,420,210],[W*.7,620,210],[W/2,248,150]]:d.room<3?[[W/2,250,220],[W/2,620,220]]:[[40,400,140]]}
{const _ddM=darkDraw;darkDraw=function(g){const d=DG;if(!d||!d.D.metro)return _ddM.apply(this,arguments);const on=!(d.blk>0)&&!(d.flick>0);if(!on)return _ddM.apply(this,arguments);
 const sv=d.fx;const extra=mtLamps(d).map(([x,y,r])=>({x,y,ring:1,_l:r}));d.fx=sv.concat(extra);try{return _ddM.apply(this,arguments)}finally{d.fx=sv}}}
{const _xpM=xPre;xPre=function(dt){const r=_xpM(dt);try{if(DG&&DG.D.metro)metroTick(dt)}catch(_){}return r}}
function mtSen(g,x,y,t){g.save();g.translate(x,y);g.scale(1.3,1.3);g.fillStyle='#4a3a4a';g.beginPath();g.moveTo(-11,-12);g.lineTo(11,-12);g.lineTo(15,16);g.lineTo(-15,16);g.closePath();g.fill();g.fillStyle='#cdb8a8';g.beginPath();g.arc(0,-22,8,0,7);g.fill();g.fillStyle='#8a8a90';g.beginPath();g.arc(0,-28,8.5,Math.PI,0);g.fill();
 g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.moveTo(14,-4);g.lineTo(14,22);g.stroke();g.fillStyle='#2a3a6a';g.beginPath();g.arc(14,-6,12,Math.PI,0);g.fill();g.fillStyle='rgba(120,170,230,'+(.4+.3*Math.sin(t*6))+')';for(let i=0;i<3;i++){g.beginPath();g.arc(6+i*8,((t*40+i*13)%26)-2,1.4,0,7);g.fill()}g.restore()}
// cosas del piso que cambian (también salen en 3D): letrero con tu nombre, la figura de espaldas, la señora y el tren
{const _btM=bossTelDraw;bossTelDraw=function(g,fl){const r=_btM.apply(this,arguments);try{const d=DG;if(!fl||!d||!d.D.metro||!d.mt)return r;const M=d.mt,t=d.t,W=d.AW;
 if(d.room===0){g.save();g.fillStyle='#0b0d10';g.fillRect(W/2-170,228,340,40);g.strokeStyle='#e8c21a';g.lineWidth=2;g.strokeRect(W/2-170,228,340,40);g.font='bold 15px monospace';g.textAlign='center';
  const nm=String(S.name||'TÚ').toUpperCase(),gl=Math.random()<.25;let txt='PRÓXIMA ESTACIÓN: '+(gl?nm.split('').map(c=>Math.random()<.4?String.fromCharCode(33+Math.random()*60|0):c).join(''):nm);g.fillStyle=gl?'#ff3a2a':'#ffd23a';g.fillText(txt,W/2,253);
  g.fillStyle='#ff3a2a';g.fillText('02:47',W-60,253);g.restore();
  if(M.fig&&!M.figGone&&!MT3G){g.save();g.translate(M.fig.x,M.fig.y);g.scale(1.4,1.4);MONX.mt_chamarra(g,EN.mt_chamarra.col,'#111',t);g.restore()}
  if(M.sen&&!MT3G)mtSen(g,M.sen.x,M.sen.y,t)}
 if(d.room===3&&M.trn){const T=M.trn,a=Math.max(0,Math.min(1,1-(T.on-M.t)/1.8));g.save();g.fillStyle='rgba(255,240,170,'+(.12+.3*a)+')';g.fillRect(T.x-T.w/2,0,T.w,d.AH);g.strokeStyle='rgba(255,220,90,'+(.5+.5*a)+')';g.lineWidth=3;g.setLineDash([14,10]);g.strokeRect(T.x-T.w/2,2,T.w,d.AH-4);g.setLineDash([]);
  g.font='900 22px Poppins,sans-serif';g.textAlign='center';g.fillStyle='rgba(255,230,120,'+(.6+.4*Math.sin(t*18))+')';g.fillText('🚆',T.x,120+a*40);g.restore()}}catch(_){}return r}}
// ---------- 3D: postes, asientos, columnas, rieles y luces que fallan ----------
{const _gfM=g3Frame;g3Frame=function(d,base){const r=_gfM.apply(this,arguments);try{if(!d||!d.D||!d.D.metro||!G3||G3.d!==d||!T3)return r;const T=T3;
 if(G3.mtR!==d.room){if(G3.mtG){G3.S.remove(G3.mtG);G3.mtG.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}const g=new T.Group(),W=d.AW,ro=d.room,X=x=>g3X(x),Z=y=>g3Z(y);
  const box=(w,h,dd,c,x,y,z,em)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,dd),new T.MeshLambertMaterial({color:c,emissive:em||'#000000'}));m.position.set(x,y,z);g.add(m);return m};
  const cyl=(r1,h,c,x,y,z)=>{const m=new T.Mesh(new T.CylinderGeometry(r1,r1,h,10),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m};
  G3.mtL=[];const lamp=(x,y)=>{const L=new T.PointLight('#cfe0ff',5,6,1.6);L.position.set(X(x),2.3,Z(y));g.add(L);box(1.1,.06,.18,'#dfe8ff',X(x),2.45,Z(y),'#8090a0');G3.mtL.push(L)};
  if(ro===0){for(const x of[W*.18,W*.5,W*.82])box(.75,2.6,.75,'#2e323a',X(x),1.3,Z(322));for(const x of[W*.32,W*.68])box(1.7,.35,.4,'#3a2a22',X(x),.45,Z(529));box(W/60,.08,.2,'#e8c21a',0,.04,Z(184));lamp(W*.3,420);lamp(W*.7,620)}
  else if(ro<3){for(let y=120;y<d.AH-60;y+=200)cyl(.05,2.5,'#c9ced6',X(W/2),1.25,Z(y));for(let y=70;y<d.AH-40;y+=78){box(.85,.45,1,'#c0562a',X(35),.35,Z(y+30));box(.85,.45,1,'#2c5aa0',X(W-35),.35,Z(y+30));}
   box(.08,1.2,d.AH/60,'#0c0f14',X(2),1.6,Z(d.AH/2),'#000');box(.08,1.2,d.AH/60,'#0c0f14',X(W-2),1.6,Z(d.AH/2),'#000');lamp(W/2,250);lamp(W/2,620)}
  else{for(const x of[W*.38,W*.62])box(.12,.1,d.AH/60,'#8a8f98',X(x),.06,Z(d.AH/2));for(let y=60;y<d.AH;y+=240){box(.3,2.8,.3,'#2a2420',X(30),1.4,Z(y));box(.3,2.8,.3,'#2a2420',X(W-30),1.4,Z(y))}const L=new T.PointLight('#ff2a1a',6,6,1.6);L.position.set(X(40),1.6,Z(400));g.add(L);G3.mtL.push(L)}
  G3.S.add(g);G3.mtG=g;G3.mtR=ro}
 const off=(d.blk>0||d.flick>0);(G3.mtL||[]).forEach((L,i)=>{L.intensity=off?0:(d.room===3?5+Math.sin(d.t*9+i)*2:4.5+Math.sin(d.t*13+i)*.8)})}catch(_){}return r}}
// ---------- final: despiertas en el andén ----------
{const _erM=endRun;endRun=function(why){const d=DG,met=d&&d.D&&d.D.metro&&why==='win'&&d.state==='play';const r=_erM.apply(this,arguments);if(met)setTimeout(()=>{try{const first=!arcDone('metro');open('<div style="text-align:center"><div style="font-size:56px">🚇</div><h2>Despiertas en el andén</h2><p>El reloj ya no dice 02:47. Dice <b>02:48</b>.</p><p class="soft">En tu bolsillo hay un boleto que no compraste: <i>Origen: la ciudad · Destino: '+esc(S.name||'tú')+'</i>.</p><p>A lo lejos, una señora con un paraguas que escurre te dice adiós con la mano. Detrás de ella, alguien con tu chamarra… también.</p>'+(first?'<p style="color:var(--mint)">Habla con Hosias para terminar la historia.</p>':'')+'<button class="btn" id="mt-ok" style="width:100%">Salir de la estación</button></div>');const b=$('#mt-ok');if(b)b.onclick=close}catch(_){}},1600);return r}}
// ---------- historia secundaria ----------
ARCS.metro={n:'El último metro',ic:'🚇',npc:'hosias',tit:'s_metro',ch:[
 {lvl:20,talk:['¿Viste el video del último metro? Dicen que a las 2:47 todavía pasa un tren por la estación vieja, la que cerraron hace años.','Anoche alguien me dejó esto en la puerta: un boleto… con TU nombre.','No te voy a mentir: me da miedo. Las reglas vienen pegadas en el vagón. Cúmplelas todas y, pase lo que pase, no mires a nadie a los ojos.'],
  obj:{t:'boss',d:'metro',txt:'Sobrevive al último metro de las 2:47 (⚔️ Mazmorras → 🚇 El último metro)'},end:['¿Saliste? ¿De verdad saliste?','Te ves… igual. Bueno, casi. ¿Siempre tuviste esa chamarra?','Guarda el boleto. Algo me dice que ese tren va a volver a pasar.'],xp:1600,c:900}]};
ARCK.push('metro');
ACH.push(['s_metro','Último pasajero','Termina la historia El último metro',s=>arcDone('metro'),'🚇 Último pasajero']);
// en Mazmorras: acceso directo
{const _odM=openDungeons;openDungeons=function(){const r=_odM.apply(this,arguments);try{const D=DUNG.find(x=>x.id==='metro'),L=rp().lvl|0;if(D&&SH&&!SH.querySelector('#mt-go')){const x=document.createElement('div');x.innerHTML='<div class="rk" style="border:2px solid #e8c21a;background:linear-gradient(135deg,#0c0e12,#1a1d24)"><b>🚇 Historia: El último metro</b> <span class="soft" style="font-size:12px">· nivel 20+ · terror · 4 salas con reglas</span><div class="soft" style="font-size:12.5px">2:47 a.m. Un tren que ya no existe. Cumple las reglas… y no mires atrás.</div><button class="btn" id="mt-go" style="width:100%;margin-top:6px;background:linear-gradient(90deg,#3a2a08,#7a5a10)"'+(L<20?' disabled':'')+'>'+(L<20?'🔒 Nivel 20':'🚇 Subir al último metro')+'</button></div>';const h=SH.querySelector('h2');(h||SH.firstChild).after(x);const b=x.querySelector('#mt-go');if(L>=20)b.onclick=()=>{close();setTimeout(()=>{try{startRun(D)}catch(_){}},80)}}}catch(_){}return r}}
{const _geM=guideExtra;guideExtra=function(tab,R,lootN){let h=_geM(tab,R,lootN);try{if(tab==='inicio')h+=R('🚇','El último metro (secundaria de terror, nivel 20+)','Hosias te da un boleto con tu nombre. Entra desde ⚔️ Mazmorras: andén, dos vagones y el túnel, con 5 reglas (no mires al de tu chamarra, quédate quieto cuando se va la luz, no contestes a la bocina, no le des la espalda al señor que no parpadea y quítate de la vía cuando venga el tren). Sueltan 🪙 Fichas del metro y el 🎫 Boleto de las 2:47 para forjar un anillo Legendario. Da el título 🚇 Último pasajero.')}catch(_){}return h}}
setTimeout(()=>{try{NEWS.unshift(['2026-12-06','🚇 Nueva historia de terror: El último metro',['Basada en el video de @o_nlycrash. Nivel 20+: habla con Hosias o entra desde ⚔️ Mazmorras.','Andén, vagón 7, vagón 3 y el túnel: luces que fallan, reglas que no puedes romper y algo que te sigue.','Juega con audífonos 🎧. Funciona en 2D y en 3D.']])}catch(_){}},40);
