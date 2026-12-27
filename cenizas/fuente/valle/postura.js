// Posturas de pelea del juego, sacadas para la prueba en 3ra persona
import * as T from 'three';
const G=Math.PI/180;
const HU=['Spine1','RightArm','RightForeArm','RightHand','LeftArm','LeftForeArm'];
const POS=[ // guardia, ataque [t,postura], giro
 {g:{RightArm:[0,-38,-8],RightForeArm:[0,-30,0],LeftArm:[0,-48,10],LeftForeArm:[0,-40,-35]},d:.55,k:[[0,0],[.30,{Spine1:[0,-6,-32],RightArm:[0,-165,-25],RightForeArm:[0,-35,0],LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]}],[.50,{Spine1:[0,16,34],RightArm:[0,-48,42],RightForeArm:[0,-6,0],LeftArm:[0,10,25],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,14,30],RightArm:[0,-30,46],LeftForeArm:[0,-30,-20]}],[1,0]]},
 {g:{RightArm:[0,-50,8],RightForeArm:[0,-38,12],LeftArm:[0,-52,-14],LeftForeArm:[0,-38,-34]},d:.6,k:[[0,0],[.22,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[.34,{Spine1:[0,-9,0],RightArm:[0,-78,10],RightForeArm:[0,-34,8],LeftArm:[0,-74,-16],LeftForeArm:[0,-34,-34]}],[.62,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[1,0]]},
 {g:{RightArm:[0,-42,-14],RightForeArm:[0,-42,0],RightHand:[0,78,0]},d:.7,k:[[0,0],[.32,{Spine1:[0,-10,-16],RightArm:[0,-128,-22],RightForeArm:[0,-22,0],RightHand:[0,118,0],LeftArm:[0,-16,10]}],[.52,{Spine1:[0,12,16],RightArm:[0,-78,8],RightForeArm:[0,-8,0],RightHand:[0,112,0],LeftArm:[0,-70,20],LeftForeArm:[0,-20,0]}],[.72,{Spine1:[0,10,14],RightArm:[0,-74,8],RightForeArm:[0,-8,0],RightHand:[0,108,0],LeftArm:[0,-66,20]}],[1,0]]}];
POS[3]=POS[2];
POS[4]={g:{Spine1:[0,14,0],RightArm:[0,-42,-10],RightForeArm:[0,-40,0],LeftArm:[0,-42,10],LeftForeArm:[0,-40,0]},d:.5,k:[[0,0],[.34,{Spine1:[0,-12,-12],RightArm:[0,-135,-30],RightForeArm:[0,-30,0],LeftArm:[0,-110,30],LeftForeArm:[0,-30,0]}],[.56,{Spine1:[0,30,10],RightArm:[0,-40,38],RightForeArm:[0,-10,0],LeftArm:[0,-34,-38],LeftForeArm:[0,-10,0]}],[1,0]]};
POS[5]={g:{RightArm:[0,-40,-10],RightForeArm:[0,-32,0],LeftArm:[0,-26,14],LeftForeArm:[0,-34,0]},d:.6,k:POS[0].k};
POS[6]={g:{Spine1:[0,6,0],RightArm:[0,-34,-6],RightForeArm:[0,-26,0],LeftArm:[0,-30,8],LeftForeArm:[0,-40,-20]},d:.85,k:[[0,0],[.40,{Spine1:[0,-14,-34],RightArm:[0,-160,-26],RightForeArm:[0,-30,0],LeftArm:[0,-120,10],LeftForeArm:[0,-40,0]}],[.58,{Spine1:[0,22,34],RightArm:[0,-46,40],RightForeArm:[0,-8,0],LeftArm:[0,-20,20],LeftForeArm:[0,-20,0]}],[.75,{Spine1:[0,20,30],RightArm:[0,-32,42],LeftArm:[0,-14,16]}],[1,0]]};
const PISOTON={d:1.5,k:[[0,0],[.35,{Spine1:[0,-20,0],RightArm:[0,-168,-14],RightForeArm:[0,-18,0],LeftArm:[0,-165,14],LeftForeArm:[0,-18,0]}],[.66,{Spine1:[0,-24,0],RightArm:[0,-172,-14],RightForeArm:[0,-14,0],LeftArm:[0,-168,14],LeftForeArm:[0,-14,0]}],[.74,{Spine1:[0,38,0],RightArm:[0,-52,-6],RightForeArm:[0,-4,0],LeftArm:[0,-52,6],LeftForeArm:[0,-4,0]}],[.86,{Spine1:[0,34,0],RightArm:[0,-46,-6],LeftArm:[0,-46,6]}],[1,0]]};
const alza=(b,m)=>({d:.85,k:[[0,0],[.3,{Spine1:[0,-10,0],RightArm:[0,-140,-22],RightForeArm:[0,-22,0],RightHand:m,...b}],[.7,{Spine1:[0,-10,0],RightArm:[0,-148,-22],RightForeArm:[0,-22,0],RightHand:m,...b}],[1,0]]}),ALZAS=[alza({LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]},[0,0,0]),alza({},[0,0,0]),alza({},[0,135,0]),alza({},[0,135,0]),alza({},[0,135,0]),alza({LeftArm:[0,-128,24],LeftForeArm:[0,-30,0]},[0,0,0])],GIRO={d:.6,k:[[0,0],[.15,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[.8,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[1,0]],vuelta:1},GOLPE={d:.3,k:[[0,0],[.3,{Spine1:[0,-22,0],RightArm:[0,14,-14],LeftArm:[0,14,14]}],[1,0]]};
POS[0].lento={...POS[0],d:.95};
// el segundo espadazo vuelve de reves; el empuje a dos manos es de los poderes grandes; el hachazo va por encima de la cabeza
POS[0].reves={d:.55,k:[[0,0],[.28,{Spine1:[0,6,36],RightArm:[0,-66,66],RightForeArm:[0,-46,0],LeftArm:[0,-14,24],LeftForeArm:[0,-30,-20]}],[.50,{Spine1:[0,8,-34],RightArm:[0,-78,-44],RightForeArm:[0,-4,0],LeftArm:[0,-34,30],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,8,-30],RightArm:[0,-70,-52],LeftForeArm:[0,-30,-20]}],[1,0]]};
POS[0].hacha={d:.95,k:[[0,0],[.26,{Spine1:[0,-22,0],RightArm:[0,-178,-8],RightForeArm:[0,-46,0],LeftArm:[0,-172,10],LeftForeArm:[0,-46,0]}],[.40,{Spine1:[0,-26,0],RightArm:[0,-184,-8],RightForeArm:[0,-52,0],LeftArm:[0,-178,10],LeftForeArm:[0,-52,0]}],[.47,{Spine1:[0,40,0],RightArm:[0,-48,8],RightForeArm:[0,-4,0],LeftArm:[0,-52,-8],LeftForeArm:[0,-8,0]}],[.72,{Spine1:[0,36,0],RightArm:[0,-40,8],LeftArm:[0,-44,-8]}],[1,0]]};
POS[2].fuerte={d:.95,k:[[0,0],[.24,{Spine1:[0,-18,-20],RightArm:[0,-150,-34],RightForeArm:[0,-34,0],RightHand:[0,120,0],LeftArm:[0,-136,38],LeftForeArm:[0,-46,0]}],[.36,{Spine1:[0,22,8],RightArm:[0,-86,10],RightForeArm:[0,-4,0],RightHand:[0,104,0],LeftArm:[0,-84,-6],LeftForeArm:[0,-4,0]}],[.70,{Spine1:[0,20,8],RightArm:[0,-84,8],RightForeArm:[0,-4,0],RightHand:[0,104,0],LeftArm:[0,-82,-4],LeftForeArm:[0,-4,0]}],[1,0]]}; GIRO.corta={...GIRO,d:.35,vuelta:0}; PISOTON.rapido={...PISOTON,d:.57};

export {POS,GOLPE,GIRO,PISOTON,ALZAS};
const Q0=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),Rz=new T.Quaternion(),W=new T.Quaternion(),D=new T.Quaternion(),Dg=new T.Quaternion(),eu=new T.Euler(0,0,0,'ZYX'),EZ=new T.Vector3(0,0,1);
const suave=x=>x*x*(3-2*x),quat=(a,q)=>a?q.setFromEuler(eu.set(a[0]*G,a[1]*G,a[2]*G,'ZYX')):q.identity();
function muestra(A,u,h,guar,out){const K=A.k;let i=1;while(i<K.length-1&&u>K[i][0])i++;const a=K[i-1],b=K[i],s=suave(Math.min(1,Math.max(0,(u-a[0])/(b[0]-a[0]))));const de=k=>k[1]===0?guar&&guar[h]:k[1][h];quat(de(a),out);quat(de(b),q3);return out.slerp(q3,s)}
export function anima(p,A,vel=1){p.an={A,t:0,vel};p.bl=p.dl?1:0}
export function suelta(p){if(p.hq)for(const h in p.hq)p.hu[h].quaternion.copy(p.hq[h]);p.hq=null}
const LEG=['LeftUpLeg','RightUpLeg','LeftLeg','RightLeg','LeftFoot','RightFoot'];
const aplica=(p,h,q)=>{const b=p.hu[h];if(!b)return;p.hq[h]||(p.hq[h]=b.quaternion.clone());b.parent.updateWorldMatrix(true,false);b.parent.getWorldQuaternion(W);W.premultiply(Rz);D.copy(q).multiply(W).premultiply(W.invert());b.quaternion.premultiply(D)};
const cic=(P,x)=>{x=((x%1)+1)%1;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],x1=b[0]+(i+1===P.length?1:0),y=x<a[0]&&i===P.length-1?x+1:x;if(y>=a[0]&&y<=x1){const t=(y-a[0])/(x1-a[0]);return a[1]+(b[1]-a[1])*(1-Math.cos(t*Math.PI))/2}}return P[0][1]};
const TH=[[0,34],[.36,-34],[.5,-20],[.80,56]],KN=[[0,16],[.13,38],[.36,14],[.60,108],[.85,46]],FT=[[0,-4],[.26,6],[.45,34],[.70,20]];
// p.co: cuanto corre (0-1). p.fase: paso
export function postura(p,dt,en){
  const v=p.pose;p.gw=(p.gw||0)+((en?1:0)-(p.gw||0))*Math.min(1,dt*9);let u=-1,A;p.vu=0;
  if(p.an){A=p.an.A;p.an.t+=dt*p.an.vel;u=p.an.t/A.d;if(u>=1){p.an=null;u=-1}else if(A.vuelta)p.vu=suave(u)*Math.PI*2*(p.an.n||1)}
  if(p.bl>0)p.bl-=dt/.11;p.hq={};const dl=p.dl||(p.dl={});p.g.updateWorldMatrix(true,false);p.cu.getWorldQuaternion(Rz).invert();
  const co=p.co||0;
  if(co>.01){for(const[s,o]of[['Left',0],['Right',.5]]){const f=p.fase+o,th=cic(TH,f)*co*(p.am||1),kn=cic(KN,f)*co,ft=cic(FT,f)*co;aplica(p,s+'UpLeg',quat([0,-th,0],Dg));aplica(p,s+'Leg',quat([0,kn,0],Dg));aplica(p,s+'Foot',quat([0,ft*.5,0],Dg))}
    const s=Math.sin(p.fase*2*Math.PI);aplica(p,'Spine',quat([0,12*co,-8*s*co],Dg))}
  const s=Math.sin(p.fase*2*Math.PI)*co;
  for(const h of HU){quat(POS[v].g[h],Dg);D_.copy(Q0);
    if(co>.01){const B={RightArm:[0,-38*s+8*co,-10*co],LeftArm:[0,38*s+8*co,10*co],RightForeArm:[0,-62*co,0],LeftForeArm:[0,-62*co,0],Spine1:[0,4*co,12*s]}[h];quat(B,D_)}
    D_.slerp(Dg,p.gw*(v===0||h[0]==='R'||co<.3?1:.4));
    if(u>=0){muestra(A,u,h,p.gw>.4?POS[v].g:null,q2);D_.copy(q2)}
    if(p.bl>0&&dl[h]){q2.copy(D_);D_.copy(dl[h]).slerp(q2,1-p.bl)}(dl[h]||(dl[h]=new T.Quaternion())).copy(D_);if(Math.abs(D_.w)<.99999)aplica(p,h,D_)}}
const D_=new T.Quaternion();
