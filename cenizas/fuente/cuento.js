// Los cuentos a medias en el juego: cada paso se toca en su lugar, las pistas quedan en la Ciclopedia. Con cuenta manda el servidor.
import {CTO,POSC,JEFEC,FIN,SIMB,sigueC,segun,expC} from './cuentos.js'; import {hoja,leyendo} from './secreto.js'; import * as MU from './mundo.js'; import {OBJ,suma,cobra,cuenta as cuentaO,quita as quitaO,mochila,LLENA} from './depot.js'; import {F,pon,estalla} from './fx.js'; import {ec,cta,listo,parte,SINR} from './eco.js'; import {suena} from './son.js'; import {heroes} from './reglas.js'; import {CIU} from './datos.mjs';
const LL='cenizas-cuentos-1'+(globalThis.CZ?CZ.suf:''),hip=Math.hypot,N=n=>Math.floor(n).toLocaleString('es'); let X,S={},enoja=0,tch=0;
try{const o=JSON.parse(localStorage.getItem(LL));if(o&&typeof o==='object')for(const k in o)if(POSC[k]&&Array.isArray(o[k]))S[k]=o[k]}catch(e){}
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(S))}catch(e){}}; parte('cue',v=>{S={...v};guarda()},()=>S);
const va=q=>S[q.id]?S[q.id][0]:0, bando=q=>S[q.id]?S[q.id][1]|0:0, premio=q=>q.pr[q.dos?bando(q):0]; export const hechoC=id=>!!S[id]&&S[id][0]===FIN, cuantosC=()=>CTO.filter(q=>hechoC(q.id)).length;
const dice=L=>L.map(([k,n])=>(n>1?n+' × ':'')+OBJ[k].n).join(', '), brilla=(p,c=[1,.85,.35])=>estalla(p.x0+(p.ab?4000:1000),p.y0,.9,14,F.CHISPA,[c,[1,1,.8]],{v:1.5,w:.11,vz:2.4,g:3,d:.8});
export const matoC=k=>{for(const[id,i]of JEFEC[k]||[]){const q=POSC[id],s=S[id];if(!s||s[0]!==i||s[2])continue;if(!cta){s[2]=1;guarda()}setTimeout(()=>{suena('raro');X.aviso(q.n+': ya nadie cuida lo que buscabas en este piso.',5)},1700)}};
// ---------- cumplir un paso
function cumple(q,i,r){ if(!listo())return X.aviso(SINR,2); const p=q.pa[i],e=p.t==='elige'?r:bando(q),k=sigueC(q,i,e),fin=k===FIN,P=q.pr[q.dos?e:0]; if(fin&&P.da.filter(([k])=>!(OBJ[k].m&&mochila().some(o=>o[0]===k))).length+1>LLENA-mochila().length)return X.aviso('Haz espacio en tu mochila primero.',3);
  if(p.t==='pide')for(const[o,n]of p.P)quitaO(o,n); ec('cue',{i:q.id,n:i,...(r===undefined?{}:{r})}); S[q.id]=[k,e,0]; guarda(); brilla(p);
  if(!fin){ suena('mejora'); return hoja(q.n,`<p>${segun(p.x,e)}</p>${i===0?'<p class="sqi">Esta historia tiene más pasos. Lo que averigües queda en Ciclopedia, Historia.</p>':''}`) }
  cobra(P.oro); for(const[o,n]of P.da)suma(o,n); X.exp(expC(heroes[X.yo.i].n,q)); suena('mision'); pon({tipo:F.COLUMNA,c:[1,.85,.35],x:p.x0+(p.ab?4000:1000),y:p.y0-.4,z:3,w:1.2,h:4,d:1.6}); X.hud(); hoja(q.n,`<p>${segun(q.f,e)}</p><p class="sqp">Ganaste ${N(P.oro)+' de oro'}, ${dice(P.da)}</p>`) }
function clave(q,i,v=''){ const p=q.pa[i]; hoja(q.n,`<p class="sqq">${p.q}</p><p class="sqi">${v?[...v].map(s=>SIMB[s]).join(' · '):'Todavía no tocas nada.'}</p>`,p.s.filter(s=>!v.includes(s)).map(s=>[SIMB[s],()=>{const w=v+s;if(w.length<p.ord.length)return clave(q,i,w);if(w===p.ord)cumple(q,i,w);else falla(q,i,w,'No era ese orden. Algo por dentro volvió a cerrarse.')}])) }
const falla=(q,i,r,t)=>{ec('cue',{i:q.id,n:i,r});enoja=performance.now()+15e3;suena('bloqueo');X.aviso(t,3.5)};
function toca(q,i){ const p=q.pa[i],s=S[q.id];
  if((p.t==='preg'||p.t==='clave')&&performance.now()<enoja)return X.aviso('Dale un momento. Todavía rechina por dentro.',3);
  if(p.t==='jefe'&&!(s&&s[2]))return hoja(q.n,`<p>${p.a}</p>`);
  if(p.t==='pide'){ const t=p.P.map(([k,n])=>n+' × '+OBJ[k].n).join(', '); return p.P.every(([k,n])=>cuentaO(k)>=n)?hoja(q.n,`<p>¿Dejas aquí ${t}?</p>`,[['Dejarlo',()=>cumple(q,i)],['Mejor no',()=>0]]):X.aviso('Aquí hace falta '+t+'.',5) }
  if(p.t==='preg')return hoja(q.n,`<p class="sqq">${p.q}</p>`,p.o.map((o,k)=>[o,()=>k===p.ok?cumple(q,i,k):falla(q,i,k,'No era eso.')]));
  if(p.t==='elige')return hoja(q.n,`<p>${p.q}</p><p class="sqi">Lo que elijas no se puede cambiar.</p>`,p.o.map((o,k)=>[o,()=>cumple(q,i,k)]));
  if(p.t==='clave')return clave(q,i); cumple(q,i) }
// ---------- lo que se puede tocar cerca: un solo boton por lugar
export function puertasC(r=[]){ const x=X.yo.x,y=X.yo.y,ab=MU.abajo(x),u=x-(ab?4000:1000),t=performance.now(),ch=t>tch; if(ch)tch=t+1500;
  for(const q of CTO)q.pa.forEach((p,i)=>{ if(p.l.en!==undefined||p.x0===undefined||p.ab!==ab)return; const d=hip(p.x0-u,p.y0-y); if(d>14)return; const n=va(q),aqui=n!==FIN&&(n===i||q.pa[n].l.en===i),e=bando(q); if(aqui&&ch&&!leyendo())estalla(p.x0+x-u,p.y0-.5,1.1,3,F.CHISPA,[[1,.85,.4],[1,1,.8]],{v:.5,w:.09,vz:1.2,g:.6,d:1.1}); if(d>6)return;
    const pd={x:p.x0+x-u,y:p.y0-.75}; if(aqui)return r.push({...pd,t:q.pa[n].b,f:()=>toca(q,n)});
    if(n>i&&(p.si===undefined||p.si===e))return r.push({...pd,t:'Mirar otra vez',f:()=>hoja(q.n,`<p>${segun(p.x,e)||segun(q.f,e)}</p>`)});
    r.push({...pd,t:'Revisar esto',f:()=>X.aviso('Esto es parte de una historia que no conoces todavía.',3.5)}) }); return r }
export const arrancaC=x=>{X=x};
// la hoja arrancada del libro de rumores y la parte de la Ciclopedia
export const hojaRota=ci=>CTO.filter(q=>q.ci===ci).map(q=>`<article class="sqr${hechoC(q.id)?' ya':''}"><small>Hoja arrancada · varios pasos · monstruos hasta nivel ${q.ni}</small><p>${q.r}</p>${hechoC(q.id)?`<b>✓ ${q.n}</b>`:''}</article>`).join('');
export function paginaC(){ const L=CTO.filter(q=>S[q.id]); return`<h3>Cuentos a medias · ${cuantosC()} de ${CTO.length}</h3><p class="cn">Historias de varios pasos. La primera pista es una hoja arrancada en algunos libros de rumores. Aquí queda todo lo que vas averiguando.</p>`+L.map(q=>{const e=bando(q),n=va(q),f=n===FIN,T=q.pa.map((p,i)=>i<n&&p.x&&(p.si===undefined||p.si===e)?`<p>${segun(p.x,e)}</p>`:'').join('');return`<article class="hp ac${f?' ya':''}"><i>${f?'✓':'…'}</i><div><b>${q.n}</b>${f?`<p>${segun(q.f,e)}</p>`:T}<small>${CIU[q.ci].n}</small></div></article>`}).join('') }
export const estC=()=>S;
