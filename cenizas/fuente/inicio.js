// Pantalla de inicio: cuentas, creacion del personaje y guardado en la nube. El juego (juego.js) se carga al entrar.
const V='?v=30', $=i=>document.getElementById(i), FB=globalThis.CZ_FB||'https://www.gstatic.com/firebasejs/10.14.1/';
const VOC=[['Caballero','Espada y escudo. Aguanta más que nadie.'],['Paladín','Ballesta. Pega fuerte desde lejos.'],['Mago','Fuego y rayo. Mucho daño, poca vida.'],['Druida','Hielo y tierra. El mejor curando.']];
const CL=['heroes','deposito','misiones','mapa'].map(k=>`cenizas-${k}-1`);
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}, pon=(k,v)=>{try{localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v));return true}catch(e){return false}}, borra=k=>{try{localStorage.removeItem(k)}catch(e){}}, crudo=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const expDe=n=>Math.round((((n-6)*n+17)*n-12)/6*100), nivDe=e=>{let n=1;while(e>=expDe(n+1))n++;return n};
// ---------- personajes guardados en este dispositivo: uno de invitado y uno por cada cuenta que entre aqui
const suf=s=>':'+s, ficha=s=>{const f=lee('cenizas-pj'+suf(s));return f&&typeof f.n==='string'&&f.voc>=0&&f.voc<4?f:null}, ponFicha=(s,f)=>pon('cenizas-pj'+suf(s),f);
const heroe=(s,voc)=>{const h=lee(CL[0]+(s?suf(s):''));return h&&h[voc]||null}, exp=(s,voc)=>{const h=heroe(s,voc);return h&&isFinite(h.exp)?Math.max(0,h.exp):0};
const quitaPj=s=>{for(const k of CL)borra(k+suf(s));borra('cenizas-pj'+suf(s))}, muevePj=(a,b)=>{for(const k of CL){const v=crudo(k+(a?suf(a):''));if(v)pon(k+suf(b),v)}};
const viejos=()=>{const h=lee(CL[0]);return Array.isArray(h)?h.map(q=>q&&q.exp>0?nivDe(q.exp):0):[]}; // progreso de cuando los cuatro heroes eran de prueba
// ---------- nube
let F=null,db,au,yo=null,sinNube=false,slot=null; const REF=()=>F.doc(db,'cenizas',yo.uid), NOM=k=>F.doc(db,'cenizasNombres',k);
const clave=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ /g,'-');
const listo=(async()=>{ const [{firebaseConfig},A,U,S]=await Promise.all([import(new URL('../firebase-config.js',location.href).href),import(FB+'firebase-app.js'),import(FB+'firebase-auth.js'),import(FB+'firebase-firestore.js')]);
  const ap=A.initializeApp(firebaseConfig,'cenizas'); au=U.getAuth(ap); db=S.getFirestore(ap); F={...U,...S}; // sesion propia: salir de aqui no toca la del otro juego
  await new Promise(ok=>{const q=U.onAuthStateChanged(au,u=>{yo=u;q();ok()})}); })();
const plazo=(p,ms=9000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Object.assign(new Error('tarda'),{code:'tarda'})),ms))]);
const empaca=(s,f)=>{const m=crudo(CL[3]+suf(s))||'',e=Math.floor(exp(s,f.voc));return{niv:Math.min(2000,nivDe(e)),exp:e,d:JSON.stringify({h:heroe(s,f.voc),d:lee(CL[1]+suf(s)),q:lee(CL[2]+suf(s))}),m:m.length<390000?m:''}};
function desempaca(s,c){ const d=JSON.parse(c.d),h=[null,null,null,null]; h[c.voc]=d.h; pon(CL[0]+suf(s),h); d.d?pon(CL[1]+suf(s),d.d):borra(CL[1]+suf(s)); d.q?pon(CL[2]+suf(s),d.q):borra(CL[2]+suf(s)); if(c.m)pon(CL[3]+suf(s),c.m); ponFicha(s,{n:c.n,voc:c.voc,rev:c.rev}); }
// junta lo de la nube con lo de este dispositivo; devuelve la ficha o null si la cuenta no tiene personaje
async function trae(){ const s=yo.uid,f=ficha(s); sinNube=false; let c; try{const q=await plazo(F.getDoc(REF()));c=q.exists()?q.data():null}catch(e){sinNube=true;return f}
  if(c){ const mia=f&&!f.cedido&&f.n===c.n&&f.voc===c.voc&&f.rev>0&&(f.rev===c.rev||f.sucio&&exp(s,f.voc)>c.exp); if(mia)ponFicha(s,{...f,rev:c.rev});else desempaca(s,c); return ficha(s) }
  if(f&&f.rev>0){quitaPj(s);return null} // se borro desde otro dispositivo
  return f; }
async function estrena(f){ const k=clave(f.n),b=F.writeBatch(db); if((await plazo(F.getDoc(NOM(k)))).exists())throw{code:'nombre'};
  b.set(NOM(k),{uid:yo.uid}); b.set(REF(),{n:f.n,k,voc:f.voc,rev:1,...empaca(yo.uid,f),at:F.serverTimestamp(),cr:F.serverTimestamp()}); await plazo(b.commit()); ponFicha(yo.uid,{n:f.n,voc:f.voc,rev:1}); }
let subiendo=null,ultimo='';
function sube(ya){ if(!yo||slot!==yo.uid||subiendo||cedido)return subiendo; const f=ficha(slot); if(!f)return; const p=empaca(slot,f),h=p.d+p.m.length; if(h===ultimo&&!ya)return;
  ponFicha(slot,{...f,sucio:1}); if(!(f.rev>0))return subiendo=estrena(f).then(()=>{ultimo=h;estado('Guardado en tu cuenta')},e=>estado(e&&e.code==='nombre'?'Ese nombre ya es de otro jugador: sal al inicio para elegir otro':SIN)).finally(()=>subiendo=null);
  return subiendo=plazo(F.updateDoc(REF(),{...p,rev:f.rev+1,at:F.serverTimestamp()}),15000).then(()=>{ultimo=h;ponFicha(slot,{n:f.n,voc:f.voc,rev:f.rev+1});estado('Guardado en tu cuenta')},async e=>{ estado(SIN); if(e&&/permission|not-found/.test(e.code)){ const q=await plazo(F.getDoc(REF())).catch(()=>0),r=q&&(q.exists()?q.data().rev:-1); if(q&&r!==f.rev)otro(r<0) } }).finally(()=>subiendo=null); }
const SIN='Sin conexión con tu cuenta: se guarda aquí y se sube después'; let cedido=false;
function otro(borrado){ cedido=true; const f=ficha(slot); ponFicha(slot,{...f,cedido:1}); const d=document.createElement('div');d.id='otro';d.innerHTML='<section role="alertdialog" aria-labelledby="otrt"><h2 id="otrt"></h2><p></p><button></button></section>'; d.querySelector('h2').textContent=borrado?'Este personaje ya no existe':f.n+' entró en otro dispositivo'; d.querySelector('p').textContent=borrado?'Se borró desde otro dispositivo.':'Solo puede jugar en un lugar a la vez. Lo que hagas aquí ya no se guarda.'; const b=d.querySelector('button');b.textContent='Volver al inicio';b.onclick=()=>location.reload(); document.body.append(d);b.focus(); }
const estado=t=>{if(globalThis.CZ){CZ.estado=t;const c=$('cta');if(c)c.firstChild.textContent=t}};
// ---------- pantallas
const M=$('inm'), di=(t,mal)=>{const e=$('ind');if(e){e.textContent=t||'';e.classList.toggle('mal',!!mal)}}; const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const bt=(x,fn,c)=>{const b=el('button',c,x);b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn(b)}finally{b.disabled=false}};return b};
function pinta(...q){ M.replaceChildren(...q.filter(Boolean),Object.assign(el('p'),{id:'ind'})); $('ind').setAttribute('role','status'); }
const tarjeta=(s,f)=>{const d=el('div','pj'),i=el('img');i.src=`voc${f.voc}.webp${V}`;i.alt='';const t=el('div');t.append(el('b','',f.n),el('span','',`${VOC[f.voc][0]} · Nivel ${nivDe(exp(s,f.voc))}`));d.append(i,t);return d};
const APP=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Snapchat/i.test(navigator.userAgent);
async function google(){ if(APP)return di('Google no deja entrar desde el navegador de esta app. Abre el juego en Chrome o Safari, o entra como invitado.',1); if(!F)return di('Todavía no hay conexión con las cuentas. Prueba en unos segundos o entra como invitado.',1);
  di('Abriendo Google…'); try{ yo=(await F.signInWithPopup(au,new F.GoogleAuthProvider())).user; pon('cenizas-ultima','g'); await cuenta(); }
  catch(e){ const c=e&&e.code||''; di(/closed|cancelled/.test(c)?'No terminaste de entrar. Puedes intentarlo otra vez.':/blocked/.test(c)?'Tu navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo otra vez.':'No se pudo entrar con Google. Revisa tu internet e inténtalo otra vez.',1); } }
function portada(){ const g=ficha('inv'); if(g){ pinta(tarjeta('inv',g),bt('Jugar',()=>juega('inv')),bt('Guardar con Google',google,'dos'),el('p','nota','Estás como invitado: este personaje solo vive en este dispositivo.'),pie('inv')) }
  else pinta(bt('Entrar con Google',google),bt('Jugar como invitado',()=>crea('inv'),'dos'),el('p','nota','Con Google tu personaje se guarda y lo sigues en cualquier dispositivo.')); }
function pie(s){ const d=el('div','pie'); if(s!=='inv')d.append(bt('Cambiar de cuenta',async()=>{await F.signOut(au);yo=null;borra('cenizas-ultima');portada()},'tres')); if(!(s!=='inv'&&sinNube))d.append(bt('Borrar personaje',()=>borrar(s),'tres')); return d; }
async function cuenta(){ pinta(el('p','nota','Buscando tu personaje…')); const f=await trae(),g=ficha('inv'); if(f)return entrada(f);
  if(sinNube){pinta(el('p','nota','No pudimos abrir tu cuenta en este momento.'),bt('Reintentar',cuenta),bt('Jugar como invitado',()=>{yo=null;ficha('inv')?portada():crea('inv')},'dos'),pie('nube'));return}
  if(g)return pinta(tarjeta('inv',g),el('p','nota',`Tu cuenta aún no tiene personaje. ¿Llevamos a ${g.n} contigo?`),bt(`Sí, llevar a ${g.n}`,()=>lleva(g.n)),bt('Crear uno nuevo',()=>crea(yo.uid),'dos'));
  crea(yo.uid); }
function entrada(f){ pinta(tarjeta(yo.uid,f),bt('Jugar',async()=>{di('Entrando…');if(!await trae())return cuenta();juega(yo.uid)}),el('p','nota',sinNube?'Sin conexión con tu cuenta: juegas con lo guardado aquí y se sube después.':'Cuenta: '+(yo.email||yo.displayName||'Google')),pie(yo.uid)); }
async function lleva(n){ const g=ficha('inv'),s=yo.uid; di('Llevando a '+n+' a tu cuenta…'); muevePj('inv',s); try{ await estrena({n,voc:g.voc}); quitaPj('inv'); entrada(ficha(s)) }
  catch(e){ quitaPj(s); if(e&&e.code==='nombre')return rebautiza(g); di('No se pudo guardar en tu cuenta. Inténtalo otra vez en un momento.',1); } }
const PROH=/^(admin|adm|gm|cm|moderador|soporte|invitado|onlycrash)\b|put[ao]|mierda|verga|pendej|cabron|culer|nazi|hitler|nigg|fuck|shit|bitch|maric/i, VECINOS=/^(borgan|mirna|tob[ií]as|aldric|osric|padre|sigrid|hakon|severino|garrido|baltasar|nerea|odalys)$/i;
const limpia=t=>t.replace(/\s+/g,' ').trim().split(' ').map(p=>p.charAt(0).toUpperCase()+p.slice(1).toLowerCase()).join(' ');
const malNombre=n=>n.length<3?'El nombre necesita al menos 3 letras.':n.length>14?'El nombre puede tener hasta 14 letras.':!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+( [A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)?$/.test(n)?'Usa solo letras y, si quieres, un espacio.':PROH.test(n)||VECINOS.test(n)?'Ese nombre no se puede usar. Prueba otro.':'';
function campo(v){ const l=el('label','cam','Nombre'),i=el('input');i.id='inn';i.maxLength=14;i.autocomplete='off';i.autocapitalize='words';i.spellcheck=false;i.enterKeyHint='done';i.placeholder='¿Cómo te llamas?';if(v)i.value=v;l.append(i);return[l,i]}
function rebautiza(g){ const [l,i]=campo(); const ok=bt('Usar este nombre',()=>{const n=limpia(i.value),m=malNombre(n);if(m)return di(m,1);return lleva(n)}); i.onkeydown=e=>{if(e.key==='Enter')ok.click()}; pinta(tarjeta('inv',g),el('p','nota',`Ya hay un jugador que se llama ${g.n}. Elige otro nombre y conservas todo lo demás.`),l,ok); i.focus(); }
function crea(s){ let voc=-1; const vj=viejos(),hay=vj.some(q=>q); const g=el('div','voc');g.setAttribute('role','radiogroup');g.setAttribute('aria-label','Vocación');
  const B=VOC.map(([n,t],i)=>{const b=el('button');b.setAttribute('role','radio');b.setAttribute('aria-checked','false');const im=el('img');im.src=`voc${i}.webp${V}`;im.alt='';const d=el('div');d.append(el('b','',n),el('span','',vj[i]?`Sigues con tu nivel ${vj[i]}`:t));b.append(im,d);b.onclick=()=>{voc=i;B.forEach((q,j)=>q.setAttribute('aria-checked',j===i));di('')};g.append(b);return b});
  const [l,i]=campo(); const ok=bt('Crear personaje',async()=>{ const n=limpia(i.value),m=malNombre(n); if(voc<0)return di('Elige una vocación.',1); if(m){di(m,1);return i.focus()}
    quitaPj(s); if(vj[voc])muevePj('',s); const f={n,voc,rev:0}; ponFicha(s,f);
    if(s!=='inv'){ di('Guardando en tu cuenta…'); try{await estrena(f)}catch(e){ quitaPj(s); if(e&&e.code==='nombre'){di('Ese nombre ya es de otro jugador. Prueba otro.',1);return i.focus()} return di('No se pudo guardar en tu cuenta. Inténtalo otra vez en un momento.',1) } }
    if(hay)for(const k of CL){const v=crudo(k);if(v)pon(k+'-antes',v);borra(k)} juega(s) });
  i.onkeydown=e=>{if(e.key==='Enter')ok.click()}; M.parentElement.classList.add('crea'); pinta(el('h2','','Crea tu personaje'),g,el('p','nota','Hay un personaje por cuenta, así que elige bien tu vocación.'),l,ok,bt('Volver',()=>{M.parentElement.classList.remove('crea');s==='inv'?portada():F.signOut(au).then(()=>{yo=null;borra('cenizas-ultima');portada()})},'tres')); }
function borrar(s){ const f=ficha(s),[l,i]=campo(); l.firstChild.textContent=`Escribe ${f.n} para confirmar`; i.placeholder='';
  const ok=bt('Borrar para siempre',async()=>{ if(clave(limpia(i.value))!==clave(f.n))return di('El nombre no coincide.',1); if(s!=='inv'){ di('Borrando…'); try{const b=F.writeBatch(db);b.delete(REF());b.delete(NOM(clave(f.n)));await plazo(b.commit())}catch(e){return di('No se pudo borrar. Inténtalo otra vez en un momento.',1)} } quitaPj(s); s==='inv'?portada():cuenta() },'peligro');
  pinta(tarjeta(s,f),el('p','nota','Se pierden su nivel, su equipo, su oro y sus misiones. No se puede deshacer.'),l,ok,bt('No borrar',()=>s==='inv'?portada():entrada(f),'dos')); i.focus(); }
// ---------- entrar al juego
let dentro=false;
function juega(s){ if(dentro)return; dentro=true; slot=s; const f=ficha(s); if(s==='inv')pon('cenizas-ultima','i'); globalThis.CZ={suf:suf(s),voc:f.voc,n:f.n,estado:s==='inv'?'Invitado: este personaje solo vive en este dispositivo. Guárdalo con Google desde el inicio.':'Guardando en tu cuenta…'};
  $('carga').hidden=false; const I=$('ini'); I.classList.add('ya'); setTimeout(()=>{I.remove();parar()},500); const j=document.createElement('script');j.src='juego.js'+V;j.onerror=()=>{$('msg').textContent='No se pudo cargar el juego. Revisa tu internet y recarga la página.'};document.body.append(j);
  if(s!=='inv'){ sube(1); setInterval(()=>sube(),90000); addEventListener('visibilitychange',()=>{if(document.hidden)sube()}); addEventListener('pagehide',()=>sube()); addEventListener('online',()=>sube(1)); } }
$('ctas').onclick=async b=>{ $('ctas').disabled=true; if(slot!=='inv'){estado('Guardando…');await Promise.resolve(subiendo).catch(()=>0);await Promise.resolve(sube()).catch(()=>0)} location.reload(); };
// ---------- fuego vivo: brillo y chispas sobre la fogata de la portada
let vivo=true; const parar=()=>{vivo=false}; { const c=$('inf'),x=c.getContext('2d'),im=$('inb'),q=matchMedia('(prefers-reduced-motion:reduce)').matches,Z=[...Array(46)].map(()=>({u:Math.random(),v:.10+Math.random()*.14,x:Math.random()-.5,f:Math.random()*6.3,r:.8+Math.random()*1.5}));
  let W=0,H=0,fx=0,fy=0,e=1; const mide=()=>{ const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0); const nw=im.naturalWidth||1921,nh=im.naturalHeight||1017,alto=nh>nw,k=Math.max(W/nw,H/nh),[a,b]=alto?[.496,.38]:[.713,.567],[pa,pb]=getComputedStyle(im).objectPosition.split(' ').map(z=>parseFloat(z)/100); e=k;fx=a*nw*k+(W-nw*k)*pa;fy=b*nh*k+(H-nh*k)*pb; };
  addEventListener('resize',mide);im.addEventListener('load',mide);mide(); let t0=0; const cuadro=t=>{ if(!vivo)return; requestAnimationFrame(cuadro); if(t-t0<32)return; const s=t/1000;t0=t; x.clearRect(0,0,W,H); const l=.17+.035*Math.sin(s*7.1)+.03*Math.sin(s*11.7+1)+.02*Math.sin(s*3.3),R=420*e*(1+.03*Math.sin(s*5)),g=x.createRadialGradient(fx,fy,0,fx,fy,R); g.addColorStop(0,`rgba(255,150,50,${l*1.5})`);g.addColorStop(.35,`rgba(255,120,35,${l*.6})`);g.addColorStop(1,'rgba(255,110,30,0)'); x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(fx-R,fy-R,R*2,R*2);
    for(const p of Z){ const u=(p.u+s*p.v)%1,y=fy-30*e-u*460*e,X=fx+p.x*70*e+Math.sin(u*7+p.f)*26*e+u*40*e*Math.sin(s*.3+p.f),a=Math.sin(Math.PI*Math.min(1,u*1.15))*.9; x.fillStyle=`rgba(255,${150+60*(1-u)|0},70,${Math.max(0,a)})`;x.beginPath();x.arc(X,y,p.r*Math.max(.7,e*1.1)*(1-u*.5),0,7);x.fill(); } };
  if(!q)requestAnimationFrame(cuadro); }
// ---------- arranque
$('carga').hidden=true; const ult=crudo('cenizas-ultima');
if(ult==='g'){ pinta(el('p','nota','Abriendo tu cuenta…')); plazo(listo,12000).then(()=>yo?cuenta():portada(),()=>{portada();di('No hay conexión con las cuentas. Revisa tu internet.',1)}) } else { portada(); listo.then(()=>{if(yo&&ult!=='i'&&!ficha('inv')&&!dentro&&!M.querySelector('input'))cuenta()},()=>0); }
{const l=document.createElement('link');l.rel='preload';l.as='script';l.href='juego.js'+V;setTimeout(()=>document.head.append(l),1200)}
