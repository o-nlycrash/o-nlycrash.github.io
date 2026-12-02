# Muestra lo que el vigilante ha anotado (jugadores con algo regresado o sospechoso). Uso: python3 tools/vigil-ver.py
import json, subprocess, urllib.request
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/vigil?pageSize=300" % P
d = json.load(urllib.request.urlopen(urllib.request.Request(B, headers=H)))
n = 0
for doc in d.get("documents", []):
    f = doc["fields"]
    if "log" in f:
        n += 1
        print(doc["name"].split("/")[-1], [x.get("stringValue") for x in f["log"]["arrayValue"].get("values", [])][-3:])
print("jugadores con anotaciones:", n, "| con contador de niveles:", len(d.get("documents", [])))
print("FINV")
