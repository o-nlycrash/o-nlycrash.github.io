// Conversaciones: retrato del vecino que habla, con la boca al ritmo de la voz, y el texto que se va escribiendo
import {CARA,VOZ,VOZM} from './voz-datos.js'; import {puedeHablar,dice,callaVoz,nivelVoz,bicho} from './son.js';
import {conRetrato,ponRetrato,quitaRetrato,pintaRetrato} from './retrato.js'; export {conRetrato};
const $=i=>document.getElementById(i); let V='',t0=0,ult=0,raf=0,q=null; const IM={};
const trae=k=>IM[k]||(IM[k]=new Promise((si,no)=>{const m=new Image();m.onload=()=>si(m.src);m.onerror=()=>{delete IM[k];no()};m.src='cara_'+(/^(sigrid|roderic|leona|valdric|elowen|nocturo)$/.test(k)?k+'2':k)+'.webp'+V}));
export const prepara=(v,n)=>{V=v;const k=CARA[n];if(k)trae(k).catch(()=>0)};
let vivo=null; // de quien es el retrato que esta puesto
// antes: una frase suya con voz, que se dice primero cuando el texto que toca (una mision) no la tiene
// voz grabada de una frase suya (los del mundo grande que se llaman igual no comparten frases) o del texto de una mision
const vozDe=(p,d,txt,cl)=>{const k=CARA[p.n],i=d.indexOf(txt);return k&&i>=0&&p.x<900&&(VOZ[k]||[]).includes(i)?'voz_'+k+'_'+i:k&&cl&&((VOZM||{})[k]||[]).includes(cl)?'voz_'+k+'_'+cl:delMundo(p,txt)};
// las voces de todas las ciudades: cada frase tiene su numero (sale del propio texto) y uno o varios que la grabaron; se prefiere al que le toca a ese vecino, y si no, a uno de su mismo sexo
const VP='',cl_=s=>{let a=2166136261;for(let i=0;i<s.length;i++)a=Math.imul(a^s.charCodeAt(i),16777619)>>>0;return((a^a>>>15)>>>0).toString(36)}; let MV=null,pidio=0;
export const traeVoces=()=>{if(pidio)return;pidio=1;fetch(VP+'voz_i3.json?a=1').then(r=>r.json()).then(j=>{MV=j}).catch(()=>{pidio=0})};
const delMundo=(p,txt)=>{if(p.f==='perro'||p.f==='gato'||!MV)return'';const h=cl_(txt),v=MV.v[h];if(v===undefined)return'';const L=Array.isArray(v)?v:[v],a=MV.p[cl_(p.n+'|'+p.o)],x=L.includes(a)?a:L.find(i=>MV.s[i]===MV.s[a])??L[0];return'vz/'+h+'_'+MV.a[x]};
export const _voz=vozDe;
export function habla(p,d,txt,antes,cl){ const n=p.n; if(antes&&vozDe(p,d,txt,cl))antes=''; q=null; callaVoz(); const k=CARA[n],b=$('hc'),h=$('ht'),des=antes?txt:''; if(antes)txt=antes; const z=q={k,txt,des,bo:0,ha:0,d,p,n:0,cps:34,b:0,tb:0,lis:0,voz:0,fin:0}; if(vivo!==p){ vivo=p; $('habla').classList.toggle('concara',!!k); b.hidden=!k; b.classList.remove('viva'); const cv=b.firstElementChild; ponRetrato(p,cv,()=>{if(vivo===p){b.classList.add('viva');b.hidden=false;$('habla').classList.add('concara')}}).catch(()=>0) } if(k){ if(b.dataset.k!==k){b.style.backgroundImage='none';b.dataset.k=k} trae(k).then(s=>{if(b.dataset.k===k)b.style.backgroundImage='url('+s+')'}).catch(()=>{if(q===z&&!b.classList.contains('viva')){b.hidden=true;$('habla').classList.remove('concara')}}) }
  if(p.f==='perro'||p.f==='gato')bicho(p.f,Math.random()*3|0,.8); h.innerHTML='<span></span><i></i>'; h.setAttribute('aria-label',txt); h.lastChild.textContent=txt; const vz=vozDe(p,d,txt,cl); t0=performance.now(); ult=t0; z.va=1;
  if(vz){ z.va=0; const a=()=>{if(q===z)z.va=1}; const e=setTimeout(a,900); dice(VP+vz+'.mp3',s=>{ if(q!==z)return false; clearTimeout(e); z.voz=1; z.va=1; const r=z.txt.length-z.n; z.cps=Math.max(8,r/Math.max(.6,s-.35)); return true },()=>{z.voz=0;z.calla=1;if(q===z&&z.des&&!z.pas)z.pas=performance.now()+350}).catch(()=>{a();if(z.des&&q===z)pasa(z)}) }
  if(!raf)raf=requestAnimationFrame(paso); }
const SAL={}; export const saludo=p=>{const L=p.x>=900?[]:(VOZ[CARA[p.n]]||[]).filter(i=>p.d[i]);if(!L.length||!puedeHablar())return'';const j=SAL[p.n]=(SAL[p.n]??-1)+1;return p.d[L[j%L.length]]};
const pasa=z=>habla(z.p,z.d,z.des);
export function calla(){ q=null; vivo=null; callaVoz(); quitaRetrato(); }
// completa el texto de golpe; devuelve si faltaba algo
export function completa(){ if(q&&q.des){pasa(q);return true} if(!q||q.n>=q.txt.length)return false; q.n=q.txt.length; escribe(q); return true }
const escribe=z=>{const h=$('ht'),n=Math.floor(z.n);if(z.p===n||!h.firstElementChild)return;z.p=n;h.firstChild.textContent=z.txt.slice(0,n);h.lastChild.textContent=z.txt.slice(n)};
function paso(t){ raf=0; const z=q; if(!z)return; raf=requestAnimationFrame(paso); const dt=Math.min(.1,(t-ult)/1000); ult=t; if(z.va&&z.n<z.txt.length){z.n=Math.min(z.txt.length,z.n+dt*z.cps);escribe(z)}
  if(z.pas&&t>z.pas)return pasa(z);
  if(t-z.tb>70){ z.tb=t; const c=z.txt[Math.min(z.txt.length-1,Math.floor(z.n))]||' ',esc=!z.voz&&!z.calla&&z.va&&z.n<z.txt.length; if(esc)z.bo=/[aoáó]/i.test(c)?1:/[eéiíuú]/i.test(c)?.6:/[\s.,:;!?¿¡mbp]/i.test(c)?0:.3; else if(!z.voz)z.bo=0; z.ha=z.voz||esc?1:0 }
  if(z.voz)z.bo=Math.min(1,Math.max(0,(nivelVoz()-.018)/.15));
  if(!$('hc').classList.contains('viva')){const k=z.bo>.6?2:z.bo>.15?1:0;if(z.u!==k){z.u=k;$('hc').style.backgroundPosition='0 '+k*50+'%'}} }
// el retrato vivo se dibuja desde el cuadro del juego
export const pintaCara=(R,dt)=>{if(vivo)pintaRetrato(R,dt,q?q.bo:0,q?q.ha:0)};
