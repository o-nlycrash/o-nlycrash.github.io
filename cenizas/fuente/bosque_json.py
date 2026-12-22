import bpy,json,math,sys
from mathutils import Vector,noise
exec(open('/home/claude/demo/s/bosque_mapa.py').read())
m=json.load(open('/home/claude/demo/p10/r/m.json')); A=m['abierto']; B=[]
for r,z in enumerate(A): B.append(''.join('1' if q=='1' else '2' if (drio((i+.5)/4,(r+.5)/4)<RW+.7 and r>14) or 3.35*4>r>9 and False else '0' for i,q in enumerate(z)))
m['abierto']=B; json.dump(m,open('/home/claude/demo/p10/r/m2.json','w'))
S=dict(lobo=[(15.0,30.4),(17.5,30.2),(13.6,31.8),(18.8,32.0),(16.2,33.0),(10.4,26.4),(25.0,31.3),(29.2,30.1),(21.4,13.0),(29.8,14.6),(41.6,27.4),(50.2,27.6)],arana=[(43.4,8.4),(45.9,7.5),(48.0,8.9),(45.2,9.8),(41.9,11.2),(41.6,19.6)],band=[(22.4,24.3),(27.0,24.2),(24.6,25.5),(23.4,18.6),(40.6,15.1),(45.6,12.9),(49.4,13.7)],jefe=[(45.8,25.4)],npc=[(10.9,20.1)],sal=[(14,4.4)],este=[(51.5,13.3)])
X0,Y0=UM,FM; R=.24
def pared(u,f):
    x,y=X0+u,Y0-f
    for a,b in((0,0),(.19,0),(-.19,0),(0,.19),(0,-.19)):
        i,r=int((u+a)*4),int((f+b)*4)
        if not(0<=r<len(B) and 0<=i<216) or B[r][i]!='1': return True
    return any(a-R<x<b+R and c-R<y<d+R for a,b,c,d in m['cajas']) or any((x-a)**2+(y-b)**2<(r+R)**2 for a,b,r in m['circ'])
L=[[not pared(i/2+.25,r/2+.25) for i in range(108)] for r in range(74)]; q=[(28,9)]; V=set(q)
for i,f in q:
    for a,b in((1,0),(-1,0),(0,1),(0,-1)):
        k=(i+a,f+b)
        if 0<=k[0]<108 and 0<=k[1]<74 and L[k[1]][k[0]] and k not in V: V.add(k); q.append(k)
P={(int(a*2),int(b*2)):n[0].upper() for n in S for a,b in S[n]}
for r in range(74): print(''.join(P.get((i,r)) or ('.' if (i,r) in V else 'o' if L[r][i] else '#') for i in range(108)))
for n in S:
    for a,b in S[n]:
        if pared(a,b) or (int(a*2),int(b*2)) not in V: print('MAL',n,a,b)
