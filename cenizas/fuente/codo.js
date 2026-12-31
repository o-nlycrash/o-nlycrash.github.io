import {sombraV} from './holo.js';
// Codo a codo: los monstruos que te rodean se hacen lugar en vez de encimarse, y los que tiran de lejos cambian de sitio entre disparo y disparo.
let L=[],cuadro=-1; const h=Math.hypot,AN={trol:.24,behemot:.62,golem:.28,ent:.22,mino:.14,demo:.14,orco:.08},gr=D=>AN[D.glb]??Math.min(.42,Math.max(0,((D.alto||2)-2.2)*.6)); // los grandes son mas anchos de lo que miden sus pies
export function codo(e,p,dt,seg,ENEM,X,ve,VM){
 e.lar=0; if(typeof __PRUEBA__!=='undefined'&&__PRUEBA__&&globalThis.CODOFF)return 0;
 if(!(e.sac>0)||e.D.jefe||e.D.fijo||e.rem||e.esp||e.sale||e.st>0||e.ra>0||(e.alz||0)>0||!e.g)return 0;
 if(cuadro!==seg){cuadro=seg;L=[];for(const q of ENEM)if(q.vivo&&q.g&&q.g.visible&&!q.D.fijo&&(q.sac>0||q.rem)&&!((q.alz||0)>.3))L.push(q)}
 let x=0,y=0,n=0,j=0; for(const q of L){ if(q===e||Math.abs(q.x-e.x)>3.6||Math.abs(q.y-e.y)>3.6)continue; j++; const m=(e.D.r+q.D.r+gr(e.D)+gr(q.D))*1.5+.2; let dx=e.x-q.x,dy=e.y-q.y,d=h(dx,dy); if(d>=m)continue; if(d<.05){const a=(e.id||0)*2.4;dx=Math.cos(a);dy=Math.sin(a);d=1} const f=(m-Math.min(d,m))/m; if(f<.05&&d!==1)continue; x+=dx/d*(f+.12);y+=dy/d*(f+.12);n++ }
 const g=gr(e.D); if(j&&g>.1&&!e.D.tiro)e.lar=Math.min(.85,g*1.7); /* los brazos largos alcanzan desde un paso mas atras, y asi hay sitio para todos */
 /* ahora caben mas a tu alrededor: se turnan para pegar, y la manada duele lo mismo que antes */ if(j&&!e.D.tiro&&e.cd>0)e.cd+=dt*Math.min(.36,(g>.2?.12:.10)*j);
 const px=p.x-e.x,py=p.y-e.y,l=h(px,py)||1; let v=0,lado=0;
 if(n){ /* no se alejan de ti: el empujon hacia atras cuenta menos y el de lado mas, y asi terminan rodeandote */ const a=(x*px+y*py)/l,b=(-x*py+y*px)/l,s=Math.abs(b)<.12?(e.lad_=e.lad_||((e.id||0)%2?1:-1))*.22:b*1.25,r=a<0?a*(g>.1?.95:.6):a*.25; x=(px*r-py*s)/l;y=(py*r+px*s)/l; v=Math.min(1,h(x,y)*3.2)*e.D.vel*VM*.85; }
 else if(e.pose===1&&e.D.tiro&&!e.an&&l<e.D.alc*1.05){ /* tirador: dos pasos al lado despues de tirar, o atras si lo tienes encima */ if(e.cd>.3&&e.cd<e.D.cad-.15){ if(e.cdv_===undefined||e.cd>e.cdv_+.3){e.ldo=(e.ldo||((e.id||0)%2?1:-1))*(Math.random()<.65?-1:1)} e.cdv_=e.cd; const cerca=l<2.1; if(e.cd>e.D.cad*.22||cerca){x=-py/l*e.ldo-(cerca?px/l*1.2:0);y=px/l*e.ldo-(cerca?py/l*1.2:0);lado=1;v=e.D.vel*VM*(cerca?.45:.6)} } else e.cdv_=e.cd }
 if(!(v>.04))return 0; const q=h(x,y)||1,nx=e.x+x/q*v*dt,ny=e.y+y/q*v*dt; if(X.choca(nx,ny,e)||lado&&!ve({x:nx,y:ny},p)){if(lado)e.ldo=-e.ldo;return 0} e.x=nx;e.y=ny; return v>e.D.vel*.28?1:0 }
// si un grande queda delante de ti, tu silueta se ve a traves de el
let S_=null,al=0; export function veme(p,dt,ENEM,chS,tD,tG){ let t=0; if(p&&p.g&&p.g.visible&&!p.cae)for(const q of ENEM){ if(!q.vivo||!q.g||!q.g.visible||q.D.alto<2&&!(gr(q.D)>.1))continue; const dy=p.y-q.y; if(dy<-.2||dy>5)continue; const A=q.D.alto*(q.D.jefe?1.05:1)+(q.alz||0),w=(q.D.r+(q.D.jefe?.45:gr(q.D)+.12))*1.5+.4; /* de sobra: el dibujo decide que parte queda tapada */ if(!(q.D.jefe||gr(q.D)>.1))continue; if(Math.abs(p.x-q.x)<w&&dy*.755<.656*A*1.3){t=1;break} }
 al+=(t-al)*Math.min(1,dt*(t?9:6)); if(al>.03&&!S_)S_=sombraV(chS,p,[.30,.62,1],tD,tG); if(!S_)return; if(al<=.03||S_.p!==p){S_.fin();S_=null;return} S_.x=p.g.position.x;S_.y=p.g.position.y;S_.al=.8*al }
