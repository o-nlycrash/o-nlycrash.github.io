/* Suelo de chunk: UNA malla por chunk. Material estandar (recibe luz y sombras reales) con el color del suelo calculado en el shader
   a partir de una textura de datos (id de suelo, con aro de 1 casilla).
   - Bordes entre suelos "levantados" (adoquin, piedra, tablas) y el resto: bordillo pintado (linea oscura + labio claro + sombra de contacto).
   - Bordes entre suelos naturales: mezcla estrecha con borde de pincel (ruido), sin manchas difusas.
   - Agua animada con orilla suave, espuma y tierra mojada; hielo; flores pintadas en la hierba; texturas sin repeticion visible. */
(function () {
  const T = THREE;
  const VS_DECL = `varying vec3 vWp;\n`;
  const FS_DECL = `precision highp sampler2D;
uniform sampler2D uData,t0,t1,t2,t3,t4,t5,t6,t7;
uniform vec2 uOrg; uniform float uT,uTile;
varying vec3 vWp;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 s2l(vec3 c){return c*c;}
vec3 gEm=vec3(0.);
vec3 lavaCol(vec2 w,float crust){
  float n=vn(w*.22+vec2(uT*.015,-uT*.01)), n2=vn(w*.7+vec2(-uT*.03,uT*.02));
  float veins=1.-smoothstep(.0,.14,abs(vn(w*.55+vec2(uT*.02,0.)+n*2.)-.5));
  vec3 c=mix(vec3(.62,.10,.02),vec3(.95,.36,.04),n*.6+n2*.4);
  c=mix(c,vec3(1.,.62,.12),veins*.5);
  float cr=smoothstep(.5,.85,vn(w*.9+n*3.))*.8;      // placas de corteza oscura flotando
  c=mix(c,vec3(.10,.045,.035),max(cr,crust));
  gEm=c*(1.-max(cr,crust)*.95)*.55;
  return s2l(c)*.8;
}
vec3 waterCol(vec2 w){
  float n=vn(w*.18+vec2(uT*.02,0.)), n2=vn(w*.5-vec2(0.,uT*.03));
  vec3 c=mix(vec3(.10,.34,.58),vec3(.22,.58,.80),n*.7+n2*.3);
  float r=sin(w.x*2.9+uT*1.3+vn(w*.45)*6.)*sin(w.y*2.5-uT*1.1+vn(w*.55+9.)*6.);
  c+=vec3(.55,.75,.85)*smoothstep(.62,.98,r)*.32;
  float r2=sin((w.x+w.y)*1.6+uT*.8+vn(w*.3)*5.);
  c+=vec3(.2,.3,.35)*smoothstep(.8,1.,r2)*.18;
  return s2l(c)*1.25;
}
vec3 iceCol(vec2 w){
  vec3 c=mix(vec3(.62,.82,.93),vec3(.88,.96,1.),vn(w*.25));
  float s=smoothstep(.9,1.,vn(w*vec2(1.7,.45)+3.))+smoothstep(.92,1.,vn(w*vec2(.5,1.9)+7.));
  c=mix(c,vec3(1.),clamp(s,0.,1.)*.55); c+=vec3(.12)*smoothstep(.8,1.,vn(w*3.+uT*.2))*.5;
  return s2l(c);
}
/* dos muestras rotadas y mezcladas por ruido: rompe la repeticion del patron */
vec3 nat(sampler2D T_,vec2 w,float s,vec2 dx,vec2 dy,float k){
  mat2 R=mat2(.8,.6,-.6,.8);
  vec3 a=textureGrad(T_,w/s,dx/s,dy/s).rgb;
  vec3 b=textureGrad(T_,R*w/(s*1.31)+vec2(.37,.71),R*dx/(s*1.31),R*dy/(s*1.31)).rgb;
  float m=smoothstep(.25,.75,vn(w*.11+3.));
  vec3 c=mix(a,b,m); vec3 mu=textureLod(T_,vec2(.5),9.).rgb;
  return (mu+(c-mu)*k)*1.06;
}
vec3 gcol(int id,vec2 w,vec2 dx,vec2 dy){
  if(id==0){return nat(t0,w,4.6,dx,dy,.5);}
  if(id==1){return nat(t1,w,5.2,dx,dy,.75);}
  if(id==2){return textureGrad(t2,w/5.,dx/5.,dy/5.).rgb;}
  if(id==3){return textureGrad(t3,w/3.4,dx/3.4,dy/3.4).rgb;}
  if(id==4){return nat(t4,w,6.,dx,dy,.8);}
  if(id==5){return nat(t5,w,6.,dx,dy,.8);}
  if(id==6){return nat(t6,w,5.,dx,dy,.7);}
  if(id==10){vec3 b=nat(t3,w,6.,dx,dy,.3)*vec3(.9,.94,1.04); float m=vn(w*.35)*.55+vn(w*1.3)*.3+vn(w*5.)*.15; b*=.68+.62*m; float cr=1.-smoothstep(.0,.04,abs(vn(w*.5+3.)-.5)); return b*(1.-.32*cr);}
  if(id==11){vec3 b=nat(t3,w,6.,dx,dy,.3)*vec3(.38,.33,.33); float m=vn(w*.4)*.6+vn(w*1.7)*.3+vn(w*6.)*.1; b*=.65+.7*m; float cr=1.-smoothstep(.0,.04,abs(vn(w*.5+9.)-.5)); return b*(1.-.3*cr);}
  if(id==16){return nat(t3,w,6.,dx,dy,.3)*vec3(.15,.14,.17);}
  if(id==13){vec3 j=nat(t0,w,4.2,dx,dy,.42)*vec3(.55,.80,.60); float lf=vn(w*1.6); j*=.78+.4*lf; return mix(j,vec3(.10,.17,.07),smoothstep(.7,.95,vn(w*.5+7.))*.5);}
  if(id==14){ // losas de piedra clara (deposito / banco): ajedrezado suave, juntas, grietas
    vec2 c=floor(w), f=fract(w); float ck=mod(c.x+c.y,2.), hs=h21(c+3.7);
    vec3 b=mix(vec3(.68,.66,.63),vec3(.58,.57,.55),ck)*(.9+.16*hs)*(.86+.28*vn(w*2.6)+.0);
    float j=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); b*=mix(.5,1.,smoothstep(.0,.05,j)); b=mix(b,b*1.12+vec3(.03),smoothstep(.05,.1,j)*(1.-smoothstep(.1,.16,j))*.5);
    float cr=1.-smoothstep(.0,.03,abs(vn(w*1.3+hs*9.)-.5)); b*=1.-.22*cr*step(.55,hs);
    return s2l(b);}
  if(id==15){ // suelo del templo: rombos azules y blancos con filete
    vec2 q=vec2(w.x+w.y,w.x-w.y)*.5; vec2 c=floor(q), f=fract(q); float ck=mod(c.x+c.y,2.);
    vec3 bl=vec3(.30,.46,.76), wh=vec3(.88,.90,.94); vec3 b=mix(wh,bl,ck);
    float inn=max(abs(f.x-.5),abs(f.y-.5)); b=mix(b,mix(bl,wh,ck)*.95,smoothstep(.30,.26,inn)*(1.-smoothstep(.2,.16,inn))*.7);
    float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); b=mix(vec3(.16,.22,.40),b,smoothstep(.0,.05,e));
    b*=.92+.14*vn(w*3.1); return s2l(b);}
  if(id==7){return waterCol(w);}
  if(id==8){return iceCol(w);}
  return textureGrad(t7,w/4.,dx/4.,dy/4.).rgb;
}
float hgt(int id){ if(id==15)return 3.4; if(id==14)return 3.3; if(id==9)return 3.5; if(id==3)return 3.2; if(id==2)return 3.; if(id==1)return 1.8; if(id==6)return 1.; if(id==4)return 1.5; if(id==8)return 1.2; return 2.; }
bool urb(int id){return id==2||id==3||id==9||id==14||id==15;}
int idAt(ivec2 c){ return int(texelFetch(uData,clamp(c,ivec2(0),ivec2(33)),0).r*255.+.5); }
`;
  const FS_MAP = `{
  vec2 wp=vWp.xz, dx=dFdx(wp), dy=dFdy(wp);
  vec2 wq=wp; if(uTile>.5){wq=wp+h21(floor(wp))*53.;}
  vec2 q0=wp-uOrg;
  // ---- A) celdas con deformacion minima: suelos urbanos (adoquin, piedra, tablas) con bordes rectos y bordillo
  vec2 qa=q0+(vec2(vn(wp*1.3),vn(wp*1.3+17.))-.5)*.06;
  ivec2 c=ivec2(floor(qa))+1; vec2 f=qa-floor(qa), u=f-.5;
  int sxv=u.x>0.?1:-1, syv=u.y>0.?1:-1;
  int a=idAt(c), ix=idAt(c+ivec2(sxv,0)), iy=idAt(c+ivec2(0,syv)), idg=idAt(c+ivec2(sxv,syv));
  bool Ua=urb(a);
  // clase: id urbano o -1 (natural/agua)
  int ca=Ua?a:-1, cx=urb(ix)?ix:-1, cy=urb(iy)?iy:-1, cg=urb(idg)?idg:-1;
  float dxe=.5-abs(u.x), dye=.5-abs(u.y);
  float d=9.; int nb=ca;
  if(cx!=ca){d=dxe;nb=cx;}
  if(cy!=ca&&dye<d){d=dye;nb=cy;}
  if(cg!=ca&&cx==ca&&cy==ca){float dc=length(vec2(dxe,dye)); if(dc<d){d=dc;nb=cg;}}
  // ---- B) campo natural: mezcla bilineal con corte nitido (bordes redondeados, sin escalones ni manchas)
  vec2 qb=q0+(vec2(vn(wp*.33),vn(wp*.33+17.))-.5)*.8+(vec2(vn(wp*1.1+5.),vn(wp*1.1+11.))-.5)*.5;
  vec2 gq=qb-.5; ivec2 gb=ivec2(floor(gq))+1; vec2 gf=gq-floor(gq);
  int k0=idAt(gb),k1=idAt(gb+ivec2(1,0)),k2=idAt(gb+ivec2(0,1)),k3=idAt(gb+ivec2(1,1));
  float wl=mix(mix(k0==7?1.:0.,k1==7?1.:0.,gf.x),mix(k2==7?1.:0.,k3==7?1.:0.,gf.x),gf.y);
  float wm=smoothstep(.42,.58,wl+(vn(wp*1.7)-.5)*.34+(vn(wp*.6+4.)-.5)*.2);
  float ll=mix(mix(k0==12?1.:0.,k1==12?1.:0.,gf.x),mix(k2==12?1.:0.,k3==12?1.:0.,gf.x),gf.y);
  float lm=smoothstep(.42,.58,ll+(vn(wp*1.9+9.)-.5)*.3+(vn(wp*.7+2.)-.5)*.2);
  // esquinas urbanas o de agua -> el suelo natural de al lado
  int fb=0; if(!urb(k0)&&k0!=7&&k0!=12)fb=k0; else if(!urb(k1)&&k1!=7&&k1!=12)fb=k1; else if(!urb(k2)&&k2!=7&&k2!=12)fb=k2; else if(!urb(k3)&&k3!=7&&k3!=12)fb=k3;
  if(urb(k0)||k0==7||k0==12)k0=fb; if(urb(k1)||k1==7||k1==12)k1=fb; if(urb(k2)||k2==7||k2==12)k2=fb; if(urb(k3)||k3==7||k3==12)k3=fb;
  float W0=(1.-gf.x)*(1.-gf.y),W1=gf.x*(1.-gf.y),W2=(1.-gf.x)*gf.y,W3=gf.x*gf.y;
  float S0=W0+(k1==k0?W1:0.)+(k2==k0?W2:0.)+(k3==k0?W3:0.);
  float S1=W1+(k0==k1?W0:0.)+(k2==k1?W2:0.)+(k3==k1?W3:0.);
  float S2=W2+(k0==k2?W0:0.)+(k1==k2?W1:0.)+(k3==k2?W3:0.);
  float S3=W3+(k0==k3?W0:0.)+(k1==k3?W1:0.)+(k2==k3?W2:0.);
  int i1=k0; float s1=S0;
  if(S1>s1){s1=S1;i1=k1;} if(S2>s1){s1=S2;i1=k2;} if(S3>s1){s1=S3;i1=k3;}
  int i2=i1; float s2=0.;
  if(k0!=i1&&S0>s2){s2=S0;i2=k0;} if(k1!=i1&&S1>s2){s2=S1;i2=k1;} if(k2!=i1&&S2>s2){s2=S2;i2=k2;} if(k3!=i1&&S3>s2){s2=S3;i2=k3;}
  float edge=s1-s2+(vn(wp*4.3)-.5)*.1+(vn(wp*10.)-.5)*.04;
  vec3 col;
  if(Ua){ col=gcol(a,wq,dx,dy); }
  else{
    col=gcol(i1,wq,dx,dy);
    if(s2>.001){ vec3 oc=gcol(i2,wq,dx,dy); col=mix(oc,col,.5+.5*smoothstep(-.02,.13,edge)); }
    if(i1==1||i2==1){ float rim=1.-smoothstep(.0,.3,edge); if(s2>.001)col*=1.-.16*rim; }   // camino de tierra: borde algo mas oscuro
  }
  // bordillo pintado entre suelo urbano y el resto
  if(d<.5){
    float dd=d+(vn(wp*4.3)-.5)*.02;
    float ha=Ua?hgt(a):0., hb=urb(nb)?hgt(nb):0.;
    if(Ua&&ha>=hb){   // lado levantado: linea oscura + labio iluminado
      float lip=smoothstep(.025,.05,dd)*(1.-smoothstep(.08,.13,dd));
      col*=mix(.4,1.,smoothstep(.0,.03,dd));
      col=mix(col,col*1.45+vec3(.04),lip*.6);
    } else {          // lado bajo: sombra de contacto del bordillo
      col*=mix(.42,1.,smoothstep(.0,.3,dd));
      col*=mix(.5,1.,smoothstep(.0,.025,dd));
    }
  }
  // flores pintadas en la hierba (racimos de 3 motas)
  if(!Ua&&i1==0&&wm<.2){
    vec2 cs=wp/.9; vec2 ci=floor(cs); float hh=h21(ci*1.7+3.1);
    if(hh<.13){
      vec2 o=vec2(h21(ci+7.3),h21(ci+1.9))*.6+.2; float k=hh/.13;
      vec3 fc=k<.25?vec3(1.,.97,.85):(k<.5?vec3(1.,.82,.25):(k<.75?vec3(.98,.5,.62):vec3(.62,.74,1.)));
      float fm=0.;
      for(int n=0;n<3;n++){ vec2 oo=o+(vec2(h21(ci+float(n)*3.7),h21(ci+float(n)*5.3+2.))-.5)*.22; float dist=length(fract(cs)-oo)*.9; fm=max(fm,smoothstep(.045,.026,dist)); }
      col=mix(col,s2l(fc),fm*.95);
    }
  }
  if(!Ua&&i1==11&&lm<.5){ float ck=1.-smoothstep(.0,.035,abs(vn(wp*.42+5.)-.5)); float ck2=1.-smoothstep(.0,.03,abs(vn(wp*.9+1.)-.5)); float cr=max(ck*.9,ck2*.5)*smoothstep(.45,.7,vn(wp*.12+3.)); col=mix(col,s2l(vec3(1.,.5,.1)),cr*.8); gEm+=vec3(1.,.38,.06)*cr*.55; }
  if(uTile>.5){ vec2 ci=floor(wp),ff=fract(wp); col*=.86+.28*h21(ci+5.1); float e=min(min(ff.x,1.-ff.x),min(ff.y,1.-ff.y)); col*=mix(.8,1.,smoothstep(.0,.07,e)); }
  col*=.9+.2*vn(wp*.07);                                   // variacion de gran escala
  // agua + orilla
  if(wm>.001){
    vec3 wc=waterCol(wp);
    float shallow=smoothstep(.0,.55,wm)*(1.-smoothstep(.55,1.,wm));
    wc=mix(wc,wc*1.25+vec3(.03,.07,.06),shallow*.5);
    float shore=smoothstep(.04,.45,wm)*(1.-smoothstep(.55,.95,wm));
    col=mix(col,col*.78,shore*.6);
    col=mix(col,wc,wm);
    col=mix(col,vec3(.92,.97,1.),shore*(.30+.18*sin(uT*1.6+wp.x*1.7+wp.y*1.3)));
  }
  if(lm>.001){
    float crust=1.-smoothstep(.0,.42,lm);                       // borde enfriado alrededor de la lava
    float glowb=smoothstep(.0,.5,lm)*(1.-smoothstep(.5,1.,lm));
    vec3 lc=lavaCol(wp,crust*.85);
    col=mix(col*.8,lc,smoothstep(.0,.35,lm));
    gEm*=smoothstep(.05,.5,lm); gEm+=vec3(1.,.4,.05)*glowb*.35;
  }
  col*=.94+.1*vn(wp*.035+vec2(uT*.015,uT*.008));          // sombra de nubes
  diffuseColor.rgb=col;
}`;

  MUNDO.groundMaterial = (TEX, shared) => {
    const u = { uData: { value: null }, uOrg: { value: new T.Vector2() }, uT: shared.uT, uTile: { value: new URLSearchParams(location.search).get('px') ? 1 : 0 } };
    TEX.forEach((t, i) => u['t' + i] = { value: t });
    const m = new T.MeshStandardMaterial({ roughness: .96, metalness: 0 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('void main() {', VS_DECL + 'void main() {')
        .replace('#include <project_vertex>', '#include <project_vertex>\n vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', FS_DECL + 'void main() {')
        .replace('#include <map_fragment>', FS_MAP)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=gEm;');
    };
    m.customProgramCacheKey = () => 'mundoground7';
    m.uniforms = u;
    return m;
  };
})();
