// lo que hace unico a cada traje legendario: dibujo en el suelo, cosas que giran alrededor y rastro al caminar. k: 1 dragon, 2 escarcha, 3 segador, 4 fenix, 5 vacio
import {F,pon,ya} from './fx.js';
// luz del suelo. r: metros desde los pies; devuelve luz para sumar
export const PISO=`
float aH(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}
float aN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(aH(i),aH(i+vec2(1,0)),f.x),mix(aH(i+vec2(0,1)),aH(i+vec2(1,1)),f.x),f.y);}
float aL(float d,float w){return smoothstep(w,w*.35,abs(d));}
vec3 auraPiso(vec2 r,int k,vec3 C,float t){ float R=length(r); if(R>1.15)return vec3(0.); float A=atan(r.y,r.x),f=0.,b=smoothstep(1.15,.1,R)*.30,la=.85+.15*sin(t*2.7);
 if(k==1){ // circulo de lava: anillo roto por llamas y grietas que salen del centro
  float n=aN(vec2(A*2.6,R*5.-t*1.6))+.5*aN(vec2(A*7.,R*9.-t*2.6)); f=aL(R-.80-(n-.75)*.10,.045)+aL(R-.62,.016)*step(.28,fract(A*1.9099+t*.05));
  for(int i=0;i<6;i++){float a=float(i)*1.0472+t*.12;vec2 d=vec2(cos(a),sin(a));float x=dot(r,d),y=r.x*d.y-r.y*d.x;y+=(aN(vec2(x*9.,float(i)*7.))-.5)*.16;f+=aL(y,.030*(1.1-x))*step(.22,x)*step(x,.80);} f+=pow(clamp(n-.55,0.,1.),2.)*1.5*smoothstep(.62,.82,R)*smoothstep(1.12,.84,R); }
 else if(k==2){ // copo gigante de escarcha
  float s=abs(mod(A+t*.10,1.0472)-.5236); vec2 p=R*vec2(cos(s),sin(s)); f=aL(p.y,.022)*step(R,.92)*step(.16,R); for(int i=0;i<3;i++){vec2 q=p-vec2(.34+.20*float(i),0.);float L=.24-.05*float(i);float x=dot(q,vec2(.5,.866)),y=q.x*.866-q.y*.5;f+=aL(y,.018)*step(0.,x)*step(x,L);} f+=aL(R-.98,.018)*step(.12,fract(A*2.8648-t*.09)); f+=step(.955,aN(r*26.+vec2(0.,floor(t*2.))))*.6*smoothstep(1.,.3,R); }
 else if(k==3){ // remolino de niebla de almas
  float g=A+R*4.5-t*.9; float n=aN(vec2(cos(g)*2.2,sin(g)*2.2)+R*2.5)*.65+aN(vec2(cos(g*3.)*1.5,R*7.-t))*.35; float e=smoothstep(.50,.86,n+.20*sin(g*3.))*smoothstep(1.12,.72,R)*smoothstep(.10,.42,R); f=e*.95+aL(R-.88,.020)*step(.22,fract(A*1.2732+t*.07)); b*=1.3; }
 else if(k==5){ // portal al vacio: espiral que se traga la luz y pedazos de anillo que giran al reves
  float g=A*3.+log(R+.05)*7.+t*1.6; f=smoothstep(.55,.95,sin(g)*.5+.5)*smoothstep(1.02,.55,R)*smoothstep(.10,.34,R)*.75; f+=aL(R-.90,.030)*step(.35,fract(A*.9549-t*.10))+aL(R-1.03,.016)*step(.5,fract(A*1.9099+t*.16)); for(int i=0;i<5;i++){float a=float(i)*1.2566-t*.35;vec2 q=r-vec2(cos(a),sin(a))*.90;f+=smoothstep(.10,.02,abs(q.x)+abs(q.y)*.6);} f+=step(.965,aN(r*30.+vec2(floor(t*3.),0.)))*.7; b*=1.2; }
 else { // sol: rayos que giran en dos sentidos
  float a1=abs(fract(A*1.9099+t*.09)-.5),a2=abs(fract(A*1.9099-t*.06+.25)-.5); f=step(a1,.30*(1.-(R-.50)/.55))*step(.50,R)*step(R,1.02)*.85+step(a2,.12*(1.-(R-.50)/.42))*step(.50,R)*step(R,.90)*.5+aL(R-.44,.026)+aL(R-.36,.010); }
 f=min(f,1.25); return (C*f*.95+vec3(1.)*pow(f*.8,3.)*.16+C*b)*la; }`;
const an=Math.random; let te=0,tp=0,px=null,py=0,pie=1;
export const reinicia=()=>{te=tp=0;px=null};
const TI=F.LLAMITA;
// e: pies x,y,z; op.poco: celulares justos
export function emite(k,C,x,y,z,dt,t,op={}){ const m=op.poco?2:1,osc=[C[0]*.45,C[1]*.45,C[2]*.45],cl=C.map(v=>v+(1-v)*.45);
  const n=k===4||k===5?5:k===2?4:3; for(let i=0;i<n;i++){ // lo que gira; detras del cuerpo se esconde
    const a=t*(k===3?1.1:k===2?.9:1.7)+i*6.2832/n,s=Math.sin(a),c=Math.cos(a),ra=k===1?.74:.66,X=c*ra,h=(k===3?1.25:k===2?1.05:.95)+Math.sin(t*1.9+i*2.1)*.22,v=s>0?Math.min(1,Math.max(0,(Math.abs(X)-.36)/.2)):1; if(v<=.02)continue;
    const o={x:x+X,y:y+s*ra*.8,z:z+h,c:C}; const av=Math.atan2(Math.cos(a)*.62,-Math.sin(a));
    if(k===1)ya({...o,tipo:TI,w:.62*v,h:.30*v,r:av});
    else if(k===2)ya({...o,tipo:F.HIELO,c:cl,w:.13*v,h:.30*v,r:Math.sin(t+i)*.3,w1:.13*v,h1:.30*v});
    else if(k===5){ya({...o,tipo:F.HIELO,c:cl,z:z+h+(i%2?.35:-.15),w:.12*v,h:.34*v,r:Math.sin(t*1.3+i)*.5});ya({...o,tipo:F.DESTELLO,z:z+h+(i%2?.35:-.15),w:.34*v,u:.2})}
    else if(k===3)ya({...o,tipo:F.CALAVERA,c:cl,w:.25*v,r:Math.sin(t*1.7+i)*.2});
    else ya({...o,tipo:F.HOJA,w:.36*v,h:.15*v,r:av+.5});
    if((k===1||k===3||k===5)&&an()<dt*(op.poco?5:11))pon({tipo:k===3?F.HUMO:F.CHISPA,c:k===3?osc:cl,x:o.x,y:o.y,z:o.z,vx:0,vy:0,vz:.12,g:0,w:.12*v,w1:.03,d:.5}) }
  if((te-=dt)<0){ te=.085*m; const w=an()*6.283,q=.12+an()*.45,b={x:x+Math.cos(w)*q,y:y+Math.sin(w)*q*.7};
    if(k===2)pon({tipo:F.COPO,c:cl,...b,z:z+1.7+an()*.4,vx:(an()-.5)*.3,vy:0,vz:-.55,g:0,w:.10+an()*.09,r:an()*6,vr:1.5,w1:.05,d:1.9});
    else if(k===4&&an()<.4)pon({tipo:F.HOJA,c:C,...b,z:z+1.2+an()*.6,vx:(an()-.5)*.5,vy:0,vz:-.25,g:.15,w:.20,h:.10,r:an()*6,vr:2.2,w1:.13,d:1.5});
    else pon({tipo:F.CHISPA,c:an()<.35?cl:C,...b,z:z+.1+an()*1.5,vx:(an()-.5)*.25,vy:0,vz:.5+an()*.7,g:0,w:.08+an()*.07,w1:.02,d:.7+an()*.5}) }
  if(px===null){px=x;py=y} const ds=Math.hypot(x-px,y-py); if(ds>3){px=x;py=y}
  else if(ds>.34){ const ux=(x-px)/ds,uy=(y-py)/ds; px=x;py=y;pie=-pie; const f={x:x-uy*.11*pie,y:y+ux*.11*pie,z:z+.05}; // huellas
    if(k===1){pon({tipo:TI,c:C,...f,z:z+.16,w:.42,h:.26,r:1.5708,w1:.10,d:1.1});pon({tipo:F.HUMO,c:[.20,.17,.17],...f,vx:0,vy:0,vz:.6,g:0,w:.10,w1:.26,d:.7,e:.35})}
    else if(k===2){pon({tipo:F.COPO,c:cl,...f,w:.36,h:.24,r:an(),w1:.40,h1:.27,d:1.7})}
    else if(k===3){for(let i=0;i<2;i++)pon({tipo:F.HUMO,c:i?osc:C,x:f.x+(an()-.5)*.2,y:f.y,z:z+.1,vx:0,vy:0,vz:.35,g:0,w:.20,w1:.36,d:1})}
    else if(k===5){pon({tipo:F.ANILLO,c:C,...f,w:.12,h:.09,w1:.55,h1:.41,d:.9});for(let i=0;i<2;i++)pon({tipo:F.HUMO,c:[C[0]*.25,C[1]*.2,C[2]*.35],x:f.x+(an()-.5)*.2,y:f.y,z:z+.1,vx:0,vy:0,vz:.5,g:0,w:.18,w1:.42,d:1.1})}
    else{pon({tipo:F.DESTELLO,c:C,...f,w:.42,w1:.12,d:.8});pon({tipo:TI,c:C,...f,z:z+.14,w:.34,h:.20,r:1.5708,w1:.08,d:.9})} } }
