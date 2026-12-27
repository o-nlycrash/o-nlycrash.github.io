Shader "Pradera/Hojas" {
Properties{ _BaseMap("Tex",2D)="white"{} _Color("Color",Color)=(1,1,1,1) _Viento("Viento",Float)=1 _Corte("Corte",Float)=.4 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="TransparentCutout" "Queue"="AlphaTest"} Cull Off
HLSLINCLUDE
#include "PrComun.hlsl"
TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap);
CBUFFER_START(UnityPerMaterial) float4 _BaseMap_ST; half4 _Color; float _Viento,_Corte; CBUFFER_END
struct A{ float3 p:POSITION; float3 n:NORMAL; float2 u:TEXCOORD0; half4 k:COLOR; UNITY_VERTEX_INPUT_INSTANCE_ID };
float3 Mover(A i){ float3 w=TransformObjectToWorld(i.p); float T=_Time.y; float b=sin(T*1.1+w.x*.08+w.z*.06)*.5+.5; float hh=max(i.p.y,0); 
  w.xz+=float2(.85,.5)*(b*.012*hh*hh*.35+sin(T*3.1+w.x*1.3+w.y*1.7)*.05*i.k.g)*_Viento; w.y+=sin(T*4.0+w.x*2+w.z*2.3)*.035*i.k.g*_Viento; return w; }
ENDHLSL
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_instancing
#pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE
#pragma multi_compile_fragment _ _SHADOWS_SOFT _SHADOWS_SOFT_LOW _SHADOWS_SOFT_MEDIUM _SHADOWS_SOFT_HIGH
#pragma multi_compile_fog
struct V{ float4 c:SV_POSITION; float2 u:TEXCOORD0; float3 w:TEXCOORD1; half3 n:TEXCOORD2; half4 k:TEXCOORD3; };
V v(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); o.w=Mover(i); o.c=TransformWorldToHClip(o.w); o.u=i.u; o.n=TransformObjectToWorldNormal(i.n); float3 q=TransformObjectToWorld(float3(0,0,0)); o.k=half4(i.k.r,frac(q.x*.37+q.z*.71),i.k.b,ComputeFogFactor(o.c.z)); return o; }
half4 f(V i):SV_Target{ half4 t=SAMPLE_TEXTURE2D(_BaseMap,sampler_BaseMap,i.u); clip(t.a-_Corte); i.k=saturate(i.k);
  half3 n=normalize(i.n); Light L=GetMainLight(TransformWorldToShadowCoord(i.w)); half s=lerp(1,L.shadowAttenuation,.8); half3 V=GetWorldSpaceNormalizeViewDir(i.w);
  half nl=saturate(dot(n,L.direction)*.65+.35); half tr=pow(saturate(dot(-V,L.direction)),3)*.8*i.k.b;
  half3 c=t.rgb*t.rgb*_Color.rgb*lerp(half3(.85,.95,.8),half3(1.2,1.08,.75),i.k.g)*lerp(.38,1.1,i.k.r);
  c*=L.color*s*(nl+tr)+SampleSH(n)*1.0+LucesFuego(i.w,n,.5); return half4(clamp(MixFog(c,i.k.a),0,8),1); }
ENDHLSL }
Pass{ Name "ShadowCaster" Tags{"LightMode"="ShadowCaster"} ColorMask 0
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_instancing
#include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Shadows.hlsl"
float3 _LightDirection;
struct V{ float4 c:SV_POSITION; float2 u:TEXCOORD0; };
V v(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); float3 w=Mover(i); o.c=TransformWorldToHClip(ApplyShadowBias(w,_LightDirection,_LightDirection)); 
#if UNITY_REVERSED_Z
 o.c.z=min(o.c.z,UNITY_NEAR_CLIP_VALUE);
#else
 o.c.z=max(o.c.z,UNITY_NEAR_CLIP_VALUE);
#endif
 o.u=i.u; return o; }
half4 f(V i):SV_Target{ clip(SAMPLE_TEXTURE2D(_BaseMap,sampler_BaseMap,i.u).a-_Corte); return 0; }
ENDHLSL }
Pass{ Name "DepthOnly" Tags{"LightMode"="DepthOnly"} ColorMask R
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_instancing
struct V{ float4 c:SV_POSITION; float2 u:TEXCOORD0; };
V v(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); o.c=TransformWorldToHClip(Mover(i)); o.u=i.u; return o; }
half4 f(V i):SV_Target{ clip(SAMPLE_TEXTURE2D(_BaseMap,sampler_BaseMap,i.u).a-_Corte); return 0; }
ENDHLSL }
}}
