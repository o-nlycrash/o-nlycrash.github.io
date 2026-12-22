// Efectos de combate: una sola llamada de dibujo con cuadros de cara a la camara.
import * as T from 'three';
const N=220;
export const F={CHISPA:0,ANILLO:1,TAJO:2,FUEGO:3,VIROTE:4,HIELO:5,DESTELLO:6,COLUMNA:7,MARCO:8,HUMO:9,CRUZ:10,COPO:11};
const vivos=[],yaCuadro=[];
const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)); g.setIndex([0,1,2,0,2,3]);
const aP=new T.InstancedBufferAttribute(new Float32Array(N*3),3),aS=new T.InstancedBufferAttribute(new Float32Array(N*4),4),aC=new T.InstancedBufferAttribute(new Float32Array(N*4),4);
for(const a of[aP,aS,aC])a.setUsage(T.DynamicDrawUsage); g.setAttribute('aP',aP);g.setAttribute('aS',aS);g.setAttribute('aC',aC); g.instanceCount=0;
const mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{t:{value:0}},
vertexShader:`attribute vec3 aP;attribute vec4 aS,aC;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy;c=aC;k=aS.w;float a=aS.z,s=sin(a),o=cos(a);vec2 d=position.xy*aS.xy*.5;d=vec2(d.x*o-d.y*s,d.x*s+d.y*o);vec4 v=viewMatrix*vec4(aP,1.);v.xy+=d;gl_Position=projectionMatrix*v;}`,
// salida: rgb ya multiplicado; alfa bajo = suma luz, alfa alto = tapa
fragmentShader:`precision highp float;varying vec2 q;varying vec4 c;varying float k;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ float r=length(q),u=c.a,A=atan(q.y,q.x); vec3 C=c.rgb,o=vec3(0.); float a=0.; int m=int(k+.5);
 if(m==0){ float f=step(r,1.-u*.5); o=mix(C,vec3(1.),step(r,.45)*.75)*f*(1.-u); a=f*(1.-u)*.75; }
 else if(m==1){ float w=.13*(1.-u*.6); float f=smoothstep(1.,.96,r)*smoothstep(1.-w-.06,1.-w,r); o=C*f*(1.-u*u); a=f*.35*(1.-u); }
 else if(m==2){ // barrido en media luna
   float ar=(A+2.2)/4.4, ca=u*1.55; float w=smoothstep(ca,ca-.10,ar)*smoothstep(ca-.75,ca,ar)*step(0.,ar)*step(ar,1.); float R=smoothstep(1.,.95,r)*smoothstep(.98-.48*w,1.-.42*w,r); float f=w*R; o=mix(C,vec3(1.),smoothstep(.80,.92,r)*.85)*f; a=f*.55; }
 else if(m==3){ // llama viva
   float n=ns(q*2.6+vec2(-t*9.,t*2.)); vec2 p=q; p.x=p.x*.72+.18; float d=length(p*vec2(1.,1.25+max(0.,-q.x)*.8))+(n-.5)*.55*smoothstep(.5,-1.,q.x); float e=step(d,.62); o=mix(vec3(.85,.16,.03),vec3(1.,.50,.08),step(d,.48));o=mix(o,vec3(1.,.86,.35),step(d,.33));o=mix(o,vec3(1.,1.,.85),step(d,.17)); o*=e; a=e; float gl=exp(-r*r*4.)*.5; o+=vec3(1.,.35,.08)*gl*(1.-e)*smoothstep(1.,.7,r); }
 else if(m==4){ float y=abs(q.y),x=q.x; float cu=step(y,.16)*step(-.75,x)*step(x,.62); float pt=step(y,.42*(1.-(x-.5)/.5))*step(.5,x); float pl=step(y,.5*(1.-abs(x+.72)/.2))*step(-.92,x)*step(x,-.52); float f=max(max(cu,pt),pl); float b=max(max(step(y,.34)*step(-.8,x)*step(x,.62),step(y,.62*(1.-(x-.44)/.56))*step(.44,x)),step(y,.75*(1.-abs(x+.72)/.27))); o=mix(vec3(.03,.035,.055),mix(C,vec3(.95,.97,1.),pt),f)*max(b,f); a=max(b,f); }
 else if(m==5){ float d=abs(q.y)*1.0+abs(q.x)*.95; float w=abs(q.y)/max(.001,(1.-abs(q.x+.2))); float f=step(d,.80),b=step(d,.98); vec3 z=mix(C,vec3(.92,.99,1.),step(q.y,.02)*.65); z=mix(z,C*.62,step(.0,q.y)*step(.42,abs(q.y)/max(.05,.80-abs(q.x)*.95))); o=mix(vec3(.05,.10,.18),z,f)*b; a=b; }
 else if(m==6){ vec2 p=abs(q); float s=p.x*p.y*22.+r*r*1.1; float f=step(s,(1.-u)*.95); o=mix(C,vec3(1.),step(s,(1.-u)*.4))*f; a=f*.6; float gl=exp(-r*r*5.)*(1.-u)*.6; o+=C*gl*(1.-f); }
 else if(m==7){ float x=abs(q.x),v=q.y*.5+.5; float e=(1.-u)*smoothstep(0.,.08,v)*smoothstep(1.,.35,v); float f=(smoothstep(1.,.2,x)*.35+step(x,.55)*.25+step(x,.22)*.35)*e; float ry=step(.93,ns(vec2(q.x*9.,q.y*3.-t*6.)))*step(x,.8)*e; o=C*f+ry*vec3(1.); a=f*.25; }
 else if(m==8){ vec2 p=abs(q); float w=.085; float e=step(max(p.x,p.y),.93)*step(.93-w,max(p.x,p.y))*step(.52,min(p.x,p.y)); float b=step(max(p.x,p.y),.985)*step(.93-w-.055,max(p.x,p.y))*step(.465,min(p.x,p.y)); o=C*e; a=max(b*.8,e); }
 else if(m==9){ float n=ns(q*2.2+c.rg*9.+u); float d=r+(n-.5)*.5; float f=step(d,.75-u*.25)*(1.-u); o=mix(C*.75,C,step(q.y*.6+n*.4,.35))*f; a=f; }
 else if(m==10){ vec2 p=abs(q); float f=step(min(p.x,p.y),.24)*step(max(p.x,p.y),.80),b=step(min(p.x,p.y),.40)*step(max(p.x,p.y),.97); float v=1.-u*u; o=mix(vec3(.02,.08,.04),mix(C,vec3(1.),step(q.x+(-q.y),-.2)*.5),f)*b*v; a=b*v; }
 else { float s=abs(sin(A*3.)); float f=step(r,.92)*step(s*r,.13)+step(r,.25); float w=step(abs(r-.58),.07)*step(s,.55); f=min(1.,f+w); o=C*f*(1.-u); a=f*(1.-u)*.8; }
 gl_FragColor=vec4(o,a); }`});
export const malla=new T.Mesh(g,mat); malla.frustumCulled=false; malla.renderOrder=5;
const z=(v,d)=>v===undefined?d:v;
// particula: x,y,z posicion; w,h tamano; w1,h1 tamano final; v velocidad; g gravedad; d duracion; e espera
export function pon(o){ o.t=-(o.e||0); vivos.push(o); return o; }
export function ya(o){ yaCuadro.push(o) }
export function estalla(x,y,zz,n,tipo,c,op={}){ for(let i=0;i<n;i++){const a=Math.random()*6.283,s=z(op.v,2)*(.45+Math.random()*.8),q=z(op.w,.14)*(.7+Math.random()*.6);pon({tipo,c:Array.isArray(c[0])?c[i%c.length]:c,x,y,z:zz,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.8,vz:z(op.vz,1.6)*(.3+Math.random()),g:z(op.g,6),w:q,h:q,w1:q*z(op.fin,.5),r:Math.random()*6,vr:z(op.vr,0)*(Math.random()-.5),d:z(op.d,.45)*(.7+Math.random()*.6)})} }
export function avanza(dt,seg){ mat.uniforms.t.value=seg%1000; let n=0;
  const pinta=(o,u)=>{ if(n>=N)return; const e=1-(1-u)*(1-u); aP.setXYZ(n,o.x,o.y,o.z); const w=o.w+(z(o.w1,o.w)-o.w)*e,h=z(o.h,o.w)+(z(o.h1,z(o.w1,o.w)*z(o.h,o.w)/o.w)-z(o.h,o.w))*e; aS.setXYZW(n,w,h,o.r||0,o.tipo);aC.setXYZW(n,o.c[0],o.c[1],o.c[2],u);n++ };
  for(let i=vivos.length-1;i>=0;i--){const o=vivos[i];o.t+=dt;if(o.t<0)continue;if(o.t>=o.d){vivos.splice(i,1);continue} if(o.sigue){o.x=o.sigue.x+(o.dx||0);o.y=o.sigue.y+(o.dy||0)} if(o.vx!==undefined){o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.vz-=(o.g||0)*dt;if(o.z<.04&&o.vz<0){o.z=.04;o.vx*=.3;o.vy*=.3;o.vz=0}} if(o.vr)o.r+=o.vr*dt; }
  for(const o of vivos)if(o.t>=0)pinta(o,o.t/o.d); for(const o of yaCuadro)pinta(o,o.u||0); yaCuadro.length=0; g.instanceCount=n; malla.visible=n>0; aP.needsUpdate=aS.needsUpdate=aC.needsUpdate=true; }
export const cuantos=()=>vivos.length;
