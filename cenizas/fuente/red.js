// Descargas que no se quedan colgadas: si una se detiene, se corta y se intenta de nuevo. Va primero que todo lo demas.
import {ImageLoader} from 'three'; const pide=globalThis.fetch.bind(globalThis),VIVAS=new Map(); let nu=0,ultimo=performance.now(),hechas=0;
const PLAZO=[9e3,20e3,40e3], propio=u=>u.origin===location.origin&&/\.(bin|glb|jpg|webp|png|json|mp3)$/.test(u.pathname);
// hay una copia de los dibujos en otro servidor: si el primero va lento o se corta, se pide tambien ahi y gana el que llegue antes
const ESP=globalThis.CZ_ESP||(/github\.io$/.test(location.hostname)?'https://cenizas-archivos.mashauriona.workers.dev/':''); let prim=0,bytes=0,desde=0,dur=0,tb=performance.now(),cargando=true;
try{const g=JSON.parse(localStorage.getItem('cenizas-via')||'null');if(ESP&&g&&Date.now()-g<864e5)prim=1}catch(e){}
const prefiere=()=>{if(!ESP||prim)return;prim=1;try{localStorage.setItem('cenizas-via',Date.now())}catch(e){}};
const dir=(u,v)=>v&&ESP?ESP+u.pathname.replace(/^\/cenizas\//,'')+u.search:u.href;
// velocidad: solo cuenta el tiempo en que habia algo bajando
setInterval(()=>{const t=performance.now();if(VIVAS.size&&!document.hidden)dur+=Math.min(t-tb,1000);tb=t;if(cargando&&dur>4000&&bytes/dur<250)prefiere()},500);
// el reloj cuenta desde el ultimo pedazo que llego de CUALQUIER descarga: con internet lento pero vivo no se corta nada
async function una(u,op,ms,c){ const t1=performance.now(); const t=setInterval(()=>{if(document.hidden){ultimo=performance.now();return}if(performance.now()-Math.max(ultimo,t1)>ms)c.abort()},1000);
  try{ const r=await pide(u,{...op,signal:c.signal}); if(!r.ok)throw Object.assign(Error(r.status+''),{r}); ultimo=performance.now(); let b; if(r.body&&r.body.getReader){const L=[],q=r.body.getReader();for(;;){const{done,value}=await q.read();if(done)break;L.push(value);bytes+=value.length;ultimo=performance.now()}b=new Blob(L,{type:r.headers.get('content-type')||''})}else{b=await r.blob();bytes+=b.size} return new Response(b,{status:200,headers:{'content-type':b.type}}) }finally{clearInterval(t)} }
// pide por una via y, si a los 5 s no ha llegado y la conexion va mal, tambien por la otra
function doble(u,op,ms,v){ return new Promise((ok,no)=>{ const cs=[],er=[]; let fin=0,n=0; const va_=v=>{const c=new AbortController();cs.push(c);n++;una(dir(u,v),op,ms,c).then(r=>{if(fin)return;fin=1;clearTimeout(t);for(const o of cs)if(o!==c)o.abort();if(v!==prim&&v)prefiere();ok(r)},e=>{er.push(e);if(!fin&&er.length===n&&(n>1||!ESP)){fin=1;clearTimeout(t);no(er[0])}else if(!fin&&n===1){clearTimeout(t);va_(1-v)}})}; const t=setTimeout(()=>{if(!fin&&ESP&&n===1&&(bytes/Math.max(1,dur)<250||performance.now()-ultimo>3000))va_(1-v)},5000); va_(v) }) }
// mientras se abre el juego, lo que no hace falta para entrar (musica, monstruos, voces) espera su turno
const LUEGO=/^(mus_|amb_|son_|voz_|cara_|m_|mon_|pin_x)/; let urge=0;
globalThis.fetch=async(q,op)=>{ let u; try{u=new URL(typeof q==='string'?q:q.url||String(q),location.href)}catch(e){return pide(q,op)} if(op&&(op.method||op.signal)||!propio(u))return pide(q,op); const id=++nu,n=u.pathname.split('/').pop(),l=LUEGO.test(n)&&cargando;
  if(l){let quieto=0;while(cargando&&quieto<4){await new Promise(r=>setTimeout(r,120));quieto=urge?0:quieto+1}} else urge++;
  VIVAS.set(id,n); let err;
  try{ for(let k=0;k<PLAZO.length;k++){ if(k)await new Promise(r=>setTimeout(r,600*k)); try{ return await doble(u,k?{...op,cache:'reload'}:op,PLAZO[k],prim) }catch(e){err=e;if(e.r&&e.r.status===404)return e.r} } throw Error('no bajo '+n+' ('+(err&&(err.name+' '+err.message)||'')+')') }finally{VIVAS.delete(id);hechas++;if(!l)urge--} };
export const entro=()=>{cargando=false};
// los dibujos que se piden como imagen pasan por el mismo camino
const viejo=ImageLoader.prototype.load; ImageLoader.prototype.load=function(url,ok,pr,mal){ if(/^(blob|data):/.test(url))return viejo.call(this,url,ok,pr,mal); globalThis.fetch(url).then(r=>{if(!r.ok)throw Error(r.status+' '+url);return r.blob()}).then(b=>{const o=URL.createObjectURL(b);viejo.call(this,o,i=>{URL.revokeObjectURL(o);ok&&ok(i)},pr,e=>{URL.revokeObjectURL(o);mal&&mal(e)})}).catch(e=>mal&&mal(e)); return {} };
// vigila la pantalla de carga: si tarda, lo dice y ofrece recargar; tambien avisa de donde se quedo
export let etapa=''; export const va=s=>{etapa=s;ultimo=performance.now()}; const t0=performance.now(); let dicho=0;
const boton=m=>{if(document.getElementById('recar'))return;const b=document.createElement('button');b.id='recar';b.textContent='Recargar';b.onclick=()=>location.reload();m.after(b)};
// si el juego se cae al arrancar, se dice por que; no se deja la barra quieta
export function cayo(e){ const c=document.getElementById('carga'),m=document.getElementById('msg'); if(!c||c.classList.contains('ya')||!m)return; dicho=2; m.textContent=/webgl/i.test(e)?'Tu navegador no pudo abrir los gráficos del juego. Cierra otras pestañas o apps y toca Recargar.':'Algo falló al abrir el juego. Toca Recargar.'; boton(m) }
addEventListener('error',e=>{if(/juego\.js/.test(e.filename||''))cayo(String(e.message))});
const vig=setInterval(()=>{ const c=document.getElementById('carga'),m=document.getElementById('msg'); if(!c||c.classList.contains('ya')||!m)return clearInterval(vig); if(document.hidden){ultimo=performance.now();return} const q=performance.now()-ultimo,to=performance.now()-t0;
  if((q>16e3||to>45e3)&&dicho<1){dicho=1;m.textContent='Tu internet va lento, sigo intentando…'} if((q>30e3||to>8e4)&&dicho<2){dicho=2;boton(m);globalThis.CZF&&CZF('carga detenida en '+(etapa||'inicio')+' tras '+Math.round(to/1000)+' s; '+hechas+' bajadas, '+(bytes/1e3|0)+' KB a '+(bytes/Math.max(1,dur)|0)+' KB/s por '+(prim?'espejo':'github')+', faltan '+[...VIVAS.values()].slice(0,4).join(','))} },1000);
