import asyncio,sys,json,time
from mpharness import *
Q='lvl=hie1&tx=%d&ty=16&lv=40&set=4&raza=human'
HITJS="""(mult)=>{window.__dealt=0;window.__hitT=setInterval(()=>{const b=__dbg.wild.find(b=>b.mob==='yeti_alfa'&&b.hp>0);if(!b)return;for(let i=0;i<mult;i++){const h0=b.hp;__dbg.hit(b,1)}},420)}"""
async def main():
    N=int(sys.argv[1]); lat=float(sys.argv[2]) if len(sys.argv)>2 else 0; mult=5
    srv=await start_server(); await asyncio.sleep(1)
    pw,br=await launch(); net=Net(lat=lat,jit=lat*.5,loss=0.03 if lat else 0)
    P=[]
    try:
        for i in range(1,N+1):
            P.append(await new_player(br,net,'u%d'%i,'P%d'%i,Q%(34+i)))
        await asyncio.sleep(9)
        info=await P[0].page.evaluate("()=>{const b=__dbg.wild.find(b=>b.mob==='yeti_alfa');return{max:b.max,sc:b.sc,atk:__dbg.hero.atk,role:SHM.role}}")
        print('antes',info)
        xp0=[await p.page.evaluate("()=>__dbg.hero.xp+__dbg.hero.lv*1e9") for p in P]
        t0=time.time()
        for p in P: await p.page.evaluate(HITJS,mult)
        killed=None
        while time.time()-t0<240:
            await asyncio.sleep(1.5)
            r=await P[0].page.evaluate("()=>{const b=__dbg.wild.find(b=>b.mob==='yeti_alfa'&&b.hp>0);return b?b.hp/b.max:null}")
            if r is None: killed=time.time()-t0;break
        print('jefe muerto en %.1f s (golpes x%d => equivale a ~%.0f s de juego real)'%(killed or -1,mult,(killed or 0)*mult))
        await asyncio.sleep(3)
        for p in P:
            await p.page.evaluate("()=>clearInterval(window.__hitT)")
            r=await p.page.evaluate("()=>({xp:__dbg.hero.xp+__dbg.hero.lv*1e9,corpses:corpses.filter(c=>c.lvl==='hie1').map(c=>[c.n,c.items.length,!!c.m]),wb:__dbg.wild.filter(b=>b.mob==='yeti_alfa').length,role:SHM.role})")
            print(p.uid,r['role'],'XP +',r['xp']-xp0[P.index(p)],'cadáveres',r['corpses'],'jefes vivos',r['wb'],[e for e in p.errors if 'CLOUD is not' not in e][:2])
    finally:
        await br.close(); await pw.stop(); srv.terminate()
asyncio.run(main())
