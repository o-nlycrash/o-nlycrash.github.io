using UnityEngine; using UnityEngine.Rendering; using System.Collections.Generic;
// Fabrica de particulas y efectos.
public static class PraderaFx
{
    public static PraderaJuego J;
    static readonly List<ParticleSystemVertexStream> flujos = new() { ParticleSystemVertexStream.Position, ParticleSystemVertexStream.Color, ParticleSystemVertexStream.UV, ParticleSystemVertexStream.UV2, ParticleSystemVertexStream.AnimBlend, ParticleSystemVertexStream.AgePercent };
    public class P { public Material m; public bool humo; public int rafaga; public float tasa, vida = 1, vida2 = 1, tam = 1, tam2 = 1, vel, vel2, radio = .2f, crece = 1, grav, freno, dur = .2f, apagar = .5f, estira; public Color a = Color.white, b = Color.white; public ParticleSystemShapeType forma = ParticleSystemShapeType.Sphere; public float angulo = 25; public bool mundo = true, bucle; public int max = 400; public float metro; public Vector3 empuje; public float ruido; }
    public static ParticleSystem Crear(Transform padre, Vector3 pos, P p)
    {
        var go = new GameObject("fx"); go.SetActive(false); go.transform.SetParent(padre, false); if (padre) go.transform.localPosition = pos; else go.transform.position = pos; if (p.forma != ParticleSystemShapeType.Sphere) go.transform.rotation = Quaternion.Euler(-90, 0, 0);
        var s = go.AddComponent<ParticleSystem>(); var q = s.main; q.duration = p.dur; q.loop = p.bucle; q.startLifetime = new ParticleSystem.MinMaxCurve(p.vida, p.vida2); q.startSize = new ParticleSystem.MinMaxCurve(p.tam, p.tam2); q.startSpeed = new ParticleSystem.MinMaxCurve(p.vel, p.vel2); q.startRotation = p.estira > 0 ? 0 : new ParticleSystem.MinMaxCurve(-3.14f, 3.14f); q.startColor = new ParticleSystem.MinMaxGradient(p.a, p.b); q.gravityModifier = p.grav; q.maxParticles = p.max; q.simulationSpace = p.mundo ? ParticleSystemSimulationSpace.World : ParticleSystemSimulationSpace.Local; q.stopAction = p.bucle ? ParticleSystemStopAction.None : ParticleSystemStopAction.Destroy;
        var e = s.emission; e.rateOverTime = p.tasa; e.rateOverDistance = p.metro; if (p.rafaga > 0) e.SetBursts(new[] { new ParticleSystem.Burst(0, (short)p.rafaga) });
        var f = s.shape; f.shapeType = p.forma; f.radius = p.radio; f.angle = p.angulo;
        var z = s.sizeOverLifetime; z.enabled = true; z.size = new ParticleSystem.MinMaxCurve(1, new AnimationCurve(new Keyframe(0, 1 / Mathf.Max(p.crece, 1), 0, 3), new Keyframe(1, p.crece < 1 ? p.crece : 1)));
        if (p.freno > 0) { var l = s.limitVelocityOverLifetime; l.enabled = true; l.dampen = p.freno; l.limit = .3f; }
        if (p.empuje != Vector3.zero) { var v = s.velocityOverLifetime; v.enabled = true; v.space = ParticleSystemSimulationSpace.World; v.x = p.empuje.x; v.y = p.empuje.y; v.z = p.empuje.z; }
        if (p.ruido > 0) { var n = s.noise; n.enabled = true; n.strength = p.ruido; n.frequency = .6f; }
        var c = s.colorOverLifetime; c.enabled = true; var g = new Gradient(); g.SetKeys(new[] { new GradientColorKey(Color.white, 0) }, new[] { new GradientAlphaKey(0, 0), new GradientAlphaKey(1, .06f), new GradientAlphaKey(1, p.apagar), new GradientAlphaKey(0, 1) }); c.color = g;
        var r = go.GetComponent<ParticleSystemRenderer>(); r.sharedMaterial = p.m; r.shadowCastingMode = ShadowCastingMode.Off; r.receiveShadows = false; r.maxParticleSize = 4;
        if (p.estira > 0) { r.renderMode = ParticleSystemRenderMode.Stretch; r.velocityScale = p.estira; r.lengthScale = 1; }
        if (p.humo) { var t = s.textureSheetAnimation; t.enabled = true; t.numTilesX = 4; t.numTilesY = 4; t.frameOverTime = new ParticleSystem.MinMaxCurve(1, AnimationCurve.Linear(0, 0, 1, .999f)); r.SetActiveVertexStreams(flujos); r.sortMode = ParticleSystemSortMode.OldestInFront; }
        go.SetActive(true); s.Play(); return s;
    }
    static Color K(float r, float g, float b, float a = 1) => new Color(r, g, b, a);
    public static ParticleSystem FuegoCola(Transform t, float s, float tasa) => Crear(t, Vector3.zero, new P { m = J.mFlama, humo = true, bucle = true, tasa = tasa, vida = .28f, vida2 = .55f, tam = 1.1f * s, tam2 = 1.9f * s, vel = .1f, vel2 = .8f * s, radio = .16f * s, crece = 1.5f, a = K(.12f, .1f, .1f), b = K(.2f, .17f, .16f), apagar = .4f });
    public static ParticleSystem Chispas(Transform t, float s, float tasa) => Crear(t, Vector3.zero, new P { m = J.mPunto, bucle = true, tasa = tasa, vida = .35f, vida2 = .9f, tam = .05f * s, tam2 = .13f * s, vel = .5f * s, vel2 = 2.4f * s, radio = .25f * s, crece = .1f, grav = .15f, a = K(1, .62f, .2f), b = K(1, .3f, .06f), ruido = 1.2f });
    public static void Impacto(Vector3 p, float s)
    {
        Crear(null, p, new P { m = J.mFuego, humo = true, rafaga = 9, vida = .4f, vida2 = .8f, tam = 1.6f * s, tam2 = 2.7f * s, vel = 1.5f * s, vel2 = 4.5f * s, radio = .25f * s, crece = 2.2f, freno = .12f, a = K(.13f, .11f, .1f), b = K(.24f, .2f, .18f), apagar = .45f });
        Crear(null, p, new P { m = J.mPunto, rafaga = (int)(26 * s), vida = .3f, vida2 = .8f, tam = .06f * s, tam2 = .15f * s, vel = 5 * s, vel2 = 15 * s, radio = .2f, crece = .1f, grav = 1.1f, freno = .06f, a = K(1, .75f, .3f), b = K(1, .35f, .08f), estira = .035f });
        Crear(null, p, new P { m = J.mPunto, rafaga = 1, vida = .16f, vida2 = .16f, tam = 5 * s, tam2 = 5 * s, crece = 1, a = K(1, .6f, .25f), b = K(1, .6f, .25f), apagar = .2f });
        J.Luz(p + Vector3.up * .4f, 7 * s, new Color(5, 1.9f, .5f), .35f);
    }
    public static void Polvo(Vector3 p, float s, int n)
    {
        Crear(null, p + Vector3.up * .3f, new P { m = J.mHumo, humo = true, rafaga = n, vida = .9f, vida2 = 1.9f, tam = 1.6f * s, tam2 = 3 * s, vel = 2 * s, vel2 = 6.5f * s, radio = .6f * s, forma = ParticleSystemShapeType.Circle, crece = 2, freno = .1f, a = K(.42f, .35f, .26f, .75f), b = K(.3f, .26f, .2f, .75f), apagar = .3f });
        Crear(null, p + Vector3.up * .2f, new P { m = J.mPunto, rafaga = 0 });
    }
    public static GameObject Disco(Vector3 p, float r, int modo, Color c, float vida, float alto = .25f)
    {
        var g = new GameObject("disco"); g.transform.position = p + Vector3.up * alto; g.AddComponent<MeshFilter>().sharedMesh = J.PlanoSuelo(p, r); var re = g.AddComponent<MeshRenderer>(); re.sharedMaterial = J.mDisco; re.shadowCastingMode = ShadowCastingMode.Off;
        var a = g.AddComponent<PraderaAnillo>(); a.modo = modo; a.color = c; a.vida = vida; a.Poner(0); return g;
    }
}
public class PraderaAnillo : MonoBehaviour
{
    public int modo; public Color color; public float vida = 1, fundir = .15f; float t; MaterialPropertyBlock b; Renderer r;
    public void Poner(float k) { if (b == null) { b = new MaterialPropertyBlock(); r = GetComponent<Renderer>(); } var c = color; if (modo != 2) c.a = Mathf.Clamp01((vida - t) / Mathf.Max(fundir, .01f)); b.SetColor("_Color", c); b.SetFloat("_Modo", modo); b.SetFloat("_T", modo == 1 ? Mathf.Min(1, k * vida / .6f) : k); r.SetPropertyBlock(b); }
    void Update() { t += Time.deltaTime; if (t >= vida) { Destroy(gameObject); return; } Poner(t / vida); }
}
