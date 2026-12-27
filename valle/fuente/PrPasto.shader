Shader "Pradera/Pasto" {
Properties{ _Cerca("Fin LOD",Float)=30 _Desde("Desde",Float)=0 _Ancho("Ancho",Float)=1 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="Opaque" "Queue"="Geometry+10"} Cull Off
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_instancing
#pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
#pragma multi_compile_fragment _ _SHADOWS_SOFT _SHADOWS_SOFT_LOW _SHADOWS_SOFT_MEDIUM _SHADOWS_SOFT_HIGH
#pragma multi_compile_fog
#include "PrComun.hlsl"
CBUFFER_START(UnityPerMaterial) float _Cerca,_Desde,_Ancho; CBUFFER_END
struct A{ float3 p:POSITION; float2 r:TEXCOORD0; float4 d:TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
struct V{ float4 c:SV_POSITION; float3 w:TEXCOORD0; float4 q:TEXCOORD1; half3 col:TEXCOORD2; half3 n:TEXCOORD3; float4 fl:TEXCOORD4; };
V v(A i){ V o=(V)0; UNITY_SETUP_INSTANCE_ID(i);
  float3 r=TransformObjectToWorld(float3(i.r.x,0,i.r.y)); float4 al=Altura(r.xz); r.y=al.r;
  float dist=distance(r.xz,_WorldSpaceCameraPos.xz);
  float4 n=RuidoL(r.xz*.011); float n2=RuidoL(r.xz*.043+.3).g; float2 qu=Quema(r);
  float fuera=step(_PrMundo.x*.5-4,max(abs(r.x),abs(r.z)));
  float lod=saturate((_Cerca-dist)/(_Cerca*.18))*step(_Desde,dist+frac(i.d.y*7.7)*4);
  float h=(.34+.58*n2+.28*n.r)*(.65+.6*i.d.y)*al.g*lod*(1-qu.x)*(1-fuera);
  float flor=i.d.z; h=lerp(h,h*1.15+.12*step(.05,h),flor);
  float t=i.p.y; float a=i.d.x; float2 lado=float2(cos(a),sin(a)), fr=float2(-lado.y,lado.x);
  float T=_Time.y; float rafa=RuidoL(r.xz*.012-T*float2(.045,.028)).r; rafa=smoothstep(.35,.8,rafa);
  float2 vi=normalize(float2(.85,.5)); float osc=sin(T*2.6+r.x*.7+r.z*.5+i.d.y*5)*.12+sin(T*6.1+i.d.y*30)*.035*(1+rafa);
  float2 dob=vi*(.12+rafa*.62+osc)+fr*(.22+.4*i.d.y);
  float2 dj=r.xz-_PrJugador.xz; float dl=length(dj); float em=saturate(1-dl/1.15)*saturate(1.6-abs(r.y-_PrJugador.y)); dob+=dj/max(dl,.05)*em*1.5;
  for(int k=0;k<6;k++){ float2 e=r.xz-_PrLuces[k].xz; float el=length(e); float R=_PrLucesCol[k].a; if(R>0.1) dob+=e/max(el,.1)*saturate(1-abs(el-R)/7)*1.3*saturate(1-R/75); }
  float an=.034*_Ancho*(1+dist*.012)*(1-t*.86)*(flor>.5?.35:1);
  float3 p=r; float bl=length(dob); float inc=h/sqrt(1+bl*bl*.55); 
  p.xz+=lado*i.p.x*an*step(.01,h)+dob*h*t*t*.62; p.y+=inc*t-.03;
  if(i.d.w>.5){ float s=(.055+.03*i.d.y)*step(.05,h)*(1+dist*.012); p.xz+=lado*i.p.x*s; p.y+=i.p.z*s; }
  o.w=p; o.c=TransformWorldToHClip(p); o.q=float4(t,i.d.w,i.p.x,i.p.z); o.col=ColorPasto(r.xz,n.r,n2)*(.86+.3*i.d.y);
  o.n=normalize(float3(dob.x*.35+lado.x*i.p.x*.35,1,dob.y*.35+lado.y*i.p.x*.35)); o.fl=float4(frac(i.d.y*13.3),ComputeFogFactor(o.c.z),qu.y,rafa); return o; }
half4 f(V i):SV_Target{
  half3 col; float t=saturate(i.q.x); i.col=clamp(i.col,0,1); i.fl=float4(saturate(i.fl.x),i.fl.y,saturate(i.fl.z),saturate(i.fl.w)); i.n=normalize(clamp(i.n,-1,1)+half3(0,1e-3,0));
  if(i.q.y>.5){ float2 u=i.q.zw; float r=length(u), a=atan2(u.y,u.x); clip(.72+.28*cos(a*5)-r); half3 pe=i.fl.x<.45?half3(.95,.93,.86):(i.fl.x<.75?half3(.98,.72,.12):half3(.55,.35,.85)); col=r<.3?half3(.95,.6,.08):pe*(.75+.25*r); }
  else { col=i.col*lerp(.34,1.10,t*t*.55+t*.45); col+=half3(.045,.055,.012)*t*i.fl.w; }
  Light L=GetMainLight(TransformWorldToShadowCoord(i.w)); half s=L.shadowAttenuation; half3 V=GetWorldSpaceNormalizeViewDir(i.w);
  half nl=saturate(dot(i.n,L.direction)*.7+.3); half tr=pow(saturate(dot(-V,L.direction)*.6+.4),3)*t;
  half3 lit=L.color*s*(nl+tr*.55)+SampleSH(i.n)*lerp(.45,1.0,t)+LucesFuego(i.w,i.n,.6)*lerp(.35,1,t);
  half sp=pow(saturate(dot(i.n,normalize(L.direction+V))),24)*t*.12*s; col=col*lit+L.color*sp;
  col+=half3(3,.7,.1)*i.fl.z*.4*t; col=clamp(MixFog(col,saturate(i.fl.y)),0,8); return half4(col,1); }
ENDHLSL }
}}
