# diagnóstico temporal: reglas de Firestore publicadas vs las del repo
import json, subprocess, urllib.request, difflib
P = "ciudad-onlycrash"
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "X-Goog-User-Project": P}
g = lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u, headers=H)))
rel = g("https://firebaserules.googleapis.com/v1/projects/%s/releases/cloud.firestore" % P)
rs = g("https://firebaserules.googleapis.com/v1/" + rel["rulesetName"])
txt = rs["source"]["files"][0]["content"]
open("/tmp/deployed.rules", "w").write(txt)
print("publicadas:", rel["rulesetName"], rel.get("updateTime"), len(txt.splitlines()), "líneas")
d = list(difflib.unified_diff(open("firestore.rules").read().splitlines(), txt.splitlines(), "repo", "publicadas", n=0, lineterm=""))
print("diferencias:", len(d)); print("\n".join(l[:200] for l in d[:40]))
