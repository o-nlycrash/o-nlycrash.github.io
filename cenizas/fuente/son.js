// Sonido y musica. Los efectos vienen en una sola tira (son_fx.mp3) y cada zona trae su musica y su ambiente, que se bajan al entrar.
// Si un archivo no llega, se usa el mismo sonido hecho con codigo. Tres volumenes: musica, efectos y ambiente.
import {OI} from './oido.js'; import {A} from './ajustes.js'; import {TIRA,VUELTA,VUELTAA} from './son-datos.js'; import {SM} from './son-mon.js'; import {SH} from './son-hech.js';
let SAL=null; export const salida=()=>C&&SAL?{C,SAL}:null; let C=null,M,B={},rev,RU,tema='',tm=0,paso=0,amb='',AM=[],T=null,fuera=0; const ult={}; const mtof=m=>440*Math.pow(2,(m-69)/12), az=(a,b)=>a+Math.random()*(b-a);
const ruido=(c,s)=>{const b=c.createBuffer(1,c.sampleRate*s|0,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
export function monta(c){ C=c; M=c.createDynamicsCompressor();M.threshold.value=-14;M.ratio.value=5;M.attack.value=.004;M.release.value=.22;const f=c.createGain();f.gain.value=.9;M.connect(f).connect(c.destination);SAL=f; RU=ruido(c,2);
  rev=c.createConvolver();{const n=c.sampleRate*2.1|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){y+=((Math.random()*2-1)-y)*(.5-.38*i/n);d[i]=y*Math.pow(1-i/n,2.6)}}rev.buffer=b} const rg=c.createGain();rg.gain.value=.55;rev.connect(rg).connect(M);
  for(const k of['mus','efe','amb']){const g=c.createGain();g.connect(M);B[k]=g} B.tm=c.createGain();B.tm.connect(B.mus);{const s=c.createGain();s.gain.value=.5;B.mus.connect(s).connect(rev)} B.er=c.createGain();B.er.gain.value=.6;B.er.connect(rev); for(const k of['ma','aa']){const g=c.createGain();g.connect(M);B[k]=g} B.efr=c.createGain();B.efr.connect(B.efe);B.efr.connect(B.er); vol(); traeTira(); }
export function vol(){ if(!C)return; const q=v=>Math.pow(v/100,1.7),t=C.currentTime; B.mus.gain.setTargetAtTime(q(A.mus)*4,t,.08);B.efe.gain.setTargetAtTime(q(A.son)*2.1,t,.05);B.er.gain.setTargetAtTime(q(A.son)*.9,t,.05);B.amb.gain.setTargetAtTime(q(A.amb)*1.5,t,.08); B.ma.gain.setTargetAtTime(q(A.mus)*1.6,t,.08);B.aa.gain.setTargetAtTime(q(A.amb)*2.3,t,.08); if(B.vz)B.vz.gain.setTargetAtTime(q(A.voz)*1.9,t,.05); if(HA)baja(1) }
// ---------- voces de los vecinos: una a la vez; mientras hablan, la musica baja
let HA=null,AN=null,AD=null; const baja=si=>{const q=v=>Math.pow(v/100,1.7),k=si?.35:1,t=C.currentTime;B.ma.gain.setTargetAtTime(q(A.mus)*1.6*k,t,.15);B.mus.gain.setTargetAtTime(q(A.mus)*4*k,t,.15);B.aa.gain.setTargetAtTime(q(A.amb)*2.3*(si?.6:1),t,.15)};
const busVoz=()=>{if(!B.vz){B.vz=C.createGain();B.vz.connect(M);AN=C.createAnalyser();AN.fftSize=512;AD=new Uint8Array(512);const s=C.createGain();s.gain.value=.10;B.vz.connect(s).connect(rev);vol()}};
export function callaVoz(){ const h=HA; HA=null; if(h){h.fin=1;try{h.s&&h.s.stop()}catch(e){}if(C)baja(0)} }
export async function dice(f,alEmpezar,alFin){ callaVoz(); if(!C||C.state!=='running'||A.voz<1)throw Error('sin sonido'); const h=HA={}; const b=await abre(f); if(h.fin)return; busVoz(); if(!alEmpezar(b.duration)){if(HA===h)HA=null;return} const s=h.s=C.createBufferSource();s.buffer=b;s.connect(AN);s.connect(B.vz);s.onended=()=>{alFin();if(HA===h){HA=null;baja(0)}};baja(1);s.start() }
// voces de jefes: el archivo se baja al acercarse y se guarda; no interrumpe a un vecino que este hablando
const VJ=new Map(); export const traeVoz=f=>{ if(!C||A.voz<1)return null; let q=VJ.get(f); if(!q){VJ.set(f,q={});if(VJ.size>4)VJ.delete(VJ.keys().next().value);abre(f).then(b=>q.b=b).catch(()=>VJ.delete(f))} return q };
export function hablaJefe(f,a,d,v){ if(!C||C.state!=='running'||A.voz<1||HA)return; const q=traeVoz(f); if(!q||!q.b)return; busVoz(); const h=HA={},s=h.s=C.createBufferSource(),g=C.createGain(); s.buffer=q.b;g.gain.value=v;s.connect(g).connect(B.vz);s.onended=()=>{g.disconnect();if(HA===h){HA=null;baja(0)}};baja(1);s.start(0,a,d+.12) }
export const puedeHablar=()=>!!C&&C.state==='running'&&A.voz>=1;
export const nivelVoz=()=>{if(!AN||!HA)return 0;AN.getByteTimeDomainData(AD);let s=0;for(let i=0;i<512;i+=2){const v=(AD[i]-128)/128;s+=v*v}return Math.sqrt(s/256)};
// ---------- archivos
const DE='?a=1',MONO=matchMedia('(pointer:coarse)').matches?'_m':''; let tira=null,corre=0; const BY={}, trae=f=>BY[f]||(BY[f]=fetch(f+DE).then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}).catch(e=>{delete BY[f];throw e})), abre=async f=>{const b=await trae(f);delete BY[f];return C.decodeAudioData(b)};
// la tira empieza con un chasquido: marca el retraso que cada navegador le pone al mp3
async function traeTira(){ if(C.length)return; for(let k=0;k<3&&!tira;k++)try{ const b=await abre('son_fx.mp3'),d=b.getChannelData(0); let i=0;const n=b.sampleRate*.35;while(i<n&&Math.abs(d[i])<.4)i++; corre=i<n?i/b.sampleRate-.1:0; tira=b }catch(e){await new Promise(r=>setTimeout(r,4000))} }
const VARIA={espada:.07,tiro:.05,vara:.05,pega:.10,dano:.08,bloqueo:.06,paso:.12,muere:.14,loot:.05}, FUERZA={pega:.85,paso:.9};
function deTira(n){ const q=TIRA[n]; if(!tira||!q)return false; const s=C.createBufferSource(),g=C.createGain(),v=VARIA[n]||0; s.buffer=tira;s.playbackRate.value=1+az(-v,v);g.gain.value=(FUERZA[n]||1)*(v?az(.85,1):1)*.95;s.connect(g).connect(B.efe);s.start(C.currentTime,Math.max(0,q[0]+corre-.006),q[1]+.03); return true; }
// musica y ambiente: cada pista guarda un cuarto de segundo de mas en cada borde, asi la vuelta no se nota
const PI={mus:null,amb:null},FALLO={}; function para(k,t=1.4){ const p=PI[k]; if(!p)return; PI[k]=null; p.fin=1; if(p.g){p.g.gain.cancelScheduledValues(C.currentTime);p.g.gain.setTargetAtTime(0,C.currentTime,t/3);setTimeout(()=>{try{p.s.stop()}catch(e){}p.s.disconnect();p.g.disconnect();p.s.buffer=null},t*1000+400)} }
async function toca(k,n,t=1.4){ const p=PI[k]={n}; const f=k==='mus'?`mus_${n}${MONO}.mp3`:`amb_${n}.mp3`; try{ const b=await abre(f); if(p.fin)return; const s=C.createBufferSource(),g=C.createGain(),l=(k==='mus'?VUELTA:VUELTAA)[n]; s.buffer=b;s.loop=true;s.loopStart=.27;s.loopEnd=.27+l; g.gain.setValueAtTime(0,C.currentTime);g.gain.linearRampToValueAtTime(1,C.currentTime+t); s.connect(g).connect(k==='mus'?B.ma:B.aa); s.start(0,.27);p.s=s;p.g=g }catch(e){ if(!p.fin){PI[k]=null;FALLO[f]=C.currentTime+30;FALLO[k]=C.currentTime+30} } }
const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function to(o){ const t=o.t,s=C.createOscillator(),g=C.createGain();s.type=o.w||'sine';s.frequency.setValueAtTime(o.f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+(o.a||.004)+o.d);env(g,t,o.a||.004,o.d,o.v);let n=s;if(o.lp){const l=C.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;s.connect(l);n=l}n.connect(g).connect(o.s||B.efr);s.start(t);s.stop(t+(o.a||.004)+o.d+.05); }
function ru(o){ const t=o.t,s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();s.buffer=RU;s.loop=true;f.type=o.w||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+(o.a||.004)+o.d);env(g,t,o.a||.004,o.d,o.v);s.connect(f).connect(g).connect(o.s||B.efr);s.start(t,Math.random()*1.5);s.stop(t+(o.a||.004)+o.d+.05); }
const metal=(t,v,k=1)=>{for(const[f,d]of[[1870,.16],[2790,.12],[4130,.08]])to({t,f:f*k*az(.97,1.03),d,v:v*.16,w:'triangle'})};
const FX={
 z_tajo(t){ru({t,f:700,f2:3000,q:1.1,a:.03,d:.13,v:.45});ru({t:t+.09,f:1800,f2:380,d:.12,v:.45});metal(t+.09,.5)},
 z_golpe(t){to({t,f:140,f2:32,d:.42,v:.95});ru({t,f:900,f2:90,w:'lowpass',a:.003,d:.34,v:.9});for(let i=0;i<3;i++)ru({t:t+.10+i*az(.05,.09),f:az(300,700),w:'lowpass',d:.07,v:.28})},
 z_soplo(t){ru({t,f:260,f2:1700,q:.8,a:.12,d:.26,v:.55});ru({t:t+.12,f:1500,f2:320,q:.8,a:.05,d:.3,v:.35})},
 z_metal(t){metal(t,1.3,.7);to({t,f:260,f2:140,d:.12,v:.3,w:'triangle'})},
 z_cadena(t){for(let i=0;i<8;i++)to({t:t+i*.032,f:az(1700,3300),d:.05,v:.12,w:'triangle'});ru({t,f:2600,q:2,a:.02,d:.26,v:.2})},
 z_roca(t){ru({t,f:220,f2:80,w:'lowpass',a:.03,d:.6,v:1});for(let i=0;i<7;i++)ru({t:t+.05+i*az(.04,.09),f:az(200,620),w:'lowpass',d:.08,v:.4})},
 z_raiz(t){for(let i=0;i<9;i++)ru({t:t+i*az(.02,.045),f:az(500,1700),q:3,d:.035,v:.42});ru({t,f:180,f2:90,w:'lowpass',a:.03,d:.35,v:.7})},
 z_campana(t){for(const[k,q,d]of[[1,1,1.8],[2.01,.5,1.2],[2.76,.32,.9]])to({t,f:392*k,a:.005,d,v:.20*q});ru({t,f:4200,q:.8,a:.1,d:.5,v:.05})},
 z_carga(t){to({t,f:90,f2:420,a:.3,d:.16,v:.3,w:'sawtooth',lp:900});ru({t,f:400,f2:3200,q:1.4,a:.32,d:.12,v:.3})},
 z_estrella(t){for(const[i,m]of[86,91,98].entries())to({t:t+i*.025,f:mtof(m),a:.004,d:.35,v:.10});ru({t,f:1200,f2:300,d:.14,v:.4})},
 z_chispa(t){ru({t,f:5200,f2:1500,d:.09,v:.35});for(let i=0;i<4;i++)ru({t:t+i*.018,f:az(2200,6200),q:4,d:.025,v:.4});to({t,f:900,f2:240,d:.09,v:.16,w:'sawtooth',lp:2400})},
 z_llama(t){ru({t,f:400,f2:1500,w:'lowpass',a:.05,d:.28,v:.5})},
 z_grave(t){to({t,f:44,f2:72,a:.5,d:.9,v:.7});to({t,f:330,f2:660,a:.4,d:.7,v:.07});ru({t,f:240,f2:900,q:.8,a:.5,d:.6,v:.3})},
 z_caida(t){to({t,f:1100,f2:110,a:.02,d:.75,v:.18});ru({t,f:2600,f2:240,q:.9,a:.1,d:.75,v:.45})},
 z_cristal(t){ru({t,f:6200,f2:2400,q:.7,d:.24,v:.5});for(let i=0;i<10;i++)to({t:t+i*az(.01,.04),f:az(1900,5200),d:az(.08,.3),v:.08,w:'triangle'})},
 z_alma(t){to({t,f:520,f2:760,a:.1,d:.35,v:.13});to({t:t+.03,f:783,f2:1130,a:.12,d:.32,v:.07});ru({t,f:1700,f2:700,q:3,a:.1,d:.3,v:.16})},
 z_puno(t){ru({t,f:560,f2:170,w:'lowpass',d:.07,v:.7});to({t,f:170,f2:58,d:.10,v:.5})},
 z_dragon(t){to({t,f:120,f2:62,a:.14,d:.85,v:.55,w:'sawtooth',lp:520});to({t,f:181,f2:88,a:.14,d:.8,v:.3,w:'sawtooth',lp:760});ru({t,f:700,f2:260,q:.9,a:.12,d:.8,v:.5})},
 z_eclipse(t){to({t,f:36,f2:58,a:1.5,d:.9,v:.85});to({t,f:54.5,f2:86,a:1.6,d:.8,v:.35,w:'sawtooth',lp:300});for(const[i,m]of[50,51,57].entries())to({t:t+i*.1,f:mtof(m),a:.9,d:1.3,v:.05,w:'sawtooth',lp:700});ru({t:t+.6,f:200,f2:1300,q:.8,a:1.4,d:.35,v:.5})},
 vortice(t){ru({t:t+.24,f:500,f2:2400,q:1.4,a:.05,d:.24,v:.3});to({t:t+.5,f:34,f2:86,a:1.3,d:1.15,v:.75});to({t:t+.5,f:51,f2:140,a:1.6,d:.9,v:.22,w:'sawtooth',lp:420});ru({t:t+.5,f:180,f2:1500,w:'bandpass',q:.9,a:1.5,d:1.0,v:.55});for(let i=0;i<7;i++)ru({t:t+.7+i*(.36-i*.022),f:420+i*130,f2:1100+i*240,q:2.2,a:.08,d:.12,v:.16+i*.02});ru({t:t+2.85,f:3200,f2:240,q:1.2,a:.02,d:.26,v:.5})},
 vorticeb(t){to({t,f:120,f2:28,d:.95,v:1.0});ru({t,f:1600,f2:90,w:'lowpass',a:.004,d:.75,v:1.0});ru({t:t+.02,f:4200,f2:700,d:.22,v:.45});for(let i=0;i<6;i++)ru({t:t+.18+i*az(.05,.10),f:az(260,620),w:'lowpass',d:.09,v:.35})},
 espada(t){ru({t,f:900,f2:3200,q:1.2,a:.03,d:.10,v:.35});ru({t:t+.10,f:1500,f2:400,d:.09,v:.5});to({t:t+.10,f:170,f2:70,d:.12,v:.4});metal(t+.10,.7)},
 tiro(t){ru({t,f:2600,f2:900,d:.06,v:.45});to({t,f:320,f2:90,d:.11,v:.35,w:'triangle'});ru({t:t+.03,f:3800,f2:1500,q:2,a:.02,d:.16,v:.16})},
 puno(t){ru({t,f:1100,f2:2600,q:1.1,a:.02,d:.07,v:.26});ru({t:t+.09,f:520,f2:170,w:'lowpass',d:.09,v:.75});to({t:t+.09,f:150,f2:52,d:.13,v:.55})},
 vara(t){to({t,f:520,f2:900,a:.02,d:.16,v:.2,w:'triangle'});ru({t,f:1200,f2:2600,q:2,a:.02,d:.14,v:.16})},
 pega(t){to({t,f:150,f2:55,d:.13,v:.5});ru({t,f:700,f2:250,d:.08,v:.45})},
 dano(t){to({t,f:120,f2:48,d:.18,v:.6});ru({t,f:420,f2:160,w:'lowpass',d:.13,v:.6})},
 bloqueo(t){metal(t,1,.8);ru({t,f:2400,d:.05,v:.35});to({t,f:210,f2:120,d:.08,v:.3,w:'triangle'})},
 fuego(t){ru({t,f:300,f2:1700,w:'lowpass',a:.12,d:.42,v:.75});ru({t:t+.16,f:900,f2:260,d:.4,v:.4});to({t:t+.12,f:95,f2:42,d:.4,v:.5})},
 hielo(t){ru({t,f:5200,f2:2600,q:.8,a:.02,d:.3,v:.24});for(let i=0;i<6;i++)to({t:t+i*.035,f:az(1700,3900),d:az(.12,.34),v:.085,w:'triangle'})},
 sagrado(t){for(const[i,m]of[74,81,86].entries())to({t:t+i*.04,f:mtof(m),a:.01,d:.5,v:.13});ru({t,f:3000,q:1,a:.03,d:.2,v:.1})},
 giro(t){for(let i=0;i<3;i++)ru({t:t+i*.09,f:700,f2:2600,q:1.4,a:.03,d:.09,v:.38});metal(t+.2,.6)},
 tierra(t){ru({t,f:260,f2:110,w:'lowpass',a:.02,d:.42,v:.9});to({t,f:75,f2:36,d:.4,v:.65})},
 rayo(t){ru({t,f:4200,f2:700,d:.16,v:.5});for(let i=0;i<4;i++)ru({t:t+.04+i*az(.03,.05),f:az(1800,5200),q:3,d:.04,v:.4});to({t,f:88,f2:44,d:.3,v:.4,w:'sawtooth',lp:500})},
 mejora(t){for(const[i,m]of[62,69,74].entries())to({t:t+i*.06,f:mtof(m),a:.03,d:.45,v:.13,w:'triangle'});ru({t,f:500,f2:2200,q:1.5,a:.18,d:.2,v:.13})},
 cura(t){for(const[i,m]of[74,78,81,86].entries())to({t:t+i*.065,f:mtof(m),a:.015,d:.55,v:.12})},
 pocion(t){for(let i=0;i<4;i++)to({t:t+i*.075,f:az(300,420)+i*70,f2:az(620,760)+i*90,d:.07,v:.2})},
 loot(t){for(let i=0;i<4;i++)to({t:t+i*.05,f:az(2500,3900),d:.12,v:.2,w:'triangle'});ru({t,f:900,d:.06,v:.3})},
 raro(t){for(const[i,m]of[69,73,76,81,85,88].entries())to({t:t+i*.085,f:mtof(m),a:.01,d:1.1,v:.13});ru({t,f:6000,q:.7,a:.3,d:.9,v:.05})},
 nivel(t){for(const[i,m]of[62,66,69,74].entries()){to({t:t+i*.11,f:mtof(m),a:.012,d:.4,v:.18,w:'triangle'})}for(const m of[62,69,74,78])to({t:t+.46,f:mtof(m),a:.03,d:1.4,v:.13,w:'triangle'});to({t:t+.46,f:73,d:.7,v:.4})},
 mision(t){for(const[i,m]of[74,81].entries())to({t:t+i*.13,f:mtof(m),a:.01,d:.7,v:.18,w:'triangle'})},
 muere(t){ru({t,f:800,f2:140,q:.9,a:.02,d:.4,v:.5});to({t:t+.12,f:110,f2:40,d:.26,v:.5})},
 jefe(t){to({t,f:58,f2:41,a:.02,d:1.3,v:.8});ru({t,f:200,f2:90,w:'lowpass',a:.05,d:1.1,v:.7})},
 caer(t){for(const[f,d]of[[146.8,3],[293,2.2],[349,1.8],[587,1.1]])to({t,f,d,v:.2});to({t,f:60,f2:32,d:1.2,v:.5})},
 dados(t){for(let i=0;i<9;i++)ru({t:t+i*az(.05,.085),f:az(1700,2900),q:4,d:.03,v:.42});to({t:t+.05,f:240,f2:170,d:.06,v:.2,w:'triangle'})},
 clic(t){to({t,f:880,f2:620,d:.035,v:.10,w:'triangle'});ru({t,f:2400,d:.02,v:.08})},
 paso(t){ru({t,f:az(300,430),f2:170,w:'lowpass',d:.06,v:.75})}
};
export const NOMBRES=Object.keys(FX);
// ---------- voces de monstruos, jefes y animales: un archivo chico por tipo, que se baja cuando ese tipo aparece cerca. Se guardan los ultimos 9
const MO=new Map(); let vivasM=[]; export const traeBicho=k=>{ if(!C||A.son<1||!SM[k])return; let q=MO.get(k); if(q){if(!q.b&&q.no&&C.currentTime>q.no){MO.delete(k);return traeBicho(k)} MO.delete(k);MO.set(k,q);return} MO.set(k,q={}); if(MO.size>9)MO.delete(MO.keys().next().value); abre('son_m_'+k+'.mp3').then(b=>{q.b=b}).catch(()=>{q.no=C.currentTime+20}) };
// parte: 0 ataque, 1 golpe o furia, 2 muerte. v: volumen por distancia; r: tono (los grandes mas graves); x: a que lado suena. Nunca mas de cuatro a la vez
export function bicho(k,parte,v=1,r=1,x=0){ if(OI.mudo||!C||C.state!=='running'||A.son<1||v<.04)return false; traeBicho(k); const q=MO.get(k),p=SM[k]&&SM[k][parte]; if(!q||!q.b||!p)return false; const t=C.currentTime; vivasM=vivasM.filter(z=>z>t); if(vivasM.length>=(parte===2?5:4))return false; const s=C.createBufferSource(),g=C.createGain(),R=r*az(.94,1.06); s.buffer=q.b;s.playbackRate.value=R;g.gain.value=v*(HA?.45:1)*.62; let f=s.connect(g); if(x&&C.createStereoPanner){const n=C.createStereoPanner();n.pan.value=x;f=f.connect(n)} f.connect(B.efe); s.start(t,p[0]-.03,p[1]+.08); vivasM.push(t+p[1]/R*.8); return true }
// el martillo del herrero: mas bajito mientras mas lejos
export function yunque(v){ if(!C||C.state!=='running'||A.son<1||v<.04)return; const t=C.currentTime+.003; metal(t,.75*v);ru({t,f:2600,f2:900,q:1.4,a:.002,d:.05,v:.3*v});to({t,f:150,f2:80,d:.07,v:.3*v}) }
// ---------- los hechizos: una tira propia (son_hech.mp3), que baja sola poco despues de entrar. Mientras no llega suena lo de siempre
let tiraH=null,pidH=0,vivasH=[]; export const traeHech=()=>{ if(pidH||!C||A.son<1)return; pidH=1; abre('son_hech.mp3').then(b=>{tiraH=b}).catch(()=>{setTimeout(()=>{pidH=0},2e4)}) };
const VIEJO={fuego:'fuego',hielo:'hielo',rayo:'rayo',tierra:'tierra',santo:'sagrado',muerte:'tierra',espada:'giro',escudo:'bloqueo',oso:'tierra'};
function deHech(k){ traeHech(); const q=SH[k]; if(!tiraH||!q)return false; const t=C.currentTime; vivasH=vivasH.filter(z=>z>t); if(vivasH.length>=4||t-(ult[k]||-9)<.12)return true; ult[k]=t; const s=C.createBufferSource(),g=C.createGain(),R=az(.94,1.06); s.buffer=tiraH;s.playbackRate.value=R;g.gain.value=vivasH.length?.5:.72;s.connect(g).connect(B.efe);s.start(t,q[0]-.02,q[1]+.05);vivasH.push(t+Math.min(1.2,q[1]/R)); return true }
export function suena(n,v){ if(__PRUEBA__&&window.SONS)window.SONS.push([window.FR|0,n]); if(OI.mudo)return; if(OI.g&&!OI.h)OI.so(n); if(n[1]==='_'&&n[0]==='h'){ if(!C||C.state!=='running'||A.son<1)return; if(deHech(n.slice(2)))return; n=VIEJO[n.slice(2,-1)] } if(!C||C.state!=='running'||A.son<1||!FX[n])return; const t=C.currentTime; if(t-(ult[n]||-9)<(n==='paso'?.12:.06))return; ult[n]=t; if(!deTira(n))FX[n](t+.003); }
// lo que tarda el telefono entre pedir un sonido y que se oiga: los pasos se piden ese poquito antes
export const retraso=()=>C?Math.min(.18,Math.max(.012,(C.baseLatency||0)+(C.outputLatency||.02))):0;
export const _cuerda=cuerda;
export const prueba=(n,t)=>FX[n](t);
// ---------- instrumentos de la musica
const CU={}; function cuerda(m){ if(CU[m])return CU[m]; const r=C.sampleRate,f=mtof(m),n=r*2.2|0,b=C.createBuffer(1,n,r),d=b.getChannelData(0),P=r/f,N=Math.floor(P-.5),q=new Float32Array(N+1); let y=0;for(let i=0;i<=N;i++){y+=((Math.random()*2-1)-y)*.55;q[i]=y} const fr=N+1.5-P;/* retardo exacto: sin esto quedaba desafinada */ let k=0,a=0;const am=m>70?.9955:.9978; for(let i=0;i<n;i++){const j=(k+1)%(N+1),o=q[k]*(1-fr)+q[j]*fr;d[i]=o*Math.min(1,(n-i)/(r*.2));q[k]=(o*.5+a*.5)*am;a=o;k=j} return CU[m]=b; }
const pulsa=(m,t,v)=>{const s=C.createBufferSource(),g=C.createGain(),f=C.createBiquadFilter();s.buffer=cuerda(m);f.type='lowpass';f.frequency.value=2600;g.gain.value=v*1.5;s.connect(f).connect(g).connect(B.tm);s.start(t)};
const flauta=(m,t,d,v)=>{const s=C.createOscillator(),l=C.createOscillator(),lg=C.createGain(),g=C.createGain(),f=C.createBiquadFilter(),h=mtof(m);s.type='triangle';s.frequency.value=h;l.frequency.value=4.7;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(h*.006,t+.5);l.connect(lg).connect(s.frequency);f.type='lowpass';f.frequency.value=h*2.6;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setValueAtTime(v,t+Math.max(.1,d-.12));g.gain.linearRampToValueAtTime(0,t+d+.16);s.connect(f).connect(g).connect(B.tm);for(const o of[s,l]){o.start(t);o.stop(t+d+.2)}};
const manto=(L,t,d,v,c=520)=>{const f=C.createBiquadFilter(),g=C.createGain();f.type='lowpass';f.frequency.value=c;f.Q.value=.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(0,t+d*1.2);f.connect(g).connect(B.tm);for(const m of L)for(const k of[-5,6]){const s=C.createOscillator();s.type='sawtooth';s.frequency.value=mtof(m);s.detune.value=k;s.connect(f);s.start(t);s.stop(t+d*1.25)}};
const campana=(m,t,v)=>{for(const[k,q,d]of[[1,1,3.4],[2.01,.5,2.2],[2.76,.32,1.5],[5.4,.12,.7]])to({t,f:mtof(m)*k,a:.005,d,v:v*q,s:B.tm})};
const tambor=(t,v,f=78)=>{to({t,f,f2:f*.52,d:.32,v,s:B.tm});ru({t,f:240,w:'lowpass',d:.07,v:v*.5,s:B.tm})};
// acordes: [bajo, notas]; melodia: [pulso, duracion, nota] sobre todo el ciclo
const re=[38,[50,57,62,65]],fa=[41,[53,57,60,65]],doM=[36,[52,55,60,64]],sib=[34,[50,53,58,62]],la=[33,[52,57,61,64]],lam=[33,[52,57,60,64]],sol=[31,[50,55,58,62]],solM=[43,[50,55,59,62]];
const TE={
 pueblo:{bpm:72,p:6,ac:[re,doM,sib,la,re,fa,solM,la],ar:[0,2,3,1,3,2],v:.17,man:.017,mel:[[0,3,74],[3,1,72],[4,2,69],[6,3,72],[9,3,67],[12,2,70],[14,1,69],[15,3,65],[18,6,64],[24,3,69],[27,1,72],[28,2,74],[30,3,77],[33,3,76],[36,2,74],[38,1,71],[39,3,74],[42,6,73]]},
 puerto:{bpm:80,p:6,ac:[re,solM,re,doM,fa,doM,re,re],ar:[0,3,2,1,2,3],v:.17,man:.014,mel:[[0,2,69],[2,1,74],[3,3,77],[6,2,74],[8,1,71],[9,3,67],[12,3,69],[15,3,65],[18,6,64],[24,2,69],[26,1,72],[27,3,77],[30,2,76],[32,1,72],[33,3,67],[36,3,69],[39,1,65],[40,2,64],[42,6,62]]},
 bosque:{bpm:54,p:6,ac:[re,re,sib,la,re,sol,la,re],ar:[0,null,2,null,3,null],v:.12,man:.022,mel:[[3,3,69],[9,3,65],[12,2,62],[14,4,64],[27,3,74],[30,3,70],[36,4,69],[42,5,62]]},
 cripta:{bpm:46,p:4,ac:[[26,[38,45]],[26,[38,45,46]],[27,[39,46]],[26,[38,45]]],ar:[null],v:0,man:.030,oscuro:1,cam:[[2,62],[7,63],[10,57]]},
 jefe:{bpm:104,p:4,ac:[re,re,sib,la],ar:[0,0,1,0],v:.13,man:.024,bajo:1,tam:1}
};
function compas(q,n,t){ const b=60/q.bpm,i=n%q.ac.length,vu=(n/q.ac.length|0),[bj,N]=q.ac[i]; if(q.man)manto(q.oscuro?N:[bj+12,N[1],N[2]],t,b*q.p,q.man,q.oscuro?330:540); if(q.oscuro){to({t,f:mtof(bj),a:b,d:b*q.p*1.1,v:.10,s:B.tm});for(const[c,m]of q.cam)if((n%4)*4===c-c%4)campana(m,t+(c%4)*b,.05)}
  if(q.v){ if(!q.tam)pulsa(bj+12,t,q.v*1.1); const d=q.tam?2:1; for(let k=0;k<q.p*d;k++){const a=q.ar[k%q.ar.length];if(a===null)continue;if(!q.tam&&k===0)continue;pulsa(N[a%N.length]+(q.tam?-12:0),t+k*b/d+az(0,.012),q.v*(k%3?.72:1)*az(.85,1.05))} }
  if(q.tam){for(const[k,v]of[[0,.5],[1.5,.28],[2,.42],[3,.3],[3.5,.36]])tambor(t+k*b,v)}
  if(q.mel&&vu%3!==2){for(const[p,d,m]of q.mel)if(p>=i*q.p&&p<(i+1)*q.p)vu%3?pulsa(m,t+(p-i*q.p)*b,q.v*1.15):flauta(m,t+(p-i*q.p)*b,d*b*.94,.055)} return b*q.p; }
export function agenda(q,n,t){return compas(TE[q],n,t)}
let quiere='',desde=0,pide=''; export function pasoSon(dt,zona){ if(!C||C.state!=='running')return; const t=C.currentTime;
  // no salta de una musica a otra por un instante: al jefe entra pronto y de el sale con calma
  if(zona!==pide){pide=zona;desde=t} if(!quiere||pide!==quiere&&t-desde>(pide==='jefe'?.25:quiere==='jefe'?5:1.2))quiere=pide; const q=quiere,lug=q==='jefe'?(amb||'cripta'):q;
  if(q==='cripta'||q==='bosque')trae(`mus_jefe${MONO}.mp3`).catch(()=>0);
  if(A.mus>0&&!(FALLO.mus>t)){ if(!PI.mus||PI.mus.n!==q){para('mus',q==='jefe'?.6:1.8);callaCodigo();toca('mus',q,q==='jefe'?.3:1.8)} } else para('mus');
  if(A.amb>0&&!(FALLO.amb>t)){ if(!PI.amb||PI.amb.n!==lug){para('amb',2);ambiente('');toca('amb',lug,2)} amb=lug } else para('amb');
  if(A.mus>0&&FALLO.mus>t)deCodigo(q,t); if(A.amb>0&&FALLO.amb>t)ambCodigo(dt,lug); }
const callaCodigo=()=>{if(tema){tema='';B.tm.disconnect();B.tm=C.createGain();B.tm.connect(B.mus)}};
function deCodigo(zona,t){ if(zona!==tema&&!fuera){ if(tema){fuera=1;B.tm.gain.setTargetAtTime(0,t,zona==='jefe'?.25:.8);setTimeout(()=>{B.tm.disconnect();B.tm=C.createGain();B.tm.connect(B.mus);fuera=0;tema='';},zona==='jefe'?700:2600)}else{tema=zona;paso=0;tm=t+.4} } else if(!fuera&&tema&&t>tm-1.2){ if(tm<t)tm=t+.1; tm+=compas(TE[tema],paso++,tm) } }
function ambCodigo(dt,zona){ ambiente(zona); if((T=(T||0)-dt)<0){ T=az(1.2,5); const d=B.amb,x=t+.05; if(amb==='cripta')to({t:x,f:az(900,1500),f2:az(1700,2400),d:.05,v:.10,s:d}),to({t:x,f:az(900,1500),d:.05,v:.05,s:rev}); else if(amb==='bosque'&&Math.random()<.35){const f=az(330,390);to({t:x,f,a:.05,d:.28,v:.07,s:d});to({t:x+.42,f:f*.94,a:.07,d:.5,v:.07,s:d})} else if(amb!=='puerto')for(let k=0;k<5;k++)to({t:x+k*.055,f:4300,a:.01,d:.03,v:.014,s:d}) } }
// viento, mar o eco de fondo: ruido suave que sube y baja
let ambC=''; function ambiente(z){ if(z===ambC)return; ambC=z; if(z)amb=z; const t=C.currentTime; for(const[s,g,l]of AM){g.gain.setTargetAtTime(0,t,.9);setTimeout(()=>{s.stop();l.stop();g.disconnect()},4500)} AM=[]; for(const[f,q,v,h,k]of{pueblo:[[330,.7,.10,.07,.6]],bosque:[[420,.6,.13,.09,.6],[2600,.5,.018,.13,.7]],puerto:[[380,.5,.17,.13,.8],[1500,.5,.045,.13,.9]],cripta:[[120,.8,.26,.05,.5]]}[z]||[]){const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain(),l=C.createOscillator(),lg=C.createGain(),o=C.createGain();s.buffer=RU;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+3);o.gain.value=v;l.frequency.value=h*az(.9,1.1);lg.gain.value=v*k;l.connect(lg).connect(o.gain);s.connect(b).connect(o).connect(g).connect(B.amb);s.start(t,Math.random());l.start(t);AM.push([s,g,l])} }
export function arrancaSon(){ const des=()=>{ if(!C)try{monta(new(window.AudioContext||window.webkitAudioContext)())}catch(e){return} if(C.state!=='running'&&!document.hidden)C.resume().catch(()=>0) }; for(const n of['pointerdown','pointerup','keydown','touchend'])addEventListener(n,des,true); des(); document.addEventListener('visibilitychange',()=>{if(C)document.hidden?C.suspend():C.resume().catch(()=>0)});
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.closest('#barra')&&b.id!=='usa')suena('clic')},true); }
export const estadoSon=()=>({c:C&&C.state,q:quiere,mus:PI.mus&&PI.mus.n+(PI.mus.s?' suena':' baja'),amb:PI.amb&&PI.amb.n+(PI.amb.s?' suena':' baja'),tira:!!tira,corre,fallo:{...FALLO},tema}); export const _mide=()=>{const a=C.createAnalyser();a.fftSize=32768;M.connect(a);return()=>{const d=new Float32Array(32768);a.getFloatTimeDomainData(d);let e=0,p=0;for(const v of d){e+=v*v;p=Math.max(p,Math.abs(v))}return[Math.round(20*Math.log10(Math.sqrt(e/32768)+1e-9)),+p.toFixed(2)]}};
