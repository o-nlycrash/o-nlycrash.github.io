# pasa los biomas y regiones nuevos a datos.mjs (g16 y mapa) despues de tierras.py
import json,re
from tierras_datos import BIOS
J=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('"',"'"); Z=json.load(open('/tmp/w/zon.json')); d=open('../g16/datos.mjs').read(); nb=[k for k,b in BIOS.items() if b['na']]
d='\n'.join(l for l in d.split('\n') if not any(l.startswith(f" {k}:{{s:") for k in nb)); i=d.index(" // tierras nuevas (v177)"); d=d[:i]+d[d.index("\n];",i)+1:]
t=''.join(f" {k}:{{s:'{b['s']}',s2:'{b['s2']}',na:{J(b['na'])},mo:'{b['mo']}',md:{b['md']}}},\n" for k,b in BIOS.items() if b['na']); i=d.index("};\n// regiones"); d=d[:i]+t+d[i:]
i=d.index("\n];",d.index("export const REG=[")); d=d[:i]+"\n // tierras nuevas (v177), en el orden de mapa/tierras_datos.py: el numero de region esta guardado en el mapa\n"+'\n'.join(f" ['{n}',{x},{y},{r},'{b}',{ni},{J(m)}]," for n,x,y,r,b,ni,m,ar in Z)+d[i:]
open('../g16/datos.mjs','w').write(d); open('datos.mjs','w').write(d)
