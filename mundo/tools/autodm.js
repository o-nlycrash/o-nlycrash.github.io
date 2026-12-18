const D=require('../js/rpgdata.js'),T=require('./tune.js');
const IDX=T.LV.map((l,i)=>l>=80?i:-1).filter(i=>i>=0);
for(let it=0;it<7;it++){const R=T.measure();
 const sc={};for(const v of T.VS)sc[v]=Math.exp(IDX.reduce((a,i)=>a+Math.log(R[v].t[i]),0)/IDX.length);
 const gm=Math.exp(Object.values(sc).reduce((a,x)=>a+Math.log(x),0)/T.VS.length);
 console.log('iter',it,T.VS.map(v=>v.slice(0,4)+' '+Math.round(sc[v])+' dm'+D.VOC[v].dm.toFixed(2)+' d'+Math.round(R[v].deaths)).join(' | '));
 for(const v of T.VS)D.VOC[v].dm=Math.max(.5,Math.min(4,D.VOC[v].dm*Math.pow(sc[v]/gm,.9)));
}
console.log(JSON.stringify(Object.fromEntries(T.VS.map(v=>[v,+D.VOC[v].dm.toFixed(2)]))));
