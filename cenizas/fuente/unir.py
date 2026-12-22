import re,os
os.chdir('/home/claude/demo/g16')
s=open('main.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:80]; s=s.replace(a,b,n)
s=re.sub(r'x>240',r'x>257',s); r("a[0]>240","a[0]>257"); s=s.replace("q[0]>240","q[0]>257")
r("new T.OrthographicCamera(-8,8,5,-5,1,80)","new T.OrthographicCamera(-8,8,5,-5,-30,80)"); r("return 1.+79.*texture(tD,p).r;","return -30.+110.*texture(tD,p).r;")
r("[-20,60,-60,-41.0]","[-20,5.6,-60,-41.0],[8.4,60,-60,-41.0]")
r("const matFondo=(tx,interior,ag)=>","const DZ={value:0}; const matFondo=(tx,interior,ag,corte)=>")
r("transparent:!!interior,uniforms","transparent:!!(interior||corte),uniforms"); r("tg:P.uniforms.tg}","tg:P.uniforms.tg,dz:DZ}")
r("uniform float f,z0,ag,t;uniform vec3 tg;","uniform float f,z0,ag,t,dz;uniform vec3 tg;")
r("vec3 prof(vec4 c){float z=z0+","vec3 prof(vec4 c){float z=dz+z0+")
r("o0=vec4(c,${interior?'f':'1.'});o1=vec4(prof(texture(d,q)),${interior?'step(.5,f)':'1.'});}`","float al=1.;${corte?`{float zd=zv(texture(d,q))-34.;al=step(tg.y+sm.y*${SE.toFixed(6)}+zd*${CE.toFixed(6)},9.85);}`:''}o0=vec4(c,${interior?'f':'al'});o1=vec4(prof(texture(d,q)),${interior?'step(.5,f)':'al'});}`")
r("n>=22&&n<28?-1.1:n>=18&&n<22?-.30:0)","n>=22&&n<28?-1.1:n>=18&&n<22?-.30:0,[18,37,39,40,22,38].includes(n))")
r("lam(21,R0(8,1));","lam(21,R0(8,1));lam(35,R0(9,0));lam(36,R0(9,1));lam(37,R0(7,-1));lam(39,R0(6,0));lam(40,R0(6,-1));lam(38,R0(10,-1));")
r("m.int=int;","m.int=int;m.zo=n>=18&&n<22||n>=35&&n!==38?3:n>=22&&n<=34||n===38?4:n===14||n===15?1:n===16||n===17?2:0;")
i=s.index("const lejos=m=>")
s=s[:i]+'''// ---------- mundo continuo: cada zona guarda sus propias coordenadas; al cruzar una puerta se pasa de unas a otras sin que se note
const zonaDe=x=>x>257?4:x>170?3:x>110?2:x>60?1:0;
const PASOS=[{a:0,b:3,ax:7,ay:-42.4,bx:190.1,by:8.9},{a:3,b:4,ax:247.1,ay:-9.4,bx:271.1,by:8.9}]; // a queda al norte de la muralla, b al sur
let VEC=null; // zona vecina a la vista: cuanto se le suma a una posicion de esta zona para tenerla en la otra
function vecina(){ const z=zonaDe(yo.x); VEC=null; let md=1e9; for(const p of PASOS){ const d=p.a===z?1:p.b===z?-1:0; if(!d)continue; const gx=d>0?p.ax:p.bx,gy=d>0?p.ay:p.by,dx=Math.abs(yo.x-gx),dy=Math.abs(yo.y-gy); if(dy>21||(z?dx>26:dx>50))continue; if(dx+dy<md){md=dx+dy;VEC={z:d>0?p.b:p.a,x:(p.bx-p.ax)*d,y:(p.by-p.ay)*d,sur:d>0}} } if(VEC){VEC.sy=VEC.y*SE;VEC.dz=-VEC.y*CE} }
function cruza(){ const z=zonaDe(yo.x); for(const p of PASOS){ const va=p.a===z&&Math.abs(yo.x-p.ax)<1.6&&yo.y<p.ay,vu=p.b===z&&Math.abs(yo.x-p.bx)<1.6&&yo.y>p.by+.2; if(!va&&!vu)continue; const d=va?1:-1,dx=(p.bx-p.ax)*d,dy=(p.by-p.ay)*d; yo.x+=dx;yo.y+=dy;foco.x+=dx;foco.y+=dy*SE;P.uniforms.cc.value.x+=dx;P.uniforms.cc.value.y+=dy*SE; if(yo.g)yo.g.position.set(yo.x,yo.y,.05); CO.suelto();CO.corre(dx,dy);puerta=null;vecina();return } }
'''+s[i:]
r("const lejos=m=>{const c=P.uniforms.cc.value,r=m.r;return Math.max(r[0]-c.x-cam.right,c.x-cam.right-r[2],r[1]-c.y-cam.top,c.y-cam.top-r[3])};",
"const lejos=m=>{const c=P.uniforms.cc.value,r=m.r,v=VEC&&m.zo===VEC.z,x=c.x+(v?VEC.x:0),y=c.y+(v?VEC.sy:0);return Math.max(r[0]-x-cam.right,x-cam.right-r[2],r[1]-y-cam.top,y-cam.top-r[3])};")
r("  vecinos(dt); CO.avanzaCombate(dt);","  if(!viajando)cruza(); vecina(); if(zonaDe(yo.x)===3||VEC&&VEC.z===3)CO.traeMonstruos(3);\n  vecinos(dt); CO.avanzaCombate(dt);")
r("sort((a,b)=>Math.hypot(a.x-yo.x,a.y-yo.y)-Math.hypot(b.x-yo.x,b.y-yo.y)); for(let i=0;i<6;i++)T6[i]?U.pj.value[i].set(T6[i].x,T6[i].y,.05,1)","sort((a,b)=>cercaDe(a)-cercaDe(b)); for(let i=0;i<6;i++)T6[i]?U.pj.value[i].set(T6[i].x-(VEC&&zonaDe(T6[i].x)===VEC.z?VEC.x:0),T6[i].y-(VEC&&zonaDe(T6[i].x)===VEC.z?VEC.y:0),.05,1)")
r("function paso(dt){","const cercaDe=q=>{const v=VEC&&zonaDe(q.x)===VEC.z;return Math.hypot(q.x-(v?VEC.x:0)-yo.x,q.y-(v?VEC.y:0)-yo.y)};\nfunction paso(dt){")
r("v=Math.abs(sx-cx)<cam.right+1.6&&Math.abs(sy-cy)<cam.top+2.2;","vz=VEC&&zonaDe(p.x)===VEC.z,v=Math.abs(sx-cx-(vz?VEC.x:0))<cam.right+1.6&&Math.abs(sy-cy-(vz?VEC.sy:0))<cam.top+2.2;")
r("const [sx,sy]=pant(p.x,p.y,2.42),v=p.g.visible&&","const [sx,sy]=pant(p.x,p.y,2.42),v=p.g.visible&&zonaDe(p.x)===zonaDe(yo.x)&&")
a=s.index("{x:7,y:-40.4,t:'Salir al bosque'"); b=s.index("{x:pu.reja[0]"); s=s[:a]+s[b:]
a=s.index("function camara(dt){"); b=s.index("const s=dt?1-Math.exp",a)
s=s[:a]+'''const sua=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function camara(dt){ const hw=cam.right,hh=cam.top,W_=META.WM,H_=META.HM,z=zonaDe(yo.x),[a,b]=pant(yo.x,yo.y,.9);
  let x0=-W_/2,x1=W_*1.5,y0=-H_*2.5,y1=H_/2; if(z===1){x0=W_*2.5;x1=W_*3.5;y0=-H_*1.5}else if(z===2){x0=W_*4.5;x1=W_*5.5;y0=-H_*1.5}
  else if(z===0){y0-=9*sua(5.5,1.5,Math.abs(yo.x-7))*sua(-33,-39,yo.y)}
  else if(z===3){const e=sua(-10.5,-5.5,yo.y);x0=W_*6.5;x1=W_*(8.5+(yo.x>236?1:e));y0=-H_*1.5;y1+=9*sua(5.5,1.5,Math.abs(yo.x-190.1))*sua(-1,5,yo.y)}
  else{x0=W_*9.5;x1=W_*11.5;y1+=9*sua(5.5,1.5,Math.abs(yo.x-271.1))*sua(-1,5,yo.y);y0=-H_*2.5}
  const tx=x1-x0<hw*2?(x0+x1)/2:Math.max(x0+hw,Math.min(x1-hw,a)),ty=Math.max(y0+hh,Math.min(y1-hh,b+.3)); '''+s[b:]
r("for(const m of FS.children)if(!m.int)m.visible=m.est===2&&m.r[0]<cx+hw&&m.r[2]>cx-hw&&m.r[1]<cy+hh&&m.r[3]>cy-hh; R.setRenderTarget(rf);R.render(FS,cam);",
"""const zy=zonaDe(yo.x),cv_=A.cc.value,ints=FS.children.filter(m=>m.int&&m.visible); // primero la zona del norte y encima la del sur, que trae la muralla por fuera
  const capaZ=(z,v)=>{const ox=v?VEC.x:0,oy=v?VEC.sy:0;cv_.set(cx+ox,cy+oy);DZ.value=v?VEC.dz:0;for(const m of FS.children)m.visible=m.zo===z&&(m.int?ints.includes(m):m.est===2&&m.r[0]<cx+ox+hw&&m.r[2]>cx+ox-hw&&m.r[1]<cy+oy+hh&&m.r[3]>cy+oy-hh);R.render(FS,cam)};
  R.setRenderTarget(rf); if(VEC&&!VEC.sur)capaZ(VEC.z,1); capaZ(zy,0); if(VEC&&VEC.sur)capaZ(VEC.z,1); cv_.set(cx,cy);DZ.value=0; for(const m of ints)m.visible=true;""")
r("for(const g of GLOW){const w=","const vx=VEC?VEC.x:0,vy=VEC?VEC.sy:0; for(const g0 of GLOW){const es=VEC&&zonaDe(g0.x)===VEC.z,g=es?{...g0,x:g0.x-vx,y:g0.y-vy}:g0;const w=")
r("LU.sort((u,v)=>Math.hypot(u.p.x-yo.x,u.p.y-yo.y)-Math.hypot(v.p.x-yo.x,v.p.y-yo.y));","LU.sort((u,v)=>cercaDe(u.p)-cercaDe(v.p));")
r("R.clear();R.render(S,cam);R.setRenderTarget(null);R.render(PS,PC);R.render(chS,cam); }","R.clear();R.render(S,cam); const mv=d=>{cam.position.x+=VEC.x*d;cam.position.y+=VEC.y*d;cam.updateMatrixWorld()}; if(VEC){mv(1);R.render(S,cam);mv(-1)} R.setRenderTarget(null);R.render(PS,PC);R.render(chS,cam); if(VEC){mv(1);R.render(chS,cam);mv(-1)} }")
r("function pinta(ms){ luci.visible=yo.x>170&&yo.x<240;","function pinta(ms){ luci.visible=zonaDe(yo.x)===3||!!(VEC&&VEC.z===3);")
r("window.G={muros,pant,","window.G={PASOS,zonaDe,get VEC(){return VEC},cruza,muros,pant,")
r("const NE=Q.get('estilo')==='nuevo'; // estilo de personajes en prueba","const NE=1;")
c=open('combate.js').read()
c=c.replace("p.x>240","p.x>257"); 
q="export const estaMuerto="; assert q in c
c=c.replace(q,"export const corre=(dx,dy)=>{for(const o of NUM){o.x+=dx;o.y+=dy}for(const l of luz){l.x+=dx;l.y+=dy*.75471}};\n"+q,1)
assert "const sala3=(x,f)=>f<7&&" in c
c=c.replace("const sala3=(x,f)=>f<7&&","const sala3=(x,f)=>x>56?(f>17.5&&x>67&&x<75?'Puerta de Puerto Bruma':'Camino a Puerto Bruma'):f<7&&",1)
open('main.js','w').write(s); open('combate.js','w').write(c); print('ok')
