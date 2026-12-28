// luz por escalones y material de los personajes; lo usan el juego y la vista previa de la creacion
import * as T from 'three';
export const G2=typeof __VORT__!=='undefined'&&__VORT__&&!/[?&]g=0/.test(globalThis.location?location.search:'')&&(()=>{try{return localStorage.getItem('cenizas-graf')!=='0'}catch(e){return true}})(); // graficos nuevos; con ?g=0 o desde Ajustes se ven los ligeros
// cv: color de la luz de fondo; afuera es la luna (1,1,1), bajo tierra cada cueva trae la suya. cw: 1 bajo tierra
export const TONO=G2?`
uniform vec3 cv;uniform float cw;
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.90)*vec3(.86,.98,1.06)*1.04*cv;
  vec3 L=mo+a*1.85*fl.x+b*2.1*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.50))*11.; float f=floor(q); float r=clamp((q-f-.5)*1.7+.5,0.,1.);
  float s=.66*q/11.+.34*(f+r)/11.; s=mix(s,s*s*(3.-2.*s),.30); vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.24); o+=vec3(-.002,.001,.008)*(1.-smoothstep(0.,.12,l))*(1.-cw); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`:`
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.72)*vec3(.86,.97,1.)*.95;
  vec3 L=mo+a*1.7*fl.x+b*2.*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.55))*11.; float f=floor(q); float r=clamp((q-f-.5)*2.2+.5,0.,1.);
  float s=.45*q/11.+.55*(f+r)/11.; vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.12); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`;
// color por zonas: la plantilla dice que punto es de cada zona (nunca se decide por el color), y se conserva la sombra pintada
const TINTA=`float wg=0.,tw=0.;vec3 tc=vec3(1.);{ivec2 ZT=textureSize(zon,0);vec2 P=vu*vec2(ZT),fw=max(abs(dFdx(P)),abs(dFdy(P))),b=P-.5,f=smoothstep(.15,.85,fract(b));bool ce=max(fw.x,fw.y)<1.;int NT=ce?4:16;vec4 S=vec4(0.);vec3 U=vec3(0.);for(int i=0;i<16;i++){if(i>=NT)break;vec2 q=ce?vec2(i&1,i>>1):vec2(i&3,i>>2)/3.;float w=ce?mix(1.-f.x,f.x,q.x)*mix(1.-f.y,f.y,q.y):.0625;vec3 z=texelFetch(zon,ivec2(clamp(ce?floor(b)+q:P+(q-.5)*fw*.85,vec2(0.),vec2(ZT-1))),0).rgb;int n=int(z.r*7.97+.5);if(n<1)continue;vec4 C=zc[n-1];float k=z.g*1.992;vec3 c=C.rgb*min(k,1.)*mix(vec3(.80,.86,1.10),vec3(1.),smoothstep(.15,.95,k));c+=(vec3(1.)-c)*clamp((k-1.)*.60,0.,.50);w*=1.-z.b;S+=vec4(c*C.a,C.a)*w;U+=C.rgb*C.a*w;if(n==int(zb+.5))wg+=w;}tx=tx*(1.-S.a)+S.rgb;tw=S.a;if(S.a>.01)tc=U/S.a;}`; // zon: R = numero de la pieza (exacto, no se mezcla), G = sombreado limpio
const LISO=new T.DataTexture(new Uint8Array([128,128,158,255]),1,1);LISO.needsUpdate=true; // sin mapa de relieve
export const creaMat=({U,LP,LC,NL,NE})=>(map,id,bo=1,ga=1,br=0,ti=[1,1,1],tj=null)=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...(G2?{cv:{value:new T.Vector3(1,1,1)},cw:{value:0},nor:{value:map&&map.userData&&map.userData.nor||LISO},kn:{value:map&&map.userData&&map.userData.nor?1:0}}:{}),ojo:{value:new T.Vector3(0,-.656,.755)},...U,...(tj?{zon:{value:tj.zon},zc:{value:tj.zc},zb:{value:tj.zb||0}}:{}),map:{value:map},id:{value:id},bo:{value:bo},ga:{value:ga},br:{value:br},ti:{value:new T.Vector3(...ti)},lp:{value:LP},lc:{value:LC}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
out vec2 vu;out vec3 vn,vw;${G2?'in vec4 dt;out vec4 vd;':''}
void main(){ vu=uv; ${G2?'vd=dt;':''}vec3 objectNormal=normal; vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vn=normalize(mat3(modelMatrix)*objectNormal); vec4 w=modelMatrix*vec4(transformed,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 vu;in vec3 vn,vw;uniform sampler2D map;uniform float id,bo,ga,br;uniform vec3 ojo;uniform vec3 ti;uniform vec2 fl;${G2?'uniform sampler2D nor;uniform float kn;in vec4 vd;float hz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);\n#define HH(o) fract(sin(dot(i+o,vec3(127.1,311.7,74.7)))*43758.5453)\nreturn mix(mix(mix(HH(vec3(0.)),HH(vec3(1.,0.,0.)),f.x),mix(HH(vec3(0.,1.,0.)),HH(vec3(1.,1.,0.)),f.x),f.y),mix(mix(HH(vec3(0.,0.,1.)),HH(vec3(1.,0.,1.)),f.x),mix(HH(vec3(0.,1.,1.)),HH(vec3(1.)),f.x),f.y),f.z);}':''}${tj?'uniform sampler2D zon;uniform vec4 zc[6];uniform float zb,t;':''}uniform vec4 lp[${NL}];uniform vec3 lc[${NL}];
${TONO}
${G2?`void main(){ vec3 tx=texture(map,vu,-.35).rgb;${tj?TINTA:''}vec3 a=pow(tx,vec3(2.35))*ti;float qe=br*smoothstep(.34,.62,tx.r-tx.b*1.15)*smoothstep(.10,.24,tx.g);float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.22))*.86*ga; if(kn>.5)a=a*mix(1.12,.74,smoothstep(.12,.50,ag))+(a/(ag+.02)*.5+.5)*.020*smoothstep(.0,.05,ag);
 vec3 n=normalize(vn+vec3(1e-4)),V=ojo; float lu=dot(tx,vec3(.30,.59,.11)),mx=max(tx.r,max(tx.g,tx.b)),sa=(mx-min(tx.r,min(tx.g,tx.b)))/max(mx,.02);
 // relieve tallado del modelo original: normales, rincones y filos
 vec3 q3=texture(nor,vu).rgb;float hu=1.,filo=0.; if(kn>.5){vec3 dx=dFdx(vw),dy=dFdy(vw);vec2 a1=dFdx(vu),a2=dFdy(vu);vec3 s1=cross(dy,n),s2=cross(n,dx),X=s1*a1.x+s2*a2.x,Y=s1*a1.y+s2*a2.y;float dd=max(dot(X,X),dot(Y,Y));if(dd>1e-14){float iv=inversesqrt(dd);vec2 z=(q3.rg*2.-1.)*1.25;z*=min(1.,.95/max(length(z),1e-4));n=normalize((X*z.x+Y*z.y)*iv+n*sqrt(1.-dot(z,z)));}hu=clamp(q3.b/.62,0.,1.);filo=clamp((q3.b-.64)/.36,0.,1.);a*=mix(vec3(.30,.24,.34),vec3(1.),hu);a+=(a*.9+.012)*filo;}
 // armas y objetos hechos con piezas: de que material es cada una
 float ar=0.,arg=0.; if(vd.w>.5){ float q=floor(vd.w+.05),fi=(vd.w-q)*2.5; vec3 p=vd.xyz; float g1=hz(p*vec3(9.,26.,26.)),g2=hz(p*17.+5.);
  if(q<1.5){ float ra=hz(p*vec3(5.,70.,70.)); a*=.54+.40*g2+.30*(ra-.5); a+=(a*1.2+.05)*fi*(.45+.55*g2); ar=1.; lu=dot(pow(max(a,vec3(0.)),vec3(.43)),vec3(.30,.59,.11))/.94; }
  else if(q<2.5){ float ve=hz(p*vec3(3.,55.,55.)+g1*1.5); a*=.55+.75*ve*(.6+.5*g1); a+=a*.7*fi; }
  else if(q<3.5){ a*=.55+.38*g2+.28*hz(p*62.); a+=a*.4*fi; }
  else if(q<4.5){ a*=.62+.62*g2; a+=a*.55*fi; }
  else { arg=1.; } }
 // y el que sale del dibujo de la textura
 {vec3 dx=dFdx(vw),dy=dFdy(vw),r1=cross(dy,n),r2=cross(n,dx);float dt=dot(dx,r1);vec3 g=sign(dt)*(dFdx(lu)*r1+dFdy(lu)*r2);n=normalize(abs(dt)*n-g*.045);}
 float me=smoothstep(.34,.12,sa)*smoothstep(.16,.42,lu);if(vd.w>.5)me=ar;float br_=mix(14.,mix(46.,34.,ar),me),up=n.z*.5+.5; vec3 LU=normalize(vec3(-.46,-.30,.83)),TR=normalize(vec3(.62,.70,.36));
 float k0=dot(n,LU),kl=smoothstep(-.05,.62,k0),fr=pow(clamp(1.-dot(n,V),0.,1.),3.),oc=mix(.62,1.,smoothstep(-.55,.35,n.z))*mix(1.,hu,.6);
 vec3 m=a*(vec3(.125,.160,.240)*(.45+.95*up)*oc+vec3(.44,.52,.66)*kl); m+=mix(a*1.5,vec3(.55,.66,.85)*(lu+.15),.55)*pow(max(0.,dot(n,normalize(LU+V))),br_)*(.10+.85*me)*kl; m+=vec3(.16,.27,.46)*(.18+lu)*fr*smoothstep(-.2,.7,dot(n,TR)+.35*n.z)*bo*mix(1.5,2.1,kn);
 vec3 fa=vec3(0.),fb=vec3(0.),sp=vec3(0.); for(int i=0;i<${NL};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);vec3 D=d/r;float at=lp[i].w*.6/(1.+r*r*1.1),k=smoothstep(-.35,.95,dot(n,D))*1.05*at;fa+=lc[i]*k;sp+=lc[i]*at*(pow(max(0.,dot(n,normalize(D+V))),br_)*(.25+1.5*me)+fr*max(0.,dot(n,D)+.25)*.55)*(.12+lu);}
 vec3 rim=vec3(0.); ${tj?'rim=tc/max(.25,max(tc.r,max(tc.g,tc.b)))*.045*fr*tw;':''} if(arg>.5){float f=clamp(dot(n,V),0.,1.);m=a*(.55+1.5*f*f*f)+vec3(.5)*pow(f,14.)*.6;fa*=.25;} o0=vec4(mix(tono(m+rim,a*fa+sp*.50,a*fb),vec3(1.,.30+.55*tx.g,.10),qe*(.72+.28*fl.x)),1.);`:`void main(){ vec3 tx=texture(map,vu,${NE?'.2':'.9'}).rgb;${tj?TINTA:''}vec3 a=pow(tx,vec3(2.45))*ti;float qe=br*smoothstep(.34,.62,tx.r-tx.b*1.15)*smoothstep(.10,.24,tx.g);float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.12))*.76*ga; vec3 n=normalize(vn+vec3(1e-4));${NE?'{float lu=dot(n,normalize(vec3(-.40,-.45,.79)));a*=mix(.62,1.10,smoothstep(.30,.46,lu));}':''} float up=n.z*.5+.5; vec3 m=a*(vec3(.12,.19,.30)*(.55+.9*up)+vec3(.16,.23,.36)*max(0.,dot(n,normalize(vec3(-.40,-.45,.79)))));
 vec3 fa=vec3(0.),fb=vec3(0.); for(int i=0;i<${NL};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);float k=max(0.,dot(n,d/r)*.75+.25)/(1.+r*r*1.1)*lp[i].w*.6;fa+=lc[i]*k;}
 vec3 rim=bo*vec3(.05,.08,.13)*pow(clamp(1.-dot(n,vec3(0.,-.656,.755)),0.,1.),2.5); ${tj?'rim=mix(rim,dot(rim,vec3(.33))*1.15*tc/max(.25,max(tc.r,max(tc.g,tc.b))),tw*.85);':''} o0=vec4(mix(tono(m+rim,a*fa,a*fb),vec3(1.,.30+.55*tx.g,.10),qe*(.72+.28*fl.x)),1.);`}${tj?'if(wg>0.){float la=.5+.5*sin(t*2.7+vw.z*4.5+vw.x*1.7),ch=.5+.5*sin(t*7.3-vw.z*9.);vec3 lz=tx/max(.25,max(tx.r,max(tx.g,tx.b)));o0.rgb=mix(o0.rgb,min(vec3(1.),lz*(.62+.38*dot(tx,vec3(.34)))*(.86+.30*la+.10*ch)+pow(la,3.)*.10),wg*.90);}':''}o1=vec4(id,.5,.5,.5);}`});
