// ciudades con plano propio: muralla de contorno irregular, calles curvas, rio, barrios. Cada plano son datos; el armador es el mismo para todas.
export const MEDC={c1:[4.6,4.2,3.2],c2:[6.2,4.6,3.8],c3:[8.4,5.4,4.4],c4:[5.8,4.8,5.6],c5:[7.6,5.2,5.8],ti:[7,5,4.4],de:[11.4,6.4,5],te:[8.2,6.8,5.2],tab:[10,6.2,6],cas:[15,8.2,5.6],mol:[6.2,4.6,3.8]};
export const PLANO={
 valdoria:{ mu:'piedra',
  poly:[[712,828],[792,828],[792,844],[832,844],[832,880],[844,880],[844,932],[832,932],[832,976],[816,976],[816,984],[736,984],[736,968],[704,968],[704,948],[684,948],[684,876],[692,876],[692,848],[712,848]],
  pu:[[760,828],[760,984],[684,902],[844,902]],
  rio:[[799,1000],[800,972],[794,954],[792,938],[797,922],[804,908],[803,892],[790,876],[772,862],[750,850],[732,840],[726,814]],
  plazas:[[758,895,23,8.6],[746,902,8,3],[762,903,6,4],[818,925,11,4.4]],
  calles:[
   {p:[[760,814],[760,832],[757,846],[755,862],[757,876],[760,890]],w:2.3},
   {p:[[778,897],[785,908],[781,920],[772,934],[763,948],[760,962],[760,998]],w:2.2},
   {p:[[670,902],[694,901],[708,897],[724,899],[742,898]],w:2.3},
   {p:[[776,897],[792,899],[804,900],[820,898],[836,902],[858,902]],w:2.3},
   {p:[[820,898],[823,910],[818,922]],w:2.2},
   {p:[[812,924],[795,926],[782,921]],w:1.9},
   {p:[[708,898],[703,912],[706,926],[717,940],[730,949],[746,950],[763,947]],w:1.9},
   {p:[[704,914],[722,920],[742,925],[758,925],[775,929]],w:1.8},
   {p:[[704,897],[698,884],[701,870],[713,860],[728,858],[742,866],[755,870]],w:1.6,t:'tierra'},
   {p:[[700,874],[718,876],[736,881],[757,878]],w:1.4,t:'tierra'},
   {p:[[836,902],[831,886],[822,872],[806,862],[790,852],[776,843],[760,838]],w:2.0},
   {p:[[827,923],[828,938],[822,949],[808,953],[806,966],[808,978]],w:1.5,t:'tierra'},
   {p:[[760,962],[742,965],[728,960],[718,942]],w:1.6}],
  puentes:[[755.5,852,'v',12,4.6],[803.8,899.6,'h',12,4.6],[794.6,926,'h',12,3.8]],
  fijos:[['te',762,906],['de',746.4,904],['ti',774.2,903.2],['tab',729.4,902.8],['cas',818,930.4],['mol',790.4,883.4]],
  objetos:[['reloj',755,907],['forja',716,902.6],['fuente',760,895.4],['puesto0',743,888.6],['puesto1',747.4,889.4],['puesto2',769.6,888.8],['puesto3',774,889.8],['puesto2',736.6,892.4],['carreta',739.6,894.6],['cartel',767.6,900.6],['abreva',738.4,901.6],['bandera0',757,904.4],['bandera0',767,904.4],['brasero',759,904.6],['brasero',765,904.6],['farola',753,898.8],['farola',771,898.4],['farola',752.4,891.6],['farola',765.8,891.2],['banco_',755.6,892.2],['banco_',764.4,899],['flores0',750,897.6],['flores1',770.4,894.4],
   ['estatua',811.6,926.6],['estatua',824.4,926.6],['seto',812,929.2],['seto',824,929.2],['flores0',809,923],['flores1',827,920.6],['bandera0',814.6,928.8],['bandera0',821.4,928.8],['fuente',806.4,928.4],
   ['barril',724,902.2],['monton',736,903.4],['barril',711.8,903.2],['lena',712.2,905.4]],
  verdes:[{t:'estanque',x:820.5,y:961,a:5.4,b:3.2},{t:'camposanto',x:780,y:962,a:8,b:8}],
  // barrio segun el lado del rio y la altura
  barrio:(x,y,este)=>y<896?(este?'rico':x>742&&y>880?'centro':'pobre'):este?'parque':x>734&&y<934?'centro':'taller',
  tipos:{rico:[['c3','valdoria'],['c3','edrath'],['c5','valdob'],['c2','edrath'],['c4','valdoria']],pobre:[['c1','valdoria'],['c1','vadoscuro'],['c1','valdob'],['c1','vadoscuro'],['c2','vadoscuro']],centro:[['c4','valdob'],['c4','valdoria'],['c5','valdob'],['c2','valdob']],taller:[['c1','valdoria'],['c2','valdoria'],['c1','valdob'],['c4','valdob'],['c2','valdob']],parque:[['c2','valdoria'],['c3','valdoria'],['c4','valdoria']]},
  adorno:{rico:['seto','flores0','flores1','banco_','seto','arb1','estatua'],pobre:['tended','huerto','barril','lena','monton','cajon','tended'],centro:['barril','cajon','flores0','lena','monton','banco_'],taller:['lena','huerto','barril','tended','carreta','monton'],parque:['flores1','banco_','seto','arb1']},
  arbol:{rico:['roble1','arb1','arb0'],pobre:['seco2','arb0','mata1','tocon'],centro:['roble0','arb0'],taller:['roble0','roble1','arb0','mata0'],parque:['roble0','roble1','roble2','arb1','arb0','mata0']}, denso:{rico:5,pobre:7,centro:6,taller:5.4,parque:3.7} }
};
export function curva(Q,paso=.35){ const p=t=>{const i=Math.min(Q.length-2,Math.floor(t)),u=t-i,g=q=>Q[Math.max(0,Math.min(Q.length-1,q))],[A,B,C,D]=[g(i-1),g(i),g(i+1),g(i+2)];return[0,1].map(k=>.5*(2*B[k]+(C[k]-A[k])*u+(2*A[k]-5*B[k]+4*C[k]-D[k])*u*u+(3*B[k]-A[k]-3*C[k]+D[k])*u*u*u))}; const L=[Q[0]]; for(let t=0;t<=Q.length-1+1e-6;t+=.004){const q=p(Math.min(t,Q.length-1.0001)),a=L[L.length-1];if(Math.hypot(q[0]-a[0],q[1]-a[1])>=paso)L.push(q)} return L; }
export function arma(c,{S,ter,fl,reg,I,pon,rnd,U,el,fb,caj}){
  const P=PLANO[c.k],xs=P.poly.map(p=>p[0]),ys=P.poly.map(p=>p[1]),X0=Math.min(...xs)-16,Y0=Math.min(...ys)-16,X1=Math.max(...xs)+16,Y1=Math.max(...ys)+16,w=X1-X0,h=Y1-Y0,occ=new Uint8Array(w*h),O=(x,y)=>{x=Math.floor(x)-X0;y=Math.floor(y)-Y0;return x<0||y<0||x>=w||y>=h?4:occ[y*w+x]},pone=(x,y,v)=>{x=Math.floor(x)-X0;y=Math.floor(y)-Y0;if(x>=0&&y>=0&&x<w&&y<h)occ[y*w+x]=v};
  const den=(x,y)=>{let r=false;const p=P.poly;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[e,f]=p[j];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)r=!r}return r};
  const C={k:c.k,n:c.n,li:c.li,x:c.x,y:c.y,x0:Math.min(...xs)-3,x1:Math.max(...xs)+3,y0:Math.min(...ys)-3,y1:Math.max(...ys)+3,ed:[],npc:[],pu:P.pu,ca:[]};
  const pi=(x,y,t,f)=>{const i=I(x,y);if(t!==null)ter[i]=t;fl[i]=(fl[i]&~9)|f;if(reg[i]===255)reg[i]=0};
  for(let y=Y0+8;y<Y1-8;y++)for(let x=X0+8;x<X1-8;x++){const a=den(x+.5,y+.5);let m=9;for(let i=0,j=P.poly.length-1;i<P.poly.length;j=i++){const[a,b]=P.poly[i],[e,f]=P.poly[j],q=Math.hypot(x+.5-Math.max(Math.min(a,e),Math.min(Math.max(a,e),x+.5)),y+.5-Math.max(Math.min(b,f),Math.min(Math.max(b,f),y+.5)));if(q<m)m=q} if(a||m<8)pi(x,y,a?(fb(x/9,y/9,301,2)>.60?S.prado:S[c.base]):null,a?6:2); if(!a||m<2)pone(x,y,4)}
  const bar=(x,y)=>P.barrio(x,y,este(x,y)); const R=P.rio?curva(P.rio,.4):[]; const este=(x,y)=>{let m=1e9,q=0;for(const r of R){const d=Math.abs(r[1]-y)+Math.abs(r[0]-x)*.3;if(d<m){m=d;q=r[0]}}return x>q};
  for(const[x,y]of R){const r=2.5+fb(x/9,y/9,311,2)*.9;for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++){const u=Math.floor(x+a),v=Math.floor(y+b),d=Math.hypot(u+.5-x,v+.5-y);if(d<r){const i=I(u,v);ter[i]=S.agua;fl[i]=8|(den(u+.5,v+.5)?4:0);pone(u,v,3)}else if(d<r+1&&O(u,v)!==3&&ter[I(u,v)]!==S.agua){ter[I(u,v)]=S.tierra}}}
  for(const V of P.verdes||[])if(V.t==='estanque'){for(let b=-V.b-2;b<=V.b+2;b++)for(let a=-V.a-2;a<=V.a+2;a++){const u=Math.floor(V.x+a),v=Math.floor(V.y+b),d=Math.hypot((u+.5-V.x)/V.a,(v+.5-V.y)/V.b)+(fb(u/4,v/4,321,2)-.5)*.3;if(d<1){ter[I(u,v)]=S.agua;fl[I(u,v)]=12;pone(u,v,3)}else if(d<1.35)pone(u,v,1)}}
    else for(let b=-V.b;b<V.b;b++)for(let a=-V.a;a<V.a;a++)if(O(V.x+a,V.y+b)===0){pone(V.x+a,V.y+b,5);if(fb((V.x+a)/5,(V.y+b)/5,331,2)>.5)ter[I(V.x+a,V.y+b)]=S.tierra}
  const calle=(x,y,r,t)=>{for(let b=-6;b<=6;b++)for(let a=-6;a<=6;a++){const u=Math.floor(x+a),v=Math.floor(y+b);if(Math.hypot(u+.5-x,v+.5-y)>r+(fb(u/5,v/5,341,2)-.5)*.9)continue;if(O(u,v)===3)continue;const i=I(u,v);if(fl[i]&8)continue;pi(u,v,ter[i]===S[c.calle]&&t!==S[c.calle]?null:t,den(u+.5,v+.5)?22:18);pone(u,v,1)}};
  for(const[x,y,a,b]of P.plazas||[])for(let v=Math.floor(y-b-1);v<=y+b+1;v++)for(let u=Math.floor(x-a-1);u<=x+a+1;u++)if(Math.hypot((u+.5-x)/a,(v+.5-y)/b)<1+(fb(u/6,v/6,351,2)-.5)*.16&&O(u,v)!==3){pi(u,v,S[c.calle],22);pone(u,v,1)}
  const RU=P.calles.map(q=>({...q,l:curva(q.p)})); for(const q of [...RU].sort((a,b)=>(a.t?0:1)-(b.t?0:1)))for(const[x,y]of q.l)calle(x,y,q.w,S[q.t||c.calle]);
  for(const[x,y,d,l,an]of P.puentes||[]){const W2=d==='v'?an/2:l/2,H2=d==='v'?l/2:an/2;for(let v=Math.floor(y-H2);v<y+H2;v++)for(let u=Math.floor(x-W2);u<x+W2;u++)if(ter[I(u,v)]===S.agua||O(u,v)===3){pi(u,v,S.madera,22);pone(u,v,1)} let lo=1e9,hi=-1e9;for(let q=-l;q<=l;q++){const u=Math.floor(d==='v'?x:x+q),v=Math.floor(d==='v'?y+q:y);if(ter[I(u,v)]===S.madera){lo=Math.min(lo,q);hi=Math.max(hi,q)}} const m=(lo+hi+1)/2; for(const s of[-1,1])for(const k of[-2,2])d==='v'?pon('barandav',s<0?Math.floor(x-W2)+.05:Math.ceil(x+W2)-.05,y+m+k):pon('baranda',x+m+k,s<0?Math.floor(y-H2)+.05:Math.ceil(y+H2)-.05)}
  // muralla
  const seg=(a,b)=>{const ho=a[1]===b[1],L=Math.abs(ho?b[0]-a[0]:b[1]-a[1]),lo=ho?Math.min(a[0],b[0]):Math.min(a[1],b[1]),g=P.pu.find(p=>ho?p[1]===a[1]&&p[0]>lo&&p[0]<lo+L:p[0]===a[0]&&p[1]>lo&&p[1]<lo+L),cs=[]; if(!g)for(let q=2;q<L;q+=4)cs.push(lo+q);else{const G=ho?g[0]:g[1];for(const s of[-1,1])for(let q=G+s*(ho?5.3:5.6);(s<0?q-lo:lo+L-q)>(ho?1.2:.6);q+=s*4)cs.push(q)} let antes=null; for(const q of cs.sort((x,y)=>x-y)){const x=ho?q:a[0],y=ho?a[1]:q,mo=[-2,-1,0,1,2].some(k=>O(ho?x+k:x,ho?y:y+k)===3||ter[I(Math.floor(ho?x+k:x),Math.floor(ho?y:y+k))]===S.agua);if(mo){if(antes===false)pon('to_'+P.mu,ho?x-2.4:x,ho?y:y-2.4);antes=true;continue}if(antes)pon('to_'+P.mu,ho?x-2:x,ho?y:y-2);antes=false;pon((ho?'mu_':'mv_')+P.mu,x,y)} if(g)ho?pon('pu_'+P.mu,g[0],g[1]):[-1,1].forEach(s=>pon('to_'+P.mu,g[0],g[1]+s*3.4))};
  P.poly.forEach((p,i)=>{seg(p,P.poly[(i+1)%P.poly.length]);pon('to_'+P.mu,p[0],p[1])});
  // edificios
  const ED=[], cabe=(t,x,y,fijo)=>{const[w2,d,so]=MEDC[t],a=x-w2/2-.7,b=x+w2/2+.7; for(let v=Math.floor(y-.3);v<=y+d+.5;v++)for(let u=Math.floor(a);u<=b;u++)if(O(u,v)!==0&&!(fijo&&O(u,v)===1))return false; if(!fijo){for(let v=Math.floor(y+d);v<=y+d+so;v++)for(let u=Math.floor(a+1);u<b-1;u++)if(O(u,v)===1||O(u,v)===7)return false; for(let v=Math.floor(y-2.2);v<y;v++)for(let u=Math.floor(x-1.2);u<=x+1.2;u++)if(![0,1,7].includes(O(u,v)))return false} for(const e of ED){const[w3,d3,s3]=MEDC[e[0]];if(Math.abs(e[1]-x)<(w2+w3)/2+.5){if(y>=e[2]?y<e[2]+d3+s3*.7+1.1:e[2]<y+d+so*.7+1.1)return false}else if(Math.abs(e[1]-x)<(w2+w3)/2+1.1&&Math.abs(e[2]-y)<6)return false} return true};
  const planta=(t,x,y,st)=>{const[w2,d]=MEDC[t];x=+x.toFixed(1);y=+y.toFixed(1);C.ed.push(st&&st!==c.k?[t,x,y,st]:[t,x,y]);ED.push([t,x,y]);for(let v=Math.floor(y-.2);v<=y+d+.3;v++)for(let u=Math.floor(x-w2/2-.2);u<=x+w2/2+.2;u++){pone(u,v,2);pi(u,v,null,6)}};
  for(const[t,x,y,st]of P.fijos)planta(t,x,y,st); for(const o of P.objetos){pon(...o);const J=caj(o[0]);for(const[a,b,e,f]of J)for(let v=Math.floor(o[2]+e-.3);v<=o[2]+f+.3;v++)for(let u=Math.floor(o[1]+a-.3);u<=o[1]+b+.3;u++)pone(u,v,5)}
  // del umbral a la calle mas cercana, por donde se pueda
  const senda=(x,y,hacer)=>{const K=(u,v)=>(v-Y0)*w+u-X0,s=K(Math.floor(x),Math.floor(y-1.2)),V=new Int32Array(w*h).fill(-2),Q=[s];V[s]=-1;for(let q=0;q<Q.length&&q<2600;q++){const k=Q[q],u=k%w+X0,v=(k/w|0)+Y0;if(occ[k]===1||occ[k]===7){if(hacer)for(let e=k;e>=0;e=V[e]){const a=e%w+X0,b=(e/w|0)+Y0;for(const[i,j]of[[0,0],[1,0],[0,-1]])if([0,7].includes(O(a+i,b+j))){pi(a+i,b+j,S.tierra,22);pone(a+i,b+j,7)}}return true}for(const[a,b]of[[1,0],[-1,0],[0,-1],[0,1]]){const n=K(u+a,v+b);if(V[n]===-2&&[0,1,7].includes(O(u+a,v+b))&&[0,1,7].includes(O(u+a+1,v+b))){V[n]=k;Q.push(n)}}}return false};
  for(const f of P.fijos)senda(f[1],f[2],1);
  let n=0; const va=(x,y,b)=>{if(n>=c.c)return 0;const L=P.tipos[b],[t,st]=L[Math.floor(rnd()*L.length)];if(!cabe(t,x,y)||!senda(x,y,0))return 0;planta(t,x,y,st);senda(x,y,1);n++;return 1};
  for(const q of RU)for(let k=0;k<q.l.length;k+=2){const[x,y]=q.l[k];if(!den(x,y))continue;const v=q.l[Math.min(k+3,q.l.length-1)],hz=Math.abs(v[0]-x)>Math.abs(v[1]-y)*.8,b=bar(x,y+3);if(hz)va(x,y+q.w+1.3+rnd()*.5,b);for(const s of[-1,1])va(x+s*(q.w+1.1+MEDC[P.tipos[b][0][0]][0]/2+rnd()*.8),y-1.5,bar(x+s*6,y))}
  for(let k=0;k<90000&&n<c.c;k++){const x=U(X0+16,X1-16),y=U(Y0+16,Y1-16);if(den(x,y))va(x,y,bar(x,y))}
  C.casas=n;
  // faroles en el borde de arriba de cada calle y adornos de cada barrio
  const lib=(p,x,y,m=.35)=>{const J=caj(p).length?caj(p):[[-.4,.4,-.4,.4]];for(const[a,b,e,f]of J)for(let v=Math.floor(y+e-m);v<=y+f+m;v++)for(let u=Math.floor(x+a-m);u<=x+b+m;u++)if(O(u,v)!==0)return false;return true},po=(p,x,y)=>{pon(p,x,y);const J=caj(p).length?caj(p):[[-.4,.4,-.4,.4]];for(const[a,b,e,f]of J)for(let v=Math.floor(y+e);v<=y+f;v++)for(let u=Math.floor(x+a);u<=x+b;u++)pone(u,v,5)};
  for(const q of RU){let u=6;for(let k=0;k<q.l.length-3;k++){u+=.35;if(u<(q.t?17:12.5))continue;const[x,y]=q.l[k],a=q.l[k+3],l=Math.hypot(a[0]-x,a[1]-y),nx=-(a[1]-y)/l,ny=(a[0]-x)/l,s=ny>=0?1:-1;if(!den(x,y))continue;for(const z of[s,-s]){let ok=0;for(let g=q.w+.5;g<q.w+2.4;g+=.4){const X=x+nx*z*g,Y=y+ny*z*g;if(lib('farola',X,Y,.1)){po('farola',X,Y);ok=1;break}}if(ok){u=0;break}}}}
  for(const e of ED){const b=bar(e[1],e[2]);const[w2,d]=MEDC[e[0]];let m=0;for(let k=0;k<26&&m<(b==='pobre'?3:2);k++){const p=el(P.adorno[b]),x=e[1]+(rnd()<.5?-1:1)*(w2/2+U(1.0,3.2)),y=e[2]+U(-.4,d*.7);if(lib(p,x,y,.2)){po(p,x,y);m++}}}
  for(const V of P.verdes||[]){ if(V.t==='estanque'){for(let k=0;k<7;k++){const a=U(0,6.28);pon('nenufar',V.x+Math.cos(a)*V.a*.55,V.y+Math.sin(a)*V.b*.5)}for(let k=0;k<9;k++){const a=k*.7+U(0,.3);pon('juncos',V.x+Math.cos(a)*V.a*1.05,V.y+Math.sin(a)*V.b*1.08)}for(const[p,a,b]of[['banco_',-3,V.b+2.6],['banco_',3,V.b+2.8],['flores0',0,V.b+2.8],['farola',-V.a-2.4,.6],['farola',V.a+2.4,.4]])if(O(V.x+a,V.y+b)!==2)po(p,V.x+a,V.y+b)} else {for(let j=0;j<4;j++)for(let i=0;i<5;i++)if(rnd()<.86){const x=V.x-V.a+2+i*3.2+U(-.4,.4),y=V.y-V.b+2.4+j*3.6+U(-.4,.4);if(O(x,y)===5)pon('tumba'+(rnd()*3|0),x,y)}for(const[p,a,b]of[['seco0',-6.4,6.4],['seco1',6,5.6],['estatua',0,6.6]])if(O(V.x+a,V.y+b)===5)pon(p,V.x+a,V.y+b);for(let q=-V.a+1.5;q<V.a;q+=3)for(const y of[-V.b,V.b])if(!(y<0&&Math.abs(q)<2)&&[5,0].includes(O(V.x+q,V.y+y))&&O(V.x+q+1.4,V.y+y)!==1&&O(V.x+q-1.4,V.y+y)!==1)pon('cerca',V.x+q,V.y+y)} }
  // orilla y arboles sueltos, sin tapar calles ni puertas
  for(let k=6;k<R.length;k+=9){const[x,y]=R[k],s=rnd()<.5?-1:1,X=x+s*U(3.2,4),Y=y+U(-.5,.5);if(O(X,Y)===0&&O(X+.6,Y)===0){po('juncos',X,Y)}if(rnd()<.10)pon('nenufar',x+U(-1.4,1.4),y)}
  const T=[]; for(let k=0;k<9000;k++){const x=U(X0+16,X1-16),y=U(Y0+16,Y1-16);if(!den(x,y)||O(x,y)!==0)continue;const b=bar(x,y),r=P.denso[b];if(T.some(q=>Math.hypot(q[0]-x,q[1]-y)<r))continue;let p=el(P.arbol[b]);const alto=/roble|seco/.test(p);if(alto){let m=0;for(let v=.5;v<3.6;v+=.8)for(const u of[-1.2,0,1.2])if([1,7,2].includes(O(x+u,y+v)))m++;if(m)p=rnd()<.6?'arb0':'mata0'}if(!lib(p,x,y,.3))continue;po(p,x,y);T.push([x,y])}
  for(const q of RU){const L=[];for(let k=0;k<q.l.length;k+=14){const[x,y]=q.l[k];if(den(x,y))L.push([+x.toFixed(1),+y.toFixed(1)])}C.ca.push(L)}
  C.occ={X0,Y0,w,h,occ}; return C; }
