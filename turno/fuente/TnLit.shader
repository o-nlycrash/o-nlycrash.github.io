Shader "Turno/Lit"
{
    Properties
    {
        _BaseMap("Color", 2D) = "white" {} _BumpMap("Normal", 2D) = "bump" {} _Arm("AO Rug Met", 2D) = "white" {}
        _BaseColor("Tinte", Color) = (1,1,1,1) _Rug("Rugosidad x", Float) = 1 _RugMas("Rugosidad +", Float) = 0 _MetX("Metal x", Float) = 1 _Rel("Relieve", Float) = 1
        _Mugre("Mugre", Float) = 0 _MugreEsc("Escala mugre", Float) = .22 _Chorro("Escurridos", Float) = 0 _Brillo("Reflejo", Float) = 1
        [Toggle(_ESPEJO)] _Espejo("Piso espejo", Float) = 0 [Toggle(_VIDRIO)] _Vidrio("Vidrio", Float) = 0
        _Src("", Float) = 1 _Dst("", Float) = 0 _ZW("", Float) = 1 _Cull("", Float) = 2
        [HideInInspector] _Cutoff("", Float) = .5 [HideInInspector] _Smoothness("", Float) = .3 [HideInInspector] _Metallic("", Float) = 0 [HideInInspector] _BumpScale("", Float) = 1
    }
    SubShader
    {
        Tags { "RenderPipeline"="UniversalPipeline" "RenderType"="Opaque" "UniversalMaterialType"="Lit" }
        Pass
        {
            Name "Adelante" Tags { "LightMode"="UniversalForward" } Blend [_Src] [_Dst] ZWrite [_ZW] Cull [_Cull]
            HLSLPROGRAM
            #pragma target 3.0
            #pragma vertex V
            #pragma fragment P
            #pragma shader_feature_local _ESPEJO
            #pragma shader_feature_local _VIDRIO
            #pragma multi_compile _ _ADDITIONAL_LIGHTS
            #pragma multi_compile_fragment _ _ADDITIONAL_LIGHT_SHADOWS
            #pragma multi_compile_fragment _ _SHADOWS_SOFT _SHADOWS_SOFT_LOW _SHADOWS_SOFT_MEDIUM _SHADOWS_SOFT_HIGH
            #pragma multi_compile_fragment _ _SCREEN_SPACE_OCCLUSION
            #pragma multi_compile_fragment _ _LIGHT_COOKIES
            #pragma multi_compile_fragment _ _REFLECTION_PROBE_BLENDING
            #pragma multi_compile_fragment _ _REFLECTION_PROBE_BOX_PROJECTION
            #pragma multi_compile _ LIGHTMAP_ON
            #pragma multi_compile _ DIRLIGHTMAP_COMBINED
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
            TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap); TEXTURE2D(_BumpMap); SAMPLER(sampler_BumpMap); TEXTURE2D(_Arm); SAMPLER(sampler_Arm); TEXTURE2D(_TnMugre); SAMPLER(sampler_TnMugre); TEXTURE2D(_TnRefl); SAMPLER(sampler_TnRefl);
            CBUFFER_START(UnityPerMaterial)
            float4 _BaseMap_ST; half4 _BaseColor; half _Rug, _RugMas, _MetX, _Rel, _Mugre, _Chorro, _Brillo; float _MugreEsc; float _Src, _Dst, _ZW, _Cull, _Espejo, _Vidrio; half _Cutoff, _Smoothness, _Metallic, _BumpScale;
            CBUFFER_END
            float4 _TnLuz; half4 _TnAmb;
            struct A { float4 p:POSITION; float3 n:NORMAL; float4 t:TANGENT; float2 uv:TEXCOORD0; float2 l:TEXCOORD1; };
            struct I { float4 cs:SV_POSITION; float2 uv:TEXCOORD0; float3 ws:TEXCOORD1; float3 n:TEXCOORD2; float4 t:TEXCOORD3; float2 l:TEXCOORD4; half3 sh:TEXCOORD5; };
            I V(A i) { I o; o.ws = TransformObjectToWorld(i.p.xyz); o.cs = TransformWorldToHClip(o.ws); o.uv = TRANSFORM_TEX(i.uv, _BaseMap); o.n = TransformObjectToWorldNormal(i.n); o.t = float4(TransformObjectToWorldDir(i.t.xyz), i.t.w * GetOddNegativeScale()); o.l = i.l * unity_LightmapST.xy + unity_LightmapST.zw; o.sh = SampleSHVertex(o.n); return o; }
            half4 P(I i, bool cara : SV_IsFrontFace) : SV_Target
            {
                half4 c = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv) * half4(_BaseColor.rgb, 1); half3 arm = SAMPLE_TEXTURE2D(_Arm, sampler_Arm, i.uv).rgb;
                half3 nt = UnpackNormalScale(SAMPLE_TEXTURE2D(_BumpMap, sampler_BumpMap, i.uv), _Rel); float3 N = normalize(i.n) * (cara ? 1 : -1), T = normalize(i.t.xyz), B = cross(i.n, T) * i.t.w;
                // mugre en espacio de mundo
                float2 w = abs(N.y) > .6 ? i.ws.xz : (abs(N.x) > abs(N.z) ? i.ws.zy : i.ws.xy); half4 g = SAMPLE_TEXTURE2D(_TnMugre, sampler_TnMugre, w * _MugreEsc); half g2 = SAMPLE_TEXTURE2D(_TnMugre, sampler_TnMugre, w * _MugreEsc * 3.7 + .37).r;
                half man = saturate((g.r * .65 + g2 * .5 - .42) * 2.4) * _Mugre; half cho = g.g * _Chorro; half bajo = _Mugre * saturate(1 - i.ws.y * 2.2) * (1 - saturate(abs(N.y) * 2)) * (.35 + g2 * .8);
                c.rgb *= lerp(1, half3(.42, .36, .28), saturate(man * .75 + cho * .8 + bajo * .7));
                half rug = saturate(arm.g * _Rug + _RugMas + man * .22 + cho * .2);
                half3 n = N; half ch = 0;
                #if _ESPEJO
                    half4 q = SAMPLE_TEXTURE2D(_TnMugre, sampler_TnMugre, i.ws.xz * .075 + .13); ch = smoothstep(.50, .62, q.b + (g2 - .5) * .10); nt.xy *= 1 - ch * .92; rug = lerp(rug, .035, ch); c.rgb *= lerp(1, .55, ch);
                #endif
                n = normalize(nt.x * T + nt.y * B + nt.z * N); half3 v = GetWorldSpaceNormalizeViewDir(i.ws); float2 su = GetNormalizedScreenSpaceUV(i.cs);
                InputData d = (InputData)0; d.positionWS = i.ws; d.positionCS = i.cs; d.normalWS = n; d.viewDirectionWS = v; d.normalizedScreenSpaceUV = su; d.shadowMask = 1; d.tangentToWorld = half3x3(T, B, N);
                SurfaceData s = (SurfaceData)0; s.albedo = c.rgb; s.metallic = saturate(arm.b * _MetX); s.smoothness = 1 - rug; s.alpha = 1; s.occlusion = 0; half al = 1;
                #if _VIDRIO
                    half suc = c.a; s.albedo = half3(.16, .165, .155) * suc; s.metallic = 0; s.smoothness = lerp(.97, .80, suc);
                #endif
                half3 r = UniversalFragmentPBR(d, s).rgb;
                BRDFData b; InitializeBRDFData(s.albedo, s.metallic, 0, s.smoothness, al, b); half nv = saturate(dot(n, v)); half fr = Pow4(1 - nv); half zona = i.ws.z < 0 ? _TnLuz.y : _TnLuz.x;
                #if defined(LIGHTMAP_ON)
                    half3 gi = SampleLightmap(i.l, n);
                #else
                    half3 gi = SampleSHPixel(i.sh, n);
                #endif
                half ao = arm.r;
                #if defined(_SCREEN_SPACE_OCCLUSION) && !_VIDRIO
                    ao *= SampleAmbientOcclusion(su);
                #endif
                r += (gi * zona + _TnAmb.rgb) * b.diffuse * ao;
                half3 rv = reflect(-v, n), e;
                #if _ESPEJO
                    float2 ru = float2(1 - su.x, su.y) + float2(-n.x, n.z) * .055; half lod = saturate(rug * 1.25) * 5.5; e = SAMPLE_TEXTURE2D_LOD(_TnRefl, sampler_TnRefl, ru, lod).rgb;
                #else
                    e = GlossyEnvironmentReflection(rv, i.ws, b.perceptualRoughness, 1, su) * zona;
                #endif
                r += e * EnvironmentBRDFSpecular(b, fr) * _Brillo * lerp(1, ao, .7);
                #if _VIDRIO
                    return half4(r, saturate(suc * .16 + fr * .25));
                #endif
                return half4(r, 1);
            }
            ENDHLSL
        }
        UsePass "Universal Render Pipeline/Lit/ShadowCaster"
        UsePass "Universal Render Pipeline/Lit/DepthOnly"
        UsePass "Universal Render Pipeline/Lit/DepthNormals"
        UsePass "Universal Render Pipeline/Lit/Meta"
    }
}
