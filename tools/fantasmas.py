# Borra de la ciudad en vivo (live/*) y de conectados (on/*) los registros de cuentas zzprueba que se quedaron pegados.
# Uso: python3 tools/fantasmas.py        (solo muestra)   python3 tools/fantasmas.py borrar
import json, subprocess, sys, urllib.request
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
B = "https://ciudad-onlycrash-default-rtdb.firebaseio.com/"
def get(p): return json.load(urllib.request.urlopen(B + p + ".json?shallow=false&access_token=" + TOK)) or {}
def rm(p): urllib.request.urlopen(urllib.request.Request(B + p + ".json?access_token=" + TOK, method="DELETE")).read()
borrar = len(sys.argv) > 1 and sys.argv[1] == "borrar"; n = 0
for z, us in get("live").items():
    for u, v in (us or {}).items():
        nm = str((v or {}).get("n", ""))
        if nm.lower().startswith("zzprueba"):
            print("live", z, u, nm); n += 1
            if borrar: rm("live/%s/%s" % (z, u))
for u, v in get("on").items():
    nm = str((v or {}).get("n", ""))
    if nm.lower().startswith("zzprueba"):
        print("on", u, nm); n += 1
        if borrar: rm("on/" + u)
print("encontrados:", n, "(borrados)" if borrar else "(solo mostrar)")
