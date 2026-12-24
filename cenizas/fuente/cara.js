// Conversaciones: retrato del vecino que habla, con la boca al ritmo de la voz, y el texto que se va escribiendo
import {CARA,VOZ} from './voz-datos.js'; import {dice,callaVoz,nivelVoz} from './son.js';
const N=12,$=i=>document.getElementById(i); let V='',t0=0,ult=0,raf=0,q=null; const IM={};
const trae=k=>IM[k]||(IM[k]=new Promise((si,no)=>{const m=new Image();m.onload=()=>si(m.src);m.onerror=()=>{delete IM[k];no()};m.src='car_'+k+'.webp'+V}));
export const prepara=(v,n)=>{V=v;const k=CARA[n];if(k)trae(k).catch(()=>0)};
export function habla(n,d,txt){ calla(); const k=CARA[n],b=$('hc'),h=$('ht'); const z=q={k,txt,n:0,cps:34,b:0,tb:0,lis:0,voz:0,fin:0}; $('habla').classList.toggle('concara',!!k); b.hidden=!k; if(k){ if(b.dataset.k!==k){b.style.backgroundImage='none';b.dataset.k=k} trae(k).then(s=>{if(b.dataset.k===k)b.style.backgroundImage='url('+s+')'}).catch(()=>{if(q===z){b.hidden=true;$('habla').classList.remove('concara')}}) }
  h.innerHTML='<span></span><i></i>'; h.setAttribute('aria-label',txt); h.lastChild.textContent=txt; const i=d.indexOf(txt); t0=performance.now(); ult=t0; z.va=1;
  if(k&&i>=0&&(VOZ[k]||[]).includes(i)){ z.va=0; const a=()=>{if(q===z)z.va=1}; const e=setTimeout(a,900); dice('voz_'+k+'_'+i+'.mp3',s=>{ if(q!==z)return false; clearTimeout(e); z.voz=1; z.va=1; const r=z.txt.length-z.n; z.cps=Math.max(8,r/Math.max(.6,s-.35)); return true },()=>{z.voz=0}).catch(a) }
  if(!raf)raf=requestAnimationFrame(paso); }
export function calla(){ q=null; callaVoz(); }
// completa el texto de golpe; devuelve si faltaba algo
export function completa(){ if(!q||q.n>=q.txt.length)return false; q.n=q.txt.length; escribe(q); return true }
const escribe=z=>{const h=$('ht'),n=Math.floor(z.n);if(z.p===n||!h.firstElementChild)return;z.p=n;h.firstChild.textContent=z.txt.slice(0,n);h.lastChild.textContent=z.txt.slice(n)};
function paso(t){ raf=0; const z=q; if(!z)return; raf=requestAnimationFrame(paso); const dt=Math.min(.1,(t-ult)/1000); ult=t; if(z.va&&z.n<z.txt.length){z.n=Math.min(z.txt.length,z.n+dt*z.cps);escribe(z)}
  if(!z.k)return; if(t-z.tb>75){ z.tb=t; const c=z.txt[Math.min(z.txt.length-1,Math.floor(z.n))]||' '; let b=0; if(z.voz){const v=nivelVoz();b=v>.115?2:v>.030?1:0}else if(z.va&&z.n<z.txt.length)b=/[aeoáéó]/i.test(c)?2:/[\s.,:;!?¿¡]/.test(c)?0:1; z.b=b; }
  const f=Math.floor((t-t0)/190)%(2*N-2),x=f<N?f:2*N-2-f,k=x+','+z.b; if(z.u!==k){z.u=k;$('hc').style.backgroundPosition=(x/(N-1)*100)+'% '+(z.b*50)+'%'} }
