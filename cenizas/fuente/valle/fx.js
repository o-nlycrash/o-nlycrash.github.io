// Particulas, luces de los poderes, marcas en el suelo y mallas de efecto
import * as T from 'three';
const R=Math.random;
export const MAXP=1400;
const pos=new Float32Array(MAXP*3),col=new Float32Array(MAXP*4),dat=new Float32Array(MAXP*2),P=[];
let n_=0,geo,pts;
export const LUZ=[...Array(4)].map(()=>({p:new T.Vector4(0,0,0,1),c:new T.Vector3()})); // luces vivas de los poderes
const luces=[];
let H=()=>0;
export function arranca(S,U,h){H=h;
  geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));geo.setAttribute('co',new T.BufferAttribute(col,4).setUsage(T.DynamicDrawUsage));geo.setAttribute('da',new T.BufferAttribute(dat,2).setUsage(T.DynamicDrawUsage));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{esc:U.esc},
    vertexShader:`attribute vec4 co;attribute vec2 da;varying vec4 c;varying float k;uniform float esc;void main(){c=co;k=da.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,da.x*esc/max(.3,-p.z));}`,
    // k: 0 chispa redonda, 1 humo, 2 llama, 3 estrella
    fragmentShader:`varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a;if(k<.5)a=pow(1.-r,1.6);else if(k<1.5)a=(1.-r*r)*.55;else if(k<2.5)a=pow(1.-r,1.1)*(1.-.4*max(0.,q.y));else a=max(0.,(1.-r)*(.12/(abs(q.x)+.06)+.12/(abs(q.y)+.06))*.8);a=min(1.,a);if(k>.5&&k<1.5)gl_FragColor=vec4(c.rgb*c.a*a,c.a*a);else gl_FragColor=vec4(c.rgb*c.a*a*1.6,0.);}`});
  pts=new T.Points(geo,m);pts.frustumCulled=false;pts.renderOrder=20;S.add(pts);
}
// o: x,y,z,vx,vy,vz,g gravedad,d vida,w tamano,w1,c color,k tipo,a alfa,f freno, tr: funcion de trayectoria
export function pon(o){if(P.length>=MAXP)P.shift();o.t=0;o.v0=o.d||.6;P.push(o);return o}
export function racha(n,f){for(let i=0;i<n;i++)pon(f(i,n))}
export function luz(x,y,z,c,pot,rad,d,o={}){const l={x,y,z,c,pot,rad,d,t:0,...o};luces.push(l);return l}
const marcas=[];let S_;
const PG=new T.PlaneGeometry(1,1);
export function marca(S,x,y,r,c,d=9,k=0){ // k 0 crater, 1 hielo, 2 anillo que crece
  S_=S;const m=new T.Mesh(PG,new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{t:{value:0},c:{value:new T.Vector3(...c)},s:{value:R()*99},k:{value:k}},
    vertexShader:`varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 u;uniform float t,s,k;uniform vec3 c;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1))+s)*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(u),a=atan(u.y,u.x);if(r>1.)discard;
 if(k>1.5){float q=t*1.;float w=smoothstep(.16,.0,abs(r-q))*(1.-q);gl_FragColor=vec4(c*w*1.25,0.);return;}
 float bo=.72+.22*n(vec2(a*2.5+9.,s))+.10*n(vec2(a*7.,s+3.));float ma=smoothstep(bo,bo-.28,r);
 float gr=0.;for(int i=0;i<7;i++){float b=float(i)*.898+s;float d=abs(mod(a-b-.25*sin(r*9.+s*float(i))+3.1416,6.2832)-3.1416)*r;gr=max(gr,smoothstep(.045*(1.1-r),.0,d)*step(.08,r));}
 gr*=smoothstep(.98,.5,r);float vi=1.-smoothstep(.55,1.,t);
 if(k>.5){float hi=ma*(.45+.35*n(u*9.));gl_FragColor=vec4(c*(hi*.55+gr*.8)*vi,hi*.55*vi);return;}
 float br=exp(-t*3.2);vec3 e=c*(gr*1.5+pow(max(0.,1.-r),2.)*.7)*br;gl_FragColor=vec4(e,ma*.82*vi);}`}));
  m.userData.plano=1;m.position.set(x,y,.135);m.scale.setScalar(r*2);m.renderOrder=3;S.add(m);marcas.push({m,t:0,d,gr:k===2});if(marcas.length>26){const q=marcas.shift();S.remove(q.m);q.m.material.dispose()}return m}
export const ANIM=[]; // {t,d,f(u,dt),fin}
export const cada=(d,f,fin)=>{const o={t:0,d,f,fin};ANIM.push(o);return o};
export function paso(dt,cam){
  for(let i=ANIM.length-1;i>=0;i--){const a=ANIM[i];a.t+=dt;const u=Math.min(1,a.t/a.d);a.f&&a.f(u,dt,a.t);if(u>=1){ANIM.splice(ANIM.indexOf(a),1);a.fin&&a.fin()}}
  let n=0;for(let i=P.length-1;i>=0;i--){const o=P[i];o.t+=dt;if(o.t>=o.v0){P[i]=P[P.length-1];P.pop()}}
  for(let i=0;i<P.length;i++){const o=P[i],u=o.t/o.v0;if(u<0)continue;
    if(o.tr)o.tr(o,u,dt);else{const f=o.f?Math.exp(-o.f*dt):1;o.vx=(o.vx||0)*f;o.vy=(o.vy||0)*f;o.vz=((o.vz||0)-(o.g||0)*dt)*f;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;if(o.g&&o.z<.12){o.z=.12;o.vz*=-.35;o.vx*=.6;o.vy*=.6}}
    pos[n*3]=o.x;pos[n*3+1]=o.y;pos[n*3+2]=o.z+H(o.x,o.y);const a=(o.a??1)*(o.k===1?Math.min(1,u*5)*(1-u):Math.min(1,(1-u)*2.2));col[n*4]=o.c[0];col[n*4+1]=o.c[1];col[n*4+2]=o.c[2];col[n*4+3]=a;dat[n*2]=o.w+((o.w1??o.w*.3)-o.w)*u;dat[n*2+1]=o.k||0;n++}
  geo.setDrawRange(0,n);for(const k of['position','co','da']){const a=geo.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}
  for(let i=marcas.length-1;i>=0;i--){const q=marcas[i];q.t+=dt;q.m.material.uniforms.t.value=Math.min(1,q.t/q.d);if(q.t>=q.d){S_.remove(q.m);q.m.material.dispose();marcas.splice(i,1)}}
  for(let i=luces.length-1;i>=0;i--){const l=luces[i];l.t+=dt;if(l.t>=l.d)luces.splice(i,1)}
  luces.sort((a,b)=>(b.pot/(1+(b.x-cam.x)**2+(b.y-cam.y)**2))-(a.pot/(1+(a.x-cam.x)**2+(a.y-cam.y)**2)));
  for(let i=0;i<4;i++){const l=luces[i],q=LUZ[i];if(!l){q.c.set(0,0,0);continue}const u=l.t/l.d,k=l.pot*(l.fijo?Math.min(1,u*8,(1-u)*6):(1-u)**1.5)*(.9+.2*R());q.p.set(l.x,l.y,l.z+H(l.x,l.y),l.rad);q.c.set(l.c[0]*k,l.c[1]*k,l.c[2]*k)}
}
