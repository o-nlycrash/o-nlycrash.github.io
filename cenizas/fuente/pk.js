// Pelea entre jugadores: cuanto pega y cuanto aguanta cada vocacion segun su nivel, para que ninguna mande sobre las demas. Sale de duelov.mjs y tunpkv.mjs. Lo usan el juego y el servidor.
const NV=[20,35,60,100,160,250,400],PEGA=[[0.79,1.14,1.16,1.01,1.21,1.05],[0.36,0.57,0.54,0.55,0.55,0.46],[0.28,0.48,0.46,0.45,0.47,0.42],[0.22,0.42,0.39,0.4,0.38,0.34],[0.2,0.35,0.34,0.34,0.34,0.32],[0.18,0.32,0.28,0.29,0.26,0.25],[0.15,0.27,0.24,0.25,0.22,0.21]],SUFRE=[[1.33,0.92,0.91,1.04,0.86,1.0],[1.38,0.88,0.92,0.91,0.91,1.09],[1.45,0.88,0.91,0.94,0.89,1.0],[1.57,0.82,0.9,0.88,0.92,1.03],[1.47,0.89,0.91,0.91,0.92,0.98],[1.4,0.81,0.93,0.9,0.99,1.03],[1.39,0.83,0.91,0.87,0.99,1.07]];
const ent=(T,v,l)=>{if(l<=NV[0])return T[0][v];for(let k=1;k<NV.length;k++)if(l<=NV[k])return T[k-1][v]+(T[k][v]-T[k-1][v])*Math.log(l/NV[k-1])/Math.log(NV[k]/NV[k-1]);return T[NV.length-1][v]};
// d: daño que manda el atacante, vm: vida maxima de quien lo recibe. Los golpes enormes se suavizan: nadie cae de uno solo
export const golpePJ=(d,va,la,vb,lb,vm)=>{const r=Math.min(Math.round(d)*.5*(ent(PEGA,va,la)||1),300+la*35)/vm;return vm*Math.min(.30,Math.min(.22,r<=.08?r:.08+(r-.08)*.25)*(ent(SUFRE,vb,lb)||1))};
// mientras otro jugador te pega, las curas tienen tope: si no, nadie ganaria nunca
export const TOPEC=.05, TOPEP=.03, TOPEA=.08, MANTOJ=.5, MANTOC=1.5, PELEAJ=1e4;
