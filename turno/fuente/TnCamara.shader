Shader "Turno/Camara"
{
    Properties { [PerRendererData]_MainTex("Tex", 2D) = "black" {} _Senal("Senal", Float) = 1 _T("T", Float) = 0 }
    SubShader { Tags { "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" } ZTest Always ZWrite Off Cull Off
        Pass { HLSLPROGRAM
            #pragma vertex V
            #pragma fragment P
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "TnPantalla.hlsl"
            TEXTURE2D(_MainTex); SAMPLER(sampler_MainTex); float _Senal, _T;
            struct I { float4 cs:SV_POSITION; float2 uv:TEXCOORD0; }; I V(float4 p:POSITION, float2 uv:TEXCOORD0) { I o; o.cs = TransformObjectToHClip(p.xyz); o.uv = uv; return o; }
            half4 P(I i) : SV_Target { float2 u = Curva(i.uv); half3 c = Crt(SAMPLE_TEXTURE2D(_MainTex, sampler_MainTex, Sacude(u, _Senal, _T)).rgb, u, _Senal, _T);
            #ifdef UNITY_COLORSPACE_GAMMA
            #endif
            return half4(c, 1); } ENDHLSL } }
}
