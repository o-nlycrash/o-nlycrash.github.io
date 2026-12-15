// VoidSpire 3D: reemplaza SOLO el dibujo (render) del juego. La logica, el mapa, los monstruos y el HUD son los del juego original.
import * as THREE from '../lib/three.module.js';
import {GLTFLoader} from '../lib/GLTFLoader.js';
import {MeshoptDecoder} from '../lib/meshopt_decoder.module.js';
import * as SU from '../lib/SkeletonUtils.js';

const EL=ELEV/TS;            // altura por unidad de nivel, en tiles
const WALLH=1.7;             // alto de muros y rocas en tiles
const CH=16;                 // tiles por chunk de suelo
const M=u=>new URL('../models/'+u,import.meta.url).href;

// ---------- renderer y escena
const cv3=document.createElement('canvas');cv3.id='c3';cv3.style.cssText='position:fixed;inset:0;display:block;touch-action:none;z-index:-2';
const c2=document.getElementById('c');c2.style.zIndex='-1';document.body.style.background='transparent';c2.style.background='transparent';c2.style.pointerEvents=c2.style.pointerEvents;document.body.insertBefore(cv3,c2);
const renderer=new THREE.WebGLRenderer({canvas:cv3,antialias:!IS_TOUCH,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,IS_TOUCH?1.6:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;cv3.style.filter='saturate(.82) contrast(1.14) sepia(.12) brightness(.96)';{const vg=document.createElement('div');vg.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:-2;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 48%,rgba(10,6,4,.55) 100%)';document.body.appendChild(vg)}
const scene=new THREE.Scene();const FOG=0x1c1a1a;scene.background=new THREE.Color(0x05070b);scene.fog=new THREE.Fog(FOG,40,110);
const cam3=new THREE.PerspectiveCamera(32,1,.5,300);
const hemi=new THREE.HemisphereLight(0xaab4cc,0x4a3e32,.72);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffd49a,2.0);sun.castShadow=true;sun.shadow.mapSize.set(IS_TOUCH?1024:1536,IS_TOUCH?1024:1536);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:90});sun.shadow.bias=-.0012;sun.shadow.normalBias=.09;scene.add(sun,sun.target);
let QL=IS_TOUCH?1:0,QT=0,QN=0,QA=performance.now();
function setQ(l){QL=l;const base=Math.min(window.devicePixelRatio||1,IS_TOUCH?1.6:1.5);renderer.setPixelRatio([base,Math.min(base,1.1),.85,.7][l]);sun.castShadow=l<2;renderer.setSize(innerWidth,innerHeight,false)}
function adaptQ(){const n=performance.now(),dt=n-QA;QA=n;if(dt>250||document.hidden)return;QT+=dt;QN++;if(QT>=2500){const f=QN*1000/QT;QT=0;QN=0;if(f<30&&QL<3)setQ(QL+1);else if(f>56&&QL>(IS_TOUCH?1:0))setQ(QL-1)}}
function resize(){renderer.setSize(innerWidth,innerHeight,false);cv3.style.width=innerWidth+'px';cv3.style.height=innerHeight+'px';cam3.aspect=innerWidth/innerHeight;cam3.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

// ---------- colores del suelo (apagados, medievales)
const TC=[[10,12,16],[206,212,222],[84,78,70],[80,62,42],[84,92,80],[46,58,44],[44,74,92],[150,134,98],[70,66,72],[90,86,92],[200,72,30],[70,66,64],[92,66,44],[78,76,74],[92,82,66],[98,66,52],[118,44,46],[170,196,210],[120,114,106],[62,82,44]];
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return(h&1023)/1023};

const sn=(x,y)=>{const f=.22,u=x*f,v=y*f,i=Math.floor(u),k=Math.floor(v),a=u-i,b=v-k,sm=t=>t*t*(3-2*t),p=sm(a),q=sm(b);return(hsh(i,k)*(1-p)+hsh(i+1,k)*p)*(1-q)+(hsh(i,k+1)*(1-p)+hsh(i+1,k+1)*p)*q};
// ---------- suelo por chunks
const groundMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0});

groundMat.onBeforeCompile=sh=>{sh.uniforms.uT={value:0};sh.uniforms.uBox={value:new THREE.Vector4(0,0,0,0)};sh.uniforms.uLow={value:0};sh.uniforms.uY0={value:0};groundMat.userData.sh=sh;
sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float tt;attribute vec2 pp;attribute vec4 nbt;varying float vT;varying vec2 vP;varying vec4 vNb;uniform vec4 uBox;uniform float uLow,uY0;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=tt;vP=pp;vNb=nbt;if(uLow>0.&&transformed.y>uY0+.45&&transformed.x>uBox.x&&transformed.x<uBox.z&&transformed.z>uBox.y&&transformed.z<uBox.w)transformed.y=uY0+(transformed.y-uY0)*(1.-.6*uLow);');
sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vT;varying vec2 vP;varying vec4 vNb;uniform float uT;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float edge(vec2 f,float w){return smoothstep(0.,w,f.x)*smoothstep(0.,w,f.y)*smoothstep(0.,w,1.-f.x)*smoothstep(0.,w,1.-f.y);}
float hgt(float t,vec2 p){
 if(t==2.||t==15.||t==14.||t==9.||t==13.||t==8.||t==11.){
  float sc=t==15.?4.:(t==2.?3.:(t==14.?7.:(t==13.?2.:2.5)));
  vec2 q=p*sc;float row=floor(q.y);q.x+=mod(row,2.)*.5;
  if(t==2.||t==13.)q+=(vec2(vn(p*5.),vn(p*5.+7.))-.5)*.12;
  vec2 id=floor(q),f=fract(q);float d=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
  float dome=smoothstep(0.,.3,d);return dome*(.55+.45*h21(id));}
 if(t==3.)return vn(p*2.5)*.6+vn(p*7.)*.4;
 if(t==19.||t==4.||t==5.)return vn(p*5.)*.6+vn(p*13.)*.4;
 if(t==7.)return .5+.5*sin((p.x*.8+p.y*1.7+vn(p*3.)*2.5)*7.);
 if(t==12.){float f=fract(p.y*4.);return smoothstep(0.,.08,f)*smoothstep(0.,.08,1.-f);}
 if(t==1.||t==17.)return vn(p*8.)*.4;
 return 0.;
}
vec3 pat(float t,vec2 p){
 float fw=fwidth(p.x)+fwidth(p.y);float n1=vn(p*3.),n2=mix(vn(p*11.),.5,smoothstep(.12,.4,fw)),n3=mix(vn(p*37.),.5,smoothstep(.03,.12,fw));
 if(t==2.||t==15.||t==14.||t==9.||t==13.||t==8.||t==11.){
  float sc=t==15.?4.:(t==2.?3.:(t==14.?7.:(t==13.?2.:2.5)));
  vec2 q=p*sc;float row=floor(q.y);q.x+=mod(row,2.)*.5;
  if(t==2.||t==13.)q+=(vec2(vn(p*5.),vn(p*5.+7.))-.5)*.12;
  vec2 id=floor(q),f=fract(q);float m=edge(f,t==14.?.12:.09);m=mix(m,.82,smoothstep(.1,.35,fw*sc));
  float tone=.8+.32*h21(id);
  float hi=smoothstep(.2,.02,min(f.x,f.y))*.22,lo=smoothstep(.2,.02,min(1.-f.x,1.-f.y))*.26;float cr=smoothstep(.035,.0,abs(vn(q*5.+id*7.)-.5))*.5*step(.6,h21(id+11.));vec3 hue=vec3(1.+.12*(h21(id+3.)-.5),1.+.03*(h21(id+5.)-.5),1.-.14*(h21(id+7.)-.5));vec3 base=vec3(mix(.24,1.,m)*tone*(.84+.28*n3)*(1.+hi*m-lo*m)*(1.-cr)*(t==13.?.95+.1*n1:1.))*mix(vec3(1.),hue,m);
  float moss=smoothstep(.58,.8,vn(p*1.1+11.))*(1.-.5*m);float grime=smoothstep(.55,.85,vn(p*.45+2.))*.28;
  base*=1.-grime;base=mix(base,base*vec3(.72,1.05,.5),moss*.75*(t==2.||t==15.?1.:.5));
  return base;
 }
 if(t==12.){float q=p.y*4.;float id=floor(q);float f=fract(q);float m=smoothstep(0.,.07,f)*smoothstep(0.,.07,1.-f);float gr=.88+.12*sin(p.x*2.5+h21(vec2(id,3.))*30.+n2*5.);float seg=step(.5,fract(p.x*.5+h21(vec2(id,1.))));return vec3(mix(.55,1.,m)*gr*(.9+.2*h21(vec2(id,seg+floor(p.x*.5)))));}
 if(t==19.||t==4.||t==5.){float big=vn(p*.5);float g=.7+.3*n1+.2*n2+.1*n3+.28*(big-.5);float bl=step(.84,h21(floor(p*18.)))*.16;float fl=step(.987,h21(floor(p*9.+3.)))*.6;float tuft=smoothstep(.62,.9,vn(p*vec2(16.,46.)+n1*3.))*.2;float dk=smoothstep(.55,.8,vn(p*1.7+5.))*.22;float gg=g+bl+tuft-dk;vec3 cg=vec3(gg*.9+fl,gg*1.1+fl*.8,gg*.7+fl*.1);return mix(cg,cg*vec3(1.1,1.0,.72),smoothstep(.55,.75,vn(p*.7+20.))*.6);}
 if(t==3.){float mud=smoothstep(.5,.78,vn(p*.8+5.));float rut=smoothstep(.45,.5,abs(fract(p.x*.35+n1*.3)-.5))*.0;float pd=smoothstep(.7,.78,vn(p*.6+9.));vec3 d=vec3(.7+.3*n1+.2*n2+.04*step(.96,h21(floor(p*22.))));d=mix(d,d*vec3(.62,.58,.54),mud*.55);d=mix(d,d*vec3(.55,.6,.7),pd*.6);float peb=step(.9,vn(p*26.))*.22,crk=smoothstep(.03,.0,abs(vn(p*7.+3.)-.5))*.3;d=d*(1.+peb-crk);return d;}
 if(t==7.){float r=sin((p.x*.8+p.y*1.7+n1*2.5)*7.)*.05;return vec3(.92+.14*n1+.08*n3+r);}
 if(t==1.||t==17.){return vec3(.96+.06*n2+.05*step(.97,h21(floor(p*30.)))*3.);}
 if(t==6.){float w=sin(p.x*3.+uT*1.4+n1*6.)*sin(p.y*2.6-uT*1.1+n2*3.);float sp=step(.93,vn(p*9.+vec2(uT*.6,-uT*.4)))*.5;return vec3(.55+.22*w+.12*n2+sp,.75+.2*w+sp,1.1+.12*w+sp);}
 if(t==10.){float w=.7+.5*vn(p*4.+uT*.5)+.4*vn(p*11.-uT*.8);return vec3(w*1.3,w*.75,w*.3);}
 if(t==16.){float s=step(.5,fract(p.x*4.));return vec3(.9+.14*s,.9,.9)*(.93+.1*n3);}
 return vec3(.88+.18*n2);
}`).replace('#include <color_fragment>','#include <color_fragment>\n{bool tl=(vT==2.||vT==15.||vT==14.||vT==9.||vT==13.||vT==8.||vT==11.||vT==12.);vec2 q=vP+(tl?vec2(0.):(vec2(vn(vP*.35),vn(vP*.35+9.))-.5)*.5);float big=vn(q*.045)*.55+vn(q*.13)*.45;float tint=vn(q*.021+4.);vec3 warm=vec3(1.06,1.0,.9),cool=vec3(.92,.98,1.04);vec3 pc=pat(vT,vT==0.?q:q);{vec2 fq=fract(vP);float ed[4];ed[0]=fq.y;ed[1]=1.-fq.x;ed[2]=1.-fq.y;ed[3]=fq.x;float nz=vn(vP*7.+3.)-.5;for(int si=0;si<4;si++){float nt=floor((si==0?vNb.x:si==1?vNb.y:si==2?vNb.z:vNb.w)+.5);if(nt>.5&&ed[si]<.5){float bb=1.-smoothstep(0.,.5,ed[si]);float sg=nt>vT?1.:-1.;float kk=smoothstep(.35,.65,.5*bb+nz*sg*1.1*bb);pc=mix(pc,pat(nt,q),kk);}}}diffuseColor.rgb*=pc*(.8+.4*big)*mix(cool,warm,smoothstep(.35,.65,tint));}')
.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{if(vT>.5&&vT!=6.&&vT!=10.){float hh=hgt(vT,vP);vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float dhx=dFdx(hh),dhy=dFdy(hh);vec3 R1=cross(dpy,normal),R2=cross(normal,dpx);float det=dot(dpx,R1);float fade=1.-smoothstep(14.,40.,length(vViewPosition));vec3 gr=sign(det)*(dhx*R1+dhy*R2);normal=normalize(abs(det)*normal-gr*.55*fade);}}`);};
const scatterMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide});const dispC=m=>{m.traverse(o=>{if(o.geometry)o.geometry.dispose()})};
const chunks=new Map();let curLv=null;const gGroup=new THREE.Group();scene.add(gGroup);
const ZT={snow:[1.28,1.3,1.4],desert:[1.5,1.32,.98],tropic:[1.05,1.22,.92],rock:[.82,.82,.9],swamp:[.78,.92,.72],forest:[.86,1.1,.8]};
const zoneMap=new WeakMap();
function zoneAt(L,x,y){let z=zoneMap.get(L);if(!z){z={cells:new Map(),bs:(L.buildings||[]).filter(b=>b.th&&ZT[b.th])};zoneMap.set(L,z)}
  if(!z.bs.length)return null;const k=(x>>3)+','+(y>>3);if(z.cells.has(k))return z.cells.get(k);let best=null,bd=28;for(const b of z.bs){const d=Math.hypot(b.tx+b.w/2-x,b.ty+b.h/2-y);if(d<bd){bd=d;best=ZT[b.th]}}z.cells.set(k,best);return best}
const lawnMap=new WeakMap();
function visT(L,x,y){const i=y*L.w+x,t=L.t[i];if(t!==T.COBBLE&&t!==2||L.id!=='sur')return t;
  if(x<246||x>326||y<258||y>322)return t;let m=lawnMap.get(L);
  if(!m){m=new Uint8Array(L.w*L.h);const occ=new Uint8Array(L.w*L.h);for(const b of L.buildings)for(let yy=b.ty-1;yy<b.ty+b.h+1;yy++)for(let xx=b.tx-1;xx<b.tx+b.w+1;xx++)if(xx>=0&&yy>=0&&xx<L.w&&yy<L.h)occ[yy*L.w+xx]=1;
    for(let yy=258;yy<=322;yy++)for(let xx=246;xx<=326;xx++){const k=yy*L.w+xx;if(L.t[k]!==2){m[k]=0;continue}let near=0;for(let dy=-3;dy<=3&&!near;dy++)for(let dx=-3;dx<=3;dx++){const X=xx+dx,Y=yy+dy;if(X<0||Y<0||X>=L.w||Y>=L.h)continue;const q=Y*L.w+X;if(occ[q]||L.t[q]===9||L.t[q]===6){near=1;break}}
      const path=(xx%11===0||xx%11===1||yy%11===0||yy%11===1);m[k]=near||path?0:1}
    lawnMap.set(L,m)}
  return m[i]?T.GRASS:t}
function buildChunk(L,cx,cy){
  const P=[],C=[],TT=[],PP=[],NB=[];let curT=0,mode=0;const quad=(a,b,c,d,col,k=1)=>{const r=col[0]*k/255,g=col[1]*k/255,bl=col[2]*k/255;for(const v of [a,b,c,a,c,d]){P.push(v[0],v[1],v[2]);C.push(r,g,bl);TT.push(curT);NB.push(0,0,0,0);if(mode===0)PP.push(v[0],v[2]);else if(mode===1)PP.push(v[2],v[1]);else PP.push(v[0],v[1])}};
  const x0=cx*CH,y0=cy*CH,x1=Math.min(L.w,x0+CH),y1=Math.min(L.h,y0+CH);
  const topH=(x,y)=>{if(x<0||y<0||x>=L.w||y>=L.h)return 0;const i=y*L.w+x,t=L.t[i];let h=L.ht[i]*EL;if((t===T.WALL||t===T.ROCK))h+=WALLH;if(t===T.WATER)h-=.12;return h};
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    const i=y*L.w+x,t=visT(L,x,y);const wall=(t===T.WALL||t===T.ROCK);if(wall&&L.edge&&L.edge[i]!==1)continue;
    const col0=TC[t]||TC[0],col=col0,j=.9+sn(x,y)*.14+hsh(x,y)*.06,h=topH(x,y);curT=t;mode=0;
    if(t===T.WALL&&L.winfo&&L.winfo.has(i)){const wb=L.winfo.get(i).b;
      if(wb&&wb.w>=3&&wb.h>=3){const fl=L.ht[i]*EL,ix=Math.min(wb.tx+wb.w-2,Math.max(wb.tx+1,x)),iy=Math.min(wb.ty+wb.h-2,Math.max(wb.ty+1,y));let ft=visT(L,ix,iy);if(ft===T.WALL||ft===0)ft=T.WOOD;
        const fc=TC[ft]||TC[0];curT=ft;mode=0;quad([x,fl,y],[x,fl,y+1],[x+1,fl,y+1],[x+1,fl,y],fc,j);
        const TH=.34,hi=fl+WALLH,lo=fl;curT=t;const wcx=wb.wc||wb.wall,col=wcx?[Math.min(255,wcx[0]*1.02),Math.min(255,wcx[1]*1.0),Math.min(255,wcx[2]*.98)]:col0;
        const bx=[x,x+1],bz=[y,y+1];if(x===wb.tx)bx[1]=x+TH;if(x===wb.tx+wb.w-1)bx[0]=x+1-TH;if(y===wb.ty)bz[1]=y+TH;if(y===wb.ty+wb.h-1)bz[0]=y+1-TH;
        const boxes=[];const ox=(x===wb.tx||x===wb.tx+wb.w-1),oz=(y===wb.ty||y===wb.ty+wb.h-1);
        if(ox)boxes.push([bx[0],bx[1],y,y+1]);if(oz)boxes.push([x,x+1,bz[0],bz[1]]);
        for(const[x0b,x1b,z0b,z1b]of boxes){mode=0;quad([x0b,hi,z0b],[x0b,hi,z1b],[x1b,hi,z1b],[x1b,hi,z0b],col,j);
          mode=1;quad([x1b,hi,z0b],[x1b,hi,z1b],[x1b,lo,z1b],[x1b,lo,z0b],col,.7*j);quad([x0b,hi,z1b],[x0b,hi,z0b],[x0b,lo,z0b],[x0b,lo,z1b],col,.7*j);
          mode=2;quad([x1b,hi,z1b],[x0b,hi,z1b],[x0b,lo,z1b],[x1b,lo,z1b],col,.62*j);quad([x0b,hi,z0b],[x1b,hi,z0b],[x1b,lo,z0b],[x0b,lo,z0b],col,.62*j)}
        continue}}
    const nbv=[0,0,0,0];if(!wall&&t!==0){[[0,-1],[1,0],[0,1],[-1,0]].forEach((d,k)=>{const X=x+d[0],Y=y+d[1];if(X<0||Y<0||X>=L.w||Y>=L.h)return;const tn=visT(L,X,Y);if(tn!==t&&tn!==T.WALL&&tn!==T.ROCK&&tn!==0&&tn!==10&&t!==10)nbv[k]=tn})}
    {const own=!(t===T.WALL||t===T.ROCK||t===0);const cc=(cx,cy)=>{if(!own)return col;let r=0,g=0,b=0,n=0;for(const[ox,oy]of[[-1,-1],[0,-1],[-1,0],[0,0]]){const X=cx+ox,Y=cy+oy;if(X<0||Y<0||X>=L.w||Y>=L.h)continue;const tt2=visT(L,X,Y);if(tt2===T.WALL||tt2===T.ROCK||tt2===0)continue;let c=TC[tt2]||TC[0];if(tt2===2||tt2===14||tt2===15){const zt=zoneAt(L,X,Y);if(zt)c=[c[0]*zt[0],c[1]*zt[1],c[2]*zt[2]]}r+=c[0];g+=c[1];b+=c[2];n++}return n?[r/n,g/n,b/n]:col};
    const vs=[[x,h,y],[x,h,y+1],[x+1,h,y+1],[x+1,h,y]],cs=[cc(x,y),cc(x,y+1),cc(x+1,y+1),cc(x+1,y)];for(const i of [0,1,2,0,2,3]){const v=vs[i],c=cs[i];P.push(v[0],v[1],v[2]);C.push(c[0]*j/255,c[1]*j/255,c[2]*j/255);TT.push(curT);PP.push(v[0],v[2]);NB.push(...nbv)}}
    // caras laterales cuando el vecino es mas bajo
    for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nh=topH(x+dx,y+dz);if(nh>=h-.01)continue;const lo=Math.min(nh,h-.02);const k=.62;mode=dx?1:2;
      if(dx===1)quad([x+1,h,y],[x+1,h,y+1],[x+1,lo,y+1],[x+1,lo,y],col,k*j);
      else if(dx===-1)quad([x,h,y+1],[x,h,y],[x,lo,y],[x,lo,y+1],col,k*j);
      else if(dz===1)quad([x+1,h,y+1],[x,h,y+1],[x,lo,y+1],[x+1,lo,y+1],col,k*j);
      else quad([x,h,y],[x+1,h,y],[x+1,lo,y],[x,lo,y],col,k*j)}}
  const SP=[],SC=[];const tri=(a,b,c,col)=>{for(const v of[a,b,c]){SP.push(v[0],v[1],v[2]);SC.push(col[0],col[1],col[2])}};
  const lc=(r,g,b)=>{const c=new THREE.Color().setRGB(r/255,g/255,b/255,THREE.SRGBColorSpace);return[c.r,c.g,c.b]};
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*L.w+x,t=visT(L,x,y);if(L.spec&&L.spec.has&&L.spec.has(i))continue;const h0=hsh(x*7+3,y*13+1);
    const gr=t===T.GRASS||t===T.TUNDRA||t===T.SWAMP,ro=gr||t===T.DIRT||t===T.GRAVEL||t===T.SAND||t===T.ASH;if(!ro)continue;const hy=L.ht[i]*EL;
    if(gr&&h0<.55){const n=h0<.2?3:h0<.4?2:1;for(let k=0;k<n;k++){const px=x+.1+hsh(x*3+k,y*5)*.8,pz=y+.1+hsh(x*5,y*3+k)*.8,hh=.22+hsh(x+k,y*9)*.28,w=.09+hsh(x*2,y+k)*.05,an=hsh(x*11+k,y*17)*3.14;const g=t===T.SWAMP?[70,92,52]:t===T.TUNDRA?[120,128,88]:[70+hsh(x,k)*40,118+hsh(k,y)*50,50+hsh(x,y)*30];const col=lc(g[0],g[1],g[2]),cb=lc(g[0]*.8,g[1]*.8,g[2]*.8);
        for(let b=0;b<3;b++){const a=an+b*1.05,dx=Math.cos(a)*w,dz=Math.sin(a)*w,lean=(hsh(x+b,y*k+2)-.5)*.14;const A=[px-dx,hy,pz-dz],B=[px+dx,hy,pz+dz],Tp=[px+lean,hy+hh,pz+lean*.5];SP.push(A[0],A[1],A[2],B[0],B[1],B[2],Tp[0],Tp[1],Tp[2]);SC.push(cb[0],cb[1],cb[2],cb[0],cb[1],cb[2],col[0],col[1],col[2])}}}
    if(gr&&h0>.93){const px=x+.2+hsh(x,y*2)*.6,pz=y+.2+hsh(x*2,y)*.6,fc=[[250,250,240],[250,220,70],[240,130,170],[230,70,70],[150,150,250]][Math.floor(hsh(x*9,y*4)*5)];const col=lc(fc[0],fc[1],fc[2]),st=lc(60,110,50),r=.07;
      tri([px-.015,hy,pz],[px+.015,hy,pz],[px,hy+.2,pz+.01],st);tri([px-r,hy+.2,pz],[px+r,hy+.2,pz],[px,hy+.26,pz+r*.8],col);tri([px-r,hy+.2,pz],[px,hy+.26,pz-r*.8],[px+r,hy+.2,pz],col)}
    if(h0>.965&&t!==T.SAND){const px=x+.2+hsh(x,y*7)*.6,pz=y+.2+hsh(x*7,y)*.6,r=.11+hsh(x*3,y*3)*.12,v=110+hsh(x,y)*50,col=lc(v,v-4,v-10),dk=lc(v*.7,v*.68,v*.65);const P0=[px-r,hy,pz-r],P1=[px+r,hy,pz-r],P2=[px+r,hy,pz+r],P3=[px-r,hy,pz+r],Tp=[px,hy+r*1.2,pz];
      tri(P3,P2,Tp,col);tri(P2,P1,Tp,dk);tri(P1,P0,Tp,col);tri(P0,P3,Tp,dk)}
  }
  let sm=null;if(SP.length){const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(SP,3));sg.setAttribute('color',new THREE.Float32BufferAttribute(SC,3));sg.computeVertexNormals();sm=new THREE.Mesh(sg,scatterMat);sm.castShadow=false;sm.receiveShadow=true}
  if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('tt',new THREE.Float32BufferAttribute(TT,1));g.setAttribute('pp',new THREE.Float32BufferAttribute(PP,2));g.setAttribute('nbt',new THREE.Float32BufferAttribute(NB,4));g.computeVertexNormals();
  const m=new THREE.Mesh(g,groundMat);m.receiveShadow=true;m.castShadow=false;if(sm)m.add(sm);return m}
function syncGround(L,cxT,cyT){
  if(curLv!==L){try{revealRect(L,0,0,L.w,L.h)}catch(e){}pGroup.clear();propMap.clear();for(const m of chunks.values()){if(m){gGroup.remove(m);dispC(m)}}chunks.clear();curLv=L;for(const g of bGroup.children)disposeBuilding(g);bGroup.clear();bMeshes.clear();for(const e of pool.values()){scene.remove(e.g);freeEnt(e)}pool.clear()}
  const R=3,ccx=Math.floor(cxT/CH),ccy=Math.floor(cyT/CH),want=new Set();
  for(let cy=ccy-R;cy<=ccy+R;cy++)for(let cx=ccx-R;cx<=ccx+R;cx++){if(cx<0||cy<0||cx*CH>=L.w||cy*CH>=L.h)continue;const k=cx+','+cy;want.add(k);if(!chunks.has(k)){const m=buildChunk(L,cx,cy);chunks.set(k,m);if(m)gGroup.add(m)}}
  for(const[k,m]of chunks){if(!want.has(k)){if(m){gGroup.remove(m);dispC(m)}chunks.delete(k)}}}

try{const bm=document.getElementById('bigmap');if(bm)bm.addEventListener('click',e=>e.stopImmediatePropagation(),true)}catch(e){}
const bGroup=new THREE.Group();scene.add(bGroup);const bMeshes=new Map();
// ---------- edificios procedurales (paredes con textura, techo de dos aguas, puerta, ventanas, chimenea)
const TXC={};let rs=12345;const rnd=()=>(rs=(rs*1664525+1013904223)>>>0)/4294967296;
function ctex(name,fn,S=256){if(TXC[name])return TXC[name];const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');fn(g,S);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return TXC[name]=t}
const speck=(g,S,n,a)=>{for(let i=0;i<n;i++){const v=rnd()>.5?255:0;g.fillStyle='rgba('+v+','+v+','+v+','+(a*rnd())+')';const w=1+rnd()*3;g.fillRect(rnd()*S,rnd()*S,w,w)}};
const dabs=(g,S,n,cols,rmin,rmax)=>{for(let i=0;i<n;i++){const x=rnd()*S,y=rnd()*S,r=rmin+rnd()*(rmax-rmin),c=cols[(rnd()*cols.length)|0];const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}};
const streaks=(g,S,n,a)=>{for(let i=0;i<n;i++){const x=rnd()*S,w=2+rnd()*10,h=S*(.15+rnd()*.5),gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(40,32,24,'+(a*rnd())+')');gr.addColorStop(1,'rgba(40,32,24,0)');g.fillStyle=gr;g.save();g.translate(x,rnd()*S*.4);g.fillRect(0,0,w,h);g.restore()}};
const crack=(g,S,x,y,len,a)=>{g.strokeStyle='rgba(20,14,10,'+a+')';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);for(let k=0;k<len;k++){x+=(rnd()-.5)*14;y+=4+rnd()*8;g.lineTo(x,y)}g.stroke()};
const texPlaster=()=>ctex('plaster',(g,S)=>{g.fillStyle='#d9d3c3';g.fillRect(0,0,S,S);dabs(g,S,40,['rgba(255,250,235,.35)','rgba(120,100,76,.28)','rgba(150,130,100,.22)'],30,90);speck(g,S,5000,.14);streaks(g,S,22,.35);for(let i=0;i<4;i++){const x=rnd()*S,y=rnd()*S*.7,w=30+rnd()*50,h=20+rnd()*30;g.fillStyle='rgba(150,96,70,.55)';g.beginPath();g.ellipse(x,y,w/2,h/2,rnd(),0,7);g.fill();g.fillStyle='rgba(70,44,30,.35)';for(let k=0;k<12;k++)g.fillRect(x-w/2+rnd()*w,y-h/2+rnd()*h,6,3)}for(let i=0;i<5;i++)crack(g,S,rnd()*S,rnd()*S*.5,6+rnd()*8,.4);const gr=g.createLinearGradient(0,S*.7,0,S);gr.addColorStop(0,'rgba(60,50,30,0)');gr.addColorStop(1,'rgba(50,64,30,.38)');g.fillStyle=gr;g.fillRect(0,S*.7,S,S*.3)},512);
const texTimber=()=>ctex('timber',(g,S)=>{g.fillStyle='#d8d0bb';g.fillRect(0,0,S,S);dabs(g,S,36,['rgba(255,250,235,.3)','rgba(110,90,66,.3)'],30,80);speck(g,S,4500,.14);streaks(g,S,18,.3);const b=S*.06,col='#3d2616';const wood=(x,y,w,h,vert)=>{g.fillStyle=col;g.fillRect(x,y,w,h);for(let i=0;i<(vert?h:w)/5;i++){g.fillStyle='rgba(' +(rnd()>.5?'120,84,52':'20,12,6')+','+(.1+rnd()*.2)+')';if(vert)g.fillRect(x+rnd()*w,y+rnd()*h,1+rnd()*2,10+rnd()*40);else g.fillRect(x+rnd()*w,y+rnd()*h,10+rnd()*40,1+rnd()*2)}g.fillStyle='rgba(255,220,170,.16)';if(vert)g.fillRect(x,y,2,h);else g.fillRect(x,y,w,2);g.fillStyle='rgba(0,0,0,.3)';if(vert)g.fillRect(x+w-2,y,2,h);else g.fillRect(x,y+h-2,w,2)};
wood(0,0,S,b,0);wood(0,S-b,S,b,0);wood(0,0,b,S,1);wood(S-b,0,b,S,1);wood(S/2-b/2,0,b,S,1);wood(0,S/2-b/2,S,b,0);g.strokeStyle=col;g.lineWidth=b*.7;g.beginPath();g.moveTo(b,S/2);g.lineTo(S/2-b/2,b);g.moveTo(S-b,S/2);g.lineTo(S/2+b/2,b);g.moveTo(b,S-b);g.lineTo(S/2-b/2,S/2+b/2);g.moveTo(S-b,S-b);g.lineTo(S/2+b/2,S/2+b/2);g.stroke();for(const[x,y]of[[b/2,S/2],[S-b/2,S/2],[S/2,b/2],[S/2,S-b/2],[S/2,S/2]]){g.fillStyle='#1c1008';g.beginPath();g.arc(x,y,3,0,7);g.fill()}const gr=g.createLinearGradient(0,S*.75,0,S);gr.addColorStop(0,'rgba(60,50,30,0)');gr.addColorStop(1,'rgba(50,60,30,.35)');g.fillStyle=gr;g.fillRect(0,S*.75,S,S*.25)},512);
const texStone=()=>ctex('stone',(g,S)=>{g.fillStyle='#3a3732';g.fillRect(0,0,S,S);let y=0;while(y<S){const bh=S*(.09+rnd()*.07),off=rnd()*S*.2;let x=-off;while(x<S){const bw=S*(.14+rnd()*.14),w=Math.min(bw,S+off-x+10);const base=118+rnd()*84|0,wm=(rnd()-.5)*22|0;const r=base+wm,gg=base-2,b=base-wm*.9-6;g.fillStyle='rgb('+r+','+gg+','+b+')';const m=2.5;g.fillRect(x+m,y+m,bw-m*2,bh-m*2);const gr=g.createLinearGradient(x,y,x+bw*.4,y+bh);gr.addColorStop(0,'rgba(255,255,240,.22)');gr.addColorStop(.5,'rgba(255,255,240,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=gr;g.fillRect(x+m,y+m,bw-m*2,bh-m*2);g.fillStyle='rgba(255,255,240,.28)';g.fillRect(x+m,y+m,bw-m*2,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+m,y+bh-m-2,bw-m*2,2);if(rnd()<.35)crack(g,S,x+bw*(.2+rnd()*.6),y+m,2+rnd()*3,.45);x+=bw}y+=bh}dabs(g,S,22,['rgba(70,98,44,.35)','rgba(20,16,10,.3)','rgba(180,170,140,.15)'],14,60);speck(g,S,3500,.16);const gr=g.createLinearGradient(0,S*.72,0,S);gr.addColorStop(0,'rgba(60,80,30,0)');gr.addColorStop(1,'rgba(60,84,30,.45)');g.fillStyle=gr;g.fillRect(0,S*.72,S,S*.28)},512);
const texDoor=()=>ctex('door',(g,S)=>{g.fillStyle='#2e1c10';g.fillRect(0,0,S,S);const n=5,pw=S/n;for(let i=0;i<n;i++){const v=70+rnd()*34|0;g.fillStyle='rgb('+(v+14)+','+(v-8)+','+(v-30)+')';g.fillRect(i*pw+2,0,pw-4,S);for(let k=0;k<26;k++){g.fillStyle='rgba('+(rnd()>.5?'20,10,4':'140,96,60')+','+(.1+rnd()*.2)+')';g.fillRect(i*pw+4+rnd()*(pw-10),rnd()*S,1+rnd()*2,14+rnd()*60)}g.fillStyle='rgba(0,0,0,.4)';g.fillRect(i*pw,0,3,S)}for(const y of[S*.2,S*.76]){g.fillStyle='#1c1c20';g.fillRect(0,y,S,S*.07);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(0,y,S,2);g.fillStyle='#3a3a42';for(let i=0;i<n;i++){g.beginPath();g.arc(i*pw+pw/2,y+S*.035,3,0,7);g.fill()}}speck(g,S,900,.12)},256);
const texShingle=()=>ctex('shingle',(g,S)=>{g.fillStyle='#3e352c';g.fillRect(0,0,S,S);const rh=S/10,cw=S/8;for(let r=-1;r<11;r++){const off=(r%2)*cw/2;for(let c=-1;c<9;c++){const v=168+rnd()*70|0,wm=(rnd()-.5)*18|0;g.fillStyle='rgb('+(v+wm)+','+(v-6)+','+(v-14-wm)+')';g.beginPath();g.moveTo(c*cw+off,r*rh);g.lineTo(c*cw+off+cw,r*rh);g.lineTo(c*cw+off+cw,r*rh+rh*.78);g.quadraticCurveTo(c*cw+off+cw/2,r*rh+rh*1.4,c*cw+off,r*rh+rh*.78);g.closePath();g.fill();g.strokeStyle='rgba(24,16,8,.6)';g.lineWidth=2;g.stroke();g.fillStyle='rgba(255,240,210,.16)';g.fillRect(c*cw+off+3,r*rh+2,cw-6,3)}}dabs(g,S,20,['rgba(60,84,36,.3)','rgba(18,12,6,.28)'],16,56);speck(g,S,2600,.14)},512);
const sRGB=(r,g,b)=>{const c=new THREE.Color().setRGB(r/255,g/255,b/255,THREE.SRGBColorSpace);return c};
const vc=(r,g,b)=>{const c=sRGB(r,g,b);return[c.r,c.g,c.b]};
function tb(A,cx,cy,cz,sx,sy,sz,c){const hx=sx/2,hy=sy/2,hz=sz/2;const F=[[1,0,0,[[hx,-hy,hz],[hx,-hy,-hz],[hx,hy,-hz],[hx,hy,hz]]],[-1,0,0,[[-hx,-hy,-hz],[-hx,-hy,hz],[-hx,hy,hz],[-hx,hy,-hz]]],[0,1,0,[[-hx,hy,hz],[hx,hy,hz],[hx,hy,-hz],[-hx,hy,-hz]]],[0,-1,0,[[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz]]],[0,0,1,[[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]]],[0,0,-1,[[hx,-hy,-hz],[-hx,-hy,-hz],[-hx,hy,-hz],[hx,hy,-hz]]]];
  for(const f of F){for(const i of [0,1,2,0,2,3]){const v=f[3][i];A.P.push(cx+v[0],cy+v[1],cz+v[2]);A.N.push(f[0],f[1],f[2]);A.C.push(c[0],c[1],c[2])}}}
function tg(A,geo,x,y,z,c,ry){const m=new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,y,z);let g=geo.clone();g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){A.P.push(p[i]);A.N.push(n[i])}for(let i=0;i<p.length/3;i++)A.C.push(c[0],c[1],c[2]);g.dispose()}
function mkMesh(A,mat){if(!A.P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(A.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(A.C,3));const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}
function boxUVs(geo,w,h,d,tw){const uv=geo.attributes.uv,fs=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*fs[f][0]/tw,uv.getY(i)*fs[f][1]/tw)}}
function gableRoof(a,b,tw,pf){const ox=.35,oz=.42,L=a+2*ox,s=b/2+oz,rise=Math.min(2.6,Math.max(.9,s*.7))*(pf||1),sl=Math.hypot(s,rise),P=[],U=[];
  const quad=(p,uv)=>{for(const i of [0,1,2,0,2,3]){P.push(p[i][0],p[i][1],p[i][2]);U.push(uv[i][0],uv[i][1])}};const u0=-L/2/tw,u1=L/2/tw,v1=sl/tw;
  quad([[-L/2,0,s],[L/2,0,s],[L/2,rise,0],[-L/2,rise,0]],[[u0,0],[u1,0],[u1,v1],[u0,v1]]);
  quad([[L/2,0,-s],[-L/2,0,-s],[-L/2,rise,0],[L/2,rise,0]],[[u1,0],[u0,0],[u0,v1],[u1,v1]]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.computeVertexNormals();
  const yb=rise*oz/s,G={P:[],N:[],C:[]};return{geo:g,rise,s,L,yb}}
const bMatCache=new Map();
function bmat(kind,col,tex){const k=kind+col.getHexString();let m=bMatCache.get(k);if(!m){m=kind==='trim'?new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}):new THREE.MeshStandardMaterial({map:tex,color:col,roughness:.92});bMatCache.set(k,m)}return m}
function makeBuilding(b,L){
  const id=b.id||'casa',w=b.w,d=b.h,g=new THREE.Group();const VV=((b.tx*7+b.ty*13)>>>0)%6;
  const stone=/torre|banco|palacio|ayuntamiento|templo|sala|herreria|salon/.test(id),timber=/^casa|taberna/.test(id)||!b.id;
  const wc0=(b.wc||b.wall||[170,150,130]),wc=wc0.map(v=>Math.min(255,v*1.08));let rc=(b.rc||b.roof||[130,80,64]);
  if(!/torre|templo|palacio/.test(id)&&(rc[0]+rc[1]+rc[2])/3<105){const WR=[[176,84,56],[160,104,64],[196,124,64],[132,64,54],[96,128,88],[170,96,70]];rc=WR[((b.tx*7+b.ty*13)>>>0)%WR.length]}
  const wh0=id==='torre'?5.6:id==='palacio'||id==='ayuntamiento'?3.4:id==='templo'?3.6:timber?2.5+(d>=6?.3:0):2.8,wh=wh0+((!b.id||/^casa/.test(id))&&(VV===2||VV===5)?1.1:0)+(id==='sala'?-.3:0)+(id==='banco'?.5:0);
  const isCasa=/^casa/.test(id)||!b.id,wallTex=stone?texStone():timber?(isCasa&&(VV===1||VV===4)?texPlaster():isCasa&&VV===3?texStone():texTimber()):texPlaster();
  const wcol=sRGB(Math.min(255,wc[0]*.95),Math.min(255,wc[1]*.93),Math.min(255,wc[2]*.9));
  const tw=stone?2.2:2.6;
  const wg=new THREE.BoxGeometry(w+.06,wh,d+.06);boxUVs(wg,w+.06,wh,d+.06,tw);
  const wallM=bmat('wall',wcol,wallTex).clone(),wm=new THREE.Mesh(wg,wallM);wm.position.y=wh/2;wm.castShadow=wm.receiveShadow=true;g.add(wm);
  const mats=[wallM];
  const T1={P:[],N:[],C:[]},GL={P:[],N:[],C:[]};
  const dark=vc(70,48,32),stoneC=vc(150,144,134),lite=vc(210,204,190),wood=vc(124,84,50),rcv=vc(rc[0],rc[1],rc[2]);
  // base, cornisa, pilares
  tb(T1,0,.14,0,w+.14,.28,d+.14,vc(112,108,100));tb(T1,0,wh-.06,0,w+.2,.14,d+.2,stone?lite:vc(120,90,64));
  for(const sx of[-1,1])for(const sz of[-1,1])tb(T1,sx*w/2,wh/2,sz*d/2,.26,wh,.26,stone?lite:dark);
  // techo
  let roofM=null;const rl=(rc[0]+rc[1]+rc[2])/3,rd=(v)=>Math.min(255,(rl+(v-rl)*.85)*1.0);const rcol=sRGB(rd(rc[0]),rd(rc[1]),rd(rc[2]));
  if(id==='torre'){const r=Math.hypot(w,d)/2*1.12,rh=2.6,cg=new THREE.ConeGeometry(r,rh,4,1);cg.rotateY(Math.PI/4);const uv=cg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*4,uv.getY(i)*2);
    roofM=bmat('roof',rcol,texShingle()).clone();const rm=new THREE.Mesh(cg,roofM);rm.position.y=wh+rh/2;rm.castShadow=true;g.add(rm);
    for(const sx of[-1,1])for(const sz of[-1,1])tb(T1,sx*(w/2-.08),wh+.22,sz*(d/2-.08),.3,.44,.3,lite)}
  else{const a=Math.max(w,d),bb=Math.min(w,d),R=gableRoof(a,bb,1.7,[1,1.4,.75,1.2,.95,1.55][VV]);roofM=bmat('roof',rcol,texShingle()).clone();
    const rg=new THREE.Group();const rm=new THREE.Mesh(R.geo,roofM);rm.castShadow=true;rm.receiveShadow=true;rg.add(rm);
    // frontones (triangulos de pared en los extremos)
    const GA={P:[],N:[],C:[]},cw=vc(wc[0]*.9,wc[1]*.9,wc[2]*.9);const tri=(p0,p1,p2,nx)=>{for(const p of nx>0?[p0,p1,p2]:[p0,p2,p1]){GA.P.push(p[0],p[1],p[2]);GA.N.push(nx>0?1:-1,0,0);GA.C.push(cw[0],cw[1],cw[2])}};
    for(const sx of[-1,1]){const x=sx*a/2,y0=R.yb,hb=bb/2;if(sx>0){tri([x,0,-hb],[x,0,hb],[x,y0,hb],1);tri([x,0,-hb],[x,y0,hb],[x,R.rise,0],1);tri([x,0,-hb],[x,R.rise,0],[x,y0,-hb],1)}else{tri([x,0,-hb],[x,0,hb],[x,y0,hb],-1);tri([x,0,-hb],[x,y0,hb],[x,R.rise,0],-1);tri([x,0,-hb],[x,R.rise,0],[x,y0,-hb],-1)}}
    const gm=mkMesh(GA,bmat('trim',new THREE.Color(1,1,1)).clone());if(gm){rg.add(gm);mats.push(gm.material)}
    {const RD={P:[],N:[],C:[]};tb(RD,0,R.rise+.04,0,a+.9,.14,.2,vc(70,46,30));for(const sx of[-1,1])tb(RD,sx*(a/2+.3),R.rise*.5,0,.12,.16,bb+.9,vc(70,46,30));const rdm=mkMesh(RD,bmat('trim',new THREE.Color(1,1,1)).clone());if(rdm){rg.add(rdm);mats.push(rdm.material)}}
    rg.position.y=wh-.02;if(d>w)rg.rotation.y=Math.PI/2;g.add(rg);
    if(b.chim||timber||id==='herreria'||id==='taberna'){const lx=a*.26,lz=-bb*.2,py=wh+R.rise*.55;const wx=d>w?lz:lx,wz=d>w?-lx:lz;tb(T1,wx,py,wz,.55,R.rise*1.1+1.2,.55,vc(122,112,104));tb(T1,wx,py+R.rise*.55+.65,wz,.7,.14,.7,vc(90,84,78))}
  }
  // turrets palacio/ayuntamiento
  if(id==='palacio'||id==='ayuntamiento'){const cg=new THREE.CylinderGeometry(.55,.62,wh+1.2,10),cc=new THREE.ConeGeometry(.78,1.3,10);for(const sx of[-1,1]){tg(T1,cg,sx*(w/2-.1),(wh+1.2)/2,d/2-.1,lite);tg(T1,cc,sx*(w/2-.1),wh+1.2+.65,d/2-.1,rcv)}}
  // columnas del templo
  if(id==='templo'){const cg=new THREE.CylinderGeometry(.18,.2,wh,10);for(let i=0;i<4;i++){const x=(-w/2+1.1)+(w-2.2)*i/3;tg(T1,cg,x,wh/2,d/2+.28,lite);tb(T1,x,.1,d/2+.28,.5,.2,.5,stoneC)}tb(T1,0,.09,d/2+.55,w-1,.18,.9,stoneC)}
  // puerta
  const dw=b.door2?1.7:.9,dxw=(b.door||1)+(b.door2?1:.5)-w/2,fz=d/2;
  const fr=timber&&!stone?dark:stoneC;tb(T1,dxw,.86,fz+.02,dw+.5,1.72,.12,dark);for(const sx of[-1,1])tb(T1,dxw+sx*(dw/2+.17),.9,fz+.1,.2,1.8,.24,fr);tb(T1,dxw,1.8,fz+.1,dw+.7,.22,.26,fr);tb(T1,dxw,1.97,fz+.1,dw*.45,.16,.28,fr);tb(T1,dxw,.06,fz+.38,dw+.7,.12,.55,stoneC);tb(T1,dxw,.16,fz+.3,dw+.4,.1,.4,stoneC);
  {const dm=new THREE.Mesh(new THREE.BoxGeometry(dw,1.62,.08),new THREE.MeshStandardMaterial({map:texDoor(),roughness:.85}));dm.position.set(dxw,.84,fz+.09);dm.castShadow=true;g.add(dm);mats.push(dm.material);
   const hd=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshStandardMaterial({color:0xc9a64a,metalness:.7,roughness:.4}));hd.position.set(dxw+dw*.3,.8,fz+.17);g.add(hd);mats.push(hd.material)}
  // ---- identidad de cada edificio
  {const gold=vc(214,176,70),lite2=vc(222,214,198),wcv=vc(wc[0],wc[1],wc[2]);
   if(isCasa){
     if(VV===1){for(const sx of[-1,1])tb(T1,dxw+sx*1.0,.85,fz+.95,.14,1.7,.14,dark);tb(T1,dxw,1.75,fz+.95,2.3,.12,.2,dark);tb(T1,dxw,1.9,fz+.55,2.5,.1,1.5,rcv)}
     else if(VV===2){tb(T1,0,wh*.56,0,w+.5,.2,d+.5,dark);for(const sx of[-1,1])for(const sz of[-1,1])tb(T1,sx*(w/2+.2),wh*.28,sz*(d/2+.2),.2,wh*.56,.2,dark)}
     else if(VV===3){tb(T1,w/2+.9,.95,-d/4,1.8,1.9,d/2,wcv);tb(T1,w/2+.9,2.0,-d/4,2.1,.14,d/2+.3,rcv)}
     else if(VV===4){const cg=new THREE.CylinderGeometry(.8,.85,wh+1.1,10),cc=new THREE.ConeGeometry(1.1,1.5,10);tg(T1,cg,-w/2,(wh+1.1)/2,d/2,lite2);tg(T1,cc,-w/2,wh+1.1+.75,d/2,rcv)}
     else if(VV===5){for(let i=0;i<4;i++)tb(T1,dxw-1.2+i*.62,1.95-i*0,fz+.5,.6,.1,1.0,i%2?vc(235,230,215):vc(190,60,50));tb(T1,dxw,.35,fz+1.1,2.2,.5,.4,wood)}
     else{tb(T1,dxw,.3,fz+.8,1.8,.4,.5,wood)}
   }
   if(id==='banco'){tb(T1,0,wh-.05,0,w+.4,.24,d+.4,gold);for(let i=0;i<4;i++){const x=(-w/2+1.2)+(w-2.4)*i/3;tb(T1,x,wh/2,d/2+.3,.4,wh,.4,lite2);tb(T1,x,.12,d/2+.3,.7,.24,.7,stoneC)}tb(T1,0,wh+.15,d/2+.3,w-.6,.3,.5,gold)}
   if(id==='taberna'){tb(T1,0,wh*.6,0,w+.5,.2,d+.5,dark);const bg=new THREE.CylinderGeometry(.3,.3,.7,10);tg(T1,bg,dxw+dw/2+.9,.35,fz+.9,wood);tg(T1,bg,dxw-dw/2-.9,.35,fz+.9,wood);tb(T1,dxw-dw/2-1.6,.5,fz+.8,.7,1.0,.6,wood)}
   if(id==='herreria'){tb(T1,w/2-1.2,wh+1.3,-d/2+1.2,1.0,3.4,1.0,vc(96,90,86));tb(T1,w/2-1.2,wh+3.05,-d/2+1.2,1.3,.2,1.3,dark);tb(GL,dxw-1.9,1.0,fz+.1,.9,.7,.1,vc(255,120,40));tb(T1,dxw+dw/2+1.3,.35,fz+.9,.7,.5,.4,dark);tb(T1,dxw+dw/2+1.3,.65,fz+.9,.9,.12,.3,vc(120,120,130))}
   if(id==='alquimia'){const cg=new THREE.CylinderGeometry(.95,1.0,wh+1.6,12),cc=new THREE.ConeGeometry(1.25,1.8,12);tg(T1,cg,w/2,(wh+1.6)/2,d/2,lite2);tg(T1,cc,w/2,wh+1.6+.9,d/2,vc(120,70,160));tb(GL,dxw+dw/2+.9,1.5,fz+.12,.5,.7,.08,vc(120,255,160));tb(GL,w/2-.8,wh+.6,d/2+.9,.45,.7,.08,vc(150,255,170))}
   if(id==='sala'){tb(T1,dxw-1.7,.38,fz+.9,.76,.76,.76,wood);tb(T1,dxw+1.7,.38,fz+.9,.76,.76,.76,wood);tb(T1,dxw-1.7,1.05,fz+.9,.6,.6,.6,vc(150,104,64));tb(T1,0,wh-.05,0,w+.3,.2,d+.3,dark)}
   if(id==='templo'){const cc=new THREE.ConeGeometry(.9,3.0,8);tb(T1,0,wh+1.4,d/2-1.6,1.4,2.8,1.4,lite2);tg(T1,cc,0,wh+2.8+1.5,d/2-1.6,vc(150,110,190));tb(GL,0,wh+2.0,d/2-.85,.4,.7,.06,vc(255,230,150))}
  }
  // ventanas y faroles (brillan)
  const shc=(()=>{const h=b.fac&&b.fac.pal&&b.fac.pal.shut;if(typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h))return vc(parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16));return vc(70,110,100)})();
  const win=(x,z,side)=>{if(!side&&wh>2){const y0=Math.min(wh*.58,1.6);tb(T1,x-.42,y0,z+.07,.2,.74,.06,shc);tb(T1,x+.42,y0,z+.07,.2,.74,.06,shc);tb(T1,x,y0-.5,z+.14,.8,.12,.2,wood);for(const q of[-.28,0,.28])tb(T1,x+q,y0-.4,z+.22,.12,.14,.12,vc(210,90,110))}const sx=side?.1:.58,sz=side?.58:.1,y=Math.min(wh*.58,1.6);const dx=side?(side>0?.03:-.03):0,dz=side?0:.03;tb(T1,x+dx,y,z+dz,sx+.14*(side?0:1),.72,sz+.14*(side?1:0),dark);tb(GL,x+dx*3,y,z+dz*3,sx*.8+(side?.04:0),.54,sz*.8+(side?0:.04),vc(255,208,120));tb(T1,x+dx*3,y,z+dz*3,side?.04:.05,.58,side?.05:.04,dark);if(wh>2)tb(T1,x+dx*4,y-.5,z+dz*4,side?.18:.74,.1,side?.74:.18,wood)};
  const dy=b.ty+d-1;
  for(let x=b.tx+1;x<b.tx+w-1;x++){const wi=L.winfo.get(dy*L.w+x);if(wi&&wi.win)win(x+.5-b.tx-w/2,fz,0)}
  for(let y=b.ty+2;y<b.ty+d-2;y+=2){const a1=L.winfo.get(y*L.w+b.tx),a2=L.winfo.get(y*L.w+b.tx+w-1);if(a1&&a1.win)win(-w/2,y+.5-b.ty-d/2,-1);if(a2&&a2.win)win(w/2,y+.5-b.ty-d/2,1)}
  tb(GL,dxw-dw/2-.38,1.5,fz+.18,.16,.24,.16,vc(255,196,90));tb(GL,dxw+dw/2+.38,1.5,fz+.18,.16,.24,.16,vc(255,196,90));
  // letrero
  if(id==='taberna'){tb(T1,dxw+dw/2+1.1,1.9,fz+.7,.06,.06,.9,dark);tb(T1,dxw+dw/2+1.1,1.55,fz+1.1,.07,.5,.7,wood)}
  const tm=mkMesh(T1,bmat('trim',new THREE.Color(1,1,1)).clone());if(tm){g.add(tm);mats.push(tm.material)}
  const glm=mkMesh(GL,new THREE.MeshStandardMaterial({vertexColors:true,emissive:0xffb050,emissiveIntensity:.9,roughness:.6}));if(glm){glm.castShadow=false;g.add(glm);g.userData.glow=glm;mats.push(glm.material)}
  mats.push(roofM);g.userData.mats=mats;g.userData.f=1;return g}
function disposeBuilding(g){g.traverse(o=>{if(o.isMesh){o.geometry.dispose()}});for(const m of g.userData.mats||[])m.dispose()}
function syncBuildings(L,cxT,cyT){
  const hx=hero.x/TS,hy=hero.y/TS;
  for(const b of L.buildings){const near=Math.hypot(b.tx+b.w/2-hx,b.ty+b.h/2-hy)<(NEAR+11);let g=bMeshes.get(b);
    if(!g){if(!near)continue;g=makeBuilding(b,L);g.position.set(b.tx+b.w/2,(b.ht||0)*EL,b.ty+b.h/2);bGroup.add(g);bMeshes.set(b,g)}
    const ba=b.img?(b.ia===undefined?1:b.ia):(b.a===undefined?1:b.a);g.visible=near&&ba>.5;if(!g.visible)continue;
    const behind=hy<b.ty+.5&&hy>b.ty-3.6&&hx>b.tx-1.2&&hx<b.tx+b.w+1.2;const close=hx>b.tx-3&&hx<b.tx+b.w+3&&hy>b.ty-3&&hy<b.ty+b.h+4.5;const tgt=behind?.22:close?.1:1;g.userData.f+=(tgt-g.userData.f)*.18;const f=g.userData.f;
    for(const m of g.userData.mats){const tr=f<.97;if(m.transparent!==tr){m.transparent=tr;m.depthWrite=!tr;m.needsUpdate=true}m.opacity=f}
    if(g.userData.glow)g.userData.glow.visible=f>.6}}

// ---------- modelos y entidades
const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);
const load=n=>new Promise((res,rej)=>loader.load(M(n+'.glb'),res,undefined,rej));
const G={};
await Promise.all(['elf','golem','oso','croc','bruja','caballero','wolf','orc','skeleton','r_humanf','r_elff','r_darkm','r_darkf','r_dwarfm','r_dwarff','r_orcm','r_orcf','r_beastf','r_demonf','r_undeadf','arana','insecto','serpiente','ent','demonio','murcielago','cangrejo','dragon','fantasma'].map(async n=>{try{const g=await load(n);
  for(const c of g.animations)for(const t of c.tracks){if(t.name.endsWith('.position')){const nd=g.scene.getObjectByName(t.name.split('.')[0]),v=t.values,a=nd?nd.position.x:v[0],b=nd?nd.position.y:v[1],d=nd?nd.position.z:v[2];for(let j=0;j<v.length;j+=3){v[j]=a;v[j+1]=b;v[j+2]=d}}}
  const bx=new THREE.Box3().setFromObject(g.scene);g.userData.h=bx.max.y-bx.min.y;g.userData.minY=bx.min.y+(({cangrejo:.3,dragon:.06,arana:.05})[n]||0)*(bx.max.y-bx.min.y);g.userData.w=Math.max(bx.max.x-bx.min.x,bx.max.z-bx.min.z);G[n]=g}catch(e){console.error('modelo',n,e)}}));
const BG={};
await Promise.all(['tree','barrel','crate','chest','table','anvil','bookshelf','fountain','lamp','column','statue','altar','forge','cauldron','sacks','goldpile','bench'].map(async n=>{try{const g=await load(n);g.scene.traverse(o=>{if(o.isMesh&&o.material&&o.material.map)o.material.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())});const bx=new THREE.Box3().setFromObject(g.scene);g.userData.bx=bx;BG[n]=g}catch(e){console.warn('edificio',n,'no disponible')}}));
const BMAP={templo:'templo',taberna:'taberna',herreria:'herreria',alquimia:'alquimia',banco:'banco',torre:'torre',palacio:'palacio',ayuntamiento:'ayuntamiento',casa:'casa2',puesto:'puesto',sala:'sala'};
const WG={};
{const WL={shield:.75,sword:1.2,dagger:.65,mace:1.25,axe:1.15,bow:1.15,staff:1.7};
await Promise.all(Object.keys(WL).map(async n=>{try{const g=await load('w_'+n),r=g.scene,b0=new THREE.Box3().setFromObject(r),sz=b0.getSize(new THREE.Vector3());
 const w=new THREE.Group();w.add(r);if(sz.x>=sz.y&&sz.x>=sz.z)w.rotation.z=Math.PI/2;else if(sz.z>=sz.y&&sz.z>=sz.x)w.rotation.x=Math.PI/2;w.updateMatrixWorld(true);
 const b1=new THREE.Box3().setFromObject(w),L=b1.max.y-b1.min.y,k=WL[n]/L,o=new THREE.Group();o.add(w);o.scale.setScalar(k);w.position.y-=b1.min.y;
 w.position.x-=(b1.max.x+b1.min.x)/2;w.position.z-=(b1.max.z+b1.min.z)/2;if(n==='bow')w.position.y-=L/2;
 o.traverse(q=>{if(q.isMesh)q.castShadow=true});WG[n]=o}catch(e){console.error('arma',n,e)}}))}
const pool=new Map();const used=new Set();
function freeEnt(e){e.m.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();if(o.isMesh&&o.material)o.material.dispose()})}
function clip(g,names){for(const n of names){const c=g.animations.find(c=>c.name===n);if(c)return c}return g.animations[0]||new THREE.AnimationClip('vacio',1,[])}


function boneZone(n){n=n.toLowerCase();if(/head|facial|eye|neck|jaw|tongue/.test(n))return 0;if(/toe|foot|ankle/.test(n))return 5;if(/thigh|calf|knee|pelvis|hip|leg/.test(n))return 4;if(/hand|pinky|ring|mid[0-9]|index|thumb|finger/.test(n))return 3;if(/upperarm|forearm|elbow|arm/.test(n))return 2;if(/spine|waist|clavicle|chest|shoulder|root|bone_?root/.test(n))return 1;return -1}
function zoneAttr(mesh){const geo=mesh.geometry;if(geo.attributes.zn!==undefined)return geo.attributes.zn.count>0;if(!mesh.isSkinnedMesh||!geo.attributes.skinIndex){geo.setAttribute('zn',new THREE.BufferAttribute(new Float32Array(0),1));return false}
  const bz=mesh.skeleton.bones.map(b=>boneZone(b.name)),SI=geo.attributes.skinIndex,SW=geo.attributes.skinWeight,n=SI.count,Z=new Float32Array(n);let hit=0;
  for(let i=0;i<n;i++){const acc=[0,0,0,0,0,0];for(let k=0;k<4;k++){const w=SW.getComponent(i,k),zz=bz[SI.getComponent(i,k)];if(w>0&&zz>=0)acc[zz]+=w}let b=-1,bw=0;for(let q=0;q<6;q++)if(acc[q]>bw){bw=acc[q];b=q}Z[i]=b;if(b>=0)hit++}
  if(hit<n*.6){geo.setAttribute('zn',new THREE.BufferAttribute(new Float32Array(0),1));return false}
  geo.setAttribute('zn',new THREE.BufferAttribute(Z,1));return true}
/* ---- colores por parte (piel, pelo, ropa, pantalon, botas) ---- */
const SKH={human:.07,elf:.07,dwarf:.07,undead:.08,darkelf:.76,orc:.25,beast:.08,demon:.0};
function lookKey(l){return l?[l.skin,l.hair,l.top,l.legs,l.boots].join():''}
function setLook(m,race,look,g){
  const l=look||{};const key=race+'|'+lookKey(l);if(m.userData.lkKey===key)return;m.userData.lkKey=key;
  const col=i=>(i>=0&&typeof LOOK_COLS!=='undefined'&&LOOK_COLS[i])?new THREE.Color(LOOK_COLS[i]):null;
  const sk=(l.skin>0&&typeof LOOK_SKIN!=='undefined'&&LOOK_SKIN[l.skin])?new THREE.Color(LOOK_SKIN[l.skin].c):null;
  const hairOK=typeof LOOK_HAIR==='undefined'||LOOK_HAIR[race+'_'+(g||'m')];
  const cs={skin:sk,hair:race==='beast'?sk:(hairOK?col(l.hair):null),top:col(l.top),legs:col(l.legs),boots:col(l.boots)};
  m.traverse(o=>{if(!o.isMesh||!o.material)return;const mt=o.material;
    if(!mt.userData.lk){const U={uY0:{value:0},uY1:{value:1},uSH:{value:SKH[race]??.07},uBroad:{value:(race==='beast'||race==='orc'||race==='demon'||race==='undead')?1:0},uAx:{value:new THREE.Vector2(1,0)},uCL:{value:0},uHL:{value:1}};for(const k of['skin','hair','top','legs','boots']){U['u_'+k]={value:new THREE.Vector3()};U['uo_'+k]={value:0}}
      const hasZ=zoneAttr(o);o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;if(hasZ)mt.defines=Object.assign(mt.defines||{},{LKZ:1});U.uY0.value=bb.min.y;U.uY1.value=bb.max.y;{const ex=bb.max.x-bb.min.x,ez=bb.max.z-bb.min.z;if(ex>=ez){U.uAx.value.set(1,0);U.uCL.value=(bb.max.x+bb.min.x)/2;U.uHL.value=ex/2}else{U.uAx.value.set(0,1);U.uCL.value=(bb.max.z+bb.min.z)/2;U.uHL.value=ez/2}}mt.userData.lk=U;
      mt.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
        sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vLY;varying vec3 vLP;\n#ifdef LKZ\nattribute float zn;flat varying float vZ;\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\nvLY=position.y;vLP=position;\n#ifdef LKZ\nvZ=zn;\n#endif');
        sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vLY;varying vec3 vLP;\n#ifdef LKZ\nflat varying float vZ;\n#endif\nuniform float uBroad,uCL,uHL;uniform vec2 uAx;uniform float uY0,uY1,uSH;uniform vec3 u_skin,u_hair,u_top,u_legs,u_boots;uniform float uo_skin,uo_hair,uo_top,uo_legs,uo_boots;')
        .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),d=mx-mn,h=0.;
 if(d>1e-4){if(mx==c.r)h=mod((c.g-c.b)/d,6.);else if(mx==c.g)h=(c.b-c.r)/d+2.;else h=(c.r-c.g)/d+4.;h/=6.;}
 float hd=abs(h-uSH);hd=min(hd,1.-hd);float sat=d/max(mx,1e-3);
 float y=clamp((vLY-uY0)/(uY1-uY0),0.,1.);
 float lat=abs(dot(vLP.xz,uAx)-uCL)/uHL;bool zoneOK=uBroad>.5||y>.84||(lat>.4&&y>.42);
 bool isSkin=zoneOK&&hd<(y>.84?.05:.085)&&sat>(y>.84?.36:.2)&&mx>.05;
 float lum=dot(c,vec3(.299,.587,.114));float k=clamp(pow(lum,.55)*1.5,.18,1.35);
 vec3 T=vec3(0.);float on=0.;
#ifdef LKZ
 if(vZ>-.5){bool sp=hd<.085&&sat>.2&&mx>.05;
  if(vZ<.5){bool fc=hd<.05&&sat>.36&&mx>.05;if(fc){if(uo_skin>0.){T=u_skin;on=1.;}}else if(uo_hair>0.){T=u_hair;on=1.;}}
  else if(vZ<1.5){if(uBroad>.5&&sp){if(uo_skin>0.){T=u_skin;on=1.;}}else if(uo_top>0.){T=u_top;on=1.;}}
  else if(vZ<2.5){if(sp){if(uo_skin>0.){T=u_skin;on=1.;}}else if(uo_top>0.){T=u_top;on=1.;}}
  else if(vZ<3.5){if(sp||uBroad>.5){if(uo_skin>0.){T=u_skin;on=1.;}}else if(uo_top>0.){T=u_top;on=1.;}}
  else if(vZ<4.5){if(uBroad>.5&&sp){if(uo_skin>0.){T=u_skin;on=1.;}}else if(uo_legs>0.){T=u_legs;on=1.;}}
  else{if(uo_boots>0.){T=u_boots;on=1.;}}
 } else {
#endif
 if(isSkin){if(uo_skin>0.){T=u_skin;on=1.;}if(y>.84&&uo_hair>0.&&false){T=u_hair;on=1.;}}
 else if(y>.82){if(uo_hair>0.){T=u_hair;on=1.;}}
 else if(y>.5){if(uo_top>0.){T=u_top;on=1.;}}
 else if(y>.14){if(uo_legs>0.){T=u_legs;on=1.;}}
 else{if(uo_boots>0.){T=u_boots;on=1.;}}
#ifdef LKZ
 }
#endif
 diffuseColor.rgb=mix(c,T*k,.92*on);}`)};
      mt.customProgramCacheKey=()=>'lk'+(hasZ?'z':'n');mt.needsUpdate=true}
    const U=mt.userData.lk;for(const k of['skin','hair','top','legs','boots']){const c=cs[k];U['uo_'+k].value=c?1:0;if(c)U['u_'+k].value.set(c.r,c.g,c.b)}});
}
const CHS=.74;
function spawn(kind,tint,hgt){hgt*=CHS;const g=G[kind]||G.elf;const m=SU.clone(g.scene);const k=Math.min(hgt/g.userData.h,Math.max(1.8,hgt*1.3)/(g.userData.w||1));m.scale.setScalar(k);m.position.y=-g.userData.minY*k;m.rotation.y=-Math.PI/2;
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material=o.material.clone();if(tint)o.material.color.setRGB(tint[0],tint[1],tint[2])}});
  const hd=new THREE.Group();hd.add(m);scene.add(hd);const mx=new THREE.AnimationMixer(m);
  const idle=mx.clipAction(clip(g,['idle','standing_relax'])),walk=mx.clipAction(clip(g,['walk','run','preset:quadruped:walk']));if(idle.getClip()===walk.getClip())idle.timeScale=.0001;idle.play();
  const mk=(ns,ts)=>{const c=g.animations.find(c=>ns.includes(c.name));if(!c)return null;const a=mx.clipAction(c);a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=false;a.timeScale=ts;return a};
  return{hgt,g:hd,mx,idle,walk,mode:'idle',m,yaw:0,slash:mk(['slash','box_02'],2.4),cast:mk(['cast_a_spell','box_02','slash'],2.0),hit:mk(['box_02','slash'],2.0),act:0,fly:kind==='murcielago'}}
function procAct(e,k){e.pk=k;e.pd=e.pt=k==='atk'?.4:k==='cast'?.5:.28}
function playAct(e,a,k){if(k==='atk'||k==='hit'||k==='cast')procAct(e,k);if(!a)return;e.idle.fadeOut(.06);e.walk.fadeOut(.06);a.reset().setEffectiveWeight(1).fadeIn(.06).play();e.act=Math.min(.75,a.getClip().duration/a.timeScale);a.setEffectiveTimeScale(Math.max(a.timeScale,a.getClip().duration/.75));e.mode='act'}
function setMode(e,md){if(e.act>0){return}if(e.mode===md)return;const a=md==='walk'?e.walk:e.idle,b=md==='walk'?e.idle:e.walk;a.reset().play();b.crossFadeTo(a,.2,false);e.mode=md}
let NEAR=15,FAR=22;let frameN=0;
function ent(key,kind,tint,hgt,x,y){const d=Math.hypot(x-hero.x,y-hero.y)/TS;let e=pool.get(key);if(!e){if(d>NEAR)return null;e=spawn(kind,tint,hgt);pool.set(key,e)}else if(d>FAR){return null}used.add(key);e.d=d;return e}
function place(e,x,y,moving,yaw,dt){moving=moving||(e.sv>1.1);const h=heightAt(LV,x,y)*EL;e.g.position.set(x/TS,h+(e.fly?1.1+Math.sin(T0*6+e.g.id)*.25:0),y/TS);if(e.md!==undefined&&e.sv>1.4&&!(e.act>0))yaw=e.md;let d=yaw-e.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));e.yaw+=d*Math.min(1,dt*12);e.g.rotation.y=e.yaw;if(e.pt>0){e.pt-=dt;const u=Math.min(1,Math.max(0,1-e.pt/e.pd)),sn=Math.sin(u*Math.PI),dir=e.pk==='atk'?.6:e.pk==='cast'?0:-.32;e.g.position.x+=Math.sin(e.yaw)*dir*sn;e.g.position.z+=Math.cos(e.yaw)*dir*sn;const sq=e.pk==='atk'?.12:.16;if(e.pk==='cast'){e.g.position.y+=.32*sn;e.g.scale.set(1-.06*sn,1+.1*sn,1-.06*sn)}else e.g.scale.set(1+sq*sn,1-sq*sn,1+sq*sn);if(e.pt<=0){e.pt=0;e.g.scale.set(1,1,1)}}if(e.act>0){e.act-=dt;if(e.act<=0){e.act=0;e.mode='';}}setMode(e,moving?'walk':'idle');{const px=e.g.position.x,pz=e.g.position.z;if(e.sx!==undefined&&dt>0){const ddx=px-e.sx,ddz=pz-e.sz,v=Math.hypot(ddx,ddz)/dt;e.sv=(e.sv||0)*.7+Math.min(v,14)*.3;if(v>1.2&&v<14)e.md=Math.atan2(ddx,ddz)}e.sx=px;e.sz=pz;if(e.walk&&e.sv>.05){const w=e.walk.getClip().duration||1,st=Math.max(.8,1.3*(e.hgt||1.8));e.walk.timeScale=Math.max(.35,Math.min(3.2,e.sv/st*w))}}const ed=e.d||0;if(ed<7||(frameN+e.g.id)%2===0)e.mx.update(ed<7?dt:dt*2)}
function mobKind(b){const m=MOBS[b.mob];if(!m)return['elf',null,1.4];const n=(m.n||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),sc=(m.sc||1);
  let hgt=Math.max(.9,Math.min(4,1.8*sc*1.05));
  const C={ice:[.75,.9,1.25],fire:[1.5,.75,.45],lava:[1.6,.7,.4],dark:[.55,.45,.7],ghost:[.7,1.0,1.1],green:[.7,1.1,.6],sand:[1.2,1,.7],none:null};
  let kind='elf',t=null;
  const has=r=>r.test(n);
  if(has(/demonio|archidemonio|morgath|rey carmesi|senor del abismo/))kind='demonio';
  else if(has(/dragon|wyvern|drake|salamandra|hidra/))kind='dragon';
  else if(has(/espectr|planidera|fantasma|sombra|reflejo|banshee|alma/))kind='fantasma';
  else if(has(/murcielago|gaviota/))kind='murcielago';
  else if(has(/cangrejo/))kind='cangrejo';
  else if(has(/(^|\s)ent(\s|$)|madre raiz|driade|jardinero de/))kind='ent';
  else if(has(/arana|escorpion/))kind='arana';
  else if(has(/avispa|escarabajo|mariposa|sanguijuela|hada/))kind='insecto';
  else if(has(/serpiente|cobra|hidra|anguila|gusano|kraken/))kind='serpiente';
  else if(has(/primigenio|golem|coloso|titan|centinela|faraon|carcelero|senor del nucleo|muneco|elemental|ent |yunque|gargola|esfinge|gigante de|tortuga|escarabajo de cristal|leviatan|flor|madre raiz|senor|minotauro|devorador|latido|reloj|cometa|emperador|quimera/))kind='golem';
  else if(has(/grifo/))kind='murcielago';
  else if(has(/sapo/))kind='croc';
  else if(has(/oso|yeti|gorila|bestia|barbaverde|mamut|venado|camello|mono|mastodonte/))kind='oso';
  else if(has(/cocodril|salamandra|anguila|escorpion|cangrejo|kraken|(^|\s)rata|arana|avispa|escarabajo|sanguijuela|gusano|serpiente|cobra|hidra|murcielago|gaviota|mariposa|wyvern|hada/))kind='croc';
  else if(has(/lobo|chacal|perro|sabueso|pantera|acechador|huargo|zorro|tigre|mastin/))kind='wolf';
  else if(has(/esqueleto|momia|ghoul|ahogado|rey de los huesos|rey lich|pirata|planidera|espectr|capitan|bucanero|inquisidor|serafin|zombi|errante|ceniciento|angel|sombra/))kind='skeleton';
  else if(has(/trasgo|troll|duende|diablillo|orco|bandido|enano|nomada|saqueador/))kind='orc';
  else if(has(/bruja|hechicer|chaman|invocador|vidente|heraldo|cultista|sirena|emperatriz|reina|morgath|maga|genio|efrit|brujo|sacerdote|nigromante|clerigo|oraculo|ilusionista|monje|jardinero|driade|archidemonio|elfo|condesa|astronomo|cronomante|voz|reflejo/))kind='bruja';
  else if(has(/caballero|contrabandista|rey del hielo|guardian|paladin|herrero|maestro|cazador|verdugo/))kind='caballero';
  if(has(/hielo|escarcha|glacial|ventisca|nieve|artico|polar|cristal/))t=C.ice;else if(has(/lava|magma|brasas|ardiente|ceniza|fuego|obsidiana|infernal|diablillo|nucleo/))t=C.fire;
  else if(has(/vacio|oscur|morgath|espectr|planidera|ghoul/))t=C.dark;else if(has(/selva|esmeralda|pantano|cienaga|ahogado|trasgo|coral/))t=C.green;else if(has(/desierto|momia|faraon|chacal|escorpion/))t=C.sand;
  if(has(/cria|rata|diablillo|duende/))hgt*=.65;if(has(/gigante|rey|reina|titan|coloso|colosal|alfa|primordial|morgath/))hgt*=1.3;
  return[kind,t,hgt]}

const RM={human:['caballero',null,.95],elf:['elf',null,1],darkelf:['r_darkm',null,1],dwarf:['r_dwarfm',null,.8],beast:['oso',null,1],orc:['r_orcm',null,1.1],undead:['skeleton',null,1],demon:['demonio',[1.4,.7,.6],1.04]};
const RF={human:['r_humanf',null,.92],elf:['r_elff',null,1],darkelf:['r_darkf',null,1],dwarf:['r_dwarff',null,.8],beast:['r_beastf',null,1],orc:['r_orcf',null,1.05],undead:['r_undeadf',null,1],demon:['r_demonf',null,1.02]};
function raceModel(id,g){const r=(g==='f'&&RF[id]&&G[RF[id][0]]?RF[id]:RM[id])||RM.human;let k=r[0];if(!G[k])k=k==='demonio'?'orc':'elf';return[k,r[1],r[2]]}
function npcKind(n){const q=((n.n||'')+' '+(n.role||'')+' '+(n.title||'')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(/guardia|capitan|soldado|paladin|caballero|comandante|reina|rey/.test(q))return'caballero';if(/bruj|mag|alquim|sacerdot|clerig|oraculo|vidente|chaman|sabio|astronom/.test(q))return'bruja';if(/herrero|herreria|minero|forjador/.test(q))return'orc';return'elf'}
// ---------- props y arboles (solo los cercanos)
const propMap=new Map();const pGroup=new THREE.Group();scene.add(pGroup);
const PCOL={barrel:0x6a4a2c,crate:0x7a5a34,chest:0x7a4a22,sacks:0xa89a74,table:0x6a4a2c,desk:0x5a3c24,counter:0x6a4a2c,dcounter:0x6a4a2c,stool:0x6a4a2c,bench:0x6a4a2c,planter:0x5a7a3a,plant:0x3f7a3a,locker:0x5a5a64,shelf:0x5a3c24,bookshelf:0x5a3c24,rack:0x5a5048,anvil:0x44464e,forge:0x70483a,coal:0x1c1c20,column:0xb5b0a0,statue:0xa8a8a0,altar:0xc8c0b0,vault:0x777c8c,goldpile:0xe0b040,cask:0x6a4a2c,trough:0x5a4a38,fireplace:0x70483a,banner:0xa83a3a,lantern:0xffc060,candles:0xf0e0b0,shield:0x909aa8,clock:0x8a6a3a,herbs:0x4a8a44,potions:0x8a50c0,cauldron:0x2a2a30,bellows:0x5a4030,divider:0x6a4a2c,mat:0x8a3a3a,pelt:0x8a7a68,painting:0x6a5a40,curtain:0x8a2a2a,chandelier:0xd0a040};
const FLAT=new Set(['mat','pelt','painting','banner','curtain','chandelier','divider']);
const boxG=new THREE.BoxGeometry(1,1,1),cylG=new THREE.CylinderGeometry(.5,.5,1,10);
const matCache=new Map();const pm=c=>{let m=matCache.get(c);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:.9});matCache.set(c,m)}return m};
const PMAP={barrel:'barrel',cask:'barrel',crate:'crate',chest:'chest',table:'table',desk:'table',counter:'table',anvil:'anvil',bookshelf:'bookshelf',shelf:'bookshelf',column:'column',statue:'statue',altar:'altar',forge:'forge',cauldron:'cauldron',sacks:'sacks',goldpile:'goldpile',bench:'bench'},PUNI=new Set(['barrel','anvil','lamp','fountain','statue','cauldron','column','sacks','goldpile']);
const PH={barrel:.95,crate:.8,chest:.75,table:1,anvil:.85,bookshelf:1.9,forge:1.7,column:2.4,statue:2.3,altar:1.15,cauldron:.95,sacks:.75,goldpile:.55,bench:.8,fountain:1.6,lamp:2.6};
const PWIDE=new Set(['table','bookshelf','forge','altar','bench','crate','chest']);
function fitProp(g,name,w,h,d){const src=BG[name];if(!src)return false;const m=SU.clone(src.scene),bx=src.userData.bx,sz=bx.getSize(new THREE.Vector3()),c=bx.getCenter(new THREE.Vector3());
  const rot=name==='bench'&&sz.z>sz.x;const X=rot?sz.z:sz.x,Z=rot?sz.x:sz.z;
  let u=(PH[name]||h)/sz.y,sx=u,sz2=u;
  if(name==='fountain'||name==='lamp'){u=name==='lamp'?2.6/sz.y:Math.min(3/X,3/Z,1.6/sz.y*1.4);sx=sz2=u}
  else if(PWIDE.has(name)){sx=Math.max(u*.8,Math.min(u*2.5,w/X));if(name==='bookshelf'||name==='forge')sx=Math.max(sx,u*1)}
  const sy=name==='fountain'?Math.min(u,1.6/sz.y*1.4):u;
  m.scale.set(rot?sz2:sx,sy,rot?sx:sz2);
  const wrap=new THREE.Group();m.position.set(-c.x*m.scale.x,-bx.min.y*sy,-c.z*m.scale.z);wrap.add(m);if(rot)wrap.rotation.y=Math.PI/2;
  m.traverse(q=>{if(q.isMesh)q.castShadow=true});g.add(wrap);return true}

// ---------- arboles por bioma (modelos procedurales de pocos poligonos)
const treeProto=new Map();const treeMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true});
function tgm(A,geo,mx,c){let g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(mx);g.computeVertexNormals();const p=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<p.length;i++){A.P.push(p[i]);A.N.push(n[i])}for(let i=0;i<p.length/3;i++)A.C.push(c[0],c[1],c[2]);g.dispose()}
const M4=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx||1,sy||1,sz||1));
function buildTree(kind,v){const A={P:[],N:[],C:[]},r=(a)=>hsh(v*17+a,kind.length*31+a);
  if(kind==='palm'){const lean=.18+r(1)*.2,segs=6,H=3.8;let x=0,y=0;const bark=vc(150,112,70),bark2=vc(120,88,54);for(let i=0;i<segs;i++){const h=H/segs,w0=.2-.02*i,w1=.2-.02*(i+1);const cg=new THREE.CylinderGeometry(Math.max(.07,w1),Math.max(.08,w0),h*1.12,6);tgm(A,cg,M4(x,y+h/2,0,0,0,-lean*.55,1,1,1),i%2?bark:bark2);x+=Math.sin(lean*.55)*h;y+=Math.cos(lean*.55)*h*.95}
    const top=[x,y];for(let i=0;i<8;i++){const a=i/8*6.283+r(i)*.4,fl=1.9+r(i+9)*.6;const lg=new THREE.ConeGeometry(.26,fl,4);lg.translate(0,fl/2,0);const col=vc(40+r(i)*30,120+r(i+3)*50,40);tgm(A,lg,M4(top[0],top[1],0,0,0,0,1,1,1).multiply(new THREE.Matrix4().makeRotationY(-a)).multiply(new THREE.Matrix4().makeRotationZ(-1.25+r(i+5)*.25)),col)}
    const cg2=new THREE.IcosahedronGeometry(.13,0);for(let i=0;i<3;i++)tgm(A,cg2,M4(top[0]+Math.cos(i*2.1)*.2,top[1]-.18,Math.sin(i*2.1)*.2),vc(110,76,40))}
  else if(kind==='pine'){const H=4.1;tgm(A,new THREE.CylinderGeometry(.14,.2,1.2,6),M4(0,.6,0),vc(96,66,40));const L=5;for(let i=0;i<L;i++){const k=1-i/L,rad=1.25*k+.25,h=1.15,y=.8+i*.62;tgm(A,new THREE.ConeGeometry(rad,h,8),M4(0,y+h/2,0),vc(34+r(i)*14,84+r(i)*20,64));tgm(A,new THREE.ConeGeometry(rad*.78,h*.55,8),M4(0,y+h*.72,0),vc(236,242,250))}}
  else if(kind==='jungle'){tgm(A,new THREE.CylinderGeometry(.2,.3,2.2,7),M4(0,1.1,0,0,0,.08),vc(104,78,48));const ic=new THREE.IcosahedronGeometry(1,1);const pts=[[0,2.9,0,1.3],[.8,2.4,.3,.95],[-.8,2.5,-.3,1],[.1,3.5,-.5,.85],[-.2,2.3,.9,.8]];pts.forEach((p,i)=>tgm(A,ic,M4(p[0],p[1],p[2],0,0,0,p[3],p[3]*.8,p[3]),vc(34+r(i)*20,126+r(i)*40,40+r(i)*14)));tgm(A,new THREE.CylinderGeometry(.04,.04,1.4,4),M4(.7,2,.5),vc(60,130,50))}
  else{const sw=kind==='deadsw',bk=sw?vc(86,92,66):vc(98,84,70);tgm(A,new THREE.CylinderGeometry(.12,.26,2.6,6),M4(0,1.3,0,0,0,.05*(r(1)-.5)*4),bk);const nb=4+Math.floor(r(2)*3);for(let i=0;i<nb;i++){const a=i/nb*6.283+r(i)*.8,y=1.2+r(i+4)*1.4,l=.9+r(i+7)*.7;const bg=new THREE.CylinderGeometry(.02,.08,l,5);bg.translate(0,l/2,0);tgm(A,bg,M4(0,y,0).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeRotationZ(-.9-r(i)*.5)),bk)}
    if(sw)for(let i=0;i<3;i++)tgm(A,new THREE.IcosahedronGeometry(.3,0),M4(Math.cos(i*2.4)*.5,1.9+i*.2,Math.sin(i*2.4)*.5),vc(70,110,60))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(A.N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(A.C,3));const m=new THREE.Mesh(g,treeMat);m.castShadow=false;m.receiveShadow=false;return m}
function biomeTree(o){let kind=null,v=o.v|0;
  if(o.k==='deadtree')kind=o.sw?'deadsw':'dead';
  else if(o.k==='tree'){if(o.jg)kind=v>=2?'palm':'jungle';else{const L=LV,tx=Math.floor(o.x/TS),ty=Math.floor(o.y/TS),t=L.t[ty*L.w+tx];if(t===T.SNOW||t===T.TUNDRA||t===T.ICE)kind='pine'}}
  if(!kind)return null;const key=kind+(v&3);let p=treeProto.get(key);if(!p){p=buildTree(kind,v&3);treeProto.set(key,p)}
  const g=new THREE.Group(),m=p.clone();m.rotation.y=hsh(o.x|0,o.y|0)*6.28;const k=(o.s||1)*(kind==='pine'?.95:1)*.95;m.scale.setScalar(k);g.add(m);return g}

/* ---- muebles con forma propia (en vez de cajas) ---- */
const sphG=new THREE.SphereGeometry(.5,10,8),coneG=new THREE.ConeGeometry(.5,1,7);
function mk(g,c,sx,sy,sz,x,y,z,em){const m=new THREE.Mesh(g,em?new THREE.MeshBasicMaterial({color:c}):pm(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=!em;return m}
function furn(t,w,hh,d,col){const g=new THREE.Group(),dk=(c,f)=>{const r=((c>>16)&255)*f,gg=((c>>8)&255)*f,b=(c&255)*f;return (Math.min(255,r)<<16)|(Math.min(255,gg)<<8)|Math.min(255,b)};
  switch(t){
  case'stool':{const h=.62,r=Math.min(.34,Math.max(.22,Math.min(w,d)*.5));g.add(mk(cylG,col,r*2,.09,r*2,0,h,0));for(let i=0;i<3;i++){const a=i*2.094;g.add(mk(cylG,dk(col,.7),.07,h,.07,Math.cos(a)*r*.6,h/2,Math.sin(a)*r*.6))}return g}
  case'counter':case'dcounter':{const h=Math.min(1.1,Math.max(.8,hh));g.add(mk(boxG,dk(col,.8),w*.96,h-.08,d*.9,0,(h-.08)/2,0));g.add(mk(boxG,dk(col,1.25),w*1.04,.09,d*1.08,0,h-.04,0));for(let i=0;i<Math.max(1,Math.round(w/.9));i++){const x=-w/2+(i+.5)*w/Math.max(1,Math.round(w/.9));g.add(mk(boxG,dk(col,.62),.02+Math.min(.7,w/Math.max(1,Math.round(w/.9))*.7),h*.5,.03,x,h*.45,d*.46))}return g}
  case'locker':{const h=Math.min(2.1,Math.max(1.5,hh));g.add(mk(boxG,col,w,h,d,0,h/2,0));const n=Math.max(1,Math.round(w/.55));for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;g.add(mk(boxG,dk(col,.7),w/n*.84,h*.86,.03,x,h/2,d/2+.01));g.add(mk(boxG,0xc8c8d0,.05,.18,.04,x+w/n*.28,h*.55,d/2+.03))}return g}
  case'rack':{const h=Math.min(1.9,Math.max(1.2,hh));[-1,1].forEach(sx=>g.add(mk(boxG,col,.1,h,.1,sx*w*.45,h/2,0)));for(let i=0;i<3;i++)g.add(mk(boxG,dk(col,1.15),w,.06,.12,0,h*(.25+i*.3),0));for(let i=0;i<4;i++)g.add(mk(cylG,0xb8bcc4,.05,h*.45,.05,-w*.33+i*w*.22,h*.5,.05));return g}
  case'vault':{const h=Math.min(1.8,Math.max(1.1,hh));g.add(mk(boxG,col,w,h,d,0,h/2,0));g.add(mk(cylG,0xb8bcc8,.55,.06,.55,0,h*.55,d/2+.02)).rotation.x=Math.PI/2;g.add(mk(boxG,0xd0b040,.5,.05,.05,0,h*.55,d/2+.06));return g}
  case'fireplace':{const h=Math.min(2,Math.max(1.4,hh));g.add(mk(boxG,col,w,h,d,0,h/2,0));g.add(mk(boxG,0x1a1210,w*.55,h*.5,.06,0,h*.3,d/2+.01));g.add(mk(coneG,0xff8a30,w*.25,h*.35,.2,0,h*.22,d/2+.06,1));g.add(mk(boxG,dk(col,1.3),w*1.08,.1,d*1.05,0,h,0));return g}
  case'planter':case'plant':{const pw=Math.min(w,d)*.9;g.add(mk(t==='plant'?cylG:boxG,0x8a5a3a,pw,.45,pw,0,.22,0));for(let i=0;i<5;i++){const a=i*1.26;g.add(mk(sphG,i%2?0x3f8a3a:0x2f7a34,.5,.45,.5,Math.cos(a)*pw*.22,.62+(i%3)*.12,Math.sin(a)*pw*.22))}return g}
  case'potions':{g.add(mk(boxG,0x5a3c24,w,.08,d,0,.04,0));const cs=[0x8a50c0,0x50b0d0,0xd05060,0x60c070];for(let i=0;i<4;i++){const x=-w*.35+i*w*.23;g.add(mk(cylG,cs[i],.12,.22,.12,x,.2,0));g.add(mk(cylG,0xd8d8e0,.05,.1,.05,x,.36,0))}return g}
  case'herbs':{for(let i=0;i<6;i++){const a=i*1.05;g.add(mk(coneG,i%2?0x4a8a44:0x6aa650,.16,.5,.16,Math.cos(a)*.18*w,.25,Math.sin(a)*.18*d))}return g}
  case'candles':{for(let i=0;i<3;i++){const x=(i-1)*.2;g.add(mk(cylG,0xf0e0b0,.08,.22+i*.05,.08,x,.12+i*.03,0));g.add(mk(coneG,0xffb040,.06,.1,.06,x,.28+i*.06,0,1))}return g}
  case'lantern':{g.add(mk(boxG,0x3a3a40,.22,.04,.22,0,0,0));g.add(mk(boxG,0xffc060,.16,.22,.16,0,.14,0,1));g.add(mk(coneG,0x3a3a40,.26,.1,.26,0,.3,0));return g}
  case'trough':{g.add(mk(boxG,col,w,.5,d,0,.25,0));g.add(mk(boxG,0x4a7aa0,w*.85,.06,d*.7,0,.5,0));return g}
  case'shield':{g.add(mk(cylG,0x909aa8,.6,.05,.6,0,1.3,0)).rotation.x=Math.PI/2;g.add(mk(cylG,0xd0b040,.18,.07,.18,0,1.3,.02)).rotation.x=Math.PI/2;return g}
  case'clock':{g.add(mk(boxG,col,.5,1.2,.3,0,.6,0));g.add(mk(cylG,0xe8e0c8,.34,.04,.34,0,.95,.16)).rotation.x=Math.PI/2;return g}
  case'bellows':{g.add(mk(coneG,col,.5,.55,.3,0,.3,0));g.add(mk(cylG,0x2a2a30,.08,.4,.08,.3,.2,0));return g}
  }return null}
function makeProp(o){const bt=biomeTree(o);if(bt)return bt;const g=new THREE.Group(),t=o.t;
  {const pk=o.k==='lamp'?'lamp':o.k==='fountain'?'fountain':PMAP[t];if(pk&&BG[pk]){const w=Math.max(.3,(o.w||40)/TS*1.1),d=Math.max(.3,(o.d||30)/TS*1.1),hh=Math.max(.4,Math.min(2.6,(o.up||60)/TS*.85));
    if(pk==='lamp'){if(fitProp(g,pk,.6,2.6,.6))return g}else if(pk==='fountain'){if(fitProp(g,pk,3,1.6,3))return g}else if(fitProp(g,pk,w,hh,d))return g}}
  if(o.k==='tree'&&BG.tree){const m=SU.clone(BG.tree.scene),bx=BG.tree.userData.bx,sz=bx.getSize(new THREE.Vector3()),k=(3.2+hsh(o.x|0,o.y|0)*1.2)/sz.y;m.scale.setScalar(k);const c=bx.getCenter(new THREE.Vector3());m.position.set(-c.x*k,-bx.min.y*k,-c.z*k);m.rotation.y=hsh(o.y|0,o.x|0)*6.28;m.traverse(q=>{if(q.isMesh)q.castShadow=false});g.add(m);return g}
  if(o.k==='lamp'){const pole=new THREE.Mesh(cylG,pm(0x2a2a30));pole.scale.set(.12,2.4,.12);pole.position.y=1.2;const lt=new THREE.Mesh(boxG,new THREE.MeshBasicMaterial({color:0xffd27a}));lt.scale.set(.3,.35,.3);lt.position.y=2.5;g.add(pole,lt);return g}
  if(o.k==='fountain'){const b=new THREE.Mesh(cylG,pm(0x8a8a90));b.scale.set(3,.5,3);b.position.y=.25;const w=new THREE.Mesh(cylG,new THREE.MeshStandardMaterial({color:0x4a8ab0,roughness:.2}));w.scale.set(2.6,.1,2.6);w.position.y=.52;const c=new THREE.Mesh(cylG,pm(0x9a9aa0));c.scale.set(.4,1.4,.4);c.position.y=.9;g.add(b,w,c);return g}
  if(o.k==='ship'){const h=new THREE.Mesh(boxG,pm(0x5a3c24));h.scale.set(6,1.2,2);h.position.y=.6;const ms=new THREE.Mesh(cylG,pm(0x3a2a1c));ms.scale.set(.2,5,.2);ms.position.y=3;const sl=new THREE.Mesh(boxG,pm(0xd8d0b8));sl.scale.set(.05,3,2);sl.position.set(0,3.2,0);g.add(h,ms,sl);return g}
  if(o.k==='fire'){const m=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,6),new THREE.MeshBasicMaterial({color:0xff8a30}));m.position.y=.45;g.add(m);return g}
  if(o.k==='sign'){const pole=new THREE.Mesh(cylG,pm(0x4a3a28));pole.scale.set(.1,1.4,.1);pole.position.y=.7;const bd=new THREE.Mesh(boxG,pm(0x7a5a34));bd.scale.set(.9,.5,.1);bd.position.y=1.3;g.add(pole,bd);return g}
  const w=Math.max(.3,(o.w||40)/TS*1.1),d=Math.max(.3,(o.d||30)/TS*1.1),hh=FLAT.has(t)?.06:Math.max(.4,Math.min(2.6,(o.up||60)/TS*.85));const col=PCOL[t]||0x6a5a48;
  {const f=furn(t,w,hh,d,col);if(f){f.traverse(q=>{if(q.isMesh)q.frustumCulled=true});return f}}
  const round=t==='barrel'||t==='cask'||t==='column'||t==='cauldron'||t==='plant';
  const m=new THREE.Mesh(round?cylG:boxG,pm(col));m.scale.set(w,hh,d);m.position.y=FLAT.has(t)&&(t==='banner'||t==='painting'||t==='curtain')?1.2:hh/2;if(t==='chandelier')m.position.y=2.6;m.castShadow=!FLAT.has(t);g.add(m);return g}
const dGroup=new THREE.Group();scene.add(dGroup);const dMesh=new Map();
const dMatW=new THREE.MeshStandardMaterial({color:0xffffff,map:texDoor(),roughness:.9}),dMatI=new THREE.MeshStandardMaterial({color:0x4a4e58,roughness:.6,metalness:.4});
function syncDoors(L){if(!L.doors)return;if(dMesh._lv!==L){dGroup.clear();dMesh.clear();dMesh._lv=L}
  const hx=hero.x/TS,hy=hero.y/TS;
  for(const d of L.doors){const k=d.tx+','+d.ty;let m=dMesh.get(k);const near=Math.abs(d.tx+.5-hx)<26&&Math.abs(d.ty+.5-hy)<26;
    if(!m){if(!near)continue;m=new THREE.Mesh(boxG,d.k==='gate'?dMatI:dMatW);m.castShadow=true;dGroup.add(m);dMesh.set(k,m)}
    m.visible=near&&(d.open||0)<.95;if(!m.visible)continue;const H=WALLH*.92,o=Math.max(0,Math.min(1,d.open||0)),sy=Math.max(.04,H*(1-o));
    m.scale.set(.96,sy,.96);m.position.set(d.tx+.5,heightAt(L,(d.tx+.5)*TS,(d.ty+.5)*TS)*EL+sy/2,d.ty+.5)}}
function syncProps(L){
  const hx=hero.x/TS,hy=hero.y/TS;
  for(const o of L.objs){const k=o.k;if(k==='prop'&&o.t==='mat'&&false)continue;const x=o.x/TS,y=o.y/TS;const dd=Math.hypot(x-hx,y-hy);
    let e=propMap.get(o);if(dd>NEAR+4){if(e)e.visible=false;continue}
    if(!e){e=makeProp(o);if(!e)continue;pGroup.add(e);propMap.set(o,e);e.position.set(x,heightAt(L,o.x,o.y)*EL,y)}e.visible=true}}

// ---------- proyeccion y camara
const V=new THREE.Vector3();const PITCH=56*Math.PI/180;
function proj(x3,y3,z3){V.set(x3,y3,z3).project(cam3);return[(V.x+1)/2*W,(1-V.y)/2*H,V.z]}
window.screenToWorld=function(sx,sy){const nx=sx/W*2-1,ny=-(sy/H*2-1);const o=cam3.position,d=new THREE.Vector3(nx,ny,.5).unproject(cam3).sub(o).normalize();const t=-o.y/d.y;return[(o.x+d.x*t)*TS,(o.z+d.z*t)*TS]};

// ---------- render (reemplaza el del juego)
let last=performance.now();
const R2D=window.render;
const fxd=document.createElement('div');fxd.style.cssText='position:fixed;inset:0;background:#0a0806;opacity:0;pointer-events:none;z-index:1;transition:opacity .35s ease-out';document.body.appendChild(fxd);
const HYBRID=false;let in2d=false,t2d=0,INT=false,lowK=0,pitK=0;
const STUB=['drawHeroChar','drawChar','drawMob','bichoDraw','drawBody','drawMount'];
function setInt(on){INT=on;gGroup.visible=bGroup.visible=pGroup.visible=dGroup.visible=!on;scene.background=on?null:new THREE.Color(0x05070b);renderer.setClearColor(0x05070b,on?0:1);cv3.style.zIndex=on?'-1':'-2';c2.style.zIndex=on?'-2':'-1';cv3.style.pointerEvents=on?'none':'';
  if(!on){cam3.position.set(0,0,0);cam3.updateProjectionMatrix()}}
function draw2D(){const sv={};STUB.forEach(n=>{sv[n]=window[n];window[n]=()=>{}});const d1=ONL.draw,d2=ANIM.drawHero,d3=CP.draw;ONL.draw=()=>{};ANIM.drawHero=()=>true;CP.draw=()=>{};
  try{R2D()}finally{STUB.forEach(n=>{window[n]=sv[n]});ONL.draw=d1;ANIM.drawHero=d2;CP.draw=d3}
  const L=LV,z=cam.z,sx=(x)=>(x-cam.x)*z+W/2+VFX.out.sx,sy=(y)=>(y-cam.y)*z+H/2+VFX.out.sy;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='rgba(0,0,0,.28)';
  const sh=(x,y,r)=>{ctx.beginPath();ctx.ellipse(sx(x),sy(y)+2,r*z,r*.38*z,0,0,7);ctx.fill()};
  sh(hero.x,hero.y,22);L.npcs.forEach(n=>{if(!n.amb&&Math.abs(n.x-hero.x)<700&&Math.abs(n.y-hero.y)<500)sh(n.x,n.y,20*(n.sc||1))});foes().forEach(b=>{if(Math.abs(b.x-hero.x)<700&&Math.abs(b.y-hero.y)<500)sh(b.x,b.y,24)});ctx.restore()}
window.render=function(){
  {const L0=LV,hx=hero.x/TS,hy=hero.y/TS,want=HYBRID&&L0.id==='sur'&&((L0.buildings&&L0.buildings.some(b=>!b.noroof&&hx>=b.tx&&hx<b.tx+b.w&&hy>=b.ty&&hy<b.ty+b.h))||(L0.doors&&L0.doors.some(d=>d.open>.35&&d.b&&!d.b.noroof))),nw=performance.now();
   if(want)t2d=nw;const ins=want||(in2d&&nw-t2d<700);
   if(ins!==in2d){in2d=ins;fxd.style.transition='none';fxd.style.opacity='.5';void fxd.offsetWidth;fxd.style.transition='opacity .3s ease-out';fxd.style.opacity='0';setInt(ins)}
   if(ins){try{draw2D()}catch(e){console.warn('2d interior',e);setInt(false);in2d=false}}}
  const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;const L=LV,z=cam.z;
  {const hx=hero.x/TS,hy=hero.y/TS,bi=L.id==='sur'?L.buildings.find(b=>!b.noroof&&hx>=b.tx&&hx<b.tx+b.w&&hy>=b.ty&&hy<b.ty+b.h):null,sh=groundMat.userData.sh;
   if(bi&&sh){sh.uniforms.uBox.value.set(bi.tx-.2,bi.ty-.2,bi.tx+bi.w+.2,bi.ty+bi.h+.2);sh.uniforms.uY0.value=heightAt(L,hero.x,hero.y)*EL}lowK+=((bi?1:0)-lowK)*Math.min(1,dt*5);if(lowK<.01&&!bi)lowK=0;if(sh)sh.uniforms.uLow.value=lowK;const sc2=QL<2&&lowK<.5;if(sun.castShadow!==sc2)sun.castShadow=sc2}
  const cx=cam.x/TS,cy=cam.y/TS;
  const Hv=H/(z*TS)*1.45,dist=(Hv/2)/Math.tan(cam3.fov*Math.PI/360);
  if(INT){const kx=TS*z/(W/2),ky=TS*z/(H/2),kz=.001,shx=VFX.out.sx*2/W,shy=VFX.out.sy*2/H;cam3.position.set(0,0,0);cam3.quaternion.identity();cam3.updateMatrixWorld(true);
    cam3.projectionMatrix.set(kx,0,0,-kx*cx+shx,0,ky,-ky,ky*cy-shy,0,0,-kz,kz*cy,0,0,0,1);cam3.projectionMatrixInverse.copy(cam3.projectionMatrix).invert();scene.fog.near=1e6;scene.fog.far=2e6}
  else{{const PI2=PITCH+lowK*(15*Math.PI/180);cam3.position.set(cx,Math.sin(PI2)*dist,cy+Math.cos(PI2)*dist)}cam3.lookAt(cx,0,cy);cam3.far=dist*3;cam3.updateProjectionMatrix();cam3.updateMatrixWorld();
  scene.fog.near=dist*1.1;scene.fog.far=dist*2.6}
  {const q=44/(IS_TOUCH?1024:1536)*4,sx=Math.round(hero.x/TS/q)*q,sz=Math.round(hero.y/TS/q)*q;sun.position.set(sx-14,24,sz+18);sun.target.position.set(sx,0,sz)}sun.target.updateMatrixWorld();
  const night=(typeof ENV!=='undefined'&&ENV.d)||0;hemi.intensity=.8-.4*Math.min(1,night);sun.intensity=2.0-1.3*Math.min(1,night);
  if(!INT){syncGround(L,hero.x/TS,hero.y/TS);syncBuildings(L);syncProps(L);syncDoors(L)}
  NEAR=Math.max(15,Math.min(34,dist*1.05));FAR=NEAR+7;
  used.clear();frameN++;
  // heroe
  {const hk=hero.race+(hero.g==='f'?'f':''),rm=raceModel(hero.race,hero.g);let e=ent('hero:'+hk,rm[0],rm[1],1.85*rm[2],hero.x,hero.y);if(pool.has('hero:'+hk)===false)return;for(const[kk,vv]of[...pool]){if(typeof kk==='string'&&kk.startsWith('hero:')&&kk!=='hero:'+hk){scene.remove(vv.g);freeEnt(vv);pool.delete(kk)}}if(!e)return;setLook(e.m,hero.race,hero.look,hero.g);giveWeapon(e);giveShield(e);const fa=faceAngle();const HP=(typeof ANIM!=='undefined'&&ANIM.heroPose)?ANIM.heroPose():null;
    if(HP){if(HP.an!==e.__an){e.__an=HP.an;const kk=HP.an.k,CAST=/^(cast|castup|raise|staffcast|kneel|plant|buffflex|roar|guard|drink|cloak|bowshot|pshoot|shoot|throw|blink)$/.test(kk);playAct(e,CAST?(e.cast||e.slash):e.slash,null)}}
    else if(hero.swing>0&&!(window.__sw>0)){const mg=['druid','sorcerer','mage'].includes(hero.voc);playAct(e,mg?e.cast:e.slash,mg?'cast':'atk')}
    window.__sw=hero.swing;place(e,hero.x,hero.y,hero.moving,Math.atan2(Math.cos(fa),Math.sin(fa)),dt);
    if(HP){const g=e.g;g.position.x+=HP.dx/TS;g.position.z+=HP.dy/.75/TS;g.position.y+=Math.max(0,HP.up)/TS*.9;const kk=HP.an.k;if(kk==='spin')g.rotation.y+=HP.wr;g.scale.set(HP.sx,HP.sy,HP.sx);g.visible=HP.alpha>.25}else{if(e.g.scale.x!==1&&!(e.pt>0))e.g.scale.set(1,1,1);e.g.visible=true}
    
    if(typeof hero.mount==='string'&&hero.mount&&typeof MOUNTS!=='undefined'&&MOUNTS[hero.mount]){const M=MOUNTS[hero.mount],mk=mobKind({mob:M.mob}),me=ent('mount',mk[0],mk[1],mk[2]*(M.sc||1)*.9,hero.x,hero.y);if(me){place(me,hero.x,hero.y,hero.moving,Math.atan2(Math.cos(fa),Math.sin(fa)),dt);e.g.position.y+=.75}}
    if(typeof CP!=='undefined'&&CP.on()){const C=COMPANIONS[hero.comp],ck=mobKind({mob:C.mob}),ce=ent('comp',ck[0],ck[1],Math.max(.7,ck[2]*(C.sc||.6)),CP.s.x,CP.s.y);if(ce)place(ce,CP.s.x,CP.s.y,!!CP.s.mv,{s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[CP.s.dir]||0,dt)}}
  // monstruos
  foes().forEach(b=>{if(b.rp)return;const[k,t,h]=mobKind(b);const e=ent(b,k,t,h,b.x,b.y);if(!e)return;const dx=hero.x-b.x,dy=hero.y-b.y;const mv=b.mv||b.moving||(b.vx||b.vy)&&Math.hypot(b.vx||0,b.vy||0)>4;if(b.tele&&!b.__t){playAct(e,e.hit,'atk')}b.__t=!!b.tele;{const cd=+b.cdE||0;if(cd>(b.__cd||0)+.15&&Math.hypot(dx,dy)<TS*3.2)playAct(e,e.hit,'atk');b.__cd=cd;const fl=+b.flash||0;if(fl>(b.__fl||0)+.01)procAct(e,'hit');b.__fl=fl}place(e,b.x,b.y,!!mv,Math.atan2(dx,dy),dt)});
  // jugadores en linea
  ONL.list().forEach(q=>{if(wild.some(w=>w.rp===q.id&&w.lvl===L.id))return;const k='p'+q.id,t=[.55+hsh(q.id.length*7|0,q.n.length)*.45,.55+hsh(q.n.length,3)*.45,.6+hsh(q.n.charCodeAt(0),9)*.4];const qk=(q.k||'human').split('_'),rm=raceModel(qk[0],qk[1]);const e=ent(k+rm[0],rm[0],q.lk?rm[1]:(rm[0]==='elf'||rm[0]==='r_elff'?t:rm[1]),1.85*rm[2],q.x,q.y);if(!e)return;if(q.lk)setLook(e.m,qk[0],{skin:q.lk[0],hair:q.lk[1],top:q.lk[2],legs:q.lk[3],boots:q.lk[4]},qk[1]);const mv=e.lx!==undefined&&Math.hypot(q.x-e.lx,q.y-e.ly)>.4;e.lx=q.x;e.ly=q.y;const dx=q.x-(e.px||q.x),dy=q.y-(e.py||q.y);if(Math.hypot(dx,dy)>.5)e.fy=Math.atan2(dx,dy);e.px=q.x;e.py=q.y;place(e,q.x,q.y,mv,e.fy||0,dt)});
  // monstruos muriendo
  ANIM.dying.forEach(d=>{if(d.lvl!==L.id)return;const[k,t,h]=mobKind(d);const e=ent(d,k,t,h,d.x,d.y);if(!e)return;e.dt=(e.dt||0)+dt;const u=Math.min(1,e.dt/.5);e.g.rotation.order='YXZ';e.g.position.set(d.x/TS,heightAt(L,d.x,d.y)*EL,d.y/TS);e.g.rotation.z=-1.5*u*u*(3-2*u);e.g.rotation.y=e.yaw;e.m.position.y=-G[k].userData.minY*(h/G[k].userData.h)+Math.sin(u*3.14)*0;e.idle.paused=true;e.walk.paused=true});
  // npcs
  L.npcs.forEach(n=>{if(n.amb||(n.inside&&!n.inside.noroof&&(n.inside.img?n.inside.ia:n.inside.a)>.3))return;const t=[.55+hsh(n.x|0,1)*.45,.55+hsh(n.y|0,2)*.45,.55+hsh(n.x|0,n.y|0)*.45];const nk=npcKind(n);const e=ent(n,nk,nk==='elf'?t:null,1.7*(n.sc||1),n.x,n.y);if(!e)return;place(e,n.x,n.y,false,Math.atan2(hero.x-n.x,hero.y-n.y)*.0+e.yaw,dt)});
  for(const[k,e]of pool){if(!used.has(k)){scene.remove(e.g);freeEnt(e);pool.delete(k)}}
  if(groundMat.userData.sh)groundMat.userData.sh.uniforms.uT.value=T0;adaptQ();renderer.render(scene,cam3);
  if(!INT)overlay(L,z);
};

// ---------- capa de pantalla (nombres, barras de vida, numeros de dano) sobre el 3D
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function plate(t,x,y,col,fs){ctx.font='700 '+fs+'px system-ui';const w=ctx.measureText(t).width+14;ctx.fillStyle='rgba(12,16,26,.72)';rr(x-w/2,y-fs,w,fs+8,6);ctx.fill();ctx.fillStyle=col;ctx.fillText(t,x,y)}
function affAt(L,x,y){const g0=heightAt(L,x,y)*ELEV,hh=heightAt(L,x,y)*EL;const P0=proj(x/TS,hh,(y-g0)/TS),P1=proj((x+TS)/TS,hh,(y-g0)/TS),P2=proj(x/TS,hh,(y-g0+TS)/TS);
  const a=(P1[0]-P0[0])/TS,b=(P1[1]-P0[1])/TS,c=(P2[0]-P0[0])/TS,d=(P2[1]-P0[1])/TS,e=P0[0]-a*x-c*(y-g0),f=P0[1]-b*x-d*(y-g0);ctx.setTransform(DPR*a,DPR*b,DPR*c,DPR*d,DPR*e,DPR*f)}
function fxLayer(L){
  // dibuja los efectos ORIGINALES del juego (hechizos, golpes, anillos, particulas) sobre el 3D con una proyeccion afin local alrededor del heroe
  const hx=hero.x,hy=hero.y,g0=heightAt(L,hx,hy)*ELEV,hh=heightAt(L,hx,hy)*EL;
  const P0=proj(hx/TS,hh,(hy-g0)/TS),P1=proj((hx+TS)/TS,hh,(hy-g0)/TS),P2=proj(hx/TS,hh,(hy-g0+TS)/TS);
  const a=(P1[0]-P0[0])/TS,b=(P1[1]-P0[1])/TS,c=(P2[0]-P0[0])/TS,d=(P2[1]-P0[1])/TS,e=P0[0]-a*hx-c*(hy-g0),f=P0[1]-b*hx-d*(hy-g0);
  ctx.save();ctx.setTransform(DPR*a,DPR*b,DPR*c,DPR*d,DPR*e,DPR*f);
  try{
    foes().forEach(q=>{if(q.tele&&!q.tele.hide){ctx.save();affAt(L,q.tele.x,q.tele.y);const k=q.tele.t/q.tele.dur,eh=heightAt(L,q.tele.x,q.tele.y)*ELEV;ctx.fillStyle='rgba(255,60,50,'+(.12+.25*k)+')';ctx.strokeStyle='rgba(255,90,70,.85)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(q.tele.x,q.tele.y-eh,q.tele.r,q.tele.r*.55,0,0,7);ctx.fill();ctx.stroke();ctx.restore()}});
    {const vx0=hx-900,vx1=hx+900,vy0=hy-800,vy1=hy+800;
      L.traps.forEach(sp=>{const X=sp.tx*TS,Y=sp.ty*TS;if(X>vx0&&X<vx1&&Y>vy0&&Y<vy1){const eh=L.ht[sp.ty*L.w+sp.tx]*ELEV;ctx.save();affAt(L,X+TS/2,Y+TS/2);ctx.translate(0,-eh);drawTrap(ctx,sp,T0);ctx.restore()}});
      const t=hero.target;if(t&&wild.includes(t)&&t.lvl===L.id){const eh=heightAt(L,t.x,t.y)*ELEV;ctx.save();affAt(L,t.x,t.y);ctx.strokeStyle='rgba(255,70,60,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(t.x,t.y-eh,30,13,0,0,7);ctx.stroke();ctx.restore()}
      drawPickups(ctx,L,vx0,vx1,vy0,vy1,T0);
      }
    drawAimV();
    rings.forEach(r=>{const k=r.t/.4,rr=r.r+(r.mr-r.r)*k;ctx.save();affAt(L,r.x,r.y);ctx.globalAlpha=1-k;ctx.strokeStyle=r.c;ctx.lineWidth=r.w;ctx.beginPath();ctx.ellipse(r.x,r.y-heightAt(L,r.x,r.y)*ELEV,rr,rr*.55,0,0,7);ctx.stroke();ctx.restore()});
    VFX.drawGround(ctx);VFX.drawAir(ctx,T0);
    ctx.save();ctx.globalCompositeOperation='lighter';parts.filter(p=>p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(p.am||1,p.l*1.6));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.restore();
    parts.filter(p=>!p.add).forEach(p=>{ctx.globalAlpha=Math.max(0,Math.min(1,p.l*2));ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)});ctx.globalAlpha=1;
  }catch(err){if(!fxLayer.w){fxLayer.w=1;console.warn('fx3d',err)}}
  ctx.restore();ctx.setTransform(DPR,0,0,DPR,0,0)}
function overlay(L,z){
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);ctx.textAlign='center';
  fxLayer(L);
  const top=(x,y,h)=>proj(x/TS,heightAt(L,x,y)*EL+h*CHS,y/TS);
  L.buildings.forEach(b=>{if(!b.n)return;const p=proj(b.tx+(b.door||0)+(b.door2?1:.5),(b.ht||0)*EL+4.2,b.ty+b.h-1);if(p[0]>-100&&p[0]<W+100&&p[1]>-40&&p[1]<H+40)plate(b.id==='casa'?'Casa':b.n,p[0],p[1],'#ffd98a',Math.max(12,14*Math.min(1,z+.2)))});
  L.npcs.forEach(n=>{if(n.amb||(n.inside&&!n.inside.noroof&&(n.inside.img?n.inside.ia:n.inside.a)>.3))return;const p=top(n.x,n.y,2.1*(n.sc||1));plate(n.n,p[0],p[1],'#cfe8ff',11);const qm=typeof questMark==='function'?questMark(n.n):null;if(qm){ctx.font='700 18px system-ui';ctx.fillStyle='#ffd24a';ctx.fillText(qm,p[0],p[1]-16+Math.sin(T0*5)*2)}});
  {const p=top(hero.x,hero.y,2.2);const tx=(hero.skull?'☠ ':'')+hero.name+' · Nv '+hero.lv+(hero.guild&&typeof CHAT!=='undefined'&&CHAT.GU&&CHAT.GU.name?' ‹'+CHAT.GU.name+'›':''),cl=hero.skull==='red'?'#ff6a6a':'#ffffff';plate(tx,p[0],p[1]-4,cl,12)}
  ONL.list().forEach(q=>{if(Math.hypot(q.x-hero.x,q.y-hero.y)>900)return;const p=top(q.x,q.y,2.2);plate((q.sk?'☠ ':'')+q.n+' · Nv '+q.lv+(q.g?' ‹'+q.g+'›':''),p[0],p[1]-4,'#9fe3ff',11)});
  foes().forEach(b=>{if(Math.hypot(b.x-hero.x,b.y-hero.y)>460)return;const h=Math.max(1.8,(MOBS[b.mob]?(MOBS[b.mob].sc||1)*2.1:2));const p=top(b.x,b.y,h+.15);const x=p[0],y=p[1]-6;ctx.font='600 10px system-ui';const t=bName(b)+(b.shiny?'✨':'')+' Nv'+b.lv,w=ctx.measureText(t).width+10;
    ctx.fillStyle=b.pl?(b.skull?'rgba(110,12,12,.8)':'rgba(10,64,100,.8)'):'rgba(12,16,26,.6)';rr(x-w/2,y-10,w,15,5);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(t,x,y+1);ctx.fillStyle='rgba(255,255,255,.2)';ctx.fillRect(x-w/2,y+6,w,3);ctx.fillStyle=b.hp/b.max>.5?'#4cd07a':b.hp/b.max>.25?'#e8c04a':'#e0554e';ctx.fillRect(x-w/2,y+6,w*Math.max(0,b.hp/b.max),3)});
  floaters.forEach(f=>{const p=proj(f.x/TS,heightAt(L,f.x,f.y)*EL+2.2,f.y/TS),x=p[0],y=p[1]-f.t*40;ctx.globalAlpha=Math.min(1,(1.2-f.t)*2.2);const pop=f.t<.12?1+(.12-f.t)*5:1;ctx.font='800 '+Math.round((f.big?26:19)*pop)+'px system-ui';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.85)';const fx=x+(f.sx||0)*Math.min(1,f.t*3);ctx.strokeText(f.txt,fx,y);ctx.fillStyle=f.c;ctx.fillText(f.txt,fx,y);ctx.globalAlpha=1});
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(10,20,40,0)');vg.addColorStop(1,'rgba(10,20,40,.3)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(hero.hurt>0){ctx.fillStyle='rgba(200,0,0,'+Math.min(.35,hero.hurt*1.4)+')';ctx.fillRect(0,0,W,H)}
  if(fade>0){ctx.fillStyle='rgba(0,0,0,'+Math.min(1,fade)+')';ctx.fillRect(0,0,W,H)}
}


// ---------- arma en la mano del heroe (segun el arma de su raza)
const wMat=new THREE.MeshStandardMaterial({color:0xcfd6e0,metalness:.8,roughness:.35}),wWood=new THREE.MeshStandardMaterial({color:0x6a4a2c,roughness:.8}),wGlow=new THREE.MeshBasicMaterial({color:0x9fd6ff});
function makeWeapon(t){const WN={sword:'sword',dagger:'dagger',hammer:'mace',axe:'axe',bow:'bow',staff:'staff'}[t];if(WN&&WG[WN])return WG[WN].clone(true);const g=new THREE.Group(),bx=(w,h,d,m,y)=>{const q=new THREE.Mesh(boxG,m);q.scale.set(w,h,d);q.position.y=y;g.add(q);return q},cy=(r,h,m,y)=>{const q=new THREE.Mesh(cylG,m);q.scale.set(r*2,h,r*2);q.position.y=y;g.add(q);return q};
  if(t==='sword'){cy(.03,.3,wWood,0);bx(.3,.05,.06,wMat,.17);bx(.07,1.0,.02,wMat,.72)}
  else if(t==='dagger'){cy(.025,.22,wWood,0);bx(.2,.04,.05,wMat,.12);bx(.06,.55,.02,wMat,.42)}
  else if(t==='hammer'){cy(.035,1.1,wWood,.5);bx(.4,.28,.28,wMat,1.1)}
  else if(t==='axe'){cy(.035,1.0,wWood,.45);bx(.34,.3,.05,wMat,.92)}
  else if(t==='scythe'){cy(.03,1.5,wWood,.7);bx(.5,.06,.03,wMat,1.45).position.x=.22}
  else if(t==='bow'){const q=new THREE.Mesh(new THREE.TorusGeometry(.5,.025,6,16,Math.PI),wWood);q.rotation.z=-Math.PI/2;q.position.y=.5;g.add(q);bx(.01,1.0,.01,wMat,.5)}
  else if(t==='staff'){cy(.03,1.5,wWood,.7);const o=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),wGlow);o.position.y=1.5;g.add(o)}
  return g}
function giveWeapon(e){const t=(typeof wType==='function'?wType(hero.race):'sword');if(e.wT===t)return;e.wT=t;if(e.wm&&e.wm.parent)e.wm.parent.remove(e.wm);if(t==='claw'||!t){e.wm=null;return}
  let hand=null;e.m.traverse(o=>{if(o.isBone&&o.name==='R_Hand')hand=o});if(!hand)return;const w=makeWeapon(t),k=e.m.scale.x||1;w.scale.setScalar(.9/k);w.rotation.set(Math.PI/2,0,0);w.position.set(0,0,0);hand.add(w);e.wm=w}
function giveShield(e){const has=!!(hero.eq&&typeof hero.eq.shield==='number'&&hero.eq.shield>=0&&WG.shield&&hero.race!=='beast');if(!!e.sm===has)return;if(e.sm&&e.sm.parent)e.sm.parent.remove(e.sm);e.sm=null;if(!has)return;
  let hand=null;e.m.traverse(o=>{if(o.isBone&&o.name==='L_Hand')hand=o});if(!hand)return;const w=WG.shield.clone(true),k=e.m.scale.x||1;w.scale.setScalar(.9/k);w.rotation.set(0,0,0);w.position.set(0,0,0);hand.add(w);e.sm=w}
// ---------- vista previa 3D del personaje (panel de equipo)
const pvScene=new THREE.Scene(),pvCam=new THREE.PerspectiveCamera(28,132/160,.1,50),pvRT=new THREE.WebGLRenderTarget(264,320),pvBuf=new Uint8Array(264*320*4),pvC=document.createElement('canvas');pvC.width=264;pvC.height=320;
pvScene.add(new THREE.HemisphereLight(0xffffff,0x666677,2.2));{const dl=new THREE.DirectionalLight(0xffffff,2.4);dl.position.set(2,4,5);pvScene.add(dl)}
let pvKey='',pvEnt=null,pvT=0;
window.drawPreview=function(){const cv=document.getElementById('pcv');if(!cv||!cv.offsetParent)return;const rm=raceModel(hero.race,hero.g),key=hero.race+hero.g;
  if(pvKey!==key||!pvEnt){if(pvEnt){pvScene.remove(pvEnt.g);freeEnt(pvEnt)}const g=G[rm[0]]||G.elf,m=SU.clone(g.scene),k=1.85*rm[2]/g.userData.h;m.scale.setScalar(k);m.position.y=-g.userData.minY*k;m.rotation.y=-Math.PI/2;
    m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=o.material.clone();if(rm[1])o.material.color.setRGB(rm[1][0],rm[1][1],rm[1][2])}});
    const hd=new THREE.Group();hd.add(m);hd.rotation.y=.35;pvScene.add(hd);const mx=new THREE.AnimationMixer(m),c=clip(g,['idle','standing_relax']);mx.clipAction(c).play();mx.update(.4);pvEnt={g:hd,m,mx};pvKey=key}
  setLook(pvEnt.m,hero.race,hero.look,hero.g);
  pvCam.position.set(0,1.05,5.2);pvCam.lookAt(0,.92,0);
  const oc=renderer.getClearColor(new THREE.Color()),oa=renderer.getClearAlpha(),ot=renderer.toneMapping;renderer.setClearColor(0x000000,0);renderer.setRenderTarget(pvRT);renderer.clear();renderer.render(pvScene,pvCam);renderer.readRenderTargetPixels(pvRT,0,0,264,320,pvBuf);renderer.setRenderTarget(null);renderer.setClearColor(oc,oa);
  const id=new ImageData(264,320);for(let y=0;y<320;y++)id.data.set(pvBuf.subarray((319-y)*264*4,(320-y)*264*4),y*264*4);pvC.getContext('2d').putImageData(id,0,0);
  const x=cv.getContext('2d');x.clearRect(0,0,132,160);x.imageSmoothingEnabled=true;x.drawImage(pvC,0,0,132,160)};

// ---------- pantalla de inicio y creador de personaje en 3D
function mkStage(cv,w,h,fov){const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!IS_TOUCH});r.setPixelRatio(Math.min(window.devicePixelRatio||1,IS_TOUCH?1.5:2));r.setSize(w,h,false);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.3;
  const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(fov,w/h,.1,200);return{r,sc,cm,mix:[]}}
function stageModel(st,kind,tint,hgt,x,z,ry,slow){const g=G[kind]||G.elf,m=SU.clone(g.scene),k=hgt/g.userData.h;m.scale.setScalar(k);m.position.y=-g.userData.minY*k;m.rotation.y=-Math.PI/2;
  m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=o.material.clone();if(tint)o.material.color.setRGB(tint[0],tint[1],tint[2])}});
  const hd=new THREE.Group();hd.add(m);hd.position.set(x,0,z);hd.rotation.y=ry||0;st.sc.add(hd);const mx=new THREE.AnimationMixer(m),a=mx.clipAction(clip(g,['idle','standing_relax','walk']));if(slow)a.timeScale=slow;a.play();mx.update(Math.random()*2);st.mix.push(mx);return hd}
try{const ic=document.getElementById('ic'),I=document.getElementById('intro');
  if(ic&&I){const c3=document.createElement('canvas');c3.id='ic3';c3.style.cssText='position:absolute;inset:0;width:100%;height:100%';ic.after(c3);ic.style.display='none';
    const st=mkStage(c3,innerWidth,innerHeight,38);st.sc.fog=new THREE.Fog(0x070a14,9,34);st.sc.add(new THREE.HemisphereLight(0x7f9bd0,0x1a1410,1.5));
    const mn=new THREE.DirectionalLight(0xbfd2ff,2.6);mn.position.set(-4,8,6);st.sc.add(mn);const wl=new THREE.PointLight(0xff8a3a,60,16);wl.position.set(2,2.2,4);st.sc.add(wl);
    const gr=new THREE.Mesh(new THREE.CircleGeometry(40,48),new THREE.MeshStandardMaterial({color:0x2a2c34,roughness:1}));gr.rotation.x=-Math.PI/2;st.sc.add(gr);
    const ish=[stageModel(st,'caballero',null,1.9,0,2,0),stageModel(st,'bruja',null,1.85,-2.3,1.4,.3),stageModel(st,'demonio',[1.2,.8,.7],2.1,2.4,1.2,-.3),stageModel(st,'elf',null,1.85,-4.4,.2,.5),stageModel(st,'skeleton',null,1.85,4.5,.4,-.5)];ish.forEach(h=>h.userData.bx=h.position.x);stageModel(st,'dragon',null,5.5,0,-6,0,.25);
    let t0=performance.now(),lastW=0;const loop=now=>{requestAnimationFrame(loop);if(I.style.display==='none')return;const dt=Math.min(.05,(now-t0)/1000);t0=now;
      if(innerWidth!==lastW){lastW=innerWidth;st.r.setSize(innerWidth,innerHeight,false);st.cm.aspect=innerWidth/innerHeight;st.cm.updateProjectionMatrix()}
      st.mix.forEach(m=>m.update(dt));const a=now/6000,asp=innerWidth/innerHeight,sc2=Math.min(1,asp/1.5);ish.forEach(h=>h.position.x=h.userData.bx*Math.max(.3,sc2));st.cm.position.set(Math.sin(a)*1.6,1.5+Math.sin(a*.7)*.15,9.5+(1-sc2)*3);st.cm.lookAt(0,1.3,0);st.r.render(st.sc,st.cm)};requestAnimationFrame(loop)}
}catch(e){console.warn('inicio3d',e)}
try{const pv=document.getElementById('pvw');
  if(pv){const c3=document.createElement('canvas');c3.id='pvw3';c3.width=pv.width;c3.height=pv.height;pv.parentNode.style.position='relative';pv.after(c3);pv.style.opacity='0';
    const st=mkStage(c3,132,160,28);st.r.setPixelRatio(2);st.sc.add(new THREE.HemisphereLight(0xffffff,0x666677,2.2));const dl=new THREE.DirectionalLight(0xffffff,2.4);dl.position.set(2,4,5);st.sc.add(dl);
    let cur='',hd=null,t0=performance.now();const loop=now=>{requestAnimationFrame(loop);if(!pv.offsetParent){c3.style.display='none';return}c3.style.cssText='position:absolute;pointer-events:none;filter:drop-shadow(0 8px 6px rgba(0,0,0,.6));left:'+pv.offsetLeft+'px;top:'+pv.offsetTop+'px;width:'+pv.offsetWidth+'px;height:'+pv.offsetHeight+'px';const dt=Math.min(.05,(now-t0)/1000);t0=now;
      const b=document.querySelector('#chRace button.on'),id=b?b.dataset.v:'human';
      const dv=q=>{const b=document.querySelector(q+' button.on');return b?+b.dataset.v:-1},gb=document.querySelector('#chG button.on'),cg=(gb&&gb.dataset.v)||'m',gk=id+cg;if(gk!==cur||!hd){cur=gk;if(hd){st.sc.remove(hd);st.mix.length=0}const rm=raceModel(id,cg);hd=stageModel(st,rm[0],rm[1],1.85*rm[2],0,0,0)}
      if(hd)setLook(hd.children[0],id,{skin:Math.max(0,dv('#chSkin')),hair:dv('#hairBox'),top:dv('#swTop'),legs:dv('#swLegs'),boots:dv('#swBoots')},cg);
      st.mix.forEach(m=>m.update(dt));hd.rotation.y=now/2200;st.cm.position.set(0,1.05,5.2);st.cm.lookAt(0,.92,0);st.r.render(st.sc,st.cm)};requestAnimationFrame(loop)}
}catch(e){console.warn('creador3d',e)}
window.__r3d={WG,setLook,raceModel,spawn,G,mobKind,scene,cam3,renderer,pool,chunks,proj};
console.log('VoidSpire 3D listo');
