Shader "Pradera/Cielo" {
SubShader{ Tags{"Queue"="Background" "RenderType"="Background" "PreviewType"="Skybox"} Cull Off ZWrite Off
Pass{
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#include "PrComun.hlsl"
float4 _PrSol; float4 _PrGrieta;
struct V{ float4 c:SV_POSITION; float3 d:TEXCOORD0; };
V v(float3 p:POSITION){ V o; o.c=TransformObjectToHClip(p); o.d=p; return o; }
float Nube(float2 p){ float T=_Time.y*.0022; float a=Ruido(p*.055+T).r; float b=Ruido(p*.16-T*1.7).g; float c=Ruido(p*.5+T*2.5).b; float e=Ruido(p*1.3).g; return a*.62+b*.30+c*.13+e*.05; }
half4 f(V i):SV_Target{ float3 d=normalize(i.d); float y=max(d.y,0); float3 s=normalize(_PrSol.xyz); float O=_PrOscuro;
  half3 dia=lerp(half3(.62,.80,.95),half3(.23,.50,.90),smoothstep(0,.32,y)); dia=lerp(dia,half3(.07,.22,.62),smoothstep(.25,1,y));
  float ds=saturate(dot(d,s)); dia+=half3(1,.82,.5)*(pow(ds,6)*.16+pow(ds,60)*.4);
  half3 no=lerp(half3(.42,.12,.045),half3(.045,.035,.075),smoothstep(0,.3,y)); no=lerp(no,half3(.008,.010,.028),smoothstep(.2,.8,y));
  half3 col=lerp(dia,no,O);
  float2 p=d.xz/(y+.13)*2.2; float n=Nube(p); float cob=lerp(.545,.47,O); float m=smoothstep(cob,cob+.10,n)*smoothstep(.015,.14,y);
  float2 sd=normalize(s.xz)*.55; float n2=Nube(p+sd); float som=saturate((n-n2)*3.2+.55); float gr=smoothstep(cob+.04,cob+.32,n);
  half3 nd=lerp(half3(1.0,.985,.95)*1.12,half3(.55,.66,.83),saturate(gr*.75+(1-som)*.65)); nd+=half3(1,.85,.6)*pow(ds,8)*.5*(1-gr);
  half3 nn=lerp(half3(.55,.16,.06),half3(.035,.028,.045),saturate(gr+y*1.4+(1-som)*.5));
  float3 g=normalize(_PrGrieta.xyz+float3(0,1e-4,0)); float dg=acos(clamp(dot(d,g),-1,1)); float br=_PrGrieta.w*exp(-dg*3.0);
  nn+=half3(2.7,.62,.10)*br*(.4+som); col=lerp(col,lerp(nd,nn,O),m*lerp(.96,.98,O)); col+=half3(1.6,.4,.08)*br*.35*O;
  col+=half3(12,9.5,6)*smoothstep(.99965,.9999,ds)*(1-m)*(1-O);
  col=lerp(col,unity_FogColor.rgb,smoothstep(.10,-.015,d.y)*.85); return half4(col,1); }
ENDHLSL }}}
