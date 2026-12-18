// Calcula puntos de la curva de experiencia para un ritmo objetivo (horas por nivel). node tools/xpfit.js
const D=require('../js/rpgdata.js'),sim=require('./sim_balance.js');
const VS=Object.keys(D.VOC),RUNS=2,N=500;
const mt=new Array(N+1).fill(0),cnt=new Array(N+1).fill(0);
for(const v of VS)for(let i=0;i<RUNS;i++){const r=sim(v,9000,500);for(let l=2;l<=N;l++)if(r.tl[l]!=null){mt[l]+=r.tl[l];cnt[l]++}}
const T=[];for(let l=2;l<=N;l++)T[l]=cnt[l]?mt[l]/cnt[l]:null;
// tasa de experiencia por hora en cada nivel (suavizada)
const rate=[];for(let l=2;l<N;l++){const a=Math.max(2,l-12),b=Math.min(N-1,l+12);if(T[a]==null||T[b]==null)continue;rate[l]=(D.xpFor(b)-D.xpFor(a))/(T[b]-T[a])}
const P=[[1,0],[10,1.5],[20,6],[35,15],[50,30],[80,65],[100,100],[150,210],[200,330],[250,460],[300,600],[350,730],[400,850],[450,970],[500,1100]];
const TT=l=>{for(let i=1;i<P.length;i++)if(l<=P[i][0]){const[a,ta]=P[i-1],[b,tb]=P[i];return ta+(tb-ta)*(l-a)/(b-a)}return P[P.length-1][1]};
let xp=0;const X=[];X[1]=0;for(let l=1;l<N;l++){const r=rate[l]||rate[l-1]||rate[l+1]||1;xp+=r*(TT(l+1)-TT(l));X[l+1]=xp}
const K=[2,5,10,20,35,50,80,100,150,200,250,300,350,400,450,500];
console.log(JSON.stringify(K.map(l=>[l,Math.round(X[l])])));
console.log('rate',[10,50,100,200,300,400,490].map(l=>l+':'+Math.round(rate[l])).join(' '));
