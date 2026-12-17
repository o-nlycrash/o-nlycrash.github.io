/* Sonido de Mundo de Alba: todo sintetizado con WebAudio (sin archivos). window.SFX */
(function(){
const SFX=window.SFX={on:1,mus:1,vol:.7,ctx:null,mood:'',_m:null};
let AC=null,master=null,musG=null,sfxG=null,last={};
function init(){if(AC)return AC;try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
 master=AC.createGain();master.gain.value=SFX.vol;master.connect(AC.destination);
 sfxG=AC.createGain();sfxG.gain.value=.9;sfxG.connect(master);musG=AC.createGain();musG.gain.value=SFX.mus?.16:0;musG.connect(master);SFX.ctx=AC;return AC}
function wake(){const a=init();if(a&&a.state==='suspended')a.resume();if(a&&!SFX._m)startMusic()}
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,wake,{passive:true}));
function env(g,t,a,d,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function tone(f,d,type,v,t0,f2){const t=AC.currentTime+(t0||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.005,d,v);o.connect(g);g.connect(sfxG);o.start(t);o.stop(t+d+.05)}
let nb=null;function noiseBuf(){if(nb)return nb;nb=AC.createBuffer(1,AC.sampleRate*.6,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return nb}
function noise(d,v,fl,fh,t0,q){const t=AC.currentTime+(t0||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type='bandpass';f.frequency.setValueAtTime(fl,t);if(fh)f.frequency.exponentialRampToValueAtTime(fh,t+d);f.Q.value=q||1;env(g,t,.004,d,v);s.connect(f);f.connect(g);g.connect(sfxG);s.start(t);s.stop(t+d+.05)}
const S={
 hit:()=>{noise(.12,.5,900,300,0,.8);tone(150,.1,'triangle',.4,0,60)},
 crit:()=>{noise(.18,.6,1500,300,0,.7);tone(220,.16,'sawtooth',.3,0,70)},
 hurt:()=>{tone(180,.18,'sawtooth',.35,0,70);noise(.14,.4,500,200,0,.8)},
 block:()=>{tone(700,.08,'square',.2,0,500);noise(.06,.3,3000,1500,0,2)},
 swing:()=>noise(.14,.18,1800,500,0,1.2),
 shoot:()=>{noise(.1,.25,2500,900,0,1.5);tone(420,.1,'triangle',.15,0,180)},
 magic:()=>{tone(520,.35,'sine',.28,0,1100);tone(780,.3,'triangle',.14,.04,1500);noise(.25,.1,4000,1500,0,3)},
 fire:()=>{noise(.45,.4,600,2200,0,.6);tone(140,.4,'sawtooth',.18,0,300)},
 ice:()=>{tone(1400,.3,'sine',.2,0,2600);tone(2100,.25,'triangle',.12,.03,3200);noise(.2,.15,6000,3000,0,3)},
 heal:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.28,'sine',.2,i*.07))},
 buff:()=>{tone(330,.3,'triangle',.25,0,660);tone(495,.3,'triangle',.2,.08,990)},
 aoe:()=>{tone(90,.5,'sawtooth',.35,0,40);noise(.5,.4,400,100,0,.5)},
 kill:()=>{tone(300,.25,'triangle',.25,0,90)},
 coin:()=>{tone(1320,.1,'square',.12,0,0);tone(1760,.18,'square',.12,.07)},
 loot:()=>{tone(880,.08,'triangle',.2,0,0);tone(1175,.14,'triangle',.2,.06)},
 level:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.4,'triangle',.25,i*.1));tone(262,.9,'sine',.2,0)},
 click:()=>tone(660,.05,'square',.08),
 open:()=>{tone(440,.08,'triangle',.12,0,0);tone(660,.1,'triangle',.12,.05)},
 buy:()=>{tone(988,.08,'square',.1,0,0);tone(1319,.14,'square',.1,.06)},
 sail:()=>{noise(1.2,.25,300,900,0,.4);tone(110,1,'sine',.2,0,160)},
 door:()=>{tone(120,.2,'square',.2,0,80);noise(.15,.2,600,200,0,1)},
 die:()=>{tone(330,.9,'sawtooth',.3,0,60);tone(165,1.1,'sine',.3,0,40)},
 step:()=>noise(.05,.05,400,250,0,1)
};
SFX.play=(n,gap)=>{if(!SFX.on||!AC||AC.state!=='running')return;const t=performance.now();if(last[n]&&t-last[n]<(gap||60))return;last[n]=t;const f=S[n];if(f)try{f()}catch(e){}};
/* ---- musica generativa: pad lento por ambiente ---- */
const SC={town:[0,2,4,7,9,12],wild:[0,2,3,7,9,10],cave:[0,1,5,7,8],sea:[0,2,7,9],ruin:[0,3,5,6,10]};
const BASE={town:196,wild:174.6,cave:110,sea:146.8,ruin:123.5};
let vs=[];
function note(f,dur,v,type){const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();o.type=type||'sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*1.004;lp.type='lowpass';lp.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(musG);o.start(t);o2.start(t);o.stop(t+dur+.1);o2.stop(t+dur+.1)}
function startMusic(){if(SFX._m||!AC)return;let n=0;SFX._m=setInterval(()=>{if(!SFX.mus||!SFX.on||AC.state!=='running'||document.hidden)return;const m=SFX.mood||'wild',sc=SC[m]||SC.wild,b=BASE[m]||196;n++;
 const deg=sc[Math.floor(Math.random()*sc.length)],oct=Math.random()<.3?2:1;note(b*Math.pow(2,deg/12)*oct,6+Math.random()*3,.5,m==='cave'?'sine':'triangle');
 if(n%3===0)note(b/2,10,.55,'sine');if(m==='town'&&Math.random()<.5)note(b*2*Math.pow(2,sc[Math.floor(Math.random()*sc.length)]/12),2.5,.25,'sine')},2600)}
SFX.setMood=m=>{if(m!==SFX.mood)SFX.mood=m};
SFX.apply=()=>{if(!AC)return;master.gain.value=SFX.on?SFX.vol:0;musG.gain.value=SFX.mus?.16:0};
})();
