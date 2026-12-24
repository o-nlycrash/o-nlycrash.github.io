/* Modo en linea entre los iPads de la familia. Solo entra quien tenga el codigo; no hay chat ni nombres. */
'use strict';
const RED={on:false,cod:localStorage.getItem('h_sala')||'',estado:'apagado',peers:{},pid:'',b:{},oy:{},nE:0,ult:0,firma:'',
 LET:'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
 nuevo(){const a=crypto.getRandomValues(new Uint32Array(8));return[...a].map(x=>this.LET[x%32]).join('')},
 limpia:c=>c.toUpperCase().replace(/[^A-Z2-9]/g,''),
 avisa(e){this.estado=e;if(this.alCambiar)this.alCambiar(e)},
 async bd(){ // base de datos real, o una de mentira entre pestanas para pruebas en localhost
  if(this.DB)return this.DB;
  const q=new URLSearchParams(location.search);
  if(location.hostname==='localhost'&&window.BD_PRUEBA)return this.DB=window.BD_PRUEBA;
  const F=await import('./firebase.min.js');
  const app=F.initializeApp({apiKey:'AIzaSyC-jg-0ZUwjVeDyP_8EWNSMPf6KNDFaXyQ',authDomain:'ciudad-onlycrash.firebaseapp.com',projectId:'ciudad-onlycrash',databaseURL:'https://ciudad-onlycrash-default-rtdb.firebaseio.com',appId:'1:973301798555:web:22b39f9461658c0aa7183e'},'hermanas'+(q.get('ses')||''));
  const au=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence]});await au.authStateReady();if(!au.currentUser)await F.signInAnonymously(au);
  const db=F.getDatabase(app),r=p=>F.ref(db,p);
  return this.DB={uid:au.currentUser.uid,get:async p=>(await F.get(r(p))).val(),set:(p,v)=>F.set(r(p),v),upd:(p,v)=>F.update(r(p),v),del:p=>F.remove(r(p)),hora:F.serverTimestamp(),
   val:(p,f)=>F.onValue(r(p),s=>f(s.val())),hijos:(p,f)=>{const a=F.onChildAdded(r(p),s=>f(s.key,s.val())),b=F.onChildChanged(r(p),s=>f(s.key,s.val())),c=F.onChildRemoved(r(p),s=>f(s.key,null));return()=>{a();b();c()}},alSalir:p=>F.onDisconnect(r(p)).remove(),
   red:f=>F.onValue(r('.info/connected'),s=>f(!!s.val()))}},
 /* lee la sala sin bajar lo guardado de otros dias */
 async sala(d,S){const k=['h','gu','g2u','g3u','b','dia','vu'],v=await Promise.all(k.map(q=>d.get(S+'/'+q)));if(!v[0])return null;const o={};k.forEach((q,i)=>{if(v[i]!==null&&v[i]!==undefined)o[q]=v[i]});return o},
 /* cada dia el mundo amanece limpio; lo construido se guarda 7 dias para pedirselo a la hadita */
 hoy(){const f=new Date();return f.getFullYear()+'-'+String(f.getMonth()+1).padStart(2,'0')+'-'+String(f.getDate()).padStart(2,'0')},
 async diario(d,S,s){const h=this.hoy(),b=s.b||{};if(s.dia===h)return;const u={dia:h},n=Object.keys(b);
  if(s.dia&&s.dia<h&&n.length){u['g/'+s.dia]=JSON.stringify(b);u.vu=s.dia;u.b=null;const l=new Date(Date.now()-8*864e5).toISOString().slice(0,10),v=await d.get(S+'/vd')||{};v[s.dia]=n.length;for(const k in v)if(k<l){delete v[k];u['g/'+k]=null}u.vd=v}
  else if(s.dia>h)return;
  await d.upd(S,u);s.dia=h;if(u.vu){s.vu=u.vu;s.b=null}},
 async guardados(){try{if(this.on)return await this.DB.get(this.S+'/vd')||{};const v=JSON.parse(localStorage.getItem('h_viejo')||'{}'),o={};for(const k in v)o[k]=Object.keys(v[k]).length;return o}catch(e){return{}}},
 async guardado(k){try{if(this.on){const t=await this.DB.get(this.S+'/g/'+k);return t?JSON.parse(t):null}return JSON.parse(localStorage.getItem('h_viejo')||'{}')[k]||null}catch(e){return null}},
 async conecta(cod,crear){cod=this.limpia(cod);if(cod.length!==8){this.avisa('El código tiene 8 letras o números.');return false}
  if(this.on)await this.apaga(true);this.avisa('Conectando…');
  try{const d=await Promise.race([this.bd(),new Promise((_,j)=>setTimeout(()=>j(new Error('lento')),15000))]),S='coop/hermanas_'+cod,s=await this.sala(d,S);
   if(!s){if(!crear){this.avisa('Ese código no existe. Revísalo o crea uno nuevo.');return false}await d.set(S,{h:d.uid,v:1,dia:this.hoy()})}
   else if(![s.h,s.gu,s.g2u,s.g3u].includes(d.uid)){const l=['gu','g2u','g3u'].find(k=>!s[k]);if(!l){this.lleno=true;this.trasp=s.b||null;this.avisa('Ya hay 4 iPads con ese código. Crea uno nuevo.');return false}await d.set(S+'/'+l,d.uid)}
   if(s)await this.diario(d,S,s);this.vu=s&&s.vu||'';this.dia=this.hoy();
   this.S=S;this.cod=cod;localStorage.setItem('h_sala',cod);this.pid=Math.random().toString(36).slice(2,10);this.peers={};this.on=true;this.t0=Date.now();this.off=[];
   const pe=JSON.parse(localStorage.getItem('h_pend')||'{}'),loc=this.trasp||(window.CUBOS_EDITS?window.CUBOS_EDITS():JSON.parse(localStorage.getItem('h_cubos')||'{}'));this.trasp=null;
   /* el mundo de la sala manda; lo que se construyo sin conexion se agrega */
   const sb=(s&&s.b)||{},sube=s&&(s.b||s.dia)?pe:loc;const up={};for(const k in sube)up[k]=sube[k];if(Object.keys(up).length)await d.upd(S+'/b',up);localStorage.setItem('h_pend','{}');
   this.b=Object.assign({},sb,up);if(this.alMundo)this.alMundo(this.b);localStorage.setItem('h_cubos',JSON.stringify(this.b));
   this.off.push(d.hijos(S+'/b',(k,v)=>{if(v===null){if(!(k in this.b))return;delete this.b[k];if(this.alBloque)this.alBloque(k,null);this.guarda();return}if(this.b[k]===v)return;this.b[k]=v;if(this.alBloque)this.alBloque(k,v);this.guarda()}));
   this.off.push(d.hijos(S+'/p',(k,v)=>{if(k===this.pid)return;if(!v)delete this.peers[k];else{const a=this.peers[k]||{};this.peers[k]=Object.assign(v,{vis:performance.now(),j:(v.j||[]),an:a.an,bx:a.bx})}}));
   this.off.push(d.hijos(S+'/e',(k,v)=>{if(!v||v.de===this.pid||k in this.oy)return;this.oy[k]=1;if(v.t>this.t0-6e4&&this.alEvento)this.alEvento(v)}));
   this.off.push(d.val(S+'/m',v=>{if(v&&v.de!==this.pid&&this.alEnts)this.alEnts(v)}));
   if(d.red)this.off.push(d.red(ok=>{if(!this.on)return;if(ok){d.alSalir(S+'/p/'+this.pid);this.firma='';this.avisa('Conectado')}else this.avisa('Buscando internet…')}));else this.avisa('Conectado');
   return true}catch(e){console.warn(e);this.avisa(navigator.onLine===false?'Este iPad no tiene internet.':'No se pudo conectar. Intenta otra vez.');return false}},
 guarda(){clearTimeout(this.tg);this.tg=setTimeout(()=>{try{localStorage.setItem('h_cubos',JSON.stringify(this.b))}catch(e){}},800)},
 async apaga(solo){if(this.on){this.on=false;(this.off||[]).forEach(f=>{try{f()}catch(e){}});try{await this.DB.del(this.S+'/p/'+this.pid)}catch(e){}}this.peers={};if(!solo){this.cod='';localStorage.removeItem('h_sala');this.avisa('apagado')}},
 bloques(o){if(!this.on)return;Object.assign(this.b,o);this.guarda();this.DB.upd(this.S+'/b',o).catch(()=>{const p=JSON.parse(localStorage.getItem('h_pend')||'{}');Object.assign(p,o);localStorage.setItem('h_pend',JSON.stringify(p))})},
 /* el juego se quedo abierto de un dia para otro */
 async amanece(){if(!this.on||this.dia===this.hoy())return;this.dia=this.hoy();try{const s=await this.sala(this.DB,this.S);if(s){await this.diario(this.DB,this.S,s);this.vu=s.vu||'';if(this.alMundo&&!s.b){this.b={};this.alMundo({});this.guarda()}}}catch(e){console.warn(e)}},
 ev(o){if(!this.on)return;const k=this.pid+'_'+(this.nE++),p=this.S+'/e/'+k;this.oy[k]=1;this.DB.set(p,Object.assign({de:this.pid,t:Date.now()},o)).catch(()=>{});setTimeout(()=>{if(this.on)this.DB.del(p).catch(()=>{})},6000)},
 ents(s,h){if(this.on)this.DB.set(this.S+'/m',{de:this.pid,s,h}).catch(()=>{})},
 vivos(){const t=performance.now();return Object.entries(this.peers).filter(([,v])=>t-v.vis<16000)},
 en(e){return this.vivos().filter(([,v])=>v.e===e)},
 /* el iPad con el identificador mas chico mueve a los animales */
 manda(){return!this.on||this.en('cubos').every(([k])=>this.pid<k)},
 pulso(){if(!this.on)return;const t=performance.now();if(t-this.ult<100)return;const s=ESC[esc].estado?ESC[esc].estado():{};const o=Object.assign({e:esc},s),f=JSON.stringify(o);if(f===this.firma&&t-this.ult<5000)return;this.firma=f;this.ult=t;this.DB.set(this.S+'/p/'+this.pid,Object.assign(o,{t:this.DB.hora||t})).catch(()=>{})}};
/* quien juega en este iPad: 0, 1 o 2 (las dos) */
const YO=()=>CFG.yo===undefined?2:CFG.yo,ACT=()=>YO()===2?[0,1]:[YO()];
const cfgM=m=>[m.pelo,m.cpelo,m.piel,m.ropa,m.pat,m.acc].join(''),leeM=s=>{const a=String(s||'000000').split('').map(Number);return{pelo:a[0]%5,cpelo:a[1]%7,piel:a[2]%5,ropa:a[3]%7,pat:a[4]%4,acc:a[5]%6}};
