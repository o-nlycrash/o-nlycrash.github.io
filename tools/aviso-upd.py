# Pone (o quita) la cuenta atrás "El juego se actualiza en X min" para todos.
# Uso: python3 tools/aviso-upd.py 5   |   python3 tools/aviso-upd.py 0  (quitar)
import json, subprocess, sys, time, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
U = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/ciudad/config?updateMask.fieldPaths=live.upd" % P
m = int(sys.argv[1]) if len(sys.argv) > 1 else 5
v = {"integerValue": str(int(time.time() * 1000) + m * 60000)} if m else {"nullValue": None}
body = {"fields": {"live": {"mapValue": {"fields": {"upd": v}}}}}
r = json.load(urllib.request.urlopen(urllib.request.Request(U, data=json.dumps(body).encode(), headers=H, method="PATCH")))
print("OK aviso", m, "min ->", r["fields"]["live"]["mapValue"]["fields"].get("upd"))
