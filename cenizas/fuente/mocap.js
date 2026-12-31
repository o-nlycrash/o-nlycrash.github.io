// Movimientos actuados: un solo archivo con giros por hueso, que se pasan al cuerpo de cada jefe segun como es el suyo.
import * as T from 'three'; const min=Math.min,max=Math.max,cl=(v,a,b)=>max(a,min(b,v)),Q=T.Quaternion,V=T.Vector3;
const HU='Hips Spine Spine1 Spine2 Neck Head LeftShoulder LeftArm LeftForeArm LeftHand RightShoulder RightArm RightForeArm RightHand LeftUpLeg LeftLeg LeftFoot LeftToeBase RightUpLeg RightLeg RightFoot RightToeBase'.split(' '),NB=22,ANCHO=70;
const PA=[-1,0,1,2,3,4,3,6,7,8,3,10,11,12,0,14,15,16,0,18,19,20],HI=[1,2,3,4,5,-1,7,8,9,-1,11,12,13,-1,15,16,17,-1,19,20,21,-1];
export let MOV=null; let pide=null; const RAIZ=(typeof __PRUEBA__!=='undefined'&&__PRUEBA__)?'':'';
export const traeMov=(v='')=>pide||(pide=fetch(RAIZ+'mov.bin'+v).then(r=>{if(!r.ok)throw Error('mov');return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));MOV={...j,a:new Int16Array(b,4+n)};return MOV}).catch(()=>{pide=null}));
const a4=new Float32Array(4),b4=new Float32Array(4);
// un cuadro (con decimales) de un movimiento, sumado con su peso a la mezcla
function suma(m,c,t,p){ const F=c.b?((t*c.f)%(c.n-1)+(c.n-1))%(c.n-1):cl(t*c.f,0,c.n-1.001),i=F|0,u=F-i,A=MOV.a,x=(c.o+i)*ANCHO,y=(c.o+min(c.n-1,i+1))*ANCHO; for(let k=0;k<4;k++)m.c[k]+=(A[x+k]*(1-u)+A[y+k]*u)/8000*p;
 for(let b=0;b<NB;b++){ let s=0; for(let k=0;k<3;k++){a4[k]=A[x+4+b*3+k]/32000;b4[k]=A[y+4+b*3+k]/32000} a4[3]=Math.sqrt(max(0,1-a4[0]*a4[0]-a4[1]*a4[1]-a4[2]*a4[2]));b4[3]=Math.sqrt(max(0,1-b4[0]*b4[0]-b4[1]*b4[1]-b4[2]*b4[2]));
  for(let k=0;k<4;k++)s+=a4[k]*b4[k]; const g=s<0?-1:1,o=b*4;let r=0; for(let k=0;k<4;k++){a4[k]=a4[k]*(1-u)+b4[k]*u*g;r+=a4[k]*m.q[o+k]} const z=(r<0?-1:1)*p; for(let k=0;k<4;k++)m.q[o+k]+=a4[k]*z } }
const v1=new V,v2=new V,q1=new Q,q2=new Q,q3=new Q,M=new T.Matrix4;
// cuerpo: como es su esqueleto en reposo
export function arma(m,op={}){ const B={};let sk=null; m.traverse(b=>{if(b.isBone)B[b.name.replace(/^mixamorig[:_]?/,'')]=b;if(b.isSkinnedMesh&&!sk)sk=b}); const L=HU.map(n=>B[n]); if(!MOV||!sk||L.some(b=>!b))return null;
 const S=sk.skeleton,g=[],p=[],al=[]; L.forEach((b,i)=>{M.copy(S.boneInverses[S.bones.indexOf(b)]).invert();const P=new V,q=new Q,s=new V;M.decompose(P,q,s);g.push(q);p.push(P)});
 const D=MOV.d.map(a=>new V(...a)); for(let i=0;i<NB;i++){const h=HI[i],w=i>=7&&i<=8||i>=11&&i<=12?1:i===14||i===15||i===18||i===19?op.pierna??.5:0; const q=new Q; if(h>0&&w){v1.copy(p[h]).sub(p[i]).normalize();v2.copy(D[h]).sub(D[i]).normalize();q.setFromUnitVectors(v1,v2);if(w<1)q.slerp(new Q,1-w)} al.push(q)}
 al[9]=al[8];al[13]=al[12]; const base=al.map((q,i)=>q.clone().multiply(g[i])),pie=[16,17,20,21].map(i=>p[i].y); const L0=L[0].parent,mi=new T.Matrix4,qi=new Q; m.updateWorldMatrix(true,true); mi.copy(m.matrixWorld).invert().multiply(L0.matrixWorld); const pr=new T.Matrix4().copy(mi).invert(); mi.decompose(v1,qi,v2);
 // el esqueleto tambien puede traer un giro propio encima de la cadera: se quita con su inversa
 return{L,p,base,pie,h:p[0].y,pr,qr:qi.clone().invert(),m:{c:new Float32Array(4),q:new Float32Array(NB*4)},G:L.map(()=>new Q),W:L.map(()=>new V),R:L.map((b,i)=>i?new V().copy(p[i]).sub(p[PA[i]]).applyQuaternion(q1.copy(g[PA[i]]).invert()):null),loc:L.map(b=>b.position.clone()),op,t:Math.random()*5,A:null,X:null,w:0,vf:0} }
// reproducir: T es cuanto tarda en pegar el golpe
export function gesto(C,n,o={}){ const c=MOV&&MOV.c[n]; if(!C||!c)return 0; const g=o.g??c.g; C.X=C.A?{A:C.A,u:1}:null; const T_=o.T??g/(o.v||1),fin=min(.22,g*.5); C.A={c,n,t:0,g,T:T_,fin,v:o.v||1,hasta:o.hasta??c.n/c.f,sal:o.sal??.28,ent:o.ent??.14,p:0,quieto:o.quieto||0,av:o.av||0,esp:o.esp}; return T_+(C.A.hasta-g)/C.A.v }
// el tiempo se estira en la preparacion y corre normal justo antes de pegar: asi se carga y revienta
const reloj=A=>{const{t,T,g,fin,v}=A; if(t>=T)return g+(t-T)*v; const a=T-fin/v; if(t>a)return g-(T-t)*v; const u=t/max(.01,a),e=1-(1-u)*(1-u)*.55-(1-u)*.45;return max(0,(g-fin)*e)};
export const golpeEn=C=>C.A?C.A.T-C.A.t:9;
export function posa(e,C,dt,vel,mir){ const m=C.m,op=C.op,c=MOV.c; m.c.fill(0);m.q.fill(0); C.t+=dt; const A=C.A; let pa=0; if(A){A.t+=dt;const q=reloj(A),r=A.hasta-q; if(r<=0&&!A.quieto){C.X={A,u:1};C.A=null}else A.p=min(1,A.p+dt/A.ent)}
 if(C.X){C.X.u-=dt/.22;if(C.X.u<=0)C.X=null}
 const pA=C.A?C.A.p*C.A.p*(3-2*C.A.p):0,xu=C.X?C.X.u*C.X.u*(3-2*C.X.u):0,pX=C.X?(C.A?1-pA:xu)*C.X.A.p:0; pa=min(1,pA+pX); const loc=1-pa;
 const an=c[op.anda||'c_walking'],co=c[op.corre||op.anda||'c_run'],es=C.h*e.D.esc, va=(an.v||2)*es,vc=(co.v||3)*es; C.w+=((vel>.25?1:0)-C.w)*min(1,dt*8); const k=op.corre?cl((vel-va*1.15)/(vc*.75),0,1):0; C.k=(C.k||0)+(k-(C.k||0))*min(1,dt*6); C.fa=(C.fa||0)+dt*(C.atr?-1:1)*cl(vel/(va+(vc-va)*C.k),.45,1.9);
 if(loc>.001){suma(m,c[op.quieto||'c_breathing_idle'],C.t*(op.vq||1),loc*(1-C.w)+1e-5);if(C.w>.002){const f=C.fa/((an.n-1)/an.f); suma(m,an,f*(an.n-1)/an.f,loc*C.w*(1-C.k));if(C.k>.002)suma(m,co,f*(co.n-1)/co.f,loc*C.w*C.k)} m.c[0]*=1-C.w;m.c[2]*=1-C.w}
 if(C.X&&pX>0)accion(m,C.X.A,pX); if(C.A&&pA>0)accion(m,C.A,pA);
 const G=C.G,W=C.W,L=C.L,ab=op.abre||0,gi=(C.gi||0)*C.w; for(let i=0;i<NB;i++){const o=i*4;q1.set(m.q[o],m.q[o+1],m.q[o+2],m.q[o+3]).normalize(); if(gi&&(i===0||i>=14)){q2.setFromAxisAngle(EY,gi);q1.premultiply(q2)} /* de lado: la cadera mira a donde camina y el pecho a donde pelea */
  if(i>=1&&i<=5){ if(mir&&loc>0){q2.setFromAxisAngle(EY,mir*(i<4?.18:.42)*(i<5?1:1)*max(.25,loc));q1.premultiply(q2)} if(op.alza&&i>2){q2.setFromAxisAngle(EZ,op.alza*(i<4?.25:i<5?.6:1));q1.premultiply(q2)} if(op.joroba){q2.setFromAxisAngle(EZ,-op.joroba*(i<4?.35:i<5?.2:-.5));q1.premultiply(q2)} }
  if(ab&&i>=7&&i<=9||ab&&i>=11&&i<=13){q2.setFromAxisAngle(EX,i<10?ab:-ab);v1.set(0,-1,0).applyQuaternion(q1);q1.premultiply(q2)}
  G[i].copy(q1).multiply(C.base[i]); if(i)W[i].copy(C.R[i]).applyQuaternion(G[PA[i]]).add(W[PA[i]]);else W[0].set(C.p[0].x+m.c[0]*C.h,C.p[0].y+m.c[1]*C.h,C.p[0].z+m.c[2]*C.h)}
 // el pie mas bajo queda a la altura que tenia el actor
 const quiere=m.c[3]*C.h; let hay=9;for(let k=0;k<4;k++)hay=min(hay,W[[16,17,20,21][k]].y-C.pie[k]); const dy=quiere-hay; C.dy=(C.dy===undefined?dy:C.dy+(dy-C.dy)*min(1,dt*30)); for(let i=0;i<NB;i++)W[i].y+=C.dy;
 v1.copy(W[0]).applyMatrix4(C.pr);L[0].position.copy(v1);L[0].quaternion.copy(C.qr).multiply(G[0]); for(let i=1;i<NB;i++){L[i].position.copy(C.loc[i]);L[i].quaternion.copy(q1.copy(G[PA[i]]).invert()).multiply(G[i])} C.loco=loc; return true }
const EX=new V(1,0,0),EY=new V(0,1,0),EZ=new V(0,0,1);
function accion(m,A,p){ const q=min(reloj(A),A.hasta-.001),x=m.c[0],z=m.c[2]; suma(m,A.c,q,p); /* el avance del actor lo pone el juego: aqui solo queda el vaiven */ const u=cl(q/(A.c.n/A.c.f),0,1); if(!A.av){m.c[0]-=A.c.av*sm(u)*p;m.c[2]-=A.c.la*sm(u)*p} }
const sm=u=>u;
