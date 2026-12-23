// Por donde te persiguen en el mundo abierto: mapa de distancias alrededor del heroe, casillas de medio metro.
// Se calcula por pedacitos en varios cuadros y se cambia de golpe cuando esta listo, asi nunca hay una pausa.
const N=64,M=N/2,CEL=256; const libre=new Uint8Array(CEL*CEL),llave=new Int32Array(CEL*CEL).fill(-1);
let act=null,obra=null,pared=null; const hueco=()=>({ox:0,oy:0,D:new Int16Array(N*N),Q:new Int32Array(N*N),n:0,h:0}); let A=hueco(),B=hueco();
const pasa=(cx,cy)=>{ const k=(cx&255)+(cy&255)*CEL,v=cx*100003+cy|0; if(llave[k]!==v){llave[k]=v;libre[k]=pared(cx/2+.25,cy/2+.25)?0:1} return libre[k] };
export const conPared=f=>{pared=f}, olvidaSuelo=()=>{llave.fill(-1);act=obra=null};
export function avanza(p,tope=200){ const cx=Math.floor(p.x*2),cy=Math.floor(p.y*2);
  if(!obra){ if(act&&act.cx===cx&&act.cy===cy)return; obra=act===A?B:A; Object.assign(obra,{cx,cy,ox:cx-M,oy:cy-M,n:1,h:0}); obra.D.fill(999);obra.D[M+M*N]=0;obra.Q[0]=M+M*N; }
  const o=obra; let c=0; while(o.h<o.n&&c<tope){ const k=o.Q[o.h++],i=k%N,j=k/N|0,d=o.D[k]+1; c++; for(let z=0;z<4;z++){ const u=i+(z===0)-(z===1),w=j+(z===2)-(z===3); if(u<0||w<0||u>=N||w>=N)continue; const n=u+w*N; if(o.D[n]===999&&pasa(o.ox+u,o.oy+w)){o.D[n]=d;o.Q[o.n++]=n} } }
  if(o.h>=o.n){act=o;obra=null} }
const en=(x,y)=>{ if(!act)return -1; const i=Math.floor(x*2)-act.ox,j=Math.floor(y*2)-act.oy; return i<0||j<0||i>=N||j>=N?-1:i+j*N };
const baja=k=>{ const i=k%N,j=k/N|0,D=act.D; let m=D[k]===0?999:D[k],t=-1; for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){ const u=i+a,w=j+b; if(!a&&!b||u<0||w<0||u>=N||w>=N)continue; const n=u+w*N; if(D[n]<m&&(!a||!b||D[i+a+j*N]<999&&D[i+(j+b)*N]<999)){m=D[n];t=n} } return t };
const punto=k=>({x:(act.ox+k%N)/2+.25,y:(act.oy+(k/N|0))/2+.25});
// siguiente paso de quien persigue al heroe
export function hacia(e){ const k=en(e.x,e.y); if(k<0)return null; const t=baja(k); return t<0||act.D[t]>=999?null:punto(t) }
// primer paso del heroe para llegar a un objetivo escondido
export function primero(o){ let k=en(o.x,o.y); if(k<0)return null; if(act.D[k]===999){let b=-1;for(const d of[1,-1,N,-N])if(act.D[k+d]<(b<0?999:act.D[b]))b=k+d;if(b<0)return null;k=b} let g=0; while(act.D[k]>2&&g++<400){const t=baja(k);if(t<0)return null;k=t} return punto(k) }
