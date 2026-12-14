/* ============================================================
   MODO CINE 3D (prueba, solo con ?cine=1): el mismo mapa y los mismos actores del guion, vistos con una cámara 3D real
   (primera persona, hombro, órbita, travelling) usando three.js.
   Qué es 3D: el suelo (las mismas losas del juego), los edificios (cajas con techo) y la cámara.
   Qué sigue siendo 2D: los personajes y monstruos (cartones que siempre miran a la cámara, con su cara de frente/espalda/lado).
   ============================================================ */
window.__c3=1;
CINE.r3init=async function(S){
  const THREE=await import(new URL('cine/vendor/three.module.min.js',location.href).href);
  const TSZ=TS,W=cv.width,H=cv.height;
  const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
  R.setPixelRatio(1);R.setSize(W,H,false);R.outputColorSpace=THREE.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  const sc=S.sc,mood=sc.mood===undefined?0:+sc.mood,P=[{sky:0x9cc4ec,amb:.78,sun:0xfff0cc,sunI:1.35,fog:0xb9d3ee},{sky:0xe8a070,amb:.6,sun:0xff9a55,sunI:1.2,fog:0xe0b090},{sky:0x0b1230,amb:.5,sun:0x7f90d0,sunI:.55,fog:0x151d40}][mood>2?0:mood];
  const scene=new THREE.Scene();scene.background=new THREE.Color(P.sky);scene.fog=new THREE.Fog(P.fog,sc.fogNear||14,sc.fogFar||60);
  scene.add(new THREE.AmbientLight(0xffffff,P.amb*1.25));scene.add(new THREE.HemisphereLight(P.sky,0x6a5a48,.35));
  const sun=new THREE.DirectionalLight(P.sun,P.sunI);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sh=sun.shadow.camera;sh.left=-34;sh.right=34;sh.top=34;sh.bottom=-34;sh.near=1;sh.far=120;sh.updateProjectionMatrix();sun.shadow.bias=-.0006;scene.add(sun);scene.add(sun.target);
  const cam=new THREE.PerspectiveCamera(70,W/H,.05,200);
  const L=LV,tc=(S.A.hero.o.x/TSZ),tz=(S.A.hero.o.y/TSZ);
  const near=(x,z,r)=>Math.hypot(x-tc,z-tz)<r;
  /* ---- suelo: las mismas losas del juego, por trozos de 8×8 casillas ---- */
  const RAD=sc.radius||44,gx0=Math.max(0,Math.floor((tc-RAD)/CHK)),gx1=Math.floor((tc+RAD)/CHK),gy0=Math.max(0,Math.floor((tz-RAD)/CHK)),gy1=Math.floor((tz+RAD)/CHK);
  const aniso=R.capabilities.getMaxAnisotropy();
  for(let cy=gy0;cy<=gy1;cy++)for(let cx=gx0;cx<=gx1;cx++){
    chunkBudget=1e4;let c=chunkFor(L,cx,cy);if(!c||!c.width)continue;
    const cw=c.width,chh=Math.round(c.height*CHPX/(CHPX+PADT)),sy=c.height-chh,t=document.createElement('canvas');t.width=cw;t.height=chh;t.getContext('2d').drawImage(c,0,sy,cw,chh,0,0,cw,chh);
    const tex=new THREE.CanvasTexture(t);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=aniso;tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(CHK,CHK),new THREE.MeshLambertMaterial({map:tex}));m.rotation.x=-Math.PI/2;m.position.set((cx+.5)*CHK,0,(cy+.5)*CHK);m.receiveShadow=true;scene.add(m)}
  /* ---- edificios: caja de pared + techo a cuatro aguas + puerta y ventanas ---- */
  const rgb=a=>a?new THREE.Color(a[0]/255,a[1]/255,a[2]/255):null,col=(a,d)=>rgb(a)||new THREE.Color(d);
  L.buildings.forEach(b=>{if(!near(b.tx+b.w/2,b.ty+b.h/2,RAD+10))return;
    const ws=(typeof WSTY!=='undefined'&&WSTY[b.ws])||null,wall=col(b.wc||(ws&&ws.face)||b.wall,0xb8a890),roof=col(b.rc||b.roof,0x8a3a2a),wh=sc.wallH||2.6,rh=1.3;
    const g=new THREE.Group();g.position.set(b.tx+b.w/2,0,b.ty+b.h/2);
    const body=new THREE.Mesh(new THREE.BoxGeometry(b.w,wh,b.h),new THREE.MeshLambertMaterial({color:wall}));body.position.y=wh/2;body.castShadow=body.receiveShadow=true;g.add(body);
    const rf=new THREE.Mesh(new THREE.ConeGeometry(Math.max(b.w,b.h)*.78,rh,4,1),new THREE.MeshLambertMaterial({color:roof}));rf.rotation.y=Math.PI/4;rf.scale.set(b.w/Math.max(b.w,b.h),1,b.h/Math.max(b.w,b.h));rf.position.y=wh+rh/2;rf.castShadow=true;g.add(rf);
    const dx=(b.door||1)+(b.door2?1:.5)-b.w/2,door=new THREE.Mesh(new THREE.BoxGeometry(b.door2?1.9:.95,1.55,.06),new THREE.MeshLambertMaterial({color:0x4a2f1c}));door.position.set(dx,.78,b.h/2+.02);g.add(door);
    const wm=new THREE.MeshBasicMaterial({color:0xffe08a});for(let i=0;i<Math.floor(b.w/2.2);i++){const x=-b.w/2+1.1+i*2.2;if(Math.abs(x-dx)<1.1)continue;const w=new THREE.Mesh(new THREE.BoxGeometry(.7,.7,.05),wm);w.position.set(x,1.5,b.h/2+.02);g.add(w)}
    scene.add(g)});
  /* ---- personajes: cartones de cara a la cámara ---- */
  const FW=132,FH=160,sprites=[];
  function mkSprite(a){
    const o=a.o,cv2=document.createElement('canvas');cv2.width=FW;cv2.height=FH;const tex=new THREE.CanvasTexture(cv2);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=THREE.NearestFilter;tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
    const mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.35,side:THREE.DoubleSide,fog:true}),mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
    const grp=new THREE.Group();grp.add(mesh);const sh=new THREE.Mesh(new THREE.CircleGeometry(.42,24),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.28}));sh.rotation.x=-Math.PI/2;sh.position.y=.01;scene.add(sh);scene.add(grp);
    const s={a,o,cv2,tex,mesh,grp,sh,g2:cv2.getContext('2d')};sprites.push(s);return s}
  const heading=o=>o.yaw!==undefined?o.yaw:({e:0,s:Math.PI/2,w:Math.PI,n:-Math.PI/2}[o.dir||'s']);
  function frameFor(s){
    const a=s.a,o=a.o,g=s.g2;g.clearRect(0,0,FW,FH);let strip=null,scl=1,fr0=0,mv=false,ph=0;
    if(a.type==='mob'){const m=MOBS[o.mob],st=mobStrip(o.mob);if(!st)return null;strip=st.im;scl=(st.real?m.sc:m.prov.sc)*.56;mv=o.mv;ph=o.ph||0}
    else if(a.type==='hero'){const key=hero.race+'_'+hero.g;strip=composeStrip(key,hero.eq,hero.look);const R=RACES.find(r=>r.id===hero.race)||RACES[0];scl=.56*R.sc;mv=a.mv;ph=hero.phase}
    else{const R=RACES.find(r=>r.id===(o.k||'').split('_')[0])||RACES[0],look=o.lk?{skin:o.lk[0],hair:o.lk[1],top:o.lk[2],legs:o.lk[3],boots:o.lk[4]}:defLook();strip=composeStrip(o.k,{weapon:o.w,head:0,chest:0,legs:0,boots:0,shield:0,ring:0,amulet:0},look);scl=.56*R.sc;mv=o.mvNow;ph=o.ph||0}
    if(!strip)return null;return{strip:strip.im||strip,scl,mv,ph}}
  function pickDir(o,cx,cz){const th=heading(o),ang=Math.atan2(o.y/TSZ-cz,o.x/TSZ-cx);let f=th-ang;f=Math.atan2(Math.sin(f),Math.cos(f));
    if(Math.abs(f)<Math.PI/4)return{d:'n',flip:false};if(Math.abs(f)>3*Math.PI/4)return{d:'s',flip:false};return f>0?{d:'e',flip:false}:{d:'e',flip:true}}
  /* ---- cámara 3D ---- */
  const C={mode:'pos',pos:new THREE.Vector3(tc-6,3,tz+6),look:new THREE.Vector3(tc,1,tz),fov:60,yaw:0,pitch:0,drv:null,t:null};
  const E={lin:u=>u,in:u=>u*u,out:u=>1-(1-u)*(1-u),inout:u=>u*u*(3-2*u)};
  const pt=(v,h)=>Array.isArray(v)?new THREE.Vector3(v[0]+.5,v[2]!==undefined?v[2]:h,v[1]+.5):null;
  function actorPos(n,h){const a=n==='hero'?S.A.hero:S.A[n];return a?new THREE.Vector3(a.o.x/TSZ,h,a.o.y/TSZ):null}
  function ev3(e,Sx){const c=e.cam3,cur={pos:C.pos.clone(),look:C.look.clone(),fov:C.fov};
    if(c.fov&&!c.dur&&!c.pos&&!c.look&&!c.fp&&!c.chase&&!c.orbit){C.fov=c.fov;return}
    if(c.fp){C.mode='fp';C.who=c.fp;C.eye=c.eye||1.15;C.fov=c.fov||C.fov;C.ya=(c.yaw||0)*Math.PI/180;C.pi=(c.pitch||0)*Math.PI/180;C.k=c.k===undefined?6:c.k;C.bob=c.bob===undefined?1:c.bob;C.t=null;if(C.yaw===undefined||c.snap)C.yaw=heading((c.fp==='hero'?S.A.hero:S.A[c.fp]).o);return}
    if(c.chase){C.mode='chase';C.who=c.chase;C.d=c.d||3.2;C.h=c.h||1.7;C.lh=c.lookH||1;C.k=c.k===undefined?4:c.k;C.fov=c.fov||C.fov;C.side=c.side||0;return}
    if(c.orbit){const o=c.orbit;C.mode='orbit';C.o={t0:Sx.vt,dur:o.dur||4,around:o.around,r:o.r||4,h:o.h||1.8,a0:(o.from||0)*Math.PI/180,turns:o.turns===undefined?.5:o.turns,lh:o.lookH||1,f0:C.fov,f1:o.fov||C.fov,e:E[o.ease||'lin']};return}
    C.mode='tween';C.t={t0:Sx.vt,dur:c.dur||0,from:cur,pos:c.pos?pt(c.pos,2):cur.pos,look:c.look==='hero'||(typeof c.look==='string')?c.look:(c.look?pt(c.look,1):cur.look),fov:c.fov||cur.fov,e:E[c.ease||'inout']}}
  function camTick(Sx,dt){
    const dg=1-Math.exp(-(C.k||5)*dt);
    if(C.mode==='fp'||C.mode==='chase'){const a=C.who==='hero'?Sx.A.hero:Sx.A[C.who];if(a){const th=heading(a.o);let d=th-C.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));C.yaw+=d*dg;
      const ep=new THREE.Vector3(a.o.x/TSZ,0,a.o.y/TSZ);
      if(C.mode==='fp'){const bob=(a.mv?Math.abs(Math.sin((a.type==='hero'?hero.phase:a.o.ph||0)*Math.PI))*.045:Math.sin(Sx.vt*1.6)*.006)*C.bob,yy=C.yaw+C.ya;cam.position.set(ep.x,C.eye+bob,ep.z);cam.lookAt(ep.x+Math.cos(yy)*5,C.eye+bob+Math.tan(C.pi)*5,ep.z+Math.sin(yy)*5)}
      else{const bx=-Math.cos(C.yaw)*C.d,bz=-Math.sin(C.yaw)*C.d,sx=-Math.sin(C.yaw)*C.side,sz=Math.cos(C.yaw)*C.side;const tp=new THREE.Vector3(ep.x+bx+sx,C.h,ep.z+bz+sz);if(!C.cp)C.cp=tp.clone();C.cp.lerp(tp,dg);cam.position.copy(C.cp);cam.lookAt(ep.x,C.lh,ep.z)}}}
    else if(C.mode==='orbit'){const o=C.o,u=Math.min(1,(Sx.vt-o.t0)/o.dur),k=o.e(u),ctr=Array.isArray(o.around)?pt(o.around,0):actorPos(o.around,0),an=o.a0+o.turns*2*Math.PI*k;cam.position.set(ctr.x+Math.cos(an)*o.r,o.h,ctr.z+Math.sin(an)*o.r);cam.lookAt(ctr.x,o.lh,ctr.z);C.fov=o.f0+(o.f1-o.f0)*k;C.pos.copy(cam.position);C.look.set(ctr.x,o.lh,ctr.z)}
    else{const t=C.t;if(t){const u=t.dur?Math.min(1,(Sx.vt-t.t0)/t.dur):1,k=t.e(u);C.pos.lerpVectors(t.from.pos,t.pos,k);const lk=typeof t.look==='string'?actorPos(t.look,1.1):t.look;C.look.lerpVectors(t.from.look,lk,k);C.fov=t.from.fov+(t.fov-t.from.fov)*k;if(u>=1&&typeof t.look==='string'){}}cam.position.copy(C.pos);cam.lookAt(C.look)}
    cam.fov=C.fov;cam.updateProjectionMatrix();
    const sh=sc.shake3||0;void sh}
  /* ---- efectos: anillos que se expanden ---- */
  const fxs=[];
  function fx(type,x,y,c,r){const col=new THREE.Color(c||'#ffffff');
    if(type==='shake')return;
    const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x/TSZ,.05,y/TSZ);scene.add(m);fxs.push({m,t0:S.vt,dur:type==='rune'?1.1:.55,r:Math.max(.8,(r||60)/TSZ*(type==='shock'?3:2))});
    if(type==='puff'||type==='shock'){const l=new THREE.PointLight(col,6,6);l.position.set(x/TSZ,1.2,y/TSZ);scene.add(l);fxs.push({l,t0:S.vt,dur:.3})}}
  function proj(o,h){const v=new THREE.Vector3(o.x/TSZ,h,o.y/TSZ).project(cam);if(v.z>1||v.z<-1)return null;return{x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H}}
  const info={rot:0};
  function draw(Sx,dt,dg){
    camTick(Sx,dt);
    sun.position.set(cam.position.x+16,26,cam.position.z+10);sun.target.position.set(cam.position.x,0,cam.position.z);sun.target.updateMatrixWorld();
    const cx=cam.position.x,cz=cam.position.z,fp=C.mode==='fp';
    for(const a of Object.values(Sx.A)){
      let s=sprites.find(q=>q.a===a);if(!s&&!a.gone)s=mkSprite(a);if(!s)continue;
      const o=a.o,f=frameFor(s);if(!f)continue;
      if(a.gone&&a.diedAt===undefined){s.grp.visible=false;s.sh.visible=false;continue}
      const hide=fp&&a.type==='hero'&&C.who==='hero';s.grp.visible=!hide;s.sh.visible=!hide;if(hide)continue;
      const pd=pickDir(o,cx,cz),mv=f.mv,fr=FR[pd.d]+(mv?(Math.floor(f.ph)&1):0);
      s.g2.clearRect(0,0,FW,FH);s.g2.drawImage(f.strip,fr*FW,0,FW,FH,0,0,FW,FH);s.tex.needsUpdate=true;
      const w=FW*f.scl/TSZ,h=FH*f.scl/TSZ;let lunge=0,sq=1,dead=0;
      if(o.an&&T0-o.an.t0<o.an.d){const u=(T0-o.an.t0)/o.an.d;lunge=Math.sin(Math.PI*u)*.35;sq=1+Math.sin(Math.PI*u)*.06}
      if(a.diedAt!==undefined)dead=Math.min(1,(Sx.gt-a.diedAt)/.5);
      s.mesh.scale.set(w*(pd.flip?-1:1),h*(1-dead*.55),1);s.mesh.position.y=h*(1-dead*.55)/2-dead*.05;
      const bob=mv?Math.abs(Math.sin(f.ph*Math.PI))*.05:Math.sin(Sx.vt*2+(o.bob||0))*.012;
      const th=heading(o);s.grp.position.set(o.x/TSZ+Math.cos(th)*lunge,bob*(dead?0:1),o.y/TSZ+Math.sin(th)*lunge);
      s.grp.rotation.set(0,-Math.atan2(cam.position.z-s.grp.position.z,cam.position.x-s.grp.position.x)+Math.PI/2,dead*Math.PI/2*.9*(pd.flip?-1:1));
      s.mesh.material.opacity=a.diedAt!==undefined?Math.max(0,1-(Sx.gt-a.diedAt-2.5)/1):1;s.mesh.material.transparent=true;
      s.sh.position.set(o.x/TSZ,.012,o.y/TSZ);s.sh.scale.set(w*.9,w*.9*.8,1);s.sh.visible=s.mesh.material.opacity>.05}
    for(let i=fxs.length-1;i>=0;i--){const f=fxs[i],u=(Sx.vt-f.t0)/f.dur;if(u>=1){scene.remove(f.m||f.l);fxs.splice(i,1);continue}
      if(f.m){f.m.scale.setScalar(.3+f.r*u);f.m.material.opacity=.9*(1-u)}else f.l.intensity=6*(1-u)}
    R.render(scene,cam)}
  CINE.r3={canvas:R.domElement,draw,event:ev3,fx,proj,three:THREE,scene,cam,renderer:R};
  if(sc.cam3_0)ev3({cam3:sc.cam3_0},S);
};
