Shader "Pradera/Suelo" {
Properties{ _Lejos("Lejos",Float)=0 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="Opaque" "Queue"="Geometry"}
HLSLINCLUDE
#include "PrComun.hlsl"
CBUFFER_START(UnityPerMaterial) float _Lejos; CBUFFER_END
ENDHLSL
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
#pragma multi_compile_fragment _ _SHADOWS_SOFT _SHADOWS_SOFT_LOW _SHADOWS_SOFT_MEDIUM _SHADOWS_SOFT_HIGH
#pragma multi_compile_fog
struct A{ float3 p:POSITION; float3 n:NORMAL; };
struct V{ float4 c:SV_POSITION; float3 w:TEXCOORD0; float3 n:TEXCOORD1; float f:TEXCOORD2; };
V v(A i){ V o; o.w=TransformObjectToWorld(i.p); o.n=TransformObjectToWorldNormal(i.n); o.c=TransformWorldToHClip(o.w); o.f=ComputeFogFactor(o.c.z); return o; }
half4 f(V i):SV_Target{
  float3 n=normalize(i.n); float2 xz=i.w.xz; float4 a=Ruido(xz*.011); float n2=Ruido(xz*.043+.3).g; float4 d=Ruido(xz*.19); float4 d2=Ruido(xz*.9);
  float hier=lerp(SAMPLE_TEXTURE2D(_PrAltura,sampler_PrAltura,UvAltura(xz)).g,1,_Lejos);
  half3 g=ColorPasto(xz,a.r,n2)*lerp(.62,.8,_Lejos)*(.8+.4*d.g);
  half3 ti=lerp(half3(.20,.125,.065),half3(.33,.225,.125),d.g)*(.75+.5*d2.g);
  half3 col=lerp(ti,g,smoothstep(.15,.7,hier+(d.g-.5)*.5));
  float3 e=0; float dist=distance(i.w,_WorldSpaceCameraPos);
  if(_Lejos<.5){ e=float3(d2.g-Ruido((xz+float2(.06,0))*.9).g,0,d2.g-Ruido((xz+float2(0,.06))*.9).g)*saturate(1-dist/40); n=normalize(n+e*1.2); }
  float4 rx=Ruido(float2(i.w.z+i.w.x*.6,i.w.y*1.7)*(_Lejos>.5?.0065:.05)); float4 rx2=Ruido(float2(i.w.z-i.w.x,i.w.y)*(_Lejos>.5?.021:.2));
  half3 ro=lerp(half3(.16,.17,.2),half3(.40,.39,.39),rx.g*.6+rx2.b*.5); 
  float pe=1-n.y; col=lerp(col,ro,smoothstep(_Lejos>.5?.12:.28,_Lejos>.5?.30:.42,pe+(rx2.g-.5)*.16));
  if(_Lejos>.5){ float bos=smoothstep(.42,.62,Ruido(xz*.0046).g+(rx2.g-.5)*.2)*smoothstep(95,50,i.w.y)*smoothstep(.4,.22,pe); col=lerp(col,half3(.035,.085,.045)*(.7+.8*Ruido(xz*.06).g),bos*.85);
    float ni=smoothstep(105,140,i.w.y+(rx.g-.5)*75)*smoothstep(.62,.42,pe); col=lerp(col,half3(.82,.88,.97),ni); }
  float2 q=Quema(i.w); float gr=saturate(1-d.a*1.6); col=lerp(col,half3(.022,.018,.016)*(.6+d2.g),q.x*.94);
  Light L=GetMainLight(TransformWorldToShadowCoord(i.w)); half s=lerp(L.shadowAttenuation,1,_Lejos); half nl=saturate(dot(n,L.direction));
  col*=L.color*s*nl+SampleSH(n)*1.0+LucesFuego(i.w,n,.2);
  col+=half3(6,1.35,.16)*q.y*(gr*gr*1.8+.12*d2.r)*(.75+.25*sin(_Time.y*3+xz.x));
  col=clamp(MixFog(col,saturate(i.f)),0,12); return half4(col,1); }
ENDHLSL }
Pass{ Name "DepthOnly" Tags{"LightMode"="DepthOnly"} ColorMask R
HLSLPROGRAM
#pragma vertex v
#pragma fragment f
float4 v(float3 p:POSITION):SV_POSITION{ return TransformObjectToHClip(p); }
half4 f():SV_Target{ return 0; }
ENDHLSL }
}}
