// Que voz tiene cada monstruo, con que tono, y cuando se le oye: al atacar, al recibir un golpe fuerte, al enfurecerse y al caer
import {bicho,traeBicho} from './son.js';
// voz propia de algunos que comparten cuerpo con otro; los demas usan la de su cuerpo
const V={ev_vadoscuro:'bruja',cant2:'bruja',hechi:'bruja',venti:'espectro',sombr:'espectro',cazae:'espectro',nada:'espectro',anubs:'momia',pantera:'pantera',panteraj:'pantera',esfingem:'pantera',soles:'pantera',cangrejo:'cangrejo',escarabajo:'cangrejo',escarj:'cangrejo',demoniete:'diablillo',dembn:'diablillo',gargola:'gargola',gargolap:'gargola',gargn:'gargola',caidoa:'momia',ev_corsaria:'barbacoral',infer:'demo',jineh:'espectro'},
 G={cindraj:'dragon',yrmaj:'ent',ormundk:'guardian',vrimarj:'golem',nharj:'caido',hervorj:'trol',primeroj:'caido',jardinerj:'ent',salmuera:'ahogado',siroca:'elfo',emperador:'bandido',lunera:'elfo',carcelero:'trol',durganj:'guardian',raizvieja:'ent',leonaj:'lobo',khepra:'esco',carcoma:'esco',archivista:'ahogado',vigia:'liche',ascuaron:'dragon',brasa:'dragon',eco:'espectro',quinto:'behem',behemot:'behem',maldito:'guardian',muneco:'',espantajo:''}, ALTO={cindraj:2.6,yrmaj:2.9,ormundk:2.4,vrimarj:2.8,nharj:2.5,hervorj:2.5,primeroj:2.7,jardinerj:2.7,salmuera:2.6,siroca:2.6,emperador:2.6,lunera:2.9,carcelero:3,durganj:2.4,raizvieja:3.1,leonaj:2.2,khepra:2.3,carcoma:1.9,archivista:2.4,vigia:2.6,ascuaron:2.6,brasa:3.4,eco:2.6,quinto:3.2,rata:1.7,lobo:1.75,arana:1.9,golem:3.4,trol:3,ent:3.1,behemot:4.1,dragon:3,mino:2.5,orco:2.5,esco:2.3,caido:2.3,esqueleto:2.1,demo:2.8,laga:2.1,bandido:2.15,liche:2.5,angel:2.7,momia:2.05,ahogado:2.2,acolito:2.15,elfo:2.05,vampiro:2.3};
const de=e=>{const D=e.D; if(D.vz===undefined){const b=D.glb||e.k,k=V[e.k]??G[b]??b; D.vz=D.fijo?'':k; /* mas grande, mas grave; las crias, mas agudas */ const h=(D.esc||0)/(ALTO[b]||D.esc||1)||1; D.vt=Math.min(1.35,Math.max(.7,Math.pow(h,-.55)))*(e.k==='maldito'?.86:1)*(e.k==='ev_vadoscuro'?1.05:1)} return D.vz};
export const cerca=e=>{if(e.vozL)return;const k=de(e);if(k){traeBicho(k);e.vozL=1}};
let ult=-9; // que: 0 ataque, 1 golpe fuerte o furia del jefe, 2 muerte, 3 herido
export function grita(e,que,yo,t){ const k=de(e); if(!k)return false; const j=e.D.jefe,dx=e.x-yo.x,d=Math.hypot(dx,e.y-yo.y),al=j?24:13; if(d>al)return false; const v=Math.pow(1-d/al,1.1)*(j?1.35:1),x=Math.max(-.6,Math.min(.6,dx/9)),r=e.D.vt;
  if(que===2)return bicho(k,2,Math.min(1.4,v*1.15),r,x);
  const du=t-(e.grT??-99); if(que===3){ if(du<1.6||t-ult<.5||j)return false; if(bicho(k,1,v*.75,r,x)){e.grT=t;ult=t} return true }
  if(que===1&&j){ if(du<3.5)return true; if(bicho(k,1,v,r,x)){e.grT=t;ult=t} return true }
  // al empezar la pelea siempre se le oye; despues, a ratos, y nunca dos a la vez
  if(du<(j?7:4)||du<14&&Math.random()<.45||t-ult<.35)return false; if(bicho(k,0,v,r,x)){e.grT=t;ult=t} return true }
export const _de=de;
