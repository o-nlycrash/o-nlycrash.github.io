using System.Collections.Generic; using UnityEngine; using UnityEngine.Rendering;
// Forma del valle y mallas hechas con codigo (suelo, montanas, arboles, hierba, meteorito).
public static class PraderaMundo
{
    public const float TAM = 480f; public const int N = 321; public const float C = 1.5f;
    static float[] alt; static float P(float x, float y) => Mathf.PerlinNoise(x + 531.3f, y + 217.9f);
    static float SS(float a, float b, float x) { x = Mathf.Clamp01((x - a) / (b - a)); return x * x * (3 - 2 * x); }
    public static float Camino(float x, float z) { float cx = Mathf.Sin(z * .035f) * 9f + Mathf.Sin(z * .011f + 1) * 14f - 11f; return z > 2 ? 99 : Mathf.Abs(x - cx) * .93f; }
    static float Calc(float x, float z)
    {
        float r = Mathf.Sqrt(x * x + z * z); float k = SS(34, 215, r);
        float h = (P(x * .008f, z * .008f) - .42f) * 46f * k + (P(x * .022f, z * .022f) - .5f) * 13f * SS(26, 120, r) + (P(x * .07f, z * .07f) - .5f) * 1.5f + k * k * 9f;
        float ca = Camino(x, z); h -= .22f * (1 - SS(.6f, 2.4f, ca)); return h;
    }
    static void Prep() { if (alt != null && alt.Length == N * N) return; alt = new float[N * N]; for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) alt[j * N + i] = Calc((i - 160) * C, (j - 160) * C); }
    public static float H(float x, float z)
    {
        Prep(); float u = Mathf.Clamp(x / C + 160, 0, N - 1.001f), v = Mathf.Clamp(z / C + 160, 0, N - 1.001f); int i = (int)u, j = (int)v; u -= i; v -= j;
        return Mathf.Lerp(Mathf.Lerp(alt[j * N + i], alt[j * N + i + 1], u), Mathf.Lerp(alt[(j + 1) * N + i], alt[(j + 1) * N + i + 1], u), v);
    }
    public static Vector3 En(float x, float z, float y = 0) => new Vector3(x, H(x, z) + y, z);
    public static Vector3 Normal(float x, float z) => new Vector3(H(x - 1, z) - H(x + 1, z), 2, H(x, z - 1) - H(x, z + 1)).normalized;
    public static Texture2D TexAltura()
    {
        Prep(); var t = new Texture2D(N, N, TextureFormat.RGHalf, false, true) { wrapMode = TextureWrapMode.Clamp, filterMode = FilterMode.Bilinear, name = "altura" };
        var d = new ushort[N * N * 2];
        for (int j = 0; j < N; j++) for (int i = 0; i < N; i++)
            {
                float x = (i - 160) * C, z = (j - 160) * C; float s = 1 - Normal(x, z).y; float g = SS(1.0f, 2.6f, Camino(x, z) + (P(x * .5f, z * .5f) - .5f) * 1.6f) * (1 - SS(.24f, .36f, s));
                d[(j * N + i) * 2] = Mathf.FloatToHalf(alt[j * N + i]); d[(j * N + i) * 2 + 1] = Mathf.FloatToHalf(g);
            }
        t.SetPixelData(d, 0); t.Apply(false); return t;
    }
    static Mesh Malla(string n, List<Vector3> v, List<Vector3> no, List<int> t) { var m = new Mesh { name = n, indexFormat = IndexFormat.UInt32 }; m.SetVertices(v); m.SetTriangles(t, 0); if (no != null) m.SetNormals(no); else m.RecalculateNormals(); m.RecalculateBounds(); return m; }
    public static Mesh Suelo()
    {
        Prep(); var v = new List<Vector3>(); var t = new List<int>();
        for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) v.Add(new Vector3((i - 160) * C, alt[j * N + i], (j - 160) * C));
        for (int j = 0; j < N - 1; j++) for (int i = 0; i < N - 1; i++) { int a = j * N + i; t.Add(a); t.Add(a + N); t.Add(a + N + 1); t.Add(a); t.Add(a + N + 1); t.Add(a + 1); }
        return Malla("suelo", v, null, t);
    }
    static float Risco(float x, float z) { float s = 0, a = 1, f = .0021f, w = 1; for (int o = 0; o < 6; o++) { float n = 1 - Mathf.Abs(P(x * f + o * 7, z * f - o * 5) * 2 - 1); n *= n * w; w = Mathf.Clamp01(n * 1.7f); s += n * a; a *= .5f; f *= 2.05f; } return s; }
    public static Mesh Lejos()
    {
        const int A = 420, R = 74; var v = new List<Vector3>(); var t = new List<int>();
        for (int j = 0; j <= R; j++) for (int i = 0; i <= A; i++)
            {
                float q = j / (float)R, r = Mathf.Lerp(214, 1750, q * q * .75f + q * .25f), an = i / (float)A * Mathf.PI * 2; if (i == A) an = 0; float x = Mathf.Cos(an) * r, z = Mathf.Sin(an) * r;
                float b = H(Mathf.Clamp(x, -239, 239), Mathf.Clamp(z, -239, 239)); float m = SS(300, 1050, r); float lado = .55f + .6f * P(Mathf.Cos(an) * 1.6f + 9, Mathf.Sin(an) * 1.6f + 9);
                float h = b * (1 - m) - 2.5f * (1 - SS(214, 330, r)) + Risco(x, z) * m * 190f * lado + (P(x * .006f, z * .006f) - .4f) * 26 * SS(240, 420, r); v.Add(new Vector3(x, h, z));
            }
        for (int j = 0; j < R; j++) for (int i = 0; i < A; i++) { int a = j * (A + 1) + i, b = a + A + 1; t.Add(a); t.Add(a + 1); t.Add(b + 1); t.Add(a); t.Add(b + 1); t.Add(b); }
        return Malla("montanas", v, null, t);
    }
    // --- hierba: parche con briznas (raiz en uv0, datos en uv1)
    public static Mesh Hierba(float lado, int num, int seg, float flores, int sem)
    {
        var r = new System.Random(sem); float F() => (float)r.NextDouble(); var v = new List<Vector3>(); var u = new List<Vector2>(); var d = new List<Vector4>(); var t = new List<int>();
        int g = Mathf.CeilToInt(Mathf.Sqrt(num));
        for (int k = 0; k < g * g; k++)
        {
            var ra = new Vector2((k % g + F()) / g - .5f, (k / g + F()) / g - .5f) * lado; float an = F() * 6.283f, h = F(); bool fl = F() < flores; int b = v.Count; var da = new Vector4(an, h, fl ? 1 : 0, 0);
            for (int s = 0; s < seg; s++) { float y = s / (float)seg; v.Add(new Vector3(-1, y, 0)); v.Add(new Vector3(1, y, 0)); u.Add(ra); u.Add(ra); d.Add(da); d.Add(da); if (s > 0) { int q = b + s * 2; t.AddRange(new[] { q - 2, q, q - 1, q - 1, q, q + 1 }); } }
            v.Add(new Vector3(0, 1, 0)); u.Add(ra); d.Add(da); int e = b + seg * 2; t.AddRange(new[] { e - 2, e, e - 1 });
            if (fl) { int q = v.Count; da.w = 1; for (int s = 0; s < 4; s++) { v.Add(new Vector3((s & 1) * 2 - 1, 1, (s >> 1) * 2 - 1)); u.Add(ra); d.Add(da); } t.AddRange(new[] { q, q + 2, q + 1, q + 1, q + 2, q + 3 }); }
        }
        var m = new Mesh { name = "hierba" + num, indexFormat = IndexFormat.UInt32 }; m.SetVertices(v); m.SetUVs(0, u); m.SetUVs(1, d); m.SetTriangles(t, 0); m.bounds = new Bounds(Vector3.zero, new Vector3(lado + 2, 80, lado + 2)); return m;
    }
    // --- arboles
    class MB { public List<Vector3> v = new(), n = new(); public List<Vector2> u = new(); public List<Color> c = new(); public List<int> t0 = new(), t1 = new(); }
    static void Tubo(MB m, Vector3 a, Vector3 b, float ra, float rb, int l) { int k = m.v.Count; var d = (b - a).normalized; var x = Vector3.Cross(d, Mathf.Abs(d.y) > .9f ? Vector3.right : Vector3.up).normalized; var y = Vector3.Cross(d, x); for (int j = 0; j < 2; j++) for (int i = 0; i <= l; i++) { float an = i * 6.2832f / l; var q = x * Mathf.Cos(an) + y * Mathf.Sin(an); m.v.Add((j == 0 ? a : b) + q * (j == 0 ? ra : rb)); m.n.Add(q); m.u.Add(new Vector2(i / (float)l * 2, j * (b - a).magnitude * .4f)); m.c.Add(new Color(1, 0, 0)); } for (int i = 0; i < l; i++) { int p = k + i, q = p + l + 1; m.t0.AddRange(new[] { p, p + 1, q + 1, p, q + 1, q }); } }
    static Mesh Fin(MB m, string n) { var o = new Mesh { name = n, indexFormat = IndexFormat.UInt32 }; o.SetVertices(m.v); o.SetNormals(m.n); o.SetUVs(0, m.u); o.SetColors(m.c); o.subMeshCount = 2; o.SetTriangles(m.t0, 0); o.SetTriangles(m.t1, 1); o.RecalculateBounds(); return o; }
    public static Mesh Pino(int sem)
    {
        var r = new System.Random(sem); float F() => (float)r.NextDouble(); var m = new MB(); float H0 = 11 + F() * 4; Tubo(m, Vector3.down * .5f, Vector3.up * H0 * .93f, .34f, .03f, 7); int an = 17;
        for (int k = 0; k < an; k++)
        {
            float q = k / (an - 1f), y = Mathf.Lerp(1.5f, H0, Mathf.Pow(q, .92f)), L = Mathf.Lerp(3.7f, .85f, Mathf.Pow(q, .85f)) * (.88f + F() * .24f); int nb = q > .85f ? 5 : 8; float a0 = F() * 6.28f;
            for (int i = 0; i < nb; i++)
            {
                float a = a0 + i * 6.2832f / nb + (F() - .5f) * .35f, l = L * (.85f + F() * .3f), cae = Mathf.Lerp(.42f, -.25f, q); var d = new Vector3(Mathf.Cos(a), 0, Mathf.Sin(a)); var s = new Vector3(-d.z, 0, d.x) * l * .42f; int b = m.v.Count;
                for (int j = 0; j < 3; j++) { float w = j / 2f; var p = Vector3.up * (y - cae * l * w * w * 1.1f - w * .1f * l) + d * l * w; for (int e = -1; e <= 1; e += 2) { m.v.Add(p + s * e + Vector3.down * .10f * l); m.n.Add((d * (.45f + .4f * w) + Vector3.up * .75f + s.normalized * e * .25f).normalized); m.u.Add(new Vector2(w, e * .5f + .5f)); m.c.Add(new Color(.30f + .55f * w + .15f * q, w, .35f)); } }
                for (int j = 0; j < 2; j++) { int g = b + j * 2; m.t1.AddRange(new[] { g, g + 2, g + 1, g + 1, g + 2, g + 3 }); }
            }
        }
        return Fin(m, "pino" + sem);
    }
    public static Mesh Roble(int sem)
    {
        var r = new System.Random(sem); float F() => (float)r.NextDouble(); var m = new MB(); float al = 3.4f + F(); var top = new Vector3(F() - .5f, al, F() - .5f); Tubo(m, Vector3.down * .5f, top, .52f, .33f, 8);
        var cs = new List<Vector4>(); int nb = 7; for (int i = 0; i < nb; i++) { float a = i * 6.2832f / (nb - 1) + F() * .6f; float rr = i == 0 ? 0 : 1.9f + F() * .9f; var c = top + new Vector3(Mathf.Cos(a) * rr, i == 0 ? 3.1f : 1.0f + F() * 1.7f, Mathf.Sin(a) * rr); Tubo(m, top * .97f, c, .2f, .05f, 5); cs.Add(new Vector4(c.x, c.y, c.z, i == 0 ? 2.0f : 1.6f + F() * .5f)); }
        var ce = top + Vector3.up * 1.5f;
        foreach (var c4 in cs) { Vector3 c = c4; for (int i = 0; i < 44; i++) { var d = Dir(F(), F()); if (d.y < -.55f) d.y *= -1; var p = c + d * c4.w * (.72f + F() * .34f); var no = ((p - ce) * .55f + d * .9f + Vector3.up * .5f).normalized; var fr = Dir(F(), F()); fr = (fr + d * .9f).normalized; var x = Vector3.Cross(fr, Dir(F(), F())).normalized; var y = Vector3.Cross(fr, x); float s = .78f + F() * .42f; int b = m.v.Count; float ao = Mathf.Clamp01(.32f + (p.y - al) / 5.2f * .55f + Vector3.Dot(d, (p - ce).normalized) * .28f); for (int k = 0; k < 4; k++) { m.v.Add(p + x * ((k & 1) * 2 - 1) * s + y * ((k >> 1) * 2 - 1) * s); m.n.Add(no); m.u.Add(new Vector2(k & 1, k >> 1)); m.c.Add(new Color(ao, 1, 1)); } m.t1.AddRange(new[] { b, b + 2, b + 1, b + 1, b + 2, b + 3 }); } }
        return Fin(m, "roble" + sem);
    }
    static Vector3 Dir(float a, float b) { float z = a * 2 - 1, s = Mathf.Sqrt(1 - z * z); return new Vector3(Mathf.Cos(b * 6.2832f) * s, z, Mathf.Sin(b * 6.2832f) * s); }
    public static Mesh Meteoro(int sub, int sem)
    {
        float g = (1 + Mathf.Sqrt(5)) / 2; var v = new List<Vector3> { new(-1, g, 0), new(1, g, 0), new(-1, -g, 0), new(1, -g, 0), new(0, -1, g), new(0, 1, g), new(0, -1, -g), new(0, 1, -g), new(g, 0, -1), new(g, 0, 1), new(-g, 0, -1), new(-g, 0, 1) };
        var t = new List<int> { 0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1 };
        for (int i = 0; i < v.Count; i++) v[i] = v[i].normalized;
        for (int s = 0; s < sub; s++) { var c = new Dictionary<long, int>(); var q = new List<int>(); int M(int a, int b) { long k = a < b ? ((long)a << 32) | (uint)b : ((long)b << 32) | (uint)a; if (!c.TryGetValue(k, out int i)) { i = v.Count; v.Add(((v[a] + v[b]) / 2).normalized); c[k] = i; } return i; } for (int i = 0; i < t.Count; i += 3) { int a = M(t[i], t[i + 1]), b = M(t[i + 1], t[i + 2]), d = M(t[i + 2], t[i]); q.AddRange(new[] { t[i], a, d, t[i + 1], b, a, t[i + 2], d, b, a, b, d }); } t = q; }
        var r = new System.Random(sem); var pl = new Vector4[26]; for (int i = 0; i < 26; i++) { var d = Dir((float)r.NextDouble(), (float)r.NextDouble()); pl[i] = new Vector4(d.x, d.y, d.z, .74f + (float)r.NextDouble() * .18f); }
        for (int i = 0; i < v.Count; i++) { var p = v[i]; float k = 1; foreach (var q in pl) { float d = Vector3.Dot(p, q); if (d * 1f > q.w) k = Mathf.Min(k, q.w / d); } k *= 1 + (Mathf.PerlinNoise(p.x * 3 + 20, p.y * 3 + p.z * 2 + 20) - .5f) * .22f; v[i] = p * k; }
        return Malla("meteoro", v, null, t);
    }
}
