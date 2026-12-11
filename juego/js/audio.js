/* Sonido del juego, todo generado con código (WebAudio, sin archivos): efectos y música por zona.
   Ajustes: ⚙ → Sonido (música y efectos con volumen propio). */
const SND=(function(){
  let ac=null,mG=null,sG=null,rev=null,cur='',want='',step=0,nextT=0,timer=0,fade=0,lastSfx={},voices=0;
  const rd=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:+v}catch(e){return d}};
  const S={mv:rd('oc_mvol',.5),sv:rd('oc_svol',.7)};
  const F=m=>440*Math.pow(2,(m-69)/12);
  function boot(){if(ac)return true;const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ac=new C();
    const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);mG=ac.createGain();mG.gain.value=0;mG.connect(cp);sG=ac.createGain();sG.gain.value=S.sv;sG.connect(cp);
    const n=ac.sampleRate*2,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.4)}
    rev=ac.createConvolver();rev.buffer=b;const rg=ac.createGain();rg.gain.value=.5;rev.connect(rg);rg.connect(mG);return true}
  /* --- bloques de sonido --- */
  function tone(f,t,dur,type,vol,o){o=o||{};const os=ac.createOscillator(),g=ac.createGain();os.type=type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+dur);
    let out=os;if(o.lp){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;os.connect(l);out=l}
    out.connect(g);const a=o.atk||.006;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);g.connect(o.bus||sG);if(o.send){const s=ac.createGain();s.gain.value=o.send;g.connect(s);s.connect(rev)}os.start(t);os.stop(t+dur+.05)}
  function noise(t,dur,vol,o){o=o||{};const n=Math.max(1,(ac.sampleRate*dur)|0),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type=o.type||'bandpass';f.frequency.setValueAtTime(o.f||1500,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+dur);f.Q.value=o.q||1;const g=ac.createGain();g.gain.value=vol;s.connect(f);f.connect(g);g.connect(o.bus||sG);s.start(t)}
  const R={
    swing:t=>noise(t,.14,.22,{f:700,to:2600,q:.8}),
    hit:(t,m)=>{noise(t,.09,.4,{f:900,q:.7});tone(150,t,.12,'triangle',.4*Math.min(1.6,m||1),{to:60})},
    crit:t=>{R.hit(t,1.6);tone(900,t,.18,'square',.1,{to:300});noise(t,.2,.25,{type:'highpass',f:3000})},
    hurt:t=>{tone(220,t,.22,'sawtooth',.28,{to:90,lp:900});noise(t,.12,.3,{f:500})},
    die:t=>{tone(260,t,.5,'sawtooth',.2,{to:50,lp:700});noise(t,.3,.2,{type:'lowpass',f:900,to:200})},
    skill:t=>{tone(300,t,.35,'sawtooth',.12,{to:1100,lp:2500});noise(t,.3,.18,{f:900,to:4000,q:2});tone(F(84),t+.12,.3,'sine',.1)},
    dodge:t=>noise(t,.18,.18,{f:400,to:1800}),
    coin:t=>{tone(F(88),t,.1,'square',.07);tone(F(93),t+.07,.22,'square',.07)},
    pick:t=>tone(F(79),t,.1,'sine',.15),
    potion:t=>{[0,1,2].forEach(i=>tone(300+i*140,t+i*.07,.12,'sine',.18,{to:520+i*140}))},
    quest:t=>{[67,71,74,79].forEach((m,i)=>tone(F(m),t+i*.11,.4,'triangle',.18,{send:.5}))},
    level:t=>{[60,64,67,72,76,79,84].forEach((m,i)=>tone(F(m),t+i*.09,.5,'triangle',.2,{send:.7}));tone(F(48),t,1.1,'sine',.18)},
    stairs:t=>noise(t,.5,.25,{f:1200,to:200,q:.6}),
    click:t=>tone(F(96),t,.04,'square',.04),
    party:t=>{tone(F(86),t,.15,'sine',.1,{send:.4});tone(F(91),t+.08,.2,'sine',.1,{send:.4})},
    zz:t=>tone(F(55),t,.5,'sine',.12,{to:F(48)}),
    stepIce:t=>{noise(t,.07,.16,{f:3200,to:1800,q:1.2});tone(1500+Math.random()*500,t,.05,'triangle',.03)},
    stepAsh:t=>noise(t,.1,.14,{f:900,to:500,q:.6}),
    stepWood:t=>{tone(130+Math.random()*30,t,.09,'triangle',.2,{to:80});noise(t,.04,.1,{f:1200,q:1})},
    stepSand:t=>noise(t,.12,.1,{type:'lowpass',f:1400,to:600}),
    gust:t=>noise(t,1.6,.07,{f:400,to:1500,q:.4}),
    pop:t=>{tone(180+Math.random()*120,t,.08,'sine',.12,{to:70});noise(t,.05,.1,{f:2500,q:3})},
    gull:t=>{tone(1500,t,.22,'sine',.06,{to:2100});tone(2100,t+.2,.25,'sine',.05,{to:1300})},
    wave:t=>noise(t,1.8,.09,{type:'lowpass',f:300,to:1200}),
    heal:t=>{[72,76,79].forEach((m,i)=>tone(F(m),t+i*.06,.3,'sine',.1,{send:.4}))},
    /* rareza (montura o mascota rara): fanfarria brillante que sube + destello agudo */
    rare:t=>{[67,71,74,79,83,86,91].forEach((m,i)=>tone(F(m),t+i*.075,.6,'triangle',.17,{send:.7}));tone(F(55),t,1.3,'sine',.16);tone(F(79),t+.45,.9,'sine',.08,{send:.8});noise(t+.5,.6,.06,{type:'highpass',f:5200})},
    /* mochila / cadáver que se abre: crujido de tela + tintineo */
    bag:t=>{noise(t,.2,.2,{f:1000,to:450,q:.7});noise(t+.1,.12,.12,{f:1900,q:1.6});tone(F(81),t+.15,.14,'triangle',.09);tone(F(86),t+.22,.2,'triangle',.07)}};
  function sfx(n,a){if(!S.sv||!boot())return;if(ac.state==='suspended')ac.resume();const now=ac.currentTime,lim={hit:.05,swing:.08,coin:.04,pick:.04,hurt:.12,click:.03,rare:.8,bag:.25,stepIce:.18,stepAsh:.18,stepWood:.18,stepSand:.18}[n]||.03;
    if(lastSfx[n]&&now-lastSfx[n]<lim)return;if(voices>18)return;lastSfx[n]=now;voices++;setTimeout(()=>voices--,160);try{R[n](now+.005,a)}catch(e){}}
  /* --- música por zona --- */
  const SC={city:{bpm:80,ch:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],wave:'triangle',mel:[0,4,7,12,7,4,0,-5]},
    field:{bpm:62,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],wave:'sine',mel:[12,0,7,0,9,0,4,0]},
    cave:{bpm:54,ch:[[45,52,57],[43,50,55],[41,48,53],[40,47,52]],wave:'sawtooth',mel:[0,0,0,7,0,0,5,0]},
    rift:{bpm:50,ch:[[40,47,52],[38,45,50],[41,48,54],[37,44,49]],wave:'sawtooth',mel:[0,1,0,0,6,0,0,1]},
    hielo:{bpm:58,ch:[[62,65,69],[58,62,65],[60,64,67],[57,60,64]],wave:'sine',mel:[12,0,0,7,0,14,0,5],lead:1,amb:'wind'},
    volcan:{bpm:66,ch:[[40,47,52],[41,48,53],[38,45,50],[43,50,55]],wave:'sawtooth',mel:[0,0,3,0,0,5,0,1],amb:'rumble'},
    pirata:{bpm:104,ch:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],wave:'triangle',mel:[12,0,7,9,0,7,4,0],lead:1,amb:'sea'},
    boss:{bpm:118,ch:[[45,48,52],[41,45,48],[43,47,50],[40,44,47]],wave:'sawtooth',mel:[0,0,3,0,0,7,0,3]}};
  function sched(m,s,t){const P=SC[m],SD=60/P.bpm/2,st=s%8,ci=Math.floor(s/16)%4,ch=P.ch[ci],dark=m==='cave'||m==='rift'||m==='boss'||m==='volcan';
    if(s%16===0)ch.forEach((n,i)=>tone(F(n),t,SD*16,dark?'sawtooth':'triangle',dark?.035:.05,{atk:1.2,lp:dark?500:900,bus:mG,send:.6}));
    if(st===0||(m==='boss'&&st%2===0))tone(F(ch[0]-12),t,SD*(m==='boss'?1:3.5),'triangle',m==='boss'?.22:.16,{bus:mG,lp:400});
    const mel=P.mel[st];if(m==='city'||m==='field'||P.lead){if(mel!==0||st===1||st===5){if((s>>3)%2===0||m==='city'||m==='pirata')tone(F(ch[0]+12+P.mel[st]%12),t,SD*1.8,P.wave,.07,{bus:mG,send:.8})}}
    else if(mel!==0&&st%2===1)tone(F(ch[0]+24+mel),t,SD*1.5,'sine',.05,{bus:mG,send:.9});
    if(P.amb&&st===0){if(P.amb==='wind')noise(t,SD*7,.05,{f:500,to:1800,q:.5,bus:mG});else if(P.amb==='rumble'){tone(F(28),t,SD*7,'sine',.22,{bus:mG,lp:200});if(s%16===8)noise(t,.12,.1,{f:2500,q:3,bus:mG})}else noise(t,SD*6,.06,{f:300,to:1100,q:.4,bus:mG})}
    if(m==='pirata'&&(st===0||st===4))tone(F(ch[0]-12),t,SD*1.2,'triangle',.14,{bus:mG,lp:500});
    if(m==='volcan'&&st%4===0)tone(90,t,.25,'sine',.25,{to:38,bus:mG});
    if(m==='boss'){if(st%4===0)tone(110,t,.2,'sine',.3,{to:40,bus:mG});if(st===2||st===6)noise(t,.08,.08,{type:'highpass',f:5000,bus:mG})}
    if(m==='cave'&&st===0&&(s>>4)%2===0)tone(F(ch[0]-24),t,.9,'sine',.2,{to:F(ch[0]-26),bus:mG})}
  function tick(){if(!ac||!cur)return;const SD=60/SC[cur].bpm/2;while(nextT<ac.currentTime+.35){sched(cur,step,nextT);nextT+=SD;step++}}
  function setMode(m){if(!S.mv||!boot())return;if(m===cur&&m===want)return;if(m===want&&fade)return;want=m;if(m===cur)return;const now=ac.currentTime;
    mG.gain.cancelScheduledValues(now);mG.gain.setValueAtTime(mG.gain.value,now);mG.gain.linearRampToValueAtTime(0,now+1.1);
    clearTimeout(fade);fade=setTimeout(()=>{fade=0;cur=m;step=0;nextT=ac.currentTime+.1;clearInterval(timer);timer=setInterval(tick,70);mG.gain.cancelScheduledValues(ac.currentTime);mG.gain.setValueAtTime(0,ac.currentTime);mG.gain.linearRampToValueAtTime(S.mv*.9,ac.currentTime+2.2)},1200)}
  function mode(){if(typeof LV==='undefined'||!LV)return'';
    if(wild.some(b=>b.lvl===LV.id&&b.mob&&MOBS[b.mob]&&MOBS[b.mob].boss&&b.hp>0&&Math.hypot(b.x-hero.x,b.y-hero.y)<650))return'boss';
    if(/^gr[A-Y]/.test(LV.id))return'rift';if(LV.under)return'cave';
    if(LV.id==='hie1'||LV.id==='hid1'||LV.id==='hid2')return LV.id==='hie1'?'hielo':'cave';
    if(LV.id==='vol1')return'volcan';if(LV.id==='pir1')return'pirata';
    if(LV.id==='sur'){const z=zoneAt(LV,hero.x/TS|0,hero.y/TS|0);return(z&&z.pvp==='safe')?'city':'field'}return'field'}
  function setVol(k,v){S[k]=v;try{localStorage.setItem(k==='mv'?'oc_mvol':'oc_svol',v)}catch(e){}if(!boot())return;if(k==='sv')sG.gain.value=v;else{if(!v){mG.gain.value=0;clearInterval(timer);cur=''}else if(!cur){const m=want;want='';setMode(m||mode())}else mG.gain.value=v*.9}}
  setInterval(()=>{const ir=document.getElementById('intro');if(document.hidden||(ir&&getComputedStyle(ir).display!=='none'))return;if(!S.mv)return;const m=mode();if(m)setMode(m)},1200);
  ['pointerdown','keydown','touchend'].forEach(e=>document.addEventListener(e,()=>{if(boot()&&ac.state==='suspended')ac.resume()},{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else ac.resume()});
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.btn,.sb,.pills button'))sfx('click')},true);
  return{sfx,setMode,setVol,S,get cur(){return cur},get ctx(){return ac}}})();
/* --- se engancha a las funciones del juego sin tocarlas --- */
(function(){
  const w=(name,fn)=>{try{const o=window[name];if(typeof o!=='function')return;window[name]=function(){const r=o.apply(this,arguments);try{fn.apply(null,[r].concat([].slice.call(arguments)))}catch(e){}return r}}catch(e){}};
  w('lightAttack',(r)=>{if(r)SND.sfx('swing')});w('heavyAttack',(r)=>{if(r)SND.sfx('swing')});
  w('hit',(r,b,m)=>SND.sfx(m>1.8?'crit':'hit',m));
  w('useSkill',()=>SND.sfx('skill'));w('dodge',()=>SND.sfx('dodge'));
  w('killMob',()=>SND.sfx('die'));w('onDeath',()=>SND.sfx('die'));
  w('hurt',(r,d,msg,src)=>{if(src&&d>0)SND.sfx('hurt')});
  w('usePotion',()=>SND.sfx('potion'));w('qTurn',(r,id)=>{if(hero.q[id]&&hero.q[id].s==='d')SND.sfx('quest')});
  w('takeStairs',()=>SND.sfx('stairs'));
  w('collectPickup',(r,p)=>SND.sfx(p&&p.kind==='gold'?'coin':'pick'));
  let lv=0;setInterval(()=>{if(typeof hero==='undefined')return;if(lv&&hero.lv>lv)SND.sfx('level');lv=hero.lv},400);
})();
/* --- panel de ajustes: sonido --- */
(function(){const p=document.getElementById('pSet');if(!p)return;const h=document.createElement('div');
  h.innerHTML='<h4>Sonido</h4><div style="display:grid;grid-template-columns:auto 1fr;gap:6px 8px;align-items:center;font-size:12px"><span>🎵 Música</span><input type="range" id="vMus" min="0" max="100"><span>🔊 Efectos</span><input type="range" id="vSfx" min="0" max="100"></div>';
  const ref=p.querySelector('h4:nth-of-type(2)');p.insertBefore(h,ref||null);
  const m=h.querySelector('#vMus'),s=h.querySelector('#vSfx');m.value=Math.round(SND.S.mv*100);s.value=Math.round(SND.S.sv*100);
  m.oninput=()=>SND.setVol('mv',m.value/100);s.oninput=()=>{SND.setVol('sv',s.value/100)};s.onchange=()=>SND.sfx('coin')})();

/* --- pasos según el suelo y sonidos de ambiente de cada isla --- */
(function(){
  let lastStep=0,lastAmb=0;
  const ISL={hie1:1,vol1:1,pir1:1,hid1:1,hid2:1,vod1:1,vod2:1,pid1:1,pid2:1};
  setInterval(()=>{try{if(document.hidden||typeof hero==='undefined'||typeof LV==='undefined'||!LV||!ISL[LV.id]||hero.hp<=0)return;
    const now=performance.now();
    if(hero.moving&&now-lastStep>(hero.mount?230:330)){lastStep=now;const t=LV.get(hero.x/TS|0,hero.y/TS|0);
      const n=(t===T.ICE||t===T.SNOW)?'stepIce':(t===T.ASH||t===T.GRAVEL||t===T.CAVE)?'stepAsh':t===T.WOOD?'stepWood':(t===T.SAND||t===T.GRASS||t===T.TUNDRA)?'stepSand':'';if(n)SND.sfx(n)}
    if(now-lastAmb>(4000+Math.random()*5000)){lastAmb=now;const id=LV.id;
      if(id==='hie1')SND.sfx('gust');else if(id==='vol1')SND.sfx('pop');else if(id==='pir1'){SND.sfx(Math.random()<.5?'wave':'gull')}else if(id==='vod1'||id==='vod2')SND.sfx('pop');else if(id==='pid1'||id==='pid2')SND.sfx('wave');else SND.sfx('gust')}
  }catch(e){}},140);
})();
