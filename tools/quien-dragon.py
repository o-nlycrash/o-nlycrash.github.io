# quién tiene los poderes de pago (dragón, etc.) — solo lectura
import json, subprocess, urllib.request
P="ciudad-onlycrash";TOK=subprocess.check_output(["gcloud","auth","print-access-token"]).decode().strip()
H={"Authorization":"Bearer "+TOK,"X-Goog-User-Project":P}
B="https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents"%P
def val(v):
    for k in ("stringValue","integerValue","doubleValue","booleanValue","timestampValue"):
        if k in v: return v[k]
    if "arrayValue" in v: return [val(x) for x in v["arrayValue"].get("values",[])]
    if "mapValue" in v: return {k:val(x) for k,x in v["mapValue"].get("fields",{}).items()}
def listar(col):
    out,tok=[],""
    while True:
        r=json.load(urllib.request.urlopen(urllib.request.Request(B+"/"+col+"?pageSize=300"+("&pageToken="+tok if tok else ""),headers=H)))
        out+=r.get("documents",[]);tok=r.get("nextPageToken")
        if not tok: return out
OFF={"dragon"}
for d in listar("players"):
    f={k:val(v) for k,v in d.get("fields",{}).items()}
    pr=set(f.get("prem") or [])&OFF
    if pr: print("TIENE",f.get("name"),"nivel",f.get("lvl") or (f.get("rpg") or {}).get("lvl"),sorted(pr))
try:
    for d in listar("payments"):
        f={k:val(v) for k,v in d.get("fields",{}).items()}
        s=json.dumps(f)
        if "dragon" in s.lower(): print("PAGO",s[:300])
except Exception as e: print("sin pagos:",e)
print("FIN")
