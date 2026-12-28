// Retrato vivo del vecino con el que hablas: su propio cuerpo en 3D, de pecho para arriba, dibujado en cada cuadro con la boca y la cabeza al ritmo de la voz.
// Se dibuja en una esquina del lienzo del juego justo antes de pintar el mundo (que la tapa) y de ahi se copia al recuadro.
import * as T from 'three'; import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'; import {BOCA} from './boca-datos.js'; import {creaMat} from './mat.js';
const NL=20,LP=[...Array(NL)].map(()=>new T.Vector4(0,0,-99,0)),LC=[...Array(NL)].map(()=>new T.Vector3()); LP[0].set(1.1,-1.5,2.0,7);LP[1].set(-1.6,-1.0,2.4,6);LP[2].set(0,-2.2,1.5,5);LC[0].set(1,.70,.45);LC[1].set(.55,.62,.95);LC[2].set(1,.88,.74);
const mat=creaMat({U:{fl:{value:new T.Vector2(1,1)},t:{value:0}},LP,LC,NL,NE:1}), tinta=new T.ShaderMaterial({side:T.BackSide,vertexShader:`#include <common>
#include <skinning_pars_vertex>
void main(){vec3 objectNormal=normal;vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);w.xyz+=normalize(mat3(modelMatrix)*objectNormal)*.016;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z+=.0028;}`,fragmentShader:'void main(){gl_FragColor=vec4(.03,.035,.055,1.);}'});
const S=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,-20,40),FON=new T.Color().setRGB(.150,.108,.082),ant=new T.Color(),q1=new T.Quaternion(),e1=new T.Euler(),hp=new T.Vector3(); cam.up.set(0,0,1); let C=null,X=null,z=null,pide=0; const PX=280;
export const conRetrato=c=>{C=c};
export function quitaRetrato(){ pide++; if(!z)return; S.remove(z.g); z.mix.stopAllAction(); z.g.traverse(m=>{if(m.isSkinnedMesh&&m.skeleton.boneTexture)m.skeleton.dispose();if(m.isMesh&&m.material!==tinta&&!m.esB)m.material.dispose()}); z=null; }
export async function ponRetrato(p,cv,alSalir){ quitaRetrato(); const mi=pide,d=await C.modV(p.f); if(mi!==pide||!d)return; const B=BOCA[p.f]||{},g=new T.Group(),h=new T.Group(),esc=clone(d.scene); h.rotation.x=Math.PI/2;h.scale.setScalar(2.2);h.add(esc);g.add(h);g.rotation.z=-1.35; const M=[];esc.traverse(m=>{if(m.isMesh)M.push(m)});
  for(const m of M){ m.material=mat(m.material.map,.1,1.4,(p.ga||1)*1.15,0,p.ti||[1,1,1]); m.frustumCulled=false; const k=m.clone(); k.material=tinta; if(m.isSkinnedMesh)k.bind(m.skeleton,m.bindMatrix); m.parent.add(k) }
  const mix=new T.AnimationMixer(esc),a=d.animations.find(a=>a.name==='idle')||d.animations[0]; if(a)mix.clipAction(a).play(); mix.setTime(0); S.add(g); g.updateMatrixWorld(true); let H=null,K=null; g.traverse(b=>{if(b.isBone){if(/Head$/.test(b.name))H=b;if(/neck$/i.test(b.name))K=b}}); if(!H){S.remove(g);return}
  let bo=null,ka=1; if(B.p){ bo=new T.Mesh(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial({color:new T.Color().setRGB(.13,.035,.04)})); bo.esB=1; bo.position.fromArray(B.p);bo.quaternion.fromArray(B.q);let O=null;esc.traverse(m=>{if(m.isSkinnedMesh&&!O)O=m.skeleton.boneInverses.ojo});if(O){bo.position.applyMatrix4(O);ka=O.getMaxScaleOnAxis()} /* las cabezas ya no miden lo mismo que cuando se midio la boca */ H.add(bo) }
  hp.setFromMatrixPosition(H.matrixWorld); const al=B.al||.80; cv.width=cv.height=PX; X=cv.getContext('2d'); z={g,mix,H,K,bo,w:(B.w||0)*ka,al,cz:hp.z+(B.dz??.06)-al*.02,x:hp.x,y:hp.y,z0:hp.z,b:0,h:0,t:Math.random()*20,alSalir,cv}; }
// boca: 0 cerrada .. 1 abierta del todo; habla: 0 callado .. 1 hablando
export function pintaRetrato(R,dt,boca,habla){ if(!z||dt<=0)return; dt=Math.min(.05,dt); z.t+=dt; z.b+=(boca-z.b)*Math.min(1,dt*(boca>z.b?24:15)); z.h+=(habla-z.h)*Math.min(1,dt*4); z.mix.update(dt*.8); const t=z.t,k=z.h;
  // cabeceo suave al hablar, encima de su propia postura
  e1.set((Math.sin(t*3.1)*.030+Math.sin(t*5.3+1)*.020+z.b*.028)*k+Math.sin(t*.9)*.010,(Math.sin(t*1.9)*.050+Math.sin(t*3.7+2)*.018)*k,Math.sin(t*2.3+.6)*.028*k); z.H.quaternion.multiply(q1.setFromEuler(e1)); if(z.K){e1.set(Math.sin(t*1.6)*.018*k,Math.sin(t*1.2+1)*.026*k,0);z.K.quaternion.multiply(q1.setFromEuler(e1))}
  if(z.bo){const v=z.b;z.bo.visible=v>.04;z.bo.scale.set(z.w*(1.05-.05*v),z.w*(.08+.54*v),z.w*.55)}
  z.g.updateMatrixWorld(true); hp.setFromMatrixPosition(z.H.matrixWorld); const f=Math.min(1,dt*6); z.x+=(hp.x-z.x)*f;z.y+=(hp.y-z.y)*f;z.zz=(z.zz||0)+((hp.z-z.z0)*.7-(z.zz||0))*f; const c=z.cz+z.zz,a=z.al*.44; cam.left=-a;cam.right=a;cam.top=a;cam.bottom=-a;cam.position.set(z.x,z.y-8,c+1);cam.lookAt(z.x,z.y,c);cam.updateProjectionMatrix();
  const L=R.domElement,n=Math.min(PX*2,L.width,L.height),d=R.getPixelRatio(); if(n<60)return; R.setRenderTarget(null); R.getClearColor(ant); const aa=R.getClearAlpha(); R.setViewport(0,0,n/d,n/d);R.setScissor(0,0,n/d,n/d);R.setScissorTest(true);R.setClearColor(FON,1);R.clear();R.render(S,cam); X.imageSmoothingQuality='medium'; X.drawImage(L,0,L.height-n,n,n,0,0,PX,PX);
  R.setScissorTest(false);R.setViewport(0,0,L.width/d,L.height/d);R.setClearColor(ant,aa); if(z.alSalir){z.alSalir();z.alSalir=null} }
