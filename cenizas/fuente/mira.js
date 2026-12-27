// Apuntar a mano: se arrastra el boton del poder (o se deja apretada su tecla y manda el raton) y se dibuja en el suelo donde va a caer.
import {F,ya} from './fx.js'; import {colorDe} from './remate.js';
const hip=Math.hypot;
// se puede apuntar todo lo que sale hacia alguna parte
export const apuntable=H=>!!H&&(H.t==='muro'||!!H.alc&&!['cura','bufo','yo','quita'].includes(H.t));
const largo=H=>H.t==='muro'?1.4:H.alc;
// de un gesto (o del raton) a un punto del suelo dentro del alcance
export function punto(H,p,dx,dy){ const l=hip(dx,dy)||1,m=largo(H),d=H.t==='zona'?Math.min(l,m):m; return{x:p.x+dx/l*d,y:p.y+dy/l*d,a:Math.atan2(dy,dx),l:Math.min(l,m)} }
const gota=(x,y,c,w=.24,u=.35)=>ya({tipo:F.DESTELLO,c,x,y,z:.07,w,u});
export function dibuja(H,p,m,mal){ const c=mal?[1,.22,.14]:colorDe(H).c,a=m.a,co=Math.cos(a),si=Math.sin(a),L=largo(H);
  if(H.t==='zona'){ for(let k=0;k<40;k++){const q=k/40*6.283;gota(p.x+Math.cos(q)*L,p.y+Math.sin(q)*L,[.45,.5,.6],.13)} ya({tipo:F.ANILLO,c:c.map(v=>v*.35),x:m.x,y:m.y,z:.06,w:H.rad*2.1,h:H.rad*1.58,u:.5}); const n=Math.round(H.rad*9);for(let k=0;k<n;k++){const q=k/n*6.283;gota(m.x+Math.cos(q)*H.rad*.97,m.y+Math.sin(q)*H.rad*.97,c,.2)} ya({tipo:F.CRUZTAJO,c,x:m.x,y:m.y,z:.08,w:.7,u:.25}); return }
  if(H.t==='cono'){ for(let r=.8;r<=L;r+=.42)for(const s of[-1,1]){const q=a+s*H.ang;gota(p.x+Math.cos(q)*r,p.y+Math.sin(q)*r,c)} const n=Math.max(5,Math.round(H.ang*L*4));for(let k=0;k<=n;k++){const q=a-H.ang+2*H.ang*k/n;gota(p.x+Math.cos(q)*L,p.y+Math.sin(q)*L,c)} return }
  if(H.t==='muro'){ for(let n=-1;n<2;n++)ya({tipo:F.ANILLO,c,x:p.x+co*1.35-si*n*.8,y:p.y+si*1.35+co*n*.8,z:.06,w:.8,h:.6,u:.1}); return }
  const w=H.t==='linea'?H.anc*.8:.16; for(let r=.8;r<=L;r+=H.t==='linea'?.42:.5)for(const s of H.t==='linea'?[-1,1]:[0])gota(p.x+co*r-si*w*s,p.y+si*r+co*w*s,c,.26); if(H.t==='linea')for(let s=-1;s<=1;s+=.5)gota(p.x+co*L-si*w*s,p.y+si*L+co*w*s,c,.26); if(m.e)ya({tipo:F.ANILLO,c,x:m.e.x,y:m.e.y,z:.07,w:1.5,h:1.1,u:.1}); }
// para los de un solo blanco: el enemigo mas cercano a la linea del gesto
export function blanco(p,a,L,lista,ve){ let b=null,v=1e9; for(const e of lista){const dx=e.x-p.x,dy=e.y-p.y,l=hip(dx,dy);if(l>L+(e.D.r||0)*.5)continue;let q=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-a),Math.cos(Math.atan2(dy,dx)-a)));if(l<1.2)q*=.6;if(q>.5||!ve(p,e))continue;const s=q*2.4+l*.12;if(s<v){v=s;b=e}} return b }

// ---- apuntar sin fijar a nadie
// el enemigo que de verdad estas señalando: el que tienes bajo la punta del gesto o el que toca la linea; a los demas no los mira
export function elige(p,m,L,lista,ve){ const co=Math.cos(m.a),si=Math.sin(m.a),d=m.l??L; let b=null,v=1e9; for(const e of lista){ const dx=e.x-p.x,dy=e.y-p.y,l=hip(dx,dy),r=e.D.r||0; if(l>L+r*.6+.25)continue; const pe=Math.abs(dx*si-dy*co),av=dx*co+dy*si,c=hip(dx-co*d,dy-si*d); if(av<0&&l>.9+r)continue; let s; if(c<.75+r)s=c-6; else if(pe<.42+r+l*.07||l<1.9+r&&Math.abs(Math.atan2(pe,av))<.85)s=pe*1.6+Math.abs(l-d)*.3; else continue; if(e.D.fijo)s+=1; if(s<v&&ve(p,e)){v=s;b=e} } return b }
// toque rapido: hacia el que tienes mas cerca de donde miras
export function rapido(p,L,lista,ve,ult){ let b=null,v=1e9; for(const e of lista){ const dx=e.x-p.x,dy=e.y-p.y,l=hip(dx,dy); if(l>L+(e.D.r||0)*.6)continue; const q=Math.atan2(dy,dx)-p.a,s=l+Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))*.9+(e.D.fijo?6:0)-(e===ult?1.4:0); if(s<v&&ve(p,e)){v=s;b=e} } return b }
// tiro al vacio: un punto en el suelo que hace de blanco, sin nadie. Si hay pared, llega hasta ella
export function vacio(p,a,L,pared){ let x=p.x,y=p.y; for(let d=.2;d<=L;d+=.2){const nx=p.x+Math.cos(a)*d,ny=p.y+Math.sin(a)*d;if(pared(nx,ny))break;x=nx;y=ny} return{x,y,a:0,vivo:false,falso:1,g:null,D:{alto:1.9,r:0,fijo:1,max:0,n:''}} }
// rango en el suelo, camino hacia donde va y un aro en el que va a recibir
const EY=.755, aroF=(x,y,r,c,g,z=.05)=>ya({tipo:F.RANGO,c,x,y,z,w:r*2,h:r*2*EY,u:g/r});
const camino=(p,a,d,L,an,c)=>{ const u=Math.cos(a),w=Math.sin(a)*EY,k=hip(u,w),l=(L-d)*k,m=(L+d)/2; if(l>.3)ya({tipo:F.CAMINO,c,x:p.x+Math.cos(a)*m,y:p.y+Math.sin(a)*m,z:.06,w:l,h:an,r:Math.atan2(w,u),u:Math.min(1,an/l)}) };
export function dibuja2(H,p,m,mal){ const c=mal?[1,.22,.14]:colorDe(H).c.map(v=>.25+v*.75),L=largo(H),k=c.map(v=>v*.45); if(H.t!=='muro')aroF(p.x,p.y,L,k,.05);
  if(H.t==='zona'){ aroF(m.x,m.y,H.rad,c,.09,.06); aroF(m.x,m.y,.22,c,.08,.06); return }
  if(H.t==='cono'){ const a=((m.a/6.28318)%1+1)%1; ya({tipo:F.ABANICO,c,x:p.x,y:p.y,z:.06,w:L*2,h:L*2*EY,u:Math.floor(a*4095)+Math.min(.98,H.ang/4)}); return }
  if(H.t==='muro')return dibuja(H,p,m,mal);
  if(H.t==='linea'||H.anc)return camino(p,m.a,.5,L,H.anc,c);
  const e=m.e; if(!e)return camino(p,m.a,.6,L,.8,c); const r=.62+(e.D.r||0)*.8,d=hip(e.x-p.x,e.y-p.y); camino(p,Math.atan2(e.y-p.y,e.x-p.x),.6,d-r*.8,.8,c); aroF(e.x,e.y,r,c,.11,.06); aroF(e.x,e.y,r*1.35,k,.05,.06) }
