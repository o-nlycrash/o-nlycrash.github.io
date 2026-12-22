import re
b=open('bosque.py',encoding='utf8').read(); p=open('patio.py',encoding='utf8').read().split('\n'); g=open('puerto_geo.py',encoding='utf8').read()
i=b.index("UM=176.1; FM=10.9"); j=b.index("def barrel(x,y,s=1,water=False):"); k=b.index("exec(open(")
cab=b[:i]+b[j:k]
cab=cab.replace("os.chdir('/home/claude/demo/p10'); random.seed(77)","ARG=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]; BASE=os.path.dirname(os.path.abspath(__file__)); os.chdir(BASE); os.makedirs(ARG[3],exist_ok=True); sys.argv=['x']+ARG; random.seed(77)")
L=lambda a,b_:'\n'.join(p[a-1:b_])
def fn(n):
    a=[q for q,l in enumerate(p) if l.startswith('def '+n+'(')][0]; e=a+1
    while e<len(p) and (p[e].startswith((' ','\t')) or p[e]==''): e+=1
    return '\n'.join(p[a:e])
ext='\n'.join(fn(n) for n in('banca','deposito','casillero','separador','interior_deposito','vent','casa','piso','cama','mesa4','silla','hogar','cofre','estante','alf'))+'\n'+p[924]+'\n'
g=re.sub(r"for i in range\(3\): barrel\(x0\+5\.4.*\n","",g)
mat=b[b.index("def mkobj(mask,name):"):b.index("W_=mkobj(")]; mk=b[b.index("def mk(kind):"):b.index("WM,HM=27.0,14.0;")]
mk=mk.replace("From Min'].default_value=20-12*FIL;r.inputs['From Max'].default_value=50-12*FIL","From Min'].default_value=20-12*FILA[0];r.inputs['From Max'].default_value=50-12*FILA[0]")
tail=open('puerto_fin.py',encoding='utf8').read().replace('#MKOBJ#',mat).replace('#MK#',mk)
open('puerto.py','w',encoding='utf8').write(cab+ext+g+tail)
