float Az(float2 p) { float3 q = frac(float3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return frac((q.x + q.y) * q.z); }
float2 Curva(float2 u) { float2 c = u * 2 - 1; c *= 1 + dot(c, c) * .045; return c * .5 + .5; }
float2 Sacude(float2 u, float s, float t) { float f = floor(u.y * 60); float k = 1 - s; u.x += (Az(float2(f, floor(t * 18))) - .5) * (.004 + k * .20) * step(.93 - k * .8, Az(float2(f * .7, floor(t * 9)))); u.y = frac(u.y + step(.985, Az(float2(floor(t * 5), 3))) * .04 * (1 + k * 6)); return u; }
half3 Crt(half3 c, float2 u, float s, float t)
{
    half l = dot(c, half3(.35, .5, .15)); l = pow(saturate(l * 2.6), .72); half n = Az(floor(u * float2(340, 250)) + fmod(floor(t * 24), 61) * 11.7); l = lerp(n * .85, l * .92 + (n - .5) * .10, s);
    l += .05 * smoothstep(.06, 0, abs(frac(u.y + t * .13) - .5)); l *= .82 + .18 * sin(u.y * 480); float2 q = u * (1 - u); l *= saturate(pow(q.x * q.y * 18, .32)); l *= step(0, u.x) * step(u.x, 1) * step(0, u.y) * step(u.y, 1);
    return l * half3(.80, 1, .90);
}
