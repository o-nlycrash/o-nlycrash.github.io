Shader "Turno/Polvo"
{
    Properties { _BaseMap("T", 2D) = "white" {} }
    SubShader { Tags { "RenderPipeline"="UniversalPipeline" "Queue"="Transparent" "RenderType"="Transparent" } Blend SrcAlpha One ZWrite Off Cull Off
        Pass { Tags { "LightMode"="UniversalForward" } HLSLPROGRAM
            #pragma vertex V
            #pragma fragment P
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap); float4 _TnFoco, _TnDir, _TnFocoC, _TnLuz; float4 _TnPun[6], _TnCol[6];
            struct A { float4 p:POSITION; half4 c:COLOR; float2 uv:TEXCOORD0; }; struct I { float4 cs:SV_POSITION; half4 c:COLOR; float2 uv:TEXCOORD0; };
            I V(A i) { I o; float3 w = TransformObjectToWorld(i.p.xyz); o.cs = TransformWorldToHClip(w); o.uv = i.uv; float3 q = w - _TnFoco.xyz; float d = length(q) + .001; half c = smoothstep(_TnDir.w, .98, dot(q / d, _TnDir.xyz)); half3 l = _TnFocoC.rgb * _TnFocoC.w * c * 3 / (1 + d * d * .5); for (int k = 0; k < 6; k++) { float3 z = _TnPun[k].xyz - w; l += _TnCol[k].rgb * 1.2 / (1 + dot(z, z)); } o.c = half4(l, i.c.a); return o; }
            half4 P(I i) : SV_Target { return half4(i.c.rgb, i.c.a * SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv).a); } ENDHLSL } }
}
