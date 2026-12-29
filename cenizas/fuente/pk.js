// Pelea entre jugadores: cuanto pega y cuanto aguanta cada vocacion segun su nivel, para que ninguna mande sobre las demas. Sale de duelov.mjs y tunpkv.mjs. Lo usan el juego y el servidor.
const NV=[20,35,60,100,160,250,400],PEGA=[[0.78,1.13,1.17,1.01,1.23,1.05,0.68],[0.36,0.57,0.53,0.56,0.55,0.46,0.54],[0.28,0.48,0.46,0.44,0.48,0.41,0.4],[0.23,0.4,0.38,0.39,0.39,0.35,0.29],[0.2,0.34,0.32,0.33,0.37,0.33,0.24],[0.18,0.29,0.26,0.26,0.29,0.28,0.2],[0.15,0.25,0.23,0.23,0.24,0.23,0.19]],SUFRE=[[1.34,0.93,0.9,1.04,0.86,1.0,1.24],[1.39,0.87,0.94,0.89,0.91,1.09,1.56],[1.5,0.87,0.91,0.94,0.88,1.01,1.58],[1.52,0.87,0.93,0.89,0.89,1.01,1.71],[1.49,0.9,0.96,0.95,0.84,0.94,1.97],[1.38,0.89,0.99,0.99,0.9,0.91,2.05],[1.39,0.89,0.95,0.96,0.91,0.95,2.16]];
const ent=(T,v,l)=>{if(l<=NV[0])return T[0][v];for(let k=1;k<NV.length;k++)if(l<=NV[k])return T[k-1][v]+(T[k][v]-T[k-1][v])*Math.log(l/NV[k-1])/Math.log(NV[k]/NV[k-1]);return T[NV.length-1][v]};
// el Renacido contra cada una de las otras (dren.mjs): afina las parejas
const PAR=[.93,.89,1.05,1,1.01,1.12,1],par=(a,b)=>a===6?PAR[b]:b===6?1/PAR[a]:1;
// d: daño que manda el atacante, vm: vida maxima de quien lo recibe. Los golpes enormes se suavizan: nadie cae de uno solo
export const golpePJ=(d,va,la,vb,lb,vm)=>{const r=Math.min(Math.round(d)*.5*(ent(PEGA,va,la)||1)*par(va,vb),300+la*35)/vm;return vm*Math.min(.30,Math.min(.22,r<=.08?r:.08+(r-.08)*.25)*(ent(SUFRE,vb,lb)||1))};
// mientras otro jugador te pega, las curas tienen tope: si no, nadie ganaria nunca
export const TOPEC=.05, TOPEP=.03, TOPEA=.08, MANTOJ=.5, MANTOC=1.5, PELEAJ=1e4;
