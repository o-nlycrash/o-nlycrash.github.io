// Bajar y subir de golpe, como en los clasicos: pisas la escalera y ya estas en el otro piso. Si algo falta por dibujar, la pantalla se queda quieta en el ultimo cuadro (nunca en negro) hasta que esta listo
import * as T from 'three'; import * as MU from './mundo.js'; 
let C=null,TEL=null,tx=null,E=null,ult=0,arm=1,emp=0; const esp=f=>new Promise(ok=>{const v=()=>f()?ok():requestAnimationFrame(v);requestAnimationFrame(v)});
export const arrancaB=c=>{C=c};
function telon(){ TEL=new T.Scene(); const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{m:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 u;uniform sampler2D m;void main(){gl_FragColor=vec4(texture2D(m,u).rgb,1.);}'})); m.frustumCulled=false; TEL.add(m); TEL.m=m.material.uniforms }
// se llama al final de cada cuadro
let ets=null; const letras=v=>{ets=ets||document.getElementById('ets');if(ets&&ets.style.opacity!==v)ets.style.opacity=v};
export function pintaB(R){ if(!E)return; if(E.toma){ E.toma=0; const g=R.getDrawingBufferSize(new T.Vector2); if(!tx||tx.image.width!==g.x||tx.image.height!==g.y){tx&&tx.dispose();tx=new T.FramebufferTexture(g.x,g.y);tx.minFilter=tx.magFilter=T.LinearFilter;tx.generateMipmaps=false} R.copyFramebufferToTexture(tx); E.ok(); return }
 letras('0'); if(!TEL)telon(); TEL.m.m.value=tx; R.render(TEL,C.PC) }
export const enB=()=>!!E;
// p: la puerta (con a: a donde lleva; d: 1 baja, -1 sube)
export async function cruzaB(p){ if(E||C.viajando())return; const a=p.a,yo=C.yo,w=a[0]>=900,t1=performance.now(),de=yo.x,dx=yo.x,dy=yo.y; C.empieza(a); const tv=setTimeout(()=>C.velo(true),1100); try{
  await new Promise(ok=>{E={toma:1,ok}}); if(w&&!MU.hayMundo())await MU.cargaMundo(); yo.x=a[0]; yo.y=a[1]; yo.a=a[2]; if(a[3])a[3](); C.asienta(); const t0=performance.now();
  if(w){ MU.pasa();if(de>=900)C.destino(dx,dy);else MU.destino(); await esp(()=>{ MU.pasoM(1,C.movil?2:4); return MU.vis0()===0||performance.now()-t0>15000 }); C.luces() }
  else { MU.destino();MU.vaciaM(); C.zonas(); await esp(()=>C.listas()||performance.now()-t0>14000) } }
 catch(e){ C.falla&&C.falla() }
 finally{ clearTimeout(tv); C.velo(false); E=null; letras(''); C.acaba(); arm=0; emp=0; if(typeof __PRUEBA__!=='undefined'&&__PRUEBA__)(globalThis.BAJ=globalThis.BAJ||[]).push(Math.round(performance.now()-t1)) } }
// caminar contra la entrada basta para pasar. El letrero dice el nivel antes de entrar y se sale igual de rapido
export function empuja(q,dt,sube){ if(!q||!q.d||!q.a){if(!q)arm=1;emp=0;return} if(!arm||!sube||Math.abs(C.yo.x-q.x)>.75||C.yo.y<q.y-.7){emp=0;return} if((emp+=dt)>.05){emp=0;cruzaB(q)} }
// al acercarse se va trayendo lo de abajo y se asoma por el hueco
export function cercaB(ms,L){ if(ms-ult<260||E)return; ult=ms; let m=null,h=13; for(const q of L())if(q.pz){const e=Math.hypot(q.x-C.yo.x,q.y-C.yo.y);if(e<h){h=e;m=q}} MU.asoma(m,h); if(m&&h<9&&m.a&&m.a[0]>=900&&m.d)C.destino(m.a[0],m.a[1]);else MU.destino() }
