# uso: python3 esim.py '<json lista de casos>' reps
import sys,json
sys.path.insert(0,'/tmp/h')
from base import *
import base
cases=json.loads(sys.argv[1]);R=int(sys.argv[2]) if len(sys.argv)>2 else 3
SJ=open('/tmp/h/simjs.js').read()
start()
out=[]
with sync_playwright() as p:
    b,pg,errs=page(p)
    print(pg.evaluate("(c)=>String(window.__ev(c))",SJ))
    for c in cases:
        res=[]
        for i in range(R):
            for k in range(4):
                s=pg.evaluate("(c)=>window.__simSetup(c)",c);pg.wait_for_timeout(1500)
                if s=='ok': break
            r=json.loads(pg.evaluate("(c)=>window.__simRun(c)",c));res.append(r);pg.wait_for_timeout(200)
            try: pg.evaluate("()=>{try{endRun('quit')}catch(_){}}")
            except Exception: pass
            pg.wait_for_timeout(400)
        w=sum(1 for r in res if r.get('win'))
        print(c.get('tag',c['id']),'wins %d/%d'%(w,R),[ {k:r.get(k) for k in ['t','hpFin','bossLeft','dps','heal','bmax','php','sdmg','def','err']} for r in res],flush=True)
    print('errores pagina:',errs[:3])
base.srv.kill()
