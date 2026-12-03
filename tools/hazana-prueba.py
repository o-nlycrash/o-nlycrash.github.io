# Solo para probar: pone un "vecino" falso conectado con una hazaña (zzprueba_feed) y lo quita a los 60 s.
import json, subprocess, time, urllib.request
TOK = subprocess.check_output(["gcloud", "auth", "print-access-token"]).decode().strip()
URL = "https://ciudad-onlycrash-default-rtdb.firebaseio.com/on/zzpruebafeed.json?access_token=" + TOK
now = {".sv": "timestamp"}
body = {"s": "x", "n": "zzprueba_feed", "lv": 30, "b": "", "jb": "", "jl": 0, "z": "", "t": now, "h": {"x": "⚔️ zzprueba_feed venció al Rey Liche", "t": now}}
urllib.request.urlopen(urllib.request.Request(URL, data=json.dumps(body).encode(), method="PUT")).read()
print("puesto"); time.sleep(60)
urllib.request.urlopen(urllib.request.Request(URL, method="DELETE")).read(); print("quitado")
