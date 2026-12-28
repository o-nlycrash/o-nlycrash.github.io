# mueve las coordenadas fijas del juego y del servidor. Parte SIEMPRE de lo publicado en v169, asi se puede repetir
import re,json,subprocess,numpy as np
W='/tmp/w/'; cer=np.load(W+'cer.npy'); D={int(k):v[1:] for k,v in json.load(open(W+'mov.json'))['D'].items()}; N=2048; R='/home/claude/o-nlycrash.github.io'; G='/home/claude/demo/g16/'
def d(x,y): return D[int(cer[int(y),int(x)])]
def nu(v): v=round(v,2); return str(int(v)) if v==int(v) else str(v)
def par(x,y,o=0): a=d(x-o,y); return nu(x+a[0]),nu(y+a[1])
v=lambda f:subprocess.check_output(['git','-C',R,'show','6ed710e:cenizas/fuente/'+f]).decode()
n=0
def en(s):
    global n
    def f(m):
        global n
        x,y=float(m[2]),float(m[3])
        if not(1000<=x<3048 and 0<=y<2048): return m[0]
        a,b=par(x,y,1000); n+=(a!=m[2]); return m[1]+a+','+b+']'
    return re.sub(r'("?\ben"?:\[)(-?[\d.]+),(-?[\d.]+)\]',f,s)
for f in('mis-mundo.js','mis-ini.js','mis-datos.js','mis-ult.js','etapas.js'): open(G+f,'w').write(en(v(f)))
s=v('asaltos-datos.js'); s=re.sub(r"(P\('\w+','[^']+',)(\d+),(\d+)",lambda m:m[1]+','.join(par(float(m[2]),float(m[3]),1000)),s); open(G+'asaltos-datos.js','w').write(s)
s=v('historia-datos.js'); s=re.sub(r'x:(\d{4}(?:\.\d+)?),y:(\d{2,4}(?:\.\d+)?)',lambda m:'x:%s,y:%s'%par(float(m[1]),float(m[2]),1000),s); open(G+'historia-datos.js','w').write(s)
s=v('datos.mjs')
a=s.index('export const REG='); b=s.index('// ciudades: k estilo'); c=s.index('// quien viaja'); h=s.index('export const HITOS')
reg=re.sub(r"(\['[^']+',)(\d+),(\d+)(,\d+,')",lambda m:m[1]+','.join(par(float(m[2]),float(m[3])))+m[4],s[a:b]); ciu=re.sub(r"x:(\d+),y:(\d+)",lambda m:'x:%s,y:%s'%par(float(m[1]),float(m[2])),s[b:c]); hit=re.sub(r"(\['[^']+',)(\d+),(\d+)\]",lambda m:m[1]+','.join(par(float(m[2]),float(m[3])))+']',s[h:])
s=s[:a]+reg+ciu+s[c:h]+hit
for a,b in(("'Isla Verde':'lirien'","'Isla Verde':'edrath'"),("'Isla de la Pesadilla':'valdoria'","'Isla de la Pesadilla':'rathmoor'"),("'Isla Perdida':'issara'","'Isla Perdida':'darzahir'"),("'Isla del Trueno':'skarnheim'","'Isla del Trueno':'lirien'"),("'Roca del Faro':'edrath'","'Roca del Faro':'skarnheim'"),("El fuego nunca se apaga en el norte.","El fuego nunca se apaga entre tanto hielo.")): assert a in s,a; s=s.replace(a,b)
open(G+'datos.mjs','w').write(s); open('datos.mjs','w').write(s)
F='../srv/mundo.js'; s=open(F).read()
if '/*mapa2*/' not in s:
    i=s.index('const LUG='); j=s.index('\n',i); s=s[:i]+'/*mapa2*/ '+re.sub(r'"x":(\d+),"y":(\d+)',lambda m:'"x":%s,"y":%s'%par(float(m[1]),float(m[2]),1000),s[i:j])+s[j:]; open(F,'w').write(s)
print('puntos',n)
