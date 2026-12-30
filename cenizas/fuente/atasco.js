// Nadie se queda metido en un pilar ni detras de un muro: si un salto, un tiron o un tropiezo te deja en un sitio del que no se sale caminando, vuelves al ultimo lugar bueno mas cercano.
let bu=null,fx=0,fy=0,te=0,tp=0; const S=.2,h=Math.hypot;
const recta=(P,a,b,c,d)=>{const l=h(c-a,d-b),n=Math.ceil(l/.12);for(let i=1;i<=n;i++)if(P(a+(c-a)*i/n,b+(d-b)*i/n))return false;return true};
// camina en cuadritos desde a,b hacia c,d empezando por lo que mas se acerca; devuelve si llega y, si no, el mas cercano
export function camina(P,a,b,c,d,tope=9000){ const V=new Set([0]),G=[],K=(i,j)=>(i+500)*1000+j+500,D=(i,j)=>h(a+i*S-c,b+j*S-d); V.clear();V.add(K(0,0)); const mete=(i,j)=>{const q=Math.min(199,D(i,j)*5|0);(G[q]||(G[q]=[])).push([i,j])}; let m=[0,0],md=D(0,0),n=0,q0=0; mete(0,0);
 while(n++<tope){ q0=0;while(q0<200&&!(G[q0]&&G[q0].length))q0++; if(q0>199)break; const[i,j]=G[q0].pop(),e=D(i,j); if(e<md){md=e;m=[i,j]} if(e<.3)return{ok:1}; for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+u,y=j+v,k=K(x,y);if(Math.abs(x)>110||Math.abs(y)>110||V.has(k))continue;V.add(k);if(!P(a+x*S,b+y*S))mete(x,y)} }
 return{ok:n>=tope?1:0,x:a+m[0]*S,y:b+m[1]*S} }
export const suelta=()=>{bu=null};
let quien=null; export function antes(p){ if(p!==quien){quien=p;bu=null;te=tp=0;return} if(bu&&h(p.x-fx,p.y-fy)>.02)te=.14 }
export function despues(p,dt,P,libre){ fx=p.x;fy=p.y; if(!libre){bu=null;te=tp=0;return 0}
 if((p.alz||0)>.05)return 0; const dentro=P(p.x,p.y);
 if(!bu){ if(!dentro){bu=[p.x,p.y];tp=0} else if((tp+=dt)>.4){tp=0;for(let r=.2;r<4;r+=.2)for(let k=0;k<16;k++){const x=p.x+Math.cos(k*.3927)*r,y=p.y+Math.sin(k*.3927)*r;if(!P(x,y)){p.x=fx=x;p.y=fy=y;bu=[x,y];return 1}}} return 0 }
 if(te>0){ if((te-=dt)>0)return 0; te=0; if(h(p.x-bu[0],p.y-bu[1])<20&&(dentro||!recta(P,bu[0],bu[1],p.x,p.y))){const q=camina(P,bu[0],bu[1],p.x,p.y);if(!q.ok){p.x=fx=q.x;p.y=fy=q.y;bu=[p.x,p.y];return 1}} if(!P(p.x,p.y))bu=[p.x,p.y]; return 0 }
 if(!dentro){bu[0]=p.x;bu[1]=p.y;tp=0} else if((tp+=dt)>.25){tp=0;const q=camina(P,bu[0],bu[1],p.x,p.y);p.x=fx=q.ok?bu[0]:q.x;p.y=fy=q.ok?bu[1]:q.y;return 1}
 return 0 }
// un pilar o una esquina no frenan en seco: se rodean. Y si un monstruo te tiene apretado contra algo, a la media segundo de empujar te escurres entre los dos
let lado=1,pr=0,lb=0; export const libre=()=>lb>0;
export function resbala(p,bx,by,v,ox,oy,dt,choca){ if(lb>0)lb-=dt; const q=h(bx,by)||1,ux=bx/q,uy=by/q,av=(p.x-ox)*ux+(p.y-oy)*uy; if(av>v*q*.3){pr=Math.max(0,pr-dt*2);return}
 for(const g of[.55,-.55,1.0,-1.0]){const a=g*lado,c=Math.cos(a),s=Math.sin(a),x=p.x+(ux*c-uy*s)*v*q*.8,y=p.y+(ux*s+uy*c)*v*q*.8;if(!choca(x,y,p)&&!choca(p.x+(ux*c-uy*s)*.12,p.y+(ux*s+uy*c)*.12,p)){p.x=x;p.y=y;if(a<0!==lado<0)lado=-lado;break}}
 if((pr+=dt)>.5){pr=0;lb=.9} }
