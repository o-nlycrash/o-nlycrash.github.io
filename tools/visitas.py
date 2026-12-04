# Solo lectura: cuántos abren la portada, cuántos tocan Jugar antes de que cargue, cuántos llegan a ver el juego cargado y cuánto tarda.
# Uso: python3 tools/visitas.py [días=7]
import json, subprocess, sys, datetime, urllib.request, collections
P="ciudad-onlycrash";DIAS=int(sys.argv[1]) if len(sys.argv)>1 else 7
TOK=subprocess.check_output(["gcloud","auth","print-access-token"]).decode().strip()
H={"Authorization":"Bearer "+TOK,"X-Goog-User-Project":P}
B="https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents/visitas?pageSize=300"%P
docs,tok=[],""
while True:
    j=json.load(urllib.request.urlopen(urllib.request.Request(B+("&pageToken="+tok if tok else ""),headers=H)))
    docs+=j.get("documents",[]);tok=j.get("nextPageToken")
    if not tok: break
D=collections.defaultdict(lambda:collections.defaultdict(list))
for d in docs:
    f=d.get("fields",{});
    if f.get("v",{}).get("stringValue")!="o": continue
    day=(datetime.datetime.fromisoformat(d["createTime"].replace("Z","+00:00"))-datetime.timedelta(hours=5)).date()
    D[day][f.get("s",{}).get("stringValue")].append(int(f.get("ms",{}).get("integerValue",0)))
def q(L,x):
    L=sorted(L);return "%.1f s"%(L[min(len(L)-1,int(len(L)*x))]/1000) if L else "-"
print("día         nuevos abren  ven cargado  se fueron antes  tocaron antes de cargar   carga: mediana / 3 de cada 4 / 9 de cada 10   | jugadores que vuelven")
for day in sorted(D)[-DIAS:]:
    X=D[day];nw=len(X["nw"]);ok=len(X["ok"]);tw=len(X["tw"])
    print("%s   %5d        %5d          %5d              %5d              %s / %s / %s      | %d (carga %s)"%(day,nw,ok,max(0,nw-ok),tw,q(X["ok"],.5),q(X["ok"],.75),q(X["ok"],.9),len(X["rt"]),q(X["ok2"],.5)))
print("FIN")
