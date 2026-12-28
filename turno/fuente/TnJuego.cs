using System; using System.Collections; using System.Collections.Generic; using UnityEngine; using UnityEngine.InputSystem; using UnityEngine.Rendering; using UnityEngine.Rendering.Universal;
// Turno de Noche: prueba del pasillo. Primera persona, linterna, camaras y maniqui.
[Serializable] public class TnPunto { public string id, texto; public Vector3 pos; public float dist = 1.7f; public bool sostener; [NonSerialized] public bool activo; [NonSerialized] public Action accion; }
public class TnJuego : MonoBehaviour
{
    public static TnJuego Yo; public static string carpeta; public string version = "0.2";
    public Camera cam, camRefl; public Camera[] cctv; public Transform foco, puerta, puertaFus, palanca, horas, minutos, auricular; public Light linterna, rebote, titila, titila2, tienda, monitorLuz, salidaLuz, emergencia, lampara; public Renderer[] tubos; public int[] tuboModo; public Renderer[] pantallas; public Renderer rotSalida, rotModas, piso; public GameObject[] poses; public Transform maniqui; public Vector3 vitrina; public float vitrinaGiro; public CharacterController cuerpo; public UniversalRenderPipelineAsset[] calidades; public Volume volumen; public ParticleSystem polvo; public Texture2D mugre, reglas, regla5; public Texture3D ruido3; public Shader shCam; public AudioClip[] clips; public Font fUi, fTit, fMano, fCctv; public Sprite circulo; public TnPunto[] puntos;
    [NonSerialized] public bool tactil, bloqueado = true, menu = true; [NonSerialized] public int nivel, estado; [NonSerialized] public float fps = 60; readonly Dictionary<string, AudioClip> son = new(); readonly List<AudioSource> fx = new(); int ifx; AudioSource aAmb, aZum, aCor, aAli, aTel, aEst, aTen; TnUI ui;
    float cercaK = 1, yaw, pitch, yawL, pitchL, paso, bob, luzPas = 1, luzCas = 1, focoK = 1, puertaA, puertaObj, tFalla = 9, falla, tSinVer, velM, tVisto, miedo, golpeK, sosten, tMano, sacude; bool focoOn, prendio, izq, cam6, cam7, apagon, vistoM, contesto, sonando, telListo, mirado, cortando; Vector3 pos0; RenderTexture rRef; RenderTexture[] rCam; ColorAdjustments aju; Vignette vin; ChromaticAberration abe; FilmGrain gra; LensDistortion len; MaterialPropertyBlock b; readonly float[] onTubo = new float[16]; float senal7 = 1; public TnPunto cerca; float suspiro;
    static float Sv(float a, float o, float k, float d) => Mathf.Lerp(a, o, 1 - Mathf.Exp(-k * d));
    TnPunto Pt(string n) { foreach (var p in puntos) if (p.id == n) return p; return null; }
    void Awake()
    {
        Yo = this; Application.targetFrameRate = 60; tactil = Application.isMobilePlatform || (Application.platform == RuntimePlatform.WebGLPlayer && Touchscreen.current != null && Mouse.current == null); nivel = Application.isEditor ? 0 : PlayerPrefs.GetInt("tnCal", tactil ? 1 : 0); foreach (var c in clips) if (c) son[c.name.Substring(2)] = c; b = new MaterialPropertyBlock();
        Shader.SetGlobalTexture("_TnMugre", mugre); Shader.SetGlobalTexture("_TnRuido", ruido3); var pf = volumen.profile; pf.TryGet(out aju); pf.TryGet(out vin); pf.TryGet(out abe); pf.TryGet(out gra); pf.TryGet(out len);
        AudioSource S(string n, float v, bool bu, Vector3? p = null, float r = 1) { var g = new GameObject("a_" + n); g.transform.SetParent(transform); var a = g.AddComponent<AudioSource>(); a.clip = son[n]; a.volume = v; a.loop = bu; a.playOnAwake = false; if (p != null) { g.transform.position = p.Value; a.spatialBlend = 1; a.minDistance = r; a.maxDistance = 30; a.rolloffMode = AudioRolloffMode.Logarithmic; } return a; }
        aAmb = S("ambiente", .55f, true); aZum = S("zumbido", .28f, true, new Vector3(0, 2.7f, 7.5f), 1.2f); aCor = S("corazon", 0, true); aAli = S("aliento", 0, true); aTel = S("timbre", .95f, true, Pt("telefono").pos, 1.6f); aEst = S("estatica", 0, true); aTen = S("tension", 0, true); for (int i = 0; i < 12; i++) { var g = new GameObject("fx"); g.transform.SetParent(transform); var a = g.AddComponent<AudioSource>(); a.playOnAwake = false; a.minDistance = 1.4f; a.maxDistance = 30; fx.Add(a); }
        rCam = new RenderTexture[cctv.Length]; for (int i = 0; i < cctv.Length; i++) { rCam[i] = new RenderTexture(tactil ? 256 : 512, tactil ? 192 : 384, 24) { name = "cam" + i }; cctv[i].targetTexture = rCam[i]; cctv[i].enabled = false; } for (int i = 0; i < pantallas.Length; i++) { b.Clear(); b.SetTexture("_BaseMap", rCam[i]); pantallas[i].SetPropertyBlock(b); }
        Pt("reglas").accion = Leer; Pt("camaras").accion = () => ui.Cctv(0); Pt("puerta").accion = Puerta; Pt("telefono").accion = Contestar; Pt("caja").accion = Caja; Pt("monitor7").accion = () => StartCoroutine(Final(false)); Pt("caja").sostener = true;
        ui = gameObject.AddComponent<TnUI>(); ui.Montar(this); Calidad(); Reiniciar(); StartCoroutine(Calentar()); RenderPipelineManager.beginCameraRendering += Antes; RenderPipelineManager.endCameraRendering += Despues; var ar = Environment.GetCommandLineArgs(); int ip = Array.IndexOf(ar, "-prueba"); if (ip >= 0 && ip + 1 < ar.Length) { carpeta = ar[ip + 1]; StartCoroutine(Demo()); }
    }
    void OnDestroy() { RenderPipelineManager.beginCameraRendering -= Antes; RenderPipelineManager.endCameraRendering -= Despues; }
    void Antes(ScriptableRenderContext x, Camera c) { bool v = Array.IndexOf(cctv, c) >= 0; Shader.SetGlobalVector("_TnLuz", v ? new Vector4(Mathf.Max(luzPas, .30f), Mathf.Max(luzCas, .5f)) : new Vector4(luzPas, luzCas)); Shader.SetGlobalVector("_TnAmb", v ? new Vector4(.05f, .05f, .05f) : (apagon ? new Vector4(.036f, .042f, .052f) : new Vector4(.008f, .010f, .012f))); }
    void Despues(ScriptableRenderContext x, Camera c) { if (c == camRefl && rRef) rRef.GenerateMips(); }
    public string NombreCal => new[] { "Alta", "Media", "Baja" }[nivel];
    public void SigCal() { nivel = (nivel + 1) % 3; PlayerPrefs.SetInt("tnCal", nivel); Calidad(); }
    void Calidad() { QualitySettings.renderPipeline = calidades[nivel]; if (rRef) rRef.Release(); int d = nivel == 0 ? 2 : nivel == 1 ? 3 : 4; int w = Mathf.Max(160, Screen.width / d), h = Mathf.Max(120, Screen.height / d); rRef = new RenderTexture(w, h, 24, RenderTextureFormat.DefaultHDR) { useMipMap = true, autoGenerateMips = false, filterMode = FilterMode.Trilinear, wrapMode = TextureWrapMode.Clamp }; camRefl.targetTexture = rRef; Shader.SetGlobalTexture("_TnRefl", rRef); linterna.shadows = LightShadows.Soft; Shader.SetGlobalVector("_TnNeb", new Vector4(1, 1, nivel == 0 ? 14 : nivel == 1 ? 8 : 5)); var ld = new float[32]; ld[8] = nivel == 0 ? 0 : nivel == 1 ? 12 : 9; cam.layerCullDistances = ld; cam.layerCullSpherical = true; int sin = nivel == 0 ? 1 << 4 : (1 << 4) | (1 << 8); camRefl.cullingMask = ~sin; camRefl.farClipPlane = nivel == 0 ? 45 : 18; foreach (var c in cctv) c.cullingMask = nivel == 0 ? ~0 : ~(1 << 8); if (volumen.profile.TryGet(out Bloom blo)) { blo.highQualityFiltering.Override(false); blo.downscale.Override(nivel == 0 ? BloomDownscaleMode.Half : BloomDownscaleMode.Quarter); blo.maxIterations.Override(nivel == 0 ? 6 : 4); } abe.active = nivel == 0; }
    public void Sonar(string n, float v = 1, Vector3? p = null, float t = 1) { var a = fx[ifx = (ifx + 1) % fx.Count]; a.Stop(); a.clip = son[n]; a.volume = v; a.pitch = t; a.spatialBlend = p == null ? 0 : 1; if (p != null) a.transform.position = p.Value; a.Play(); }
    void Hablar(string q, string s, float t = 4.5f) { Sonar("clicradio", .5f); Sonar("radio", .16f, null, UnityEngine.Random.Range(.94f, 1.05f)); ui.Sub(q, s, t); }
    void Pose(int i) { for (int k = 0; k < poses.Length; k++) poses[k].SetActive(k == i); }
    void Poner(Vector3 p, float y, float x = 0) { cuerpo.enabled = false; cuerpo.transform.position = p; cuerpo.enabled = true; yaw = yawL = y; pitch = pitchL = x; }
    void Reiniciar()
    {
        StopAllCoroutines(); estado = 0; menu = true; bloqueado = true; apagon = vistoM = contesto = sonando = telListo = mirado = cortando = cam6 = cam7 = false; luzPas = luzCas = 1; senal7 = 1; puertaA = puertaObj = 0; focoOn = prendio = false; miedo = 0; tFalla = 9; falla = 0; foreach (var p in puntos) p.activo = false; Pose(0); maniqui.SetPositionAndRotation(vitrina, Quaternion.Euler(0, vitrinaGiro, 0)); Poner(new Vector3(-.75f, .02f, -2.35f), 0, 6); aTel.Stop(); aTen.Stop(); aCor.volume = 0; aAli.volume = 0; if (!aAmb.isPlaying) aAmb.Play(); aCor.Play(); aAli.Play(); aEst.Play(); Hora(2, 58); palanca.localRotation = Quaternion.identity; ui.Menu(true); ui.Objetivo("");
    }
    void Hora(float h, float m) { horas.localRotation = Quaternion.Euler(0, 0, h0 - (h * 30 + m * .5f)); minutos.localRotation = Quaternion.Euler(0, 0, m0 - m * 6); }
    public float h0, m0; // angulo de fabrica de cada manecilla
    public void Empezar() { if (!menu || !listo) return; menu = false; ui.Menu(false); StartCoroutine(Inicio()); Atrapar(); }
    void Atrapar() { if (!tactil && !demo) Cursor.lockState = CursorLockMode.Locked; }
    IEnumerator Inicio() { ui.Negro(1, 0); aZum.Play(); yield return new WaitForSeconds(.4f); ui.Negro(0, 2.6f); yield return new WaitForSeconds(1.2f); bloqueado = false; Hablar("Central", "Fofo, ¿ya llegaste? Don Herman te dejó las reglas en el escritorio. Léelas todas.", 5.5f); ui.Objetivo("Lee las reglas del escritorio"); Pt("reglas").activo = true; }
    void Leer() { Sonar("papel", .8f); ui.Hoja(reglas, () => { Sonar("papel", .5f); if (estado == 0) { estado = 1; Pt("reglas").activo = false; Pt("camaras").activo = true; ui.Objetivo("Revisa las cámaras en los monitores"); } }); }
    public void VioCam(int i)
    {
        if (i == 1) cam6 = true; if (i == 2 && !cam7 && estado == 1) { cam7 = true; StartCoroutine(Cam7()); }
    }
    IEnumerator Cam7()
    {
        Pose(2); maniqui.SetPositionAndRotation(new Vector3(-.5f, 0, 22.4f), Quaternion.Euler(0, 12, 0)); yield return new WaitForSeconds(1.7f); Sonar("aguijon", .5f); senal7 = .35f; yield return new WaitForSeconds(.35f); senal7 = 1; yield return new WaitForSeconds(.7f); senal7 = 0; aEst.volume = .35f; Pose(0); maniqui.SetPositionAndRotation(vitrina, Quaternion.Euler(0, vitrinaGiro, 0)); yield return new WaitForSeconds(1.6f); ui.CerrarCctv(); aEst.volume = 0; estado = 2; Pt("camaras").activo = false; yield return new WaitForSeconds(.8f);
        Hablar("Central", "Se cayó la 7 otra vez. Ve a la caja eléctrica, al fondo del pasillo, y reiníciala.", 5.5f); ui.Objetivo("Reinicia la caja eléctrica al fondo del pasillo"); Pt("puerta").activo = true; Pt("puerta").texto = "Abrir la puerta"; Pt("caja").activo = true; Hora(3, 4);
    }
    void Puerta()
    {
        var p = Pt("puerta");
        if (estado == 5) { StartCoroutine(Final(true)); return; }
        if (puertaObj == 0) { puertaObj = 1; Sonar("abre", .8f, p.pos); p.activo = false; }
        else { puertaObj = 0; Sonar("cierra", 1, p.pos); p.activo = false; if (estado == 4) StartCoroutine(Encerrado()); }
    }
    void Contestar() { Pt("telefono").activo = false; sonando = false; aTel.Stop(); contesto = true; StartCoroutine(Llamada()); }
    IEnumerator Llamada() { Sonar("descuelga", .8f, Pt("telefono").pos); auricular.gameObject.SetActive(false); bloqueado = true; ui.Sub("", "…", 1.2f); yield return new WaitForSeconds(1.4f); Sonar("susurro", .55f); ui.Sub("Teléfono", "Fofo… soy Chuy. Ella ya no está en la vitrina.", 4.5f); yield return new WaitForSeconds(4.6f); auricular.gameObject.SetActive(true); Sonar("clic", .8f); bloqueado = false; miedo = .6f; }
    void Caja() { if (estado != 2) return; estado = 3; Pt("caja").activo = false; StartCoroutine(Apagon()); }
    IEnumerator Apagon()
    {
        Sonar("palanca", 1, Pt("caja").pos); for (float t = 0; t < .15f; t += Time.deltaTime) { palanca.localRotation = Quaternion.Euler(-70 * t / .15f, 0, 0); yield return null; }
        yield return new WaitForSeconds(.55f); Sonar("apagon", 1); luzPas = 1.7f; yield return new WaitForSeconds(.07f); apagon = true; luzPas = .25f; yield return new WaitForSeconds(.06f); luzPas = .9f; yield return new WaitForSeconds(.05f); luzPas = 0; luzCas = 0; aZum.Stop(); aTel.Stop(); sonando = false; Pt("telefono").activo = false; sacude = .5f; ui.Objetivo("");
        Pose(2); maniqui.SetPositionAndRotation(new Vector3(.25f, 0, 17.2f), Quaternion.identity); yield return new WaitForSeconds(2.6f); Hablar("Central", "Listo, ya volvió la 7. Oye, Fofo…", 3); yield return new WaitForSeconds(3.4f); Hablar("Central", "¿Quién es la que está parada en el pasillo?", 4.5f); yield return new WaitForSeconds(1.6f); estado = 4; velM = 1.5f; tFalla = 8; ui.Objetivo("Vuelve a la caseta. No dejes de mirarla"); Pt("puerta").activo = false; aTen.volume = 0; aTen.Play();
    }
    IEnumerator Encerrado()
    {
        estado = 5; Pose(-1); aTen.Stop(); miedo = .25f; ui.Objetivo(""); luzCas = 0; yield return new WaitForSeconds(3.4f); Sonar("toques", 1, Pt("puerta").pos + Vector3.forward * .4f); yield return new WaitForSeconds(2.3f); ui.Sub("Afuera", "Fofo, soy don Herman. Ábreme.", 4); Sonar("manija", .9f, Pt("puerta").pos); yield return new WaitForSeconds(3); Pt("puerta").activo = true; Pt("puerta").texto = "Abrirle a don Herman"; Pt("monitor7").activo = true; senal7 = 1; sel7 = 3; ui.Objetivo("Ábrele o mira la cámara 7"); yield return new WaitForSeconds(6); if (!cortando) Sonar("toques", 1, Pt("puerta").pos + Vector3.forward * .4f, .93f);
    }
    int sel7 = 2;
    IEnumerator Final(bool abrio)
    {
        if (cortando) yield break; cortando = true; Pt("puerta").activo = Pt("monitor7").activo = false; ui.Objetivo("");
        if (abrio) { puertaObj = 1; Sonar("abre", .9f, Pt("puerta").pos); yield return new WaitForSeconds(2.4f); ui.Sub("", "No hay nadie.", 2.5f); yield return new WaitForSeconds(2.2f); }
        else { bloqueado = true; Pose(2); maniqui.SetPositionAndRotation(new Vector3(-1.55f, 0, -3.25f), Quaternion.Euler(0, 40, 0)); yield return ui.Ver7(2.8f); Pose(-1); yield return new WaitForSeconds(.3f); }
        bloqueado = true; Sonar("papel", .7f); bool cerro = false; ui.Hoja(regla5, () => cerro = true); float t = 0; while (!cerro && t < 7) { t += Time.deltaTime; yield return null; } if (!cerro) ui.CerrarHoja(); yield return new WaitForSeconds(.4f);
        var at = cam.transform; var f = Quaternion.Euler(0, yaw, 0) * Vector3.back; var pj = cuerpo.transform.position; Vector3 m = pj + f * .95f; m.y = 0; m.x = Mathf.Clamp(m.x, -2.0f, 2.0f); m.z = Mathf.Max(m.z, -3.6f); if (m.z > -.2f) m.z = -.2f; if ((m - pj).magnitude < .7f) { m = pj + (Vector3.back + Vector3.left * .3f) * .9f; } Pose(4); maniqui.SetPositionAndRotation(m, Quaternion.LookRotation(Plano(pj - m))); Sonar("cruje1", 1, m + Vector3.up * 1.5f); Sonar("aliento", .9f, m + Vector3.up * 1.6f); bloqueado = false; ui.Sub("", "Hay alguien atrás de ti.", 3); t = 0;
        while (t < 5.5f && Vector3.Angle(Plano(at.forward), Plano(m - at.position)) > 42) { t += Time.deltaTime; yield return null; }
        yield return Grito(); ui.Fin("Fin de la prueba", abrio ? "Le abriste a don Herman. Él nunca viene de noche." : "La regla 5 estaba arrancada por algo.");
    }
    // dibuja una vez todo lo que sale despues, para que no se trabe la primera vez
    bool calienta; IEnumerator Calentar() { calienta = true; focoOn = true; yield return null; var f = cam.transform.position + Plano(cam.transform.forward).normalized * .9f; f.y = 0; for (int i = 0; i < poses.Length; i++) { Pose(i); maniqui.SetPositionAndRotation(f, Quaternion.Euler(0, 180, 0)); emergencia.intensity = .5f; cctv[i % cctv.Length].enabled = true; yield return null; yield return null; } calienta = false; focoOn = false; if (menu) { Pose(0); maniqui.SetPositionAndRotation(vitrina, Quaternion.Euler(0, vitrinaGiro, 0)); } listo = true; }
    public bool listo;
    static Vector3 Plano(Vector3 v) { v.y = 0; return v; }
    IEnumerator Grito()
    {
        bloqueado = true; Pose(5); ui.Callar(); var at = cam.transform; Vector3 o = at.position, d = Plano(maniqui.position - o).normalized; if (d == Vector3.zero) d = Plano(at.forward).normalized; float y1 = Mathf.Atan2(d.x, d.z) * Mathf.Rad2Deg; float x0 = pitch, y0 = yaw; Sonar("grito", 1); focoOn = true; falla = 0; focoK = .55f; float D0 = Mathf.Min(1.3f, Plano(maniqui.position - o).magnitude); golpeK = 1;
        for (float t = 0; t < .95f; t += Time.deltaTime) { float k = Mathf.Clamp01(t / .13f); yaw = yawL = Mathf.LerpAngle(y0, y1, k); pitch = pitchL = Mathf.Lerp(x0, -2, k); sacude = .42f; float q = Mathf.Lerp(D0, .56f, Mathf.Clamp01(t / .16f)) - t * .12f; var p = o + d * q; p.y = cuerpo.transform.position.y + (o.y - cuerpo.transform.position.y - 1.63f); maniqui.SetPositionAndRotation(p + UnityEngine.Random.insideUnitSphere * .012f, Quaternion.LookRotation(-d) * Quaternion.Euler(UnityEngine.Random.Range(-3f, 3f), UnityEngine.Random.Range(-4f, 4f), UnityEngine.Random.Range(-5f, 5f))); yield return null; }
        ui.Negro(1, 0); Pose(-1); aCor.volume = 0; aAli.volume = 0; aTen.Stop(); miedo = 0; yield return new WaitForSeconds(2.2f);
    }
    IEnumerator Morir() { cortando = true; yield return Grito(); ui.Letra("Dejaste de mirarla.", 2.4f); yield return new WaitForSeconds(2.6f); cortando = false; Poner(new Vector3(-1.2f, .02f, 27.4f), 170); Pose(2); maniqui.SetPositionAndRotation(new Vector3(.25f, 0, 17.2f), Quaternion.identity); velM = 1.4f; tFalla = 9; vistoM = false; golpeK = 0; focoK = 1; aTen.Play(); ui.Negro(0, 1.2f); bloqueado = false; ui.Objetivo("Vuelve a la caseta. No dejes de mirarla"); }
    public void OtraVez() { ui.Limpiar(); golpeK = 0; Reiniciar(); menu = true; Empezar(); }

    // ---------- cada cuadro
    void Update()
    {
        float d = Mathf.Min(Time.deltaTime, .05f); fps = Mathf.Lerp(fps, 1 / Mathf.Max(Time.unscaledDeltaTime, .0001f), .05f); Vector2 mov = ui.joy, mir = ui.giro * .16f; ui.giro = Vector2.zero; bool usar = ui.usar, man = ui.usarMan; ui.usar = false; var k = Keyboard.current; var m = Mouse.current; bool corre = false;
        if (k != null) { Vector2 q = new((k.dKey.isPressed ? 1 : 0) - (k.aKey.isPressed ? 1 : 0), (k.wKey.isPressed ? 1 : 0) - (k.sKey.isPressed ? 1 : 0)); if (q != Vector2.zero) mov = q.normalized; usar |= k.eKey.wasPressedThisFrame; man |= k.eKey.isPressed; corre = k.leftShiftKey.isPressed; if (k.fKey.wasPressedThisFrame) Foco(); if (k.escapeKey.wasPressedThisFrame) Cursor.lockState = CursorLockMode.None; }
        if (m != null && !tactil) { if (Cursor.lockState == CursorLockMode.Locked) { mir += m.delta.ReadValue() * new Vector2(.085f, .075f); if (m.leftButton.wasPressedThisFrame) usar = true; man |= m.leftButton.isPressed; } else if (m.leftButton.wasPressedThisFrame && !menu && !ui.Libre) Atrapar(); }
        if (demo) { mov = dMov; if (dUsar) { usar = true; dUsar = false; } man |= dMan; }
        if (ui.Tapando) { if (usar || (k != null && (k.spaceKey.wasPressedThisFrame))) ui.Avanza(); mov = Vector2.zero; mir = Vector2.zero; usar = man = false; if (k != null) { if (k.dKey.wasPressedThisFrame || k.rightArrowKey.wasPressedThisFrame) ui.Otra(1); if (k.aKey.wasPressedThisFrame || k.leftArrowKey.wasPressedThisFrame) ui.Otra(-1); } }
        if (bloqueado) { mov = Vector2.zero; mir *= menu ? 0 : .25f; usar = man = false; }
        yaw += mir.x; pitch = Mathf.Clamp(pitch - mir.y, -75, 75); float v = corre ? 3.3f : 2.05f; if (mov.y < -.1f) v *= .74f; var des = Quaternion.Euler(0, yaw, 0) * new Vector3(mov.x, 0, mov.y) * v; velSuave = Vector3.Lerp(velSuave, des, 1 - Mathf.Exp(-9 * d)); if (cuerpo.enabled) cuerpo.Move((velSuave + Vector3.down * 3) * d);
        float va = Plano(cuerpo.velocity).magnitude; paso += va * d; if (paso > (corre ? 1.15f : .82f)) { paso = 0; izq = !izq; bool agua = false; Sonar("paso" + UnityEngine.Random.Range(0, 6), (corre ? .5f : .3f) * (agua ? 1.2f : 1), null, UnityEngine.Random.Range(.82f, .98f) * (izq ? 1 : .96f)); }
        bob = Sv(bob, Mathf.Clamp01(va / 2), 7, d); Luces(d); Eventos(d); Enemigo(d); Interaccion(usar, man, d); Camaras();
    }
    Vector3 velSuave; public void Foco() { if (menu || estado < 1) return; focoOn = !focoOn; Sonar("clic", .7f, null, focoOn ? 1.1f : .9f); }
    void LateUpdate()
    {
        float d = Mathf.Min(Time.deltaTime, .05f), t = Time.time; sacude = Mathf.MoveTowards(sacude, 0, d * 1.4f); float fa = paso / .82f * Mathf.PI, sg = izq ? 1 : -1; float hx = Mathf.Sin(fa) * .022f * sg * bob, hy = -Mathf.Abs(Mathf.Sin(fa)) * .035f * bob + Mathf.Sin(t * 1.3f) * .006f * (1 + miedo * 1.5f); float n(float q, float f) => (Mathf.PerlinNoise(q, t * f) - .5f) * 2; float te = .35f + miedo * .9f + sacude * 6;
        yawL = Mathf.LerpAngle(yawL, yaw, 1 - Mathf.Exp(-22 * d)); pitchL = Mathf.Lerp(pitchL, pitch, 1 - Mathf.Exp(-22 * d)); var c = cam.transform; c.position = cuerpo.transform.position + new Vector3(0, 1.57f + hy, 0) + Quaternion.Euler(0, yawL, 0) * new Vector3(hx, 0, 0); c.rotation = Quaternion.Euler(pitchL + n(1, .7f) * te * (1 + sacude * 2), yawL + n(5, .6f) * te * (1 + sacude * 2), n(9, .5f) * te * .8f + hx * 22 - Vector3.Dot(velSuave, c.right) * .5f);
        var fr = Quaternion.Euler(pitch - golpeK * 13 + n(21, .9f) * 1.1f + hy * 40, yaw + n(27, .8f) * 1.3f + hx * 60, 0); foco.rotation = Quaternion.Slerp(foco.rotation, fr, 1 - Mathf.Exp(-(golpeK > 0 ? 60 : 9) * d)); foco.position = c.position + c.rotation * new Vector3(.17f, -.20f, .12f); // reflejo del piso
        var rc = camRefl.transform; var p = c.position; rc.position = new Vector3(p.x, -p.y, p.z); var fo = c.forward; var up = c.up; rc.rotation = Quaternion.LookRotation(new Vector3(fo.x, -fo.y, fo.z), new Vector3(up.x, -up.y, up.z)); camRefl.fieldOfView = cam.fieldOfView; camRefl.aspect = cam.aspect; camRefl.enabled = !ui.Tapando && (nivel == 0 || (pitchL > -32 && (Time.frameCount & 1) == 0));
        if (Physics.Raycast(foco.position, foco.forward, out var hit, 14, ~0, QueryTriggerInteraction.Ignore)) { rebote.transform.position = Vector3.Lerp(rebote.transform.position, hit.point - foco.forward * .35f + hit.normal * .25f, 1 - Mathf.Exp(-20 * d)); cercaK = Sv(cercaK, Mathf.Clamp(hit.distance / 3.4f, .13f, 2.3f), 9, d); rebote.intensity = linterna.intensity * .034f / (1 + hit.distance * hit.distance * .05f); } else rebote.intensity = 0; if (polvo) polvo.transform.position = c.position + c.forward * 2.2f;
        Shader.SetGlobalVector("_TnFoco", foco.position); Vector4 di = foco.forward; di.w = Mathf.Cos(linterna.spotAngle * .5f * Mathf.Deg2Rad); Shader.SetGlobalVector("_TnDir", di); var fc = (Vector4)linterna.color; fc.w = linterna.intensity * .0016f; Shader.SetGlobalVector("_TnFocoC", fc);
        aju.postExposure.Override(.85f + golpeK * .1f); vin.intensity.Override(.34f + miedo * .16f); abe.intensity.Override(.10f + miedo * .25f + sacude * .4f + golpeK * .3f); gra.intensity.Override(.34f + miedo * .2f); len.intensity.Override(-.10f - miedo * .05f); cam.fieldOfView = Mathf.Lerp(cam.fieldOfView, (Screen.height > Screen.width ? 78 : 64) - miedo * 4 + golpeK * 6, d * 8);
    }
    readonly Vector4[] pun = new Vector4[6], col = new Vector4[6];
    void Luces(float d)
    {
        float t = Time.time; float titi(float s, float um) { float n = Mathf.PerlinNoise(t * 9 + s, s) * .6f + Mathf.PerlinNoise(t * 31 + s, s * 2) * .4f; return n > um ? 1 : Mathf.PerlinNoise(t * 60, s) * .3f; }
        for (int i = 0; i < tubos.Length; i++) { float o = tuboModo[i] switch { 0 => 1, 1 => titi(i * 7.3f, .46f), 2 => .0f, 3 => titi(i * 3.1f, .30f) * .8f, _ => 1 }; bool cas = tuboModo[i] == 4; o *= cas ? luzCas : luzPas; onTubo[i] = o; b.Clear(); b.SetFloat("_On", o); tubos[i].SetPropertyBlock(b); }
        titila.intensity = 5.2f * onTubo[2] ; titila2.intensity = 4 * onTubo[5]; float tz = apagon ? 0 : .9f + .1f * Mathf.PerlinNoise(t * 4, 3); tienda.intensity = 7 * tz; b.Clear(); b.SetFloat("_On", tz); rotModas.SetPropertyBlock(b); lampara.intensity = luzCas * 1.3f; emergencia.intensity = apagon ? .55f + .1f * Mathf.Sin(t * 2) : 0; salidaLuz.intensity = apagon ? 1.1f : .8f; if (aZum.isPlaying) aZum.volume = .20f + .14f * onTubo[2];
        if (falla > 0) { falla -= d; focoK = Mathf.PerlinNoise(t * 40, 1) > .62f ? .5f : .0f; if (falla <= 0) { focoK = 1; Sonar("clic", .35f); } } else if (golpeK == 0) focoK = Sv(focoK, 1 - .12f * Mathf.PerlinNoise(t * 2, 8), 12, d); linterna.intensity = focoOn && (!menu || calienta) ? 40 * focoK * cercaK : 0;
        float vt = Mathf.PerlinNoise(t * 14, 4); monitorLuz.intensity = .55f + .16f * vt; for (int i = 0; i < pantallas.Length; i++) { int r = i == 2 ? sel7 : i; b.Clear(); b.SetTexture("_BaseMap", rCam[estado == 5 && i < 2 ? i : r]); b.SetFloat("_Senal", i == 2 ? senal7 : 1); b.SetFloat("_On", estado == 5 && i < 2 ? 0 : 1); pantallas[i].SetPropertyBlock(b); }
        void P(int i, Vector3 p, Color c, float k) { pun[i] = p; col[i] = (Vector4)(c * k); } var fr = new Color(.72f, .86f, .82f);  P(0, new Vector3(0, 2.75f, 2.5f), fr, .010f * onTubo[0]); P(1, new Vector3(0, 2.75f, 7.5f), fr, .010f * onTubo[1]); P(2, titila.transform.position, fr, .012f * onTubo[2]); P(3, new Vector3(0, 2.75f, 22.5f), fr, .010f * onTubo[4]); P(4, salidaLuz.transform.position, new Color(.1f, 1, .4f), .007f); P(5, tienda.transform.position, new Color(1, .72f, .42f), .010f * tz); Shader.SetGlobalVectorArray("_TnPun", pun); Shader.SetGlobalVectorArray("_TnCol", col);
        puertaA = Mathf.MoveTowards(puertaA, puertaObj, d * (puertaObj > puertaA ? .85f : 3.6f)); puerta.localRotation = Quaternion.Euler(0, 100 * Mathf.SmoothStep(0, 1, puertaA), 0);
        aCor.volume = Sv(aCor.volume, miedo > .3f ? miedo * .8f : 0, 3, d); aCor.pitch = .9f + miedo * .7f; aAli.volume = Sv(aAli.volume, golpeK > 0 ? 0 : miedo > .45f ? .22f * miedo : 0, 2, d); aAmb.volume = Sv(aAmb.volume, estado == 5 ? .15f : apagon ? .8f : .55f, 1, d);
    }
    void Eventos(float d)
    {
        var p = cuerpo.transform.position; if (menu) return; suspiro -= d; if (suspiro < 0) { suspiro = UnityEngine.Random.Range(4f, 9f); Sonar("gota", .5f, new Vector3(-1.1f, .2f, 10.4f), UnityEngine.Random.Range(.9f, 1.1f)); }
        if (estado == 2 && !prendio && p.z > -.5f) { prendio = true; if (!focoOn) { focoOn = true; Sonar("clic", .8f); } }
        if (estado == 2)
        {
            if (p.z > 18.2f && !mirado && Vector3.Angle(Plano(cam.transform.forward), Plano(vitrina - p)) > 62) { mirado = true; Pose(1); Sonar("cruje0", .9f, vitrina + Vector3.up * 1.5f); miedo = .35f; }
            if (p.z > 16.4f && !telListo) { telListo = true; sonando = true; aTel.Play(); Pt("telefono").activo = true; }
            if (sonando && p.z > 25.5f) { sonando = false; aTel.Stop(); Pt("telefono").activo = false; miedo = .3f; }
        }
        if (estado < 3) miedo = Mathf.MoveTowards(miedo, mirado ? .18f : 0, d * .05f);
        if (estado == 4 && p.z < -.45f && puertaObj == 1) { var q = Pt("puerta"); if (!q.activo) { q.activo = true; q.texto = "Cerrar la puerta"; ui.Objetivo("¡Cierra la puerta!"); } } else if (estado == 4 && puertaObj == 1) Pt("puerta").activo = false;
    }
    static readonly float[] ALT = { 1.6f, 1.0f, .4f };
    public bool LaVe(float margen = 0)
    {
        var q = maniqui.position; var c = cam.transform; bool luz = focoOn && focoK > .3f; foreach (var h in ALT) { var w = q + Vector3.up * h; var v = cam.WorldToViewportPoint(w); if (v.z > 0 && v.x > -.02f - margen && v.x < 1.02f + margen && v.y > -.02f && v.y < 1.02f) { var a = w - c.position; if (!luz && a.magnitude > 1.2f) continue; if (!Physics.Raycast(c.position, a.normalized, a.magnitude - .4f, 1 << 0, QueryTriggerInteraction.Ignore)) return true; } } return false;
    }
    void Enemigo(float d)
    {
        if (estado != 4 || cortando) return; var p = cuerpo.transform.position; var q = maniqui.position; float di = Plano(p - q).magnitude; bool ve = LaVe(); if (ve) { tVisto += d; tSinVer = 0; if (!vistoM && di < 14) { vistoM = true; Sonar("golpe", .9f); miedo = .8f; } } else { tSinVer += d; tVisto = 0; }
        tFalla -= d; if (tFalla < 0 && falla <= 0 && vistoM && di < 13) { falla = UnityEngine.Random.Range(.38f, .7f); tFalla = UnityEngine.Random.Range(6.5f, 10.5f); Sonar("clic", .4f, null, .8f); }
        if (!ve && tSinVer > .12f && !ui.Tapando) { velM = Mathf.Min(3.1f, velM + d * .10f); var dir = Plano(p - q); float par = falla > 0 ? 1.7f : .75f; float av = Mathf.Min(velM * d * (falla > 0 ? 2.2f : 1), Mathf.Max(0, di - par)); var nq = q + dir.normalized * av; if (nq.z < 0) nq.x = Mathf.Clamp(nq.x, .98f, 1.6f); nq.x = Mathf.Clamp(nq.x, -2, 2); maniqui.position = nq; maniqui.rotation = Quaternion.LookRotation(dir); di = Plano(p - nq).magnitude; Pose(di > 6.5f ? 2 : di > 3 ? 3 : 4); tMano -= av; if (tMano < 0 && av > 0) { tMano = 1.5f; Sonar("cruje" + UnityEngine.Random.Range(0, 3), .8f, nq + Vector3.up, UnityEngine.Random.Range(.9f, 1.1f)); } if (di < 1.0f && falla <= 0 && tSinVer > .5f) { StartCoroutine(Morir()); return; } }
        float ob = Mathf.Clamp01(1.15f - di / 13); miedo = Sv(miedo, Mathf.Max(.25f, ob), 1.5f, d); aTen.volume = Sv(aTen.volume, .18f + ob * .5f, 1.5f, d);
    }
    void Interaccion(bool usar, bool man, float d)
    {
        cerca = null; if (menu || bloqueado || ui.Tapando) { ui.Aviso(null, 0); sosten = 0; return; } var c = cam.transform; float me = 34; foreach (var p in puntos) { if (!p.activo) continue; var a = p.pos - c.position; if (Plano(a).magnitude > p.dist) continue; float g = Vector3.Angle(c.forward, a); if (g < me) { me = g; cerca = p; } }
        if (cerca != null && cerca.sostener) { sosten = man ? sosten + d / 1.6f : Mathf.Max(0, sosten - d * 2); if (sosten >= 1) { sosten = 0; cerca.accion(); } } else { sosten = 0; if (cerca != null && usar) cerca.accion(); } ui.Aviso(cerca, sosten);
    }
    void Camaras() { int f = Time.frameCount, cada = nivel == 0 ? 12 : 36; bool ca = cuerpo.transform.position.z < (nivel == 0 ? 1.5f : -.2f) && cam.transform.forward.z > -.2f; for (int i = 0; i < cctv.Length; i++) cctv[i].enabled = ui.camVer >= 0 ? i == ui.camVer && (nivel == 0 || (f & 1) == 0) : ca && !menu && f % cada == i * cada / 4 + 1 && (i < 3 || estado == 5); }
    public RenderTexture Rt(int i) => rCam[i]; public float Senal(int i) => i == 2 ? senal7 : 1;

    void Salir() {
#if UNITY_EDITOR
        UnityEditor.EditorApplication.ExitPlaymode();
#else
        Application.Quit();
#endif
    }
    // ---------- prueba automatica
    public static bool demo; Vector2 dMov; bool dUsar, dMan; int nF;
    public void Prueba() => StartCoroutine(Demo()); IEnumerator Foto(string n) { yield return new WaitForEndOfFrame(); if (string.IsNullOrEmpty(carpeta)) yield break; var t = ScreenCapture.CaptureScreenshotAsTexture(); System.IO.File.WriteAllBytes(carpeta + "/t" + (nF++).ToString("00") + "_" + n + ".jpg", t.EncodeToJPG(90)); Destroy(t); }
    void An(string s) { try { System.IO.File.AppendAllText(carpeta + "/registro.txt", "[T] " + s + " estado " + estado + " pos " + cuerpo.transform.position.ToString("F1") + " fps " + fps.ToString("F0") + "\n"); } catch { } }
    IEnumerator Ir(float x, float z, bool mira = true, float lim = 25) { float t = 0; while (t < lim) { var a = Plano(new Vector3(x, 0, z) - cuerpo.transform.position); if (a.magnitude < .22f) break; if (mira) { yaw = Mathf.MoveTowardsAngle(yaw, Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg, Time.deltaTime * 220); pitch = Mathf.MoveTowards(pitch, 3, Time.deltaTime * 60); } var l = Quaternion.Euler(0, -yaw, 0) * a.normalized; dMov = new Vector2(l.x, l.z); t += Time.deltaTime; yield return null; } dMov = Vector2.zero; if (t >= lim) An("ATORADO hacia " + x + "," + z); }
    IEnumerator Mira(Vector3 q, float s = .6f) { float y0 = yaw, x0 = pitch; for (float t = 0; t < 1; t += Time.deltaTime / s) { var a = q - cam.transform.position; yaw = Mathf.LerpAngle(y0, Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg, Mathf.SmoothStep(0, 1, t)); pitch = Mathf.Lerp(x0, -Mathf.Asin(a.normalized.y) * Mathf.Rad2Deg, Mathf.SmoothStep(0, 1, t)); yield return null; } yield return new WaitForSeconds(.35f); }
    public IEnumerator Fotos()
    {
        demo = true; focoOn = true; yield return new WaitForSeconds(1.5f); menu = false; ui.Menu(false); bloqueado = true; void E(Vector3 p, Vector3 q) { Poner(p, 0); var a = q - (p + Vector3.up * 1.64f); yaw = yawL = Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg; pitch = pitchL = -Mathf.Asin(a.normalized.y) * Mathf.Rad2Deg; foco.rotation = Quaternion.Euler(pitch, yaw, 0); }
        var L = new (string, Vector3, Vector3)[] { ("caseta", new(.3f, 0, -3.2f), new(-.8f, 1.05f, -.4f)), ("caseta2", new(-.9f, 0, -.95f), new(.8f, 1.1f, -4)), ("monitores", new(-.75f, 0, -1.65f), new(-.75f, 1f, -.4f)), ("pasillo", new(.4f, 0, .6f), new(0, 1.3f, 20)), ("cortinas", new(1f, 0, 6.5f), new(-2.4f, 1.3f, 9.5f)), ("banca", new(-1.4f, 0, 7.6f), new(2.4f, .8f, 10)), ("vitrina", new(-1.4f, 0, 13.2f), new(3.2f, 1.3f, 14.9f)), ("vitrina2", new(1.2f, 0, 14.4f), new(3.2f, 1.6f, 14.7f)), ("telefono", new(-.6f, 0, 17.6f), new(-2.4f, 1.3f, 19)), ("lateral", new(-.8f, 0, 21.4f), new(-6f, 1.1f, 23)), ("fondo", new(.5f, 0, 23.5f), new(0, 1.4f, 30)), ("caja", new(-1f, 0, 27.2f), new(-2.4f, 1.4f, 28)), ("regreso", new(-.6f, 0, 27.5f), new(0, 1.2f, 10)) };
        foreach (var (n, p, q) in L) { E(p, q); yield return new WaitForSeconds(.45f); yield return Foto(n); } An("fotos luz"); apagon = true; luzPas = luzCas = 0; estado = 3; int i = 0; foreach (var (po, z) in new[] { (2, 17f), (3, 21.5f), (4, 24.6f) }) { Pose(po); maniqui.SetPositionAndRotation(new Vector3(.2f, 0, z), Quaternion.Euler(0, 4, 0)); E(new Vector3(-.1f, 0, 27), new Vector3(.2f, 1.3f, z)); yield return new WaitForSeconds(.45f); yield return Foto("oscuro" + i++); } Pose(2); maniqui.position = new Vector3(-1.5f, 0, -3.2f); E(new Vector3(.2f, 0, -1.2f), new Vector3(-1.5f, 1.2f, -3.2f)); yield return new WaitForSeconds(.45f); yield return Foto("casetaoscura"); golpeK = 1; Pose(5); var f = cam.transform.forward; maniqui.position = Plano(cam.transform.position + f * .58f); maniqui.rotation = Quaternion.LookRotation(Plano(-f)); yield return new WaitForSeconds(.3f); yield return Foto("cara"); golpeK = 0; Pose(4); E(new Vector3(-.1f, 0, 26), new Vector3(0, 1, 5)); maniqui.position = new Vector3(0, 0, 20); yield return new WaitForSeconds(.4f); yield return Foto("lejos"); An("fin fotos cercaK " + cercaK + " focoK " + focoK + " on " + focoOn); Salir();
    }
    public IEnumerator Demo()
    {
        demo = true; yield return new WaitForSeconds(2); yield return Foto("menu"); Empezar(); yield return new WaitForSeconds(4); yield return Foto("inicio"); yield return Ir(-.55f, -1.35f); yield return Mira(Pt("reglas").pos); An("reglas " + (cerca?.id)); yield return Foto("aviso"); dUsar = true; yield return new WaitForSeconds(1); yield return Foto("hoja"); ui.Avanza(); yield return new WaitForSeconds(.6f); yield return Mira(Pt("camaras").pos); An("camaras " + (cerca?.id)); dUsar = true; yield return new WaitForSeconds(1.2f); yield return Foto("cam5"); ui.Otra(1); yield return new WaitForSeconds(1.2f); yield return Foto("cam6"); ui.Otra(1); yield return new WaitForSeconds(1.2f); yield return Foto("cam7"); yield return new WaitForSeconds(2.2f); yield return Foto("cam7b"); yield return new WaitForSeconds(3.5f); An("tras cam7");
        yield return Ir(.6f, -1.6f); yield return Ir(1.25f, -.95f); yield return Mira(Pt("puerta").pos); An("puerta " + (cerca?.id)); dUsar = true; yield return new WaitForSeconds(1.6f); yield return Ir(1.2f, 1.2f); yield return Foto("salgo"); yield return Ir(.1f, 13); yield return Mira(vitrina + Vector3.up * 1.4f); yield return Foto("maniqui"); yield return Ir(-.9f, 19); yield return Foto("suena"); An("tel " + sonando); yield return Mira(vitrina + Vector3.up * 1.5f, .8f); yield return Foto("volteo"); An("mirado " + mirado); yield return Mira(Pt("telefono").pos); if (cerca != null) dUsar = true; An("contesta " + (cerca?.id)); yield return new WaitForSeconds(7.5f); yield return Ir(-1.2f, 27.6f); yield return Mira(Pt("caja").pos); An("caja " + (cerca?.id)); dMan = true; yield return new WaitForSeconds(2.2f); dMan = false; yield return new WaitForSeconds(8.5f); An("apagon"); yield return Mira(maniqui.position + Vector3.up * 1.3f); yield return Foto("ahiesta");
        float t = 0; while (estado == 4 && cuerpo.transform.position.z > -1.0f && t < 70) { t += Time.deltaTime; var q = maniqui.position + Vector3.up * 1.2f; var a = q - cam.transform.position; yaw = Mathf.MoveTowardsAngle(yaw, Mathf.Atan2(a.x, a.z) * Mathf.Rad2Deg, Time.deltaTime * 260); pitch = Mathf.MoveTowards(pitch, -Mathf.Asin(a.normalized.y) * Mathf.Rad2Deg, Time.deltaTime * 80); var p = cuerpo.transform.position; float dz = maniqui.position.z - p.z; float ox = p.z < 2.2f ? 1.2f : Mathf.Abs(dz) < 3.2f ? (maniqui.position.x > 0 ? -1.75f : 1.75f) : p.x * .9f; var g = Plano(new Vector3(ox, 0, p.z - 1.3f) - p).normalized; var l = Quaternion.Euler(0, -yaw, 0) * g; dMov = new Vector2(l.x, l.z); if ((int)(t * 2) % 9 == 0 && (int)(t * 60) % 30 == 0 && nF < 30) yield return Foto("regreso"); yield return null; } dMov = Vector2.zero; An("en caseta t " + t.ToString("F1") + " maniqui " + maniqui.position.ToString("F1"));
        yield return Mira(Pt("puerta").pos, .4f); An("cerrar " + (cerca?.id)); dUsar = true; yield return new WaitForSeconds(9.5f); An("toca"); yield return Foto("toca"); yield return Ir(-.4f, -1.5f); yield return Mira(Pt("monitor7").pos); An("mon7 " + (cerca?.id)); dUsar = true; yield return new WaitForSeconds(1.6f); yield return Foto("ver7"); yield return new WaitForSeconds(3); yield return Foto("regla5"); ui.Avanza(); yield return new WaitForSeconds(1); yaw += 178; for (int i = 0; i < 6; i++) { yield return new WaitForSeconds(.11f); yield return Foto("susto"); } yield return new WaitForSeconds(4); yield return Foto("fin"); An("FIN"); demo = false; Salir();
    }
}
