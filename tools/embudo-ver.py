# Solo lectura: embudo de jugadores nuevos (colección embudo, anónima). Cuántos llegan a cada paso.
import json, subprocess, urllib.request, collections
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/embudo?pageSize=300" % P
docs, tok = [], ""
while True:
    j = json.load(urllib.request.urlopen(urllib.request.Request(B + ("&pageToken=" + tok if tok else ""), headers=H)))
    docs += j.get("documents", []); tok = j.get("nextPageToken")
    if not tok: break
c = collections.Counter(); mins = collections.defaultdict(list)
for d in docs:
    s = d.get("fields", {}).get("s", {}).get("mapValue", {}).get("fields", {})
    for k, v in s.items(): c[k] += 1; mins[k].append(int(next(iter(v.values()))))
orden = ["l0","lg","c0","c1","c2","wv","wg","ws","d0","dd","dx","n2","n3","n5","n7","n10","n15","n20","n30","k1","rr","w1","tb","b1","rz","jb","g"] + ["p%d" % i for i in range(1,14)] + ["a1","a5","a10","a20","a30","a60","d1","d2","d3","d7"]
N = len(docs); print("cuentas nuevas en el embudo:", N)
for k in orden + sorted(set(c) - set(orden)):
    if c[k]:
        m = sorted(mins[k]); print("%-4s %4d  %5.1f%%   min mediana %s" % (k, c[k], 100.0 * c[k] / max(N, 1), m[len(m) // 2]))
print("FINE")
