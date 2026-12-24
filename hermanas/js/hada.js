/* La hadita: oye con el microfono, pregunta al servidor de la familia y ensena ingles.
   Si no hay internet, codigo o clave, sigue funcionando con sus propias frases. */
'use strict';
const AMIGA={url:location.hostname==='localhost'&&window.AMIGA_URL||'https://hermanas-amiga.mashauriona.workers.dev',cod:localStorage.getItem('h_fam')||'',est:'apagada',rec:null,
 async pide(r,d,ms=20000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const q=await fetch(this.url+r,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({cod:this.cod},d)),signal:c.signal});return await q.json()}catch(e){return{error:'red'}}finally{clearTimeout(t)}},
 async revisa(){if(!this.cod)return this.est='apagada';const r=await this.pide('/hola',{},9000);return this.est=r.ok?(r.clave?'lista':'sinclave'):r.error==='codigo'?'codigo':'red'},
 async pon(c){this.cod=c.toUpperCase().replace(/[^A-Z2-9]/g,'');const e=await this.revisa();if(e==='codigo')this.cod='';else{localStorage.setItem('h_fam',this.cod);if(!RED.cod)RED.conecta(this.cod.slice(0,8),true)}return e},
 quita(){this.cod='';localStorage.removeItem('h_fam');this.est='apagada'},
 /* graba hasta que deja de hablar; devuelve WAV de 16 kHz en base64, o null si no se oyo nada */
 async oye(alNivel){if(this.rec)return null;A.start();const R=this.rec={fin:false};let st,src,sp,z;const ac=A.ac;A.calla();A.sesion('play-and-record');A.mudo=true;if(A.m)A.m.gain.value=0;
  const limpia=()=>{try{sp&&sp.disconnect();src&&src.disconnect();z&&z.disconnect()}catch(e){}if(st)st.getTracks().forEach(t=>t.stop());A.sesion('playback');A.mudo=false;A.vol();this.rec=null};
  try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(R.fin){limpia();return null}
   src=ac.createMediaStreamSource(st);sp=ac.createScriptProcessor(4096,1,1);z=ac.createGain();z.gain.value=0;src.connect(sp);sp.connect(z);z.connect(ac.destination);
   const tr=[],sr=ac.sampleRate;let n=0,piso=.006,hab=0,sil=0;R.para=()=>{R.fin=true};
   await new Promise(ok=>{R.listo=ok;const lim=setTimeout(ok,11000);sp.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0),d=x.length/sr;let s=0;for(let i=0;i<x.length;i++)s+=x[i]*x[i];const v=Math.sqrt(s/x.length);tr.push(new Float32Array(x));n+=d;if(alNivel)alNivel(Math.min(1,v*9));
     if(n<.35)piso=Math.min(.02,Math.max(piso,v));if(v>Math.max(.012,piso*2.2)){hab+=d;sil=0}else sil+=d;if(R.fin||n>9||hab>.15&&sil>1.4||!hab&&n>5.5){clearTimeout(lim);ok()}}});
   limpia();if(hab<.12)return null;return this.wav(tr,sr)}
  catch(e){limpia();if(e&&(e.name==='NotAllowedError'||e.name==='SecurityError'))return{permiso:true};console.warn(e);return null}},
 para(){if(this.rec){this.rec.fin=true;if(this.rec.para)this.rec.para()}},
 wav(tr,sr){let L=0;tr.forEach(t=>L+=t.length);const x=new Float32Array(L);let o=0;tr.forEach(t=>{x.set(t,o);o+=t.length});const k=sr/16000,m=Math.floor(L/k),b=new DataView(new ArrayBuffer(44+m*2)),w=(p,s)=>{for(let i=0;i<s.length;i++)b.setUint8(p+i,s.charCodeAt(i))};
  w(0,'RIFF');b.setUint32(4,36+m*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,m*2,true);
  for(let i=0;i<m;i++){const a=Math.floor(i*k),z=Math.max(a+1,Math.floor((i+1)*k));let s=0;for(let j=a;j<z&&j<L;j++)s+=x[j];s/=z-a;b.setInt16(44+i*2,Math.max(-1,Math.min(1,s))*32767,true)}
  const u=new Uint8Array(b.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}};
setTimeout(()=>AMIGA.revisa(),1500);setInterval(()=>{if(AMIGA.cod&&!['lista','codigo'].includes(AMIGA.est)&&!document.hidden)AMIGA.revisa()},60000);
/* ---------- lo que pide la hadita ---------- */
const HADA=[{n:'Lila',tono:1.65,m:{pelo:2,cpelo:5,piel:1,ropa:1,pat:3,acc:5}},{n:'Mimi',tono:1.4,m:{pelo:0,cpelo:2,piel:2,ropa:3,pat:2,acc:1}}];
const CUB_COL={rojo:['rojo','rojos','red'],azul:['azul','azules','blue'],amarillo:['amarillo','amarillos','yellow'],verde:['verde','verdes','green'],rosa:['rosa','rosas','pink'],morado:['morado','morados','purple'],blanco:['blanco','blancos','white']};
const BRAVO=[['¡Muy bien!','Very good!'],['¡Lo lograste!','You did it!'],['¡Qué lista eres!','Great job!'],['¡Súper!','Awesome!'],['¡Bravo!','Yay!']];
const ING=[['hola','hello'],['adiós','bye bye'],['por favor','please'],['gracias','thank you'],['feliz','happy'],['amiga','friend'],['hermana','sister'],['arriba','up'],['abajo','down'],['grande','big'],['chiquito','small'],['jugar','play']];
const plu=(n,s,p)=>n===1?s:p;
/* cada tarea: k evento, que detalle, n veces, frases y dibujo */
function tareaNueva(p,o={}){const nv=nivel('hada'),t=o.t,N1=o.n||0;
 if(t==='color'){const q=CUB_COL[o.que]?o.que:pick(Object.keys(CUB_COL)),c=CUB_COL[q],n=N1||1+(rnd(Math.min(5,1+nv))|0);return{t,k:'poner',que:q,n,es:n===1?`Pon un cubo ${c[0]}.`:`Pon ${NUM[n][0]} cubos ${c[1]}.`,en:c[2][0].toUpperCase()+c[2].slice(1)+'!',pal:[c[0],c[2]],ic:q}}
 if(t==='animal'){const l=['vaca','oveja','cerdo','pollito','conejo','unicornio','gato','perro'],q=l.includes(o.que)?o.que:pick(l),d=D[q];return{t,k:'animal',que:q,n:1,es:`¿Dónde está ${['vaca','oveja'].includes(q)?'la':'el'} ${d[0]}? ¡Búscalo y tócalo!`.replace(/(vaca|oveja)\? ¡Búscalo y tócalo/,'$1? ¡Búscala y tócala'),en:d[1][0].toUpperCase()+d[1].slice(1)+'!',pal:d,ic:q}}
 if(t==='flor'){const am=/amar/.test(o.que||'')||!o.que&&Math.random()<.5,n=N1||1+(rnd(3)|0);return{t,k:'recoge',que:am?'flora':'florr',n,es:n===1?`¿Me traes una flor ${am?'amarilla':'rosa'}?`:`¿Me traes ${NUM[n][0]} flores ${am?'amarillas':'rosas'}?`,en:(am?'Yellow':'Pink')+plu(n,' flower!',' flowers!'),pal:['flor '+(am?'amarilla':'rosa'),(am?'yellow':'pink')+' flower'],ic:am?'flora':'florr'}}
 if(t==='saltar'){const n=N1||3;return{t,k:'salto',n,es:`¡Salta ${NUM[n][0]} ${plu(n,'vez','veces')} conmigo! Es el botón verde.`,en:'Jump!',pal:['saltar','jump'],ic:'%salto'}}
 if(t==='torre'){const n=Math.max(2,N1||2+(rnd(Math.min(4,nv+1))|0));return{t,k:'torre',n,alto:true,es:`Hagamos una torre de ${NUM[n][0]} cubos, uno arriba del otro.`,en:'Up, up, up!',pal:['arriba','up'],ic:'morado'}}
 if(t==='madera')return{t,k:'madera',n:N1||2,es:'Toca el tronco de un árbol para juntar madera.',en:'Tree!',pal:['árbol','tree'],ic:'arbol'};
 if(t==='sembrar')return{t,k:'sembrar',n:N1||2,es:'Vamos a sembrar semillas en el pasto.',en:'Seeds!',pal:['semilla','seed'],ic:'semilla'};
 if(t==='cofre')return{t,k:'cofre',n:1,es:'¡Busquemos un cofre del tesoro! Sígueme.',en:'Treasure!',pal:['tesoro','treasure'],ic:'cofre'};
 if(t==='estrella')return{t,k:'estrella',n:1,es:'¡Hay una estrella escondida! Sígueme.',en:'Star!',pal:['estrella','star'],ic:'estrella'};
 if(t==='junta')return{t,k:'junta',n:1,es:'Ve con tu hermana y párate junto a ella.',en:'Sister!',pal:['hermana','sister'],ic:'corazon'};
 return{t:'dormir',k:'dormir',n:1,es:'Ya es de noche. Toca la cama de la casita para dormir.',en:'Good night!',pal:['buenas noches','good night'],ic:'cama'}}
