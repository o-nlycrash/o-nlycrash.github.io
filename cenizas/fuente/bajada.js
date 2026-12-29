// Bajar y subir sin corte: el ultimo cuadro se queda como un telon, se acerca y se abre desde la puerta mientras lo de abajo ya se mueve
import * as T from 'three'; import * as MU from './mundo.js'; import {riesgo} from './etapas.js';
let C=null,TEL=null,tx=null,E=null,ult=0,arm=1,emp=0; const suav=t=>t*t*(3-2*t), esp=f=>new Promise(ok=>{const v=()=>f()?ok():requestAnimationFrame(v);requestAnimationFrame(v)});
export const arrancaB=c=>{C=c};
function telon(){ TEL=new T.Scene(); const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{m:{value:null},c:{value:new T.Vector2(.5,.5)},v:{value:new T.Vector4(1,0,0,1)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D m;uniform vec2 c;uniform vec4 v;/* v: acercamiento, corrimiento, radio, proporcion */
void main(){ vec2 s=(u-c)/v.x+c+vec2(0.,v.y); vec3 k=texture2D(m,clamp(s,vec2(.002),vec2(.998))).rgb; vec2 e=(u-c)*vec2(v.w,1.); float d=length(e),a=atan(e.y,e.x),b=.028*sin(a*3.+1.)+.018*sin(a*7.+v.z*3.); d+=b*min(1.,v.z*4.); float o=smoothstep(v.z-.02,v.z+.16,d); if(v.z<=0.)o=1.; k*=mix(.45,1.,smoothstep(v.z,v.z+.55,d+(v.z<=0.?1.:0.))); gl_FragColor=vec4(k,o); }`})); m.frustumCulled=false; TEL.add(m); TEL.m=m.material.uniforms }
// se llama al final de cada cuadro
let ets=null; const letras=v=>{ets=ets||document.getElementById('ets');if(ets&&ets.style.opacity!==v)ets.style.opacity=v};
export function pintaB(R){ if(!E)return; letras(E.ab?Math.max(0,Math.min(1,(performance.now()-E.ab)/300-.6)).toFixed(2):'0'); if(E.toma){ E.toma=0; const g=R.getDrawingBufferSize(new T.Vector2); if(!tx||tx.image.width!==g.x||tx.image.height!==g.y){tx&&tx.dispose();tx=new T.FramebufferTexture(g.x,g.y);tx.minFilter=tx.magFilter=T.LinearFilter;tx.generateMipmaps=false} R.copyFramebufferToTexture(tx); E.t0=performance.now(); E.ok(); return }
  if(!E.t0)return; if(!TEL)telon(); const t=(performance.now()-E.t0)/1000,u=TEL.m,q=E.ab?Math.min(1,(performance.now()-E.ab)/560):0,s=suav(q); u.m.value=tx; u.c.value.set(E.c[0],E.c[1]); u.v.value.set(1+.16*(1-Math.exp(-t*2.2))+s*(E.d>0?.75:.35),-E.d*(.02*(1-Math.exp(-t*3))+s*.10),q?.02+s*1.5:0,C.cam.right/C.cam.top); R.render(TEL,C.PC); if(q>=1){const f=E.fin;E=null;f()} }
export const enB=()=>!!E;
// p: la puerta (con a: a donde lleva; d: 1 baja, -1 sube)
export async function cruzaB(p){ if(E||C.viajando())return; const a=p.a,yo=C.yo,d=p.d||1,w=a[0]>=900; if(w&&!MU.hayMundo())return C.viaja(a); C.empieza(a); let sal=0; try{
  C.pasea(p.x,p.y+.28); await Promise.race([esp(()=>!C.paseando()),new Promise(r=>setTimeout(r,420))]); C.pasea();
  await new Promise(ok=>{E={toma:1,ok,d,c:C.enUV(yo.x,yo.y,.9)}}); yo.x=a[0]; yo.y=a[1]+.34; yo.a=a[2]; if(a[3])a[3](); C.asienta(); const t0=performance.now();
  if(w){ MU.recicla(); let li=0; await esp(()=>{ if(MU.pasoM(1,C.movil?2:4)===0)li++;else li=0; return li>1||performance.now()-t0>15000 }); C.luces() }
  else { MU.vaciaM(); C.zonas(); await esp(()=>C.listas()||performance.now()-t0>14000) }
  C.corre(d); sal=1; E.c=C.enUV(yo.x,yo.y,.9); const fin=new Promise(r=>{E.fin=r}); E.ab=performance.now(); C.pasea(a[0],a[1]-.55); setTimeout(()=>{C.pasea();C.acaba()},300); await Promise.race([fin,new Promise(r=>setTimeout(r,1500))]) }
 finally{ E=null; letras(''); C.pasea(); if(!sal)C.acaba(); arm=0; emp=0 } }
// caminar contra la entrada basta para pasar. Si el lugar es muy peligroso para tu nivel hay que tocar el boton
export function empuja(q,dt,sube){ if(!q||!q.d||!q.a){if(!q)arm=1;emp=0;return} if(!arm||!sube||q.ni&&riesgo(q.ni,C.nivel())>1||Math.abs(C.yo.x-q.x)>.75||C.yo.y<q.y-.42){emp=0;return} if((emp+=dt)>.22){emp=0;cruzaB(q)} }
// al acercarse se va trayendo lo de abajo y se asoma por el hueco
export function cercaB(ms,L){ if(ms-ult<260||E)return; ult=ms; let m=null,h=13; for(const q of L())if(q.pz){const e=Math.hypot(q.x-C.yo.x,q.y-C.yo.y);if(e<h){h=e;m=q}} MU.asoma(m,h) }
