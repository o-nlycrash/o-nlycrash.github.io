// mesa de prueba: todos los modelos en fila con la luz del juego, para comparar texturas
import * as T from 'three'; import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'; import {creaMat} from './mat.js'; import {ARMAS,paleta,modelo,ESTILO} from './armas.js';
const tinta=new T.ShaderMaterial({side:T.BackSide,uniforms:{e:{value:.011}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
uniform float e;void main(){vec3 objectNormal=normal;vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);w.xyz+=normalize(mat3(modelMatrix)*objectNormal)*e;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z+=.0028;}`,fragmentShader:'void main(){gl_FragColor=vec4(.03,.035,.055,1.);}'});
const NL=3,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0x2a2f36,1);
const tx=(u,q)=>new Promise(r=>new T.TextureLoader().load(u,t=>{t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;r(t)},0,()=>r(null)));
window.mesa=async(L,{px=240,ca='pin_',nor='',gi=[0.35],clip='idle',ref=false}={})=>{ const W=document.createElement('canvas');W.width=px*gi.length*L.length;W.height=px;const X=W.getContext('2d');R.setSize(px,px,false);let i=0;
 for(const f of L){ const d=await new GLTFLoader().loadAsync(f+'.glb'),map=await tx(ca+f+(ca==='pin_'?'.jpg':'.webp'))||await tx('pin_'+f+'.jpg'),no=nor?await tx(nor+f+'.webp'):null; const S=new T.Scene(),g=new T.Group(),h=new T.Group();h.rotation.x=Math.PI/2;h.scale.setScalar(2.2);h.add(d.scene);g.add(h);S.add(g);
  const mix=new T.AnimationMixer(d.scene),a=d.animations.find(a=>a.name===clip)||d.animations[0];if(a){mix.clipAction(a).play();mix.update(.1)}
  const LP=[new T.Vector4(1.6,-1.2,1.1,7),new T.Vector4(0,0,0,0),new T.Vector4()],LC=[new T.Vector3(1,.55,.22),new T.Vector3(),new T.Vector3()],mat=creaMat({U:{cv:{value:new T.Vector3(1,1,1)},cw:{value:0},fl:{value:new T.Vector2(1,1)},t:{value:0}},LP,LC,NL,NE:1});
  const M=[];d.scene.traverse(m=>m.isMesh&&M.push(m)); for(const m of M){const im=m.material.map;const ch=im&&im.image.width<=64;if(im)im.colorSpace=T.NoColorSpace;m.material=mat(ch?im:map,.1);if(no&&!ch&&m.material.uniforms.nor){m.material.uniforms.nor.value=no;m.material.uniforms.kn.value=1}m.frustumCulled=false;const k=m.clone();k.material=tinta;if(m.isSkinnedMesh)k.bind(m.skeleton,m.bindMatrix);m.parent.add(k)}
  g.updateMatrixWorld(true);const B=new T.Box3();for(const m of M){if(m.isSkinnedMesh){m.computeBoundingBox();B.union(m.boundingBox.clone().applyMatrix4(m.matrixWorld))}else B.expandByObject(m)} const z=B.getSize(new T.Vector3()),al=Math.max(z.z*.95,Math.hypot(z.x,z.y)*.8)*1.1,cz=(B.min.z+B.max.z)/2;
  for(const r of gi){g.rotation.z=r;const c=new T.OrthographicCamera(-al/2,al/2,al/2,-al/2,-20,40);c.up.set(0,0,1);c.position.set(0,-6.56,cz+7.55);c.lookAt(0,0,cz);R.render(S,c);X.drawImage(R.domElement,i++*px,0)} }
 return W.toDataURL('image/jpeg',.92) };

window.armas=(L,{px=300,ro=[.35]}={})=>{ ESTILO.v=1; const W=document.createElement('canvas');W.width=px*L.length;W.height=px*ro.length;const X=W.getContext('2d');R.setSize(px,px,false);
 const LP=[new T.Vector4(1.2,-1.6,1.2,5),new T.Vector4(),new T.Vector4()],LC=[new T.Vector3(1,.55,.22),new T.Vector3(),new T.Vector3()],mat=creaMat({U:{cv:{value:new T.Vector3(1,1,1)},cw:{value:0},fl:{value:new T.Vector2(1,1)},t:{value:0}},LP,LC,NL,NE:1});
 L.forEach((q,i)=>{const[n,t=0]=q.split(':'),ge=+t?modelo(n,+t):ARMAS[n]();ge.computeBoundingSphere();const b=ge.boundingSphere,S=new T.Scene(),g=new T.Group(),m=new T.Mesh(ge,mat(paleta,.1)),k=new T.Mesh(ge,tinta);m.position.copy(b.center).negate();k.position.copy(m.position);g.add(m,k);S.add(g);ro.forEach((r,j)=>{g.rotation.set(...(Array.isArray(r)?r:[.9,0,r]));g.updateMatrixWorld(true);const a=b.radius*1.02,c=new T.OrthographicCamera(-a,a,a,-a,-20,40);c.up.set(0,0,1);c.position.set(0,-6.56,7.55);c.lookAt(0,0,0);R.render(S,c);X.drawImage(R.domElement,i*px,j*px)})});return W.toDataURL('image/jpeg',.92) };
