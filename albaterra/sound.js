// Sonido vivo: efectos por acción, ambiente (pájaros/grillos) y música que cambia (pueblo, campo, noche, combate)
(function(){
let LASTSP='';
const noise=(t,d,v,f0,f1,q,type)=>{const n=Math.max(1,Math.floor(AC.sampleRate*d)),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);
 const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=b;fl.type=type||'bandpass';fl.Q.value=q||1;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+d);gn.gain.value=v;s.connect(fl);fl.connect(gn);gn.connect(sg);s.start(t)};
const sweep=(t,f0,f1,d,type,v)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(sg);o.start(t);o.stop(t+d+.05)};
const _sfx=sfx;
sfx=function(k){
 if(!AC||!S.sfx||AC.state!=='running')return;const t=AC.currentTime;
 if(k==='swing'){noise(t,.16,.22,500,2400,1.2)}
 else if(k==='bow'){sweep(t,420,140,.12,'triangle',.16);noise(t,.1,.08,2500,900,2)}
 else if(k==='kill'){sweep(t,260,60,.28,'sawtooth',.14);noise(t,.2,.25,900,200,.8)}
 else if(k==='step'){noise(t,.06,.07,300,150,1,'lowpass')}
 else if(k==='click'){note(t,1400,.04,'square',.03,sg)}
 else if(k==='bolt'){noise(t,.3,.3,4000,300,.6);sweep(t,1800,120,.25,'sawtooth',.1)}
 else if(k==='fire'){noise(t,.45,.28,700,160,.7);sweep(t,200,90,.4,'sawtooth',.1)}
 else if(k==='heal2'){[784,988,1319].forEach((f,i)=>note(t+i*.07,f,.3,'sine',.12,sg))}
 else if(k==='buff'){sweep(t,400,1200,.3,'triangle',.14);note(t+.25,1568,.25,'sine',.08,sg)}
 else if(k==='cast'){const n=LASTSP.toLowerCase();
  if(/rayo|trueno|rel[aá]mpago|descarga|muerte/.test(n))sfx('bolt');
  else if(/fuego|bola|expl|meteor|llama|ígnea|igne/.test(n))sfx('fire');
  else if(/cur|sana|vida|bendic/.test(n))sfx('heal2');
  else if(/prisa|escudo|muro|protec/.test(n))sfx('buff');
  else _sfx('cast')}
 else _sfx(k)};
// enlaces
const _c2=castSpell;castSpell=function(i){try{const s=i===3?vsp():SPELLS[i];LASTSP=(s&&s.n)||''}catch(e){LASTSP=''}return _c2(i)};
const _da=doAttack;doAttack=function(m){sfx(VOC==='a'?'bow':VOC==='g'||!VOC?'swing':'cast');return _da(m)};
const _dm=dmgMon;dmgMon=function(m,d,c){const w=m.hp;_dm(m,d,c);if(w>0&&m.hp<=0)sfx('kill')};
addEventListener('pointerdown',e=>{try{if(e.target.closest&&e.target.closest('button,.tab,#hud,.itm,[onclick]'))sfx('click')}catch(_){}},{passive:true});
// pasos
let acc=0,lx=null,ly=null;
const _sc=simCombat;simCombat=function(dt){_sc(dt);try{if(lx===null){lx=P.x;ly=P.y}const d=Math.hypot(P.x-lx,P.y-ly);lx=P.x;ly=P.y;if(d<1){acc+=d;if(acc>.55){acc=0;sfx('step')}}}catch(e){}};
// ambiente
function chirp(){const t=AC.currentTime,f=2400+Math.random()*1800;for(let i=0;i<2+Math.floor(Math.random()*3);i++)sweep(t+i*.11,f,f*(1.2+Math.random()*.4),.09,'sine',.035)}
function cricket(){const t=AC.currentTime;for(let i=0;i<4;i++)note(t+i*.07,4300,.05,'sine',.018,sg)}
let nextAmb=0;
setInterval(()=>{try{if(!AC||AC.state!=='running'||!S.sfx)return;const now=AC.currentTime;if(now<nextAmb)return;
 const dark=darkAmt(gHour());nextAmb=now+(dark>.5?2.5+Math.random()*4:4+Math.random()*7);dark>.5?cricket():chirp()}catch(e){}},1000);
// música dinámica
const CH={town:[[60,64,67,72],[65,69,72,77],[67,71,74,79],[57,60,64,69]],field:[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]],night:[[57,60,64,67],[53,57,60,64],[52,55,59,62],[50,53,57,60]]};
const PAT=[0,1,2,3,2,1,3,2];
function mode(){let combat=false;for(const m of MON){if(m.st===1&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<9){combat=true;break}}
 if(combat)return'combat';if(darkAmt(gHour())>.5)return'night';
 let town=false;for(const tw of META.towns){if(Math.hypot(P.x-tw[1],P.y-tw[2])<30){town=true;break}}return town?'town':'field'}
let nxt=0,bar=0,stp=0,md='field';
sched=function(){if(!AC||AC.state!=='running'||!S.music)return;if(nxt<AC.currentTime)nxt=AC.currentTime+.05;
 while(nxt<AC.currentTime+.5){
  if(stp===0)md=mode();
  const set=md==='combat'?CH.field:CH[md],c=set[bar%4],step=md==='combat'?.3:md==='night'?.6:md==='town'?.42:.46;
  if(stp===0){const pad=md==='night'?.09:.07;for(const m of c.slice(0,3))note(nxt,mf(m-12),step*8*.9,'triangle',pad,mg)}
  if(md==='town'){note(nxt,mf(c[PAT[stp]]+12),.35,'triangle',.07,mg);if(stp%2===0)note(nxt,mf(c[0]-24),.3,'sine',.07,mg)}
  else if(md==='night'){if(stp%2===0)note(nxt,mf(c[PAT[stp]]+12),1.1,'sine',.05,mg)}
  else if(md==='combat'){note(nxt,mf(c[PAT[stp]]+12),.25,'square',.025,mg);if(stp%2===0){const o=AC.createOscillator(),gn=AC.createGain();o.type='sine';o.frequency.setValueAtTime(110,nxt);o.frequency.exponentialRampToValueAtTime(45,nxt+.15);gn.gain.setValueAtTime(.25,nxt);gn.gain.exponentialRampToValueAtTime(.0001,nxt+.18);o.connect(gn);gn.connect(mg);o.start(nxt);o.stop(nxt+.2)}}
  else note(nxt,mf(c[PAT[stp]]+12),.7,'sine',.06,mg);
  stp++;nxt+=step;if(stp>=8){stp=0;bar++}}};
})();
