const fs=require('fs');const s=fs.readFileSync(process.argv[2],'utf8');
const cut=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw a;return s.slice(i,j)};
let code=cut('const MV={','/* ======================= MONSTRUOS DE MAZMORRA');
let st=cut('const BEAT=','\nconst TRAINERS');
const OLD=process.argv[3]==='old';
const EL=['fuego','agua','planta','rayo','roca','sombra','aire','cosmos'];
const BSP={};EL.forEach(e=>{for(let r=0;r<5;r++)BSP[e+r]={id:e+r,n:e+r,el:e,rar:r}});
function hsh(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h}
eval(code.replace(/^const /gm,'var ').replace(/^function /gm,'function ')+';'+st.replace(/^const /gm,'var '));
if(OLD){bstats=b=>{const sp=BSP[b.s],n=natOf(b);return{hp:Math.round((40+b.lv*6+sp.rar*14)*n[3]),atk:(6+b.lv*1.25+sp.rar*3)}};ppMax=()=>0;ppLeft=()=>99;spdOf=()=>1}
const HM=+(process.argv[4]||1);const mk=(sp,lv,id)=>{const b={id,s:sp,lv,sh:0};const st=bstats(b);return Object.assign(b,st,{hp:Math.round(st.hp*HM),max:Math.round(st.hp*HM),df:0})};
// pelea 1 vs 1: el jugador A usa el movimiento "más fuerte" siempre (spam) vs IA
function fight(a,b,spamA){let t=0;while(a.hp>0&&b.hp>0&&t<60){t++;
  const ma=spamA?(()=>{const L=movesOf(a).filter(k=>ppLeft(k,a)>0);L.sort((x,y)=>(mvInfo(y,a)[3]||0)-(mvInfo(x,a)[3]||0));return L[0]})():batAI(a,b),mb=batAI(b,a);
  const af=OLD?true:spdOf(a)>=spdOf(b);
  if(af){batHit(a,b,ma);if(b.hp>0)batHit(b,a,mb)}else{batHit(b,a,mb);if(a.hp>0)batHit(a,b,ma)}}
 return a.hp>0&&b.hp<=0?1:0}
const N=300;let R={};
// 1) cada tipo vs todos, misma rareza 2, nivel 20
EL.forEach(e=>{let w=0,n=0;EL.forEach(f=>{for(let i=0;i<N;i++){w+=fight(mk(e+'2',20,'a'+i),mk(f+'2',20,'b'+i));n++}});R[e]=(100*w/n).toFixed(0)+'%'});
console.log(OLD?'ANTES':'AHORA','gana% por tipo (épico nv20 vs todos):',JSON.stringify(R));
// 2) rareza: legendario vs común mismo nivel
let w=0;for(let i=0;i<N*4;i++){const e=EL[i%8],f=EL[(i*3)%8];w+=fight(mk(e+'3',20,'a'+i),mk(f+'0',20,'b'+i))}console.log(' legendario vence a común:',(100*w/N/4).toFixed(0)+'%');
// 3) spam del ataque más fuerte vs IA (mismo bicho)
w=0;for(let i=0;i<N*4;i++){const e=EL[i%8];w+=fight(mk(e+'3',25,'a'+i),mk(e+'3',25,'b'+i),true)}console.log(' spam del poder más fuerte vs IA (espejo):',(100*w/N/4).toFixed(0)+'%');
// 4) duración media
let T=0;for(let i=0;i<N;i++){const a=mk(EL[i%8]+'2',20,'a'+i),b=mk(EL[(i+3)%8]+'2',20,'b'+i);let t=0;while(a.hp>0&&b.hp>0&&t<60){t++;batHit(a,b,batAI(a,b));if(b.hp>0)batHit(b,a,batAI(b,a))}T+=t}console.log(' turnos promedio:',(T/N).toFixed(1));
