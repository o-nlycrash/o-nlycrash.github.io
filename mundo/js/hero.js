/* Personajes de vocacion (Hechicero, Paladin...): modelos Tripo con rig SIN clips.
   - Caminar / reposo / ataque hechos con codigo moviendo huesos (sin patinar: la fase avanza con la velocidad real).
   - Colores por zonas: se reconoce la zona por el color de la textura (matiz) + la region del cuerpo (huesos).
   Misma interfaz que Vocation: Hero.load(buf,cfgName) -> {root,actions,stride,setColors,startAtk,update}. */
(function(){
const T=THREE,D2R=Math.PI/180,ATK_D=.75;
const AX_X=new T.Vector3(1,0,0),AX_Y=new T.Vector3(0,1,0),AX_Z=new T.Vector3(0,0,1);
const _a=new T.Quaternion(),_b=new T.Quaternion(),_c=new T.Quaternion(),_v=new T.Vector3();
const HA={slash:{t0:.15,t1:1.25,sp:1.5},cast:{t0:0,t1:1.5,sp:1.9},bow:{t0:0,t1:1.03,sp:1.4},punch:{t0:0,t1:.9,sp:1.2},hit:{t0:0,t1:1,sp:1.3},die:{t0:0,t1:4.3,sp:1.5,hold:1},drink:{t0:.2,t1:3.4,sp:1.8}};
const ez=x=>x*x*(3-2*x),eo=x=>1-Math.pow(1-x,3);
// region del cuerpo por hueso: 0 cabeza, 1 manos/antebrazos, 2 torso/brazos, 3 piernas, 4 pies
const region=n=>/^(Head|NeckTwist|FacialBone|L_Eye|R_Eye)/.test(n)?0:/(Hand|Forearm|Pinky|Ring|Mid[0-9]|Index|Thumb)/.test(n)?1:/(Foot|ToeBase)/.test(n)?4:/(Thigh|Calf|KneeShare|Pelvis|Hip$)/.test(n)?3:2;
/* zonas: h=[matiz min,max] (grados), s=saturacion minima, v=[brillo min,max], m=modo de region
   (0 cualquiera, 1 solo cabeza, 2 todo menos cabeza y manos), ref=luminosidad media de la zona en la textura */
const CFG={
 hechicero:{file:'models/hechicero.glb',name:'Hechicero',atk:'cast',zones:{
   robe:{h:[0,360],s:0,v:[0,1],m:0,ref:.065,isl:1},
   tun :{h:[0,360],s:0,v:[0,1],m:0,ref:.06,isl:1},
   leat:{h:[0,360],s:0,v:[0,1],m:0,ref:.07,isl:1},
   hair:{h:[-10,370],s:0,v:[0,.2],m:1,ref:.03}}},
 caballero:{file:'models/caballero.glb',name:'Caballero',atk:'slash',drop:0,zones:{
   met :{h:[0,360],s:0,v:[0,1],m:0,ref:.35,isl:1},
   tab :{h:[0,360],s:0,v:[0,1],m:0,ref:.12,isl:1},
   leat:{h:[0,360],s:0,v:[0,1],m:0,ref:.2,isl:1}},
   cls:(h,s,v)=>(s>.35&&(h>=335||h<=12)&&v>.2)?0:(s>.28?2:(v>.12?1:-1))},
 druida:{file:'models/druida.glb',name:'Druida',atk:'cast',drop:-62,zones:{
   robe:{h:[70,175],s:.1,v:[0,1],m:0,ref:.08,isl:1},
   leat:{h:[8,40],s:.2,v:[0,1],m:2,ref:.07,isl:1},
   hair:{h:[-10,370],s:0,v:[0,.2],m:1,ref:.03}}},
 monje:{file:'models/monje.glb',name:'Monje',atk:'slash',drop:-62,zones:{
   tun :{h:[12,45],s:.4,v:[0,1],m:2,ref:.2,isl:1},
   pant:{h:[0,360],s:0,v:[0,1],m:2,ref:.2,isl:1},
   sash:{h:[0,360],s:0,v:[0,1],m:2,ref:.2,isl:1},
   hair:{h:[-10,370],s:0,v:[0,.2],m:1,ref:.03}}},
 paladin:{file:'models/paladin.glb',name:'Paladin',atk:'slash',zones:{
   tab :{h:[0,360],s:0,v:[0,1],m:0,ref:.4,isl:1},
   met :{h:[0,360],s:0,v:[0,1],m:0,ref:.4,isl:1},
   leat:{h:[0,360],s:0,v:[0,1],m:0,ref:.35,isl:1},
   hair:{h:[8,40],s:.2,v:[0,.34],m:1,ref:.04}}}
};
/* Aspectos (modelos sin vocacion): cualquier aspecto va con cualquier vocacion. El aspecto viaja en cl.lk ('#0000NN' = indice). */
const LOOKS=[{k:'m1',drop:-28,n:'Aventurero',g:'m'},{k:'m2',drop:-62,n:'Montaraz',g:'m'},{k:'m3',drop:0,n:'Guerrero',g:'m'},{k:'m4',drop:-62,n:'Erudito',g:'m'},
 {k:'f1',drop:-62,n:'Aventurera',g:'f'},{k:'f2',drop:-22,n:'Exploradora',g:'f'},{k:'f3',drop:-50,n:'Sanadora',g:'f'},{k:'f4',drop:-45,n:'Noble',g:'f'}];
LOOKS.forEach(l=>{CFG['look_'+l.k]={file:'models/look_'+l.k+'.glb',name:l.n,zones:{},drop:l.drop||0,look:1}});
const lookOf=cl=>{const v=cl&&cl.lk;if(!v)return null;const i=parseInt(String(v).replace('#',''),16);return LOOKS[i]||null};
function resolve(voc,cl){const L=lookOf(cl),B=CFG[voc];
  if(L){const c=CFG['look_'+L.k];return{cfg:'look_'+L.k,file:c.file,atk:B?B.atk:'slash',look:L}}
  return B?{cfg:voc,file:B.file,atk:B.atk}:null}
const ZK=o=>Object.keys(o.zones).slice(0,4);
/* Zonas por TELA: la textura de Tripo es un mosaico; decidir el color pixel a pixel sale a manchas.
   Se clasifica cada triangulo por el color medio de su trocito de textura, se alisa con los triangulos vecinos
   (quita las motas) y cada vertice guarda cuanto pertenece a cada zona (4 pesos): bordes suaves y telas uniformes. */
function islandZones(g,map,cfg,keys,rg){
  const n=g.attributes.position.count,out=new Float32Array(n*4),img=map&&map.image;
  if(!img||!g.index||!g.attributes.uv)return out;
  const W=512,cv=document.createElement('canvas');cv.width=cv.height=W;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0,W,W);const px=cx.getImageData(0,0,W,W).data;
  const idx=g.index.array,uv=g.attributes.uv,nt=idx.length/3,tc=new Int8Array(nt).fill(-1);
  const rd=(u,v)=>{const x=Math.min(W-1,Math.max(0,(u*W)|0)),y=Math.min(W-1,Math.max(0,(v*W)|0)),o=(y*W+x)*4;return[px[o],px[o+1],px[o+2]]};
  const pick=(h,sat,mx)=>{if(cfg.cls)return cfg.cls(h,sat,mx);
    for(let i=0;i<4;i++){const d=cfg.zones[keys[i]];if(!d||!d.isl)continue;
      const hh=(d.h[0]>=0&&d.h[1]>360)?(h<180?h+360:h):h;
      if(hh>=d.h[0]&&hh<=d.h[1]&&sat>=d.s*.8&&mx>=d.v[0]&&mx<=d.v[1])return i}return -1};
  for(let t=0;t<nt;t++){const A=idx[3*t],B=idx[3*t+1],C=idx[3*t+2],ua=uv.getX(A),va=uv.getY(A),ub=uv.getX(B),vb=uv.getY(B),uc=uv.getX(C),vc=uv.getY(C),cu=(ua+ub+uc)/3,cw=(va+vb+vc)/3;
    let r=0,gg=0,b=0;for(const[u,v]of[[cu,cw],[(2*cu+ua)/3,(2*cw+va)/3],[(2*cu+ub)/3,(2*cw+vb)/3],[(2*cu+uc)/3,(2*cw+vc)/3]]){const c=rd(u,v);r+=c[0];gg+=c[1];b+=c[2]}
    const R=r/1020,G=gg/1020,B2=b/1020,mx=Math.max(R,G,B2),mn=Math.min(R,G,B2),d=mx-mn,sat=mx?d/mx:0;
    let h=0;if(d>1e-4){if(mx===R)h=((G-B2)/d+6)%6;else if(mx===G)h=(B2-R)/d+2;else h=(R-G)/d+4}h*=60;
    tc[t]=pick(h,sat,mx)}
  // triangulos que tocan cada vertice
  const vt=Array.from({length:n},()=>[]);for(let t=0;t<nt;t++){vt[idx[3*t]].push(t);vt[idx[3*t+1]].push(t);vt[idx[3*t+2]].push(t)}
  let cur=tc;
  for(let it=0;it<3;it++){const nx=new Int8Array(nt);
    for(let t=0;t<nt;t++){const cnt=[0,0,0,0,0];cnt[cur[t]+1]+=1.5;
      for(let k=0;k<3;k++)for(const q of vt[idx[3*t+k]])cnt[cur[q]+1]++;
      let b=0;for(let k=1;k<5;k++)if(cnt[k]>cnt[b])b=k;nx[t]=b-1}
    cur=nx}
  for(let v=0;v<n;v++){const L=vt[v];if(!L.length)continue;const w=[0,0,0,0];for(const t of L)if(cur[t]>=0)w[cur[t]]++;
    for(let i=0;i<4;i++){let f=w[i]/L.length;const d=cfg.zones[keys[i]];
      if(d){if(d.m===2&&rg[v]<2)f=0;else if(d.m===1&&rg[v]!==0)f=0}
      out[4*v+i]=f}}
  return out}
function prepare(root,cfg){
  const keys=ZK(cfg),mats=[];
  root.traverse(o=>{
    if(!o.isSkinnedMesh)return;
    const g=o.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,bones=o.skeleton.bones;
    const rg=bones.map(b=>region(b.name)),n=si.count,z=new Float32Array(n);
    for(let i=0;i<n;i++){const w=[0,0,0,0,0];for(let k=0;k<4;k++)w[rg[si.getComponent(i,k)]]+=sw.getComponent(i,k);let b=0;for(let k=1;k<5;k++)if(w[k]>w[b])b=k;z[i]=b}
    g.setAttribute('rg',new T.BufferAttribute(z,1));
    g.setAttribute('zw',g.attributes._zw||new T.BufferAttribute(islandZones(g,o.material.map,cfg,keys,z),4));
    const m=o.material;m.roughness=.9;m.metalness=0;
    const zA=[],zB=[],zC=[];
    for(let i=0;i<4;i++){const d=cfg.zones[keys[i]];
      zA.push(d?new T.Vector4(d.h[0],d.h[1],d.s,d.ref):new T.Vector4(0,0,9,1));
      zB.push(d?new T.Vector4(d.v[0],d.v[1],d.m,0):new T.Vector4(0,0,0,0));
      zC.push(new T.Color(1,1,1))}
    const zD=[0,1,2,3].map(i=>{const d=cfg.zones[keys[i]];return d&&d.isl?1:0});
    const U={zA:{value:zA},zB:{value:zB},zC:{value:zC},zD:{value:zD}};m.userData.U=U;
    m.onBeforeCompile=s=>{s.uniforms.zA=U.zA;s.uniforms.zB=U.zB;s.uniforms.zC=U.zC;s.uniforms.zD=U.zD;
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float rg;varying float vRg;attribute vec4 zw;varying vec4 vZw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRg=rg;vZw=zw;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vRg;varying vec4 vZw;uniform float zD[4];uniform vec4 zA[4];uniform vec4 zB[4];uniform vec3 zC[4];')
       .replace('#include <map_fragment>',`#include <map_fragment>
{ vec3 c=diffuseColor.rgb; vec3 sv=pow(c,vec3(1./2.2)); float mx=max(sv.r,max(sv.g,sv.b)),mn=min(sv.r,min(sv.g,sv.b)),d=mx-mn,sat=d/(mx+1e-4);
  float h=0.; if(d>1e-4){ if(mx==sv.r)h=mod((sv.g-sv.b)/d,6.); else if(mx==sv.g)h=(sv.b-sv.r)/d+2.; else h=(sv.r-sv.g)/d+4.; } h*=60.; if(h<0.)h+=360.;
  float lum=dot(c,vec3(.2126,.7152,.0722)); vec3 outc=c;
  for(int i=0;i<4;i++){ if(zB[i].w<.5)continue;
    float hh=(zA[i].x>=0.&&zA[i].y>360.)?(h<180.?h+360.:h):h; float mk=smoothstep(zA[i].x-10.,zA[i].x+4.,hh)*(1.-smoothstep(zA[i].y-4.,zA[i].y+10.,hh))*smoothstep(zA[i].z*.6,zA[i].z,sat)*smoothstep(zB[i].x-.03,zB[i].x+.001,mx)*(1.-smoothstep(zB[i].y,zB[i].y+.07,mx));
    float md=zB[i].z; float rm=(md<.5)?1.:((md<1.5)?(vRg<.5?1.:0.):(vRg>1.5?1.:0.));
    float f=(zD[i]>.5)?vZw[i]:mk*rm; if(f>0.) outc=mix(outc,zC[i]*(1.+(clamp(lum/zA[i].w,.4,1.8)-1.)*.4),f); }
  diffuseColor.rgb=outc; }`);};
    m.customProgramCacheKey=()=>'heroZones2'+keys.join('');m.needsUpdate=true;mats.push(m);
  });
  return mats;
}
const NAMES=['Spine01','Spine02','Head','Waist','L_Thigh','R_Thigh','L_Calf','R_Calf','L_Foot','R_Foot','L_Upperarm','R_Upperarm','L_Forearm','R_Forearm'];
class H{
  constructor(gltf,cfg){
    this.cfg=cfg;this.root=gltf.scene;this.mixer=new T.AnimationMixer(this.root);this.mats=prepare(this.root,cfg);
    this.B={};this.rest=new Map();
    for(const n of NAMES){const b=this.root.getObjectByName(n);if(b){this.B[n]=b;this.rest.set(b,b.quaternion.clone())}}
    const bb=new T.Box3().setFromObject(this.root);this.H0=bb.max.y-bb.min.y;
    this.stride={walk:.91*this.H0};   // largo de un ciclo completo (2 pasos) en unidades del modelo
    this.state='idle';this.ph=0;this.wk=0;this.t=0;this.atkOn=false;this.atkT=0;
    const me=this,mk=n=>({timeScale:1,reset(){return this},fadeIn(){return this},fadeOut(){return this},play(){me.state=n;return this}});
    this.actions={idle:mk('idle'),walk:mk('walk')};
  }
  setColors(o){const keys=ZK(this.cfg);for(const m of this.mats){const U=m.userData.U;keys.forEach((k,i)=>{if(o&&o[k]&&k!=='leat'&&k!=='sash'){U.zC.value[i].set(o[k]);U.zB.value[i].w=1}else U.zB.value[i].w=0})}}
  startAtk(){this.atkT=0;this.atkOn=true;if(this.K){const k=this.wKind==='bow'?'bow':this.cfg.atk==='cast'?'cast':(this.voc==='monje'&&this.K.c.punch)?'punch':'slash';this._act(k)}}
  /* ---- animaciones de Mixamo (clips pasados al rig Tripo, ver tools/mixamo) ---- */
  useClips(d){
    const root=this.root,nb=d.bones.length,Bn=d.bones.map(n=>root.getObjectByName(n));
    if(Bn.some(b=>!b))return false;
    root.updateWorldMatrix(true,true);const ri=new T.Quaternion();root.getWorldQuaternion(ri).invert();
    const rw=Bn.map(b=>{const q=new T.Quaternion();b.getWorldQuaternion(q);return q.premultiply(ri)});
    const hip=root.getObjectByName('Hip'),hp=new T.Vector3();hip.getWorldPosition(hp);root.worldToLocal(hp);
    const br=root.getObjectByName('BoneRoot');
    const K={d,nb,Bn,rw,hipH:hp.y,br,br0:br?br.position.y:0,ri,c:{},rest:Bn.map(b=>b.quaternion.clone())};
    for(const k in d.clips){const c=d.clips[k],bin=atob(c.q),u=new Int16Array(c.n*nb*4);for(let i=0;i<u.length;i++){u[i]=(bin.charCodeAt(i*2)|bin.charCodeAt(i*2+1)<<8)<<16>>16}K.c[k]=Object.assign({},c,{u,bk:null})}
    this.K=K;this.act=null;this.dead=false;
    const w=K.c.walk;if(w)this.stride={walk:w.trav*w.n/(w.n-1)/w.hy0*K.hipH};
    const rn=K.c.run;if(rn&&this.stride)this.stride.run=rn.trav*rn.n/(rn.n-1)/rn.hy0*K.hipH;this.pr=0;this._S=new Float32Array(nb*4);
    this.kt={idle:0};this._P=new Float32Array(nb*4);this._Q=new Float32Array(nb*4);this._R=new Float32Array(nb*4);
    return true}
  _bake(c){ // locales del personaje a partir de deltas mundiales (una vez por modelo+clip)
    const K=this.K,key=this.cfg.file+'|'+(this.fy||0).toFixed(2)+'|'+c.n+'|'+c.dur,H=Hero._bk;if(H[key]){c.bk=H[key];return}
    const Yc=new T.Quaternion().setFromAxisAngle(AX_Y,this.fy||0),Yci=Yc.clone().invert(),nb=K.nb,out=new Float32Array(c.n*nb*4),root=this.root,ri=root.getWorldQuaternion(new T.Quaternion()).invert(),q=new T.Quaternion(),dq=new T.Quaternion(),pw=new T.Quaternion(),des=new T.Quaternion();
    for(let i=0;i<nb;i++)K.Bn[i].quaternion.copy(K.rest[i]);
    for(let f=0;f<c.n;f++){
      for(let i=0;i<nb;i++){const b=K.Bn[i],o=(f*nb+i)*4;
        dq.set(c.u[o]/32767,c.u[o+1]/32767,c.u[o+2]/32767,c.u[o+3]/32767).normalize();if(this.fy){dq.premultiply(Yc).multiply(Yci)}
        des.copy(dq).multiply(K.rw[i]);
        b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(pw);pw.premultiply(ri);
        q.copy(pw).invert().multiply(des);b.quaternion.copy(q);b.updateMatrixWorld(true);
        out[o]=q.x;out[o+1]=q.y;out[o+2]=q.z;out[o+3]=q.w}}
    for(let i=0;i<nb;i++)K.Bn[i].quaternion.copy(K.rest[i]);root.updateWorldMatrix(true,true);
    H[key]=out;c.bk=out}
  _samp(c,t,o){ // muestrea clip en t (s) -> o (Float32Array nb*4) y devuelve dy
    if(!c.bk)this._bake(c);const nb=this.K.nb,n=c.n,fp=t/c.dur*(c.loop?n:n-1);let f0=Math.floor(fp),a=fp-f0,f1=f0+1;
    if(c.loop){f0=((f0%n)+n)%n;f1=f1%n}else{f0=Math.min(n-1,Math.max(0,f0));f1=Math.min(n-1,f1)}
    const B=c.bk;for(let i=0;i<nb;i++){const p=(f0*nb+i)*4,r=(f1*nb+i)*4,s=(B[p]*B[r]+B[p+1]*B[r+1]+B[p+2]*B[r+2]+B[p+3]*B[r+3])<0?-1:1;
      let x=B[p]*(1-a)+B[r]*a*s,y=B[p+1]*(1-a)+B[r+1]*a*s,z=B[p+2]*(1-a)+B[r+2]*a*s,w=B[p+3]*(1-a)+B[r+3]*a*s;const l=1/Math.hypot(x,y,z,w);
      o[i*4]=x*l;o[i*4+1]=y*l;o[i*4+2]=z*l;o[i*4+3]=w*l}
    return c.hy[f0]*(1-a)+c.hy[f1]*a}
  _act(k,o){const c=this.K.c[k];if(!c)return;const A=Object.assign({hold:0},HA[k]||{});this.act={k,c,t:A.t0||0,t0:A.t0||0,t1:A.t1||c.dur,sp:A.sp||1,hold:A.hold,w:0,fin:0};this.atkOn=k!=='hit'&&k!=='die'}
  startHit(){if(!this.K||this.dead||this.hitCd>0||(this.act&&this.act.k!=='hit'&&!this.act.fin))return;this.hitCd=1.4;this._act('hit')}
  setDead(v){if(!this.K)return;if(v&&!this.dead){this.dead=true;this._act('die')}else if(!v&&this.dead){this.dead=false;if(this.act)this.act.fin=1;this.act&&(this.act.hold=0)}}
  _blendAct(dt,P,dy){const K=this.K,nb=K.nb,a=this.act;
    if(a){a.t+=dt*a.sp;const len=a.t1-a.t0,fo=.14;let w;
      if(a.fin){a.w=Math.max(0,a.w-dt/.25);w=a.w;if(w<=0){this.act=null;this.atkOn=false}}
      else{const ph=a.t-a.t0;if(ph>=len){if(a.hold){a.t=a.t1}else a.fin=1}
        w=Math.min(1,ph/.1,Math.max(0,(len-ph)/fo+(a.hold?9:0)));a.w=w}
      if(this.act&&w>0){const dA=this._samp(a.c,Math.min(a.t,a.c.dur),this._R),R=this._R;
        for(let i=0;i<nb;i++){const j=i*4,s=(P[j]*R[j]+P[j+1]*R[j+1]+P[j+2]*R[j+2]+P[j+3]*R[j+3])<0?-1:1;
          const x=P[j]*(1-w)+R[j]*w*s,y=P[j+1]*(1-w)+R[j+1]*w*s,z=P[j+2]*(1-w)+R[j+2]*w*s,v=P[j+3]*(1-w)+R[j+3]*w*s,l=1/Math.hypot(x,y,z,v);P[j]=x*l;P[j+1]=y*l;P[j+2]=z*l;P[j+3]=v*l}
        dy=dy*(1-w)+dA*w}}
    return dy}
  /* para monstruos: superpone el clip activo sobre la pose actual del mixer */
  _over(dt){const K=this.K,nb=K.nb,P=this._P;if(!this.act)return;
    for(let i=0;i<nb;i++)K.Bn[i].quaternion.toArray(P,i*4);
    const dy=this._blendAct(dt,P,1);
    for(let i=0;i<nb;i++)K.Bn[i].quaternion.set(P[i*4],P[i*4+1],P[i*4+2],P[i*4+3]);
    if(K.br)K.br.position.y=K.br0+(dy-1)*K.hipH}
  _kupdate(dt){
    const K=this.K,nb=K.nb,P=this._P,Q=this._Q;this.hitCd=Math.max(0,(this.hitCd||0)-dt);
    const tg=this.state==='walk'?1:0;this.wk+=(tg-this.wk)*Math.min(1,dt*10);
    const ts=this.actions.walk.timeScale,cr=K.c.run,rw=cr&&this.stride.run?Math.max(0,Math.min(1,(ts-1.4)/.5)):0;
    if(this.state==='walk'){this.ph+=dt*Math.PI*2*ts;if(rw>0)this.pr+=dt*ts*this.stride.walk/this.stride.run}
    const ci=K.c.idle,cw=K.c.walk;this.kt.idle=(this.kt.idle+dt)%ci.dur;
    let dy=this._samp(ci,this.kt.idle,P);
    if(this.wk>.01&&cw){const u=((this.ph/(Math.PI*2))%1+1)%1;let dw=this._samp(cw,u*cw.dur,Q);const w=this.wk;
      if(rw>.01){const S2=this._S,dr=this._samp(cr,(((this.pr%1)+1)%1)*cr.dur,S2);
        for(let i=0;i<nb;i++){const j=i*4,sg=(Q[j]*S2[j]+Q[j+1]*S2[j+1]+Q[j+2]*S2[j+2]+Q[j+3]*S2[j+3])<0?-1:1;
          const x=Q[j]*(1-rw)+S2[j]*rw*sg,y=Q[j+1]*(1-rw)+S2[j+1]*rw*sg,z=Q[j+2]*(1-rw)+S2[j+2]*rw*sg,v=Q[j+3]*(1-rw)+S2[j+3]*rw*sg,l=1/Math.hypot(x,y,z,v);Q[j]=x*l;Q[j+1]=y*l;Q[j+2]=z*l;Q[j+3]=v*l}
        dw=dw*(1-rw)+dr*rw}
      for(let i=0;i<nb;i++){const j=i*4,s=(P[j]*Q[j]+P[j+1]*Q[j+1]+P[j+2]*Q[j+2]+P[j+3]*Q[j+3])<0?-1:1;
        const x=P[j]*(1-w)+Q[j]*w*s,y=P[j+1]*(1-w)+Q[j+1]*w*s,z=P[j+2]*(1-w)+Q[j+2]*w*s,v=P[j+3]*(1-w)+Q[j+3]*w*s,l=1/Math.hypot(x,y,z,v);P[j]=x*l;P[j+1]=y*l;P[j+2]=z*l;P[j+3]=v*l}
      dy=dy*(1-w)+dw*w}
    dy=this._blendAct(dt,P,dy);
    for(let i=0;i<nb;i++)K.Bn[i].quaternion.set(P[i*4],P[i*4+1],P[i*4+2],P[i*4+3]);
    if(K.br)K.br.position.y=K.br0+(dy-1)*K.hipH;
    this.atkT=0}
  _rot(b,ax,ang){if(!b||!b.parent)return;this.root.updateWorldMatrix(true,false);b.parent.updateWorldMatrix(true,false);
    this.root.getWorldQuaternion(_a);_v.copy(ax).applyQuaternion(_a);b.parent.getWorldQuaternion(_b);_v.applyQuaternion(_b.invert());_c.setFromAxisAngle(_v,ang);b.quaternion.premultiply(_c);b.updateMatrixWorld(true)}
  _R(n,ax,deg){this._rot(this.B[n],ax,deg*D2R)}
  _pose(){
    const w=this.wk,s=Math.sin(this.ph),c=Math.cos(this.ph),br=Math.sin(this.t*1.9),R=(n,ax,d)=>this._R(n,ax,d);
    const iw=1-w;
    R('Spine01',AX_Z,-.8*br*iw);R('Spine02',AX_Z,-1.2*br*iw);R('Head',AX_Z,.6*br*iw);
    if(w>.01){
      const A=30*w,K=50*w,mL=Math.max(0,c),mR=Math.max(0,-c);
      R('L_Thigh',AX_Z,A*s);R('R_Thigh',AX_Z,-A*s);
      R('L_Calf',AX_Z,-K*mL);R('R_Calf',AX_Z,-K*mR);
      R('L_Foot',AX_Z,-(A*s-K*mL)*.6);R('R_Foot',AX_Z,-(-A*s-K*mR)*.6);
      R('L_Upperarm',AX_Z,-24*w*s);R('R_Upperarm',AX_Z,24*w*s);
      R('L_Forearm',AX_Z,12*w);R('R_Forearm',AX_Z,12*w);
      R('Spine01',AX_Y,-5*w*c);R('Spine02',AX_Y,-4*w*c);R('Spine01',AX_Z,4*w);
    }
  }
  /* tajo vertical sin giros del cuerpo: brazo derecho sube y baja al frente */
  _slash(t){const u=t/ATK_D,ph=(a,b)=>Math.min(1,Math.max(0,(u-a)/(b-a)));
    const up=ez(ph(0,.3)),hit=eo(ph(.3,.48)),back=ez(ph(.62,1)),w=(up-hit)*(1-back),f=hit*(1-back);
    const arm=(150*up-(150-85)*hit)*(1-back);
    R2(this,'Spine01',AX_Z,.5*(9*w-12*f));R2(this,'Spine02',AX_Z,.5*(9*w-12*f));
    R2(this,'R_Upperarm',AX_Z,arm);R2(this,'R_Forearm',AX_Z,-(40*w+10*f));R2(this,'L_Upperarm',AX_Z,-14*w+8*f);R2(this,'Head',AX_Z,-5*w)}
  /* conjuro: las dos manos suben al pecho y empujan al frente */
  _cast(t){const u=t/ATK_D,ph=(a,b)=>Math.min(1,Math.max(0,(u-a)/(b-a)));
    const up=ez(ph(0,.35)),hit=eo(ph(.35,.5)),back=ez(ph(.65,1)),w=(up-hit)*(1-back),f=hit*(1-back);
    const ua=50*w+88*f,fa=70*w+8*f,lean=.5*(8*w-12*f);
    R2(this,'Spine01',AX_Z,lean);R2(this,'Spine02',AX_Z,lean);
    for(const s of ['L','R']){R2(this,s+'_Upperarm',AX_Z,ua);R2(this,s+'_Forearm',AX_Z,fa)}
    R2(this,'Head',AX_Z,-6*f)}
  update(dt){
    this.t+=dt;if(this.K){this._kupdate(dt);return}for(const [b,q] of this.rest)b.quaternion.copy(q);
    const tg=this.state==='walk'?1:0;this.wk+=(tg-this.wk)*Math.min(1,dt*12);
    if(this.state==='walk')this.ph+=dt*Math.PI*2*this.actions.walk.timeScale;
    if(this.cfg.drop){R2(this,'L_Upperarm',AX_X,this.cfg.drop);R2(this,'R_Upperarm',AX_X,-this.cfg.drop)}
    this._pose();
    if(this.atkOn){this.atkT+=dt;if(this.atkT>=ATK_D){this.atkOn=false;this.atkT=0}else if(this.cfg.atk==='cast')this._cast(this.atkT);else this._slash(this.atkT)}
  }
}
function R2(o,n,ax,deg){o._rot(o.B[n],ax,deg*D2R)}
window.Hero={CFG,LOOKS,resolve,lookOf,async load(buf,name,atk,voc){const cfg=atk?Object.assign({},CFG[name],{atk}):CFG[name];const GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);const g=await new Promise((ok,no)=>GL.parse(buf,'',ok,no));const V=new H(g,cfg);V.voc=voc;if(cfg.look){const AD=await Hero.animData();if(AD)V.useClips(AD);V.setWeapon=id=>Hero.arma(V,id);V.setShield=id=>Hero.escudo(V,id)}return V},
 async rig(m,key,fy){const d=await Hero.animData();if(!d)return null;const h=Object.create(H.prototype);h.root=m;h.cfg={file:key};h.fy=fy||0;h.t=0;h.wk=0;return h.useClips(d)?h:null},
 GRIP:{melee:[0,0,20],staff:[0,0,20],bow:[0,0,0],xbow:[0,0,0]},
 _wc:{},_bk:{},
 animData(){if(!Hero._ad)Hero._ad=fetch('models/anim/hero_anim.json?v='+(window.GVER||'1')).then(r=>r.ok?r.json():null).catch(()=>null);return Hero._ad},
 async _wload(id){if(!Hero._wc[id])Hero._wc[id]=new Promise((ok,no)=>{const GL=new T.GLTFLoader();GL.setMeshoptDecoder(T.MeshoptDecoder);GL.load('models/armas/'+id+'.glb?v='+(window.GVER||'1'),g=>ok(g.scene),undefined,no)});return Hero._wc[id]},
 /* arma equipada en la mano: id del objeto del juego; null = manos vacias */
 async arma(V,id){if(V.wId===id)return;V.wId=id;const tk=V.wTk=(V.wTk||0)+1;
  if(V.wpnG){V.wpnG.parent&&V.wpnG.parent.remove(V.wpnG);V.wpnG=null}V.wKind=null;
  const R_=id?Hero.wres(id):null,W=R_&&Hero.WPN[R_.model];if(!id||!W)return;
  let src;try{src=await Hero._wload(R_.model)}catch(e){return}
  if(V.wTk!==tk)return;
  const kind=V.wKind=W[2]||'melee',hand=kind==='bow'?'L_Hand':'R_Hand',hb=V.root.getObjectByName(hand);if(!hb)return;
  const o=src.clone(true);Hero.tint(o,R_.n);if(kind==='xbow')o.rotation.z=Math.PI/2;const WR=Hero.WROT[R_.model];if(WR)o.rotation.set(WR[0]*D2R,WR[1]*D2R,WR[2]*D2R);o.updateMatrixWorld(true);
  const bb=new T.Box3().setFromObject(o),sz=new T.Vector3(),c=new T.Vector3();bb.getSize(sz);bb.getCenter(c);
  const k=W[0]*V.H0/Math.max(sz.x,sz.y,sz.z),gy=bb.min.y+W[1]*sz.y;
  const inner=new T.Group();inner.add(o);inner.scale.setScalar(k);o.position.set(-c.x,-gy,-c.z);
  const grp=new T.Group();grp.add(inner);
  V.update&&V.update(0);V.root.updateMatrixWorld(true);
  const q=new T.Quaternion(),rq=new T.Quaternion();hb.getWorldQuaternion(q);V.root.getWorldQuaternion(rq);
  const tilt=new T.Quaternion().setFromAxisAngle(AX_X,(W[3]==null?25:W[3])*D2R);
  let want=rq.clone().multiply(tilt);
  if(kind==='bow')want.multiply(new T.Quaternion().setFromAxisAngle(AX_Y,Math.PI/2));
  if(kind==='xbow')want=rq.clone().multiply(new T.Quaternion().setFromAxisAngle(AX_X,Math.PI/2));
  grp.quaternion.copy(q.invert().multiply(want));
  if(V.K){const G=Hero.GRIP[kind]||Hero.GRIP.melee;grp.quaternion.setFromEuler(new T.Euler(G[0]*D2R,G[1]*D2R,G[2]*D2R))}
  grp.traverse(m=>{if(m.isMesh)m.frustumCulled=false});hb.add(grp);V.wpnG=grp},
 /* objetos de botin por nivel (xxx_e0..e11) -> modelo parecido + nivel para tinte */
 wres(id){const m=/^(espada|hacha|garras|arco|vara_fuego|vara_hielo|escudo)_e(\d+)$/.exec(id);if(!m)return{model:id==='ent_escudo'?'escudo_madera':id,n:null};
  const f=m[1],n=+m[2],pick=(a)=>a.find(x=>n<=x[0])[1];
  const M={espada:[[2,'espada_larga'],[8,'espada_acero'],[99,'espada_legendaria']],hacha:[[1,'hacha_lena'],[7,'hacha_guerra'],[8,'martillo_runico'],[99,'hacha_legendaria']],garras:[[1,'garras_hierro'],[4,'garras_acero'],[7,'garras_runicas'],[8,'garras_sombrias'],[99,'garras_legendarias']],
   arco:[[1,'arco_corto'],[5,'arco_largo'],[8,'arco_cazador'],[99,'arco_legendario']],vara_fuego:[[3,'vara_fuego'],[8,'baculo_ceniza'],[99,'baculo_infernal']],vara_hielo:[[3,'vara_escarcha'],[8,'baculo_hielo'],[99,'baculo_glacial']],escudo:[[2,'escudo_hierro'],[7,'escudo_acero'],[8,'escudo_runico'],[99,'escudo_legendario']]};
  const model=pick(M[f]);/* los legendarios llevan su pintura propia, sin tinte */
  return{model,n:/legend|infernal|glacial/.test(model)?null:n}},
 TINT:[0xffffff,0xd8ffd8,0xa8e4ff,0xc8b0ff,0xffe08a,0xffa88a,0xff8aa8,0x8affe0,0xffd24a,0xff6a4a,0x6aa8ff,0xffffff],
 tint(o,n){if(n==null)return;const c=new T.Color(Hero.TINT[Math.min(n,11)]),e=n>=5?.12+.02*(n-5):0;
  o.traverse(m=>{if(!m.isMesh)return;const mm=m.material;m.material=Array.isArray(mm)?mm.map(x=>x.clone()):mm.clone();(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{if(x.color&&n>0)x.color.multiply(c);if(e&&x.emissive){x.emissive.copy(c);x.emissiveIntensity=e}})})},
 /* escudo equipado en la mano izquierda (id del objeto del juego; null = sin escudo) */
 async escudo(V,id){if(V.sId===id)return;V.sId=id;const tk=V.sTk=(V.sTk||0)+1;
  if(V.shG){V.shG.parent&&V.shG.parent.remove(V.shG);V.shG=null}
  const R_=id?Hero.wres(id):null,S=R_&&Hero.SHD[R_.model];if(!id||!S)return;
  let src;try{src=await Hero._wload(R_.model)}catch(e){return}
  if(V.sTk!==tk)return;
  const hb=V.root.getObjectByName('L_Hand');if(!hb)return;
  const o=src.clone(true);Hero.tint(o,R_.n);o.updateMatrixWorld(true);
  const bb=new T.Box3().setFromObject(o),sz=new T.Vector3(),c=new T.Vector3();bb.getSize(sz);bb.getCenter(c);
  const k=S*V.H0/Math.max(sz.x,sz.y),inner=new T.Group();inner.add(o);inner.scale.setScalar(k);inner.rotation.y=-Math.PI/2;o.position.set(-c.x,-c.y,-c.z);
  const grp=new T.Group();grp.add(inner);
  V.update&&V.update(0);V.root.updateMatrixWorld(true);
  const q=new T.Quaternion(),rq=new T.Quaternion();hb.getWorldQuaternion(q);V.root.getWorldQuaternion(rq);
  const want=rq.clone().multiply(new T.Quaternion().setFromAxisAngle(AX_Y,Hero.SHA*D2R)),qi=q.clone().invert();
  grp.quaternion.copy(qi.clone().multiply(want));
  const off=new T.Vector3(.05*V.H0,0,.1*V.H0).applyQuaternion(qi.clone().multiply(rq));grp.position.copy(off);
  grp.traverse(m=>{if(m.isMesh)m.frustumCulled=false});hb.add(grp);V.shG=grp},
 SHA:35,
 /* tamaño del escudo como fraccion de la altura */
 SHD:{escudo_madera:.32,escudo_hierro:.36,escudo_acero:.4,escudo_runico:.4,escudo_legendario:.44},
 /* [largo como fraccion de la altura, punto de agarre (0=base,1=punta), tipo, inclinacion] */
 WPN:{daga_oxidada:[.2,.15],espada_corta:[.32,.2],hacha_lena:[.42,.22],maza_hierro:[.4,.22],espada_larga:[.44,.18],espada_acero:[.48,.17],hacha_guerra:[.48,.22],martillo_runico:[.48,.22],
  garras_hierro:[.26,.1],garras_acero:[.28,.1],garras_runicas:[.3,.1],garras_sombrias:[.3,.1],
  arco_corto:[.5,.5,'bow',0],arco_largo:[.68,.5,'bow',0],arco_cazador:[.68,.5,'bow',0],ballesta:[.3,.45,'xbow'],
  vara_roble:[.8,.35,'staff',8],vara_fuego:[.85,.35,'staff',8],vara_escarcha:[.85,.35,'staff',8],baculo_ceniza:[.9,.35,'staff',8],baculo_hielo:[.9,.35,'staff',8],baculo_tormenta:[.95,.35,'staff',8],
  espada_legendaria:[.54,.17],hacha_legendaria:[.54,.22],garras_legendarias:[.34,.1],arco_legendario:[.72,.5,'bow',0],baculo_infernal:[1,.35,'staff',8],baculo_glacial:[1,.35,'staff',8]},
 WROT:{arco_legendario:[0,90,0]}};
})();
