# Solo lectura: cuánto oro ganaron los jugadores en su último día (jugando + después del tope + premios), por nivel.
import json, subprocess, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def iv(f, k):
    v = f.get(k, {}); return int(v.get("integerValue", v.get("doubleValue", 0)) or 0)
rows, tok = [], None
while True:
    u = B + "/players?pageSize=300&mask.fieldPaths=name&mask.fieldPaths=cday&mask.fieldPaths=cearn&mask.fieldPaths=cov&mask.fieldPaths=crew&mask.fieldPaths=rpg&mask.fieldPaths=coins&mask.fieldPaths=owned" + ("&pageToken=" + tok if tok else "")
    r = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=H)))
    for d in r.get("documents", []):
        f = d.get("fields", {})
        lvl = int(f.get("rpg", {}).get("mapValue", {}).get("fields", {}).get("lvl", {}).get("integerValue", 1))
        ow = [x.get("stringValue") for x in f.get("owned", {}).get("arrayValue", {}).get("values", [])]
        rows.append((f.get("name", {}).get("stringValue", "?"), lvl, iv(f, "cday"), iv(f, "cearn"), iv(f, "cov"), iv(f, "crew"), iv(f, "coins"), "diamante" in ow))
    tok = r.get("nextPageToken")
    if not tok: break
hoy = max(r[2] for r in rows)
for dia in (hoy, hoy - 1):
    R = [r for r in rows if r[2] == dia and r[3] + r[4] + r[5] > 0]
    print("== día", dia, "(hoy)" if dia == hoy else "(ayer, día completo)", "jugadores con oro:", len(R))
    for a, b in ((1, 9), (10, 19), (20, 29), (30, 44), (45, 59), (60, 200)):
        g = sorted(r[3] + r[4] + r[5] for r in R if a <= r[1] <= b)
        if g: print("  nivel %d-%d: %d jugadores · mediana %d · máx %d" % (a, b, len(g), g[len(g) // 2], g[-1]))
    for r in sorted(R, key=lambda r: -(r[3] + r[4] + r[5]))[:8]:
        print("   top %-16s nv%-3d jugando %-5d tope20%% %-5d premios %-5d total %-6d %s" % (r[0], r[1], r[3], r[4], r[5], r[3] + r[4] + r[5], "corona" if r[7] else ""))
cap_full = [r for r in rows if r[2] in (hoy, hoy - 1)]
print("llenaron el tope de jugar:", sum(1 for r in cap_full if r[3] >= (2000 + 100 * min(r[1], 60)) * (1.2 if r[7] else 1) - 5), "de", len(cap_full), "· llenaron también el 20%%:", sum(1 for r in cap_full if r[4] >= 3000))
print("FINO")
