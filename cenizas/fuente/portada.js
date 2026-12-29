// Portada viva: el fondo y los heroes van en dos capas y el fuego, el humo y las brasas se calculan en la tarjeta grafica.
// Si el equipo no puede (o pidio menos movimiento) se queda la imagen fija, que ya trae todo. Los puntos salen de escena2.py.
import {PUNTOS} from './portada-datos.js';
const V0='attribute vec2 p;varying vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}',
FONDO=`precision mediump float;varying vec2 q;uniform sampler2D I,N;uniform vec4 M;uniform vec2 P,S,C;uniform float t,B;
float n(vec2 u){return texture2D(N,u).r;}
void main(){vec2 a=vec2(q.x,1.-q.y);vec2 u=M.xy+a*M.zw+P;float cer=exp(-3.*length((u-S)*vec2(B,1.)));
u+=(vec2(n(u*vec2(3.,2.)+vec2(0.,t*.09)),n(u*vec2(2.,3.)+vec2(.4,t*.07)))-.5)*.006*cer;
vec3 c=texture2D(I,u).rgb;float lat=pow(max(0.,sin(t*2.2)),6.)+.5*pow(max(0.,sin(t*2.2-.75)),6.);
float cal=smoothstep(.25,.95,c.r-c.b*.6);c+=c*cal*(.10*sin(t*3.7+u.x*9.)+.05*sin(t*7.3+u.y*13.));
vec2 d=(u-C)*vec2(B,1.);c+=vec3(1.,.45,.10)*exp(-dot(d,d)*190.)*(.03+.26*lat);
vec2 e=(u-S)*vec2(B,1.);float an=atan(e.y,e.x),r=length(e);c+=vec3(1.,.34,.07)*exp(-r*3.4)*.09*n(vec2(an*.48+t*.010,r*.10-t*.02))*smoothstep(.04,.2,r)*2.;
float h=n(u*vec2(.55,.9)+vec2(t*.008,t*.012))*.6+n(u*vec2(1.3,1.9)+vec2(-t*.013,t*.02))*.4;h=smoothstep(.42,.80,h);
c=mix(c,vec3(.24,.085,.06),h*.20*smoothstep(.30,.70,u.y));gl_FragColor=vec4(c,1.);}`,
CAPA=`precision mediump float;varying vec2 q;uniform sampler2D I;uniform vec4 M;uniform vec2 P;uniform float t;
void main(){vec2 u=M.xy+vec2(q.x,1.-q.y)*M.zw+P;vec4 c=texture2D(I,u);c.rgb+=c.rgb*(c.r)*.10*(sin(t*5.1)+sin(t*8.3))*.5;gl_FragColor=c;}`,
VF='attribute vec2 p;varying vec2 q;uniform vec4 R;void main(){q=p*.5+.5;gl_Position=vec4(R.xy+p*R.zw,0.,1.);}',
FUEGO=`precision mediump float;varying vec2 q;uniform sampler2D N;uniform float t,s,K,F;
void main(){float y=q.y,x=(q.x-.5)*2.;x+=(texture2D(N,vec2(s,y*.35-t*.42)).r-.5)*1.5*y;
float w=.62*pow(1.-y,.75)*smoothstep(0.,.16,y)+.001,f=1.-abs(x)/w*.75;
float n=texture2D(N,vec2(x*.16+s,y*.30-t*.62)).r*.62+texture2D(N,vec2(x*.38-s,y*.70-t*1.05)).r*.38;
float v=clamp(f*.95+(n-.56)*(2.1+1.4*y)-.55*y*y,0.,1.)*smoothstep(1.,.72,y)*smoothstep(1.,.80,abs(q.x-.5)*2.);
vec3 a=vec3(1.,.16,.02),b=vec3(1.,.50,.08),c=vec3(1.,.90,.55);
if(K>.5&&K<1.5){a=vec3(.02,.35,.95);b=vec3(.15,.75,1.);c=vec3(.85,1.,1.);}else if(K>1.5&&K<2.5){a=vec3(.0,.55,.40);b=vec3(.10,1.,.72);c=vec3(.85,1.,.92);}else if(K>2.5&&K<3.5){a=vec3(.55,.0,.03);b=vec3(1.,.08,.10);c=vec3(1.,.62,.55);}else if(K>3.5){a=vec3(.9,.45,.05);b=vec3(1.,.78,.25);c=vec3(1.,.98,.8);}
vec3 k=mix(a,b,smoothstep(.12,.50,v));k=mix(k,c,smoothstep(.50,.95,v));float al=smoothstep(.02,.42,v)*F;
vec2 g=(q-vec2(.5,.26))*vec2(2.,1.7);float br=exp(-dot(g,g)*4.2)*.26*F*(.85+.15*sin(t*9.+s*40.));br*=smoothstep(1.,.6,abs(q.x-.5)*2.)*smoothstep(0.,.12,q.y);
gl_FragColor=vec4(k*al+b*br,al*.72);}`,
VB=`attribute vec4 p;varying float a,z;uniform float t,D;void main(){z=p.z;float u=fract(p.y+t*(.022+.07*p.z*p.z));float x=fract(p.x+t*.011*(1.+p.z)+.022*sin(t*.7+p.w));
a=min(1.,u*5.)*min(1.,(1.-u)*4.)*(.35+.65*z)*(.65+.35*sin(t*7.+p.w));gl_Position=vec4(x*2.-1.,u*2.1-1.05,0.,1.);gl_PointSize=(1.6+6.5*z*z*z+1.4*z)*D;}`,
BRASA=`precision mediump float;varying float a,z;void main(){vec2 g=gl_PointCoord-.5;float r=length(g)*2.;float v=smoothstep(1.,.15,r);vec3 c=mix(vec3(1.,.28,.05),vec3(1.,.80,.36),v*z);gl_FragColor=vec4(c*v*a,0.);}`;
const foto=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
export function portadaViva(cv,im,ver){ let vivo=true,gl=null; const para=()=>{vivo=false;if(gl){const e=gl.getExtension('WEBGL_lose_context');e&&e.loseContext();gl=null}};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return para;
  try{ gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'}) }catch(e){} if(!gl)return para;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vivo=false;cv.classList.remove('gl1')});
  const pr=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error('portada '+gl.getShaderInfoLog(q));gl.attachShader(p,q)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('portada');const c={};return{p,u:n=>c[n]===undefined?c[n]=gl.getUniformLocation(p,n):c[n]}};
  const tex=(i,rep,alfa)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!alfa);const f=alfa?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,i);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x};
  let A,B,C,D,cu,pu,ru; try{ A=pr(V0,FONDO);B=pr(V0,CAPA);C=pr(VF,FUEGO);D=pr(VB,BRASA) }catch(e){para();return para}
  cu=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,cu);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const NB=130,b=new Float32Array(NB*4);for(let i=0;i<NB*4;i++)b[i]=Math.random()*(i%4===3?6.28:1);pu=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pu);gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);
  { const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n),R={};const h=(a,b,k)=>R[a+','+b+','+k]??(R[a+','+b+','+k]=Math.random()),s=t=>t*t*(3-2*t);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=0,w=0;for(const[k,p]of[[8,1],[16,.55],[32,.28]]){const a=i/n*k,b=j/n*k,ia=a|0,ib=b|0,u=s(a-ia),g=s(b-ib),m=(x,y)=>h(x%k,y%k,k);v+=p*((m(ia,ib)*(1-u)+m(ia+1,ib)*u)*(1-g)+(m(ia,ib+1)*(1-u)+m(ia+1,ib+1)*u)*g);w+=p}const q=Math.max(0,Math.min(255,((v/w-.5)*1.45+.5)*255));d.data.set([q,q,q,255],(j*n+i)*4)} x.putImageData(d,0,0); ru=tex(c,1) }
  let modo='',L=null,W=0,H=0,esc=1,m=[0,0,1,1],e=1,px=0,py=0,tx=0,ty=0; const base=()=>/_v/.test(im.currentSrc||im.src)?'v':'a';
  const trae=async()=>{ const k=base(); if(k===modo)return; modo=k; const r=(im.currentSrc||im.src).replace(/_([av])\.webp/,'_$1X.webp'); try{const[f,h]=await Promise.all([foto(r.replace('X','f')),foto(r.replace('X','h'))]);if(!vivo||modo!==k)return;if(L){gl.deleteTexture(L.f);gl.deleteTexture(L.h)}L={k,w:f.naturalWidth,h_:f.naturalHeight,f:tex(f),h:tex(h,0,1)};mide()}catch(e){} };
  const mide=()=>{ if(!gl)return; const d=Math.min(1.5,devicePixelRatio||1)*esc;W=innerWidth;H=innerHeight;cv.width=Math.max(1,W*d|0);cv.height=Math.max(1,H*d|0);gl.viewport(0,0,cv.width,cv.height); if(!L)return; const[a,b]=getComputedStyle(im).objectPosition.split(' ').map(z=>parseFloat(z)/100); e=Math.max(W/L.w,H/L.h_);const uw=W/(L.w*e),uh=H/(L.h_*e);m=[(1-uw)*a,(1-uh)*b,uw,uh] };
  addEventListener('resize',()=>{if(vivo){mide();setTimeout(()=>vivo&&trae(),60)}}); im.addEventListener('load',()=>vivo&&trae()); if(im.complete&&im.naturalWidth)trae();
  addEventListener('pointermove',v=>{if(v.pointerType==='mouse'){tx=v.clientX/innerWidth-.5;ty=v.clientY/innerHeight-.5}},{passive:true});
  let t0=0,len=0,nn=0; const cuadra=()=>{gl.bindBuffer(gl.ARRAY_BUFFER,cu);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)};
  const T0=performance.now(); const cuadro=t=>{ if(!vivo)return; requestAnimationFrame(cuadro); if(!L||t-t0<31||ver&&!ver())return; const dt=t-t0;t0=t; if(dt<400){len+=dt;if(++nn===40){if(len/nn>52&&esc>.55){esc*=.75;mide()}len=nn=0}}
    const s=(t-T0)/1000,z=1+.030*(.5-.5*Math.cos(s*.11)); px+=((tx||.35*Math.sin(s*.23))-px)*.05;py+=((ty||.25*Math.sin(s*.31))-py)*.05; const zz=1/(z*1.03),M=[m[0]+m[2]*(1-zz)/2,m[1]+m[3]*(1-zz)*.35,m[2]*zz,m[3]*zz],pf=[px*.007,py*.005],ph=[px*.018,py*.010],P=PUNTOS[L.k],asp=L.w/L.h_;
    gl.disable(gl.BLEND);cuadra(); gl.useProgram(A.p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,ru);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,L.f);gl.uniform1i(A.u('I'),0);gl.uniform1i(A.u('N'),1);gl.uniform4fv(A.u('M'),M);gl.uniform2fv(A.u('P'),pf);gl.uniform2fv(A.u('S'),P.sol);gl.uniform2fv(A.u('C'),P.pecho);gl.uniform1f(A.u('t'),s);gl.uniform1f(A.u('B'),asp);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const fuego=(ls,of)=>{gl.useProgram(C.p);gl.uniform1i(C.u('N'),1);gl.uniform1f(C.u('t'),s);for(const[x,y,a,h,k,f,se]of ls){const cx=((x-of[0]-M[0])/M[2])*2-1,cy=1-((y-of[1]-M[1])/M[3])*2,hh=h/M[3],ww=a/M[2]/asp;if(cx+ww<-1||cx-ww>1)continue;gl.uniform4f(C.u('R'),cx,cy+hh*.86,ww,hh);gl.uniform1f(C.u('s'),se);gl.uniform1f(C.u('K'),k);gl.uniform1f(C.u('F'),f);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}};
    fuego(P.atras,pf);
    gl.useProgram(B.p);gl.bindTexture(gl.TEXTURE_2D,L.h);gl.uniform1i(B.u('I'),0);gl.uniform4fv(B.u('M'),M);gl.uniform2fv(B.u('P'),ph);gl.uniform1f(B.u('t'),s);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    fuego(P.frente,ph);
    gl.useProgram(D.p);gl.bindBuffer(gl.ARRAY_BUFFER,pu);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.uniform1f(D.u('t'),s);gl.uniform1f(D.u('D'),cv.height/H);gl.drawArrays(gl.POINTS,0,NB);
    cv.classList.add('gl1') }; requestAnimationFrame(cuadro); return para }
