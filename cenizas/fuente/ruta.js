// Camino a pie hasta un punto: busca por casillas de medio metro y luego endereza las esquinas.
export function ruta(a,b,pared){ const N=100,M=.5,x0=a.x-N*M/2,y0=a.y-N*M/2,V=new Uint8Array(N*N),D=new Int32Array(N*N).fill(-1);
  const cx=i=>x0+(i+.5)*M,cy=j=>y0+(j+.5)*M,li=k=>{if(!V[k])V[k]=pared(cx(k%N),cy(k/N|0))?2:1;return V[k]===1},pasa=(p,q)=>{const l=Math.hypot(q.x-p.x,q.y-p.y),n=Math.ceil(l/.16);for(let i=1;i<=n;i++)if(pared(p.x+(q.x-p.x)*i/n,p.y+(q.y-p.y)*i/n))return false;return true};
  if(Math.hypot(b.x-a.x,b.y-a.y)<24&&pasa(a,b))return[{x:b.x,y:b.y}];
  const ki=Math.max(0,Math.min(N-1,Math.floor((b.x-x0)/M))),kj=Math.max(0,Math.min(N-1,Math.floor((b.y-y0)/M))),fin=ki+kj*N; const s=(N>>1)+(N>>1)*N,Q=[]; let mej=-1,md=1e9;
  // la casilla propia puede quedar pegada a un muro: se sale por las vecinas a las que se llega andando
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const k=s+i+j*N;if(li(k)&&pasa(a,{x:cx(k%N),y:cy(k/N|0)})){D[k]=k;Q.push(k)}}
  for(let q=0;q<Q.length;q++){ const k=Q[q],i=k%N,j=k/N|0,d=Math.hypot(i-ki,j-kj); if(d<md){md=d;mej=k} if(k===fin)break; for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=i+u,n=j+v,w=m+n*N;if(m<0||n<0||m>=N||n>=N||D[w]>=0||!li(w)||pared(cx(i)+u*M/2,cy(j)+v*M/2))continue;D[w]=k;Q.push(w)} }
  if(mej<0)return null; const L=[]; for(let k=mej;;k=D[k]){L.push({x:cx(k%N),y:cy(k/N|0)});if(D[k]===k)break} L.reverse(); if(mej===fin&&!pared(b.x,b.y))L.push({x:b.x,y:b.y});
  const R=[]; let p=a; for(let i=0;i<L.length;){let j=Math.min(L.length-1,i+40);while(j>i&&!pasa(p,L[j]))j--;R.push(p=L[j]);i=j+1} return R; }
