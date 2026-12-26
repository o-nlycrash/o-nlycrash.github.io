// Apuntar a mano: se arrastra el boton del poder (o se deja apretada su tecla y manda el raton) y se dibuja en el suelo donde va a caer.
import {F,ya} from './fx.js'; import {colorDe} from './remate.js';
const hip=Math.hypot;
// se puede apuntar todo lo que sale hacia alguna parte
export const apuntable=H=>!!H&&(H.t==='muro'||!!H.alc&&!['cura','bufo','yo','quita'].includes(H.t));
const largo=H=>H.t==='muro'?1.4:H.alc;
// de un gesto (o del raton) a un punto del suelo dentro del alcance
export function punto(H,p,dx,dy){ const l=hip(dx,dy)||1,m=largo(H),d=H.t==='zona'?Math.min(l,m):m; return{x:p.x+dx/l*d,y:p.y+dy/l*d,a:Math.atan2(dy,dx)} }
const gota=(x,y,c,w=.24,u=.35)=>ya({tipo:F.DESTELLO,c,x,y,z:.07,w,u});
export function dibuja(H,p,m,mal){ const c=mal?[1,.22,.14]:colorDe(H).c,a=m.a,co=Math.cos(a),si=Math.sin(a),L=largo(H);
  if(H.t==='zona'){ for(let k=0;k<40;k++){const q=k/40*6.283;gota(p.x+Math.cos(q)*L,p.y+Math.sin(q)*L,[.45,.5,.6],.13)} ya({tipo:F.ANILLO,c:c.map(v=>v*.35),x:m.x,y:m.y,z:.06,w:H.rad*2.1,h:H.rad*1.58,u:.5}); const n=Math.round(H.rad*9);for(let k=0;k<n;k++){const q=k/n*6.283;gota(m.x+Math.cos(q)*H.rad*.97,m.y+Math.sin(q)*H.rad*.97,c,.2)} ya({tipo:F.CRUZTAJO,c,x:m.x,y:m.y,z:.08,w:.7,u:.25}); return }
  if(H.t==='cono'){ for(let r=.8;r<=L;r+=.42)for(const s of[-1,1]){const q=a+s*H.ang;gota(p.x+Math.cos(q)*r,p.y+Math.sin(q)*r,c)} const n=Math.max(5,Math.round(H.ang*L*4));for(let k=0;k<=n;k++){const q=a-H.ang+2*H.ang*k/n;gota(p.x+Math.cos(q)*L,p.y+Math.sin(q)*L,c)} return }
  if(H.t==='muro'){ for(let n=-1;n<2;n++)ya({tipo:F.ANILLO,c,x:p.x+co*1.35-si*n*.8,y:p.y+si*1.35+co*n*.8,z:.06,w:.8,h:.6,u:.1}); return }
  const w=H.t==='linea'?H.anc*.8:.16; for(let r=.8;r<=L;r+=H.t==='linea'?.42:.5)for(const s of H.t==='linea'?[-1,1]:[0])gota(p.x+co*r-si*w*s,p.y+si*r+co*w*s,c,.26); if(H.t==='linea')for(let s=-1;s<=1;s+=.5)gota(p.x+co*L-si*w*s,p.y+si*L+co*w*s,c,.26); if(m.e)ya({tipo:F.ANILLO,c,x:m.e.x,y:m.e.y,z:.07,w:1.5,h:1.1,u:.1}); }
// para los de un solo blanco: el enemigo mas cercano a la linea del gesto
export function blanco(p,a,L,lista,ve){ let b=null,v=1e9; for(const e of lista){const dx=e.x-p.x,dy=e.y-p.y,l=hip(dx,dy);if(l>L+(e.D.r||0)*.5)continue;let q=Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-a),Math.cos(Math.atan2(dy,dx)-a)));if(l<1.2)q*=.6;if(q>.5||!ve(p,e))continue;const s=q*2.4+l*.12;if(s<v){v=s;b=e}} return b }
