# Borra una cuenta de prueba de Claude (solo apodos que empiezan con "zzprueba").
# Uso en Cloud Shell:  python3 tools/borrar-prueba.py zzprueba3
import json, re, subprocess, sys, urllib.request, urllib.error
P = "ciudad-onlycrash"; nick = sys.argv[1].lower()
if not re.match(r"^zzprueba", nick): print("solo cuentas zzprueba"); sys.exit(1)
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
H = {"Authorization": "Bearer " + TOK, "Content-Type": "application/json", "X-Goog-User-Project": P}
B = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % P
def call(url, body=None, method="GET"):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, headers=H, method=method)
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e:
        if e.code == 404: return None
        raise
q = {"structuredQuery": {"from": [{"collectionId": "players"}], "where": {"fieldFilter": {"field": {"fieldPath": "nameLower"}, "op": "EQUAL", "value": {"stringValue": nick}}}, "limit": 1}}
r = [x for x in call(B + ":runQuery", q, "POST") if "document" in x]
if not r: print("no existe", nick); sys.exit()
d = r[0]["document"]; uid = d["name"].split("/")[-1]; F = d["fields"]
plot = F.get("plot", {}).get("stringValue", "")
paths = ["players/" + uid, "names/" + nick, "plotOwners/" + uid, "houses/" + uid, "embudo/" + uid, "founders/" + uid, "invites/" + uid, "amigos/" + uid, "clanOf/" + uid, "vigil/" + uid]
if plot:
    pd = call(B + "/plots/" + plot)
    if pd and pd.get("fields", {}).get("uid", {}).get("stringValue") == uid: paths.append("plots/" + plot)
for p in paths:
    if call(B + "/" + p) is not None:
        call(B + "/" + p, method="DELETE"); print("borrado", p)
print("LISTO", nick, uid[:8])
