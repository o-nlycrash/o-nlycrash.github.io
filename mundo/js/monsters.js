/* Monstruos 3D (modelos con rig). Animacion: caminar del clip sincronizado con la velocidad real (sin patinar)
   y ataques hechos con codigo moviendo huesos. IA: reposo -> merodeo -> persecucion corta -> ataque -> volver a casa.
   Uso: MUNDO.Mon.init({scene,PL,blockedAt,VER}); MUNDO.Mon.spawnWhenReady(id,x,z); MUNDO.Mon.update(dt) */
(function(){
const T=THREE;window.MUNDO=window.MUNDO||{};
const DEF={
 orco:{f:'orco',h:2.5,spd:1.7,atk:'swing',nom:'Orco',aggro:6,rng:1.7},
 esqueleto:{f:'esqueleto',h:2.3,spd:1.9,atk:'stab',nom:'Esqueleto',aggro:6,rng:1.7},
 lobo:{f:'lobo',h:1.25,spd:3.1,atk:'bite',nom:'Lobo gris',aggro:6,rng:1.5}
};
let C=null;const LIST=[],PEND=[],CACHE={};
const AX_X=new T.Vector3(1,0,0),AX_L=new T.Vector3(-1,0,0),AX_Y=new T.Vector3(0,1,0);
const _a=new T.Quaternion(),_b=new T.Quaternion(),_c=new T.Quaternion(),_v=new T.Vector3(),_p=new T.Vector3(),_q=new T.Vector3();
const ez=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3),clamp01=x=>Math.min(1,Math.max(0,x));

async function load(id){
 const d=DEF[id];if(!CACHE[id])CACHE[id]=fetch('models/mon/'+d.f+'.glb?v='+C.VER).then(r=>r.arrayBuffer());
 const buf=(await CACHE[id]).slice(0),GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);
 return await new Promise((ok,no)=>GL.parse(buf,'',ok,no));
}
// rota un hueso alrededor de un eje del marco del monstruo (frente=+z, izquierda=+x, arriba=+y)
function rotB(o,b,ax,ang){if(!b||!b.parent)return;o.root.updateWorldMatrix(true,false);b.parent.updateWorldMatrix(true,false);
 o.root.getWorldQuaternion(_a);_v.copy(ax).applyQuaternion(_a);b.parent.getWorldQuaternion(_b);_v.applyQuaternion(_b.invert());_c.setFromAxisAngle(_v,ang);b.quaternion.premultiply(_c);b.updateMatrixWorld(true)}
function bone(o,n){return o.m.getObjectByName(n)}

// angulo hacia donde mira el modelo (segun huesos), para alinearlo a +z
function facing(m){
 m.updateMatrixWorld(true);const g=n=>m.getObjectByName(n);let b,c;
 if(g('L_Foot')&&g('L_ToeBase')){b=g('L_Foot');c=g('L_ToeBase')}else{b=g('tripoSpine_0')||g('tripoRoot');c=g('tripoHead_3')||g('tripoHead_0')}
 if(!b||!c)return 0;b.getWorldPosition(_p);c.getWorldPosition(_q);return Math.atan2(_q.x-_p.x,_q.z-_p.z)}

async function spawn(id,x,z){
 const d=DEF[id],gl=await load(id),m=gl.scene,root=new T.Group();
 const bb0=new T.Box3().setFromObject(m);m.scale.setScalar(d.h/(bb0.max.y-bb0.min.y));
 m.rotation.y=-facing(m);m.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(m);m.position.y-=bb.min.y;
 const k=m.scale.x;root.add(m);
 m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;if(o.material){o.material=o.material.clone();o.material.roughness=.85;o.material.metalness=0}}});
 const mix=new T.AnimationMixer(m);let walk=null,stride=0;
 for(const a of gl.animations){
  if(!/walk/i.test(a.name))continue;
  const hp=a.tracks.find(t=>/^Hip\.position$/.test(t.name));
  if(hp){const v=hp.values,n=hp.times.length;stride=Math.hypot(v[(n-1)*3]-v[0],v[(n-1)*3+1]-v[1],v[(n-1)*3+2]-v[2])*k/a.duration}
  else stride=d.h*1.9/a.duration;
  a.tracks=a.tracks.filter(t=>!/^(BoneRoot|Hip|Root)\.position$/.test(t.name));
  walk=mix.clipAction(a);
  const ft=m.getObjectByName('L_Foot')||m.getObjectByName('tripo0_Left_Limb_3')||m.getObjectByName('tripo1_Left_Limb_3');
  if(ft){walk.play();const N=32,zs=[];for(let i=0;i<=N;i++){walk.time=a.duration*i/N;mix.update(0);m.updateMatrixWorld(true);ft.getWorldPosition(_p);zs.push(_p.z)}
   let sum=0,c=0;for(let i=0;i<N;i++){const v=(zs[i+1]-zs[i])/(a.duration/N);if(v<0){sum+=-v;c++}}
   if(c>2)stride=sum/c;walk.time=0;mix.update(0)}
 }
 if(walk){walk.play();walk.paused=true}
 const o={id,d,root,m,mix,walk,stride:stride||2,k,x,z,hx:x,hz:z,yaw:Math.random()*6.28,st:'idle',t:Math.random()*2,cd:0,au:0,go:false,ph:Math.random()*6,lunge:0,lastL:0,dip:0};
 root.position.set(x,0,z);C.scene.add(root);LIST.push(o);return o;
}
function spawnWhenReady(id,x,z){PEND.push({id,x,z,busy:false})}
function freeAt(x,z){return !C.blockedAt(Math.floor(x),Math.floor(z))}
function freeNear(x,z){for(let r=0;r<=6;r++){const n=r?8*r:1;for(let a=0;a<n;a++){const t=a/n*6.283,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;if(freeAt(px,pz)&&freeAt(px+1,pz)&&freeAt(px-1,pz)&&freeAt(px,pz+1)&&freeAt(px,pz-1))return[Math.floor(px)+.5,Math.floor(pz)+.5]}}return null}
function step(o,dx,dz){const nx=o.x+dx,nz=o.z+dz;if(freeAt(nx,o.z))o.x=nx;if(freeAt(o.x,nz))o.z=nz}
function turn(o,tg,dt){let d=tg-o.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));o.yaw+=d*Math.min(1,dt*8)}
function walkAnim(o,speed){if(!o.walk)return;o.walk.paused=false;o.walk.timeScale=Math.min(5,Math.max(.25,speed/o.stride))}
function idleAnim(o){if(o.walk)o.walk.paused=true}

const R=Math.PI/180;
// ataques por codigo (u = 0..1). bones=false solo calcula el avance (lunge); bones=true mueve los huesos
function applyAtk(o,u,bones){
 const rot=bones?rotB:()=>{},ph=(a,b)=>clamp01((u-a)/(b-a)),mt=o.d.atk,B=n=>bones?bone(o,n):null;
 if(mt==='swing'){ // orco: barrido horizontal con la maza, giro de torso y paso al frente
  const wind=ez(ph(0,.38)),hit=eo(ph(.38,.58)),back=ez(ph(.72,1)),w=(wind-hit)*(1-back),f=hit*(1-back),s=wind*(1-back);
  const tw=(-14*w+14*f);o.yawOff=(-22*w+24*f)*R;
  rot(o,B('Spine01'),AX_Y,tw*.5*R);rot(o,B('Spine02'),AX_Y,tw*.5*R);rot(o,B('Spine01'),AX_X,(-10*w+8*f)*R);rot(o,B('Spine02'),AX_X,(-8*w+8*f)*R);
  rot(o,B('R_Upperarm'),AX_L,(120*s-10*hit*(1-back))*R);rot(o,B('R_Forearm'),AX_L,-(45*w+8*f)*R);rot(o,B('L_Upperarm'),AX_L,(-20*w+25*f)*R);rot(o,B('Head'),AX_Y,-tw*.5*R);
  o.lunge=f*.55;o.dip=0;
 }else if(mt==='stab'){ // esqueleto: estocada recta con la espada
  const wind=ez(ph(0,.35)),hit=eo(ph(.35,.5)),back=ez(ph(.65,1)),w=(wind-hit)*(1-back),f=hit*(1-back);
  const tw=(-10*w+8*f);o.yawOff=(-12*w+10*f)*R;
  rot(o,B('Spine01'),AX_Y,tw*.5*R);rot(o,B('Spine02'),AX_Y,tw*.5*R);rot(o,B('Spine01'),AX_X,(-8*w+12*f)*R);rot(o,B('Spine02'),AX_X,(-6*w+10*f)*R);
  rot(o,B('R_Upperarm'),AX_L,(35*w+82*f)*R);rot(o,B('R_Forearm'),AX_L,-(95*w+4*f)*R);rot(o,B('L_Upperarm'),AX_L,(-40*w+30*f)*R);rot(o,B('Head'),AX_X,6*f*R);
  o.lunge=f*.7;o.dip=0;
 }else{ // lobo: agacharse, saltar hacia adelante y morder
  const crouch=ez(ph(0,.3)),jump=eo(ph(.3,.5)),back=ez(ph(.62,1)),c=(crouch-jump)*(1-back),f=jump*(1-back);
  rot(o,B('tripoHead_3'),AX_X,(-18*c+38*f)*R);rot(o,B('tripoHead_2'),AX_X,(-12*c+22*f)*R);rot(o,B('tripoHead_1'),AX_X,(-6*c+10*f)*R);
  rot(o,B('tripoSpine_1'),AX_X,(10*c-8*f)*R);rot(o,B('tripoSpine_2'),AX_X,(8*c-6*f)*R);
  o.lunge=f*1.5;o.dip=-.12*c;
 }
}
function update(dt){
 if(!C)return;const P=C.PL;
 for(let i=PEND.length-1;i>=0;i--){const e=PEND[i];if(e.busy)continue;const f=freeNear(e.x,e.z);if(f){e.busy=true;spawn(e.id,f[0],f[1]).then(()=>{PEND.splice(PEND.indexOf(e),1)})}}
 for(const o of LIST){
  const dx=P.x-o.x,dz=P.z-o.z,dist=Math.hypot(dx,dz),home=Math.hypot(o.hx-o.x,o.hz-o.z);
  let spd=0;o.dip=0;if(o.st!=='atk')o.yawOff=0;
  if(o.cd>0)o.cd-=dt;
  if(o.st==='atk'){
   o.au+=dt/.85;applyAtk(o,Math.min(1,o.au),false);
   const dL=o.lunge-o.lastL;o.lastL=o.lunge;if(dL>0)step(o,Math.sin(o.yaw)*dL,Math.cos(o.yaw)*dL);
   if(o.au>=1){o.st='chase';o.cd=1.4;o.lastL=0;o.lunge=0}
   idleAnim(o);
  }else{
   if(o.st==='back'){if(home<1.5){o.st='idle';o.t=1}}
   else if(dist<o.d.aggro&&home<13)o.st='chase';
   else if(o.st==='chase')o.st=home>=13?'back':'idle';
   if(o.st==='chase'){
    turn(o,Math.atan2(dx,dz),dt);
    if(dist>o.d.rng){spd=o.d.spd;step(o,Math.sin(o.yaw)*spd*dt,Math.cos(o.yaw)*spd*dt)}
    else if(o.cd<=0){o.st='atk';o.au=0;o.lastL=0}
   }else if(o.st==='back'){
    turn(o,Math.atan2(o.hx-o.x,o.hz-o.z),dt);spd=o.d.spd;step(o,Math.sin(o.yaw)*spd*dt,Math.cos(o.yaw)*spd*dt)
   }else{
    o.t-=dt;
    if(o.t<=0){o.t=2+Math.random()*3;o.go=Math.random()<.6;if(o.go)o.tg=Math.atan2(o.hx-o.x+(Math.random()-.5)*10,o.hz-o.z+(Math.random()-.5)*10)}
    if(o.go){turn(o,o.tg,dt);spd=o.d.spd*.4;step(o,Math.sin(o.yaw)*spd*dt,Math.cos(o.yaw)*spd*dt)}
   }
   if(spd>0)walkAnim(o,spd);else idleAnim(o);
  }
  o.ph+=dt*2;o.m.scale.y=o.k*(1+.012*Math.sin(o.ph));
  o.root.position.set(o.x,0,o.z);o.root.rotation.y=o.yaw+(o.yawOff||0);o.root.rotation.x=o.dip;
  o.mix.update(dt);
  if(o.st==='atk')applyAtk(o,Math.min(1,o.au),true);   // el mixer reescribe los huesos: se aplica el ataque encima
 }
}
MUNDO.Mon={init(c){C=c},spawn,spawnWhenReady,update,list:LIST,DEF};
})();
