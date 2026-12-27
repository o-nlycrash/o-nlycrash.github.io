// Dobles de luz: el mismo muneco del jugador, con su misma pose, dibujado otra vez en otro sitio. Comparte huesos y formas, asi casi no cuesta.
import * as T from 'three';
const TI={value:0}, LIB=[], VIV=new Set, I=new T.Matrix4,M=new T.Matrix4,A=new T.Matrix4;
const mat=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(1,1,1)},al:{value:1},t:TI},
 vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying vec3 vN; varying float vZ;
void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
vN=normalize(normalMatrix*objectNormal);
#include <begin_vertex>
#include <skinning_vertex>
#include <project_vertex>
vZ=(modelMatrix*vec4(transformed,1.)).z; }`,
 fragmentShader:`uniform vec3 c; uniform float al,t; varying vec3 vN; varying float vZ;
void main(){ float r=pow(1.-min(1.,abs(vN.z)),1.4), b=.72+.28*step(.35,fract(vZ*7.-t*1.6)), s=smoothstep(.0,.35,vZ); vec3 o=(c*(.20+.95*r)+vec3(1.)*pow(r,3.)*.55)*b*al*(.35+.65*s); gl_FragColor=vec4(o,1.); }`});
export function holo(S,p,c){ if(!p||!p.g||VIV.size>=9)return null; const L=[]; p.g.traverse(m=>{if(!m.isMesh||!m.visible||m.material&&(m.material.side===T.BackSide||m.material.transparent&&!m.isSkinnedMesh))return; const k=m.isSkinnedMesh; let q=LIB.find(q=>!q.usa&&q.k===k); if(!q){const mt=mat();q={k,m:k?new T.SkinnedMesh(m.geometry,mt):new T.Mesh(m.geometry,mt)};q.m.matrixAutoUpdate=false;q.m.matrixWorldAutoUpdate=false;q.m.updateMatrixWorld=()=>{};q.m.updateWorldMatrix=()=>{};q.m.frustumCulled=false;q.m.renderOrder=4.9;LIB.push(q)} q.usa=1;q.de=m;q.m.geometry=m.geometry; if(k){q.m.skeleton=m.skeleton;q.m.bindMatrix.copy(m.bindMatrix)} q.m.visible=false;S.add(q.m);L.push(q)}); if(!L.length)return null;
 const h={L,x:p.x,y:p.y,z:0,a:0,al:1,c,p,fin(){for(const q of L){q.usa=0;S.remove(q.m)}VIV.delete(h)}}; VIV.add(h); return h }
// se llama justo antes de dibujar, con el muneco ya colocado
export const cuantosH=()=>VIV.size; export function ponHolos(t){ TI.value=t; for(const h of VIV){ const g=h.p.g; if(!g||!g.visible){for(const q of h.L)q.m.visible=false;continue} g.updateMatrixWorld(true); A.makeTranslation(h.x,h.y,h.z).multiply(M.makeRotationZ(h.a)).multiply(I.makeTranslation(-g.position.x,-g.position.y,0)); for(const q of h.L){const m=q.de,o=q.m;o.visible=h.al>.01;o.matrixWorld.multiplyMatrices(A,m.matrixWorld);if(q.k)o.bindMatrixInverse.copy(m.matrixWorld).invert();o.material.uniforms.c.value.setRGB(...h.c);o.material.uniforms.al.value=h.al} } }
