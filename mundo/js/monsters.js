/* Monstruos 3D (modelos Tripo con rig). Uso: MUNDO.Mon.init({scene,PL,blockedAt,VER}); MUNDO.Mon.spawn(id,x,z); MUNDO.Mon.update(dt)
   IA simple: reposo -> merodeo -> persecucion si el jugador esta cerca -> ataque con animacion propia. */
(function(){
const T=THREE;window.MUNDO=window.MUNDO||{};
// catalogo: archivo, altura en tiles, velocidad, animaciones, tipo de ataque
const DEF={
 orco:{f:'orco',h:2.5,spd:1.7,hp:60,atk:'slash',nom:'Orco'},
 esqueleto:{f:'esqueleto',h:2.3,spd:1.9,hp:40,atk:'slash',nom:'Esqueleto'},
 lobo:{f:'lobo',h:1.25,spd:3.1,hp:30,atk:'lunge',nom:'Lobo gris'}
};
let C=null;const LIST=[],CACHE={};
function anim(a,re){return a.find(x=>re.test(x.name))}
async function load(id){
 const d=DEF[id];if(!CACHE[id])CACHE[id]=fetch('models/mon/'+d.f+'.glb?v='+C.VER).then(r=>r.arrayBuffer());
 const buf=(await CACHE[id]).slice(0),GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);   // un parse por instancia (rig propio)
 return await new Promise((ok,no)=>GL.parse(buf,'',ok,no));
}
async function spawn(id,x,z){
 const d=DEF[id],gl=await load(id),src=gl.scene;
 const root=new T.Group(),m=src;root.add(m);
 const bb=new T.Box3().setFromObject(m),k=d.h/(bb.max.y-bb.min.y);m.scale.setScalar(k);m.updateMatrixWorld(true);
 const b2=new T.Box3().setFromObject(m);m.position.y-=b2.min.y;
 m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;if(o.material){o.material=o.material.clone();o.material.roughness=.85;o.material.metalness=0}}});
 const mix=new T.AnimationMixer(m),A={};
 for(const a of gl.animations){const c=a.clone();c.tracks=c.tracks.filter(t=>!/^(BoneRoot|Hip|Root)\.position$/.test(t.name));A[/slash/i.test(a.name)?'slash':/walk/i.test(a.name)?'walk':a.name]=mix.clipAction(c)}
 const o={id,d,root,m,mix,A,x,z,hx:x,hz:z,yaw:Math.random()*6.28,st:'idle',t:Math.random()*2,cd:0,hp:d.hp,cur:null,lung:0};
 root.position.set(x,0,z);C.scene.add(root);LIST.push(o);play(o,'walk',0);if(A.walk)A.walk.paused=true;return o;
}
function play(o,n,fade=.2){const a=o.A[n];if(!a||o.cur===a)return;a.paused=false;a.reset().play();if(o.cur)o.cur.crossFadeTo(a,fade,false);o.cur=a}
function free(o,x,z){return !C.blockedAt(Math.floor(x),Math.floor(z))}
function step(o,dx,dz){if(free(o,o.x+dx,o.z))o.x+=dx;if(free(o,o.x,o.z+dz))o.z+=dz}
function turn(o,tg,dt){let d=tg-o.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));o.yaw+=d*Math.min(1,dt*9)}
function update(dt){
 if(!C)return;const P=C.PL;
 for(const o of LIST){
  const dx=P.x-o.x,dz=P.z-o.z,dist=Math.hypot(dx,dz),home=Math.hypot(o.hx-o.x,o.hz-o.z);
  if(o.cd>0)o.cd-=dt;
  if(o.st==='atk'){
   o.t-=dt;
   if(o.d.atk==='lunge'){const u=1-o.t/.55;if(u>.25&&u<.6){step(o,Math.sin(o.yaw)*dt*6.5,Math.cos(o.yaw)*dt*6.5)}o.m.rotation.x=-Math.sin(Math.min(1,Math.max(0,u))*Math.PI)*.35}
   if(o.t<=0){o.st='chase';o.m.rotation.x=0;o.cd=1.5}
  }else if(dist<9&&home<16){ // perseguir
   o.st='chase';turn(o,Math.atan2(dx,dz),dt);
   if(dist>1.5){step(o,Math.sin(o.yaw)*o.d.spd*dt,Math.cos(o.yaw)*o.d.spd*dt);play(o,'walk')}
   else{if(o.cd<=0){o.st='atk';o.t=o.d.atk==='lunge'?.55:(o.A.slash?o.A.slash.getClip().duration:.9);if(o.A.slash){const s=o.A.slash;s.setLoop(T.LoopOnce,1);s.clampWhenFinished=true;s.paused=false;s.reset().play();if(o.cur&&o.cur!==s)o.cur.crossFadeTo(s,.1,false);o.cur=s}}else{if(o.A.walk)o.A.walk.paused=true}}
  }else{ // merodeo
   o.t-=dt;
   if(o.t<=0){o.t=2+Math.random()*3;o.go=Math.random()<.65;o.yaw=o.go?Math.atan2(o.hx-o.x+(Math.random()-.5)*8,o.hz-o.z+(Math.random()-.5)*8):o.yaw}
   if(o.go){step(o,Math.sin(o.yaw)*o.d.spd*.45*dt,Math.cos(o.yaw)*o.d.spd*.45*dt);play(o,'walk');if(o.A.walk)o.A.walk.timeScale=.6}else if(o.A.walk)o.A.walk.paused=true;
  }
  o.root.position.set(o.x,0,o.z);
  // los modelos Tripo miran a +z; yaw da la direccion de avance (sin,cos)
  o.root.rotation.y=o.yaw;
  o.mix.update(dt);
 }
}
MUNDO.Mon={init(c){C=c},spawn,update,list:LIST,DEF};
})();
