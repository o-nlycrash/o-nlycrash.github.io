/* Personajes de vocación: zonas de color (cabeza/torso/piernas/pies) por huesos + máscara de piel por color.
   Uso: const v=await Vocation.load(buf); v.setZones({head:'#aa2222',torso:'#2244aa',legs:null,feet:'#553311'}); v.play('walk'); v.update(dt) */
(function(){
const T=THREE;
const zoneOfBone=n=>{
  if(/^(Head|FacialBone|R_Eye|L_Eye|NeckTwist)/.test(n))return 0;            // cabeza/pelo/casco
  if(/(Foot|ToeBase)/.test(n))return 3;                                       // pies/botas
  if(/(Thigh|Calf|KneeShare|Pelvis|Hip$)/.test(n))return 2;                   // piernas
  return 1;                                                                   // torso/armadura/brazos
};
function prepare(root){
  const mats=[];
  root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const g=o.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,bones=o.skeleton.bones;
    const bz=bones.map(b=>zoneOfBone(b.name)),n=si.count,z=new Float32Array(n*4);
    for(let i=0;i<n;i++){for(let k=0;k<4;k++){const w=sw.getComponent(i,k);if(w>0)z[i*4+bz[si.getComponent(i,k)]]+=w}}
    g.setAttribute('zone',new T.BufferAttribute(z,4));
    const m=o.material;m.roughness=.85;m.metalness=0;
    const U={uC:{value:[new T.Color(1,1,1),new T.Color(1,1,1),new T.Color(1,1,1),new T.Color(1,1,1)]},uOn:{value:new T.Vector4(0,0,0,0)}};
    m.userData.U=U;
    m.onBeforeCompile=s=>{
      s.uniforms.uC=U.uC;s.uniforms.uOn=U.uOn;
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 zone;varying vec4 vZone;').replace('#include <begin_vertex>','#include <begin_vertex>\nvZone=zone;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vZone;uniform vec3 uC[4];uniform vec4 uOn;')
       .replace('#include <map_fragment>',`#include <map_fragment>
{ vec3 c=diffuseColor.rgb; float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),d=mx-mn,sat=d/(mx+1e-4);
  float h=0.; if(d>1e-4){ if(mx==c.r)h=mod((c.g-c.b)/d,6.); else if(mx==c.g)h=(c.b-c.r)/d+2.; else h=(c.r-c.g)/d+4.; } h*=60.;
  float skin=smoothstep(.20,.34,sat)*(1.-smoothstep(8.,20.,abs(h-24.)))*smoothstep(.35,.5,mx);
  vec4 zw=vZone*uOn; float f=zw.x+zw.y+zw.z+zw.w;
  vec3 tc=(uC[0]*zw.x+uC[1]*zw.y+uC[2]*zw.z+uC[3]*zw.w)/max(f,1e-3);
  float lum=dot(c,vec3(.299,.587,.114)); vec3 tinted=tc*clamp(lum*2.0,0.,1.45);
  diffuseColor.rgb=mix(c,tinted,clamp(f,0.,1.)*(1.-skin)); }`);
    };
    m.customProgramCacheKey=()=>'vocZones';
    m.needsUpdate=true;mats.push(m);
  });
  return mats;
}
const ZN=['head','torso','legs','feet'];
const ATK_D=.75,_a=new T.Quaternion(),_b=new T.Quaternion(),_c=new T.Quaternion(),_v=new T.Vector3(),AX_Z=new T.Vector3(0,0,1),AX_Y=new T.Vector3(0,1,0);
class V{
  constructor(gltf){this.root=gltf.scene;this.mats=prepare(this.root);this.mixer=new T.AnimationMixer(this.root);this.actions={};this.stride={};
    for(const a of gltf.animations){
      // quitar root motion: el desplazamiento lo hace el juego, el clip se reproduce en el sitio
      const hp=a.tracks.find(t=>t.name==='Hip.position');
      if(hp){const v=hp.values,n=hp.times.length;this.stride[a.name]=Math.hypot(v[(n-1)*3]-v[0],v[(n-1)*3+1]-v[1],v[(n-1)*3+2]-v[2])/a.duration}   // unidades de modelo por segundo
      a.tracks=a.tracks.filter(t=>!/^(BoneRoot|Hip)\.position$/.test(t.name));
      this.actions[a.name]=this.mixer.clipAction(a)}
    this.cur=null}
  setZones(o){for(const m of this.mats){const U=m.userData.U;ZN.forEach((k,i)=>{const c=o[k];if(c){U.uC.value[i].set(c);U.uOn.value.setComponent(i,1)}else U.uOn.value.setComponent(i,0)})}}
  play(name,fade=.2,loop=true){const a=this.actions[name];if(!a||this.cur===a)return;a.reset();a.setLoop(loop?T.LoopRepeat:T.LoopOnce,Infinity);a.clampWhenFinished=!loop;if(this.cur)this.cur.crossFadeTo(a,fade,false);a.play();this.cur=a}
  /* Tajo procedural: el clip chop del rig es un hachazo hacia abajo; aquí el brazo derecho sube y baja hacia el FRENTE (+x del modelo) */
  startAtk(){this.atkT=0;this.atkOn=true;this.AD=ATK_D}
  _bones(){if(this.B)return this.B;const g=n=>this.root.getObjectByName(n);this.B={s1:g('Spine01'),s2:g('Spine02'),ua:g('R_Upperarm'),fa:g('R_Forearm'),lua:g('L_Upperarm'),hd:g('Head')};return this.B}
  _rot(b,ax,ang){if(!b||!b.parent)return;this.root.updateWorldMatrix(true,false);b.parent.updateWorldMatrix(true,false);
    this.root.getWorldQuaternion(_a);_v.copy(ax).applyQuaternion(_a);b.parent.getWorldQuaternion(_b);_v.applyQuaternion(_b.invert());_c.setFromAxisAngle(_v,ang);b.quaternion.premultiply(_c);b.updateMatrixWorld(true)}
  _slash(t){const B=this._bones(),D=ATK_D,u=t/D,r=Math.PI/180;
    const ph=(a,b)=>Math.min(1,Math.max(0,(u-a)/(b-a))),ez=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3);
    // 0-.30 preparación (brazo arriba, torso atrás) · .30-.48 golpe rápido al frente · .48-.62 sostén · .62-1 vuelta
    const up=ez(ph(0,.3)),hit=eo(ph(.3,.48)),back=ez(ph(.62,1)),w=(up-hit)*(1-back),f=hit*(1-back);
    const arm=(150*up-(150-85)*hit)*(1-back);                 // 0 (reposo) -> 150° arriba -> 85° al frente
    const lean=(11*w-14*f),twist=(-26*w+24*f);
    this._rot(B.s1,AX_Y,twist*.5*r);this._rot(B.s2,AX_Y,twist*.5*r);
    this._rot(B.s1,AX_Z,lean*.5*r);this._rot(B.s2,AX_Z,lean*.5*r);
    this._rot(B.ua,AX_Z,arm*r);this._rot(B.fa,AX_Z,-(40*w+10*f)*r);
    this._rot(B.lua,AX_Z,(-18*w+10*f)*r);
    if(B.hd)this._rot(B.hd,AX_Z,-(6*w)*r)}
  update(dt){this.mixer.update(dt);if(this.atkOn){this.atkT+=dt;if(this.atkT>=ATK_D){this.atkOn=false;this.atkT=0}else this._slash(this.atkT)}}
}
window.Vocation={async load(buf){const GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);const g=await new Promise((ok,no)=>GL.parse(buf,'',ok,no));return new V(g)}};
})();
