// luz por escalones y material de los personajes; lo usan el juego y la vista previa de la creacion
import * as T from 'three';
export const TONO=`
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.72)*vec3(.86,.97,1.)*.95;
  vec3 L=mo+a*1.7*fl.x+b*2.*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.55))*11.; float f=floor(q); float r=clamp((q-f-.5)*2.2+.5,0.,1.);
  float s=.45*q/11.+.55*(f+r)/11.; vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.12); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`;
// color por zonas: la plantilla dice que punto es de cada zona (nunca se decide por el color), y se conserva la sombra pintada
const TINTA=`float wg=0.,tw=0.;vec3 tc=vec3(1.);{vec2 P=vu*1024.,fw=max(abs(dFdx(P)),abs(dFdy(P))),b=P-.5,f=smoothstep(.15,.85,fract(b));bool ce=max(fw.x,fw.y)<1.;vec4 S=vec4(0.);vec3 U=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1);float w=ce?mix(1.-f.x,f.x,q.x)*mix(1.-f.y,f.y,q.y):.25;vec3 z=texelFetch(zon,ivec2(clamp(ce?floor(b)+q:P+(q-.5)*fw*.5,vec2(0.),vec2(1023.))),0).rgb;int n=int(z.r*7.97+.5);if(n<1)continue;vec4 C=zc[n-1];float k=z.g*1.992;vec3 c=C.rgb*min(k,1.)*mix(vec3(.80,.86,1.10),vec3(1.),smoothstep(.15,.95,k));c+=(vec3(1.)-c)*clamp((k-1.)*.60,0.,.50);w*=1.-z.b;S+=vec4(c*C.a,C.a)*w;U+=C.rgb*C.a*w;if(n==4)wg+=w;}tx=tx*(1.-S.a)+S.rgb;tw=S.a;if(S.a>.01)tc=U/S.a;wg*=zb;}`; // zon: R = numero de la pieza (exacto, no se mezcla), G = sombreado limpio
// desde donde se mira: la vista de siempre es fija; en 3ra persona sigue a la camara
export const OJO={value:new T.Vector3(0,-.656,.755)};
export const creaMat=({U,LP,LC,NL,NE})=>(map,id,bo=1,ga=1,br=0,ti=[1,1,1],tj=null)=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{ojo:OJO,...U,...(tj?{zon:{value:tj.zon},zc:{value:tj.zc},zb:{value:tj.zb||0}}:{}),map:{value:map},id:{value:id},bo:{value:bo},ga:{value:ga},br:{value:br},ti:{value:new T.Vector3(...ti)},lp:{value:LP},lc:{value:LC}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
out vec2 vu;out vec3 vn,vw;
void main(){ vu=uv; vec3 objectNormal=normal; vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vn=normalize(mat3(modelMatrix)*objectNormal); vec4 w=modelMatrix*vec4(transformed,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 vu;in vec3 vn,vw;uniform sampler2D map;uniform float id,bo,ga,br;uniform vec3 ojo;uniform vec3 ti;uniform vec2 fl;${tj?'uniform sampler2D zon;uniform vec4 zc[6];uniform float zb,t;':''}uniform vec4 lp[${NL}];uniform vec3 lc[${NL}];
${TONO}
void main(){ vec3 tx=texture(map,vu,${NE?'.2':'.9'}).rgb;${tj?TINTA:''}vec3 a=pow(tx,vec3(2.45))*ti;float qe=br*smoothstep(.34,.62,tx.r-tx.b*1.15)*smoothstep(.10,.24,tx.g);float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.12))*.76*ga; vec3 n=normalize(vn+vec3(1e-4));${NE?'{float lu=dot(n,normalize(vec3(-.40,-.45,.79)));a*=mix(.62,1.10,smoothstep(.30,.46,lu));}':''} float up=n.z*.5+.5; vec3 m=a*(vec3(.12,.19,.30)*(.55+.9*up)+vec3(.16,.23,.36)*max(0.,dot(n,normalize(vec3(-.40,-.45,.79)))));
 vec3 fa=vec3(0.),fb=vec3(0.); for(int i=0;i<${NL};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);float k=max(0.,dot(n,d/r)*.75+.25)/(1.+r*r*1.1)*lp[i].w*.6;fa+=lc[i]*k;}
 vec3 rim=bo*vec3(.05,.08,.13)*pow(clamp(1.-dot(n,ojo),0.,1.),2.5); ${tj?'rim=mix(rim,dot(rim,vec3(.33))*1.15*tc/max(.25,max(tc.r,max(tc.g,tc.b))),tw*.85);':''} o0=vec4(mix(tono(m+rim,a*fa,a*fb),vec3(1.,.30+.55*tx.g,.10),qe*(.72+.28*fl.x)),1.);${tj?'if(wg>0.){float la=.5+.5*sin(t*2.7+vw.z*4.5+vw.x*1.7),ch=.5+.5*sin(t*7.3-vw.z*9.);vec3 lz=tx/max(.25,max(tx.r,max(tx.g,tx.b)));o0.rgb=mix(o0.rgb,min(vec3(1.),lz*(.62+.38*dot(tx,vec3(.34)))*(.86+.30*la+.10*ch)+pow(la,3.)*.10),wg*.90);}':''}o1=vec4(id,.5,.5,.5);}`});
