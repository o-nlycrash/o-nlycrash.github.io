// Ajuste de equilibrio: node tools/tune.js  (usa sim_balance.js). Imprime tiempos (h) por nivel y vocación.
const D=require('../js/rpgdata.js'),sim=require('./sim_balance.js');
const LV=[10,20,35,50,80,100,150,200,250,300,350,400,450,500],VS=Object.keys(D.VOC),RUNS=+process.env.RUNS||3,HMAX=+process.env.HMAX||9000;
function measure(){const R={};for(const v of VS){const acc=LV.map(()=>[]);let dth=0;for(let i=0;i<RUNS;i++){const r=sim(v,HMAX,500);dth+=r.deaths;LV.forEach((l,j)=>acc[j].push(r.tl[l]==null?HMAX:r.tl[l]))}
 R[v]={t:acc.map(a=>a.reduce((x,y)=>x+y,0)/a.length),deaths:dth/RUNS}}return R}
function show(R){console.log('lvl      '+LV.map(l=>String(l).padStart(6)).join(''));for(const v of VS)console.log(v.slice(0,8).padEnd(9)+R[v].t.map(x=>String(Math.round(x)).padStart(6)).join('')+'  muertes '+Math.round(R[v].deaths))}
module.exports={measure,show,LV,VS};
if(require.main===module)show(measure());
