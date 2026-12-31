// Ballesteros: las dos manos siempre en el arma. Apuntan con la culata en el hombro, aguantan el culatazo, bajan la ballesta, jalan la cuerda, sacan un virote del cinto y lo ponen.
import * as T from 'three'; import {POS1} from './arquero-pos.js'; import {paleta,modelo} from './armas.js';
const V=T.Vector3,Q=T.Quaternion,sin=Math.sin,cos=Math.cos,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R=Math.PI/180,sm=u=>u*u*(3-2*u);
// f adelante, l a la izquierda, u arriba (en largos de brazo, desde el centro de los hombros); p punta arriba, y a la izquierda, r ladeo; x donde agarra la izquierda en el arma, z a que altura; s inclina el cuerpo, g lo gira, c la cabeza, k la ladea; m mano libre en el cinto
const LISTO={f:.40,l:-.16,u:-.40,p:-14,y:16,r:0,x:.25,z:-.06,s:-3,g:-10,c:-8,k:0,m:0},
 APUNTA={f:.50,l:-.22,u:-.02,p:0,y:0,r:0,x:.27,z:-.06,s:3,g:-20,c:-2,k:14,m:0},
 CULATA={f:.34,l:-.24,u:.12,p:20,y:-4,r:-6,x:.27,z:-.06,s:-15,g:-26,c:-8,k:6,m:0},
 BAJA={f:.48,l:.04,u:-.52,p:-50,y:20,r:0,x:.34,z:.07,s:15,g:4,c:-2,k:0,m:0},
 TIRA={f:.36,l:.02,u:-.46,p:-40,y:20,r:0,x:-.02,z:.07,s:-6,g:14,c:-4,k:0,m:0},
 CINTO={f:.42,l:-.10,u:-.40,p:-16,y:26,r:12,x:.02,z:.10,s:0,g:20,c:-6,k:-6,m:1},
 PONE={f:.42,l:-.10,u:-.36,p:-10,y:26,r:12,x:.20,z:.12,s:0,g:4,c:-2,k:0,m:0},
 CIELO={f:.42,l:-.20,u:.16,p:58,y:0,r:0,x:.27,z:-.06,s:-16,g:-16,c:-20,k:8,m:0},CIELO2={...CIELO,f:.34,u:.12,p:70,s:-24};
const TIRO=[[0,LISTO],[.17,APUNTA],[.34,APUNTA],[.40,CULATA,1],[.60,{...APUNTA,u:-.10,p:-6,s:4}],[.82,BAJA],[.92,BAJA],[1.16,TIRA],[1.24,TIRA],[1.44,CINTO],[1.54,CINTO],[1.72,PONE],[1.82,{...PONE,x:.10}],[2.05,LISTO]];
const LLUVIA=[[0,LISTO],[.26,CIELO]]; for(let i=0;i<4;i++){const u=.40+i*.14;LLUVIA.push([u+.03,CIELO2,1],[u+.12,CIELO])} LLUVIA.push([1.10,CIELO],[1.55,LISTO]);
const en=(L,t,o)=>{ let i=0;while(i<L.length-2&&t>=L[i+1][0])i++; const[a,A]=L[i],[b,B,g]=L[i+1]; let u=cl((t-a)/(b-a),0,1); u=g?1-(1-u)*(1-u)*(1-u):sm(u); for(const k in A)o[k]=A[k]+(B[k]-A[k])*u; return o };
const q1=new Q,q2=new Q,q3=new Q,q4=new Q,a1=new V,a2=new V,a3=new V,a4=new V,F=new V,L=new V,U=new V(0,0,1),C=new V,G=new V,X_=new V,Y_=new V,Z_=new V,M=new T.Matrix4,M2=new T.Matrix4,uno=new V(1,1,1),S1=new V;
const pos=(b,v)=>v.setFromMatrixPosition(b.matrixWorld);
// gira un hueso en el mundo
function mundo(b,q){ b.parent.getWorldQuaternion(q1); q2.copy(q1).invert().multiply(q).multiply(q1); b.quaternion.premultiply(q2); b.updateMatrixWorld(true) }
// brazo de dos huesos: la mano llega a t, el codo mira hacia d
function brazo(br,co,ma,t,d,w){ pos(br,a1);pos(co,a2);pos(ma,a3); const A=a1.distanceTo(a2),B=a2.distanceTo(a3); X_.copy(t).sub(a1); let D=X_.length(); X_.divideScalar(D||1); D=cl(D,Math.abs(A-B)*1.02+.01,(A+B)*.995); const x=(A*A-B*B+D*D)/(2*D),h=Math.sqrt(Math.max(0,A*A-x*x)); Y_.copy(d).addScaledVector(X_,-d.dot(X_)).normalize(); a4.copy(a1).addScaledVector(X_,x).addScaledVector(Y_,h); // el codo
 a2.sub(a1).normalize();Z_.copy(a4).sub(a1).normalize(); q3.setFromUnitVectors(a2,Z_); if(w<1)q3.slerp(q4.identity(),1-w); mundo(br,q3);
 pos(co,a2);pos(ma,a3); a4.copy(a1).addScaledVector(X_,D); a3.sub(a2).normalize();Z_.copy(a4).sub(a2).normalize(); q3.setFromUnitVectors(a3,Z_); if(w<1)q3.slerp(q4.identity(),1-w); mundo(co,q3) }
// el arma con la cuerda y el virote aparte
const PZ={}; function pieza(n){ return PZ[n]||(PZ[n]=modelo(n)) }
export function montaB(e,matPJ,id){ const w=e.arma; if(!w||e.D.arma!=='ballesta')return; w.geometry.dispose();w.geometry=modelo('ballestaM'); const h=n=>{const m=new T.Mesh(pieza(n).clone(),matPJ(paleta,id));m.frustumCulled=false;m.matrixAutoUpdate=false;w.add(m);return m}; e.bal={v:h('viroteM'),c:[h('cuerdaM'),h('cuerdaM')]}; cuerda(e,-.02,0) }
function cuerda(e,x,vi){ e.bal.c.forEach((m,i)=>{ const s=i?-1:1; a1.set(.36,s*.40,.012); a2.set(x,vi*s,.05); X_.copy(a2).sub(a1); const l=X_.length(); X_.divideScalar(l); Z_.set(0,0,1);Y_.crossVectors(Z_,X_).normalize();Z_.crossVectors(X_,Y_); M.makeBasis(X_,Y_,Z_).scale(S1.set(l,1,1)).setPosition(a1); m.matrix.copy(M); m.matrixWorldNeedsUpdate=true }) }
const o={};
export function arquero(e,dt,w){ const H=e.hu,W=e.arma; if(!W||!H||!H.RightHand||!H.LeftHand||!H.Spine)return; const A=e.aq||(e.aq={t:9,L:TIRO,an:null,x:{},am:Math.random()*9,b:0,g:0}); if(!W.m0_)W.m0_=W.matrix.clone();
 if(e.an&&e.an!==A.an&&(e.an.A===POS1.mon||e.an.A===POS1.cielo)){A.L=e.an.A===POS1.mon?TIRO:LLUVIA;A.t=0;A.b=1;A.x0={...A.x}} else if(e.an&&e.an!==A.an&&A.t>.4)A.g=1; A.an=e.an; if(!(e.st>0))A.t+=dt; A.am+=dt; A.b=Math.max(0,A.b-dt/.12); A.g=Math.max(0,A.g-dt/.28); const t=A.t;
 en(A.L,t,o); if(A.b>0&&A.x0&&A.x0.f!==undefined)for(const k in o)o[k]+=(A.x0[k]-o[k])*sm(A.b); for(const k in o)A.x[k]=o[k];
 const r=sin(A.am*1.7),r2=sin(A.am*1.1+1),an=e.w||0; o.u+=.012*r+.02*an*sin(A.am*9);o.p+=1.6*r2+2*an*sin(A.am*9+1);o.s+=1.2*r-A.g*16;o.y+=1.5*sin(A.am*.8); if(e.st>0){o.u-=.18;o.p-=24;o.s+=12;o.c+=16}
 /* caminando el cuerpo ya va inclinado: se endereza para seguir mirando */ o.s-=11*an;o.c-=6*an;
 const a=e.g.rotation.z; F.set(cos(a),sin(a),0);L.set(-sin(a),cos(a),0); e.g.updateWorldMatrix(true,true);
 // el cuerpo
 q3.setFromAxisAngle(L,o.s*R*.5*w); mundo(H.Spine,q3); q3.setFromAxisAngle(U,o.g*R*w); q4.setFromAxisAngle(L,o.s*R*.5*w); mundo(H.Spine1||H.Spine,q3.multiply(q4)); q3.setFromAxisAngle(U,-o.g*R*.85*w); q4.setFromAxisAngle(L,(o.c-o.s*.55)*R*w); q3.premultiply(q4); q4.setFromAxisAngle(F,o.k*R*w); mundo(H.Head,q3.premultiply(q4));
 pos(H.LeftArm,C);pos(H.RightArm,a1); C.add(a1).multiplyScalar(.5); pos(H.RightForeArm,a2);pos(H.RightHand,a3); const B=a1.distanceTo(a2)+a2.distanceTo(a3);
 // donde va el arma y hacia donde
 G.copy(C).addScaledVector(F,o.f*B).addScaledVector(L,o.l*B).addScaledVector(U,o.u*B); const p=o.p*R,y=o.y*R; const X=new V().copy(F).multiplyScalar(cos(p)*cos(y)).addScaledVector(L,cos(p)*sin(y)).addScaledVector(U,sin(p)),Y=new V().crossVectors(U,X).normalize(),Z=new V().crossVectors(X,Y); if(o.r){q3.setFromAxisAngle(X,o.r*R);Y.applyQuaternion(q3);Z.applyQuaternion(q3)}
 const es=1.1; const D=new V(); // la muñeca queda un poco atras del mango
 a4.copy(G).addScaledVector(X,-.09).addScaledVector(Z,-.05); D.copy(U).multiplyScalar(-1).addScaledVector(L,-.55).addScaledVector(F,-.25); const td=a4.clone(); brazo(H.RightArm,H.RightForeArm,H.RightHand,td,D,w);
 // el mango sigue a la mano de verdad, por si el brazo no alcanza
 pos(H.RightHand,a3); a3.sub(td); if(w>.99&&a3.length()>.02)G.add(a3);
 M.makeBasis(X,Y,Z).scale(S1.set(es,es,es)).setPosition(G); M2.copy(W.parent.matrixWorld).invert().multiply(M); if(w<1){const P0=new V,Q0=new Q,E0=new V,P1=new V,Q1=new Q,E1=new V;W.m0_.decompose(P0,Q0,E0);M2.decompose(P1,Q1,E1);W.matrix.compose(P0.lerp(P1,w),Q0.slerp(Q1,w),E0.lerp(E1,w))}else W.matrix.copy(M2);
 // la izquierda: en el arma, en la cuerda o en el cinto
 a4.copy(G).addScaledVector(X,o.x*es).addScaledVector(Z,(o.z-.02)*es).addScaledVector(L,.05).addScaledVector(X,-.05); if(o.m>0){a1.copy(C).addScaledVector(F,.02*B).addScaledVector(L,.40*B).addScaledVector(U,-.92*B);a4.lerp(a1,o.m)} td.copy(a4); D.copy(U).multiplyScalar(-.8).addScaledVector(L,.8).addScaledVector(F,-.2); brazo(H.LeftArm,H.LeftForeArm,H.LeftHand,td,D,w);
 // cuerda y virote
 if(e.bal){ const Lt=A.L===TIRO; let x=-.02,vi=0,ve=1; if(Lt){ if(t>.34&&t<2.05){ x=t<.92?.34:t<1.16?Math.min(.34,Math.max(-.02,o.x)):-.02; if(t<.62)x+=.03*sin((t-.34)*90)*(1-(t-.34)/.28); ve=t>1.60?1:0; } } else if(t>.40&&t<1.0)ve=((t-.40)%.14)>.07?1:0; if(A.cu!==x){A.cu=x;cuerda(e,x,vi)} const v=e.bal.v; v.visible=!!ve; const co=Lt&&t>1.60&&t<1.82?.22*(1-(t-1.60)/.22):0; if(v.co!==co){v.co=co;v.matrix.makeTranslation(co,0,co*.25);v.matrixWorldNeedsUpdate=true} }
 W.updateMatrixWorld(true) }
