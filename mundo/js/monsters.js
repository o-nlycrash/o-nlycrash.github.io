/* Monstruos 3D (modelos con rig). Animacion: caminar del clip sincronizado con la velocidad real (sin patinar)
   y ataques hechos con codigo moviendo huesos. IA: reposo -> merodeo -> persecucion corta -> ataque -> volver a casa.
   Uso: MUNDO.Mon.init({scene,PL,blockedAt,VER}); MUNDO.Mon.spawnWhenReady(id,x,z); MUNDO.Mon.update(dt) */
(function(){
const T=THREE;window.MUNDO=window.MUNDO||{};
const BASE={
 orco:{f:'orco',h:2.5,spd:1.7,atk:'swing',aggro:6,rng:1.7},
 esqueleto:{f:'esqueleto',h:2.3,spd:1.9,atk:'stab',aggro:6,rng:1.7},
 lobo:{f:'lobo',h:1.25,spd:3.1,atk:'bite',aggro:6,rng:1.5},
 dragon:{f:'dragon',h:1.3,spd:2.2,atk:'bite',aggro:7,rng:2},
 hidra:{f:'hidra',h:1.2,spd:2.2,atk:'bite',aggro:7,rng:2},
 arana:{f:'arana',h:.75,spd:2.8,atk:'bite',aggro:6,rng:1.6},
 demonio:{f:'demonio',h:1.8,spd:2,atk:'swing',aggro:7,rng:2},
 golem:{f:'golem',h:2,spd:1.5,atk:'swing',aggro:6,rng:2},
 gigante:{f:'gigante',h:2.2,spd:1.6,atk:'swing',aggro:6,rng:2}
};
// DEF[id] devuelve la definicion de combate (de RPGD.MON) mezclada con el modelo base
const DEF=new Proxy({},{get(_,id){const M=window.RPGD&&RPGD.MON[id];if(M){const b=BASE[M.base];return Object.assign({},b,{id,nom:M.n,h:b.h*M.sc,md:M})}return BASE[id]}});
let C=null;const LIST=[],PEND=[],CACHE={};
const AX_X=new T.Vector3(1,0,0),AX_L=new T.Vector3(-1,0,0),AX_Y=new T.Vector3(0,1,0);
const _a=new T.Quaternion(),_b=new T.Quaternion(),_c=new T.Quaternion(),_v=new T.Vector3(),_p=new T.Vector3(),_q=new T.Vector3();
const ez=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3),clamp01=x=>Math.min(1,Math.max(0,x));

async function load(id){
 const d=DEF[id];if(!CACHE[d.f])CACHE[d.f]=fetch('models/mon/'+d.f+'.glb?v='+C.VER).then(r=>r.arrayBuffer());
 const buf=(await CACHE[d.f]).slice(0),GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);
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

async function spawn(id,x,z,opts){
 const d=DEF[id],gl=await load(id),m=gl.scene,root=new T.Group();
 const fa=facing(m);
 const bb0=new T.Box3().setFromObject(m);m.scale.setScalar(d.h/(bb0.max.y-bb0.min.y));
 m.rotation.y=-facing(m);m.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(m);m.position.y-=bb.min.y;
 const k=m.scale.x;root.add(m);
 m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;if(o.material){o.material=o.material.clone();o.material.roughness=.85;o.material.metalness=0;if(d.md&&d.md.tint)o.material.color.setHex(d.md.tint)}}});
 let rig=null;if(RIGS[d.f]&&window.Hero&&Hero.rig){try{rig=await Hero.rig(m,'mon/'+d.f,fa-Math.PI/2)}catch(e){rig=null}}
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
 const o={id,d,root,m,mix,walk,rig,stride:stride||2,k,x,z,hx:x,hz:z,yaw:Math.random()*6.28,st:'idle',t:Math.random()*2,cd:0,au:0,go:false,ph:Math.random()*6,lunge:0,lastL:0,dip:0,md:d.md,hp:d.md?d.md.hp:50,mx:d.md?d.md.hp:50,dead:false,hit:false,homeR:13,dt:0};
 root.position.set(x,0,z);C.scene.add(root);LIST.push(o);if(opts&&opts.raid){o.raid=true;o.homeR=45;o.d.aggro=14;o.hx=opts.hx;o.hz=opts.hz;o.st='back'}return o;
}
function spawnWhenReady(id,x,z,opts){PEND.push({id,x,z,opts,busy:false})}
function freeAt(x,z){if(C.zone&&C.zone(x,z).safe)return false;return !C.blockedAt(Math.floor(x),Math.floor(z))}   // los monstruos no entran a la ciudad
function freeNear(x,z){for(let r=0;r<=6;r++){const n=r?8*r:1;for(let a=0;a<n;a++){const t=a/n*6.283,px=x+Math.cos(t)*r,pz=z+Math.sin(t)*r;if(freeAt(px,pz)&&freeAt(px+1,pz)&&freeAt(px-1,pz)&&freeAt(px,pz+1)&&freeAt(px,pz-1))return[Math.floor(px)+.5,Math.floor(pz)+.5]}}return null}
function step(o,dx,dz){const nx=o.x+dx,nz=o.z+dz;if(freeAt(nx,o.z))o.x=nx;if(freeAt(o.x,nz))o.z=nz}
function turn(o,tg,dt){let d=tg-o.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));o.yaw+=d*Math.min(1,dt*8)}
function walkAnim(o,speed){if(!o.walk)return;o.walk.paused=false;o.walk.timeScale=Math.min(5,Math.max(.25,speed/o.stride))}
function idleAnim(o){if(o.walk)o.walk.paused=true}

const R=Math.PI/180;
// bipedos con el mismo rig que los heroes: ataque y muerte con clips de Mixamo (los demas siguen con codigo)
const RIGS={orco:'slash',esqueleto:'slash',demonio:'slash',golem:'punch',gigante:'punch'};
// ataques por codigo (u = 0..1). bones=false solo calcula el avance (lunge); bones=true mueve los huesos
function applyAtk(o,u,bones){
 const rot=bones?rotB:()=>{},ph=(a,b)=>clamp01((u-a)/(b-a)),mt=o.d.atk,B=n=>bones?bone(o,n):null;
 if(mt==='swing'){ // orco: tajo de arriba hacia abajo con la maza, inclinando el torso y dando un paso
  const wind=ez(ph(0,.4)),hit=eo(ph(.4,.55)),back=ez(ph(.7,1)),w=(wind-hit)*(1-back),f=hit*(1-back),s=wind*(1-back);
  rot(o,B('Spine01'),AX_X,(-14*w+16*f)*R);rot(o,B('Spine02'),AX_X,(-12*w+18*f)*R);rot(o,B('Head'),AX_X,(6*w+4*f)*R);
  rot(o,B('R_Upperarm'),AX_L,(165*w+35*f)*R);rot(o,B('R_Forearm'),AX_L,-(50*w+15*f)*R);rot(o,B('L_Upperarm'),AX_L,(50*w-10*f)*R);
  o.yawOff=0;o.lunge=f*.6;o.dip=0;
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
 for(let i=PEND.length-1;i>=0;i--){const e=PEND[i];if(e.busy)continue;const f=freeNear(e.x,e.z);if(f){e.busy=true;spawn(e.id,f[0],f[1],e.opts).then(()=>{PEND.splice(PEND.indexOf(e),1)})}}
 manage(dt);
 const pOK=!P.dead&&!(C.zone&&C.zone(P.x,P.z).safe);
 for(const o of LIST.slice()){
  if(o.dead){deadStep(o,dt);continue}
  if(C.zone&&C.zone(o.x,o.z).safe){o.fd=(o.fd||0)+dt*2.5;o.root.scale.setScalar(Math.max(0,1-o.fd));if(o.fd>=1){remove(o);continue}}   // uno que quedo dentro de la ciudad se desvanece
  const dx=P.x-o.x,dz=P.z-o.z,dist=Math.hypot(dx,dz),home=Math.hypot(o.hx-o.x,o.hz-o.z);
  let spd=0;o.dip=0;if(o.st!=='atk')o.yawOff=0;
  if(o.cd>0)o.cd-=dt;
  if(o.st==='atk'){
   o.au+=dt/.85;applyAtk(o,Math.min(1,o.au),false);if(!o.hit&&o.au>=.45){o.hit=true;if(pOK&&dist<=o.d.rng+.9&&C.onMonHit)C.onMonHit(o)}
   const dL=o.lunge-o.lastL;o.lastL=o.lunge;if(dL>0)step(o,Math.sin(o.yaw)*dL,Math.cos(o.yaw)*dL);
   if(o.au>=1){o.st='chase';o.cd=1.4;o.lastL=0;o.lunge=0}
   idleAnim(o);
  }else{
   if(o.st==='back'){if(home<1.5){o.st='idle';o.t=1}}
   else if(pOK&&dist<o.d.aggro&&home<o.homeR)o.st='chase';
   else if(o.st==='chase'&&(!pOK||home>=o.homeR))o.st=home>=o.homeR?'back':'idle';
   if(o.st==='chase'){
    turn(o,Math.atan2(dx,dz),dt);
    if(dist>o.d.rng){spd=o.d.spd;step(o,Math.sin(o.yaw)*spd*dt,Math.cos(o.yaw)*spd*dt)}
    else if(o.cd<=0){o.st='atk';o.au=0;o.lastL=0;o.hit=false;if(o.rig)o.rig._act(RIGS[o.d.f])}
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
  if(o.rig){if(o.rig.act)o.rig._over(dt)}else if(o.st==='atk')applyAtk(o,Math.min(1,o.au),true);   // el mixer reescribe los huesos: se aplica el ataque encima
 }
}

// ---- muerte, dano, retirada ----
function kill(o){if(o.dead)return;o.dead=true;o.dt=0;if(o.rig)o.rig._act('die');if(C.onKill)C.onKill(o)}
function damage(o,amt,who){if(o.dead)return;const w=who||'me';o.dm=o.dm||{};o.dm[w]=(o.dm[w]||0)+Math.min(amt,o.hp);o.lastHit=w;o.hp-=amt;if(o.hp<=0){o.hp=0;kill(o);return}if(o.st==='idle'||o.st==='back'){o.st='chase'}o.homeR=Math.max(o.homeR,28)}
function deadStep(o,dt){o.dt+=dt;const k=clamp01(o.dt/.5),e=ez(k);if(o.rig)o.rig._over(dt);else o.root.rotation.x=-1.45*e*(o.d.atk==='bite'?.7:1);o.root.position.y=.05*e;
 const life=o.cp?o.cp.life:5;if(o.dt>life){const f=clamp01(o.dt-life);o.root.scale.setScalar(1-f);if(f>=1)remove(o)}}
function remove(o){const i=LIST.indexOf(o);if(i<0)return;LIST.splice(i,1);if(C.onRemove)C.onRemove(o);C.scene.remove(o.root);
 o.root.traverse(x=>{if(x.isMesh){x.geometry.dispose();const m=x.material;if(m){if(m.map)m.map.dispose();m.dispose()}}})}
// ---- aparicion por zonas ----
const SM={t:.5,max:9,on:true};
function pickDef(tier){const pool=[];for(const id in RPGD.MON){const m=RPGD.MON[id];if(m.boss&&m.hp>1500)continue;if(m.tier===tier)pool.push([id,m.w]);else if(m.tier===tier-1)pool.push([id,m.w*.5])}
 if(!pool.length)return null;let t=0;for(const p of pool)t+=p[1];let r=Math.random()*t;for(const p of pool){r-=p[1];if(r<=0)return p[0]}return pool[0][0]}
function manage(dt){
 if(!SM.on||!C.zone||!window.RPGD)return;SM.t-=dt;if(SM.t>0)return;SM.t=1.1;const P=C.PL;let n=0;
 for(const o of LIST){if(o.raid||o.dead)continue;if(Math.hypot(o.x-P.x,o.z-P.z)>62){remove(o);continue}n++}
 if(P.dead||n+PEND.length>=SM.max)return;if(C.zone(P.x,P.z).safe)return;
 for(let k=0;k<6;k++){const a=Math.random()*6.283,r=17+Math.random()*13,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r,zn=C.zone(x,z);if(zn.safe)continue;
  const id=pickDef(zn.tier);if(id){spawnWhenReady(id,x,z);break}}}
MUNDO.Mon={init(c){C=c},spawn,spawnWhenReady,update,list:LIST,DEF,damage,kill,remove,SM,pend:PEND};
})();
