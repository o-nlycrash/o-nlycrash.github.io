Shader "Pradera/Meteoro" {
Properties{ _Calor("Calor",Float)=1 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="Opaque" "Queue"="Geometry"}
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_fog
#include "PrComun.hlsl"
CBUFFER_START(UnityPerMaterial) float _Calor; CBUFFER_END
struct A{ float3 p:POSITION; float3 n:NORMAL; };
struct V{ float4 c:SV_POSITION; float3 o:TEXCOORD0; float3 n:TEXCOORD1; float3 w:TEXCOORD2; float f:TEXCOORD3; float3 on:TEXCOORD4; };
V v(A i){ V o; o.o=i.p; o.on=i.n; o.w=TransformObjectToWorld(i.p); o.n=TransformObjectToWorldNormal(i.n); o.c=TransformWorldToHClip(o.w); o.f=ComputeFogFactor(o.c.z); return o; }
half4 f(V i):SV_Target{ float3 b=abs(normalize(i.on)); b/=b.x+b.y+b.z; float3 wo=i.o; float4 q0=Ruido(wo.xy*.7+wo.z*.3); i.o+=(q0.rgb-.5)*.55; float4 t=Ruido(i.o.yz*.45)*b.x+Ruido(i.o.xz*.45)*b.y+Ruido(i.o.xy*.45)*b.z;
  float gr=saturate(1-t.a*3.0); float3 n=normalize(i.n); half3 V=GetWorldSpaceNormalizeViewDir(i.w); Light L=GetMainLight(); 
  half3 c=lerp(half3(.05,.035,.03),half3(.17,.12,.10),t.g)*(L.color*saturate(dot(n,L.direction))+SampleSH(n)+LucesFuego(i.w,n,.2)*.3);
  float fr=pow(1-saturate(dot(n,V)),2.2); c+=_Calor*(half3(8,1.7,.2)*pow(gr,1.7)*(.35+1.1*t.r)+half3(1.1,.16,.02)*t.g+half3(5,1.1,.12)*fr); return half4(lerp(MixFog(c,i.f),c,saturate(_Calor)),1); }
ENDHLSL }
Pass{ Name "DepthOnly" Tags{"LightMode"="DepthOnly"} ColorMask R
HLSLPROGRAM
#pragma vertex v
#pragma fragment f
#include "PrComun.hlsl"
float4 v(float3 p:POSITION):SV_POSITION{ return TransformObjectToHClip(p); }
half4 f():SV_Target{ return 0; }
ENDHLSL }
}}
