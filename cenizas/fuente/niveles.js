// Cada ciudad tiene su propia escalera: cerca de la puerta lo facil, mas lejos lo medio y al fondo lo dificil. Nadie esta obligado a mudarse para subir
import {REG} from './datos.mjs'; import {MISM} from './mis-mundo.js'; import * as UL from './mis-ult.js';
const MIN=8,MAX=300,HONDO=1.6,LEJOS=300;
// cuevas que piden las misiones o las aventuras: esas no cambian de nivel
const PEDIDAS=()=>new Set([...(JSON.stringify([MISM,Object.values(UL)]).match(/jefe_\d+/g)||[]).map(k=>+k.slice(5)),13,72,78,107]);
export const RANGO={}; const FIJAS=166; // las cuevas que se agregaron despues traen su nivel puesto y no mueven el de las demas
export function escalera(D){ if(D.esca)return; D.esca=1; const F=new Set([...PEDIDAS()].map(i=>D.PIS[i]&&D.PIS[i].c));for(const m of[...MISM,...UL.MISU])for(const o of m.obj)if(o.en&&o.m)D.CUE.forEach((q,i)=>{if(Math.hypot(q.x+1000-o.en[0],q.y-o.en[1])<2)F.add(i)}); const dc=(q,c)=>Math.hypot(q.x-c.x,q.y-c.y);
  D.CI.forEach(c=>{ const N=D.CUE.filter((q,i)=>i<FIJAS&&q.x>0&&q.pisos.length&&dc(q,c)<LEJOS&&D.CI.every(z=>dc(q,z)>=dc(q,c))).sort((a,b)=>dc(a,c)-dc(b,c)), L=N.filter(q=>!F.has(D.CUE.indexOf(q))&&!q.nom&&!q.otro);
    // las de mas pisos, un poco mas arriba en la escalera: asi el fondo de cada ciudad es de verdad hondo
    const O=L.map((q,i)=>[q,i+(q.pisos.length-1)*1.2]).sort((a,b)=>a[1]-b[1]).map(q=>q[0]); 
    // se llenan los huecos mas grandes entre lo que ya hay
    const Y=N.filter(q=>!L.includes(q)).flatMap(q=>q.pisos.map(k=>D.PIS[k].ni)).filter(v=>v<MAX*1.2),B=O.length?[MIN]:[]; while(B.length<O.length){const S=[...Y,...B,MAX*1.45].filter(v=>v>=MIN).sort((a,b)=>a-b);let g=0,v=MIN;for(let i=1;i<S.length;i++)if(S[i]/S[i-1]>g){g=S[i]/S[i-1];v=Math.sqrt(S[i]*S[i-1])}B.push(v)} B.sort((a,b)=>a-b);
    O.forEach((q,i)=>{ const b=B[i]; q.ni=Math.round(b); q.pisos.forEach((k,p)=>{D.PIS[k].ni=Math.min(480,Math.round(b*Math.pow(HONDO,p)))}) });
    const T=N.flatMap(q=>q.pisos.map(k=>D.PIS[k].ni)); RANGO[c.k]=[MIN,Math.max(...T)]; }); }
// nivel de lo que anda suelto en un punto de la superficie
export function nivelS(D,x,y,R){ let m=1e9; for(const c of D.CI){const u=Math.max(c.x0-x,0,x-c.x1),v=Math.max(c.y0-y,0,y-c.y1);if(u<50&&v<50)m=Math.min(m,Math.hypot(u,v))} return m<27?Math.min(R[5],11):m<46?Math.min(R[5],28):R[5]; }
// lo facil de cada tierra
export const FACIL={pradera:['lobo','bandido','ballestero','trol','bandido'],granja:['rata','lobo'],bosque:['lobo','arana','bandido','trol'],montana:['lobo','enanoj','minoj','trol'],cementerio:['esqueleto','acolito','esq2'],playa:['cangrejo','grume','pirata'],otonal:['lobo','arana','cultn','gargn'],elfico:['elfoj','lobo','elfo'],pantano:['lagaj','arana','ahogado','lagarto'],
 volcan:['quemado','dembn','quem2'],desierto:['escor','lobar','escarj','bandidoa'],canon:['escor','minoj','orcor','bandidoa'],selva:['lagaj','arana','panteraj','lagarto'],nieve:['lobez','barbj','yetij'],glaciar:['lobez','barbj','yetij'],estepa:['orcor','lobar','minoj','orcoe'],ruina:['esqueleto','mutn','cultn','golen'],purpura:[],pesadilla:[]};
// lo que ronda junto a la muralla de cada ciudad: cada una tiene lo suyo
export const FACILC={valdoria:['lobo','bandido','ballestero'],lirien:['retono','jade','trolj'],khazgar:['enanoj','golgra','minoj'],aelunor:['elfoj','arana','jade'],vadoscuro:['lagaj','ahoj'],darzahir:['escor','lobar'],sekhara:['escani','momij'],edrath:['becerro','escudj'],puertoselva:['panteraj','lagaj','arana'],corsaria:['cangrejo','grume'],skarnheim:['lobez','barbj'],yelmar:['mutn','cultn','esqueleto'],minaferro:['orcor','golcha'],rathmoor:['cultn','arana','gargj'],issara:['ladronz','lobar']};
export function ciudadS(D,x,y){ let m=46,k=''; for(const c of D.CI){const d=Math.hypot(Math.max(c.x0-x,0,x-c.x1),Math.max(c.y0-y,0,y-c.y1));if(d<m){m=d;k=c.k}} return k }
