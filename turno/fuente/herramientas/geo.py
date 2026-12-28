s=open('/mnt/user-data/outputs/u/T/TnConstruir.cs').read()
a=s.index('    // ---------- geometria'); b=s.index('    static Light Luz(string n'); c=s.index('    static void Tubo(TnJuego J'); d=s.index('    public static void Escena()'); e=s.index('        const float H = 2.9f; var N',d); f=s.index('        // ---- luces',e); g=s.index('    static GameObject Movil('); h=s.index('    public static void Hornear()')
o='''using System; using System.IO; using System.Linq; using System.Text; using System.Collections.Generic; using System.Globalization; using UnityEngine; using UnityEngine.Rendering; using UnityEditor;
public static class TnConstruir {
 const string D="/mnt/user-data/outputs/u/T/"; static void L(string s)=>Console.WriteLine(s); static Material Mat(string n)=>new Material(){name=n}; static Material Lit(string n,string t,Action<Material> f=null){ if(t!=""&&!File.Exists(D+t+"_c.jpg")) L("SIN TEXTURA "+t); return new Material(){name=n}; }
 static T A<T>(string n) where T:UnityEngine.Object { if(!File.Exists(D+n)) L("FALTA "+n); if(typeof(T)==typeof(GameObject)) return (T)(object)new GameObject(n); return null; } static void Guardar(object o,string n){}
'''+s[a:b]+s[s.index('    static void Techo('):d]+'''
 public static void Main(){ CultureInfo.CurrentCulture=CultureInfo.InvariantCulture; bufs=new(); rn=new System.Random(5); fijo=new GameObject("Lugar").transform; cols=new GameObject("Choques").transform; var J=new TnJuego{gameObject=new GameObject("Juego")};
'''+s[e:f]+'''
  using var w=new StreamWriter("/home/claude/cs/geo.txt"); foreach(var (k,q) in bufs) for(int i=0;i<q.v.Count;i+=4) w.WriteLine("Q|"+k.Item1+"|"+string.Join("|",q.v.Skip(i).Take(4).Select(v=>$"{v.x},{v.y},{v.z}")));
  foreach(var g in GameObject.todos){ var t=g.transform; var p=t.position; var r=t.rotation; var c=t.lossyScale; string x=$"|{p.x},{p.y},{p.z}|{r.x},{r.y},{r.z},{r.w}|{c.x},{c.y},{c.z}"; if(g.fbx!=null&&t.parent!=null) w.WriteLine("F|"+g.fbx+x); else if(g.prim!=null) w.WriteLine("P|"+g.prim+":"+(g.GetComponent<MeshRenderer>()?.mat??g.name)+x); var bc=g.GetComponent<BoxCollider>(); if(bc!=null) w.WriteLine("C|"+g.layer+$"|{p.x},{p.y},{p.z}|{bc.size.x},{bc.size.y},{bc.size.z}"); }
  L("quads "+bufs.Sum(q=>q.Value.v.Count/4)+" objetos "+GameObject.todos.Count); }
'''+s[g:h]+'}\n'
assert 'if (col) { var rs' in o; o=o.replace('if (col) { var rs','if (col) cont.name="#"; if (false) { var rs').replace('"F|"+g.fbx+x','(t.parent.name_()=="#"?"K|":"F|")+g.fbx+x'); open('G.cs','w').write(o)
