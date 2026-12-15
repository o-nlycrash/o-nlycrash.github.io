// VoidSpire 3D: reemplaza SOLO el dibujo (render) del juego. La logica, el mapa, los monstruos y el HUD son los del juego original.
import * as THREE from '../lib/three.module.js';
import {GLTFLoader} from '../lib/GLTFLoader.js';
import {MeshoptDecoder} from '../lib/meshopt_decoder.module.js';
import * as SU from '../lib/SkeletonUtils.js';

const EL=ELEV/TS;            // altura por unidad de nivel, en tiles
const WALLH=1.7;             // alto de muros y rocas en tiles
const CH=16;                 // tiles por chunk de suelo
const M=u=>new URL('../models/'+u,import.meta.url).href;

// ---------- renderer y escena
const cv3=document.createElement('canvas');cv3.id='c3';cv3.style.cssText='position:fixed;inset:0;display:block;touch-action:none;z-index:0';
const c2=document.getElementById('c');c2.style.zIndex='1';c2.style.background='transparent';c2.style.pointerEvents=c2.style.pointerEvents;document.body.insertBefore(cv3,c2);
const renderer=new THREE.WebGLRenderer({canvas:cv3,antialias:!IS_TOUCH,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,IS_TOUCH?1.25:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
const scene=new THREE.Scene();const FOG=0x1a1e26;scene.background=new THREE.Color(0x05070b);scene.fog=new THREE.Fog(FOG,40,110);
const cam3=new THREE.PerspectiveCamera(32,1,.5,300);
const hemi=new THREE.HemisphereLight(0xb8c4e0,0x3a3228,.85);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe2b0,2.1);sun.castShadow=true;sun.shadow.mapSize.set(IS_TOUCH?1024:1536,IS_TOUCH?1024:1536);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90});sun.shadow.bias=-.0006;scene.add(sun,sun.target);
function resize(){renderer.setSize(innerWidth,innerHeight,false);cv3.style.width=innerWidth+'px';cv3.style.height=innerHeight+'px';cam3.aspect=innerWidth/innerHeight;cam3.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

// ---------- colores del suelo (apagados, medievales)
const TC=[[10,12,16],[206,212,222],[104,98,90],[98,78,54],[96,104,92],[52,64,50],[44,74,92],[150,134,98],[70,66,72],[90,86,92],[200,72,30],[70,66,64],[92,66,44],[84,82,80],[108,98,80],[112,76,62],[118,44,46],[170,196,210],[120,114,106],[78,96,54]];
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return(h&1023)/1023};

// ---------- suelo por chunks
const groundMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0});
const chunks=new Map();let curLv=null;const gGroup=new THREE.Group();scene.add(gGroup);
function buildChunk(L,cx,cy){
  const P=[],C=[];const quad=(a,b,c,d,col,k=1)=>{const r=col[0]*k/255,g=col[1]*k/255,bl=col[2]*k/255;for(const v of [a,b,c,a,c,d]){P.push(v[0],v[1],v[2]);C.push(r,g,bl)}};
  const x0=cx*CH,y0=cy*CH,x1=Math.min(L.w,x0+CH),y1=Math.min(L.h,y0+CH);
  const topH=(x,y)=>{if(x<0||y<0||x>=L.w||y>=L.h)return 0;const i=y*L.w+x,t=L.t[i];let h=L.ht[i]*EL;if((t===T.WALL||t===T.ROCK))h+=WALLH;if(t===T.WATER)h-=.12;return h};
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const i=y*L.w+x,t=L.t[i];const wall=(t===T.WALL||t===T.ROCK);if(wall&&L.edge&&L.edge[i]!==1)continue;
    const col=TC[t]||TC[0],j=.86+hsh(x,y)*.28,h=topH(x,y);
    quad([x,h,y],[x,h,y+1],[x+1,h,y+1],[x+1,h,y],col,j);
    // caras laterales cuando el vecino es mas bajo
    for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nh=topH(x+dx,y+dz);if(nh>=h-.01)continue;const lo=Math.min(nh,h-.02);const k=.62;
      if(dx===1)quad([x+1,h,y],[x+1,h,y+1],[x+1,lo,y+1],[x+1,lo,y],col,k*j);
      else if(dx===-1)quad([x,h,y+1],[x,h,y],[x,lo,y],[x,lo,y+1],col,k*j);
      else if(dz===1)quad([x+1,h,y+1],[x,h,y+1],[x,lo,y+1],[x+1,lo,y+1],col,k*j);
      else quad([x,h,y],[x+1,h,y],[x+1,lo,y],[x,lo,y],col,k*j)}}
  if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,groundMat);m.receiveShadow=true;m.castShadow=false;return m}
function syncGround(L,cxT,cyT){
  if(curLv!==L){for(const m of chunks.values()){if(m){gGroup.remove(m);m.geometry.dispose()}}chunks.clear();curLv=L;bGroup.clear();bMeshes.clear();for(const e of pool.values())scene.remove(e.g);pool.clear()}
  const R=3,ccx=Math.floor(cxT/CH),ccy=Math.floor(cyT/CH),want=new Set();
  for(let cy=ccy-R;cy<=ccy+R;cy++)for(let cx=ccx-R;cx<=ccx+R;cx++){if(cx<0||cy<0||cx*CH>=L.w||cy*CH>=L.h)continue;const k=cx+','+cy;want.add(k);if(!chunks.has(k)){const m=buildChunk(L,cx,cy);chunks.set(k,m);if(m)gGroup.add(m)}}
  for(const[k,m]of chunks){if(!want.has(k)){if(m){gGroup.remove(m);m.geometry.dispose()}chunks.delete(k)}}}

// ---------- edificios (cajas con techo; la fachada pixel-art del 2D se apaga)
const bGroup=new THREE.Group();scene.add(bGroup);const bMeshes=new Map();
const wallMat=new THREE.MeshStandardMaterial({color:0xb09a7a,roughness:.95}),roofMat=new THREE.MeshStandardMaterial({color:0x6a4a40,roughness:.8});
function modelBuilding(b){const key=BMAP[b.id],g=key&&BG[key];if(!g)return null;const m=SU.clone(g.scene),bx=g.userData.bx,sz=new THREE.Vector3();bx.getSize(sz);
  const fw=Math.max(1,b.w-.5),fd=Math.max(1,b.h-.5);const sx=fw/sz.x,sz2=fd/sz.z,k=Math.min(sx,sz2);const sy=Math.min(Math.max(sx,sz2)*.95,(fw+fd)*.32/sz.y);
  const c=bx.getCenter(new THREE.Vector3());m.scale.set(sx,sy,sz2);m.position.set(-c.x*m.scale.x,-bx.min.y*sy,-c.z*m.scale.z);
  const tint=b.roof&&Array.isArray(b.roof)?b.roof:null;
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.material=o.material.clone();if(false)o.material.color.setRGB(.55+tint[0]/255*.45,.55+tint[1]/255*.45,.55+tint[2]/255*.45)}});
  const g2=new THREE.Group();g2.add(m);return g2}
function syncBuildings(L,cxT,cyT){
  for(const b of L.buildings){const near=Math.hypot(b.tx+b.w/2-hero.x/TS,b.ty+b.h/2-hero.y/TS)<26;if(bMeshes.has(b)){bMeshes.get(b).visible=near;continue}if(!near)continue;const mm=modelBuilding(b);if(mm){mm.position.set(b.tx+b.w/2,(b.ht||0)*EL,b.ty+b.h/2);bGroup.add(mm);bMeshes.set(b,mm);continue}const w=b.w-.3,d=b.h-.3,wh=3+((b.h>3)?.8:0);const g=new THREE.Group();
    const col=new THREE.Color().setRGB(.55+hsh(b.tx,b.ty)*.2,.47+hsh(b.ty,b.tx)*.12,.36);const wm=wallMat.clone();wm.color=col;
    const box=new THREE.Mesh(new THREE.BoxGeometry(w,wh,d),wm);box.position.y=wh/2;box.castShadow=box.receiveShadow=true;g.add(box);
    const rc=new THREE.Color().setRGB(.34+hsh(b.tx+3,b.ty)*.12,.22,.2);const rm=roofMat.clone();rm.color=rc;
    const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,1.9,4),rm);roof.rotation.y=Math.PI/4;roof.scale.set(w/Math.max(w,d)*1.0,1,d/Math.max(w,d)*1.0);roof.position.y=wh+.95;roof.castShadow=true;g.add(roof);
    g.position.set(b.tx+b.w/2,(b.ht||0)*EL,b.ty+b.h/2);bGroup.add(g);bMeshes.set(b,g)}}

// ---------- modelos y entidades
const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
const load=n=>new Promise((res,rej)=>loader.load(M(n+'.glb'),res,undefined,rej));
const G={};
for(const n of['elf','golem','oso','croc','bruja','caballero']){try{const g=await load(n);
  for(const c of g.animations)for(const t of c.tracks){if(t.name.endsWith('.position')){const nd=g.scene.getObjectByName(t.name.split('.')[0]),v=t.values,a=nd?nd.position.x:v[0],b=nd?nd.position.y:v[1],d=nd?nd.position.z:v[2];for(let j=0;j<v.length;j+=3){v[j]=a;v[j+1]=b;v[j+2]=d}}}
  const bx=new THREE.Box3().setFromObject(g.scene);g.userData.h=bx.max.y-bx.min.y;g.userData.minY=bx.min.y;G[n]=g}catch(e){console.error('modelo',n,e)}}
const BG={};
for(const n of['templo','taberna','herreria','alquimia','banco','torre','palacio','ayuntamiento','house','puesto','sala']){try{const g=await load(n);const bx=new THREE.Box3().setFromObject(g.scene);g.userData.bx=bx;BG[n]=g}catch(e){console.warn('edificio',n,'no disponible')}}
const BMAP={templo:'templo',taberna:'taberna',herreria:'herreria',alquimia:'alquimia',banco:'banco',torre:'torre',palacio:'palacio',ayuntamiento:'ayuntamiento',casa:'house',puesto:'puesto',sala:'sala'};
const pool=new Map();const used=new Set();
function clip(g,names){for(const n of names){const c=g.animations.find(c=>c.name===n);if(c)return c}return g.animations[0]}
function spawn(kind,tint,hgt){const g=G[kind]||G.elf;const m=SU.clone(g.scene);const k=hgt/g.userData.h;m.scale.setScalar(k);m.position.y=-g.userData.minY*k;m.rotation.y=-Math.PI/2;
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material=o.material.clone();if(tint)o.material.color.setRGB(tint[0],tint[1],tint[2])}});
  const hd=new THREE.Group();hd.add(m);scene.add(hd);const mx=new THREE.AnimationMixer(m);
  const idle=mx.clipAction(clip(g,['idle','standing_relax'])),walk=mx.clipAction(clip(g,['walk','run']));idle.play();
  const mk=(ns,ts)=>{const c=g.animations.find(c=>ns.includes(c.name));if(!c)return null;const a=mx.clipAction(c);a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=false;a.timeScale=ts;return a};
  return{g:hd,mx,idle,walk,mode:'idle',m,yaw:0,slash:mk(['slash','box_02'],2.4),cast:mk(['cast_a_spell','box_02'],2.0),hit:mk(['box_02','slash'],2.0),act:0}}
function playAct(e,a){if(!a)return;a.reset().fadeIn(.06).play();e.act=Math.min(.75,a.getClip().duration/a.timeScale);a.setEffectiveTimeScale(Math.max(a.timeScale,a.getClip().duration/.75));e.mode='act'}
function setMode(e,md){if(e.act>0){return}if(e.mode===md)return;const a=md==='walk'?e.walk:e.idle,b=md==='walk'?e.idle:e.walk;a.reset().play();b.crossFadeTo(a,.2,false);e.mode=md}
const NEAR=15,FAR=22;let frameN=0;
function ent(key,kind,tint,hgt,x,y){const d=Math.hypot(x-hero.x,y-hero.y)/TS;let e=pool.get(key);if(!e){if(d>NEAR)return null;e=spawn(kind,tint,hgt);pool.set(key,e)}else if(d>FAR){return null}used.add(key);e.d=d;return e}
function place(e,x,y,moving,yaw,dt){const h=heightAt(LV,x,y)*EL;e.g.position.set(x/TS,h,y/TS);let d=yaw-e.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));e.yaw+=d*Math.min(1,dt*12);e.g.rotation.y=e.yaw;if(e.act>0){e.act-=dt;if(e.act<=0){e.act=0;e.mode='';}}setMode(e,moving?'walk':'idle');const ed=e.d||0;if(ed<7||(frameN+e.g.id)%2===0)e.mx.update(ed<7?dt:dt*2)}
function mobKind(b){const m=MOBS[b.mob];if(!m)return['elf',null,1.4];const n=(m.n||'').toLowerCase(),sc=(m.sc||1);
  const hgt=Math.max(.9,Math.min(3.4,1.8*sc*1.05));
  if(/gólem|golem/.test(n))return['golem',null,Math.max(2.4,hgt*1.3)];if(/oso\b|osezno|yeti/.test(n))return['oso',null,hgt*1.1];if(/cocodril|lagart|reptil/.test(n))return['croc',null,hgt];
  if(/bruja|hechic|maga|chaman|chamán|nigromante/.test(n))return['bruja',null,hgt];if(/caballero|paladín|templario|guardián|centinela|soldado/.test(n))return['caballero',null,hgt];
  const bd=(m.prov&&m.prov.b)||'',t=m.prov&&m.prov.t?m.prov.t.map(v=>.45+v/255*.55):null;
  if(/^beast/.test(bd))return['oso',t,hgt*.85];if(/^undead/.test(bd))return['caballero',t,hgt];if(/^orc|^dwarf/.test(bd))return['golem',t,hgt*.95];if(/^demon|^darkelf/.test(bd))return['bruja',t,hgt];return['elf',t,hgt]}

// ---------- proyeccion y camara
const V=new THREE.Vector3();const PITCH=56*Math.PI/180;
function proj(x3,y3,z3){V.set(x3,y3,z3).project(cam3);return[(V.x+1)/2*W,(1-V.y)/2*H,V.z]}
window.screenToWorld=function(sx,sy){const nx=sx/W*2-1,ny=-(sy/H*2-1);const o=cam3.position,d=new THREE.Vector3(nx,ny,.5).unproject(cam3).sub(o).normalize();const t=-o.y/d.y;return[(o.x+d.x*t)*TS,(o.z+d.z*t)*TS]};

// ---------- render (reemplaza el del juego)
let last=performance.now();
window.render=function(){
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const L=LV,z=cam.z;
  const cx=cam.x/TS,cy=cam.y/TS;
  const Hv=H/(z*TS)*1.45,dist=(Hv/2)/Math.tan(cam3.fov*Math.PI/360);
  cam3.position.set(cx,Math.sin(PITCH)*dist,cy+Math.cos(PITCH)*dist);cam3.lookAt(cx,0,cy);cam3.far=dist*3;cam3.updateProjectionMatrix();cam3.updateMatrixWorld();
  scene.fog.near=dist*1.1;scene.fog.far=dist*2.6;
  sun.position.set(hero.x/TS-14,24,hero.y/TS+18);sun.target.position.set(hero.x/TS,0,hero.y/TS);sun.target.updateMatrixWorld();
  const night=(typeof ENV!=='undefined'&&ENV.d)||0;hemi.intensity=.85-.35*Math.min(1,night);sun.intensity=2.1-1.2*Math.min(1,night);
  syncGround(L,hero.x/TS,hero.y/TS);syncBuildings(L);
  used.clear();frameN++;
  // heroe
  {const e=ent('hero','elf',null,1.85,hero.x,hero.y);const fa=faceAngle();if(hero.swing>0&&!(window.__sw>0)){playAct(e,['druid','sorcerer','mage'].includes(hero.voc)?e.cast:e.slash)}window.__sw=hero.swing;place(e,hero.x,hero.y,hero.moving,Math.atan2(Math.cos(fa),Math.sin(fa)),dt)}
  // monstruos
  foes().forEach(b=>{if(b.rp)return;const[k,t,h]=mobKind(b);const e=ent(b,k,t,h,b.x,b.y);if(!e)return;const dx=hero.x-b.x,dy=hero.y-b.y;const mv=b.mv||b.moving||(b.vx||b.vy)&&Math.hypot(b.vx||0,b.vy||0)>4;if(b.tele&&!b.__t){playAct(e,e.hit)}b.__t=!!b.tele;place(e,b.x,b.y,!!mv,Math.atan2(dx,dy),dt)});
  // npcs
  L.npcs.forEach(n=>{if(n.amb||(n.inside&&!n.inside.noroof))return;const t=[.55+hsh(n.x|0,1)*.45,.55+hsh(n.y|0,2)*.45,.55+hsh(n.x|0,n.y|0)*.45];const e=ent(n,'elf',t,1.7*(n.sc||1),n.x,n.y);if(!e)return;place(e,n.x,n.y,false,Math.atan2(hero.x-n.x,hero.y-n.y)*.0+e.yaw,dt)});
  for(const[k,e]of pool){if(!used.has(k)){scene.remove(e.g);e.m.traverse(o=>{if(o.isMesh&&o.material)o.material.dispose()});pool.delete(k)}}
  renderer.render(scene,cam3);
  overlay(L,z);
};

// ---------- capa de pantalla (nombres, barras de vida, numeros de dano) sobre el 3D
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function plate(t,x,y,col,fs){ctx.font='700 '+fs+'px system-ui';const w=ctx.measureText(t).width+14;ctx.fillStyle='rgba(12,16,26,.72)';rr(x-w/2,y-fs,w,fs+8,6);ctx.fill();ctx.fillStyle=col;ctx.fillText(t,x,y)}
function fxLayer(L){
  // dibuja los efectos ORIGINALES del juego (hechizos, golpes, anillos, particulas) sobre el 3D con una proyeccion afin local alrededor del heroe
  const hx=hero.x,hy=hero.y,g0=heightAt(L,hx,hy)*ELEV,hh=heightAt(L,hx,hy)*EL;
  const P0=proj(hx/TS,hh,(hy-g0)/TS),P1=proj((hx+TS)/TS,hh,(hy-g0)/TS),P2=proj(hx/TS,hh,(hy-g0+TS)/TS);
  const a=(P1[0]-P0[0])/TS,b=(P1[1]-P0[1])/TS,c=(P2[0]-P0[0])/TS,d=(P2[1]-P0[1])/TS,e=P0[0]-a*hx-c*(hy-g0),f=P0[1]-b*hx-d*(hy-g0);
  ctx.save();ctx.setTransform(DPR*a,DPR*b,DPR*c,DPR*d,DPR*e,DPR*f);
  try{
    foes().forEach(q=>{if(q.tele&&!q.tele.hide){const k=q.tele.t/q.tele.dur,eh=heightAt(L,q.tele.x,q.tele.y)*ELEV;ctx.fillStyle='rgba(255,60,50,'+(.12+.25*k)+')';ctx.strokeStyle='rgba(255,90,70,.85)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(q.tele.x,q.tele.y-eh,q.tele.r,q.tele.r*.55,0,0,7);ctx.fill();ctx.stroke()}});
    drawAimV();
    rings.forEach(r=>{const k=r.t/.4,rr=r.r+(r.mr-r.r)*k;ctx.save();ctx.globalAlpha=1-k;ctx.strokeStyle=r.c;ctx.lineWidth=r.w;ctx.beginPath();ctx.ellipse(r.x,r.y-heightAt(L,r.x,r.y)*ELEV,rr,rr*.55,0,0,7);ctx.stroke();ctx.restore()});
    VFX.drawGround(ctx);VFX.drawAir(ctx,T0);
    ctx.save();ctx.globalCompositeOperation='lighter';parts.filter(p=>p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(p.am||1,p.l*1.6));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.restore();
    parts.filter(p=>!p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(1,p.l*2));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.globalAlpha=1;
  }catch(err){if(!fxLayer.w){fxLayer.w=1;console.warn('fx3d',err)}}
  ctx.restore();ctx.setTransform(DPR,0,0,DPR,0,0)}
function overlay(L,z){
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  fxLayer(L);
  const top=(x,y,h)=>proj(x/TS,heightAt(L,x,y)*EL+h,y/TS);
  L.buildings.forEach(b=>{if(!b.n)return;const p=proj(b.tx+(b.door||0)+(b.door2?1:.5),(b.ht||0)*EL+4.2,b.ty+b.h-1);if(p[0]>-100&&p[0]<W+100&&p[1]>-40&&p[1]<H+40)plate(b.id==='casa'?'Casa':b.n,p[0],p[1],'#ffd98a',Math.max(12,14*Math.min(1,z+.2)))});
  L.npcs.forEach(n=>{if(n.amb||(n.inside&&!n.inside.noroof))return;const p=top(n.x,n.y,2.1*(n.sc||1));plate(n.n,p[0],p[1],'#cfe8ff',11)});
  {const p=top(hero.x,hero.y,2.2);const tx=(hero.skull?'☠ ':'')+hero.name,cl=hero.skull==='red'?'#ff6a6a':'#ffffff';plate(tx,p[0],p[1]-4,cl,12)}
  foes().forEach(b=>{if(Math.hypot(b.x-hero.x,b.y-hero.y)>460)return;const h=Math.max(1.8,(MOBS[b.mob]?(MOBS[b.mob].sc||1)*2.1:2));const p=top(b.x,b.y,h+.15);const x=p[0],y=p[1]-6;ctx.font='600 10px system-ui';const t=bName(b)+(b.shiny?'✨':'')+' Nv'+b.lv,w=ctx.measureText(t).width+10;
    ctx.fillStyle=b.pl?(b.skull?'rgba(110,12,12,.8)':'rgba(10,64,100,.8)'):'rgba(12,16,26,.6)';rr(x-w/2,y-10,w,15,5);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(t,x,y+1);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x-w/2,y+6,w,3);ctx.fillStyle=b.hp/b.max>.5?'#4cd07a':b.hp/b.max>.25?'#e8c04a':'#e0554e';ctx.fillRect(x-w/2,y+6,w*Math.max(0,b.hp/b.max),3)});
  floaters.forEach(f=>{const p=proj(f.x/TS,heightAt(L,f.x,f.y)*EL+2.2,f.y/TS),x=p[0],y=p[1]-f.t*40;ctx.globalAlpha=Math.min(1,(1.2-f.t)*2.2);const pop=f.t<.12?1+(.12-f.t)*5:1;ctx.font='800 '+Math.round((f.big?26:19)*pop)+'px system-ui';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.85)';const fx=x+(f.sx||0)*Math.min(1,f.t*3);ctx.strokeText(f.txt,fx,y);ctx.fillStyle=f.c;ctx.fillText(f.txt,fx,y);ctx.globalAlpha=1});
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(10,20,40,0)');vg.addColorStop(1,'rgba(10,20,40,.3)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(hero.hurt>0){ctx.fillStyle='rgba(200,0,0,'+Math.min(.35,hero.hurt*1.4)+')';ctx.fillRect(0,0,W,H)}
  if(fade>0){ctx.fillStyle='rgba(0,0,0,'+Math.min(1,fade)+')';ctx.fillRect(0,0,W,H)}
}
window.__r3d={scene,cam3,renderer,pool,chunks,proj};
console.log('VoidSpire 3D listo');
