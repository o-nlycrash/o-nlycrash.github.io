Shader "Pradera/Humo" {
Properties{ _Tex("Tex",2D)="white"{} _Calor("Calor",Float)=0 _Enfria("Enfria",Float)=1 _Suave("Suave",Float)=1 _Solo("Solo",Float)=0 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="Transparent" "Queue"="Transparent"} Blend One OneMinusSrcAlpha ZWrite Off Cull Off
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#pragma multi_compile_fog
#include "PrComun.hlsl"
#include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/DeclareDepthTexture.hlsl"
TEXTURE2D(_Tex); SAMPLER(sampler_Tex);
CBUFFER_START(UnityPerMaterial) float4 _Tex_ST; float _Calor,_Enfria,_Suave,_Solo; CBUFFER_END
struct A{ float3 p:POSITION; half4 k:COLOR; float4 u:TEXCOORD0; float2 b:TEXCOORD1; };
struct V{ float4 c:SV_POSITION; half4 k:COLOR; float4 u:TEXCOORD0; float4 b:TEXCOORD1; float4 s:TEXCOORD2; float3 w:TEXCOORD3; };
V v(A i){ V o; o.w=TransformObjectToWorld(i.p); o.c=TransformWorldToHClip(o.w); o.k=i.k; o.u=i.u; o.s=ComputeScreenPos(o.c); o.b=float4(i.b,ComputeFogFactor(o.c.z),-TransformWorldToView(o.w).z); return o; }
half4 f(V i):SV_Target{ half4 t=lerp(SAMPLE_TEXTURE2D(_Tex,sampler_Tex,i.u.xy),SAMPLE_TEXTURE2D(_Tex,sampler_Tex,i.u.zw),i.b.x);
  float ag=i.b.y; float z=LinearEyeDepth(SampleSceneDepth(i.s.xy/i.s.w),_ZBufferParams); float su=saturate((z-i.b.w)/_Suave)*saturate((i.b.w-.4)*.8);
  Light L=GetMainLight(); half3 V=mul((float3x3)UNITY_MATRIX_V,L.direction); half li=saturate(t.g*(.5+.5*V.y)+t.r*(.5+.5*V.x)*.6);
  half3 c=i.k.rgb*(L.color*li*.85+SampleSH(half3(0,1,0))*(.45+.4*t.g)+LucesFuego(i.w,half3(0,-1,0),1)*.5);
  float h=saturate(t.b*1.5+.15)*_Calor*saturate(1-ag*_Enfria); half3 fu=half3(1,.17,.02)*h*2.3+half3(1,.38,.07)*pow(saturate(h-.42),1.3)*7+half3(1,.62,.32)*pow(saturate(h-.95),2)*12;
  half a=t.a*i.k.a*su; a*=lerp(1,saturate(h*1.7-.05),_Solo); c=lerp(c,c*.35,saturate(h)); c=MixFog(c,i.b.z); return half4((c+fu)*a,a); }
ENDHLSL }}}
