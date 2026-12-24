/* La hadita: oye con el microfono, pregunta al servidor de la familia y ensena ingles.
   Si no hay internet, codigo o clave, sigue funcionando con sus propias frases. */
'use strict';
const AMIGA={url:location.hostname==='localhost'&&window.AMIGA_URL||'https://hermanas-amiga.mashauriona.workers.dev',cod:localStorage.getItem('h_fam')||'',est:'apagada',rec:null,
 async pide(r,d,ms=20000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const q=await fetch(this.url+r,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({cod:this.cod},d)),signal:c.signal});return await q.json()}catch(e){return{error:'red'}}finally{clearTimeout(t)}},
 papa:false,
 /* entra solo: el servidor reconoce el Wi-Fi de la casa y dice en que mundo estan las hermanas */
 async revisa(){if(this.yendo)return this.yendo;return this.yendo=(async()=>{const r=await this.pide('/entra',{sala:RED.cod},9000);if(!r.ok)return this.est=r.error==='casas'?'casas':'red';this.cod=r.tok;this.papa=r.papa;this.ult=Date.now();try{localStorage.setItem('h_fam',r.tok)}catch(e){}this.est=r.clave?'lista':'sinclave';
  if(r.sala&&(r.sala!==RED.cod||!RED.on)){await RED.conecta(r.sala,true);if(RED.lleno){RED.lleno=false;const q=await this.pide('/entra',{sala:r.sala,lleno:true},9000);if(q.ok)await RED.conecta(q.sala,true)}}return this.est})().finally(()=>{this.yendo=null})},
 async pon(c){const a=this.cod;this.cod=c.toUpperCase().replace(/[^A-Z2-9]/g,'');const r=await this.pide('/hola',{},9000);if(!r.ok){this.cod=a;return r.error==='codigo'?'codigo':'red'}return this.revisa()},
 quita(){this.cod='';this.papa=false;localStorage.removeItem('h_fam');return this.revisa()},
 /* la charla llega renglon por renglon: primero lo que oyo, luego cada frase y su voz */
 async corre(d,alg){const c=new AbortController(),t=setTimeout(()=>c.abort(),22000);try{const r=await fetch(this.url+'/platica',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({cod:this.cod,v:12},d)),signal:c.signal});if(!r.ok)return alg(await r.json().catch(()=>({error:'red'})));const de=new TextDecoder();let b='';const lin=x=>{if(x.trim())alg(JSON.parse(x))};if(r.body&&r.body.getReader){const l=r.body.getReader();for(;;){const{done,value}=await l.read();if(done)break;b+=de.decode(value,{stream:true});const q=b.split('\n');b=q.pop();q.forEach(lin)}lin(b)}else(await r.text()).split('\n').forEach(lin)}catch(e){alg({error:'red'})}finally{clearTimeout(t)}},
 /* graba hasta que deja de hablar; WAV de 16 kHz en base64, o null si no se oyo nada.
    El sonido del juego se apaga del todo mientras tanto: en iPhone, grabar y sonar a la vez hace ruidos y traba.
    La grabacion corre en su propio hilo, fuera del dibujo del juego. */
 async oye(alNivel,alListo){if(this.rec)return null;A.start();const R=this.rec={fin:false,para(){this.fin=true}},ac=A.ac;let st=null,mc=null;A.calla();A.mudo=true;try{await Promise.race([ac.suspend(),new Promise(s=>setTimeout(s,300))])}catch(e){}A.sesion('play-and-record');
  const limpia=async()=>{if(st)st.getTracks().forEach(t=>t.stop());try{if(mc)await mc.close()}catch(e){}A.sesion('playback');await new Promise(s=>setTimeout(s,140));A.mudo=false;try{if(!document.hidden)await Promise.race([ac.resume(),new Promise(s=>setTimeout(s,500))])}catch(e){}A.vol();this.rec=null};
  try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true,channelCount:1}});if(R.fin){await limpia();return null}
   mc=new(window.AudioContext||window.webkitAudioContext)();if(mc.state!=='running')await Promise.race([mc.resume(),new Promise(s=>setTimeout(s,400))]);const src=mc.createMediaStreamSource(st),tr=[],sr=mc.sampleRate;let n=0,piso=.004,hab=0,sil=0,ok;const listo=new Promise(s=>ok=s),lim_=setTimeout(()=>ok(),10500);
   const oido=x=>{const d=x.length/sr;let s=0;for(let i=0;i<x.length;i++)s+=x[i]*x[i];const v=Math.sqrt(s/x.length);tr.push(x);n+=d;if(alNivel)alNivel(Math.min(1,v*9));if(n<.3)piso=Math.min(.02,Math.max(piso,v));if(v>Math.max(.01,piso*2.1)){hab+=d;sil=0}else sil+=d;if(R.fin||n>8||hab>.15&&sil>.85||!hab&&n>5)ok()};
   if(mc.audioWorklet&&window.AudioWorkletNode){const u=URL.createObjectURL(new Blob(['registerProcessor("oido",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(e){const x=e[0][0];if(x){for(let i=0;i<x.length;i++){this.b[this.n++]=x[i];if(this.n===2048){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(2048);this.n=0}}}return true}})'],{type:'text/javascript'}));await mc.audioWorklet.addModule(u);URL.revokeObjectURL(u);const w=new AudioWorkletNode(mc,'oido');w.port.onmessage=e=>oido(e.data);src.connect(w);w.connect(mc.destination)}
   else{const w=mc.createScriptProcessor(4096,1,1);w.onaudioprocess=e=>oido(new Float32Array(e.inputBuffer.getChannelData(0)));src.connect(w);w.connect(mc.destination)}
   if(alListo)alListo();await listo;clearTimeout(lim_);await limpia();if(hab<.1)return null;return this.wav(tr,sr)}
  catch(e){await limpia();if(e&&(e.name==='NotAllowedError'||e.name==='SecurityError'))return{permiso:true};console.warn(e);return null}},
 para(){if(this.rec)this.rec.fin=true},
 wav(tr,sr){let L=0;tr.forEach(t=>L+=t.length);const x=new Float32Array(L);let o=0;tr.forEach(t=>{x.set(t,o);o+=t.length});const k=sr/16000,m=Math.floor(L/k),b=new DataView(new ArrayBuffer(44+m*2)),w=(p,s)=>{for(let i=0;i<s.length;i++)b.setUint8(p+i,s.charCodeAt(i))};
  w(0,'RIFF');b.setUint32(4,36+m*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,m*2,true);
  for(let i=0;i<m;i++){const a=Math.floor(i*k),z=Math.max(a+1,Math.floor((i+1)*k));let s=0;for(let j=a;j<z&&j<L;j++)s+=x[j];s/=z-a;b.setInt16(44+i*2,Math.max(-1,Math.min(1,s))*32767,true)}
  const u=new Uint8Array(b.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}};
setTimeout(()=>AMIGA.revisa(),900);setInterval(()=>{if(!document.hidden&&navigator.onLine!==false&&!AMIGA.rec&&(!['lista','casas'].includes(AMIGA.est)||Date.now()-(AMIGA.ult||0)>6e5))AMIGA.revisa()},25000);
/* ---------- lo que pide la hadita ---------- */
const HADA=[{n:'Lila',tono:1.65,m:{pelo:2,cpelo:5,piel:1,ropa:1,pat:3,acc:5}},{n:'Mimi',tono:1.4,m:{pelo:0,cpelo:2,piel:2,ropa:3,pat:2,acc:1}}];
const CUB_COL={rojo:['rojo','rojos','red'],azul:['azul','azules','blue'],amarillo:['amarillo','amarillos','yellow'],verde:['verde','verdes','green'],rosa:['rosa','rosas','pink'],morado:['morado','morados','purple'],blanco:['blanco','blancos','white']};
const BRAVO=[['¡Muy bien!','Very good!'],['¡Lo lograste!','You did it!'],['¡Qué lista eres!','Great job!'],['¡Súper!','Awesome!'],['¡Bravo!','Yay!']];
const ING=[['hola','hello'],['adiós','bye bye'],['por favor','please'],['gracias','thank you'],['feliz','happy'],['amiga','friend'],['hermana','sister'],['arriba','up'],['abajo','down'],['grande','big'],['chiquito','small'],['jugar','play']];
const plu=(n,s,p)=>n===1?s:p;
/* cada tarea: k evento, que detalle, n veces, frases y dibujo */
function tareaNueva(p,o={}){const nv=nivel('hada'),t=o.t,N1=o.n||0;
 if(t==='color'){const q=CUB_COL[o.que]?o.que:pick(Object.keys(CUB_COL)),c=CUB_COL[q],n=N1||1+(rnd(Math.min(5,1+nv))|0);return{t,k:'poner',que:q,n,es:n===1?`Pon un cubo ${c[0]}.`:`Pon ${NUM[n][0]} cubos ${c[1]}.`,en:c[2][0].toUpperCase()+c[2].slice(1)+'!',pal:[c[0],c[2]],ic:q}}
 if(t==='animal'){const l=['vaca','oveja','cerdo','pollito','conejo','unicornio','gato','perro'],q=l.includes(o.que)?o.que:pick(l),d=D[q];return{t,k:'animal',que:q,n:1,es:['vaca','oveja'].includes(q)?`¿Dónde está la ${d[0]}? ¡Búscala y tócala!`:`¿Dónde está el ${d[0]}? ¡Búscalo y tócalo!`,en:d[1][0].toUpperCase()+d[1].slice(1)+'!',pal:d,ic:q}}
 if(t==='flor'){const am=/amar/.test(o.que||'')||!o.que&&Math.random()<.5,n=N1||1+(rnd(3)|0);return{t,k:'recoge',que:am?'flora':'florr',n,es:n===1?`¿Me traes una flor ${am?'amarilla':'rosa'}?`:`¿Me traes ${NUM[n][0]} flores ${am?'amarillas':'rosas'}?`,en:(am?'Yellow':'Pink')+plu(n,' flower!',' flowers!'),pal:['flor '+(am?'amarilla':'rosa'),(am?'yellow':'pink')+' flower'],ic:am?'flora':'florr'}}
 if(t==='saltar'){const n=N1||3;return{t,k:'salto',n,es:`¡Salta ${NUM[n][0]} ${plu(n,'vez','veces')} conmigo! Es el botón verde.`,en:'Jump!',pal:['saltar','jump'],ic:'%salto'}}
 if(t==='torre'){const n=Math.max(2,N1||2+(rnd(Math.min(4,nv+1))|0));return{t,k:'torre',n,alto:true,es:`Hagamos una torre de ${NUM[n][0]} cubos, uno arriba del otro.`,en:'Up, up, up!',pal:['arriba','up'],ic:'morado'}}
 if(t==='madera')return{t,k:'madera',n:N1||2,es:'Toca el tronco de un árbol para juntar madera.',en:'Tree!',pal:['árbol','tree'],ic:'arbol'};
 if(t==='sembrar')return{t,k:'sembrar',n:N1||2,es:'Vamos a sembrar semillas en el pasto.',en:'Seeds!',pal:['semilla','seed'],ic:'semilla'};
 if(t==='cofre')return{t,k:'cofre',n:1,es:'¡Busquemos un cofre del tesoro! Sígueme.',en:'Treasure!',pal:['tesoro','treasure'],ic:'cofre'};
 if(t==='estrella')return{t,k:'estrella',n:1,es:'¡Hay una estrella escondida! Sígueme.',en:'Star!',pal:['estrella','star'],ic:'estrella'};
 if(t==='junta')return{t,k:'junta',n:1,es:'Ve con tu hermana y párate junto a ella.',en:'Sister!',pal:['hermana','sister'],ic:'corazon'};
 return{t:'dormir',k:'dormir',n:1,es:'Ya es de noche. Toca la cama de la casita para dormir.',en:'Good night!',pal:['buenas noches','good night'],ic:'cama'}}
