using System; using System.Collections; using System.Collections.Generic; using UnityEngine; using UnityEngine.InputSystem; using UnityEngine.Rendering; using UnityEngine.Rendering.Universal; using UnityEngine.UI;

[DefaultExecutionOrder(-50)]
public class PraderaJuego : MonoBehaviour
{
    [Header("Mundo")] public Light sol; public Texture2D ruido; public Material mPasto, mMeteoro, mFuego, mFlama, mExpl, mHumo, mPunto, mDisco, mEstela, mRoca; public Mesh roca;
    public UniversalRenderPipelineAsset[] calidades; public Volume volumen; public Transform[] obstaculos; public float[] radios;
    [Header("Personajes")] public Transform mago, coloso, baston; public Animator aMago, aColoso; public Transform manoD;
    [Header("Interfaz")] public Font titulo, texto; public Sprite[] iconos; public Sprite circulo, aro, panel; public AudioClip[] sonidos; public string version = "0.5";
    public static PraderaJuego Yo;
    Camera cam; Transform camT; Texture2D texAlt; Mesh[] hierba; Material[] mat; float yaw = 8, pitch = 11, dist = 5.6f, tiembla; Vector3 foco;
    // jugador
    Vector3 pos, vel; float vMago = 100, vidaM = 100, giro, velAn; float[] cd = new float[4], cdMax = { .44f, 3.5f, 1.6f, 14f }; float esq, invul, lanzando, muerto; Vector3 dirEsq; Transform punta; float pesoArriba;
    // jefe
    Vector3 pj; float vidaJ = 4000, vidaJMax = 4000, tJ = 2, giroJ = 180; int estJ; bool jefeMuerto, despierto; float golpeJ;
    // luces y quemas
    class Lz { public Vector3 p; public float r, t, d; public Color c; public Transform s; public float onda; } readonly List<Lz> luces = new(); Vector4[] vL = new Vector4[6], vC = new Vector4[6], vQ = new Vector4[6], vK = new Vector4[6]; float[] tQ = new float[6]; int iq; Vector4 grieta; float oscuro, oscuroObj; bool cayo; float ondaR = -1; Vector3 ondaP;
    Color solC; float solI; Color[] amb; ColorAdjustments ajuste; Bloom bloom; AudioSource au; Light puntoLuz;
    // entrada
    Vector2 joy; bool disparo; readonly bool[] boton = new bool[4]; int dedoCam = -1; public bool tactil; bool saltar;
    static readonly int[] TAMP = { 5, 10, 20 }; int nivel = 0; float fps = 60;

    void Awake()
    {
        Yo = this; PraderaFx.J = this; Application.runInBackground = true; cam = Camera.main; camT = cam.transform; au = gameObject.AddComponent<AudioSource>(); au.spatialBlend = 0;
        var am = gameObject.AddComponent<AudioSource>(); am.clip = S("s_viento"); am.loop = true; am.volume = .22f; am.Play();
        tactil = Application.isMobilePlatform || (Application.platform == RuntimePlatform.WebGLPlayer && Touchscreen.current != null && Mouse.current == null); if (!Application.isEditor) nivel = PlayerPrefs.GetInt("prCalidad", tactil ? 1 : 0);
        solC = sol.color; solI = sol.intensity; amb = new[] { RenderSettings.ambientSkyColor, RenderSettings.ambientEquatorColor, RenderSettings.ambientGroundColor, RenderSettings.fogColor };
        volumen.profile.TryGet(out ajuste); volumen.profile.TryGet(out bloom);
        Hierba(); Calidad(nivel); Globales();
        pos = PraderaMundo.En(-2, -27); pj = PraderaMundo.En(2, 9); foco = pos + Vector3.up * 1.5f;
        punta = new GameObject("punta").transform; punta.SetParent(baston, false); punta.localPosition = PuntaLocal();
        puntoLuz = punta.gameObject.AddComponent<Light>(); puntoLuz.range = 5; puntoLuz.color = new Color(1, .5f, .15f); puntoLuz.intensity = 3; PraderaFx.Chispas(punta, .5f, 9);
        gameObject.AddComponent<PraderaUI>().Montar(this);
#if UNITY_STANDALONE && !UNITY_EDITOR
        var ar = Environment.GetCommandLineArgs(); int ip = Array.IndexOf(ar, "-prueba"); if (ip >= 0 && ip + 1 < ar.Length) { carpeta = ar[ip + 1]; StartCoroutine(Demo()); }
#endif
    }
    Vector3 PuntaLocal() { var mf = baston.GetComponentInChildren<MeshFilter>(); var b = mf.sharedMesh.bounds; Vector3 mejor = Vector3.zero; float y = -1e9f; for (int i = 0; i < 8; i++) { var c = b.center + Vector3.Scale(b.extents, new Vector3((i & 1) * 2 - 1, (i >> 1 & 1) * 2 - 1, (i >> 2) * 2 - 1)); var l = baston.InverseTransformPoint(mf.transform.TransformPoint(c)); if (l.y > y) { y = l.y; mejor = l; } } return new Vector3(0, y * .93f, 0); }
    void Hierba() { hierba = new[] { PraderaMundo.Hierba(5, 1900, 3, .006f, 1), PraderaMundo.Hierba(10, 1500, 2, .012f, 2), PraderaMundo.Hierba(20, 1500, 1, .0f, 3) }; mat = new Material[3]; }
    public string NombreCalidad => new[] { "Alta", "Media", "Baja" }[nivel];
    public void SigCalidad() { Calidad((nivel + 1) % 3); PlayerPrefs.SetInt("prCalidad", nivel); }
    float[] fin;
    void Calidad(int n)
    {
        nivel = n; QualitySettings.renderPipeline = calidades[Mathf.Min(n, calidades.Length - 1)]; Application.targetFrameRate = tactil ? 60 : -1; 
        fin = n == 0 ? new[] { 26f, 62, 150 } : n == 1 ? new[] { 15f, 42, 105 } : new[] { 9f, 28, 70 };
        for (int i = 0; i < 3; i++) { if (!mat[i]) mat[i] = new Material(mPasto) { enableInstancing = true }; mat[i].SetFloat("_Cerca", fin[i]); mat[i].SetFloat("_Desde", i == 0 ? 0 : fin[i - 1] * .84f); mat[i].SetFloat("_Ancho", new[] { 1f, 1.9f, 4.2f }[i]); }
    }
    void Globales()
    {
        if (!texAlt) texAlt = PraderaMundo.TexAltura(); Shader.SetGlobalTexture("_PrAltura", texAlt); Shader.SetGlobalTexture("_PrRuido", ruido); Shader.SetGlobalVector("_PrMundo", new Vector4(PraderaMundo.TAM, PraderaMundo.N)); Shader.SetGlobalVector("_PrSol", -sol.transform.forward);
    }
    public AudioClip S(string n) { foreach (var s in sonidos) if (s && s.name == n) return s; return null; }
    public void Son(string n, float v = 1, float t = 1) { var s = S(n); if (!s) return; au.pitch = t; au.PlayOneShot(s, v); }
    public void Luz(Vector3 p, float r, Color c, float d) { luces.Add(new Lz { p = p, r = r, c = c, d = d }); }
    Lz LuzSigue(Transform t, float r, Color c) { var l = new Lz { s = t, r = r, c = c, d = 1e9f }; luces.Add(l); return l; }
    public Mesh PlanoSuelo(Vector3 p, float r)
    {
        const int G = 18; var v = new Vector3[(G + 1) * (G + 1)]; var u = new Vector2[v.Length]; var t = new int[G * G * 6]; float y0 = p.y; int k = 0;
        for (int j = 0; j <= G; j++) for (int i = 0; i <= G; i++) { float x = (i / (float)G * 2 - 1) * r, z = (j / (float)G * 2 - 1) * r; v[j * (G + 1) + i] = new Vector3(x, PraderaMundo.H(p.x + x, p.z + z) - y0, z); u[j * (G + 1) + i] = new Vector2(i / (float)G, j / (float)G); }
        for (int j = 0; j < G; j++) for (int i = 0; i < G; i++) { int a = j * (G + 1) + i; t[k++] = a; t[k++] = a + G + 1; t[k++] = a + 1; t[k++] = a + 1; t[k++] = a + G + 1; t[k++] = a + G + 2; }
        var m = new Mesh { vertices = v, uv = u, triangles = t }; var c = new Color[v.Length]; Array.Fill(c, Color.white); m.colors = c; m.RecalculateBounds(); return m;
    }
    public void Temblor(float f) { tiembla = Mathf.Min(1.4f, Mathf.Max(tiembla, f)); }
    void Quemar(Vector3 p, float r, float calor) { vQ[iq] = new Vector4(p.x, p.y, p.z, r); vK[iq].x = calor; tQ[iq] = Time.time; iq = (iq + 1) % 6; }

    // ------------------------------------------------------------------ bucle
    void Update()
    {
        float d = Time.deltaTime; fps = Mathf.Lerp(fps, 1 / Mathf.Max(Time.unscaledDeltaTime, .0001f), .05f); Entrada(d); Jugador(d); Jefe(d); Ambiente(d); 
        PraderaUI.Yo.Datos(vMago / vidaM, vidaJ / vidaJMax, cd, cdMax, Mathf.RoundToInt(fps));
    }
    Quaternion bRot; bool bOk; Vector3 bDir = Vector3.up; string gesto = "";
    void Baston()
    {
        if (!bOk) { bRot = baston.localRotation; bOk = true; } baston.localRotation = bRot; if (muerto > 0 || esq > 0) { bDir = baston.up; manoAnt = manoD.position; return; } float d = Mathf.Max(Time.deltaTime, .0001f); var f = Quaternion.Euler(0, giro, 0); Vector3 t; float w = Mathf.Lerp(.8f, .55f, velAn);
        var mv = (manoD.position - manoAnt) / d - velH; manoAnt = manoD.position; manoV = Vector3.Lerp(manoV, Vector3.ClampMagnitude(mv, 4), 1 - Mathf.Exp(-10 * d));
        if (lanzando > 0) { var a = (Objetivo() - punta.position).normalized; t = gesto == "Invocar" ? Vector3.up + f * Vector3.forward * .25f : a * .85f + Vector3.up * .55f; w = Mathf.Lerp(w, .88f, pesoArriba); } else t = Vector3.up + f * new Vector3(.12f, 0, .22f + velAn * .55f); t = t.normalized - manoV * .06f; bDir = Vector3.Slerp(bDir, t.normalized, 1 - Mathf.Exp(-9 * d)).normalized; var q = Quaternion.FromToRotation(baston.up, bDir) * baston.rotation; baston.rotation = Quaternion.Slerp(baston.rotation, q, w);
    }
    void LateUpdate() { Cuerpo(); Baston(); Camara(); DibujaHierba(); }
    void Entrada(float d)
    {
        var k = Keyboard.current; var m = Mouse.current; joy = PraderaUI.Yo.joy; disparo = PraderaUI.Yo.pulsado[0]; for (int i = 1; i < 4; i++) { boton[i] = PraderaUI.Yo.toque[i]; PraderaUI.Yo.toque[i] = false; } saltar = PraderaUI.Yo.toque[4]; PraderaUI.Yo.toque[4] = false;
        if (k != null) { Vector2 q = new((k.dKey.isPressed ? 1 : 0) - (k.aKey.isPressed ? 1 : 0), (k.wKey.isPressed ? 1 : 0) - (k.sKey.isPressed ? 1 : 0)); if (q != Vector2.zero) joy = q.normalized; boton[1] |= k.digit1Key.wasPressedThisFrame || k.qKey.wasPressedThisFrame; boton[2] |= k.leftShiftKey.wasPressedThisFrame; boton[3] |= k.rKey.wasPressedThisFrame || k.digit2Key.wasPressedThisFrame; saltar |= k.spaceKey.wasPressedThisFrame; if (k.escapeKey.wasPressedThisFrame) Cursor.lockState = CursorLockMode.None; }
        if (m != null && !tactil)
        {
            if (m.leftButton.wasPressedThisFrame && Cursor.lockState != CursorLockMode.Locked && !PraderaUI.Yo.Encima(m.position.ReadValue())) Cursor.lockState = CursorLockMode.Locked;
            if (Cursor.lockState == CursorLockMode.Locked) { var q = m.delta.ReadValue(); yaw += q.x * .11f; pitch -= q.y * .09f; disparo |= m.leftButton.isPressed; boton[1] |= m.rightButton.wasPressedThisFrame; }
            dist = Mathf.Clamp(dist - m.scroll.ReadValue().y * .35f, 3, 12);
        }
        var gir = PraderaUI.Yo.giro; PraderaUI.Yo.giro = Vector2.zero; float e = 210f / Mathf.Max(Screen.height, 1); yaw += gir.x * e; pitch = Mathf.Clamp(pitch - gir.y * e * .8f, -28, 62);
        if (demo) { joy = dJoy; disparo = dDisparo; for (int i = 1; i < 4; i++) { boton[i] = dBoton[i]; dBoton[i] = false; } saltar = dSalta; dSalta = false; }
    }
    static float Suave(float a, float b, float v, float d) => Mathf.Lerp(a, b, 1 - Mathf.Exp(-v * d));
    void Jugador(float d)
    {
        for (int i = 0; i < 4; i++) cd[i] = Mathf.Max(0, cd[i] - d); invul -= d; lanzando -= d; heridoT -= d;
        if (muerto > 0) { muerto -= d; if (muerto <= 0) { vMago = vidaM; pos = PraderaMundo.En(-2, -27); aMago.CrossFadeInFixedTime("Mov", .1f, 0); PraderaUI.Yo.Aviso(""); } }
        var f = Quaternion.Euler(0, yaw, 0); var quiere = f * new Vector3(joy.x, 0, joy.y); if (muerto > 0) quiere = Vector3.zero; float v = lanzando > 0 ? 4.3f : 6.2f; float suelo0 = PraderaMundo.H(pos.x, pos.z); bool aire = pos.y > suelo0 + .06f;
        if (muerto <= 0)
        {
            if (disparo && cd[0] <= 0 && esq <= 0) { cd[0] = cdMax[0]; StartCoroutine(Basico()); }
            if (boton[1] && cd[1] <= 0 && esq <= 0) { cd[1] = cdMax[1]; StartCoroutine(Lanza()); }
            if (boton[2] && cd[2] <= 0) { cd[2] = cdMax[2]; esq = ESQ; invul = .6f; lanzando = 0; dirEsq = quiere.sqrMagnitude > .05f ? quiere.normalized : Quaternion.Euler(0, giro, 0) * Vector3.forward; Son("s_esquive", .8f); aMago.CrossFadeInFixedTime("Rodar", .07f, 0, 0); Rastro(); }
            if (boton[3] && cd[3] <= 0 && esq <= 0) { cd[3] = cdMax[3]; StartCoroutine(Meteoro(Objetivo())); }
            if (saltar && !aire && esq <= 0) { vel.y = 7.2f; enAire = true; aMago.CrossFadeInFixedTime("Saltar", .08f, 0, 0); }
        }
        // velocidad con peso: acelera y frena en vez de cambiar de golpe
        if (esq > 0) { float k = 1 - esq / ESQ; esq -= d; velH = dirEsq * Mathf.Lerp(14.5f, 5.5f, k * k); if (UnityEngine.Random.value < 22 * d) Rastro(); if (esq <= 0) aMago.CrossFadeInFixedTime("Mov", .2f, 0); }
        else { var ob = quiere * v; float ac = aire ? 12 : ob.sqrMagnitude > .1f ? Mathf.Lerp(44, 26, Vector3.Dot(ob.normalized, velH.normalized) * .5f + .5f) : 27; velH = Vector3.MoveTowards(velH, ob, ac * d); }
        pos += velH * d; vel.y -= 19 * d; pos.y += vel.y * d;
        for (int i = 0; i < obstaculos.Length; i++) Fuera(obstaculos[i].position, radios[i]); if (!jefeMuerto) Fuera(pj, 2.4f);
        var h = new Vector2(pos.x, pos.z); if (h.magnitude > 205) { h = h.normalized * 205; pos.x = h.x; pos.z = h.y; }
        float s = PraderaMundo.H(pos.x, pos.z); if (pos.y <= s || (vel.y <= 0 && pos.y < s + .25f)) { pos.y = s; vel.y = 0; if (enAire) { enAire = false; if (esq <= 0 && muerto <= 0) aMago.CrossFadeInFixedTime("Mov", .16f, 0); } }
        // hacia donde miran las piernas y cuanto gira el torso
        float rap = velH.magnitude, antes = giro, dirPas = 1, torce = 0; float yMov = Mathf.Atan2(velH.x, velH.z) * Mathf.Rad2Deg;
        if (lanzando > 0 && esq <= 0) { var a = Objetivo() - pos; float yA = Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg, meta = yA; if (rap > .7f) { float df = Mathf.DeltaAngle(yA, yMov); if (Mathf.Abs(df) > 105) { df = Mathf.DeltaAngle(yA, yMov + 180); dirPas = -1; } meta = yA + Mathf.Clamp(df, -80, 80); } giro = Mathf.SmoothDampAngle(giro, meta, ref giroV, .07f, 1400, d); torce = Mathf.Clamp(Mathf.DeltaAngle(giro, yA), -85, 85); }
        else if (rap > .5f && muerto <= 0) giro = Mathf.SmoothDampAngle(giro, yMov, ref giroV, esq > 0 ? .03f : .085f, 1400, d); else giroV = 0;
        float wA = d > 0 ? Mathf.DeltaAngle(antes, giro) / d : 0; torso = Suave(torso, torce, 15, d); pasos = Suave(pasos, dirPas, 12, d); var loc = Quaternion.Euler(0, -giro, 0) * (velH - velPrev) / Mathf.Max(d, .001f); velPrev = velH;
        bool rueda = esq > 0; ladeo = Suave(ladeo, rueda ? 0 : Mathf.Clamp(-wA * .035f * Mathf.Clamp01(rap / 5), -13, 13), 7, d); incl = Suave(incl, rueda || muerto > 0 ? 0 : Mathf.Clamp(loc.z * .32f, -8, 11), 7, d); lagTorso = Suave(lagTorso, Mathf.Clamp(-wA * .05f, -18, 18), 9, d);
        mago.SetPositionAndRotation(pos, Quaternion.Euler(0, giro, 0) * Quaternion.Euler(incl, 0, ladeo)); velAn = Suave(velAn, Mathf.Clamp01(rap / 6.2f), 16, d); aMago.SetFloat("Vel", velAn); aMago.SetFloat("Dir", pasos); pesoArriba = Suave(pesoArriba, (lanzando > 0 || heridoT > 0) && !rueda ? 1 : 0, lanzando > 0 || heridoT > 0 ? 17 : 6.5f, d); if (aMago.layerCount > 1) aMago.SetLayerWeight(1, pesoArriba);
        Shader.SetGlobalVector("_PrJugador", pos); if (vMago > 0 && muerto <= 0) vMago = Mathf.Min(vidaM, vMago + d * 1.5f);
    }
    const float ESQ = .56f; Vector3 velH, velPrev, manoAnt, manoV; float giroV, torso, pasos = 1, ladeo, incl, lagTorso, mirada; bool enAire; float heridoT; Transform[] col; Transform cabeza; int serie;
    void Cuerpo()
    {
        if (col == null) { var ts = aMago.GetComponentsInChildren<Transform>(); Transform T(string n) { foreach (var t in ts) if (t.name == n) return t; return null; } var l = new List<Transform>(); foreach (var n in new[] { "Waist", "Spine01", "Spine02" }) { var t = T(n); if (t) l.Add(t); } col = l.ToArray(); cabeza = T("Head"); }
        if (muerto > 0 || esq > 0) return; float g = torso * Mathf.Lerp(0, 1, pesoArriba) + lagTorso * (1 - pesoArriba * .6f); foreach (var t in col) t.rotation = Quaternion.AngleAxis(g / col.Length, Vector3.up) * t.rotation;
        float q = Mathf.Clamp(Mathf.DeltaAngle(giro + g, yaw), -55, 55); if (Mathf.Abs(Mathf.DeltaAngle(giro, yaw)) > 120) q = 0; mirada = Suave(mirada, q * .55f, 5, Time.deltaTime); if (cabeza) cabeza.rotation = Quaternion.AngleAxis(mirada, Vector3.up) * cabeza.rotation;
    }
    void Fuera(Vector3 c, float r) { var q = pos - c; q.y = 0; float l = q.magnitude; if (l < r + .35f && l > .001f) pos += q / l * (r + .35f - l); }
    void Rastro() { PraderaFx.Crear(null, pos + Vector3.up * .7f, new PraderaFx.P { m = mPunto, rafaga = 3, vida = .25f, vida2 = .6f, tam = .15f, tam2 = .5f, vel = .3f, vel2 = 1.6f, radio = .45f, crece = .1f, a = new Color(1, .5f, .15f), b = new Color(1, .25f, .05f), ruido = 1 }); }
    Vector3 Pecho => pj + Vector3.up * 4.6f;
    Vector3 Objetivo()
    {
        var o = camT.position; var dir = camT.forward; if (!jefeMuerto) { var a = Pecho - o; if (Vector3.Angle(dir, a) < 17 && a.magnitude < 75) return Pecho; }
        for (float t = 3; t < 70; t += .7f) { var p = o + dir * t; if ((p - pos).sqrMagnitude > 9 && p.y < PraderaMundo.H(p.x, p.z)) return p; } return o + dir * 60;
    }
    void Lanzar(string an, float dur, float vel) { lanzando = dur; gesto = an; if (aMago.layerCount > 1) { aMago.SetFloat("VelC", vel); aMago.CrossFadeInFixedTime(an, .1f, 1, 0); } }
    IEnumerator Basico()
    {
        bool dos = serie++ % 2 == 1; Lanzar(dos ? "Golpe2" : "Golpe", .62f, dos ? 3f : 3.1f); yield return new WaitForSeconds(dos ? .25f : .18f); Son("s_fuego", .55f, UnityEngine.Random.Range(.92f, 1.12f)); yield return Bola(1, 30, 42, null);
    }
    IEnumerator Bola(float s, float v, int dan, Material m)
    {
        var g = new GameObject("bola"); g.transform.position = punta.position; var des = (Objetivo() - g.transform.position).normalized; var tr = Trail(g, .55f * s, .22f, new Color(2.6f, .75f, .15f)); var f = PraderaFx.FuegoCola(g.transform, .55f * s, 55); var c = PraderaFx.Chispas(g.transform, s, 40);
        PraderaFx.Crear(g.transform, Vector3.zero, new PraderaFx.P { m = mPunto, bucle = true, tasa = 16, vida = .12f, vida2 = .16f, tam = 1.5f * s, tam2 = 1.9f * s, radio = .01f, mundo = false, a = new Color(1, .55f, .2f), b = new Color(1, .7f, .3f) }); var lz = LuzSigue(g.transform, 6 * s, new Color(3, 1.1f, .25f));
        for (float t = 0; t < 2.2f; t += Time.deltaTime)
        {
            g.transform.position += des * v * Time.deltaTime; var p = g.transform.position; if (!jefeMuerto && TocaJefe(p, .4f)) { Dano(dan + UnityEngine.Random.Range(-6, 7), p, false); break; } if (p.y < PraderaMundo.H(p.x, p.z) + .1f) { Quemar(p, 1.1f * s, .7f); break; } yield return null;
        }
        PraderaFx.Impacto(g.transform.position, .85f * s); Son("s_golpe", .5f, UnityEngine.Random.Range(.9f, 1.15f)); Temblor(.10f * s); lz.d = 0; f.transform.SetParent(null); f.Stop(); c.transform.SetParent(null); c.Stop(); Destroy(f.gameObject, 1); Destroy(c.gameObject, 1); tr.transform.SetParent(null); Destroy(tr.gameObject, .4f); Destroy(g);
    }
    TrailRenderer Trail(GameObject g, float an, float t, Color c) { var q = new GameObject("estela"); q.transform.SetParent(g.transform, false); var r = q.AddComponent<TrailRenderer>(); r.sharedMaterial = mEstela; r.time = t; r.startWidth = an; r.endWidth = an * .25f; r.startColor = c; r.endColor = c; r.minVertexDistance = .15f; r.shadowCastingMode = ShadowCastingMode.Off; return r; }
    bool TocaJefe(Vector3 p, float r) { var q = p - pj; float y = q.y; q.y = 0; return y > -.5f && y < 8.2f && q.magnitude < 1.9f + r; }
    IEnumerator Lanza()
    {
        Lanzar("Conjuro", .85f, 2.4f); var car = PraderaFx.FuegoCola(punta, .5f, 60); yield return new WaitForSeconds(.38f); car.Stop(); Destroy(car.gameObject, 1); Son("s_lanza", .8f); Temblor(.18f);
        var g = new GameObject("lanza"); g.transform.position = punta.position; var des = (Objetivo() - g.transform.position).normalized; g.transform.rotation = Quaternion.LookRotation(des); var t1 = Trail(g, 1.5f, .30f, new Color(4, 1.2f, .22f)); var t2 = Trail(g, .5f, .24f, new Color(6, 4, 1.7f)); var f = PraderaFx.FuegoCola(g.transform, 1.1f, 110); var c = PraderaFx.Chispas(g.transform, 1.8f, 120); var lz = LuzSigue(g.transform, 13, new Color(5, 1.7f, .35f)); 
        for (int i = 0; i < 2; i++) { var a = new GameObject("a"); a.transform.SetParent(g.transform, false); a.transform.localPosition = new Vector3(i == 0 ? .5f : -.5f, 0, 0); Trail(a, .18f, .34f, new Color(5, 1.6f, .3f)); }
        for (float t = 0; t < 1.8f; t += Time.deltaTime) { g.transform.position += des * 52 * Time.deltaTime; g.transform.Rotate(0, 0, 900 * Time.deltaTime, Space.Self); var p = g.transform.position; if (!jefeMuerto && TocaJefe(p, .3f)) { Dano(210 + UnityEngine.Random.Range(-20, 21), p, true); break; } if (p.y < PraderaMundo.H(p.x, p.z) + .1f) { Quemar(p, 2.8f, 1); break; } yield return null; }
        var q = g.transform.position; PraderaFx.Impacto(q, 2f); PraderaFx.Impacto(q - des * .8f + Vector3.up * .8f, 1.3f); Son("s_golpe", .9f, .75f); Temblor(.4f); lz.d = 0; f.transform.SetParent(null); f.Stop(); c.transform.SetParent(null); c.Stop(); Destroy(f.gameObject, 1); Destroy(c.gameObject, 1); foreach (var tr in g.GetComponentsInChildren<TrailRenderer>()) { tr.transform.SetParent(null); Destroy(tr.gameObject, .5f); } Destroy(g);
    }
    // ------------------------------------------------------------------ meteorito
    IEnumerator Meteoro(Vector3 o)
    {
        Lanzar("Invocar", 2.2f, .85f); if (!jefeMuerto && (o - Pecho).sqrMagnitude < 1) o = pj + (pos - pj).normalized * 1.2f; o = PraderaMundo.En(o.x, o.z); var plano = Vector3.ProjectOnPlane(camT.forward, Vector3.up).normalized; var ld = Vector3.Cross(Vector3.up, plano); var ini = o + plano * 120 - ld * 62 + Vector3.up * 88;
        cayo = false; oscuroObj = 1; tJ = Mathf.Max(tJ, 4.6f); Son("s_rugido", .35f, .55f); PraderaFx.Disco(o, 11, 1, new Color(4.2f, 1.05f, .16f), 3.35f, .85f); var haz = Haz(o); var dg = (ini - camT.position).normalized; var ac = PraderaFx.FuegoCola(punta, .7f, 70);
        for (float t = 0; t < 1.15f; t += Time.deltaTime) { grieta = new Vector4(dg.x, dg.y, dg.z, Mathf.SmoothStep(0, 1, t / 1.15f)); Temblor(.05f + t * .08f); yield return null; }
        Son("s_caida", 1, 1.55f); ac.Stop(); Destroy(ac.gameObject, 1);
        var g = Roca(ini, 4.6f, 1.4f); var lz = LuzSigue(g.transform, 80, new Color(3.2f, 1.1f, .24f)); var li = g.AddComponent<Light>(); li.range = 120; li.color = new Color(1, .45f, .13f); li.intensity = 420; 
        float dur = 2.0f; for (float t = 0; t < dur; t += Time.deltaTime) { float k = t / dur; k = k * k * .55f + k * .45f; g.transform.position = Vector3.LerpUnclamped(ini, o + Vector3.up, k); g.transform.Rotate(130 * Time.deltaTime, 80 * Time.deltaTime, 40 * Time.deltaTime); Temblor(.08f + k * k * .32f); yield return null; }
        // golpe
        cayo = true; Soltar(g); lz.d = 0; Explosion(o, 1); if (!jefeMuerto && Dist(pj, o) < 13) Dano(1150 + UnityEngine.Random.Range(-90, 91), Pecho, true); Destroy(haz); StartCoroutine(Lento());
        StartCoroutine(Llovizna(o)); yield return new WaitForSeconds(1.5f); for (float t = 0; t < 1; t += Time.deltaTime * .6f) { grieta.w = 1 - t; yield return null; } grieta.w = 0; yield return new WaitForSeconds(1.3f); oscuroObj = 0;
    }
    IEnumerator Lento() { Time.timeScale = .22f; yield return new WaitForSecondsRealtime(.34f); for (float t = 0; t < 1; t += Time.unscaledDeltaTime * 2.5f) { Time.timeScale = Mathf.Lerp(.22f, 1, t); yield return null; } Time.timeScale = 1; }
    static float Dist(Vector3 a, Vector3 b) => new Vector2(a.x - b.x, a.z - b.z).magnitude;
    GameObject Haz(Vector3 o) { var g = new GameObject("haz"); var m = new Mesh { vertices = new[] { new Vector3(-3, 0, 0), new Vector3(3, 0, 0), new Vector3(-3, 60, 0), new Vector3(3, 60, 0) }, uv = new[] { Vector2.zero, Vector2.right, Vector2.up, Vector2.one }, colors = new[] { Color.white, Color.white, Color.white, Color.white }, triangles = new[] { 0, 2, 1, 1, 2, 3 } }; g.AddComponent<MeshFilter>().mesh = m; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = mDisco; var b = new MaterialPropertyBlock(); b.SetColor("_Color", new Color(1.1f, .28f, .05f, 1)); b.SetFloat("_Modo", 4); r.SetPropertyBlock(b); g.transform.position = o; var q = camT.position - o; q.y = 0; g.transform.rotation = Quaternion.LookRotation(-q); return g; }
    Mesh[] mM; GameObject Roca(Vector3 p, float s, float calor)
    {
        mM ??= new[] { PraderaMundo.Meteoro(4, 5), PraderaMundo.Meteoro(3, 8) }; var g = new GameObject("meteoro"); g.transform.position = p; var c = new GameObject("piedra"); c.transform.SetParent(g.transform, false); c.transform.localScale = Vector3.one * s; c.AddComponent<MeshFilter>().sharedMesh = mM[s > 2 ? 0 : 1]; var r = c.AddComponent<MeshRenderer>(); r.sharedMaterial = mMeteoro; var b = new MaterialPropertyBlock(); b.SetFloat("_Calor", calor); r.SetPropertyBlock(b);
        bool gr = s > 2; PraderaFx.Crear(g.transform, Vector3.zero, new PraderaFx.P { m = mFuego, humo = true, bucle = true, tasa = gr ? 60 : 20, metro = gr ? .55f : 2.4f, vida = .5f, vida2 = gr ? 1.15f : .6f, tam = s * 1.9f, tam2 = s * 3.1f, vel = 0, vel2 = s * .8f, radio = s * .75f, crece = 1.6f, a = new Color(.14f, .11f, .1f), b = new Color(.22f, .18f, .16f), apagar = .3f, max = 420 });
        if (gr) PraderaFx.Crear(g.transform, Vector3.zero, new PraderaFx.P { m = mHumo, humo = true, bucle = true, tasa = 34, vida = 1.6f, vida2 = 3f, tam = s * 2.2f, tam2 = s * 3.8f, vel = 0, vel2 = 3, radio = s * .6f, crece = 2.2f, a = new Color(.10f, .085f, .08f, .8f), b = new Color(.18f, .15f, .14f, .8f), apagar = .25f });
        PraderaFx.Chispas(g.transform, s * 1.1f, gr ? 170 : 50); Trail(g, s * 2.6f, gr ? .55f : .28f, new Color(3.4f, .95f, .16f)); Trail(g, s * 1.3f, gr ? .38f : .2f, new Color(5, 3, 1.1f)); return g;
    }
    void Soltar(GameObject g) { foreach (var p in g.GetComponentsInChildren<ParticleSystem>()) { p.transform.SetParent(null); p.Stop(); Destroy(p.gameObject, 3.2f); } foreach (var t in g.GetComponentsInChildren<TrailRenderer>()) { t.transform.SetParent(null); Destroy(t.gameObject, .7f); } Destroy(g); }
    void Explosion(Vector3 o, float s)
    {
        Son("s_boom", 1); Temblor(1.35f); destello = 1; ondaR = 0; ondaP = o; Quemar(o, 12.5f, 1.25f); Luz(o + Vector3.up * 7, 62, new Color(4.6f, 1.75f, .42f), 1.7f); Color K(float r, float g, float b, float a = 1) => new(r, g, b, a);
        PraderaFx.Disco(o, 42, 2, new Color(3.4f, 1.25f, .3f), 1.1f, .9f); PraderaFx.Disco(o, 24, 2, new Color(4, 2.2f, .9f), .6f, 1.3f);
        PraderaFx.Crear(null, o + Vector3.up * 2.2f, new PraderaFx.P { m = mExpl, humo = true, rafaga = 75, vida = 1.1f, vida2 = 2.6f, tam = 9, tam2 = 17, vel = 6, vel2 = 30, radio = 2.5f, crece = 2.3f, freno = .11f, a = K(.055f, .045f, .042f), b = K(.11f, .09f, .08f), apagar = .4f, empuje = Vector3.up * 2.6f });
        PraderaFx.Crear(null, o + Vector3.up, new PraderaFx.P { m = mExpl, humo = true, tasa = 85, dur = .6f, vida = 1.2f, vida2 = 2.8f, tam = 7, tam2 = 12, vel = 18, vel2 = 46, radio = 1.8f, forma = ParticleSystemShapeType.Cone, angulo = 9, crece = 2, freno = .055f, a = K(.10f, .085f, .08f), b = K(.10f, .085f, .08f), apagar = .4f });
        PraderaFx.Crear(null, o + Vector3.up * .8f, new PraderaFx.P { m = mHumo, humo = true, rafaga = 54, vida = 1.8f, vida2 = 4.2f, tam = 5, tam2 = 10, vel = 13, vel2 = 30, radio = 3, forma = ParticleSystemShapeType.Circle, crece = 2.3f, freno = .09f, a = K(.2f, .16f, .13f, .85f), b = K(.1f, .085f, .08f, .85f), apagar = .2f });
        PraderaFx.Crear(null, o + Vector3.up * 1.5f, new PraderaFx.P { m = mPunto, rafaga = 330, vida = .8f, vida2 = 2.8f, tam = .14f, tam2 = .42f, vel = 14, vel2 = 58, radio = 1.5f, crece = .1f, grav = 1.5f, freno = .025f, a = K(1, .75f, .3f), b = K(1, .3f, .06f), estira = .028f, forma = ParticleSystemShapeType.Cone, angulo = 72 });
        PraderaFx.Crear(null, o + Vector3.up, new PraderaFx.P { m = mPunto, tasa = 90, dur = 5, vida = 1.5f, vida2 = 4, tam = .06f, tam2 = .17f, vel = .6f, vel2 = 3.4f, radio = 11, crece = .1f, a = K(1, .6f, .2f), b = K(1, .3f, .05f), ruido = 1.5f, empuje = Vector3.up * 1.9f });
        PraderaFx.Crear(null, o + Vector3.up * .5f, new PraderaFx.P { m = mHumo, humo = true, tasa = 7, dur = 6, vida = 3, vida2 = 5, tam = 5, tam2 = 9, vel = 1.5f, vel2 = 3.5f, radio = 4, forma = ParticleSystemShapeType.Cone, angulo = 14, crece = 2.6f, a = K(.10f, .09f, .085f, .55f), b = K(.18f, .16f, .15f, .55f), apagar = .25f, empuje = new Vector3(.9f, 1.2f, .5f) });
        for (int i = 0; i < 22; i++) StartCoroutine(Cascote(o));
    }
    IEnumerator Cascote(Vector3 o)
    {
        float s = UnityEngine.Random.Range(.18f, .75f); var g = new GameObject("cascote"); g.transform.position = o + UnityEngine.Random.insideUnitSphere * 2 + Vector3.up; g.transform.localScale = Vector3.one * s; mM ??= new[] { PraderaMundo.Meteoro(4, 5), PraderaMundo.Meteoro(3, 8) }; g.AddComponent<MeshFilter>().sharedMesh = mM[1]; var r = g.AddComponent<MeshRenderer>(); r.sharedMaterial = mMeteoro; var b = new MaterialPropertyBlock();
        var v = UnityEngine.Random.insideUnitSphere * 15; v.y = UnityEngine.Random.Range(9f, 25f); var gi = UnityEngine.Random.insideUnitSphere * 400; ParticleSystem f = s > .4f ? PraderaFx.Crear(g.transform, Vector3.zero, new PraderaFx.P { m = mFuego, humo = true, bucle = true, tasa = 6, metro = 1.9f, vida = .4f, vida2 = .9f, tam = 1.1f, tam2 = 2, radio = .1f, vel2 = .4f, crece = 1.8f, a = new Color(.1f, .09f, .09f), b = new Color(.2f, .17f, .16f), apagar = .3f }) : null; int bo = 0;
        for (float t = 0; t < 7; t += Time.deltaTime) { v.y -= 22 * Time.deltaTime; var p = g.transform.position + v * Time.deltaTime; float h = PraderaMundo.H(p.x, p.z) + s * .55f; if (p.y < h) { p.y = h; bo++; v.y = Mathf.Abs(v.y) * .36f; v.x *= .55f; v.z *= .55f; gi *= .5f; if (bo == 1 && f) f.Stop(); if (v.magnitude < .8f) { v = Vector3.zero; gi = Vector3.zero; } } g.transform.position = p; g.transform.Rotate(gi * Time.deltaTime); b.SetFloat("_Calor", Mathf.Clamp01(1.1f - t * .28f)); r.SetPropertyBlock(b); if (t > 6) g.transform.position += Vector3.down * (t - 6) * s * 1.6f; yield return null; }
        Destroy(g);
    }
    IEnumerator Llovizna(Vector3 o) { yield return new WaitForSeconds(.35f); for (int i = 0; i < 9; i++) { var q = UnityEngine.Random.insideUnitCircle * 15; StartCoroutine(Mini(PraderaMundo.En(o.x + q.x, o.z + q.y))); yield return new WaitForSeconds(UnityEngine.Random.Range(.12f, .3f)); } }
    IEnumerator Mini(Vector3 o)
    {
        PraderaFx.Disco(o, 3, 5, new Color(3, .7f, .1f), .85f); var ini = o + new Vector3(grieta.x, 0, grieta.z).normalized * 26 + Vector3.up * 52; var g = Roca(ini, .95f, 1.3f); var lz = LuzSigue(g.transform, 16, new Color(4, 1.4f, .3f)); for (float t = 0; t < .85f; t += Time.deltaTime) { g.transform.position = Vector3.Lerp(ini, o, t / .85f); g.transform.Rotate(400 * Time.deltaTime, 200 * Time.deltaTime, 0); yield return null; }
        Soltar(g); lz.d = 0; PraderaFx.Impacto(o + Vector3.up * .6f, 2.1f); PraderaFx.Polvo(o, 1.1f, 8); Temblor(.32f); Son("s_golpe", .6f, UnityEngine.Random.Range(.6f, .85f)); if (!jefeMuerto && Dist(pj, o) < 5) Dano(75 + UnityEngine.Random.Range(-10, 11), pj + Vector3.up * UnityEngine.Random.Range(3f, 7f), false);
    }
    // ------------------------------------------------------------------ jefe
    void Dano(int n, Vector3 p, bool g) { vidaJ -= n; golpeJ = 1; PraderaUI.Yo.Numero(p + UnityEngine.Random.insideUnitSphere * .8f, n, g); if (vidaJ <= 0 && !jefeMuerto) StartCoroutine(CaeJefe()); }
    IEnumerator CaeJefe()
    {
        jefeMuerto = true; vidaJ = 0; estJ = 0; Son("s_rugido", .9f, .75f); aColoso.speed = .55f; aColoso.CrossFadeInFixedTime("Caer", .2f, 0); yield return new WaitForSeconds(1.5f); PraderaFx.Polvo(pj, 2.6f, 22); Temblor(.7f); Son("s_piedra", 1, .7f); PraderaUI.Yo.Aviso("Has vencido al Guardián del Valle"); yield return new WaitForSeconds(6); PraderaUI.Yo.Aviso("");
        for (float t = 0; t < 1; t += Time.deltaTime * .5f) { coloso.position = pj + Vector3.down * t * 9; yield return null; } yield return new WaitForSeconds(1.5f); pj = PraderaMundo.En(2, 9); vidaJ = vidaJMax; aColoso.speed = 1; aColoso.Play("Mov", 0); tJ = 2; for (float t = 0; t < 1; t += Time.deltaTime * .7f) { coloso.position = pj + Vector3.down * (1 - t) * 9; Temblor(.15f); if (UnityEngine.Random.value < .15f) PraderaFx.Polvo(pj, 1.4f, 3); yield return null; } jefeMuerto = false;
    }
    void Jefe(float d)
    {
        if (jefeMuerto) return; tJ -= d; golpeJ = Suave(golpeJ, 0, 7, d); var a = pos - pj; a.y = 0; float l = a.magnitude; bool anda = false; if (muerto > 0) l = 99; if (!despierto) { if (l < 25 || vidaJ < vidaJMax) { despierto = true; tJ = 1.2f; Son("s_rugido", .8f, .8f); Temblor(.3f); } else l = 99; }
        if (estJ == 0)
        {
            if (l < 60) giroJ = Mathf.MoveTowardsAngle(giroJ, Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg, 75 * d);
            if (tJ <= 0 && l < 7.5f) StartCoroutine(Pisoton()); else if (tJ <= 0 && l < 42 && l > 11) StartCoroutine(Lanzamiento()); else if (l > 6.2f && l < 55) { anda = true; pj += Quaternion.Euler(0, giroJ, 0) * Vector3.forward * 2.5f * d; pj.y = PraderaMundo.H(pj.x, pj.z); }
        }
        aColoso.SetFloat("Vel", anda ? 1 : 0, .25f, d); coloso.SetPositionAndRotation(pj - coloso.forward * golpeJ * .12f, Quaternion.Euler(-golpeJ * 2.2f, giroJ, 0));
    }
    void HerirJugador(Vector3 o, float r, int n) { if (muerto > 0 || invul > 0 || Dist(pos, o) > r || pos.y > PraderaMundo.H(pos.x, pos.z) + 1.6f) return; vMago -= n; Temblor(.5f); PraderaUI.Yo.Herido(); if (vMago > 0 && lanzando <= 0 && aMago.layerCount > 1) { lanzando = 0; heridoT = .45f; aMago.SetFloat("VelC", 2); aMago.CrossFadeInFixedTime("Herido", .06f, 1, 0); } var e = (pos - o); e.y = 0; pos += e.normalized * 1.2f; vel.y = 4; if (vMago <= 0) { vMago = 0; muerto = 3.5f; aMago.CrossFadeInFixedTime("Caer", .15f, 0); PraderaUI.Yo.Aviso("Has caído"); } }
    IEnumerator Pisoton()
    {
        estJ = 1; var o = pj + Quaternion.Euler(0, giroJ, 0) * Vector3.forward * 4.2f; o = PraderaMundo.En(o.x, o.z); aColoso.speed = 1; aColoso.CrossFadeInFixedTime("Golpe", .2f, 0); PraderaFx.Disco(o, 6, 5, new Color(2.6f, .35f, .1f), 1.25f, .4f); Son("s_rugido", .5f, 1); yield return new WaitForSeconds(1.25f);
        if (!jefeMuerto) { PraderaFx.Polvo(o, 2, 20); PraderaFx.Disco(o, 10, 2, new Color(1.4f, 1.1f, .7f), .5f, .4f); Temblor(.75f); Son("s_piedra", 1); ondaP = o; ondaR = 0; HerirJugador(o, 6, 34); }
        yield return new WaitForSeconds(1.1f); if (!jefeMuerto) aColoso.CrossFadeInFixedTime("Mov", .35f, 0); estJ = 0; tJ = UnityEngine.Random.Range(1.1f, 2.2f);
    }
    IEnumerator Lanzamiento()
    {
        estJ = 1; aColoso.CrossFadeInFixedTime("Tirar", .2f, 0); Son("s_rugido", .4f, 1.2f); yield return new WaitForSeconds(1.15f); if (jefeMuerto) yield break; var o = PraderaMundo.En(pos.x, pos.z); PraderaFx.Disco(o, 4, 5, new Color(2.6f, .35f, .1f), 1.05f, .35f);
        var g = new GameObject("piedra"); g.transform.localScale = Vector3.one * 1.1f; g.AddComponent<MeshFilter>().sharedMesh = roca; g.AddComponent<MeshRenderer>().sharedMaterial = mRoca; var i = pj + Vector3.up * 7 + Quaternion.Euler(0, giroJ, 0) * new Vector3(2, 0, 2); for (float t = 0; t < 1.05f; t += Time.deltaTime) { float k = t / 1.05f; g.transform.position = Vector3.Lerp(i, o, k) + Vector3.up * Mathf.Sin(k * Mathf.PI) * 6; g.transform.Rotate(300 * Time.deltaTime, 120 * Time.deltaTime, 0); yield return null; }
        Destroy(g); PraderaFx.Polvo(o, 1.5f, 14); Temblor(.4f); Son("s_piedra", .7f, 1.25f); HerirJugador(o, 4, 24); if (!jefeMuerto) aColoso.CrossFadeInFixedTime("Mov", .35f, 0); estJ = 0; tJ = UnityEngine.Random.Range(1.6f, 3f);
    }
    // ------------------------------------------------------------------ luz, camara, hierba
    float destello, camCielo, distS = 5.6f, fovE;
    void Ambiente(float d)
    {
        oscuro = Mathf.MoveTowards(oscuro, oscuroObj, d * (oscuroObj > oscuro ? 1.15f : .5f)); float o = Mathf.SmoothStep(0, 1, oscuro); Shader.SetGlobalFloat("_PrOscuro", o); Shader.SetGlobalVector("_PrGrieta", grieta);
        sol.intensity = Mathf.Lerp(solI, solI * .27f, o); sol.color = Color.Lerp(solC, new Color(1, .42f, .2f), o); RenderSettings.ambientSkyColor = Color.Lerp(amb[0], new Color(.135f, .125f, .235f), o); RenderSettings.ambientEquatorColor = Color.Lerp(amb[1], new Color(.17f, .10f, .10f), o); RenderSettings.ambientGroundColor = Color.Lerp(amb[2], new Color(.03f, .02f, .02f), o); RenderSettings.fogColor = Color.Lerp(amb[3], new Color(.12f, .045f, .03f), o); RenderSettings.reflectionIntensity = Mathf.Lerp(1, .15f, o);
        camCielo = Suave(camCielo, grieta.w > 0 && ondaR < 0 && !cayo ? 1 : 0, 3.2f, d); destello = Suave(destello, 0, 5, Time.unscaledDeltaTime); if (ajuste) ajuste.postExposure.Override(.12f + destello * .55f); puntoLuz.intensity = 2.5f + Mathf.Sin(Time.time * 9) * .4f + o * 5;
        if (ondaR >= 0) { ondaR += 58 * d; if (ondaR > 80) ondaR = -1; }
        int n = 0; for (int i = 0; i < 6; i++) { vL[i] = Vector4.zero; vC[i] = Vector4.zero; } if (ondaR >= 0) { vL[0] = new Vector4(ondaP.x, ondaP.y, ondaP.z, .01f); vC[0] = new Vector4(0, 0, 0, Mathf.Max(ondaR, .2f)); n = 1; }
        for (int i = luces.Count - 1; i >= 0; i--) { var l = luces[i]; l.t += d; if (l.t >= l.d || (l.d > 1e8f && !l.s)) { luces.RemoveAt(i); continue; } if (l.s) l.p = l.s.position; if (n < 6) { float k = l.d > 1e8f ? 1 : 1 - l.t / l.d; vL[n] = new Vector4(l.p.x, l.p.y, l.p.z, l.r); vC[n] = new Vector4(l.c.r * k * k, l.c.g * k * k, l.c.b * k * k, 0); n++; } }
        Shader.SetGlobalVectorArray("_PrLuces", vL); Shader.SetGlobalVectorArray("_PrLucesCol", vC);
        for (int i = 0; i < 6; i++) { float e = Time.time - tQ[i]; vK[i].x = Mathf.MoveTowards(vK[i].x, 0, d * .13f); if (vQ[i].w > 0 && e > 26) { vQ[i].w = Mathf.Max(0, vQ[i].w - d * 1.1f); } } Shader.SetGlobalVectorArray("_PrQuemas", vQ); Shader.SetGlobalVectorArray("_PrQuemaCalor", vK);
    }
    void Camara()
    {
        float d = Time.unscaledDeltaTime; fovE = Suave(fovE, esq > 0 ? 5 : 0, 8, d); pitch = Mathf.Clamp(pitch, -28, 62); foco = Vector3.Lerp(foco, pos + Vector3.up * 1.55f, 1 - Mathf.Exp(-14 * d)); float o = Mathf.SmoothStep(0, 1, oscuro); var r = Quaternion.Euler(Mathf.Lerp(pitch, Mathf.Min(pitch, -3), camCielo), yaw, 0); float D = dist + o * 2.6f; var hombro = r * new Vector3(.75f, .25f, 0); if (!jefeMuerto) for (int i = 0; i < 24 && D > 1.3f; i++) { var q = foco + hombro - r * Vector3.forward * D; bool dentro = false; for (float k = .35f; k <= 1; k += .2f) { var w = Vector3.Lerp(foco, q, k); if (Dist(w, pj) < 3.3f && w.y < pj.y + 9) dentro = true; } if (!dentro) break; D -= .35f; } distS = D < distS ? Suave(distS, D, 18, d) : Suave(distS, D, 5, d); D = distS; var p = foco + hombro - r * Vector3.forward * D; float h = PraderaMundo.H(p.x, p.z) + .45f; if (p.y < h) p.y = h;
        if (lado) { cam.fieldOfView = 34; var q0 = Quaternion.Euler(9, 118, 0); camT.SetPositionAndRotation(pos + Vector3.up * 1.05f - q0 * Vector3.forward * 6.2f, q0); return; } tiembla = Mathf.MoveTowards(tiembla, 0, d * 1.05f); float s = tiembla * tiembla, T = Time.unscaledTime * 24; r *= Quaternion.Euler((Mathf.PerlinNoise(T, 0) - .5f) * 7 * s, (Mathf.PerlinNoise(0, T) - .5f) * 7 * s, (Mathf.PerlinNoise(T, T) - .5f) * 9 * s); p += r * new Vector3(Mathf.PerlinNoise(T, 5) - .5f, Mathf.PerlinNoise(5, T) - .5f, 0) * s * .9f; camT.SetPositionAndRotation(p, r); cam.fieldOfView = Mathf.Lerp(Screen.width < Screen.height ? 72 : 56, Screen.width < Screen.height ? 80 : 66, o) + fovE;
    }
    readonly Matrix4x4[] mats = new Matrix4x4[1000]; readonly Plane[] pl = new Plane[6];
    void DibujaHierba()
    {
        GeometryUtility.CalculateFrustumPlanes(cam, pl); var c = camT.position;
        for (int L = 0; L < 3; L++)
        {
            float T = TAMP[L], F = fin[L], de = L == 0 ? 0 : fin[L - 1] * .84f; int R = Mathf.CeilToInt(F / T), cx = Mathf.RoundToInt(c.x / T), cz = Mathf.RoundToInt(c.z / T), n = 0;
            for (int j = -R; j <= R; j++) for (int i = -R; i <= R; i++)
                {
                    float x = (cx + i) * T, z = (cz + j) * T; float dx = Mathf.Max(0, Mathf.Abs(x - c.x) - T * .5f), dz = Mathf.Max(0, Mathf.Abs(z - c.z) - T * .5f); if (dx * dx + dz * dz > F * F) continue; float mx = Mathf.Abs(x - c.x) + T * .5f, mz = Mathf.Abs(z - c.z) + T * .5f; if (mx * mx + mz * mz < de * de) continue; if (Mathf.Abs(x) > 236 || Mathf.Abs(z) > 236) continue;
                    if (!GeometryUtility.TestPlanesAABB(pl, new Bounds(new Vector3(x, PraderaMundo.H(x, z) + .5f, z), new Vector3(T + 1.5f, 3 + T * .6f, T + 1.5f)))) continue; int h = ((cx + i) * 73856093 ^ (cz + j) * 19349663) & 3; mats[n++] = Matrix4x4.TRS(new Vector3(x, 0, z), Quaternion.Euler(0, h * 90, 0), Vector3.one); if (n == 1000) break;
                }
            if (n > 0) Graphics.RenderMeshInstanced(new RenderParams(mat[L]) { worldBounds = new Bounds(c, Vector3.one * 700), receiveShadows = true, shadowCastingMode = ShadowCastingMode.Off }, hierba[L], 0, mats, n);
        }
    }
    // ------------------------------------------------------------------ pruebas grabadas (solo editor)
    public static bool demo; Vector2 dJoy; bool dDisparo; readonly bool[] dBoton = new bool[4]; public static string carpeta;
    bool lado; int nm;
    public IEnumerator DemoMov()
    {
        demo = true; despierto = false; lado = true; Time.captureFramerate = 15; const int Z = 230; int K = 12; Texture2D hoja = null; int fila = 0;
        IEnumerator Tira(string n, int cuantos, Action<int> ac)
        {
            hoja = new Texture2D(Z * K, Z * Mathf.CeilToInt(cuantos / (float)K), TextureFormat.RGB24, false);
            for (int i = 0; i < cuantos; i++) { ac(i); yield return new WaitForEndOfFrame(); var t = ScreenCapture.CaptureScreenshotAsTexture(); int L = Mathf.Min(t.height, t.width) * 7 / 10, x0 = (t.width - L) / 2, y0 = (t.height - L) / 2; for (int y = 0; y < Z; y++) for (int x = 0; x < Z; x++) hoja.SetPixel(i % K * Z + x, hoja.height - (i / K + 1) * Z + y, t.GetPixel(x0 + x * L / Z, y0 + y * L / Z)); Destroy(t); }
            hoja.Apply(); System.IO.File.WriteAllBytes(carpeta + "/mov_" + fila++ + ".jpg", hoja.EncodeToJPG(88));
        }
        for (int i = 0; i < 10; i++) yield return null;
        yield return Tira("correr", 36, i => dJoy = i < 2 ? Vector2.zero : i < 16 ? new Vector2(0, 1) : i < 27 ? new Vector2(1, 0) : Vector2.zero);
        yield return Tira("combate", 48, i => { dJoy = i < 14 ? Vector2.zero : i < 26 ? new Vector2(1, 0) : i < 38 ? new Vector2(0, -1) : Vector2.zero; dDisparo = i > 1 && i < 40; }); dDisparo = false;
        for (int i = 0; i < 12; i++) yield return null;
        yield return Tira("esquive", 48, i => { dJoy = i < 34 ? new Vector2(0, 1) : Vector2.zero; if (i == 4) dBoton[2] = true; if (i == 22) dSalta = true; });
        yield return Tira("poderes", 48, i => { dJoy = Vector2.zero; if (i == 1) dBoton[1] = true; if (i == 18) dBoton[3] = true; });
        Time.captureFramerate = 0; demo = false; Debug.Log("[P] movimiento listo");
#if UNITY_EDITOR
        UnityEditor.EditorApplication.ExitPlaymode();
#endif
    }
    bool dSalta;
    public IEnumerator Demo()
    {
        demo = true; despierto = true; int k = 0; IEnumerator Foto(string n) { yield return new WaitForEndOfFrame(); var t = ScreenCapture.CaptureScreenshotAsTexture(); System.IO.File.WriteAllBytes(carpeta + "/f" + (k++).ToString("00") + "_" + n + ".jpg", t.EncodeToJPG(88)); Destroy(t); }
        yield return new WaitForSeconds(1.2f); yield return Foto("inicio"); dJoy = new Vector2(.3f, 1); yield return new WaitForSeconds(.9f); yield return Foto("correr"); dJoy = Vector2.zero; dDisparo = true; yield return new WaitForSeconds(.62f); yield return Foto("basico"); yield return new WaitForSeconds(.4f); yield return Foto("basico2"); dDisparo = false; yield return new WaitForSeconds(.5f); dBoton[1] = true; yield return new WaitForSeconds(.55f); yield return Foto("lanza"); yield return new WaitForSeconds(.25f); yield return Foto("lanza2"); yield return new WaitForSeconds(.8f);
        dBoton[3] = true; yield return new WaitForSeconds(1.1f); yield return Foto("grieta"); yield return new WaitForSeconds(.75f); yield return Foto("cae1"); yield return new WaitForSeconds(.75f); yield return Foto("cae2"); yield return new WaitForSeconds(.35f); yield return Foto("cae3"); while (ondaR < 0) yield return null; yield return Foto("golpe0"); yield return new WaitForSecondsRealtime(.18f); yield return Foto("golpe1"); yield return new WaitForSecondsRealtime(.35f); yield return Foto("golpe2"); yield return new WaitForSecondsRealtime(.6f); yield return Foto("golpe3"); yield return new WaitForSecondsRealtime(1.3f); yield return Foto("lluvia"); yield return new WaitForSeconds(2.6f); yield return Foto("brasas"); yield return new WaitForSeconds(3); yield return Foto("despues");
        invul = 99; estJ = 0; yaw = 8; pitch = 6; pos = pj + new Vector3(0, 0, -6.6f); yield return new WaitForSeconds(2.2f); yield return Foto("jefe1"); yield return new WaitForSeconds(.7f); yield return Foto("jefe2"); demo = false; Debug.Log("[P] demo lista fps " + fps);
#if UNITY_EDITOR
        UnityEditor.EditorApplication.ExitPlaymode();
#elif UNITY_STANDALONE
        Application.Quit();
#endif

    }
}
