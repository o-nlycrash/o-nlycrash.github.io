using System.Collections.Generic; using UnityEngine; using UnityEngine.UI; using UnityEngine.EventSystems; using UnityEngine.InputSystem.UI;
// Interfaz: barras, botones, palanca tactil, numeros de dano.
public class PraderaUI : MonoBehaviour
{
    public static PraderaUI Yo; public Vector2 joy, giro; public readonly bool[] pulsado = new bool[5], toque = new bool[5];
    PraderaJuego J; RectTransform raiz; Image bM, bJ, bJ2, rojo; readonly Image[] cds = new Image[4]; readonly Text[] cdt = new Text[4]; Text fps, aviso, cal; RectTransform bola, basePal; float jj = 1; CanvasGroup gJ; readonly List<(Text t, Vector3 p, float v, bool g)> nums = new(); Camera cam; readonly List<RectTransform> botones = new(); bool vert; RectTransform[] rb = new RectTransform[5]; RectTransform rJefe, rMago;
    static readonly Color TINTA = new(.055f, .06f, .075f, .72f), ORO = new(.93f, .78f, .47f), CLARO = new(.97f, .94f, .88f);
    RectTransform R(string n, Transform p, Vector2 an, Vector2 pos, Vector2 tam) { var g = new GameObject(n, typeof(RectTransform)); var r = (RectTransform)g.transform; r.SetParent(p, false); r.anchorMin = r.anchorMax = r.pivot = an; r.anchoredPosition = pos; r.sizeDelta = tam; return r; }
    Image I(RectTransform r, Sprite s, Color c, bool cort = false) { var i = r.gameObject.AddComponent<Image>(); i.sprite = s; i.color = c; i.raycastTarget = false; if (cort) { i.type = Image.Type.Sliced; i.pixelsPerUnitMultiplier = 2.4f; } return i; }
    Text T(string n, Transform p, Vector2 an, Vector2 pos, Vector2 tam, string s, int z, Color c, Font f, TextAnchor al) { var r = R(n, p, an, pos, tam); var t = r.gameObject.AddComponent<Text>(); t.font = f; t.fontSize = z; t.text = s; t.color = c; t.alignment = al; t.raycastTarget = false; t.horizontalOverflow = HorizontalWrapMode.Overflow; t.verticalOverflow = VerticalWrapMode.Overflow; var o = r.gameObject.AddComponent<Shadow>(); o.effectColor = new Color(0, 0, 0, .75f); o.effectDistance = new Vector2(1.5f, -1.5f); return t; }
    static void Lleno(RectTransform r, float m = 0) { r.anchorMin = Vector2.zero; r.anchorMax = Vector2.one; r.offsetMin = Vector2.one * m; r.offsetMax = -Vector2.one * m; r.pivot = Vector2.one * .5f; }
    Image Barra(Transform p, Vector2 an, Vector2 pos, Vector2 tam, Color c, out Image atras) { var f = R("barra", p, an, pos, tam); I(f, J.panel, TINTA, true); var a = R("a", f, Vector2.zero, default, default); Lleno(a, 3); atras = I(a, J.panel, new Color(1, .85f, .6f, .75f), true); var b = R("b", f, Vector2.zero, default, default); Lleno(b, 3); return I(b, J.panel, c, true); }
    static void Pon(Image i, float k) { var r = i.rectTransform; r.anchorMax = new Vector2(Mathf.Clamp01(k), 1); i.enabled = k > .012f; }
    public void Montar(PraderaJuego j)
    {
        Yo = this; J = j; cam = Camera.main; var go = new GameObject("UI", typeof(Canvas), typeof(CanvasScaler), typeof(GraphicRaycaster)); var c = go.GetComponent<Canvas>(); c.renderMode = RenderMode.ScreenSpaceOverlay; var s = go.GetComponent<CanvasScaler>(); s.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize; s.referenceResolution = new Vector2(1280, 720); s.screenMatchMode = CanvasScaler.ScreenMatchMode.Expand;
        if (!FindAnyObjectByType<EventSystem>()) new GameObject("Eventos", typeof(EventSystem), typeof(InputSystemUIInputModule));
        var ro = R("rojo", go.transform, Vector2.zero, default, default); Lleno(ro); rojo = I(ro, null, new Color(.6f, 0, 0, 0)); raiz = R("segura", go.transform, Vector2.zero, default, default); Lleno(raiz);
        if (J.tactil) { var z = R("giro", raiz, Vector2.zero, default, default); Lleno(z); var im = z.gameObject.AddComponent<Image>(); im.color = Color.clear; var a = z.gameObject.AddComponent<PraderaArrastre>(); a.mover = d => giro += d; }
        rMago = R("mago", raiz, new Vector2(0, 1), new Vector2(24, -20), new Vector2(300, 52)); T("n", rMago, new Vector2(0, 1), new Vector2(3, 0), new Vector2(200, 24), "Mago de brasas", 18, CLARO, J.titulo, TextAnchor.UpperLeft); bM = Barra(rMago, new Vector2(0, 1), new Vector2(0, -28), new Vector2(270, 17), new Color(.80f, .22f, .17f), out var x); x.enabled = false;
        rJefe = R("jefe", raiz, new Vector2(.5f, 1), new Vector2(0, -20), new Vector2(460, 56)); gJ = rJefe.gameObject.AddComponent<CanvasGroup>(); T("n", rJefe, new Vector2(.5f, 1), Vector2.zero, new Vector2(460, 26), "Guardián del Valle", 22, ORO, J.titulo, TextAnchor.UpperCenter); bJ = Barra(rJefe, new Vector2(.5f, 1), new Vector2(0, -33), new Vector2(460, 15), new Color(.16f, .66f, .62f), out bJ2);
        fps = T("fps", raiz, new Vector2(1, 1), new Vector2(-20, -18), new Vector2(200, 20), "", 14, new Color(1, 1, 1, .55f), J.texto, TextAnchor.UpperRight);
        var q = R("cal", raiz, new Vector2(1, 1), new Vector2(-18, -42), new Vector2(128, 34)); var qi = I(q, J.panel, TINTA, true); qi.raycastTarget = true; var bt = q.gameObject.AddComponent<PraderaBoton>(); bt.abajo = () => { J.SigCalidad(); cal.text = "Calidad: " + J.NombreCalidad; }; cal = T("t", q, Vector2.one * .5f, Vector2.zero, new Vector2(120, 30), "Calidad: " + J.NombreCalidad, 15, CLARO, J.texto, TextAnchor.MiddleCenter); botones.Add(q);
        aviso = T("aviso", raiz, new Vector2(.5f, .5f), new Vector2(0, 120), new Vector2(800, 60), "", 36, ORO, J.titulo, TextAnchor.MiddleCenter);
        string[] te = { "Clic", "Q", "Shift", "R" };
        for (int i = 0; i < 4; i++) rb[i] = Boton(i, J.iconos[i], te[i]);
        if (J.tactil)
        {
            basePal = R("palanca", raiz, Vector2.zero, new Vector2(46, 40), new Vector2(170, 170)); var im = I(basePal, J.circulo, new Color(.05f, .055f, .07f, .35f)); im.raycastTarget = true; var ar = R("aro", basePal, Vector2.zero, default, default); Lleno(ar); I(ar, J.aro, new Color(1, 1, 1, .35f)); bola = R("bola", basePal, Vector2.one * .5f, Vector2.zero, new Vector2(72, 72)); I(bola, J.circulo, new Color(1, .96f, .88f, .8f));
            var a = basePal.gameObject.AddComponent<PraderaArrastre>(); a.abs = p => { RectTransformUtility.ScreenPointToLocalPointInRectangle(basePal, p, null, out var l); l -= basePal.rect.center; var v = Vector2.ClampMagnitude(l / 62f, 1); joy = v; bola.anchoredPosition = v * 56; }; a.fin = () => { joy = Vector2.zero; bola.anchoredPosition = Vector2.zero; };
            rb[4] = Boton(4, null, "Saltar");
        }
        var mi = R("mira", raiz, Vector2.one * .5f, Vector2.zero, new Vector2(7, 7)); I(mi, J.circulo, new Color(1, 1, 1, .8f)); var mi2 = R("mira2", raiz, Vector2.one * .5f, Vector2.zero, new Vector2(26, 26)); I(mi2, J.aro, new Color(1, 1, 1, .3f)); Colocar();
    }
    RectTransform Boton(int i, Sprite ic, string te)
    {
        var r = R("b" + i, raiz, Vector2.zero, default, Vector2.one * 80); var f = I(r, J.circulo, TINTA); f.raycastTarget = true; var b = r.gameObject.AddComponent<PraderaBoton>(); b.abajo = () => { pulsado[i] = true; toque[i] = true; }; b.arriba = () => pulsado[i] = false; botones.Add(r); Text t0 = null;
        if (ic) { var q = R("ic", r, Vector2.zero, default, default); q.anchorMin = Vector2.one * .2f; q.anchorMax = Vector2.one * .8f; q.offsetMin = q.offsetMax = Vector2.zero; I(q, ic, Color.white); var z = R("cd", r, Vector2.zero, default, default); Lleno(z); cds[i] = I(z, J.circulo, new Color(.02f, .02f, .03f, .74f)); cds[i].type = Image.Type.Filled; cds[i].fillMethod = Image.FillMethod.Radial360; cds[i].fillOrigin = 2; cds[i].fillClockwise = false; cdt[i] = T("s", r, Vector2.one * .5f, Vector2.zero, new Vector2(80, 40), "", 26, CLARO, J.texto, TextAnchor.MiddleCenter); }
        else t0 = T("s", r, Vector2.one * .5f, Vector2.zero, new Vector2(80, 40), te, 16, CLARO, J.texto, TextAnchor.MiddleCenter);
        var a = R("aro", r, Vector2.zero, default, default); Lleno(a); I(a, J.aro, i == 3 ? new Color(1, .55f, .2f) : new Color(.93f, .78f, .47f, .75f));
        if (!J.tactil) T("k", r, new Vector2(.5f, 0), new Vector2(0, -23), new Vector2(80, 20), te, 15, CLARO, J.texto, TextAnchor.MiddleCenter); return r;
    }
    void Colocar()
    {
        vert = Screen.height > Screen.width; var sa = Screen.safeArea; raiz.anchorMin = new Vector2(sa.xMin / Screen.width, sa.yMin / Screen.height); raiz.anchorMax = new Vector2(sa.xMax / Screen.width, sa.yMax / Screen.height); raiz.offsetMin = raiz.offsetMax = Vector2.zero; var sc = raiz.GetComponentInParent<CanvasScaler>(); sc.referenceResolution = vert ? new Vector2(640, 1100) : new Vector2(1280, 720);
        void P(int i, Vector2 an, Vector2 p, float t) { if (!rb[i]) return; rb[i].anchorMin = rb[i].anchorMax = an; rb[i].pivot = Vector2.one * .5f; rb[i].anchoredPosition = p; rb[i].sizeDelta = Vector2.one * t; }
        if (J.tactil) { var a = new Vector2(1, 0); P(0, a, new Vector2(-96, 96), 124); P(1, a, new Vector2(-218, 72), 84); P(2, a, new Vector2(-190, 172), 84); P(3, a, new Vector2(-88, 222), 96); P(4, a, new Vector2(-306, 60), 66); }
        else { var a = new Vector2(.5f, 0); for (int i = 0; i < 4; i++) P(i, a, new Vector2((i - 1.5f) * 84, 66), 68); }
        rJefe.anchoredPosition = vert ? new Vector2(0, -92) : new Vector2(0, -20);
    }
    public bool Encima(Vector2 p) { foreach (var r in botones) if (RectTransformUtility.RectangleContainsScreenPoint(r, p, null)) return true; return false; }
    int sw, sh; public void Datos(float vm, float vj, float[] cd, float[] mx, int f)
    {
        if (sw != Screen.width || sh != Screen.height) { sw = Screen.width; sh = Screen.height; Colocar(); }
        Pon(bM, vm); Pon(bJ, vj); jj = Mathf.Max(vj, Mathf.MoveTowards(jj, vj, Time.deltaTime * .25f)); if (vj > jj) jj = vj; Pon(bJ2, jj); gJ.alpha = Mathf.MoveTowards(gJ.alpha, vj > 0 ? 1 : 0, Time.deltaTime); for (int i = 0; i < 4; i++) { cds[i].fillAmount = i == 0 ? 0 : cd[i] / mx[i]; cdt[i].text = i > 0 && cd[i] > .05f ? (cd[i] > 3 ? Mathf.CeilToInt(cd[i]).ToString() : cd[i].ToString("0.0")) : ""; }
        fps.text = f + " FPS · v" + J.version; var c = rojo.color; c.a = Mathf.MoveTowards(c.a, 0, Time.deltaTime * .7f); rojo.color = c;
        for (int i = nums.Count - 1; i >= 0; i--) { var n = nums[i]; n.v += Time.deltaTime; if (n.v > 1.1f) { Destroy(n.t.gameObject); nums.RemoveAt(i); continue; } var p = cam.WorldToScreenPoint(n.p + Vector3.up * (n.v * 2.4f)); n.t.enabled = p.z > 0; n.t.transform.position = new Vector3(p.x, p.y, 0); float e = n.v < .12f ? Mathf.Lerp(.4f, 1.25f, n.v / .12f) : Mathf.Lerp(1.25f, 1, (n.v - .12f) / .12f); n.t.transform.localScale = Vector3.one * e; var k = n.t.color; k.a = Mathf.Clamp01((1.1f - n.v) * 3); n.t.color = k; nums[i] = n; }
    }
    public void Numero(Vector3 p, int n, bool g) { var t = T("num", raiz, Vector2.one * .5f, Vector2.zero, new Vector2(200, 60), n.ToString(), n > 800 ? 64 : g ? 44 : 30, g ? new Color(1, .74f, .25f) : new Color(1, .95f, .85f), J.titulo, TextAnchor.MiddleCenter); nums.Add((t, p, 0, g)); }
    public void Herido() { rojo.color = new Color(.55f, 0, 0, .2f); } public void Aviso(string s) { aviso.text = s; }
}
public class PraderaBoton : MonoBehaviour, IPointerDownHandler, IPointerUpHandler { public System.Action abajo, arriba; public void OnPointerDown(PointerEventData e) { abajo?.Invoke(); transform.localScale = Vector3.one * .92f; } public void OnPointerUp(PointerEventData e) { arriba?.Invoke(); transform.localScale = Vector3.one; } }
public class PraderaArrastre : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler { public System.Action<Vector2> mover, abs; public System.Action fin; public void OnPointerDown(PointerEventData e) { abs?.Invoke(e.position); } public void OnDrag(PointerEventData e) { mover?.Invoke(e.delta); abs?.Invoke(e.position); } public void OnPointerUp(PointerEventData e) { fin?.Invoke(); } }
