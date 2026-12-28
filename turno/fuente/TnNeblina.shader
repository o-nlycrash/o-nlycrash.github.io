Shader "Turno/Neblina"
{
    SubShader { Tags { "RenderPipeline"="UniversalPipeline" } ZTest Always ZWrite Off Cull Off Blend One One
        Pass { Name "Neblina" HLSLPROGRAM
            #pragma vertex Vert
            #pragma fragment P
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.core/Runtime/Utilities/Blit.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/DeclareDepthTexture.hlsl"
            float4 _TnFoco, _TnDir, _TnFocoC; float4 _TnPun[6], _TnCol[6]; TEXTURE3D(_TnRuido); SAMPLER(sampler_TnRuido); float4 _TnNeb;
            float Az2(float2 p) { return frac(52.9829189 * frac(dot(p, float2(.06711056, .00583715)))); }
            half4 P(Varyings i) : SV_Target
            {
                float2 u = i.texcoord; float z = SampleSceneDepth(u);
                #if !UNITY_REVERSED_Z
                    z = lerp(UNITY_NEAR_CLIP_VALUE, 1, z);
                #endif
                float3 w = ComputeWorldSpacePosition(u, z, UNITY_MATRIX_I_VP), o = _WorldSpaceCameraPos, r = w - o; float L = min(length(r), 26); r = normalize(r); half3 s = 0;
                for (int k = 0; k < 6; k++) { float3 q = _TnPun[k].xyz - o; float b = dot(q, r), h = sqrt(max(dot(q, q) - b * b, .012)); float v = (atan((L - b) / h) + atan(b / h)) / h; s += _TnCol[k].rgb * v; }
                s *= _TnNeb.x;
                if (_TnFocoC.w > .01) { const int KM = 14; int K = max(4, (int)_TnNeb.z); float j = Az2(i.positionCS.xy + frac(_Time.y * 7) * 37), M = min(L, 13); half a = 0; for (int k = 0; k < KM; k++) { if (k >= K) break; float t = (k + j) / K; t = t * t * M; float dt = 2 * M * (k + j) / (K * K); float3 p = o + r * t, q = p - _TnFoco.xyz; float d = length(q) + .001; float c = dot(q / d, _TnDir.xyz); half cono = smoothstep(_TnDir.w + .02, .998, c); cono *= cono; half n = SAMPLE_TEXTURE3D_LOD(_TnRuido, sampler_TnRuido, p * .42 + float3(_Time.y * .012, -_Time.y * .008, _Time.y * .02), 0).r; a += cono * cono * dt * (.25 + 1.5 * n * n) / (1 + d * d * .22); } s += _TnFocoC.rgb * a * _TnFocoC.w * _TnNeb.y; }
                return half4(min(s, 4), 0);
            } ENDHLSL } }
}
