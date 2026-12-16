const WT=256,OPX=4096,CX=2048,CY=2048;
const hash=(x,y,s)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,2147483647);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vn(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return(hash(xi,yi,s)*(1-u)+hash(xi+1,yi,s)*u)*(1-v)+(hash(xi,yi+1,s)*(1-u)+hash(xi+1,yi+1,s)*u)*v}
const fbm=(x,y,s)=>vn(x,y,s)*.55+vn(x*2,y*2,s+1)*.28+vn(x*4,y*4,s+2)*.17;
const CITIES=[[202,202,64],[227,128,64],[128,235,64],[57,199,64],[67,67,64],[170,55,64]].map(([x,y,r])=>[x*16,y*16,r*16]);
const ROADS=[];
function dseg(px,py,s){const dx=s[2]-s[0],dy=s[3]-s[1],t=Math.max(0,Math.min(1,((px-s[0])*dx+(py-s[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(px-(s[0]+dx*t),py-(s[1]+dy*t))}
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const P={g:['#376f2c','#3f7d32','#4a8f3a','#58a043'].map(rgb),gl:rgb('#7dc84f'),d:['#6a4a2e','#7a5638','#8a6342','#9a7450'].map(rgb),c:['#58544c','#6b665c','#807a6e','#948d7e'].map(rgb),cm:rgb('#403c35'),s:['#c8b074','#d9c28a','#e6d29b','#efdca8'].map(rgb),w:['#265f9f','#2f6fb5','#3a82ca','#5aa0e0'].map(rgb),dp:['#194376','#1f4f8f','#2a5fa3','#3470b8'].map(rgb),dry:['#7d7a36','#8c8a3e','#9c9848','#aaa656'].map(rgb),tall:['#2b5c26','#336a2c','#3c7a33','#478a3b'].map(rgb),mead:['#4e9a3c','#5aa843','#68b84e','#7cc85c'].map(rgb),sav:['#8a8a3a','#9a9440','#a89c48','#b8a856'].map(rgb),snow:['#cfdcea','#dfe9f2','#eef4fa','#ffffff'].map(rgb),red:['#7a3e2a','#8a4a32','#9c5a3c','#b06a48'].map(rgb),sw:['#26402a','#2f4a2a','#3a5a30','#4a6a3a'].map(rgb),swp:rgb('#1f3a3a'),rock:['#58585e','#6a6a6e','#7a7a80','#8c8c92'].map(rgb),foam:rgb('#e6f4ff'),wet:rgb('#a88f58')};
function height(px,py){const u=px/16,v=py/16;const d=Math.hypot((u-128)/128,(v-128)/128);return fbm(u/28,v/28,7)*1.15-d*.85+.35+(fbm(u/3,v/3,90)-.5)*.05}
function pick(a,t){return a[Math.max(0,Math.min(a.length-1,t|0))]}

Object.assign(P,{fo:['#1f4d22','#2a6a2c','#3a8a38','#58b048'].map(rgb),pi:['#17352c','#1f4a3a','#2e6650','#4a8470'].map(rgb),mt:['#4a463f','#625d52','#7d7668','#9a927f','#b5ad98'].map(rgb),bas:['#2a2528','#352f33','#403a3e','#4c454a'].map(rgb),lava:['#7a1a08','#c8380e','#f07a1e','#ffc850'].map(rgb)});

const CST=[{c:P.c,cm:P.cm,k:0,pl:P.d,gs:176,gw:14},
 {c:['#b8a47a','#cdb98c','#e0cfa2','#efe2bd'].map(rgb),cm:rgb('#8a7650'),k:2,pl:P.s,gs:192,gw:16},
 {c:['#6b4a2a','#7d5834','#8f673e','#a37848'].map(rgb),cm:rgb('#3f2a16'),k:1,pl:P.red,gs:160,gw:12},
 {c:['#3f4652','#4d5666','#5d6878','#708090'].map(rgb),cm:rgb('#262a33'),k:0,pl:P.g,gs:176,gw:14},
 {c:['#aabdd0','#c3d4e4','#dbe8f2','#f2f8fc'].map(rgb),cm:rgb('#7890a8'),k:2,pl:P.snow,gs:192,gw:16},
 {c:['#4a5a3a','#5c6e44','#6f8350','#86a064'].map(rgb),cm:rgb('#2e3824'),k:0,pl:P.mead,gs:168,gw:13}];
function walk(sx,sy,seed){const pts=[[sx,sy]];let x=sx,y=sy,dx=0,dy=0;for(let i=0;i<700;i++){const e=20,gx=height(x+e,y)-height(x-e,y),gy=height(x,y+e)-height(x,y-e);const m=Math.hypot(gx,gy)||1;let ax=-gx/m,ay=-gy/m;const ox=x-CX,oy=y-CY,om=Math.hypot(ox,oy)||1;ax+=ox/om*.9;ay+=oy/om*.9;const w=(fbm(i/9,seed,seed)-.5)*1.5,ca=Math.cos(w),sa=Math.sin(w);const bx=ax*ca-ay*sa,by=ax*sa+ay*ca;dx=dx*.75+bx*.25;dy=dy*.75+by*.25;const dm=Math.hypot(dx,dy)||1;x+=dx/dm*12;y+=dy/dm*12;pts.push([x,y]);if(height(x,y)<.17||x<0||y<0||x>OPX||y>OPX)break}return pts}
function winding(a,b,seed){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,n=Math.max(8,Math.ceil(L/14)),pts=[];for(let i=0;i<=n;i++){const t=i/n,off=(fbm(t*5,seed,seed)-.5)*L*.35*Math.sin(Math.PI*t)+Math.sin(t*9+seed)*L*.02;let x=a[0]+dx*t+nx*off,y=a[1]+dy*t+ny*off,k=0;while(height(x,y)<.26&&k++<60){const ox=CX-x,oy=CY-y,om=Math.hypot(ox,oy)||1;x+=ox/om*10;y+=oy/om*10}pts.push([x,y])}for(let p=0;p<3;p++)for(let i=1;i<n;i++)pts[i]=[(pts[i-1][0]+pts[i][0]*2+pts[i+1][0])/4,(pts[i-1][1]+pts[i][1]*2+pts[i+1][1])/4];return pts}
function buildGrid(polys,w0,w1,mg){const G=new Map();for(const pl of polys){for(let i=0;i<pl.length-1;i++){const a=pl[i],b=pl[i+1],w=w0+(w1-w0)*i/pl.length,sg=[a[0],a[1],b[0],b[1],w],m=w+mg;const x0=(Math.min(a[0],b[0])-m)>>6,x1=(Math.max(a[0],b[0])+m)>>6,y0=(Math.min(a[1],b[1])-m)>>6,y1=(Math.max(a[1],b[1])+m)>>6;for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++){const k=cx*1000+cy;let l=G.get(k);if(!l)G.set(k,l=[]);l.push(sg)}}}return G}
function gridDist(G,x,y){const l=G.get((x>>6)*1000+(y>>6));if(!l)return 1e9;let r=1e9;for(const s of l){const d=dseg(x,y,s)-s[4];if(d<r)r=d}return r}
const RIVERS=[];{const cand=[];for(let v=24;v<232;v+=6)for(let u=24;u<232;u+=6){const h=height(u*16,v*16);if(h>.68&&h<.82&&!CITIES.some(c=>Math.hypot(c[0]-u*16,c[1]-v*16)<c[2]+240))cand.push([u*16,v*16,hash(u,v,77)])}
 cand.sort((a,b)=>a[2]-b[2]);const st=[];for(const c of cand){if(st.every(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>520)){st.push(c);if(st.length>=9)break}}
 st.forEach((q,i)=>{const w=walk(q[0],q[1],500+i*7);if(w.length>14&&w.length<400)RIVERS.push(w)})}
const RING=[1,0,2,3,4,5,1],PATHS=[];for(let i=0;i<RING.length-1;i++)PATHS.push(winding(CITIES[RING[i]],CITIES[RING[i+1]],600+i*11));
PATHS.push(winding(CITIES[1],[2310,1813],700));PATHS.push(winding(CITIES[0],[2844,2204],711));
const RIVG=buildGrid(RIVERS,3,8,14),PATHG=buildGrid(PATHS,0,0,24);
let VOL=[CX,CY*1.6];{let bh=-9;for(let v=176;v<240;v+=3)for(let u=24;u<232;u+=3){if(CITIES.some(c=>Math.hypot(c[0]-u*16,c[1]-v*16)<c[2]+420))continue;const h=height(u*16,v*16);if(h>bh){bh=h;VOL=[u*16,v*16]}}}
const VR=300;
const TS=32,SS=9,NT=256*SS,PX=NT*TS;
const T={DEEP:0,WATER:1,LAVA:2,SAND:3,WET:4,MUD:5,DIRT:6,GRASS:7,TALL:8,DRY:9,MEAD:10,SAV:11,SNOW:12,SWAMP:13,ROCKG:14,BASALT:15,MOUNT:18,MSNOW:19,BRIDGE:20};
const pk=(a,i)=>a[Math.max(0,Math.min(a.length-1,i|0))];
const kind=t=>t>>3,cit=t=>t&7;           // 4 camino, 5 plaza, 6 casa, 7 puerta (t>=32)
const gnd=t=>t>=48?40+(t&7):t;           // suelo bajo casa/puerta = plaza
const BLK=new Uint8Array(64);[T.DEEP,T.WATER,T.LAVA,T.MOUNT,T.MSNOW,21,22].forEach(t=>BLK[t]=1);
const PRI=t=>{if(t>=32)return kind(t)===4?20:4;return[0,1,1,3,2,2,4,6.1,6.2,6.3,6.4,6.5,7,4.5,6.6,5,4,4.2,30,30,20,30,30][t]??6};
const ANIM=t=>t===T.WATER||t===T.DEEP||t===T.LAVA;
const CFILL=[[T.GRASS,T.MEAD,T.DIRT],[T.SAND,T.DRY,T.SAND],[T.SAV,T.DRY,T.SAV],[T.ROCKG,T.GRASS,T.DIRT],[T.SNOW,T.SNOW,T.SNOW],[T.MEAD,T.GRASS,T.MEAD]];
const RPASS=16,CSZ=640,WB=14,PW=11;let PASSP=.55,VS=640;
function vor(px,py){const wx=px+(fbm(px/260,py/260,610)-.5)*260,wy=py+(fbm(px/260+9,py/260+5,611)-.5)*260,ci=Math.floor(wx/CSZ),cj=Math.floor(wy/CSZ);let d1=1e9,d2=1e9,s1=null,s2=null;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const i=ci+a,j=cj+b,sx=(i+.12+.76*hash(i,j,VS))*CSZ,sy=(j+.12+.76*hash(i,j,VS+3))*CSZ,d=Math.hypot(wx-sx,wy-sy);if(d<d1){d2=d1;s2=s1;d1=d;s1=[i,j,sx,sy]}else if(d<d2){d2=d;s2=[i,j,sx,sy]}}
 const L=Math.hypot(s1[2]-s2[2],s1[3]-s2[3])||1,bd=(d2*d2-d1*d1)/(2*L),ex=-(s2[3]-s1[3])/L,ey=(s2[2]-s1[2])/L,mx=(s1[2]+s2[2])/2,my=(s1[3]+s2[3])/2,pr=(wx-mx)*ex+(wy-my)*ey,ia=s1[0]*977+s1[1],ib=s2[0]*977+s2[1],lo=Math.min(ia,ib),hi=Math.max(ia,ib);
 return[bd,pr,hash(lo,hi,VS+1),(hash(lo,hi,VS+2)-.5)*CSZ*.5]}
const tm=new Uint8Array(NT*NT).fill(255),ob=new Uint8Array(NT*NT);
const HS=new Map(),HT=new Map(),isW=t=>t===18||t===19||t===21||t===22;   // casas
function cityT(u,v){let cd=1e9,ci=0;CITIES.forEach((c,k)=>{const d=Math.hypot(u-c[0]/16*SS,v-c[1]/16*SS)-c[2]/16+(fbm(u*.667,v*.667,40)-.5)*5.94+(fbm(u*.07,v*.07,41)-.5)*16;if(d<cd){cd=d;ci=k}});return[cd,ci]}
function cityD(px,py){let cd=1e9,ci=0;CITIES.forEach((c,k)=>{const d=(Math.hypot(px-c[0],py-c[1])-c[2])+(fbm(px/24,py/24,40)-.5)*95;if(d<cd){cd=d;ci=k}});return[cd,ci]}
const FC=new Map(),FCS=34;
function feat(cu,cv){const k=cu+':'+cv;if(FC.has(k))return FC.get(k);let f=null;
 if(hash(cu,cv,500)<.4){const cx=cu*FCS+7+hash(cu,cv,501)*(FCS-14),cy=cv*FCS+7+hash(cu,cv,502)*(FCS-14),R=5+hash(cu,cv,503)*4,ry=.72+hash(cu,cv,504)*.4,px=(cx+.5)*16/SS,py=(cy+.5)*16/SS,h=height(px,py);
  if(h>.25&&h<.62&&cityT(cx,cy)[0]>R+12&&gridDist(RIVG,px,py)>(R+3)*16/SS&&gridDist(PATHG,px,py)>(R+3)*16/SS&&Math.hypot(px-VOL[0],py-VOL[1])>VR*1.5){
   const g1=hash(cu,cv,505)*6.283;f={cx,cy,R,ry,cold:cy<80*SS,g1,g2:g1+2.4+hash(cu,cv,506)*1.6}}}
 FC.set(k,f);return f}
function featTile(u,v){const cu=Math.floor(u/FCS),cv=Math.floor(v/FCS);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const f=feat(cu+a,cv+b);if(!f)continue;const dx=u-f.cx,dy=v-f.cy;if(Math.abs(dx)>f.R*1.5||Math.abs(dy)>f.R*f.ry*1.5)continue;
 const rr=Math.hypot(dx/f.R,dy/(f.R*f.ry))+(fbm(u*.35,v*.35,77)-.5)*.3,th=1.9/f.R;if(rr>=1)continue;
 if(rr>1-th){const an=Math.atan2(dy,dx),gp=x=>{let d=Math.abs(an-x)%6.283;return d>3.1416?6.283-d:d},gw=1.7/f.R;if(gp(f.g1)<gw||gp(f.g2)<gw)return f.cold?16:17;return f.cold?21:22}
 return f.cold?16:17}return null}
const CLAY=[],CPAR=[
 {w:[6,10],d:[5,6],dens:.96,wall:22,sp:12,amp:2.4,pl:10,hand:1,tr:.06},
 {w:[6,11],d:[5,6],dens:.9,wall:0,sp:13,amp:2.8,pl:11,cac:.05,hand:1},
 {w:[6,9],d:[5,6],dens:.97,wall:18,sp:12,amp:2.2,pl:9,hand:1},
 {w:[6,10],d:[5,6],dens:.92,wall:0,sp:13,amp:2.8,pl:10,hand:1},
 {w:[6,11],d:[5,6],dens:.93,wall:22,sp:13,amp:2.4,pl:10,hand:1},
 {w:[6,8],d:[5,6],dens:.8,wall:0,sp:13,amp:3,pl:9,tr:.11,hand:1}];
const CSP=[{mx:0,my:0,wt:'pond',tree:1},{mx:1,my:0,wt:'oasis',tree:10},{mx:0,my:1,wt:'pond',tree:11},{mx:1,my:1,wt:'pond',tree:11},{mx:0,my:0,wt:'ice',tree:5},{mx:1,my:0,wt:'pond',tree:1}];
function cityLay(ci){if(CLAY[ci])return CLAY[ci];const L=new Map();CLAY[ci]=L;
 const P=CPAR[ci],c=CITIES[ci],cu=Math.round(c[0]/16*SS),cv=Math.round(c[1]/16*SS),R=Math.round(c[2]/16),Rw=R-9,Rin=(P.wall?Rw:R-6)-3,H=Math.max(1,Math.floor(Rin/P.sp)),hy=[],vx=[],occ=new Set(),hl=[];
 for(let k=-H;k<=H;k++)hy.push({b:k*P.sp+(hash(k,ci,801)-.5)*2,ph:hash(k,ci,802)*6.28,ph2:hash(k,ci,803)*6.28,w:k===0?4:3});const HV=Math.max(1,Math.floor(Rin/22));for(let k=-HV;k<=HV;k++)vx.push({b:k*22+(hash(k,ci,804)-.5)*8,ph:hash(k,ci,805)*6.28,ph2:hash(k,ci,806)*6.28,w:k===0?4:3,sk:k===0||(k!==0&&hash(k,ci,807)<.3)})
 const yo=(s_,x)=>s_.b+P.amp*Math.sin(x*.06+s_.ph)+P.amp*.35*Math.sin(x*.17+s_.ph2),xo=(s_,y)=>s_.b+P.amp*1.6*Math.sin(y*.05+s_.ph)+P.amp*.5*Math.sin(y*.15+s_.ph2);
 let rdT=(x,y)=>{for(const s_ of hy)if(Math.abs(y+.5-yo(s_,x))<=s_.w/2)return true;for(const s_ of vx)if(!s_.sk&&Math.abs(x+.5-xo(s_,y))<=s_.w/2)return true;return false};
 let pzT=(x,y)=>Math.hypot(x/P.pl,y/(P.pl*.72))<1+(fbm((cu+x)*.15,(cv+y)*.15,48)-.5)*.5;
 const memT=(a,b)=>{const q=cityT(cu+a,cv+b);return q[0]<-1.5&&q[1]===ci};
 const lim=(x,y)=>Math.hypot(x,y)<Rin;
 const okR=(x,y,w,d,sp)=>{for(const[a,b]of[[x,y],[x+w-1,y],[x,y+d-1],[x+w-1,y+d-1]])if(!lim(a,b)||!memT(a,b)||height((cu+a+.5)*16/SS,(cv+b+.5)*16/SS)<.21)return false;
  for(let a=x;a<x+w;a++)for(let b=y;b<y+d;b++){if(occ.has(a+','+b)||rdT(a,b)||(!sp&&pzT(a,b))||(WT&&WT(a,b)))return false}return true};
 let n=0;const add=(x,y,w,d,dx,sp,fn,kind,shell)=>{const hs={ci,x0:cu+x,y0:cv+y,w,d,door:cu+x+dx,v:(hash(x,y,810)*3)|0,sp:!!sp,n:fn==='n',kind:kind||'home',shell:shell||null};HS.set(ci+':'+(n++),hs);hl.push(hs);for(let a=x-1;a<=x+w;a++)for(let b=y-1;b<=y+d;b++)if(a>=x&&a<x+w&&b>=y&&b<y+d){occ.add(a+','+b);HT.set((cu+a)+(cv+b)*NT,hs)}else occ.add(a+','+b)};
 if(!P.hand){{const w=11,d=7,rr=-Math.floor(P.pl*.72*.78),y=rr-d,x=-5;if(okR(x,y,w,d,true))add(x,y,w,d,5,true)}
 for(const s_ of hy){let x=-R-6+((hash(s_.b|0,ci,811)*4)|0);while(x<R+6){const w=P.w[0]+((hash(x,s_.b|0,806)*(P.w[1]-P.w[0]+1))|0),d=P.d[0]+((hash(x,s_.b|0,807)*(P.d[1]-P.d[0]+1))|0);let mn=1e9,dx=0;for(let i=0;i<w;i++){const t=yo(s_,x+i)-s_.w/2;if(t<mn){mn=t;dx=i}}
   const r=Math.ceil(mn-.5),y0=r-d;dx=Math.max(1,Math.min(w-2,dx));let pl=false;
   if(hash(x,s_.b|0,808)<P.dens&&rdT(x+dx,r)&&okR(x,y0,w,d,false)){add(x,y0,w,d,dx,false);pl=true}
   x+=pl?w+1+((hash(x,s_.b|0,809)*3)|0):2}}}
 let WT=null;
 if(P.hand){
  const SP=CSP[ci],mx=SP.mx?1:0,my=SP.my?1:0,lt=(x,y)=>[mx?-x:x,my?-y:y];
  const RR=[[-62,62,1,4],[-1,2,5,62],[-1,2,-62,-20],[-27,-25,-38,48],[25,27,-38,48],[-42,42,-22,-20],[-42,42,-38,-36],[-38,38,12,14],[-42,42,32,34],[-30,30,46,48],[28,52,22,24],[-52,-28,22,24]];
  const PR=SP.wt==='pond'?[[-17,-16,13,18],[14,15,13,18],[-8,-7,13,16],[7,8,13,16]]:[];
  const inR=(r,x,y)=>x>=r[0]&&x<=r[1]&&y>=r[2]&&y<=r[3];
  const rl=(x,y)=>{const[a,b]=lt(x,y);for(const r of RR)if(inR(r,a,b))return true;return false};
  rdT=rl;
  pzT=(x,y)=>{const[a,b]=lt(x,y);return Math.hypot(a/13,b/8.2)<1+(fbm((cu+x)*.15,(cv+y)*.15,48)-.5)*.2};
  const prx=SP.wt==='oasis'?11:24,pry=SP.wt==='oasis'?4:5.3;
  const pe=(x,y)=>{const[a,b]=lt(x,y),X=cu+x,Y=cv+y;
  const aa=a+(fbm(X*.07,Y*.07,52)-.5)*9+(fbm(X*.18,Y*.18,53)-.5)*2.4,bb=b-18+(fbm(X*.09+5,Y*.09,54)-.5)*5.5+Math.sin(a*.19+ci)*1.4;
  const ry=pry*(.62+.95*fbm(X*.06,Y*.06+3,55)),rx=prx*(.86+.28*fbm(X*.05+9,Y*.05,56));
  return Math.hypot(aa/rx,bb/ry)+(fbm(X*.2,Y*.2,50)-.5)*.34+(fbm(X*.5,Y*.5,57)-.5)*.1};
  const wTile=SP.wt==='ice'?16:1,shore=SP.wt==='ice'?12:3;
  WT=(a,b)=>{const[la,lb]=lt(a,b);for(const r of PR)if(inR(r,la,lb))return 20;const e=pe(a,b);if(e<1)return rdT(a,b)?(SP.wt==='ice'?32+ci:20):wTile;if(e<1.1+(fbm((cu+a)*.3,(cv+b)*.3,58)-.5)*.22&&!rdT(a,b))return shore;return 0};
  const tr=(x,y,w,d,face,dx)=>({x:mx?-(x+w-1):x,y:my?-(y+d-1):y,face:my?(face==='s'?'n':'s'):face,dx:mx?w-1-dx:dx});
  const put=(x,y,w,d,dx,face,kind,shell,sp)=>{if(kind!=='home'){w+=1;d+=1;if(face==='s')y-=1}const t=tr(x,y,w,d,face,dx);if(okR(t.x,t.y,w,d,!!sp)){add(t.x,t.y,w,d,t.dx,!!sp,t.face,kind,shell);return true}return false};
  put(-6,-17,13,8,6,'s','temple','houseC',true);
  put(-50,-4,5,5,2,'s','tower','tower');put(45,-4,5,5,2,'s','tower','tower');put(-50,5,5,5,2,'n','tower','tower');put(45,5,5,5,2,'n','tower','tower');
  const KA=['depot','bank'],KB=['armas','magic','tools','food','inn','guild','library'];
  const sh=(arr)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=(hash(i,ci,830)*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  const ka=sh(KA),kb=sh(KB);
  [[-23,-5],[15,-5]].forEach((p_,i)=>put(p_[0],p_[1],9,6,4,'s',ka[i]));
  [[-23,7,'s'],[15,7,'s'],[-13,-27,'s'],[6,-27,'s'],[-24,-19,'n'],[15,-19,'n'],[-16,-19,'n']].forEach((p_,i)=>put(p_[0],p_[1],p_[1]===-19?(p_[0]===-24?5:7):8,5,3,p_[2],kb[i]));
  if(SP.wt==='pond')put(-38,15,8,5,3,'n','ships');
  {const CAN=[[-40,-5,9,6,4,'s'],[31,-5,9,6,4,'s'],[-40,7,8,5,3,'s'],[32,7,8,5,3,'s'],[-37,-17,8,5,3,'n'],[29,-17,8,5,3,'n'],[-44,-15,8,5,3,'s'],[36,-15,8,5,3,'s'],[-40,-30,8,5,3,'s'],[32,-30,8,5,3,'s'],[-14,-30,8,5,3,'s'],[8,-30,8,5,3,'s'],[-36,21,8,5,3,'s'],[30,21,8,5,3,'s'],[-14,21,8,5,3,'s'],[8,21,8,5,3,'s'],[-48,30,8,5,3,'s'],[40,30,8,5,3,'s']];const have=()=>new Set(hl.map(q=>q.kind));for(const kn of['smith','potion','armas','magic','tools','food','inn','guild','library']){if(have().has(kn))continue;for(const q of CAN){if(put(q[0],q[1],q[2],q[3],q[4],q[5],kn))break}}}
  const fill=(xa,xb,ye,face)=>{let x=xa;while(x<xb){const w=6+((hash(x,ye,820+(face==='n'?1:0))*4)|0),d=6+((hash(x,ye,822)*2)|0),y=face==='s'?ye-d:ye+1,dx=1+((hash(x,ye,823)*(w-2))|0);if(x+w<=xb+1&&put(x,y,w,d,dx,face,'home',null)){x+=w+(hash(x,ye,824)<.7?0:1)}else x+=1}};
  const SEG=[[-58,-28],[-24,-14],[14,24],[28,58]];
  for(const[ye,fc]of[[1,'s'],[-22,'s'],[-20,'n'],[-38,'s'],[-36,'n'],[32,'s'],[34,'n'],[46,'s'],[48,'n']])for(const[xa,xb]of SEG)fill(xa,xb,ye,fc);
  for(const[xa,xb]of[[-58,-28],[28,58]])fill(xa,xb,4,'n');
  for(const[xa,xb]of[[-24,-14],[14,24]])fill(xa,xb,12,'s');
  for(const[xa,xb]of[[-58,-28],[28,58]]){fill(xa,xb,22,'s');fill(xa,xb,24,'n')}
  for(const[xa,xb]of[[-12,-4],[5,13]])fill(xa,xb,-20,'n');
  const gp=(x,y)=>{const[a,b]=lt(x,y);return[a,b]};
  const tc=SP.tree;
  const free=(gx,gy)=>{const q=(cu+gx)+(cv+gy)*NT;return!rdT(gx,gy)&&!pzT(gx,gy)&&!HT.has(q)&&!WT(gx,gy)&&ob[q]===0};
  for(let y=6;y<=62;y+=4)for(const x of[-3,4]){const[gx,gy]=gp(x,y);if(free(gx,gy)&&!(y>11&&y<27))ob[(cu+gx)+(cv+gy)*NT]=tc}
  for(let y=-60;y<=-24;y+=4)for(const x of[-3,4]){const[gx,gy]=gp(x,y);if(free(gx,gy))ob[(cu+gx)+(cv+gy)*NT]=tc}
  const block=(gx,gy,r)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const q=(cu+gx+a)+(cv+gy+b)*NT;if(ob[q]===0||ob[q]===29)ob[q]=29}};
  const prop=(code,x,y,r)=>{const[gx,gy]=gp(x,y);block(gx,gy,r);ob[(cu+gx)+(cv+gy)*NT]=code};
  prop(20,0,-4,1);prop(21,-8,-6,0);prop(21,8,-6,0);
  for(const sx of[-9,-6,6,9]){const[gx,gy]=gp(sx,6);if(pzT(gx,gy))prop(23,sx,6,0)}
  if(PR.length){prop(22,18,15,0);prop(22,-20,15,0)}else if(SP.wt==='oasis'){prop(22,6,18,0);prop(22,-6,18,0)}
 }
 for(let b=-R-8;b<=R+8;b++)for(let a=-R-8;a<=R+8;a++){const k=(cu+a)+(cv+b)*NT;if(HT.has(k)){const h=HT.get(k);L.set(k,(cu+a===h.door&&cv+b===(h.n?h.y0:h.y0+h.d-1))?56+ci:48+ci);continue}
  if(WT){const q=WT(a,b);if(q){L.set(k,q);continue}}
  if(P.wall){const dd=Math.hypot(a,b)+(fbm((cu+a)*.2,(cv+b)*.2,49)-.5)*3;if(Math.abs(dd-Rw)<(P.wall===18?2.3:1.1)&&!rdT(a,b)&&!pzT(a,b)){L.set(k,P.wall);continue}}
  if(rdT(a,b)){L.set(k,32+ci);continue}if(pzT(a,b))L.set(k,40+ci)}
 if(P.hand)for(const h of hl){const ex=h.door,ey=h.n?h.y0-1:h.y0+h.d,k=ex+ey*NT,t=L.get(k);if(t===undefined||t>=48||t===3){L.set(k,t>=32&&t<48?t:32+ci);ob[k]=0}}
 return L}
function calc(u,v){const px=(u+.5)*16/SS,py=(v+.5)*16/SS,fx=u*16+8,fy=v*16+8,h=height(px,py)+(fbm(fx/48,fy/48,91)-.5)*.05,nz=hash(u,v,1),nz2=hash(u,v,2);
 if(h<.05)return T.DEEP;if(h<.15)return T.WATER;
 const sandEdge=.205+(fbm(fx/30,fy/30,12)-.5)*.03;
 if(h<sandEdge)return h<.158?T.WET:T.SAND;
 const rd=gridDist(PATHG,px,py);
 const[cd,ci]=cityT(u,v);
 if(cd<0){const t0=cityLay(ci).get(u+v*NT);if(t0!==undefined)return t0;const PP=CPAR[ci],nn=fbm(u*.1+ci*7,v*.1,46),n2=fbm(u*.3,v*.3,47),qq=hash(u,v,70);
  let nh=false;for(let a=-2;a<=2&&!nh;a++)for(let b=-2;b<=2;b++)if(HT.has((u+a)+(v+b)*NT)){nh=true;break}
  if(nh){}else if(PP.tr&&qq<PP.tr)ob[u+v*NT]=1+((hash(u,v,71)*3)|0);else if(PP.cac&&qq<PP.cac)ob[u+v*NT]=10;
  return nn<.5?CFILL[ci][n2<.5?0:1]:CFILL[ci][2]}
 {const FT=featTile(u,v);if(FT!==null){if((FT===16||FT===17)&&hash(u,v,67)<.06)ob[u+v*NT]=FT===16?9:12;return FT}}
 const rv=gridDist(RIVG,px,py);
 if(rv<11){if(rd<5)return T.BRIDGE;if(rv<5)return T.WATER;return T.MUD}
 const vv=v/SS,cold=Math.max(0,Math.min(1,(78-vv+(fbm(fx/60,fy/60,200)-.5)*46)/22)),hot=Math.max(0,Math.min(1,(vv-168+(fbm(fx/60,fy/60,201)-.5)*46)/22));
 const dirt=fbm(fx/230,fy/230,31)+(nz2-.5)*.06,isR=rd<3.4;
 const vd=Math.hypot(px-VOL[0],py-VOL[1])/VR+(fbm(fx/40,fy/40,440)-.5)*.35;
 if(vd<.92+nz*.08&&!isR){const core=vd<.2,ch=Math.abs(fbm(fx/38,fy/38,441)-.5)<.065+(1-vd)*.03;return(core||(ch&&vd<.85))?T.LAVA:T.BASALT}
 if(h>.235&&cd>10&&!isR&&rd>RPASS){const[bd,pr,ph,pc]=vor(px,py);
  if(bd<WB+(fbm(px/90,py/90,614)-.5)*8&&!(ph<PASSP&&Math.abs(pr-pc)<PW))return(cold>.55&&fbm(px/70,py/70,615)>.5)?T.MSNOW:T.MOUNT}
 const RG=(a,b)=>1-Math.abs(fbm(a/60,b/60,447)*2-1),m0=h+(fbm(fx/40,fy/40,430)-.5)*.4;
 if(m0>.84+nz*.04&&!isR){return(m0>1.02&&RG(fx,fy)>.8)?T.MSNOW:T.MOUNT}
 if(isR||dirt>.64){return cold>nz*.9+.05&&cold>.2?T.SNOW:T.DIRT}
 const sw=h<sandEdge+.075&&fbm(fx/36,fy/36,320)>.56,rk=h>.3&&fbm(fx/80,fy/80,330)>.7;
 if(sw){if(hash(u,v,63)<.07)ob[u+v*NT]=11;return T.SWAMP}if(rk){const q=hash(u,v,63);if(q<.1)ob[u+v*NT]=12;else if(q<.14)ob[u+v*NT]=8;return T.ROCKG}
 let t=T.GRASS;const wT=fbm(fx/70,fy/70,300),wD=fbm(fx/90,fy/90,310),wM=fbm(fx/80,fy/80,340);
 if(wT>.6+nz*.08)t=T.TALL;else if(wD>.62+nz*.08)t=T.DRY;else if(wM>.62+nz*.08)t=T.MEAD;
 if(hot>nz2)t=T.SAV;
 if(dirt>.585&&nz<(dirt-.585)/.055*.55)return cold>.3?T.SNOW:T.DIRT;
 const isCold=cold>nz*.9+.05&&cold>.2;if(isCold)t=T.SNOW;
 const i=u+v*NT,fo=fbm(fx/100,fy/100,410);
 if(fo>.54&&!(hot>nz2)){const pr=Math.min(.86,(fo-.5)*4.2);if(hash(u,v,61)<pr)ob[i]=(cold>.3?4:1)+((hash(u,v,64)*3)|0)}
 else if(!ob[i]){const q=hash(u,v,62),qq=hash(u,v,66);
 if(t===T.SNOW){if(q<.03)ob[i]=9;else if(q<.05)ob[i]=4+((qq*3)|0);else if(q<.065)ob[i]=8}
 else if(t===T.SAV||t===T.DRY){if(q<.035)ob[i]=10;else if(q<.05)ob[i]=11;else if(q<.065)ob[i]=8}
 else{if(q<.03)ob[i]=1+((qq*3)|0);else if(q<.07)ob[i]=7;else if(q<.085)ob[i]=12;else if(q<.095)ob[i]=8}}
 return t}
function tinfo(u,v){if(u<0||v<0||u>=NT||v>=NT)return T.DEEP;const i=u+v*NT;let t=tm[i];if(t===255){t=calc(u,v);tm[i]=t}return t}
let SRCH=null;
function blockedTile(u,v){if(u<0||v<0||u>=NT||v>=NT)return true;const t=tinfo(u,v);if(t<64&&BLK[t])return true;const hT=HT.get(u+v*NT)||null;if(hT!==SRCH){if(hT){if(t<56)return true}else if(SRCH.fl>0||!(u===SRCH.door&&v===(SRCH.n?SRCH.y0-1:SRCH.y0+SRCH.d)))return true}return ob[u+v*NT]>0}

/* ---- texturas de casilla (generadas por codigo) ---- */
window.G={tinfo,NT,T,CITIES,SS,VOL,VR,BLK,kind,cit,vn,fbm,hash};
