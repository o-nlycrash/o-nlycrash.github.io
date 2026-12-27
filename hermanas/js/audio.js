/* Sonidos y musica hechos con codigo + voces (grabadas por la familia o la voz del iPad) */
'use strict';
const CFG=Object.assign({mus:.5,efe:.8,voz:true,lim:0,ing:true},JSON.parse(localStorage.getItem('h_cfg')||'{}'));if(!CFG.v8){CFG.v8=1;CFG.mon=false}
function guardaCfg(){try{localStorage.setItem('h_cfg',JSON.stringify(CFG))}catch(e){}}
const FRASES={
 hola:'¡Hola! ¡Vamos a jugar!',salon:'¡Vamos a bañar a las mascotas!',burbujas:'¡A reventar burbujas!',
 vestidor:'¡Vamos a vestirnos!',cofre:'¡Toquen las dos manitas juntas!',desfile:'¡Qué bonitos! ¡Comienza el desfile!',
 ingles:'¡Vamos a aprender inglés!',acertijos:'¡Hora de los acertijos!',contar:'¡Vamos a contar!',letras:'¡Vamos a escribir letras!',pintar:'¡Pinten y su dibujo cobra vida!',musica:'¡Vamos a hacer música!',cocina:'¡A cocinar!',granja:'¡Vamos a sembrar sorpresas!',memoria:'¡Encuentren las parejas!',globo:'¡Vuelen juntas! Aprieten las dos manitas para subir más alto.',formas:'¡Suban las figuras al tren!',album:'¡Su álbum de premios!',cubos:'¡Bienvenidas al mundo de cubos! ¿Quién va a jugar?',
 bien:'¡Muy bien!',dormir:'Es hora de descansar. ¡Hasta mañana!'};
const VV='4';/* sube cuando se regraban las voces */
const hz=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
const A={ac:null,m:null,s:null,noise:null,loops:{},voces:{},
 sesion(t){try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}},
 start(){
  if(!this.ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
   this.sesion('playback');
   const a=this.ac=new C(),k=a.createDynamicsCompressor();k.connect(a.destination);
   this.m=a.createGain();this.s=a.createGain();this.v=a.createGain();this.m.connect(k);this.s.connect(k);this.v.connect(k);this.vol();
   const b=this.noise=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   this.next=a.currentTime+.1;this.cargaVoces();
   setInterval(()=>this.musica(),120)}
  if(this.ac.state!=='running'&&!document.hidden&&!this.mudo)this.ac.resume().catch(()=>{})},
 vol(){if(!this.ac)return;if(this.mudo){this.m.gain.value=0;return}this.m.gain.value=CFG.mus*.32;this.s.gain.value=CFG.efe*.8;this.v.gain.value=1.3},
 tone(f,dur=.2,o={}){const a=this.ac;if(!a||a.state!=='running')return;const t=o.at||a.currentTime+(o.d||0),x=a.createOscillator(),g=a.createGain();
  x.type=o.type||'sine';x.frequency.setValueAtTime(f,t);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.v||.3,t+(o.a||.008));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  x.connect(g);g.connect(o.bus||this.s);x.start(t);x.stop(t+dur+.03)},
 ruido(dur,f,v,q=1,d=0){const a=this.ac;if(!a||a.state!=='running')return;const t=a.currentTime+d,x=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();
  x.buffer=this.noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  x.connect(b);b.connect(g);g.connect(this.s);x.start(t,Math.random());x.stop(t+dur)},
 /* viento: mas fuerte y agudo con la velocidad */
 viento(v){const a=this.ac;if(!a||!this.noise)return;let w=this.vie;if(!w){if(v<2)return;const x=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();x.buffer=this.noise;x.loop=true;b.type='bandpass';b.Q.value=.9;g.gain.value=0;x.connect(b);b.connect(g);g.connect(this.s);x.start();w=this.vie={b,g,u:-1}}const u=Math.round(v*2)/2;if(u===w.u)return;w.u=u;w.b.frequency.setTargetAtTime(260+u*75,a.currentTime,.09);w.g.gain.setTargetAtTime(u<2?0:Math.min(.55,(u-2)*.05),a.currentTime,.09)},
 loop(n,on){const a=this.ac;if(!a)return;let l=this.loops[n];
  if(!l){if(!on)return;const x=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();x.buffer=this.noise;x.loop=true;
   b.type=n==='agua'?'highpass':'bandpass';b.frequency.value=n==='agua'?2200:520;b.Q.value=.6;g.gain.value=0;x.connect(b);b.connect(g);g.connect(this.s);x.start();l=this.loops[n]={g,on:false}}
  if(l.on!==on){l.on=on;l.g.gain.setTargetAtTime(on?(n==='agua'?.13:.3):0,a.currentTime,.06)}},
 esc:[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5],
 pop(i){const f=this.esc[i%8];this.tone(f,.35,{v:.28,type:'triangle'});this.tone(380,.07,{to:1100,v:.25})},
 toca(){this.tone(660,.12,{to:990,v:.22,type:'triangle'})},
 boing(){this.tone(180,.35,{to:520,v:.28,type:'triangle'})},
 brillo(){[0,2,4,5,7].forEach((k,i)=>this.tone(this.esc[k],.4,{d:i*.06,v:.16}))},
 fanfarria(){[0,2,3,5,3,5,7].forEach((k,i)=>this.tone(this.esc[k],.45,{d:i*.12,v:.22,type:'triangle'}))},
 splash(){this.ruido(.35,1200,.4,.7)},munch(){for(let i=0;i<3;i++)this.ruido(.09,900+i*150,.5,1.5,i*.17)},
 frota(){this.tone(700+Math.random()*500,.09,{to:1300,v:.08})},cepilla(){this.ruido(.12,3200,.18,1.2)},
 animal(k){const t=(f,to,d,o={})=>this.tone(f,d,Object.assign({to,v:.2,type:'triangle'},o));
  if(k==='gato'){t(620,980,.18);t(980,560,.35,{d:.17})}
  else if(k==='perro'){t(420,210,.12,{type:'sawtooth',v:.13});t(440,200,.13,{type:'sawtooth',v:.13,d:.2})}
  else if(k==='conejo'){t(900,1400,.09);t(1000,1500,.09,{d:.13})}
  else if(k==='unicornio'){this.brillo()}
  else if(k==='dino'){t(170,95,.5,{type:'sawtooth',v:.15});t(230,120,.45,{v:.2})}
  else if(k==='pato'){t(520,400,.11,{type:'sawtooth',v:.09});t(520,390,.13,{type:'sawtooth',v:.09,d:.17})}
  else if(k==='pollito'){[0,.12,.24].forEach(d=>t(1700,2300,.07,{d,v:.14}))}
  else if(k==='rana'){t(190,260,.12,{type:'square',v:.08});t(190,280,.16,{type:'square',v:.08,d:.17})}
  else if(k==='vaca'){t(150,190,.25,{type:'sawtooth',v:.12});t(190,130,.5,{type:'sawtooth',v:.12,d:.24})}
  else if(k==='cerdo'){t(300,420,.12,{type:'square',v:.07});t(300,440,.14,{type:'square',v:.07,d:.18})}
  else if(k==='leon'||k==='oso'){t(130,80,.7,{type:'sawtooth',v:.16})}
  else if(k==='elefante'){t(330,760,.5,{type:'sawtooth',v:.09})}
  else if(k==='oveja'){for(let i=0;i<4;i++)t(420,390,.1,{type:'sawtooth',v:.08,d:i*.11})}
  else if(k==='pinguino'){t(700,480,.12);t(700,480,.12,{d:.17})}
  else this.toca()},
 /* caja de musica: melodia tranquila que se inventa sola sobre 4 acordes */
 paso:0,next:0,noche:false,ult:4,
 musica(){const a=this.ac;if(!a||a.state!=='running'||CFG.mus<=0||this.sinMus)return;if(this.next<a.currentTime-.5)this.next=a.currentTime+.05;
  const dt=this.noche?.5:.29,AC=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];
  while(this.next<a.currentTime+.35){const p=this.paso%8,c=AC[(this.paso>>3)%4],o={at:this.next,bus:this.m,a:.012};
   if(p%2===0)this.tone(c[[0,2,1,2][p/2]],1.1*dt+.5,Object.assign({v:.3},o));
   if(p===0)this.tone(c[0]/2,1.6,Object.assign({v:.35,type:'triangle'},o));
   const pr=p===0?.95:p%2?.3:.6;if(Math.random()<pr){this.ult=Math.max(0,Math.min(7,this.ult+Math.round(Math.random()*4-2)));
    this.tone(this.esc[this.ult],.9,Object.assign({v:.3},o));this.tone(this.esc[this.ult]*2,.3,Object.assign({v:.06},o))}
   this.paso++;this.next+=dt}},
 /* voces */
 db(){return new Promise((r,j)=>{const q=indexedDB.open('hermanas',1);q.onupgradeneeded=()=>q.result.createObjectStore('voz');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)})},
 async cargaVoces(){try{const d=await this.db();for(const k in FRASES){const q=d.transaction('voz').objectStore('voz').get(k);
   q.onsuccess=()=>{if(q.result)this.ponVoz(k,q.result).catch(()=>{})}}}catch(e){}},
 async ponVoz(k,ab){this.voces[k]=await this.ac.decodeAudioData(ab.slice(0))},
 async guardaVoz(k,ab){if(ab)await this.ponVoz(k,ab);const d=await this.db();await new Promise((r,j)=>{const t=d.transaction('voz','readwrite');
   if(ab)t.objectStore('voz').put(ab,k);else t.objectStore('voz').delete(k);t.oncomplete=r;t.onerror=()=>j(t.error)});if(!ab)delete this.voces[k]},
 baja(on){if(this.m&&!window.PAUSA&&!this.mudo)this.m.gain.setTargetAtTime(CFG.mus*.32*(on?.35:1),this.ac.currentTime,.1)},
 /* pedir la lista de voces es lento en iPad: se hace una vez */
 vz:{},voz(l){if(this.vz[l])return this.vz[l];const vs=speechSynthesis.getVoices();if(!vs.length)return null;const b=(...q)=>{for(const x of q){const v=vs.find(x);if(v)return v}return null};this.vz.en=b(v=>/Samantha/i.test(v.name),v=>/en[-_]US/i.test(v.lang),v=>/^en/i.test(v.lang));this.vz.es=b(v=>/Paulina/i.test(v.name),v=>/es[-_]MX/i.test(v.lang),v=>/^es/i.test(v.lang));return this.vz[l]},
 hab:0,hablando(){return performance.now()<this.hab},
 /* lista de [idioma, texto]; interrumpe lo anterior */
 /* cada frase viene ya grabada (voz/) o la manda el servidor; la voz del iPad solo si no hay otra, porque congela el juego */
 tonoH:1.6,clips:new Map(),
 async clip(l,t,g){const h=g||hz(l+'|'+t);if(typeof VOZ==='undefined'||!VOZ.has(h)||!this.ac)return null;if(this.clips.has(h))return this.clips.get(h);const p=fetch('voz/'+h+'.mp3?'+VV).then(q=>q.ok?q.arrayBuffer():Promise.reject()).then(b=>this.dec(b)).catch(()=>{this.clips.delete(h);return null});this.clips.set(h,p);if(this.clips.size>60)this.clips.delete(this.clips.keys().next().value);return p},
 dec(b){return new Promise((s,n)=>{const p=this.ac.decodeAudioData(b,s,n);if(p&&p.catch)p.catch(n)})},
 trae(x){if(x[0]==='pausa')return null;const lim_=(p,ms)=>Promise.race([p,new Promise(s=>setTimeout(()=>s(null),ms))]);if(x[3])return lim_(Promise.resolve(x[3]).then(b=>{if(!b)return this.clip(x[0],x[1]);if(b.g)return this.clip(0,0,b.g);const q=atob(b),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);return this.dec(u.buffer)}).catch(()=>null),9000);return lim_(this.clip(x[0],x[1]),2600)},
 suena(b,x){return new Promise(fin=>{const a=this.ac,s=this.vs=a.createBufferSource(),k=1+((x[2]||this.tonoH)-1)*.32;s.buffer=b;s.playbackRate.value=k;s.connect(this.v);const ms=b.duration/k*1000;this.hab=performance.now()+ms+1200;const t=setTimeout(fin,ms+350);s.onended=()=>{clearTimeout(t);fin()};s.start()})},
 lee(x){return new Promise(fin=>{if(!window.speechSynthesis)return fin();const u=new SpeechSynthesisUtterance(x[1]);u.lang=x[0]==='en'?'en-US':'es-MX';u.voice=this.voz(x[0])||null;u.pitch=x[2]||this.tonoH;u.rate=x[0]==='en'?.85:.97;const ms=x[1].length*105+1600;this.hab=performance.now()+ms;this.tts=true;const t=setTimeout(()=>{try{speechSynthesis.cancel()}catch(e){}fin()},ms);u.onend=u.onerror=()=>{clearTimeout(t);fin()};speechSynthesis.speak(u)})},
 habla(l,o={}){if(!CFG.voz||document.hidden)return null;this.calla();const nu=this.nu,q=[];let cerr=!o.abierta,des=null;const avisa=()=>{if(des){const f=des;des=null;f()}},yo={mas:x=>{q.push([x,this.trae(x)]);avisa()},fin:()=>{cerr=true;avisa()},vive:()=>nu===this.nu};l.forEach(yo.mas);this.hab=performance.now()+9500;this.baja(true);
  (async()=>{let n=0;while(nu===this.nu){if(n>=q.length){if(cerr)break;this.hab=performance.now()+13000;await Promise.race([new Promise(s=>des=s),new Promise(s=>setTimeout(s,12000))]);if(n>=q.length)break;continue}const[x,p]=q[n++];if(x[0]==='pausa'){this.hab=performance.now()+x[1]+1500;await new Promise(s=>setTimeout(s,x[1]));continue}if(n>1&&q[n-2][0][0]!=='pausa')await new Promise(s=>setTimeout(s,x[0]==='en'||q[n-2][0][0]==='en'?330:200));if(nu!==this.nu)return;this.hab=performance.now()+9500;const b=await p;if(nu!==this.nu)return;if(b)await this.suena(b,x);else await this.lee(x)}if(nu===this.nu){this.hab=0;this.vs=null;this.baja(false)}})();return yo},
 nombre(k){const n=nom(k);this.habla(CFG.ing?[['es',n[0]],['en',n[1]]]:[['es',n[0]]])},
 calla(){this.nu=(this.nu||0)+1;this.baja(false);try{if(this.vs)this.vs.stop()}catch(e){}this.vs=null;this.hab=0;if(this.tts){this.tts=false;try{speechSynthesis.cancel()}catch(e){}}},
 di(k,txt){if(!CFG.voz||document.hidden)return;
  if(this.voces[k]&&this.ac){this.calla();const x=this.vs=this.ac.createBufferSource();x.buffer=this.voces[k];x.connect(this.v);x.start();return}
  const t=txt||FRASES[k];if(!t)return;
  if(txt&&(this.hablando()||this.vs&&performance.now()<this.vfin))return;
  this.habla([['es',t]])}
};
document.addEventListener('visibilitychange',()=>{if(!A.ac)return;if(document.hidden){A.calla();A.ac.suspend()}else A.ac.resume().catch(()=>{})});
