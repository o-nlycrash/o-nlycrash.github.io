// vista previa del personaje en la pantalla de inicio
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {creaMat} from './mat.js';
import {ESTILO,armaDe} from './armas.js'; import {adorna} from './adornos.js';
import {SKINS,COLORES,limpio,tinte,colores,cual,brillo} from './traje.js';
import {malla,avanza} from './fx.js';
import {PISO,emite,reinicia} from './aura.js';
const V='?v=67',NL=3; let R,S,cam,cv,vivo=false,g=null,p=null,q=null,voc=-1,turno=0,gira=.0,cae=0,t0=0; const M={},GL=new GLTFLoader(),TL=new T.TextureLoader();
const UT={fl:{value:new T.Vector2(1,1)},t:{value:0}}; const LP=[...Array(NL)].map(()=>new T.Vector4()),LC=[...Array(NL)].map(()=>new T.Vector3()),mat=creaMat({U:UT,LP,LC,NL,NE:1});
LP[0].set(1.5,-1.5,1.5,7);LC[0].set(1,.62,.32);LP[1].set(-1.8,-1.3,2.2,5);LC[1].set(.62,.68,.95);LP[2].set(0,-2.6,1,4);LC[2].set(1,.8,.6);
const piso=new T.Mesh(new T.PlaneGeometry(2.4,2.4),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{t:UT.t,k:{value:0},C:{value:new T.Vector3()}},vertexShader:'varying vec2 r;void main(){r=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;varying vec2 r;uniform float t;uniform int k;uniform vec3 C;'+PISO+'void main(){vec3 l=auraPiso(r,k,C,t);gl_FragColor=vec4(l,max(l.r,max(l.g,l.b)));}'})); piso.position.z=.01;piso.visible=false;
const tinta=new T.ShaderMaterial({side:T.BackSide,uniforms:{e:{value:.014}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
uniform float e;void main(){vec3 objectNormal=normal;vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);w.xyz+=normalize(mat3(modelMatrix)*objectNormal)*e;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z+=.0028;}`,fragmentShader:'void main(){gl_FragColor=vec4(.03,.035,.055,1.);}'});
const trae=(s,g_)=>M[s+'-'+g_]||(M[s+'-'+g_]=(async()=>{const f=cual({s,g:g_}).f,[d,t,z]=await Promise.all([GL.loadAsync(f+'.glb'+V),TL.loadAsync('pin_'+f+'.jpg'+V),TL.loadAsync('zon_'+f+'.webp'+V)]);t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
  const G=new T.Group(),h=new T.Group();h.rotation.x=Math.PI/2;h.scale.setScalar(2.2);h.add(d.scene);G.add(h); const tj=tinte(limpio({s,g:g_}),z),b=[]; d.scene.traverse(m=>{if(m.isMesh)b.push(m)}); for(const m of b){m.material=mat(t,.1,1.4,1.25,0,[1,1,1],tj);m.frustumCulled=false;const o=m.clone();o.material=tinta;if(m.isSkinnedMesh)o.bind(m.skeleton,m.bindMatrix);m.parent.add(o)}
  const mix=new T.AnimationMixer(d.scene),a=d.animations.find(a=>!/walk/.test(a.name)); a.tracks.forEach(t=>{if(/Hips\.position$/.test(t.name)){const v=t.values;for(let j=0;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]}}}); mix.clipAction(a).play();
  const P={g:G,mix,tj,hu:{},arm:-1}; mix.update(0);G.updateMatrixWorld(true);G.traverse(b=>{if(b.isBone||/mixamorig/.test(b.name))P.hu[b.name.replace(/^mixamorig:?/,'')]=b}); return P})().catch(e=>{delete M[s+'-'+g_];throw e}));
function arma(P,v,a=0){ const cl=v+'|'+a; if(P.arm===cl)return; const x=P.g.rotation.z,m=P.mix.time; for(const o of P.cosas||[])o.removeFromParent(); P.g.rotation.z=0;P.mix.setTime(0);P.g.updateMatrixWorld(true); const an=new Set();P.g.traverse(o=>an.add(o)); if(v>=0)armaDe(P,v,mat,.12); P.ador=[];adorna(P,q.s,a,mat,.13); P.cosas=[];P.g.traverse(o=>{if(!an.has(o)&&o.isMesh)P.cosas.push(o)}); for(const o of [...P.cosas]){const k=new T.Mesh(o.geometry,tinta);k.matrixAutoUpdate=false;k.matrix.copy(o.matrix);k.frustumCulled=false;o.parent.add(k);P.cosas.push(k)} P.g.rotation.z=x;P.mix.setTime(m);P.arm=cl; }
function talla(){ const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){R.setPixelRatio(d);R.setSize(w,h,false)} const al=2.86,as=w/h;cam.top=al/2;cam.bottom=-al/2;cam.right=al*as/2;cam.left=-cam.right;cam.updateProjectionMatrix(); }
function cuadro(ms){ if(!vivo)return; if(!cv.isConnected){vivo=false;return} requestAnimationFrame(cuadro); const dt=Math.min(.05,(ms-t0)/1000||0);t0=ms; talla(); if(!p)return; if(cae>0)cae-=dt;else gira+=(0-gira)*Math.min(1,dt*1.5); p.g.rotation.z=-1.25+Math.sin(ms/2600)*.35*(cae>0?0:1)+gira; UT.t.value=ms/1000;p.mix.update(dt); vivoFx(dt,ms/1000); R.render(S,cam); }
function vivoFx(dt,s){ const k=SKINS[q.s].p?q.s-3:0; piso.visible=k>0; if(k){const C=brillo(q);piso.material.uniforms.k.value=k;piso.material.uniforms.C.value.set(...C);emite(k,C,0,0,0,dt,s)} avanza(dt,s) }
window.VISTA={SKINS,COLORES,limpio,
 monta(c){ cv=c; if(!R||R.domElement!==c){R&&R.dispose();for(const k in M)delete M[k];g=p=null;R=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,0);S=new T.Scene();S.add(piso,malla);cam=new T.OrthographicCamera(-1,1,1,-1,-20,40);cam.up.set(0,0,1);cam.position.set(0,-8,3.6);cam.lookAt(0,0,1.06);ESTILO.v=1}
  let x0=null;c.onpointerdown=e=>{x0=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(x0===null)return;gira+=(e.clientX-x0)*.014;x0=e.clientX;cae=6};c.onpointerup=c.onpointercancel=()=>{x0=null}; if(!vivo){vivo=true;t0=performance.now();requestAnimationFrame(cuadro)} },
 async pon(l,v){ const k=++turno; q=limpio(l,Math.max(0,v)); const P=await trae(q.s,q.g); if(k!==turno)return false;reinicia(); if(g!==P.g){if(g)S.remove(g);g=P.g;S.add(g)} p=P; colores(q).forEach((c,i)=>P.tj.zc[i].copy(c)); arma(P,v,q.a); return true },
 foto(){ if(!p)return''; const o=document.createElement('canvas');o.width=124;o.height=144; const z=p.g.rotation.z;p.g.rotation.z=-1.25;p.mix.setTime(0);talla();R.render(S,cam); const x=o.getContext('2d');const g=x.createRadialGradient(62,60,5,62,72,95);g.addColorStop(0,'#5a4030');g.addColorStop(1,'#15110f');x.fillStyle=g;x.fillRect(0,0,124,144); const h=cv.height*.56,w=h*124/144; x.drawImage(cv,(cv.width-w)/2,cv.height*.07,w,h,0,0,124,144);p.g.rotation.z=z; return o.toDataURL('image/jpeg',.82) },
 fx(n){for(let i=0;i<n;i++)vivoFx(.04,40+i*.04);UT.t.value=40+n*.04},
 prueba(a){p.g.rotation.z=a;p.mix.setTime(0);talla();R.render(S,cam);return cv},
 quita(){ vivo=false;turno++; }};
const uvm=new T.ShaderMaterial({vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying vec2 u;void main(){u=uv;vec3 objectNormal=normal;vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
gl_Position=projectionMatrix*viewMatrix*(modelMatrix*vec4(transformed,1.));}`,fragmentShader:'varying vec2 u;void main(){vec2 p=clamp(floor(u*1024.),0.,1023.);vec2 h=floor(p/4.),l=p-h*4.;gl_FragColor=vec4(h/255.,(128.+l.x*16.+l.y)/255.,1.);}'});
window.VUV=(a)=>{ const W=cv.width,H=cv.height,rt=new T.WebGLRenderTarget(W,H,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}); p.g.rotation.z=a;p.mix.setTime(0);talla(); const sw=[],hid=[]; p.g.traverse(o=>{if(!o.isMesh)return;if(o.material===tinta){hid.push(o);o.visible=false}else{sw.push([o,o.material]);o.material=uvm}}); const pv=piso.visible,mv=malla.visible;piso.visible=malla.visible=false; R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(S,cam); const b=new Uint8Array(W*H*4);R.readRenderTargetPixels(rt,0,0,W,H,b);R.setRenderTarget(null); for(const[o,m]of sw)o.material=m;for(const o of hid)o.visible=true;piso.visible=pv;malla.visible=mv;rt.dispose(); return{W,H,b} };
window.VLIMPIA=()=>{malla.visible=false;piso.visible=false};
