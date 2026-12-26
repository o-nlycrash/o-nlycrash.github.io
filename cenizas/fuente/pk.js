// Pelea entre jugadores: cuanto pega y cuanto aguanta cada vocacion segun su nivel, para que ninguna mande sobre las demas. Sale de duelo.mjs y tunpk2.mjs. Lo usan el juego y el servidor.
const NV=[20,35,60,100,160,250,400],PEGA=[[1.01,1.43,.98,.91,1.31,1.38],[1.02,1.19,1.08,.93,1.40,1.37],[.97,1.09,1.16,.99,1.38,1.39],[1.10,1.02,1.16,1.00,1.18,1.51],[1.14,.93,1.10,.97,1.23,1.63],[1.26,.86,1.19,1.02,1.06,1.60],[1.35,.87,1.16,.97,1.17,1.44]],SUFRE=[[1.14,.80,1.17,1.27,.87,.84],[1.13,.97,1.07,1.24,.82,.84],[1.18,1.06,.99,1.16,.83,.83],[1.05,1.13,.99,1.15,.97,.76],[1.01,1.24,1.05,1.19,.94,.68],[.91,1.34,.96,1.13,1.08,.69],[.85,1.32,.99,1.18,.98,.77]];
const ent=(T,v,l)=>{if(l<=NV[0])return T[0][v];for(let k=1;k<NV.length;k++)if(l<=NV[k])return T[k-1][v]+(T[k][v]-T[k-1][v])*Math.log(l/NV[k-1])/Math.log(NV[k]/NV[k-1]);return T[NV.length-1][v]};
// d: daño que manda el atacante, vm: vida maxima de quien lo recibe. Los golpes enormes se suavizan: nadie cae de uno solo
export const golpePJ=(d,va,la,vb,lb,vm)=>{const r=Math.min(Math.round(d)*.5*(ent(PEGA,va,la)||1),300+la*35)/vm;return vm*Math.min(.30,Math.min(.22,r<=.08?r:.08+(r-.08)*.25)*(ent(SUFRE,vb,lb)||1))};
// mientras otro jugador te pega, las curas tienen tope: si no, nadie ganaria nunca
export const TOPEC=.05, TOPEP=.03, TOPEA=.08, MANTOJ=.5, MANTOC=1.5, PELEAJ=1e4;
