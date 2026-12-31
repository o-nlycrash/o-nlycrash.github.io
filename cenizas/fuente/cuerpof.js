// Los monstruos comunes, mientras pelean, se mueven con el mismo motor que los jefes: actores para los de cuerpo humano y resortes para fieras y bichos.
import {Quaternion as Q,Vector3 as V,Matrix4 as M4} from 'three'; import {mueve,actor,clip,RIG} from './anim.js'; import {MOV,traeMov} from './mocap.js'; import {ESTM} from './porte.js';
const min=Math.min,max=Math.max,R=Math.random;
let n=0; export const pasoM=()=>{n=0};
// movimientos actuados: [cual, opciones]; T es cuando pega
const AC={hueso:['m_1h_magic_at_01',{sal:.35}],cuchillos:['h_at_backhand',{sal:.3}],hachazo:['h_at_downward',{sal:.4}],sello:['m_2h_magic_area_at_01',{sal:.4}],marea:['m_2h_magic_at_01',{sal:.35}],coletazo:['h_at_360_low',{sal:.3}],escurre:['c_roaring',{sal:.12}]};
const BAS={esqueleto:['e_slash_3','e_slash_5'],bandido:['g_slash','g_slash_5'],orco:['h_at_horizontal','h_at_backhand'],laga:['c_swiping','c_punch'],ahogado:['z_at','c_swiping'],acolito:['m_1h_magic_at_02','m_1h_magic_at_03'],rata:['c_punch','z_at']};
// fieras y bichos. sp y np positivos levantan; tp positivo clava la cola
const M=(w,n)=>{const A=n?'a':'b',s=n?1:-1;return clip([[0,{}],[w*.62,{hx:-.05,hy:.03,sp:.30,sw:.40*s,[A+'p']:2.2,[A+'o']:.8,[A+'y']:-.8,tp:-.3},{k:24}],[w+.03,{hx:.12,hy:-.04,sp:-.24,sw:-.35*s,[A+'y']:1.6,tp:.2},{k:50,e:'g'}],[w+.42,{},{k:14}]])};
const MU=w=>clip([[0,{}],[w*.62,{hx:-.09,hy:-.03,sp:-.10,np:.30,tp:.2},{k:26}],[w+.03,{hx:.17,hy:.03,sp:.16,np:-.35,cp:.25,ap:1.2,bp:.8},{k:52,e:'g'}],[w+.13,{hx:.12,hy:-.02,sp:-.10,np:-.45,cr:.7},{k:34}],[w+.45,{},{k:14}]]);
const CL={
 lobo:{bas:MU,
  aullido:T=>clip([[0,{}],[T*.28,{hx:-.05,hy:-.05,sp:-.12,np:-.55},{k:18}],[T*.55,{hx:-.04,hy:.01,sp:.34,np:1.15,cp:.55,tp:-.2},{k:22,e:'g'}],[T*1.05,{hx:-.04,hy:.02,sp:.38,np:1.30,cp:.65,tp:-.3},{k:16}],[T*1.05+.3,{},{k:14}]]),
  salto:T=>clip([[0,{}],[T*.85,{hx:-.13,hy:-.13,sp:.05,np:-.25,cp:.25,tp:.3},{k:20}],[T+.05,{hx:.10,hy:.06,sp:.42,np:.10,ap:1.8,bp:1.8,tp:-.5},{k:52,e:'g'}],[T+.22,{hx:.12,hy:.02,sp:-.12,np:-.15,cp:.4,ap:1.5,bp:1.5,tp:-.4},{k:30}],[T+.32,{hx:.10,hy:-.13,sp:-.28,np:-.40,tp:.4},{k:48,e:'g'}],[T+.72,{},{k:13}]])},
 arana:{bas:w=>M(w,R()<.5),
tela:T=>clip([[0,{}],[T*.38,{hx:-.14,hy:.16,sp:1.55,ap:3.4,bp:3.4,ao:1.6,bo:1.6,ay:-.6,by:-.6},{k:22}],[T*.54,{hx:-.16,hy:.18,sp:1.75,ap:3.9,bp:3.9,ao:1.8,bo:1.8,ay:-.8,by:-.8}],[T*.62,{hx:.15,hy:-.06,sp:-.30,ap:.6,bp:.6,ay:1.6,by:1.6},{k:58,e:'g'}],[T*.95,{hx:.07,hy:-.04,sp:-.10,ap:.4,bp:.4,ay:.8,by:.8},{k:20}],[T+.35,{},{k:13}]])},
 esco:{bas:w=>M(w,R()<.5),
  aguijon:T=>{const L=[[0,{}],[T*.55,{hx:-.08,hy:.04,sp:.30,ap:1.6,bp:1.6,ao:.9,bo:.9,tp:-.8},{k:18}],[T*.92,{hx:-.09,hy:.05,sp:.36,ap:1.8,bp:1.8,ao:1,bo:1,tp:-1.0}]];for(let i=0;i<3;i++){const b=T+i*.26;L.push([b+.03,{hx:.10+.03*i,hy:-.05,sp:-.38,ay:.9,by:.9,tp:2.1},{k:58,e:'g'}],[b+.10,{hx:.09+.03*i,hy:-.04,sp:-.32,ay:.9,by:.9,tp:2.0},{k:40}]);if(i<2)L.push([b+.21,{hx:-.02,hy:.03,sp:.22,ap:.8,bp:.8,tp:-.7},{k:44}])}L.push([T+1.1,{},{k:13}]);return clip(L)}},
};
CL.cangre={bas:w=>M(w,R()<.5),rueda:T=>clip([[0,{}],[T*.45,{hx:-.05,hy:.10,sp:.45,ap:2.8,bp:2.8,ao:1.3,bo:1.3,ay:-.8,by:-.8},{k:20}],[T*.95,{hx:-.02,hy:-.10,sp:-.20,ap:.6,bp:.6,ay:1.6,by:1.6},{k:26}],[T+1.5,{hy:-.12,sp:-.25,ap:.5,bp:.5,ay:1.7,by:1.7},{k:20}],[T+1.9,{},{k:12}]])};
CL.escarab={bas:w=>clip([[0,{}],[w*.62,{hx:-.10,hy:-.04,sp:-.22,np:-.5},{k:26}],[w+.03,{hx:.15,hy:.05,sp:.50,np:.9,ap:1.4,bp:1.4},{k:54,e:'g'}],[w+.45,{},{k:14}]]),rueda:T=>clip([[0,{}],[T*.5,{hx:-.10,hy:.03,sp:.45,np:.5,ap:1.6,bp:1.6},{k:18}],[T*.95,{hx:-.06,hy:-.10,sp:-.35,np:-.8},{k:26}],[T+1.5,{hy:-.12,sp:-.35,np:-.9},{k:20}],[T+1.9,{},{k:12}]])};
const GIRA=T=>clip([[0,{}],[T*.6,{hy:-.05,sp:.15,ap:1.6,bp:1.6,ao:.6,bo:.6,ay:.8,by:.8},{k:18}],[T,{hy:-.10,sp:-.35,ay:1.4,by:1.4},{k:26}],[T+1.6,{},{k:12}]]);
// quien va con el motor: los que pelean contigo y se ven, con un tope para que el celular no lo note
export function vivoM(e,dt,X,h){ if(typeof __PRUEBA__!=='undefined'&&__PRUEBA__&&globalThis.MOTOFF)return false; const g=e.D.glb,hum=ESTM[g],bi=!hum&&RIG[g]&&RIG[g].bicho&&CL[g]||CL[e.D.rg]; if(!hum&&!bi||e.D.fijo||e.ali){e.mot_=0;return false}
 const q=(e.sac>0||e.esp||e.rem&&(e.an||e.sac>0))&&!e.vta; let u=e.mot_||0; if(!u&&!q){e.gm=null;return false} if(hum&&!MOV){traeMov(globalThis.V_MOV||'');e.gm=null;return false}
 if(++n>(X.movilV?6:14)&&!u)return false; e.mot_=u=min(1,max(.001,u+(q?dt*5:-dt*3.5))); if(u<=.001&&!q){e.mot_=0;if(e.arma&&e.arma.m0_)e.arma.matrix.copy(e.arma.m0_);e.anv=null;return false}
 h.position.set(0,0,0);h.rotation.set(Math.PI/2,0,0); if(e.rod){if(!e.rodF){const v=Math.ceil(e.rod/6.28318)*6.28318;e.rod=min(v,e.rod+dt*14);if(e.rod>=v-.01)e.rod=0}const c=.27*e.D.esc;h.position.set(-Math.sin(e.rod)*c,0,c*(1-Math.cos(e.rod)));h.rotation.set(Math.PI/2,0,-e.rod)} const A=e.an; let nuevo=0; if(A&&e.anv!==A){e.anv=A;nuevo=1} else if(!A)e.anv=null; if(A&&(A.t+=dt)>A.A.d)e.an=null;
 if(!e.hx&&e.hx!==0){ /* la primera vez se arma el cuerpo */ if(!mueve(e,dt,X.yo)){e.mot_=0;return false} mezcla(e,u);if(!e.gm&&!nuevo)return true }
 if(!e.hx){e.mot_=0;return false}
 if(e.gm){const[k,,T]=e.gm;e.gm=null;nuevo=0;if(e.hx.mc){const a=AC[k];if(a)actor(e,a[0],{T,hasta:MOV.c[a[0]].g+(k==='sello'?.30:.55),...a[1]})}else{const c=(bi||{})[k]||(k==='rueda'?GIRA:0);if(c)e.cl={c:c(T),t:0}}}
 else if(nuevo&&!e.esp){const w=A.A.d>.35?.25:0;if(!w)golpeado(e);else if(e.hx.mc){const L=BAS[g],n_=L[(e.bn=(e.bn||0)+1)%L.length];actor(e,n_,{T:w,hasta:MOV.c[n_].g+.38,sal:.28})}else if(bi)e.cl={c:bi.bas(w),t:0}}
 mueve(e,dt,e.sac>0||e.rem?X.yo:null); mezcla(e,u); if(e.D.recta&&e.arma)derecha(e,u); return true }
// el baston siempre con la gema arriba, aunque el actor voltee la mano
const qa=new Q,qb=new Q,qc=new Q,va=new V,vb=new V; function derecha(e,u){ const w=e.arma; if(!w.m0_){w.m0_=w.matrix.clone();w.q0_=new Q().setFromRotationMatrix(ma.extractRotation(w.m0_))} w.parent.updateWorldMatrix(true,false); w.parent.getWorldQuaternion(qa); va.copy(EJE).applyQuaternion(qb.copy(qa).multiply(w.q0_)).normalize(); vb.copy(va).multiplyScalar(.45); vb.x+=Math.cos(e.a)*.30;vb.y+=Math.sin(e.a)*.30;vb.z+=1; vb.normalize(); qc.setFromUnitVectors(va,vb); qb.identity().slerp(qc,u); qc.copy(qa).invert().multiply(qb).multiply(qa); ma.makeRotationFromQuaternion(qc); const E=w.m0_.elements,x=E[12],y=E[13],z=E[14]; w.matrix.copy(w.m0_).setPosition(0,0,0).premultiply(ma).setPosition(x,y,z); w.updateMatrixWorld(true) } const ma=new M4,EJE=new V(1,0,0);
// le pegaron: se sacude un instante
function golpeado(e){ if(e.hx.mc||e.cl)return; e.cl={c:SAC,t:0} } const SAC=clip([[0,{}],[.05,{hx:-.08,sp:.22,sr:.2,np:.3},{k:50,e:'g'}],[.3,{},{k:16}]]);
// entra y sale suave: entre su animacion de siempre y la del motor
function mezcla(e,u){ if(u>=1||!e.hx.b0)return; const w=u*u*(3-2*u); for(const[b,p,q]of e.hx.b0){b.position.lerpVectors(p,b.position,w);b.quaternion.slerpQuaternions(q,b.quaternion.clone(),w)} }
