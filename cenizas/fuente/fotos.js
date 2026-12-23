// solo para las pruebas: saca los retratos de los monstruos y de los adornos
import * as T from 'three'; import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'; import {ARMAS,paleta,coloca} from './armas.js'; import {creaMat} from './mat.js';
const tinta=new T.ShaderMaterial({side:T.BackSide,uniforms:{e:{value:.016}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
uniform float e;void main(){vec3 objectNormal=normal;vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);w.xyz+=normalize(mat3(modelMatrix)*objectNormal)*e;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z+=.0028;}`,fragmentShader:'void main(){gl_FragColor=vec4(.03,.035,.055,1.);}'});
export async function fotos({CO,V}){ const R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,0);R.setPixelRatio(2);R.setSize(200,200,false); const NL=3,LP=[new T.Vector4(1.5,-1.8,1.6,8),new T.Vector4(-1.8,-1.3,2.2,6),new T.Vector4(0,-2.6,1,5)],LC=[new T.Vector3(1,.66,.4),new T.Vector3(.62,.68,.95),new T.Vector3(1,.85,.68)],mat=creaMat({U:{fl:{value:new T.Vector2(1,1)},t:{value:0}},LP,LC,NL,NE:1}); const o={},GL=new GLTFLoader();
  const foto=(S,al,z,ar)=>{const c=new T.OrthographicCamera(-al/2,al/2,al/2,-al/2,-20,40);c.up.set(0,0,1);c.position.set(0,-8,ar||3.2);c.lookAt(0,0,z);R.render(S,c);return R.domElement.toDataURL('image/webp',.86)};
  const borde=g=>{const L=[];g.traverse(m=>{if(m.isMesh)L.push(m)});for(const m of L){const k=m.clone();k.material=tinta;if(m.isSkinnedMesh)k.bind(m.skeleton,m.bindMatrix);m.parent.add(k)}};
  for(const k in CO.TIPOS){ const D=CO.TIPOS[k]; if(!D.glb)continue; const d=await GL.loadAsync(D.glb+'.glb'+V); let map; await new Promise(r=>new T.TextureLoader().load('pin_'+(D.pin||D.glb)+'.jpg'+V,t=>{t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;map=t;r()},0,()=>r()));
    const S=new T.Scene(),g=new T.Group(),h=new T.Group();h.rotation.x=Math.PI/2;h.scale.setScalar(D.esc);h.add(d.scene);g.add(h);S.add(g); d.scene.traverse(m=>{if(m.isMesh){const t=map||m.material.map;t.colorSpace=T.NoColorSpace;m.material=mat(t,.1,D.bo,D.ga*1.12,D.br,D.ti);m.frustumCulled=false}});
    const mix=new T.AnimationMixer(d.scene),a=d.animations.find(a=>a.name==='idle')||d.animations[0];mix.clipAction(a).play();mix.update(.1);g.updateMatrixWorld(true); const p={D,hu:{}};g.traverse(b=>{if(b.isBone||/mixamorig/.test(b.name))p.hu[b.name.replace(/^mixamorig:?/,'')]=b}); if(D.arma)coloca(p,mat,D.arma,'RightHand',D.dirA?D.dirA[0]:D.recta?[.10,0,1]:D.jefe?[1,-.1,.05]:[1,-.12,-.22],D.dirA?D.dirA[1]:D.recta?[1,0,-.1]:[0,-1,.2],D.jefe?1.35:1.1,.12);
    borde(g); g.rotation.z=-1.15; const al=D.fiera||D.glb==='rata'?D.alto*1.5+.5:D.alto*1.22; o['mon_'+k]=foto(S,al,D.fiera||D.glb==='rata'?D.alto*.36:D.alto*.50); }
  for(let s=0;s<4;s++)for(let k=0;k<2;k++){const S=new T.Scene(),g=new T.Group(),m=new T.Mesh(ARMAS['ad'+s+k](),mat(paleta,.1,.1,1.3));m.geometry.computeBoundingSphere();const q=m.geometry.boundingSphere;m.position.set(-q.center.x,-q.center.y,-q.center.z);g.add(m);S.add(g);borde(g);g.rotation.z=k?-1.1:1.95;o['ador_'+s+k]=foto(S,q.radius*2.05,0,2.6)}
  return o; }
