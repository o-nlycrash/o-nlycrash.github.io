/* Suelo de chunk: UNA malla por chunk con un shader que lee una textura de datos (id de suelo + variacion por casilla, con aro de 1 casilla).
   Mezcla suave entre biomas, bordes organicos por ruido, agua animada con espuma en la orilla, hielo, niebla y sombras de nubes. */
(function () {
  const T = THREE;
  const VS = `varying vec3 vW; varying float vD;
void main(){ vec4 wp=modelMatrix*vec4(position,1.); vW=wp.xyz; vec4 mv=viewMatrix*wp; vD=length(mv.xyz); gl_Position=projectionMatrix*mv; }`;
  const FS = `precision highp float; precision highp sampler2D;
uniform sampler2D uData,t0,t1,t2,t3,t4,t5,t6,t7;
uniform vec2 uOrg; uniform float uT; uniform vec3 uFogC; uniform vec2 uFogR; uniform vec3 uLight;
varying vec3 vW; varying float vD;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 s2l(vec3 c){return c*c;}
vec3 waterCol(vec2 w){
  float n=vn(w*.18+vec2(uT*.02,0.)), n2=vn(w*.5-vec2(0.,uT*.03));
  vec3 c=mix(vec3(.10,.34,.58),vec3(.22,.58,.80),n*.7+n2*.3);
  float r=sin(w.x*2.9+uT*1.3+vn(w*.45)*6.)*sin(w.y*2.5-uT*1.1+vn(w*.55+9.)*6.);
  c+=vec3(.55,.75,.85)*smoothstep(.62,.98,r)*.32;
  float r2=sin((w.x+w.y)*1.6+uT*.8+vn(w*.3)*5.);
  c+=vec3(.2,.3,.35)*smoothstep(.8,1.,r2)*.18;
  return s2l(c);
}
vec3 iceCol(vec2 w){
  vec3 c=mix(vec3(.62,.82,.93),vec3(.88,.96,1.),vn(w*.25));
  float s=smoothstep(.9,1.,vn(w*vec2(1.7,.45)+3.))+smoothstep(.92,1.,vn(w*vec2(.5,1.9)+7.));
  c=mix(c,vec3(1.),clamp(s,0.,1.)*.55); c+=vec3(.12)*smoothstep(.8,1.,vn(w*3.+uT*.2))*.5;
  return s2l(c);
}
vec3 gcol(int id,vec2 w,vec2 dx,vec2 dy){
  if(id==0){return textureGrad(t0,w/4.5,dx/4.5,dy/4.5).rgb;}
  if(id==1){return textureGrad(t1,w/5.,dx/5.,dy/5.).rgb;}
  if(id==2){return textureGrad(t2,w/5.,dx/5.,dy/5.).rgb;}
  if(id==3){return textureGrad(t3,w/3.4,dx/3.4,dy/3.4).rgb;}
  if(id==4){return textureGrad(t4,w/6.,dx/6.,dy/6.).rgb;}
  if(id==5){return textureGrad(t5,w/6.,dx/6.,dy/6.).rgb;}
  if(id==6){return textureGrad(t6,w/5.,dx/5.,dy/5.).rgb;}
  if(id==7){return waterCol(w);}
  if(id==8){return iceCol(w);}
  return textureGrad(t7,w/4.,dx/4.,dy/4.).rgb;
}
void main(){
  vec2 wp=vW.xz, dx=dFdx(wp), dy=dFdy(wp);
  vec2 q=(wp-uOrg)+(vec2(vn(wp*.33),vn(wp*.33+17.))-.5)*.95+(vec2(vn(wp*1.1+5.),vn(wp*1.1+11.))-.5)*.6;
  vec2 g=q+.5;                         // indice en la textura de datos (aro de 1 casilla: tile -1 -> 0)
  vec2 fl=fract(g);
  ivec2 b=ivec2(floor(g)); vec2 fw=smoothstep(.32,.68,fract(g));
  ivec2 lo=ivec2(0), hi=ivec2(33);
  vec4 d00=texelFetch(uData,clamp(b,lo,hi),0), d10=texelFetch(uData,clamp(b+ivec2(1,0),lo,hi),0);
  vec4 d01=texelFetch(uData,clamp(b+ivec2(0,1),lo,hi),0), d11=texelFetch(uData,clamp(b+ivec2(1,1),lo,hi),0);
  int i00=int(d00.r*255.+.5), i10=int(d10.r*255.+.5), i01=int(d01.r*255.+.5), i11=int(d11.r*255.+.5);
  vec3 col; float ww=0.;
  bool a00=i00==7,a10=i10==7,a01=i01==7,a11=i11==7;
  if(i00==i10&&i00==i01&&i00==i11){ col=gcol(i00,wp,dx,dy); ww=a00?1.:0.; }
  else{
    // el agua se separa del resto: mascara continua (bilineal lineal + ruido) para una orilla suave, no escalonada
    int L=!a00?i00:(!a10?i10:(!a01?i01:i11));
    bool anyW=a00||a10||a01||a11, allW=a00&&a10&&a01&&a11;
    int j00=a00?L:i00,j10=a10?L:i10,j01=a01?L:i01,j11=a11?L:i11;
    if(allW){ col=waterCol(wp); ww=1.; }
    else{
      vec3 c00=gcol(j00,wp,dx,dy),c10=(j10==j00)?c00:gcol(j10,wp,dx,dy),c01=(j01==j00)?c00:gcol(j01,wp,dx,dy),c11=(j11==j00)?c00:gcol(j11,wp,dx,dy);
      col=mix(mix(c00,c10,fw.x),mix(c01,c11,fw.x),fw.y);
      if(anyW){
        float wl=mix(mix(a00?1.:0.,a10?1.:0.,fl.x),mix(a01?1.:0.,a11?1.:0.,fl.x),fl.y);
        float m=smoothstep(.40,.60,wl+(vn(wp*1.7)-.5)*.34+(vn(wp*.6+4.)-.5)*.2);
        col=mix(col,waterCol(wp),m); ww=m;
      }
    }
  }
  float v=mix(mix(d00.g,d10.g,fl.x),mix(d01.g,d11.g,fl.x),fl.y)*255./9.;
  col*=.9+.2*v;
  col*=.88+.26*vn(wp*.07);                                // variacion de gran escala (rompe el patron repetido)
  // orilla: espuma y tierra humeda
  float shore=smoothstep(.04,.45,ww)*(1.-smoothstep(.55,.95,ww));
  col=mix(col,col*.78,shore*.6);
  col=mix(col,vec3(.92,.97,1.),shore*(.30+.18*sin(uT*1.6+wp.x*1.7+wp.y*1.3)));
  col*=.93+.12*vn(wp*.035+vec2(uT*.015,uT*.008));          // sombra de nubes
  col*=uLight;
  float f=smoothstep(uFogR.x,uFogR.y,vD); col=mix(col,s2l(uFogC),f);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

  MUNDO.groundMaterial = (TEX, shared) => {
    const u = {
      uData: { value: null }, uOrg: { value: new T.Vector2() },
      uT: shared.uT, uFogC: shared.uFogC, uFogR: shared.uFogR, uLight: shared.uLight
    };
    TEX.forEach((t, i) => u['t' + i] = { value: t });
    return new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS });
  };
})();
