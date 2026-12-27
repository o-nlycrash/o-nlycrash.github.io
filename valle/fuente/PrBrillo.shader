Shader "Pradera/Brillo" {
Properties{ [HDR]_Color("Color",Color)=(1,1,1,1) _Modo("Modo",Float)=0 _T("T",Float)=0 }
SubShader{ Tags{"RenderPipeline"="UniversalPipeline" "RenderType"="Transparent" "Queue"="Transparent+20"} Blend One One ZWrite Off Cull Off
Pass{ Tags{"LightMode"="UniversalForward"}
HLSLPROGRAM
#pragma target 3.5
#pragma vertex v
#pragma fragment f
#include "PrComun.hlsl"
CBUFFER_START(UnityPerMaterial) half4 _Color; float _Modo,_T; CBUFFER_END
struct A{ float3 p:POSITION; half4 k:COLOR; float2 u:TEXCOORD0; };
struct V{ float4 c:SV_POSITION; half4 k:COLOR; float2 u:TEXCOORD0; };
V v(A i){ V o; o.c=TransformObjectToHClip(i.p); o.k=i.k; o.u=i.u; return o; }
float Li(float r,float c,float w){ return smoothstep(w,w*.15,abs(r-c)); }
half4 f(V i):SV_Target{ float2 q=i.u*2-1; float r=length(q), a=atan2(q.y,q.x)/6.28318+.5; float k=0; float T=_Time.y;
  if(_Modo<.5){ k=saturate(1-r); k=k*k*k*1.2+smoothstep(.22,0,r)*1.5; }              // punto
  else if(_Modo<1.5){                                                             // circulo de runas
    float c=0; c+=Li(r,.97,.02)+Li(r,.80,.012)+Li(r,.40,.012); float b=frac((a+T*.02)*18); float id=floor((a+T*.02)*18); float2 g=float2(b,(r-.82)/.13);
    if(g.y>0&&g.y<1){ float h=frac(sin(id*91.7)*437.5); float x=abs(b-.5); c+=step(x,.05)*step(.15,g.y)*step(g.y,.85); c+=step(abs(g.y-lerp(.3,.7,h)-(b-.5)*(h>.5?1.2:-1.2)),.10)*step(x,.28); }
    for(int j=0;j<2;j++){ float an=T*(j?-.12:.12)+j*1.0472; float m=1e3; for(int s=0;s<3;s++){ float2 n=float2(cos(an+s*2.0944),sin(an+s*2.0944)); m=min(m,.39-dot(q,n)); } c+=smoothstep(.014,.003,abs(m))*step(r,.8); }
    float ll=saturate(1.15-r); c+=ll*.10; k=c*step(r,1)*smoothstep(0,.12,_T*1.1-abs(frac(a+.25)-.5)*2*.9+.0); k+=smoothstep(.03,0,abs(r-_T))*.6*step(r,1); }
  else if(_Modo<2.5){ float n=Ruido(float2(a*3,_T*.6)).g; float R=.06+.88*(1-pow(1-_T,2.4)); float x=r-R; k=(smoothstep(.045,0,x)*step(0,x)+smoothstep(-.20,0,x)*step(x,0)*.45)*(.35+n)*(1-_T); k=k*k*2; } // onda
  else if(_Modo<3.5){ float n=Ruido(float2(i.u.x*1.6-T*2.2,i.u.y*.7+T*.13)).g; float b=1-abs(q.y); k=smoothstep(.25,1.0,b*(1.15-i.u.x*.75)+n*.62-.1)*(1-i.u.x); k*=1.7; } // estela
  else if(_Modo<4.5){ k=1-abs(q.x); k=k*k*k*saturate(i.u.y*6)*saturate((1-i.u.y)*1.2)*(.8+.2*Ruido(float2(i.u.x,T)).g); } // haz
  else { float b=1-smoothstep(.0,.05,abs(r-.985)); k=b*1.4+step(r,.985)*(.10+.30*smoothstep(.3,1,r)); k+=step(r,_T)*.34; k*=step(r,1.02); } // aviso
  half3 c=_Color.rgb*i.k.rgb*k*i.k.a*_Color.a; if(_Modo<.5) c+=pow(saturate(1-r*2.4),3)*dot(i.k.rgb,.5)*i.k.a*_Color.a; return half4(c,0); }
ENDHLSL }}}
