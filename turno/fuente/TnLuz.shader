Shader "Turno/Luz"
{
    Properties { _BaseMap("Tex", 2D) = "white" {} [HDR]_Color("Color", Color) = (1,1,1,1) _On("Encendido", Float) = 1 _Modo("0 luz 1 pantalla", Float) = 0 _Senal("Senal", Float) = 1 _Apag("Color apagado", Color) = (.05,.05,.05,1) }
    SubShader
    {
        Tags { "RenderPipeline"="UniversalPipeline" "RenderType"="Opaque" }
        Pass
        {
            Tags { "LightMode"="UniversalForward" }
            HLSLPROGRAM
            #pragma vertex V
            #pragma fragment P
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "TnPantalla.hlsl"
            TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap);
            CBUFFER_START(UnityPerMaterial)
            float4 _BaseMap_ST; half4 _Color, _Apag; float _On, _Modo, _Senal;
            CBUFFER_END
            struct A { float4 p:POSITION; float2 uv:TEXCOORD0; float3 n:NORMAL; }; struct I { float4 cs:SV_POSITION; float2 uv:TEXCOORD0; float3 n:TEXCOORD1; float3 ws:TEXCOORD2; };
            I V(A i) { I o; o.ws = TransformObjectToWorld(i.p.xyz); o.cs = TransformWorldToHClip(o.ws); o.uv = TRANSFORM_TEX(i.uv, _BaseMap); o.n = TransformObjectToWorldNormal(i.n); return o; }
            half4 P(I i) : SV_Target
            {
                if (_Modo > .5) { float2 u = Curva(i.uv); half3 t = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, Sacude(u, _Senal, _Time.y)).rgb; return half4(Crt(t, u, _Senal, _Time.y) * _Color.rgb * _On + .004, 1); }
                half3 t = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv).rgb; return half4(t * lerp(_Apag.rgb, _Color.rgb, _On), 1);
            }
            ENDHLSL
        }
        UsePass "Universal Render Pipeline/Unlit/DepthOnly"
        UsePass "Universal Render Pipeline/Unlit/DepthNormalsOnly"
    }
}
