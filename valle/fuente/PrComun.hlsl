#ifndef PR_COMUN
#define PR_COMUN
#include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
#include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
TEXTURE2D(_PrRuido); SAMPLER(sampler_PrRuido);
TEXTURE2D(_PrAltura); SAMPLER(sampler_PrAltura);
float4 _PrMundo;        // x tamano, y texeles
float4 _PrQuemas[6];    // xyz centro, w radio
float4 _PrQuemaCalor[6];
float4 _PrLuces[6];     // xyz, w radio
float4 _PrLucesCol[6];
float4 _PrJugador;
float _PrOscuro;
float4 RuidoL(float2 uv){ return SAMPLE_TEXTURE2D_LOD(_PrRuido, sampler_PrRuido, uv, 0); }
float4 Ruido(float2 uv){ return SAMPLE_TEXTURE2D(_PrRuido, sampler_PrRuido, uv); }
float2 UvAltura(float2 xz){ float n=_PrMundo.y; return (xz/_PrMundo.x*(n-1)+ (n-1)*.5+.5)/n; }
float4 Altura(float2 xz){ return SAMPLE_TEXTURE2D_LOD(_PrAltura, sampler_PrAltura, UvAltura(xz), 0); }
float2 Quema(float3 p){ float q=0,c=0; for(int i=0;i<6;i++){ float r=max(_PrQuemas[i].w,.001); float k=saturate((1-distance(p.xz,_PrQuemas[i].xz)/r)*3.0); k*=step(.01,_PrQuemas[i].w); q=max(q,k); c=max(c,k*_PrQuemaCalor[i].x);} return float2(q,c); }
half3 LucesFuego(float3 p,float3 n,float env){ half3 o=0; for(int i=0;i<6;i++){ float3 d=_PrLuces[i].xyz-p; float l=length(d); float a=saturate(1-l/max(_PrLuces[i].w,.01)); o+=_PrLucesCol[i].rgb*a*a*saturate((dot(n,d/max(l,.01))+env)/(1+env)); } return o; }
half3 ColorPasto(float2 xz,float n1,float n2){
  half3 a=half3(.050,.170,.030), b=half3(.135,.290,.045), c=half3(.29,.33,.075);
  half3 k=lerp(a,b,smoothstep(.25,.75,n1)); return lerp(k,c,smoothstep(.55,.95,n2)*.5); }
#endif
