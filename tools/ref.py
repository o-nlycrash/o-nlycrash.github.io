# Solo lectura: jugadores que llegaron por un enlace de streamer (?ref=nombre). Uso: python3 tools/ref.py godkonga
import json, subprocess, sys, urllib.request, datetime
P="ciudad-onlycrash";REF=(sys.argv[1] if len(sys.argv)>1 else "").lower()
TOK=subprocess.check_output(["gcloud","auth","print-access-token"]).decode().strip()
H={"Authorization":"Bearer "+TOK,"Content-Type":"application/json","X-Goog-User-Project":P}
B="https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents"%P
q={"structuredQuery":{"from":[{"collectionId":"players"}],"where":{"fieldFilter":{"field":{"fieldPath":"pg.x3.ref"},"op":"EQUAL","value":{"stringValue":REF}}},"select":{"fields":[{"fieldPath":"name"},{"fieldPath":"created"},{"fieldPath":"rpg.lvl"},{"fieldPath":"pg.x3.reft"}]},"limit":2000}}
rows=json.load(urllib.request.urlopen(urllib.request.Request(B+":runQuery",data=json.dumps(q).encode(),headers=H)))
L=[]
for r in rows:
    d=r.get("document")
    if not d: continue
    f=d["fields"];n=f.get("name",{}).get("stringValue","")
    if n.lower().startswith("zzprueba"): continue
    c=f.get("created",{}).get("timestampValue","")
    lv=int(f.get("rpg",{}).get("mapValue",{}).get("fields",{}).get("lvl",{}).get("integerValue",1))
    rt=int(f.get("pg",{}).get("mapValue",{}).get("fields",{}).get("x3",{}).get("mapValue",{}).get("fields",{}).get("reft",{}).get("integerValue",0))
    nuevo=bool(c) and rt and abs(datetime.datetime.fromisoformat(c.replace("Z","+00:00")).timestamp()-rt)<3*3600
    L.append((n,lv,nuevo))
nv=[x for x in L if x[2]]
print("Enlace ?ref=%s"%REF)
print("Cuentas NUEVAS creadas por el enlace: %d · llegaron a nivel 3: %d · a nivel 5: %d · a nivel 10: %d"%(len(nv),sum(x[1]>=3 for x in nv),sum(x[1]>=5 for x in nv),sum(x[1]>=10 for x in nv)))
print("Jugadores que ya tenían cuenta y abrieron el enlace: %d"%(len(L)-len(nv)))
for n,lv,nu in sorted(L,key=lambda x:-x[1]): print("  %-14s nivel %d%s"%(n,lv,"" if nu else "  (ya tenía cuenta)"))
print("FIN")
