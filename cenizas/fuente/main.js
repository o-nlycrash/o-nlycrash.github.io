import * as MI from './misiones.js';
import * as AL from './alcant.js';
import {arrancaMapa,mapaPaso,mapa} from './mapa.js';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {ventana,mueve,OBJ,llave} from './depot.js';
import * as CO from './combate.js';
import {tienda} from './tienda.js';
import {NPCS} from './npc.js';
NPCS.forEach(p=>{p.gs=p.g;delete p.g});
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js';
const NL=20,NG=18,$=i=>document.getElementById(i), V='?v=28', Q=new URLSearchParams(location.search);
const NE=1;
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'}); R.autoClear=false; R.outputColorSpace=T.LinearSRGBColorSpace;
const movil=matchMedia('(pointer:coarse)').matches;
let dpr=Math.min(devicePixelRatio||1,movil?1.6:1.5);
const S=new T.Scene(), cam=new T.OrthographicCamera(-8,8,5,-5,-30,80), EL=49*Math.PI/180, SE=Math.sin(EL), CE=Math.cos(EL), PPM=103.2; cam.rotation.x=Math.PI/2-EL;
let rt=null,rf=null;
function talla(){
  const w=innerWidth,h=innerHeight; R.setPixelRatio(dpr); R.setSize(w,h,false); const W=Math.round(w*dpr),H=Math.round(h*dpr);
  rt&&rt.dispose(); const ss=dpr<1.3?2:NE?1.6:1.4; rt=new T.WebGLRenderTarget(Math.round(W*ss),Math.round(H*ss),{count:2,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true}); rt.depthTexture=new T.DepthTexture(Math.round(W*ss),Math.round(H*ss),T.UnsignedIntType);rt.textures[0].minFilter=rt.textures[0].magFilter=T.LinearFilter;
  const as=w/h, alto=as>1?Math.max(8,Math.min(10.46,18.6/as)):Math.min(13,7.6/as); cam.top=alto/2;cam.bottom=-alto/2;cam.right=alto*as/2;cam.left=-cam.right;cam.updateProjectionMatrix();
  rf&&rf.dispose();rf=new T.WebGLRenderTarget(W,H,{count:2,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false});P.uniforms.tB.value=rf.textures[0];P.uniforms.tZ.value=rf.textures[1];P.uniforms.tC.value=rt.textures[0];P.uniforms.tG.value=rt.textures[1];P.uniforms.tD.value=rt.depthTexture;P.uniforms.px.value.set(1/W,1/H);P.uniforms.k.value=H/alto/PPM;P.uniforms.vs.value.set(alto*as,alto);P.uniforms.as.value=as; 
}
// ---------- tono comun (luz por escalones = aspecto pintado)
const TONO=`
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.72)*vec3(.86,.97,1.)*.95;
  vec3 L=mo+a*1.7*fl.x+b*2.*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.55))*11.; float f=floor(q); float r=clamp((q-f-.5)*2.2+.5,0.,1.);
  float s=.45*q/11.+.55*(f+r)/11.; vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.12); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`;
const U={fl:{value:new T.Vector2(1,1)},t:{value:0},pj:{value:[...Array(6)].map(()=>new T.Vector4(99,99,0,1))},tN:{value:null},};
{ // ruido de pincel
  const n=128,d=new Uint8Array(n*n*4),r=[...Array(5)].map((_,o)=>{const s=4<<o;return{s,v:Float32Array.from({length:s*s},Math.random)}});
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=0,w=0;r.forEach(({s,v},o)=>{const fx=x/n*s,fy=y/n*s,ix=fx|0,iy=fy|0,u=fx-ix,q=fy-iy,g=(i,j)=>v[(j%s)*s+i%s];const e=1/(1+o*.6);a+=e*((g(ix,iy)*(1-u)+g(ix+1,iy)*u)*(1-q)+(g(ix,iy+1)*(1-u)+g(ix+1,iy+1)*u)*q);w+=e});d.fill(a/w*255,(y*n+x)*4,(y*n+x)*4+4)}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;U.tN.value=t;
}
// ---------- personajes
const TLP=new T.TextureLoader(); const pincel=async(d,f)=>{ if(!NE)return; let t; try{t=await TLP.loadAsync('pin_'+f+'.jpg'+V)}catch(e){return} t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2; d.scene.traverse(m=>{if(m.isMesh&&m.material.map&&m.material.map.image.width>64)m.material.map=t}); };
const LU=[],LP=[...Array(NL)].map(()=>new T.Vector4()),LC=[...Array(NL)].map(()=>new T.Vector3()),matPJ=(map,id,bo=1,ga=1,br=0,ti=[1,1,1])=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,map:{value:map},id:{value:id},bo:{value:bo},ga:{value:ga},br:{value:br},ti:{value:new T.Vector3(...ti)},lp:{value:LP},lc:{value:LC}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
out vec2 vu;out vec3 vn,vw;
void main(){ vu=uv; vec3 objectNormal=normal; vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vn=normalize(mat3(modelMatrix)*objectNormal); vec4 w=modelMatrix*vec4(transformed,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 vu;in vec3 vn,vw;uniform sampler2D map;uniform float id,bo,ga,br;uniform vec3 ti;uniform vec2 fl;uniform vec4 lp[${NL}];uniform vec3 lc[${NL}];
${TONO}
void main(){ vec3 tx=texture(map,vu,${NE?'.2':'.9'}).rgb;vec3 a=pow(tx,vec3(2.45))*ti;float qe=br*smoothstep(.34,.62,tx.r-tx.b*1.15)*smoothstep(.10,.24,tx.g);float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.12))*.76*ga; vec3 n=normalize(vn+vec3(1e-4));${NE?'{float lu=dot(n,normalize(vec3(-.40,-.45,.79)));a*=mix(.62,1.10,smoothstep(.30,.46,lu));}':''} float up=n.z*.5+.5; vec3 m=a*(vec3(.12,.19,.30)*(.55+.9*up)+vec3(.16,.23,.36)*max(0.,dot(n,normalize(vec3(-.40,-.45,.79)))));
 vec3 fa=vec3(0.),fb=vec3(0.); for(int i=0;i<${NL};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);float k=max(0.,dot(n,d/r)*.75+.25)/(1.+r*r*1.1)*lp[i].w*.6;fa+=lc[i]*k;}
 vec3 rim=bo*vec3(.05,.08,.13)*pow(clamp(1.-dot(n,vec3(0.,-.656,.755)),0.,1.),2.5); o0=vec4(mix(tono(m+rim,a*fa,a*fb),vec3(1.,.30+.55*tx.g,.10),qe*(.72+.28*fl.x)),1.);o1=vec4(id,.5,.5,.5);}`});
// ---------- fuego (cuadros identicos a los del video)
const fuegos=[];
function fuego(nom,p,esc=1,des=0,frio=0){ const f=META.F[nom],t=TX('f_'+nom+'.webp',1),w=f.cw/PPM*esc,h=f.ch/PPM*esc; const m=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,h/2-(f.ch-f.up)/PPM*esc,0),new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{map:{value:t},t:U.t,g:{value:new T.Vector2(f.cols,f.rows)},z:{value:des},fr:{value:frio}},vertexShader:`out vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q;uniform sampler2D map;uniform vec2 g;uniform highp float t,z,fr;void main(){float i=floor(mod(t*24.+z,120.));vec2 c=vec2(mod(i,g.x),g.y-1.-floor(i/g.x));vec4 a=texture(map,(c+clamp(q,.01,.99))/g);if(a.a<.45)discard;if(fr>.5)a.rgb=vec3(a.b*.9+.05,a.g*.55+a.r*.40,a.r);o0=vec4(a.rgb,1.);o1=vec4(.985,a.a,.5,.5);}`}));
  m.position.set(...p);m.rotation.x=Math.PI/2-EL;S.add(m);fuegos.push(m);return m;}
// ---------- posproceso: contorno, niebla, brillo
const FS=new T.Scene();
const DZ={value:0}; const matFondo=(tx,interior,ag,corte)=>new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,transparent:!!(interior||corte),uniforms:{...U,m:{value:tx.m},a:{value:tx.a},b:{value:tx.b},k:{value:tx.k},d:{value:tx.d},R:{value:new T.Vector4()},cc:P.uniforms.cc,vs:P.uniforms.vs,f:{value:1},z0:{value:20},bo:{value:new T.Vector2()},ag:{value:ag||0},tg:P.uniforms.tg,dz:DZ},vertexShader:`uniform vec4 R;uniform vec2 cc,vs,bo;out vec2 q,sm;void main(){q=mix(bo,1.-bo,uv);sm=mix(R.xy,R.zw,uv);gl_Position=vec4((mix(R.xy,R.zw,uv)-cc)/vs*2.,0.,1.);}`,
fragmentShader:`precision highp float;precision highp int;precision highp sampler2D;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q,sm;uniform sampler2D m,a,b,k,d,tN;uniform vec2 fl;uniform float f,z0,ag,t,dz;uniform vec3 tg;
float zv(vec4 c){return z0+30.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.;}
vec3 prof(vec4 c){float z=dz+z0+30.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.;float n=floor((z+20.)/80.*16777215.);return vec3(floor(n/65536.),floor(mod(n,65536.)/256.),mod(n,256.))/255.;}
${TONO}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
void main(){vec2 q0=q;float gota=0.;${ag?`{float zd=zv(texture(d,q))-34.;float wz=tg.z+sm.y*${CE.toFixed(6)}-zd*${SE.toFixed(6)};if(abs(wz-ag)<.04){vec2 w=vec2(tg.x+sm.x,tg.y+sm.y*${SE.toFixed(6)}+zd*${CE.toFixed(6)});
 float n1=texture(tN,w*vec2(.055,.125)+vec2(t*.010,t*.005)).r,n2=texture(tN,w*vec2(.115,.24)+vec2(-t*.013,t*.009)).r;vec2 o=vec2(n1-.5,n2-.5)*vec2(.030,.016);float zp=zv(texture(d,q+o))-34.;if(abs(tg.z+sm.y*${CE.toFixed(6)}-zp*${SE.toFixed(6)}-ag)<.35)q0=q+o;
 float h=abs(n1*.55+n2*.45-.5);gota=smoothstep(.022,.004,h)*smoothstep(.44,.66,texture(tN,w*.031+t*.0035).r);}}`:''}
vec3 c=tono(li(texture(m,q0).rgb),li(texture(a,q0).rgb),li(texture(b,q0).rgb));c+=vec3(.014,.042,.058)*gota+c*gota*.45;vec2 l=texture(k,q0).rg;c*=1.+.20*l.g;c=c*(1.-l.r*.9)+vec3(.03,.035,.055)*l.r*.9;float al=1.;${corte?`{float zd=zv(texture(d,q))-34.;al=step(tg.y+sm.y*${SE.toFixed(6)}+zd*${CE.toFixed(6)},9.85);if(texture(d,q).r>.985)al=0.;${corte>1?'al*=smoothstep(256.6,261.,sm.x);':''}}`:''}o0=vec4(c,${interior?'f':'al'});o1=vec4(prof(texture(d,q)),${interior?'step(.5,f)':'step(.5,al)'});}`});
const P=new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,uniforms:{...U,tB:{value:null},tZ:{value:null},tC:{value:null},tG:{value:null},tD:{value:null},px:{value:new T.Vector2},k:{value:1},as:{value:1},vs:{value:new T.Vector2},cc:{value:new T.Vector2},tg:{value:new T.Vector3},gl:{value:[...Array(NG)].map(()=>new T.Vector4(0,0,1,0))}},vertexShader:`out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D tB,tZ,tC,tG,tD,tN;uniform vec2 px,vs,cc;uniform vec3 tg;uniform vec4 pj[6],gl[${NG}];uniform float k,t,as;
float dp(vec4 c){return -20.+80.*(floor(c.r*255.+.5)*65536.+floor(c.g*255.+.5)*256.+floor(c.b*255.+.5))/16777215.;}
float D(vec2 p){return -30.+110.*texture(tD,p).r;}
void main(){ vec2 sm=cc+(u-.5)*vs; vec3 c=texture(tB,u).rgb; float d=dp(texture(tZ,u));
 vec3 w=vec3(tg.x+sm.x,tg.y+sm.y*${SE.toFixed(6)}+(d-34.)*${CE.toFixed(6)},tg.z+sm.y*${CE.toFixed(6)}-(d-34.)*${SE.toFixed(6)});
 float s=1.; for(int i=0;i<6;i++){vec2 r=(w.xy-pj[i].xy)/vec2(.50,.40);float al=smoothstep(.35,.0,w.z-pj[i].z),lr=length(r);s*=(1.-.62*al*smoothstep(1.,.25,lr))*(1.-.50*al*smoothstep(.62,.12,lr));} c*=pow(s,.5); float ink=0.;
${NE?` vec4 g=texture(tG,u); float cd=D(u); bool pjv=g.r>.03&&g.r<.5&&cd<d+.06, fu=g.r>.97;
 if(!fu){ const vec2 K[8]=vec2[8](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1),vec2(.707,.707),vec2(-.707,-.707),vec2(-.707,.707),vec2(.707,-.707));
  vec2 e=px*k; if(pjv){vec2 q=vec2(4.*e.x,0.);if(dp(texture(tZ,u+q))<cd-.10&&dp(texture(tZ,u-q))<cd-.10)pjv=false;}   // rendijas entre tablas y telas: detras no se asoma nadie
  float sum=0.,dentro=0.,hh[8]; vec4 C=vec4(0.); vec2 m=px*.36;
  for(int i=0;i<8;i++){ vec2 p=u+K[i]*e*2.3; vec4 h=texture(tG,p); float hd=D(p); bool hv=h.r>.03&&h.r<.5&&hd<d+.06;
   if(pjv){ vec2 p1=u+K[i]*e*1.3; vec4 h1=texture(tG,p1); float d1=D(p1); bool v1=h1.r>.03&&h1.r<.5&&d1<d+.06; hh[i]=v1?d1:cd+9.; if(v1&&abs(h1.r-g.r)>.002&&d1>cd)dentro=.9; }
   else if(hv)sum+=texture(tC,p).a; }
  if(pjv){ for(int i=4;i<8;i++)C+=texture(tC,u+K[i]*m*1.41); C*=.25; c=C.rgb/max(C.a,.001);
   for(int i=0;i<8;i+=2){ if(hh[i]<cd+8.&&hh[i+1]<cd+8.)dentro=max(dentro,smoothstep(.09,.20,min(max(hh[i],hh[i+1])-cd,hh[i]+hh[i+1]-2.*cd))*.88); }
   ink=max(dentro,(1.-C.a)*.94); }
  else ink=smoothstep(.05,2.1,sum)*.94; }
 if(false)c=texture(tC,u).rgb;
 c=c*(1.-ink)+vec3(.03,.035,.055)*ink;
`:` vec4 g=texture(tG,u); float cd=D(u); bool pjv=g.r>.03&&g.r<.5&&cd<d+.06, fu=g.r>.97; if(pjv)c=texture(tC,u).rgb;
 if(!fu){ float se=0.; const vec2 K[8]=vec2[8](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1),vec2(.7,.7),vec2(-.7,.7),vec2(.7,-.7),vec2(-.7,-.7));
  for(int i=0;i<8;i++)for(int j=1;j<3;j++){vec2 p=u+K[i]*px*k*(float(j)*.95);vec4 h=texture(tG,p);float hd=D(p);bool hv=h.r>.03&&h.r<.5&&hd<d+.06; if(hv&&!pjv)se=max(se,j==1?1.:.75); if(pjv&&j==1){if(hv&&abs(h.r-g.r)>.002&&hd>cd)se=1.;else if(hv&&hd-cd>.30)se=max(se,.6);} }
  ink=se*.90; }
 c=c*(1.-ink)+vec3(.03,.035,.055)*ink;
`} vec2 v=(u-vec2(.5,.48))/vec2(.62,.66); float r=length(v); c*=clamp(1.12-.62*pow(max(r-.35,0.),1.35),.28,1.);
 vec2 f=sm*.0125; float n=texture(tN,f+vec2(t*.0016,0.)).r*.7+texture(tN,f*2.3-vec2(t*.0022,.3)).r*.3; float fg=clamp((n-.28)*1.9-.38,0.,1.)*clamp(r*1.25-.55,0.,1.)*.95; c=mix(c,vec3(.20,.29,.36),clamp(fg,0.,.8));
 if(fu)c=texture(tC,u).rgb;
 vec3 G=vec3(0.); for(int i=0;i<${NG};i++){vec2 y=sm-gl[i].xy;G+=exp(-dot(y,y)/(gl[i].z*gl[i].z))*gl[i].w*(gl[i].z<0.?vec3(.08,.42,.80):vec3(.95,.36,.10));}
 c=1.-(1.-clamp(c,0.,1.))*(1.-clamp(G,0.,.9)); o=vec4(c,1.);}`});
const PS=new T.Scene(),PC=new T.OrthographicCamera(-1,1,1,-1,0,1); PS.add(new T.Mesh(new T.PlaneGeometry(2,2),P)); PS.children[0].frustumCulled=false;
// ---------- colisiones (metros)
const cajas=[[-7.75,-1.0,4.1,20],[-20,-7.35,-.75,20],[-7.75,-5.55,.05,4.4],[-5.75,-5.4,-.05,4.4],[-1.5,-1.15,-.05,4.4],[-5.75,-4.05,-.12,.25],[-2.85,-1.15,-.12,.25],
 [-1.1,4.35,3.1,20],[3.65,4.4,1.65,3.4],[.2,2.5,1.85,3.4],[-.95,.2,1.9,2.7],[3.0,3.75,2.15,2.9],[-20,5.4,-7.0,-6.2],[8.75,60,-7.0,-6.2],[4.3,5.0,4.2,20],
 [-5.4,-4.35,1.95,4.2],[-4.1,-2.8,1.5,2.3],[-2.95,-1.5,3.55,4.2],[-2.35,-1.5,.5,1.1],[-20,-12.05,-60,20],[-13.6,-11.1,-8.0,-5.75],[-13.6,-11.1,-1.4,.85],[-13.6,-11.1,6.6,20],[-13.6,-11.1,-60,-41.6],[-20,60,7.1,20],[2.9,5.4,6.6,20],[8.6,11.1,6.6,20],[12.3,15.4,6.6,20],[15.0,60,-13.2,-6.6],[13.6,15.4,-14.2,-6.6],[13.6,15.2,-17.2,-14.2],[9.6,12.6,.9,1.15],[-9.7,-8.1,-1.05,-.85],[9.1,14.9,1.2,20],
 // plaza y taberna
 [6.1,7.9,-11.75,-11.25],[6.1,7.9,-16.7,-16.2],[3.8,4.3,-14.8,-13.2],[9.7,10.2,-14.8,-13.2],[2.3,3.7,-18.6,-18.25],[-10.3,-4.9,-9.4,-9.15],[-9.7,-5.5,-12.0,-9.95],
 [-11.4,-6.1,-15.2,-14.2],[-11.45,-11.05,-19.7,-14.4],[-11.4,-6.1,-19.75,-19.35],[-6.35,-6.0,-20.5,-19.3],[-6.3,-1.3,-14.65,-14.2],[-1.65,-1.2,-20.5,-14.4],[-6.3,-4.55,-20.55,-20.1],[-3.05,-1.2,-20.55,-20.1],
 [-10.7,-7.2,-17.1,-16.5],[-11.0,-6.6,-16.5,-15.1],[-4.75,-2.85,-15.3,-14.4],[-5.65,-4.35,-17.75,-16.25],[-3.05,-1.75,-17.75,-16.25],[-10.75,-9.45,-19.4,-18.0],[-8.45,-7.15,-19.4,-18.0],
 [-1.1,.4,-14.0,-12.9],[-12.6,-11.8,-20.7,-19.9],[-20,4.3,-26,-24.85],[9.8,60,-26,-24.75],[-9.0,-7.6,-12.1,-11.4],
 // casas
 ...[[-11.2,-6.4,-9.6],[-3.4,1.6,.45],[9.7,13.4,11]].flatMap(([a,b,d])=>[[a-.2,d-.6,-34.8,-34.35],[d+.6,b+.2,-34.8,-34.35],[a-.25,a+.22,-34.8,-30.2],[b-.22,b+.25,-34.8,-30.2],[a-.25,b+.25,-30.95,-30.2]]),
 [-10.95,-9.9,-32.8,-30.9],[-9.8,-8.95,-32.5,-30.9],[-8.8,-7.2,-31.45,-30.9],[-7.2,-6.5,-31.3,-30.9],[-8.05,-6.85,-33.3,-32.5],[-10.9,-10.25,-34.2,-33.7],
 [-3.1,-1.5,-31.45,-30.9],[.3,1.4,-32.75,-30.9],[-3.15,-2.05,-33.1,-32.3],[.95,1.4,-33.85,-33.35],
 [9.9,12.0,-31.3,-30.9],[12.1,13.2,-32.65,-30.9],[12.05,13.05,-33.7,-33.0],[12.4,13.2,-34.3,-33.8],
 [2.0,4.4,-31.8,-31.4],[-6.1,-3.8,-31.6,-31.2],[-6.0,-3.9,-33.8,-31.95],
 // cementerio y cripta
 [17.2,60,-27.8,-27.0],[17.3,17.7,-34.7,-27],[17.3,60,-39.1,-38.7],[17.15,17.85,-38.55,-37.8],[17.15,17.85,-35.35,-34.6],[28.7,34.3,-34.4,-30.2],[23.0,24.3,-31.8,-30.6],
 // muralla
 [-20,5.6,-60,-41.0],[8.4,60,-60,-41.0],[2.9,5.4,-60,-41.6],[8.6,11.1,-60,-41.6],[-2.45,-1.95,-40.1,-39.7],[-.05,.45,-40.1,-39.7],[-5.65,-4.75,-40.1,-39.6],[11.6,13.2,-40.6,-39.7],[-10.0,-9.2,-40.4,-39.6],
 // templo
 [16.1,19.9,-21.0,-19.95],[21.9,25.7,-21.0,-19.95],[16.1,16.65,-20.3,-13.5],[25.15,25.7,-20.3,-13.5],[16.1,25.7,-14.0,-13.2],[20.2,21.6,-15.3,-13.9],[17.1,18.0,-15.1,-13.9],[23.8,24.7,-15.1,-13.9],...[-19.25,-18.2,-17.15,-16.1].flatMap(y=>[[y<-19?17.55:16.95,19.45,y-.12,y+.2],[22.35,y<-19?24.25:24.85,y-.12,y+.2]]),
 // tienda
 [28.1,32.3,-20.6,-19.95],[33.5,35.1,-20.35,-19.95],[28.1,28.65,-20.3,-14.8],[34.55,35.1,-20.3,-14.8],[28.1,35.1,-15.25,-13.2],[28.4,32.0,-17.85,-17.2],[28.6,31.9,-15.75,-15.1],[28.6,30.25,-19.8,-19.15],[33.9,34.5,-19.9,-18.6],[25.7,28.2,-14.8,-13.2],[35.3,60,-17.0,-6.6],[35.4,36.05,-19.6,-19.0],[40.1,60,-60,-6.6],[39.1,60,-8.0,-5.75],[39.1,60,-.4,1.85],[39.1,60,-60,-41.6],
 // deposito
 [15.3,25.6,-.05,.25],[28.4,38.7,-.05,.25],[15.3,15.6,-.05,8.4],[38.4,38.7,-.05,8.4],[15.3,38.7,7.95,20],[14.0,15.4,7.5,20],[38.6,60,7.5,20],[40.1,60,-40,20],[24.75,25.35,-1.55,-.95],[28.65,29.25,-1.55,-.95],
 [25.75,28.25,6.4,8],[15.6,25.6,7.6,8],[28.4,38.4,7.6,8],[15.6,25.6,4.62,4.92],[28.4,38.4,4.62,4.92],[24.3,24.9,.5,1.0],[15.6,16.25,.2,2.7],[37.75,38.4,.2,2.7],[18.05,18.95,1.0,2.05],[35.05,35.95,1.0,2.05],[36.3,37.75,-1.0,-.5],
 ...[16.5,18.5,20.5,22.5,24.5,29.5,31.5,33.5,35.5,37.5].flatMap(x=>[[x-.5,x+.5,7.02,7.8],[x-.5,x+.5,3.97,4.8]]),...[17.5,19.5,21.5,23.5,25.5,28.5,30.5,32.5,34.5,36.5].flatMap(x=>[[x-.07,x+.07,6.5,7.7],[x-.07,x+.07,3.45,4.7]])];
const LAPIDAS=[[19.28,-28.19],[20.86,-28.36],[22.19,-28.31],[24.94,-28.35],[26.56,-28.28],[35.75,-28.29],[37.13,-28.29],[38.6,-28.38],[20.87,-30.25],[26.54,-30.18],[35.73,-30.27],[37.31,-30.16],[38.8,-30.3],[19.2,-32.18],[20.86,-32.19],[26.45,-32.08],[35.76,-32.13],[38.61,-32.21],[19.27,-33.96],[20.75,-34.0],[22.2,-33.99],[26.59,-33.9],[35.75,-34.07],[37.12,-33.96]];
const circ=[[1.35,.55,.42],[2.75,.75,.4],[-.55,-.35,.38],[-.05,-.1,.34],[-6.35,-.45,.38],[3.35,-1,.2],[10.4,-.3,.2],[5.4,-1.05,.45],[8.6,-1.05,.45],[9.75,.25,.42],[12.6,-.4,.5],[4.6,2.9,.4],[4.55,.55,.25],[7,-14,1.2],[11.1,-10.9,.85],[2.3,-10.6,.2],[12.35,-17.2,.2],[1.6,-20.4,.2],[-.42,-20.8,.2],[-.6,-15,.36],[-.55,-15.8,.33],[-.55,-19.6,.35],[-10.4,-11.4,.4],[4.5,5.75,.42],[9.5,5.75,.42],[-9.9,5.2,.5],[-10.9,3.4,.35],[-11.4,-.9,.3],[-11.3,-13.6,.33],[39.3,-13.4,.33],[39.5,5.4,.37],[12,6.3,.32],[-3.2,-11.6,.4],[13.6,-13.4,.6],[-11,-10.6,.36],[1,-12,.32],[12.9,-11.4,.36],[.9,-19.2,.27],[10.6,-20,.42],[2.6,-18.8,.2],[-6.2,-19.2,.12],[-6.2,-17.3,.12],[-6.2,-15.4,.12],[24.05,-1.35,.42],[29.95,-1.35,.42],[20.2,-1.15,.2],[34.2,-1.15,.2],[39.6,-1.15,.2],[16.4,-.55,.35],[17.1,-.6,.33],[39.2,1.2,.5],[39.6,2.6,.35],[14.9,-.9,.32],[18.55,-20.95,.42],[23.25,-20.95,.42],[15.55,-20.7,.2],[26.75,-20.75,.2],[38.6,-20.7,.2],[35.55,-20.55,.2],[19.55,-15.05,.17],[22.25,-15.05,.17],[17.15,-19.35,.17],[24.65,-19.35,.17],[34.1,-16.35,.28],[27.75,-19.6,.35],[27.7,-18.85,.33],[26.4,-18.6,.33],[27.5,-17,.4],[36.6,-19,.36],[39.9,-20.3,.28],[38.4,-17.4,.6],...LAPIDAS.map(([x,y])=>[x,y-.05,.33]),[-8.25,-32.95,.2],[-6.85,-33.55,.17],[-7.6,-33.6,.2],[-2.6,-33.35,.2],[-1.85,-32.7,.2],[-2.95,-34,.26],[10.45,-32.35,.5],[11.95,-33.3,.2],[4.25,-38.45,.42],[9.75,-38.45,.42],[3.4,-34.6,.2],[-5.3,-34.8,.2],[16.3,-34.6,.2],[29,-38.3,.2],[-12,-34.9,.2],[29.8,-34.65,.3],[33.2,-34.65,.3],[18.65,-30.6,.2],[36,-35.6,.22],[27.6,-34.9,.2],[2.15,-34,.35],[2.75,-33.85,.3],[9.25,-33.6,.38],[14.35,-33.9,.42],[-11.75,-33.9,.35],[3.9,-32.6,.35],[13.8,-40.1,.35],[-8,-39.8,.35],[-8.6,-40.1,.33],[3.4,-30.2,.4],[15.4,-31.3,.6],[16,-40.4,.5],[4.2,-32.9,.28],[15.2,-33.2,.33],[-4.6,-40.3,.33],[10.6,-39.9,.27]];
const RAD=.24;
const cajasC=[],circC=[],cajasD=[],circD=[],cajasE=[],circE=[],cajasF=[],circF=[],cajasG=[],circG=[],muros=x=>x>330?cajasG:x>257?cajasF:x>170?cajasE:x>110?cajasD:x>60?cajasC:cajas; const suelo=(x,y)=>{const B=x>257?META.puerto:META.bosque,g=B.abierto,r=g[Math.floor((B.f0-y)*4)];return r?r[Math.floor((x-B.u0)*4)]:'0'},tupido=(x,y)=>suelo(x,y)==='0'; function pared(x,y){ if(x>170&&x<330)for(const[a,b]of[[0,0],[.19,0],[-.19,0],[0,.19],[0,-.19]])if(suelo(x+a,y+b)!=='1')return true; for(const[a,b,c,d]of muros(x))if(x>a-RAD&&x<b+RAD&&y>c-RAD&&y<d+RAD)return true; for(const[a,b,r]of x>330?circG:x>257?circF:x>170?circE:x>110?circD:x>60?circC:circ)if(Math.hypot(x-a,y-b)<r+RAD)return true; return false; }
// asientos y cofres: que nadie los atraviese
const ASIENTOS=[[-10.15,-17.62,0.20],[-9.35,-17.62,0.20],[-8.55,-17.62,0.20],[-7.75,-17.62,0.20],[-8.25,-32.95,0.19],[-6.85,-33.55,0.19],[-7.60,-33.60,0.19],[-2.60,-33.35,0.19],[-1.85,-32.70,0.19],[11.95,-33.30,0.19],[-2.95,-34.00,0.20],[276.15,-12.45,0.19],[277.85,-12.45,0.19],[277.00,-13.13,0.19],[278.15,-11.30,0.19],[279.85,-11.30,0.19],[279.00,-11.98,0.19],[281.85,-12.70,0.19],[283.55,-12.70,0.19],[282.70,-13.38,0.19],[263.65,0.50,0.19],[264.50,-0.20,0.19],[296.15,0.50,0.19],[297.00,-0.20,0.19],[306.35,0.50,0.19],[307.20,-0.20,0.19]],COFRES=[[-10.86,-10.14,-34.17,-33.73],[0.69,1.41,-33.82,-33.38],[12.39,13.11,-34.27,-33.83],[261.39,262.11,-0.17,0.27],[295.94,296.66,-0.87,-0.43],[303.79,304.51,-0.52,-0.08]];
for(const q of ASIENTOS)(q[0]>257?circF:circ).push(q); for(const q of COFRES)(q[0]>257?cajasF:cajas).push(q);
function choca(x,y,yo){ if(pared(x,y)||CO.tapaMuro(x,y,yo))return true; for(const p of PJ)if(p!==yo&&p.g&&Math.hypot(x-p.x,y-p.y)<.55&&Math.hypot(x-p.x,y-p.y)<Math.hypot(yo.x-p.x,yo.y-p.y))return true; for(const p of NPCS)if(p.g&&Math.hypot(x-p.x,y-p.y)<.5&&Math.hypot(x-p.x,y-p.y)<Math.hypot(yo.x-p.x,yo.y-p.y))return true; for(const e of CO.ENEM)if(e!==yo&&e.vivo&&e.g&&!e.D.fijo){const d=Math.hypot(x-e.x,y-e.y);if(d<.36+e.D.r*.85&&d<Math.hypot(yo.x-e.x,yo.y-e.y))return true} return false; }
// ---------- jugadores
const PJ=[['Caballero','Caballero',20.9,-17.5,-1.57],['Paladin','Paladín',17.4,-21.45,-1.3],['MagoNuevo','Mago',24.4,-21.45,-1.8],['Druida','Druida',25.8,-21.4,-1.9]].map(([f,n,x,y,a],i)=>({f,n,x,y,a,i}));
let yo=PJ[0];
let listo=false,viajando=false; function elige(i){ if(listo&&(CO.estaMuerto()||yo===PJ[i]))return; yo=PJ[i]; if(listo)CO.cambia(); document.querySelectorAll('#pjs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i)); }
PJ.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.n;b.dataset.p=p.f;b.onclick=e=>{elige(i);b.blur()};$('pjs').append(b)}); elige(0);
const tec={},K={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName))return;if(K[e.code]){tec[e.code]=1;e.preventDefault()}const n=+e.key;if(n>=1&&n<=4)elige(n-1)});addEventListener('keyup',e=>delete tec[e.code]);addEventListener('blur',()=>{for(const k in tec)delete tec[k]});
let joy=null; const J=$('joy'),B=$('bola'),cv=$('c');
cv.addEventListener('pointerdown',e=>{if(joy)return;joy={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,t:performance.now(),q:0};cv.setPointerCapture(e.pointerId);J.style.left=e.clientX+'px';J.style.top=e.clientY+'px';J.hidden=false;B.style.transform=''});
cv.addEventListener('pointermove',e=>{if(!joy||joy.id!==e.pointerId)return;let x=e.clientX-joy.x,y=e.clientY-joy.y,l=Math.hypot(x,y),m=46;if(l>9)joy.q=1;if(!joy.q){x=y=0}if(l>m){x*=m/l;y*=m/l}joy.dx=x/m;joy.dy=-y/m;B.style.transform=`translate(${x}px,${y}px)`});
const sol=e=>{if(joy&&joy.id===e.pointerId){const q=joy;joy=null;J.hidden=true;if(listo&&e.type==='pointerup'&&!q.q&&performance.now()-q.t<450&&!ventana.abierta){const c=P.uniforms.cc.value;CO.toca(c.x+(e.clientX/innerWidth*2-1)*cam.right,c.y+(1-e.clientY/innerHeight*2)*cam.top)}}};cv.addEventListener('pointerup',sol);cv.addEventListener('pointercancel',sol);
// ---------- carga
const foco=new T.Vector2(yo.x,yo.y); let META,chis,luci;
const TL=new T.TextureLoader(),esp=[]; let hechas=0;
function TX(f,cerca){ let ok; esp.push(new Promise((a,b)=>{ok=a;setTimeout(()=>0,0);TX.b=b})); const no=TX.b; const t=TL.load(f+V,()=>{hechas++;$('b').style.width=Math.min(96,8+hechas*5)+'%';ok()},undefined,()=>no(new Error(f))); t.colorSpace=T.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=cerca?T.NearestFilter:T.LinearFilter; if(cerca===1)t.minFilter=t.magFilter=T.LinearFilter; return t; }
const pant=(x,y,z)=>[x-META.tgt[0],(y-META.tgt[1])*SE+(z-META.tgt[2])*CE];
// casas: rectangulos de interior y zona de la puerta
const CASAS=[{z:[[-5.6,-1.3,-.12,4.3]],p:[-4.2,-2.7,-.95,.5],l:0,i:1},{z:[[-6.2,-1.3,-20.5,-14.4],[-11.3,-6.1,-19.6,-14.9]],p:[-4.7,-2.9,-21.3,-19.8],l:2,i:3},{z:[[15.4,38.6,.0,8.2]],p:[25.6,28.4,-.95,.5]},{z:[[16.4,25.4,-20.2,-13.7]],p:[19.9,21.9,-21.35,-20]},{z:[[28.4,34.8,-20.2,-15]],p:[32.3,33.5,-20.95,-20]},{z:[[-11.2,-6.4,-34.6,-30.6]],p:[-10.2,-9,-35.35,-34.4]},{z:[[-3.4,1.6,-34.6,-30.6]],p:[-.15,1.05,-35.35,-34.4]},{z:[[9.7,13.4,-34.6,-30.6]],p:[10.4,11.6,-35.35,-34.4]}].map(c=>({...c,f:0}));
const GLOW=[],PASA=[],NEG=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);NEG.needsUpdate=true;
// zonas: solo viven en memoria las laminas cercanas a la camara
const BL={},COLA=[]; const baja=f=>BL[f]||(BL[f]=fetch(f+V).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}).catch(e=>{delete BL[f];throw e}));
// cada pieza trae sus 5 capas en un archivo; se decodifica fuera del hilo del juego y sube a la grafica una capa por cuadro
async function trae(m){ m.est=1; try{ const b=await baja(m.f),n=new Uint32Array(b.slice(0,20)),t=[];let o=20;
    for(let i=0;i<5;i++){ const c='mabkd'[i],bl=new Blob([new Uint8Array(b,o,n[i])],{type:c==='d'?'image/png':'image/webp'});o+=n[i]; const bm=await createImageBitmap(bl,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}); const x=new T.Texture(bm);x.flipY=false;x.colorSpace=T.NoColorSpace;x.generateMipmaps=false;x.minFilter=x.magFilter=c==='d'?T.NearestFilter:T.LinearFilter;x.needsUpdate=true;t.push([c,x]);
      await new Promise(ok=>COLA.push(()=>{R.initTexture(x);bm.close&&bm.close();ok()})); }
    for(const[c,x]of t)m.material.uniforms[c].value=x; m.est=2; }catch(e){m.est=0;m.rep=performance.now()+3000;throw e} }
function suelta(m){ for(const c of 'mabkd'){m.material.uniforms[c].value.dispose();m.material.uniforms[c].value=NEG} m.est=0; }
// ---------- mundo continuo: cada zona guarda sus propias coordenadas; al cruzar una puerta se pasa de unas a otras sin que se note
const zonaDe=x=>x>330?5:x>257?4:x>170?3:x>110?2:x>60?1:0;
const PASOS=[{a:0,b:3,ax:7,ay:-42.4,bx:190.1,by:8.9},{a:3,b:4,ax:247.1,ay:-9.4,bx:271.1,by:8.9}]; // a queda al norte de la muralla, b al sur
let VEC=null; // zona vecina a la vista: cuanto se le suma a una posicion de esta zona para tenerla en la otra
function vecina(){ const z=zonaDe(yo.x); VEC=null; let md=1e9; for(const p of PASOS){ const d=p.a===z?1:p.b===z?-1:0; if(!d)continue; const gx=d>0?p.ax:p.bx,gy=d>0?p.ay:p.by,dx=Math.abs(yo.x-gx),dy=Math.abs(yo.y-gy); if(dy>21||(z?dx>26:dx>50))continue; if(dx+dy<md){md=dx+dy;VEC={z:d>0?p.b:p.a,x:(p.bx-p.ax)*d,y:(p.by-p.ay)*d,sur:d>0}} } if(VEC){VEC.sy=VEC.y*SE;VEC.dz=-VEC.y*CE} }
function cruza(){ const z=zonaDe(yo.x); for(const p of PASOS){ const va=p.a===z&&Math.abs(yo.x-p.ax)<1.6&&yo.y<p.ay,vu=p.b===z&&Math.abs(yo.x-p.bx)<1.6&&yo.y>p.by+.2; if(!va&&!vu)continue; const d=va?1:-1,dx=(p.bx-p.ax)*d,dy=(p.by-p.ay)*d; yo.x+=dx;yo.y+=dy;foco.x+=dx;foco.y+=dy*SE;P.uniforms.cc.value.x+=dx;P.uniforms.cc.value.y+=dy*SE; if(yo.g)yo.g.position.set(yo.x,yo.y,.05); CO.suelto();CO.corre(dx,dy);puerta=null;vecina();return } }
const lejos=m=>{const c=P.uniforms.cc.value,r=m.r,v=VEC&&m.zo===VEC.z,x=c.x+(v?VEC.x:0),y=c.y+(v?VEC.sy:0);return Math.max(r[0]-x-cam.right,x-cam.right-r[2],r[1]-y-cam.top,y-cam.top-r[3])};
let suel=0;
function zonas(todo){ const e=[]; let v=0,mej=null,md=1e9,lej=null,ld=7.5; for(const m of FS.children){ const l=lejos(m); if(m.est===1)v++; else if(m.est===0){ if(l<4.5&&!(m.rep>performance.now())){ if(todo)e.push(trae(m)); else{const q=l+(m.int?.5:0);if(q<md){md=q;mej=m}} } } else if(l>ld){ld=l;lej=m} }
  if(todo)return e; if(mej&&v<(md<1.5?2:1))e.push(trae(mej)); if(lej)suelta(lej); return e; }
async function carga(){
  META=await(await fetch('mundo.json'+V)).json(); P.uniforms.tg.value.set(...META.tgt); const {WM,HM}=META,q=new T.PlaneGeometry(2,2);
  const lam=(n,r,int)=>META.T[n].map((t,i)=>{const m=new T.Mesh(q,matFondo({m:NEG,a:NEG,b:NEG,k:NEG,d:NEG},int,n>=41?-.55:n>=22&&n<28?-1.1:n>=18&&n<22?-.30:0,n===22||n===38?2:[18,37,39,40].includes(n))),w=r[2]-r[0],h=r[3]-r[1];m.frustumCulled=false;m.renderOrder=int?1:0;m.r=[r[0]+w*t[0],r[1]+h*t[1],r[0]+w*t[2],r[1]+h*t[3]];m.material.uniforms.R.value.set(...m.r);m.material.uniforms.bo.value.set(2/(t[4]+4),2/(t[5]+4));m.n=n;m.f='t'+n+'_'+i+'.bin';m.material.uniforms.z0.value=20-12*Math.round(-(r[1]+r[3])/2/HM);m.int=int;m.zo=n>=41?5:n>=18&&n<22||n>=35&&n!==38?3:n>=22&&n<=34||n===38?4:n===14||n===15?1:n===16||n===17?2:0;m.visible=false;m.est=0;FS.add(m);return m});
  const R0=(c,k)=>[WM*(c-.5),-HM/2-HM*k,WM*(c+.5),HM/2-HM*k],sub=(B,c,k)=>[(B[0]/META.W-.5+c)*WM,(B[1]/META.H-.5-k)*HM,(B[2]/META.W-.5+c)*WM,(B[3]/META.H-.5-k)*HM];
  lam(0,R0(0,0));lam(2,R0(0,1));lam(4,R0(1,0));lam(6,R0(1,1));CASAS[0].m=lam(1,sub(META.B[0],0,0),1);CASAS[1].m=lam(3,sub(META.B[1],0,1),1);CASAS[2].m=lam(5,sub(META.B[2],1,0),1);CASAS[3].m=lam(7,sub(META.B[3],1,1),1);CASAS[4].m=lam(8,sub(META.B[4],1,1),1);lam(9,R0(0,2));lam(10,R0(1,2));for(let i=0;i<3;i++)CASAS[5+i].m=lam(11+i,sub(META.B[5+i],0,2),1);lam(14,R0(3,0));lam(15,R0(3,1));cajasC.push(...META.cripta.cajas);circC.push(...META.cripta.circ);lam(16,R0(5,0));lam(17,R0(5,1));cajasD.push(...META.cripta2.cajas);circD.push(...META.cripta2.circ);lam(18,R0(7,0));lam(19,R0(8,0));lam(20,R0(7,1));lam(21,R0(8,1));lam(35,R0(9,0));lam(36,R0(9,1));lam(37,R0(7,-1));lam(39,R0(6,0));lam(40,R0(6,-1));lam(38,R0(10,-1));for(let i=0;i<4;i++)lam(41+i,R0(13+i%2,i>>1));cajasG.push(...META.alc.cajas);circG.push(...META.alc.circ);cajasE.push(...META.bosque.cajas);circE.push(...META.bosque.circ);const PU=META.puerto;for(let i=0;i<6;i++)lam(22+i,R0(10+i%2,i>>1));cajasF.push(...PU.cajas.filter(c=>c[2]!==8.05)); /* el paso de la puerta norte queda abierto */ circF.push(...PU.circ);for(const c of PU.casas)CASAS.push({k:c.k,n:c.n,z:[c.z],p:c.p,f:0,m:lam(c.t,c.r,1)});
  const p=META.P,L=(q,z,w,c,dy=0)=>LU.push({p:new T.Vector4(q[0],q[1]+dy,q[2]+z,w),c:new T.Vector3(...c)}),n1=[1,.42,.12],n2=[1,.55,.2],n3=[1,.58,.30];
  L(p.hogar,.5,9,n1,-.5);L(p.ant,.1,3,n1,-.2);L(p.farol,0,3.4,n2);L(p.vela,.6,3.6,n2);L([-3.45,2.2,2.05],0,4.2,n3);L(p.b1,.6,9,n1);L(p.b2,.6,9,n1);
  L(p.fog,1.0,13,n1);for(const k of['l1','l2','l3'])L(p[k],0,4.5,n2);for(const k of['t1','t2'])L(p[k],.1,3,n1,-.2);L(p.h2,.6,4,n1,-.4);L([-3.8,-17.2,2.4],0,4.6,n3);L([-8.8,-17.9,1.95],0,4.4,n3);
  L(p.db1,.6,9,n1);L(p.db2,.6,9,n1);for(const k of['l4','l5','l6'])L(p[k],0,4.5,n2);for(let i=0;i<6;i++)L(p['da'+i],0,3.4,n2,-.3);L(p.b5,.6,9,n1);L(p.b6,.6,9,n1);for(const k of['l7','l8','l9'])L(p[k],0,4.5,n2);L(p.t5,.1,3,n1,-.2);L(p.llama,.55,7.5,n1,-.1);L([18.5,-17.6,3],0,4.6,n3);L([23.3,-17.6,3],0,4.6,n3);L(p.c5,.14,2.4,n2);L([30.6,-17.3,2.3],0,3.6,n3);L([33.2,-18.3,2.35],0,4,n3);const az=[.25,.62,1];L(p.b7,.6,9,n1);L(p.b9,.6,9,n1);L(p.b10,.6,9,n1);L(p.b8,.6,9,n1);for(const k of['l10','l11','l12','l13','l14'])L(p[k],0,4.5,n2);for(const k of['eA','eB','eC'])L(p[k],.1,3,n1,-.2);L(p.k0,.4,3.4,n1);L(p.k1,.4,3.4,n1);L([31.5,-34.3,1.4],0,6,az);L([22.6,-33,5.2],0,6,az);L([37.3,-32.6,5.2],0,5,az);L(p.hA,.45,4,n1,-.3);L(p.hB,.45,4,n1,-.3);L([-9.7,-32.9,2.3],0,3.4,n3);L([-7.6,-33.2,2.3],0,3,n3);L([.2,-32.9,2.3],0,3.4,n3);L([-2,-33.2,2.3],0,3,n3);L([12.2,-32.9,2.3],0,3.2,n3);L([10.7,-33.2,2.3],0,3,n3);L([10.45,-32.35,1.2],0,1.8,[.3,1,.35]);for(const x of[19.5,27,34.5]){L([x,2.2,2.5],0,4.4,n3);L([x,5.6,2.55],0,4,n3)}
  {const CP=META.puerto.P;for(const k in CP){const q=CP[k];if(k==='luzfaro')L([q[0],q[1]-1,3],0,9,n2);else if(/^(b|db)\d$/.test(k))L(q,.6,9,n1);else if(/^l/.test(k))L(q,0,4.5,n2);else if(/^e.$/.test(k))L(q,.1,3,n1,-.2);else if(/^c./.test(k))L(q,.14,2.4,n2);else if(/^h.$/.test(k))L(q,.6,4,n1,-.4);else if(/^da/.test(k))L(q,0,3.4,n2,-.3)} for(const c of META.puerto.casas)for(const u of c.k==='D'?[.15,.32,.5,.68,.85]:[.3,.7])L([c.z[0]+(c.z[1]-c.z[0])*u,c.z[2]+(c.z[3]-c.z[2])*.45,2.3],0,4.6,n3);}
  const fri=[.16,.62,1],bra=[1,.34,.07]; for(const C of[META.cripta,META.cripta2,META.bosque,META.alc]){const CP=C.P; for(const k in CP){const q=CP[k],t=k[0];if(t==='t')L(q,.1,3.2,n1,-.2);else if(t==='b')L(q,.6,9,n1);else if(t==='v')L(q,.2,2.2,n2,-.1);else if(t==='z')L(q,.6,9,fri);else if(t==='m')L(q,.4,5,bra);else if(t==='l')L(q,0,4.5,n2);else if(t==='f')L(q,1.0,13,n1);else if(t==='h')L(q,.1,1.5,fri);else if(t==='n')L(q,0,2.6,fri)} for(const q of C.cri)L(q,.2,3.4,fri); L([C.runa[0],C.runa[1],.6],0,3,C===META.cripta2?bra:fri);}
  const C0=CASAS[0],C1=CASAS[1],F=(m,c,in_)=>{m.c=c;m.in_=in_;return m};
  fuego('hogar',p.hogar);fuego('b1',p.b1);fuego('b2',p.b2);F(fuego('ant',p.ant),C0,0);F(fuego('ant',p.vela,.4),C0,1);
  fuego('hogar',[p.fog[0],p.fog[1]-.2,p.fog[2]],1.12,47);F(fuego('ant',p.t1,1,30),C1,0);F(fuego('ant',p.t2,1,77),C1,0);F(fuego('b1',p.h2,.8,60),C1,1);fuego('b1',p.b7,1,60);fuego('b1',p.b9,1,41);fuego('b2',p.b10,1,99);fuego('b2',p.b8,1,9);['A','B','C'].forEach((k,i)=>{const c=CASAS[5+i];F(fuego('ant',p['e'+k],1,i*33),c,0);F(fuego('ant',p['c'+k],.4,i*21),c,1);F(fuego('b1',i<2?p['h'+k]:p.cal,i<2?.7:.42,i*44),c,1)});for(let i=0;i<3;i++)fuego('ant',p['g'+i],.4,i*37);for(let i=0;i<2;i++)fuego('b1',p['k'+i],.5,i*50);
  const C2=CASAS[2],C3=CASAS[3],C4=CASAS[4];fuego('b1',p.b5,1,15);fuego('b2',p.b6,1,70);F(fuego('ant',p.t5,1,51),C4,0);F(fuego('hogar',p.llama,.95,23),C3,1);for(let i=0;i<4;i++)F(fuego('ant',p['v'+i],.45,i*31),C3,1);F(fuego('ant',p.c5,.4,12),C4,1);
  fuego('b1',p.db1,1,33);fuego('b2',p.db2,1,88);for(let i=0;i<6;i++)F(fuego('ant',p['da'+i],.8,i*37),C2,1);
  ['c1','c2','c3','c4'].forEach((k,i)=>F(fuego('ant',p[k],.4,i*29),C1,1));
  const G=(k,z,r,w,y,c,in_)=>{const e=pant(...p[k]);GLOW.push({x:e[0],y:e[1]+z,r,w,y2:y,c,in_})};
  G('hogar',.1,1.44,.42,0);G('b1',.1,1.3,.42,1);G('b2',.1,1.3,.42,1);G('ant',.1,.69,.34,0,C0,0);G('farol',0,.72,.36,2);G('vela',.1,.8,.3,0,C0,1);
  G('fog',.35,2.0,.46,1);G('l1',0,.72,.36,2);G('l2',0,.72,.36,2);G('l3',0,.72,.36,2);G('t1',.1,.69,.34,0,C1,0);G('t2',.1,.69,.34,1,C1,0);G('h2',.15,1.0,.34,0,C1,1);for(const k of['c1','c2','c3','c4'])G(k,.08,.5,.24,2,C1,1);
  G('db1',.1,1.3,.42,1);G('db2',.1,1.3,.42,1);for(const k of['l4','l5','l6'])G(k,0,.72,.36,2);for(let i=0;i<6;i++)G('da'+i,.1,.62,.28,0,C2,1);
  G('b5',.1,1.3,.42,1);G('b6',.1,1.3,.42,1);for(const k of['l7','l8','l9'])G(k,0,.72,.36,2);G('t5',.1,.69,.34,0,C4,0);G('llama',.2,1.6,.44,1,C3,1);for(let i=0;i<4;i++)G('v'+i,.08,.5,.24,2,C3,1);G('c5',.08,.5,.24,2,C4,1);
  G('b7',.1,1.3,.42,1);G('b9',.1,1.3,.42,1);G('b10',.1,1.3,.42,1);G('b8',.1,1.3,.42,1);for(const k of['l10','l11','l12','l13','l14'])G(k,0,.72,.36,2);['A','B','C'].forEach((k,i)=>{const c=CASAS[5+i];G('e'+k,.1,.69,.34,0,c,0);G('c'+k,.08,.5,.24,2,c,1);G(i<2?'h'+k:'cal',.15,.9,.32,0,c,1)});for(let i=0;i<3;i++)G('g'+i,.06,.45,.22,2);for(let i=0;i<2;i++)G('k'+i,.15,.8,.32,0);
  {const CP=META.puerto.P,cp=k=>CASAS.find(c=>c.k===k),Gp=(e,z,r,w,y,c,in_)=>GLOW.push({x:e[0],y:e[1]+z,r,w,y2:y,c,in_});let i=0;for(const k in CP){const q=CP[k],e=pant(...q),d=i++*17%120;if(k==='luzfaro'){Gp(e,0,2.1,.62,1);Gp(e,0,.8,.5,1)}else if(/^(b|db)\d$/.test(k)){fuego(i%2?'b1':'b2',q,1,d);Gp(e,.1,1.3,.42,1)}else if(/^l/.test(k))Gp(e,0,.72,.36,2);else if(/^e.$/.test(k)){F(fuego('ant',q,1,d),cp(k[1]),0);Gp(e,.1,.69,.34,0,cp(k[1]),0)}else if(/^c./.test(k)){F(fuego('ant',q,.4,d),cp(k[1]),1);Gp(e,.08,.5,.24,2,cp(k[1]),1)}else if(/^h.$/.test(k)){F(fuego('b1',q,.7,d),cp(k[1]),1);Gp(e,.15,.9,.32,0,cp(k[1]),1)}else if(/^da/.test(k)){F(fuego('ant',q,1,d),cp('D'),1);Gp(e,.1,.69,.34,0,cp('D'),1)}}}
  for(const C of[META.cripta,META.cripta2,META.bosque,META.alc]){const CP=C.P;let i=0;for(const k in CP){const q=CP[k],t=k[0],e=pant(...q),cc='bz'.includes(t);i++;if(cc)fuego(i%2?'b1':'b2',q,1,i*17%120,t==='z'?1:0);else if(t==='t')fuego('ant',q,1,i*23%120);else if(t==='v')fuego('ant',q,.4,i*29%120);else if(t==='l'){GLOW.push({x:e[0],y:e[1],r:.72,w:.36,y2:2});continue}else if(t==='h'||t==='n'){GLOW.push({x:e[0],y:e[1],r:t==='h'?-.5:-.7,w:.24,y2:2});continue}else if(t==='f'){fuego('hogar',[q[0],q[1]-.2,q[2]],1.12,47);GLOW.push({x:e[0],y:e[1]+.35,r:2,w:.46,y2:1});continue}else if(t==='m'){GLOW.push({x:e[0],y:e[1],r:1.5,w:.20,y2:i%2});continue}else continue;GLOW.push({x:e[0],y:e[1]+.1,r:(cc?1.3:t==='t'?.69:.45)*(t==='z'?-1:1),w:cc?.42:t==='t'?.34:.2,y2:cc?1:t==='t'?0:2})}for(const q of C.cri){const e=pant(...q);GLOW.push({x:e[0],y:e[1],r:-.95,w:.26,y2:2})}const e=pant(...C.runa,.1);GLOW.push({x:e[0],y:e[1],r:C===META.cripta2?1.9:-1.9,w:.18,y2:2})}
  // chispas
  const F2=Object.entries(META.cripta2.P).filter(([k])=>k[0]==='m').map(([,q])=>q),n=208+F2.length*9,g=new T.BufferGeometry(),r=new Float32Array(n*4),z=new Float32Array(n*3);for(let i=0;i<n;i++){const s=[p.hogar,p.b1,p.b2,p.fog,p.fog,p.db1,p.db2,p.b5,p.b6,p.b7,p.b8,p.b9,p.b10][i%13],f2=i>=208?F2[(i-208)%F2.length]:0;z.set(f2?[f2[0]+(Math.random()-.5)*1.6,f2[1]+(Math.random()-.5)*1.1,.1]:[s[0],s[1]-.1,s[2]+.3],i*3);r.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4)}
  g.setAttribute('position',new T.BufferAttribute(z,3));g.setAttribute('r',new T.BufferAttribute(r,4));chis=new T.Points(g,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{t:U.t,k:P.uniforms.k},vertexShader:`attribute vec4 r;uniform float t,k;varying float a;void main(){float u=fract(t*(.25+r.x*.3)+r.y);vec3 p=position;p.x+=(r.z-.5)*.87+sin(u*7.+r.w*9.)*.21;p.z+=u*2.8;a=1.-u;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=(4.6-3.*u)*k;}`,fragmentShader:`varying float a;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(1.,.3+.3*a,.2*a,1.);}`}));chis.frustumCulled=false;
  {const B=META.bosque,N=150,p=new Float32Array(N*3),q=new Float32Array(N*4),g=new T.BufferGeometry();let n=0;for(let k=0;k<6000&&n<N;k++){const x=B.u0+Math.random()*54,y=B.f0-4-Math.random()*32;if(suelo(x,y)==='0'&&suelo(x+(Math.random()-.5)*3,y-Math.random()*2.4)==='0')continue;p.set([x,y,.4+Math.random()*1.5],n*3);q.set([Math.random(),Math.random(),Math.random(),Math.random()],n*4);n++}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('r',new T.BufferAttribute(q,4));
   luci=new T.Points(g,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{t:U.t,k:P.uniforms.k},vertexShader:`attribute vec4 r;uniform float t,k;varying float a;void main(){vec3 p=position;p.x+=sin(t*(.25+r.x*.3)+r.y*6.3)*.7;p.y+=cos(t*(.2+r.z*.3)+r.w*6.3)*.5;p.z+=sin(t*(.4+r.w*.4)+r.x*6.3)*.3;a=smoothstep(.15,.9,sin(t*(.7+r.z*.9)+r.y*6.3));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=(2.+3.5*a)*k;}`,fragmentShader:`varying float a;void main(){float r=length(gl_PointCoord-.5);if(r>.5||a<.02)discard;gl_FragColor=vec4(.85,1.,.42,1.)*a*smoothstep(.5,.12,r);}`,blending:T.AdditiveBlending}));luci.frustumCulled=false}
  const GL=new GLTFLoader(); let k=0;
  await Promise.all(esp);await Promise.all(PJ.map(async(q,i)=>{const d=await GL.loadAsync(q.f+'.glb'+V);await pincel(d,q.f);const g=new T.Group(),h=new T.Group();h.rotation.x=Math.PI/2;h.scale.setScalar(2.2);h.add(d.scene);g.add(h);
    d.scene.traverse(m=>{if(m.isMesh){const t=m.material.map;t.colorSpace=T.NoColorSpace;m.material=matPJ(t,(10+i*6)/255);m.frustumCulled=false}});
    q.mix=new T.AnimationMixer(d.scene);q.ac={};d.animations.forEach(a=>{a.tracks.forEach(t=>{if(/Hips\.position$/.test(t.name)){const v=t.values;for(let j=0;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]}
      // sin avance propio: el juego mueve al personaje
    }});q.ac[/walk/.test(a.name)?'walk':'idle']=q.mix.clipAction(a)});
    q.ac.idle.play();q.ac.idle.time=i*2.3;q.ac.walk.play();q.ac.walk.setEffectiveWeight(0);q.w=0;q.g=g;S.add(g);$('b').style.width='100%'}));
}
const v3=new T.Vector3(); let ant=performance.now(),fps=60,nf=0,tf=0,malo=0,dentro=false;
// metros por segundo que avanza el pie de apoyo en la animacion de caminar: asi los pasos van al ritmo del avance y no resbalan
const PASO=[1.22,1.22,1.11,1.26];
const cercaDe=q=>{const v=VEC&&zonaDe(q.x)===VEC.z;return Math.hypot(q.x-(v?VEC.x:0)-yo.x,q.y-(v?VEC.y:0)-yo.y)};
function paso(dt){
  let x=0,y=0; if(!ventana.abierta&&!tienda.abierta&&!mapa.abierto&&!MI.dia.abierta)for(const c in tec){x+=K[c][0];y+=K[c][1]} if(joy){x=joy.dx;y=joy.dy} if(CO.estaMuerto()||viajando){x=y=0} let l=Math.hypot(x,y); if(l>1){x/=l;y/=l;l=1} const ru=viajando?null:CO.rumbo(l>.12); if(ru){x=ru[0];y=ru[1];l=1}
  for(const p of PJ){ if(!p.g)continue; p.anda=0; const ox=p.x,oy=p.y,mv=p===yo&&l>.12; if(mv){const v=2.35*CO.ritmo(p)*dt; const nx=p.x+x*v,ny=p.y+y*v*1.12; let ok=0; if(!choca(nx,p.y,p)){p.x=nx;ok=1} if(!choca(p.x,ny,p)){p.y=ny;ok=1} p.anda=ok; const o=Math.atan2(y,x);let d=((o-p.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;p.a+=d*Math.min(1,dt*13);}
    p.w+=((mv&&(Math.hypot(p.x-ox,p.y-oy)>.25*dt)?1:0)-p.w)*Math.min(1,dt*11); p.ac.walk.setEffectiveWeight(p.w);p.ac.idle.setEffectiveWeight(1-p.w);if(mv&&dt>0){const q=Math.hypot(p.x-ox,p.y-oy)/dt/PASO[p.i];p.rp=(p.rp||q)+(Math.max(.55,q)-(p.rp||q))*Math.min(1,dt*14)} p.ac.walk.timeScale=p.rp||1; CO.suelta(p); p.mix.update(dt);
    const z=p.x>-5.5&&p.x<-1.4&&p.y>0&&p.y<4.2?.05:.05; p.g.position.set(p.x,p.y,z);p.g.rotation.z=p.a; CO.postura(p,dt); }
  if(!viajando)cruza(); vecina(); if(zonaDe(yo.x)===3||VEC&&VEC.z===3)CO.traeMonstruos(3);
  AL.pasoAlc(dt,zonaDe(yo.x)===5); vecinos(dt); CO.avanzaCombate(dt); const T6=[...PJ,...NPCS,...CO.ENEM].filter(p=>p.g&&p.g.visible&&(p.vivo!==false||p.ti<1.4)).sort((a,b)=>cercaDe(a)-cercaDe(b)); for(let i=0;i<6;i++)T6[i]?U.pj.value[i].set(T6[i].x-(VEC&&zonaDe(T6[i].x)===VEC.z?VEC.x:0),T6[i].y-(VEC&&zonaDe(T6[i].x)===VEC.z?VEC.y:0),.05,1):U.pj.value[i].set(99,99,0,1);
  for(const c of CASAS){const x=yo.x,y=yo.y,en=c.z.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3])||(x>c.p[0]&&x<c.p[1]&&y>c.p[2]&&y<c.p[3]);const ok=en&&c.m.every(m=>m.est===2||lejos(m)>.3);c.f+=((ok?1:0)-c.f)*Math.min(1,dt*7);if(!en&&c.f<.004)c.f=0;for(const m of c.m){m.visible=c.f>0&&m.est===2&&lejos(m)<=0;m.material.uniforms.f.value=c.f}}
  for(const m of fuegos)if(m.c)m.visible=m.in_?m.c.f>.5:m.c.f<.5;
}
// ---------- vecinos
let cerca=null,charla=null; const COLOR_ID=(10+PJ.length*6);
async function traeVecinos(){ const GL=new GLTFLoader(),HE={};
  for(const f of new Set(NPCS.map(n=>n.f))){ try{HE[f]=await GL.loadAsync(f+'.glb'+V);await pincel(HE[f],f)}catch(e){continue}
    const d=HE[f]; d.animations.forEach(a=>a.tracks.forEach(t=>{if(/Hips\.position$/.test(t.name)){const v=t.values;for(let j=0;j<v.length;j+=3){v[j]=v[0];v[j+2]=v[2]}}}));
    {const pi=/(Hips|UpLeg|Leg|Foot|ToeBase)\.(position|quaternion|scale)$/,q=d.animations.find(c=>c.name==='idle'),g=d.animations.find(c=>c.name==='greet_01');if(q&&g)g.tracks=g.tracks.filter(t=>!pi.test(t.name)).concat(q.tracks.filter(t=>pi.test(t.name)).map(t=>t.clone()))} // el saludo venia con pasos: solo se usa de la cintura para arriba
    d.scene.traverse(m=>{if(m.isMesh){m.material.map.colorSpace=T.NoColorSpace}});
    NPCS.forEach((p,i)=>{ if(p.f!==f)return; const esc=clone(d.scene),g=new T.Group(),h=new T.Group();h.rotation.x=Math.PI/2;h.scale.setScalar(2.2);h.add(esc);g.add(h); esc.traverse(m=>{if(m.isMesh){m.material=matPJ(m.material.map,(COLOR_ID+i*6)/255,p.f==='guardia'?.7:.3,p.ga||(p.f==='guardia'?1.5:1),0,p.ti);m.frustumCulled=false}});
      p.mix=new T.AnimationMixer(esc);p.ac={};for(const a of d.animations){p.ac[a.name]=p.mix.clipAction(a);p.ac[a.name].play().setEffectiveWeight(0)} p.act='idle';p.ac.idle.setEffectiveWeight(1);p.ac.idle.time=i*2.1;p.w={idle:1};p.x0=p.x;p.y0=p.y;p.a0=p.a;p.t=3+i*1.7;p.k=0;p.g=g;g.position.set(p.x,p.y,.05);g.rotation.z=p.a;
      esc.traverse(m=>{if(m.isMesh)COLA.push(()=>R.initTexture(m.material.uniforms.map.value))});p.et=document.createElement('div');p.et.className='et';p.et.innerHTML='<b></b><i></i>';p.et.firstChild.textContent=p.n;p.et.lastChild.textContent=p.o;p.et.hidden=true;$('ets').append(p.et);p.mk=document.createElement('div');p.mk.className='mk';p.mk.hidden=true;$('ets').append(p.mk); S.add(g); }); } }
const gira=(p,o,dt,v=7)=>{const d=((o-p.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;p.a+=d*Math.min(1,dt*v);return Math.abs(d)};
const gesto=(p,n)=>{const c=p.ac[n];if(!c)return;p.act=n;c.time=0;p.t=c.getClip().duration-.35};
function vecinos(dt){ cerca=null; let md=9; const cx=P.uniforms.cc.value.x,cy=P.uniforms.cc.value.y;
  for(const p of NPCS){ if(!p.g)continue; const [sx,sy]=pant(p.x,p.y,1),vz=VEC&&zonaDe(p.x)===VEC.z,v=Math.abs(sx-cx-(vz?VEC.x:0))<cam.right+1.6&&Math.abs(sy-cy-(vz?VEC.sy:0))<cam.top+2.2; p.g.visible=v; const dj=Math.hypot(yo.x-p.x,yo.y-p.y),en=dj<p.alc&&(p.casa===undefined||CASAS[p.casa].f>.5); if(en&&dj<md){md=dj;cerca=p}
    p.t-=dt; const hablo=charla&&charla.p===p; let anda=false;
    if(hablo||(en&&p.act!=='chop'&&dj<1.9&&!p.ruta)){ if(hablo)gira(p,Math.atan2(yo.y-p.y,yo.x-p.x),dt); }
    if(hablo){ p.meta=null; if(p.act==='walk')p.act='idle'; if(p.act!=='idle'&&p.t<=0){p.act='idle';p.t=99} }
    else if(p.meta){ const dx=p.meta[0]-p.x,dy=p.meta[1]-p.y,l=Math.hypot(dx,dy); if(l<.06){p.meta=null;p.act='idle';p.t=4+Math.random()*7}
      else if([...PJ].some(q=>q.g&&Math.hypot(q.x-p.x-dx/l*.45,q.y-p.y-dy/l*.45)<.62)||en&&dj<1.6)p.act='idle'; else{const s=Math.min(l,1.15*dt);p.x+=dx/l*s;p.y+=dy/l*s;gira(p,Math.atan2(dy,dx),dt);p.act='walk';anda=true} }
    else { if(p.t>98)p.t=2; if(p.act==='idle'||p.act==='walk')gira(p,p.a0,dt,5); if(p.t<=0){ if(p.act!=='idle'){p.act='idle';p.t=p.g0||5+Math.random()*7} else if(p.ruta&&Math.random()<.6){p.meta=p.ruta[p.k++%p.ruta.length]} else gesto(p,p.g1||p.gs) } }
    if(!v)continue; for(const n in p.ac){const w=p.w[n]||0,q=w+((p.act===n?1:0)-w)*Math.min(1,dt*7);p.w[n]=q;p.ac[n].setEffectiveWeight(q<.004?0:q)} p.ac.walk.timeScale=.81; p.mix.update(dt); p.g.position.set(p.x,p.y,.05);p.g.rotation.z=p.a; }
}
function letreros(){ const w=innerWidth,h=innerHeight,cx=P.uniforms.cc.value.x,cy=P.uniforms.cc.value.y; for(const p of NPCS){ if(!p.et)continue; const [sx,sy]=pant(p.x,p.y,2.42),v=p.g.visible&&zonaDe(p.x)===zonaDe(yo.x)&&(p.casa===undefined||CASAS[p.casa].f>.6)&&Math.hypot(yo.x-p.x,yo.y-p.y)<8&&!ventana.abierta&&!tienda.abierta; if(p.et.hidden===v)p.et.hidden=!v; {const k=p.g.visible&&zonaDe(p.x)===zonaDe(yo.x)&&!ventana.abierta&&!tienda.abierta&&!(charla&&charla.p===p)?MI.marca(p.n):null;if(p.mk.hidden===!!k)p.mk.hidden=!k;if(k){if(p.mk.textContent!==k[0])p.mk.textContent=k[0];if(p.mc!==k[1])p.mk.style.color=p.mc=k[1];p.mk.style.transform=`translate(-50%,-100%) translate(${((sx-cx)/cam.right*.5+.5)*w}px,${(.5-(sy-cy)/cam.top*.5)*h-(v?36:0)}px)`}} if(v)p.et.style.transform=`translate(-50%,-100%) translate(${((sx-cx)/cam.right*.5+.5)*w}px,${(.5-(sy-cy)/cam.top*.5)*h}px)`; } }
const abreCharla=p=>{const m=MI.de_(p.n);charla={p,i:0,m,L:!m?p.d:m.t==='fin'?[m.q.fin]:m.t==='nueva'?[m.q.ofr]:[m.q.vas,...p.d]}};
function linea(){ const {p,i,m,L}=charla,h=m&&i===0; $('hn').textContent=p.n;$('ho').textContent=p.o;$('ht').textContent=L[i];$('hq').hidden=!h;if(h)$('hq').innerHTML=`<h4>${m.t==='nueva'?'Misión: ':''}${m.q.n}</h4>`+MI.detalle(m.q,m.t);$('hno').hidden=!(h&&m.t==='nueva');$('hs').textContent=h&&m.t==='nueva'?'Aceptar':h&&m.t==='fin'?'Cobrar recompensa':i<L.length-1?'Siguiente':'Adiós';$('hv').hidden=!p.serv;$('hv').textContent=p.bt||''; }
function habla(p){ if(!p)return; abreCharla(p); for(const k in tec)delete tec[k]; linea();$('habla').hidden=false;$('pjs').hidden=true; gesto(p,p.h||p.gs); refresca(); }
function calla(){ if(!charla)return; const p=charla.p; charla=null;$('habla').hidden=true;$('pjs').hidden=false; if(p.act!=='idle')p.t=Math.min(p.t,.1);else p.t=3; refresca(); }
function sigue(){ if(!charla)return; const m=charla.i===0&&charla.m; if(m&&m.t==='nueva'){MI.acepta(m.q);calla();return} if(m&&m.t==='fin'){const e=MI.entrega(m.q);if(e){$('ht').textContent=e;return}const n=MI.de_(charla.p.n);if(n&&n.t!=='curso'){abreCharla(charla.p);linea()}else calla();return} if(++charla.i>=charla.L.length)calla(); else{linea();const p=charla.p;if((p.h||p.gs)==='agree'&&p.act==='idle')gesto(p,'agree')} }
$('hv').onclick=()=>{const q=charla&&charla.p.serv,nm=q&&charla.p.n;if(q){calla();tienda.abre(q,nm)}};$('hs').onclick=sigue;$('hno').onclick=calla;$('hx').onclick=calla; addEventListener('keydown',e=>{if(e.key==='Escape')calla()});
// casilleros: cada uno tiene su casilla
let cas=-1,lug='',ult='',puerta=null; const PUERTAS=()=>{const a=META.cripta.P,b=META.cripta2.P,c=META.bosque.P,pu=META.puerto.P,al=META.alc.P;return[...AL.valvulas(),{x:al.sal[0],y:al.sal[1]+.1,t:'Subir al puerto',a:[pu.reja[0],pu.reja[1]-.85,-1.57]},{x:pu.reja[0],y:pu.reja[1],...(llave('alcant')?{t:'Bajar a las alcantarillas',a:[al.sal[0],al.sal[1]-.55,-1.57]}:{t:'Mirar la reja',p:'reja',no:'Bajo la reja se oye agua... y algo que se arrastra. Está cerrada con candado.'})},{x:pu.faro[0],y:pu.faro[1],t:'Tocar la puerta del faro',p:'faro',no:'Nadie contesta. La luz del faro sigue girando sola.'},{x:pu.pasarela[0],y:pu.pasarela[1]-.0,t:'Subir al barco',no:'El Gaviota Negra todavía no zarpa. El capitán espera que pase la niebla.'},{x:31.5,y:-35.25,t:'Bajar a la cripta',a:[a.sal[0],a.sal[1]-.55,-1.57]},{x:a.sal[0],y:a.sal[1]+.1,t:'Subir al pueblo',a:[31.5,-36.1,-1.57]},{x:a.piso2[0],y:a.piso2[1]-.25,...(llave('piso2')?{t:'Bajar a las Fosas',a:[b.sal[0],b.sal[1]-.55,-1.57]}:{t:'Reja sellada',no:'La reja no se mueve. Vence al Guardián para abrirla.'})},{x:b.sal[0],y:b.sal[1]+.1,t:'Subir a la cripta',a:[a.piso2[0],a.piso2[1]-.9,-1.57]}]}; 
async function viaja(a){ if(viajando)return; viajando=true;if(a[0]>330)CO.traeMonstruos(4);else if(a[0]>257);else if(a[0]>170)CO.traeMonstruos(3);else if(a[0]>60)CO.traeMonstruos(2);CO.suelto();for(const k in tec)delete tec[k];joy=null;J.hidden=true; const v=$('velo');v.classList.add('ya');await new Promise(r=>setTimeout(r,320)); yo.x=a[0];yo.y=a[1];yo.a=a[2];camara(0);for(let i=0;i<70;i++)camara(.1); const t0=performance.now();zonas(true).forEach(e=>e.catch(()=>0)); while(performance.now()-t0<9000&&FS.children.some(m=>!m.int&&m.est!==2&&lejos(m)<0))await new Promise(r=>setTimeout(r,60)); await new Promise(r=>setTimeout(r,120));v.classList.remove('ya');viajando=false; } function refresca(){ const t=charla||ventana.abierta||tienda.abierta?'':cas>=0?'Abrir casillero '+(cas%20+1):puerta&&!CO.estaMuerto()?puerta.t:cerca?'Hablar con '+cerca.n:''; if(t!==ult){ult=t;$('usa').hidden=!t;if(t)$('usa').textContent=t} }
const puerto=()=>{const c=CASAS.find(c=>c.k&&c.f>.5);if(c)return 'Puerto Bruma · '+c.n+(c.k==='D'?' · zona segura':'');const u=yo.x-META.puerto.u0,f=META.puerto.f0-yo.y,h=(a,b,r)=>Math.hypot(u-a,f-b)<r;return 'Puerto Bruma'+(f<6&&u>10&&u<18?' · Puerta del bosque':h(49.6,46.4,4)?' · Faro':f>33?' · Muelles':h(14,22,4.6)?' · Plaza del Ancla':u<10&&f>17&&f<27?' · Astillero':f>26?' · Malecón':'')};
function lugares(){ let n=-1; [...META.P.lock,...META.puerto.lock].forEach(([x,y],i)=>{if(Math.abs(yo.x-x)<.62&&Math.abs(yo.y-y)<.72)n=i}); if(n!==cas){cas=n;ventana.cierra()} if(CO.estaMuerto())tienda.cierra(); puerta=viajando?null:PUERTAS().find(q=>Math.abs(yo.x-q.x)<1.0&&Math.abs(yo.y-q.y)<1.05)||null; if(charla&&Math.hypot(yo.x-charla.p.x,yo.y-charla.p.y)>charla.p.alc+.7)calla(); refresca();
  const cr=yo.x>17.5&&yo.y<-27&&yo.y>-39; const t=yo.x>330?CO.sala():yo.x>257?puerto():yo.x>60?CO.sala():CASAS[5].f>.5?'Casa de la familia':CASAS[6].f>.5?'Casa del cazador':CASAS[7].f>.5?'Casa de la herbolaria':cr&&Math.hypot(yo.x-31.5,yo.y+35.1)<1.6?'Entrada a la cripta':cr?'Cementerio':Math.hypot(yo.x-7,yo.y+41)<2?'Puerta sur':Math.hypot(yo.x-7,yo.y-6.6)<2?'Puerta norte · cerrada':CASAS[3].f>.5?'Templo · zona segura':CASAS[4].f>.5?'Tienda':CASAS[2].f>.5?'Depot · zona segura':CASAS[1].f>.5?'Taberna':CASAS[0].f>.5?'Casa del herrero':'Pueblo de las Cenizas'; if(t!==lug)$('lugar').textContent=lug=t; }
const abre=()=>{if(cas>=0){if(!ventana.abierta){for(const k in tec)delete tec[k];ventana.abre(cas%20+1)}}else if(charla)sigue();else if(puerta&&!CO.estaMuerto())puerta.f?puerta.f():puerta.no?(CO.aviso(puerta.no,3.5),puerta.p&&MI.toco(puerta.p)):viaja(puerta.a);else if(cerca)habla(cerca)}; $('usa').onclick=abre; addEventListener('keydown',e=>{if((e.code==='KeyE'||e.code==='Space')&&!CO.estaMuerto()&&(cas>=0||cerca||charla||puerta)&&!tienda.abierta&&!/BUTTON|INPUT/.test(document.activeElement.tagName)){e.preventDefault();ventana.abierta?ventana.cierra():abre()}});
const sua=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function camara(dt){ const hw=cam.right,hh=cam.top,W_=META.WM,H_=META.HM,z=zonaDe(yo.x),[a,b]=pant(yo.x,yo.y,.9);
  let x0=-W_/2,x1=W_*1.5,y0=-H_*2.5,y1=H_/2; if(z===1){x0=W_*2.5;x1=W_*3.5;y0=-H_*1.5}else if(z===2){x0=W_*4.5;x1=W_*5.5;y0=-H_*1.5}else if(z===5){x0=W_*12.5;x1=W_*14.5;y0=-H_*1.5}
  else if(z===0){y0-=9*sua(5.5,1.5,Math.abs(yo.x-7))*sua(-33,-39,yo.y)}
  else if(z===3){const e=sua(-10.5,-5.5,yo.y);x0=W_*6.5;x1=W_*(8.5+(yo.x>236?1:e));y0=-H_*1.5;y1+=9*sua(5.5,1.5,Math.abs(yo.x-190.1))*sua(-1,5,yo.y)}
  else{x0=W_*9.5;x1=W_*11.5;y1+=9*sua(5.5,1.5,Math.abs(yo.x-271.1))*sua(-1,5,yo.y);y0=-H_*2.5}
  const tx=x1-x0<hw*2?(x0+x1)/2:Math.max(x0+hw,Math.min(x1-hw,a)),ty=Math.max(y0+hh,Math.min(y1-hh,b+.3)); const s=dt?1-Math.exp(-dt*6):1; foco.x+=(tx-foco.x)*s;foco.y+=(ty-foco.y)*s;
  const ppm=innerHeight*dpr/(hh*2);let x=Math.round(foco.x*ppm)/ppm,y=Math.round(foco.y*ppm)/ppm; const sa=CO.sacude();if(sa){x+=sa[0];y+=sa[1]} P.uniforms.cc.value.set(x,y); const t=META.tgt; cam.position.set(t[0]+x,t[1]+y*SE-CE*34,t[2]+y*CE+SE*34);cam.updateMatrixWorld(); }
function pinta(ms){ luci.visible=zonaDe(yo.x)===3||!!(VEC&&VEC.z===3); U.t.value=ms/1000; const t=ms/5000*2*Math.PI; U.fl.value.set(1+.07*Math.sin(3*t)+.05*Math.sin(7*t+1),1+.08*Math.sin(4*t+2)+.05*Math.sin(9*t));
  const A=P.uniforms,F=U.fl.value,cx=A.cc.value.x,cy=A.cc.value.y,hw=cam.right,hh=cam.top; let n=0;
  for(const g of PASA)if(n<6)A.gl.value[n++].set(g.x,g.y,g.r,g.w*(1-g.t/g.d));
  const vx=VEC?VEC.x:0,vy=VEC?VEC.sy:0; for(const g0 of GLOW){const es=VEC&&zonaDe(g0.x)===VEC.z,g=es?{...g0,x:g0.x-vx,y:g0.y-vy}:g0;const w=g.w*(g.y2===0?F.x:g.y2===1?F.y:1)*(g.c?(g.in_?g.c.f:1-g.c.f):1); if(w<.01||Math.abs(g.x-cx)>hw+Math.abs(g.r)*2.2||Math.abs(g.y-cy)>hh+Math.abs(g.r)*2.2||n>=NG)continue; A.gl.value[n++].set(g.x,g.y,g.r,w);} while(n<NG)A.gl.value[n++].set(0,0,1,0);
  const zy=zonaDe(yo.x),cv_=A.cc.value,ints=FS.children.filter(m=>m.int&&m.visible); // primero la zona del norte y encima la del sur, que trae la muralla por fuera
  const capaZ=(z,v)=>{const ox=v?VEC.x:0,oy=v?VEC.sy:0;cv_.set(cx+ox,cy+oy);DZ.value=v?VEC.dz:0;for(const m of FS.children)m.visible=m.zo===z&&(m.int?ints.includes(m):m.est===2&&m.r[0]<cx+ox+hw&&m.r[2]>cx+ox-hw&&m.r[1]<cy+oy+hh&&m.r[3]>cy+oy-hh);R.render(FS,cam)};
  R.setRenderTarget(rf); if(VEC&&!VEC.sur)capaZ(VEC.z,1); capaZ(zy,0); if(VEC&&VEC.sur)capaZ(VEC.z,1); cv_.set(cx,cy);DZ.value=0; for(const m of ints)m.visible=true;
  if(COLA.length)COLA.shift()();
  LU.sort((u,v)=>cercaDe(u.p)-cercaDe(v.p)); for(let i=0;i<NL;i++){LP[i].copy(LU[i].p);LC[i].copy(LU[i].c)}
  R.setRenderTarget(rt);R.setClearColor(0x000000,0);R.clear();R.render(S,cam); const mv=d=>{cam.position.x+=VEC.x*d;cam.position.y+=VEC.y*d;cam.updateMatrixWorld()}; if(VEC){mv(1);R.render(S,cam);mv(-1)} R.setRenderTarget(null);R.render(PS,PC);R.render(chS,cam); if(VEC){mv(1);R.render(chS,cam);mv(-1)} }
const chS=new T.Scene();
function bucle(ms){ requestAnimationFrame(bucle); const dr=(ms-ant)/1000;ant=ms;const dt=Math.min(.05,Math.max(0,dr)); paso(dt);lugares();camara(dt);if(!(nf%4))for(const e of zonas())e.catch(()=>0);pinta(ms);letreros();mapaPaso(ms);MI.pasoMis(dt,lug);CO.letrerosCombate.dt=dt;CO.letrerosCombate();
  nf++;tf+=dr;if(tf>.5){fps=Math.round(nf/tf);$('fps').textContent=fps+' FPS';nf=tf=0; if(fps<42&&!document.hidden){if(++malo>4&&dpr>.8){dpr=Math.max(.8,dpr*.82);malo=0;talla()}}else malo=0;} }
addEventListener('resize',talla);
carga().then(async()=>{ chS.add(chis);chS.add(luci); CO.arranca({pincel,NE,PJ,NPCS,S,chS,matPJ,cam,cajas,muros,tupido,CASAS,OBJ,choca,pared,META,R,COLA,V,pant,zonaDe,get VEC(){return VEC},get yo(){return yo},cc:()=>P.uniforms.cc.value,luces:l=>{PASA.length=0;PASA.push(...l)},quieto(){mapa.cierra();MI.dia.cierra();for(const k in tec)delete tec[k];joy=null;J.hidden=true;calla();ventana.cierra();tienda.cierra()},salta(){camara(0);for(let i=0;i<60;i++)camara(.1)}}); AL.arrancaAlc({S,matPJ,cajas:cajasG,META,aviso:CO.aviso,sacudida:CO.sacudida,olvida:CO.olvida,toco:MI.toco}); MI.arrancaMis({get yo(){return yo},NPCS,aviso:CO.aviso,exp:CO.premia,libre:()=>listo&&!CO.estaMuerto()&&!ventana.abierta&&!tienda.abierta&&!mapa.abierto}); arrancaMapa({sal:META.alc.P.sal,get yo(){return yo},NPCS,V,pant,zonaDe,dpr:Math.min(2,devicePixelRatio||1),casas:()=>CASAS.filter(c=>c.k),libre:()=>listo&&!CO.estaMuerto()&&!ventana.abierta&&!tienda.abierta}); listo=true; talla();camara(0);for(let i=0;i<80;i++)camara(.1);
  const z=zonas(true),ti=setInterval(()=>{while(COLA.length)COLA.shift()()},30); try{await Promise.all(z)}finally{clearInterval(ti)}
  for(const x of new Set(fuegos.map(m=>m.material.uniforms.map.value)))R.initTexture(x); for(const q of PJ)q.g.traverse(m=>{if(m.isMesh)R.initTexture(m.material.uniforms.map.value)}); R.compile(S,cam);R.compile(chS,cam);
  traeVecinos().then(()=>CO.traeMonstruos());
  setTimeout(async()=>{for(const m of [...FS.children].sort((a,b)=>lejos(a)-lejos(b)))await baja(m.f).catch(()=>0)},1500);
  $('carga').classList.add('ya');setTimeout(()=>$('carga').remove(),500);
  if(Q.has('dbg'))window.G={AL,MI,mapa,mapaPaso,PASOS,zonaDe,get VEC(){return VEC},cruza,muros,pant,ASIENTOS,COFRES,tienda,CO,viaja,pared,META,vista:()=>{const c=P.uniforms.cc.value;return[c.x-cam.right,c.y-cam.top,c.x+cam.right,c.y+cam.top]},NPCS,habla,calla,sigue,letreros,traeVecinos,ventana,mueve,lugares,zonas,FS,ya:async()=>{G.esp();const z=zonas(true),t=setInterval(()=>{while(COLA.length)COLA.shift()()},10);await Promise.all(z);while(FS.children.some(m=>m.est===1))await new Promise(r=>setTimeout(r,50));clearInterval(t)},PJ,elige,paso,camara,pinta,choca,U,R,tec,get yo(){return yo},set dpr(v){dpr=v;talla()},esp:()=>{for(let i=0;i<90;i++){camara(.1)}}};else requestAnimationFrame(m=>{ant=m;bucle(m)});
}).catch(e=>{$('msg').textContent='No se pudo cargar. Recarga la página. ('+(e&&e.message||e)+')'});

// iPhone: sin acercar con doble toque ni con dos dedos, y sin lupa de texto
{ let ut=0,ux=0,uy=0; const no=e=>e.preventDefault(); for(const n of['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(n,no,{passive:false});
  document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
  document.addEventListener('touchend',e=>{ const t=e.changedTouches[0],a=e.timeStamp,seguido=a-ut<400&&Math.hypot(t.clientX-ux,t.clientY-uy)<60; ut=a;ux=t.clientX;uy=t.clientY; if(!seguido||!e.cancelable)return; e.preventDefault(); const q=e.target.closest&&e.target.closest('button'),en=document.elementFromPoint(t.clientX,t.clientY); if(q&&!q.disabled&&en&&q.contains(en))q.click(); },{passive:false}); }
