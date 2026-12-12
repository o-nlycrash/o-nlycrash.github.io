# Bot de balance de razas (arena fija: trolls y arañas del mismo nivel, sin ruido de zona).
# Uso: python3 tools/probar-razas.py 10,30 120 3 [razas]   (niveles, segundos de juego, repeticiones)
# Usa reloj virtual para los temporizadores del arco/báculo y sigue al personaje tras morir. Limitación: no hace kiting.
import json,subprocess,time,sys
from playwright.sync_api import sync_playwright
RACES=['human','elf','darkelf','dwarf','beast','orc','undead','demon']
LVS=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else [10,30]
SECS=int(sys.argv[2]) if len(sys.argv)>2 else 150
REPS=int(sys.argv[3]) if len(sys.argv)>3 else 2
ONLY=sys.argv[4].split(',') if len(sys.argv)>4 else RACES
JS=r"""
([race,L,secs,seed])=>{
 let s=seed;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296};
 window.__simPause=true;const __q=[];let __vt=0;const __ost=window.setTimeout.bind(window);window.setTimeout=(f,ms,...a)=>{if(typeof f!=='function'||(ms||0)>2000)return __ost(f,ms,...a);__q.push([__vt+(ms||0)/1000,f,a]);return 0};const D=__dbg,hero=D.hero;
 hero.race=race;hero.g='m';hero.lv=L;hero.xp=0;
 let k=0;SETS.forEach((st,i)=>{if(st.req<=L)k=i});
 hero.eq=newEq();if(k>=1)applyPreset(hero.eq,k);else hero.eq.weapon=1;
 hero.bar=null;recalcStats(true);
 const sk=kitOf(race).filter(x=>x.lv<=L);
 hero.cds={};hero.potCd=0;
 let kills=0,xp0=0,xpGain=0,dmgTaken=0,pots=0,tele=0,skillUses=0,deaths=0;
 const okill=window.killMob;window.killMob=function(b){kills++;return okill.apply(this,arguments)};
 const oadd=window.addXp;window.addXp=function(n){xpGain+=n;return oadd.apply(this,arguments)};
 let lastHp=hero.hp;
 const cand=D.wild.find(b=>b.lvl==='sur'&&Math.abs(b.lv-L)<=3&&!b.pl&&!b.ev);
 if(!cand)return {err:'sin zona'};
 const cx=cand.x,cy=cand.y;
 D.wild.splice(0,D.wild.length,...D.wild.filter(b=>b.lvl!=='sur'||Math.hypot(b.x-cx,b.y-cy)>1500));
 const spw={n:0,x0:cx-320,x1:cx+320,y0:cy-260,y1:cy+260,lv:[L,L]};
 const kinds=['troll','arana_bosque'];let kn=0;
 const fill=()=>{const al=D.wild.filter(b=>b.arena&&b.hp>0).length;if(al<3){const n0=D.wild.length;spawnOne(D.LV,spw,MOBS[kinds[kn++%2]]);if(D.wild.length>n0)D.wild[D.wild.length-1].arena=1}};
 const pick=()=>{let best=null,bd=1e9;for(const b of D.wild){if(!b.arena||b.hp<=0)continue;const d=Math.hypot(b.x-hero.x,b.y-hero.y);if(d<bd){bd=d;best=b}}return best};
 D.goTo("sur",cx,cy,true);
 const steps=Math.round(secs/0.05);let t=0;
 for(let i=0;i<steps;i++){
   if(hero.hp<hero.mhp*.55&&hero.hp>0){hero.hp=hero.mhp;pots++}
   if(hero.hp<=0){hero.hp=hero.mhp;pots+=3}
   if(hero.mp<hero.mmp*.15){hero.mp=hero.mmp*.6;}
   if(D.LV.id!=='sur'||hero.deaths>deaths){deaths=hero.deaths;try{fadeCb=null;fade=0;fadeDir=0}catch(e){}hero.stun=0;hero.lockT=0;hero.inv=0;hero.dodgeT=0;try{cap=null}catch(e){}D.goTo('sur',cx,cy,true);hero.hp=hero.mhp;hero.mp=hero.mmp;hero.bags=[];hero.target=null}
   fill();let tg=hero.target&&D.wild.includes(hero.target)&&hero.target.hp>0?hero.target:pick();
   hero.target=tg;
   if(tg){const d=Math.hypot(tg.x-hero.x,tg.y-hero.y);
     if(d<420){for(const x of sk){if((hero.cds[x.id]||0)<=0&&hero.mp>=x.mp){const m0=hero.mp;D.useSkill(x);if(hero.mp<m0)skillUses++}}}}
   const hp0=hero.hp;
   D.update(0.05);t+=0.05;__vt+=0.05;for(let j=__q.length-1;j>=0;j--){if(__q[j][0]<=__vt){const [,f,a]=__q.splice(j,1)[0];try{f(...a)}catch(e){}}}
   if(hero.hp<hp0)dmgTaken+=hp0-hero.hp;
 }
 return {race,L,secs,deaths,kills,xp:Math.round(xpGain),dmgTaken:Math.round(dmgTaken),pots,tele,skillUses,atk:hero.atk,def:hero.def,mhp:hero.mhp,mmp:hero.mmp,set:k,nsk:sk.length};
}
"""
srv=subprocess.Popen(['python3','-m','http.server','8323'],cwd='/home/claude/o-nlycrash.github.io',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for L in LVS:
      for race in ONLY:
        res=[]
        for r in range(REPS):
          pg=b.new_page(viewport={'width':900,'height':420});errs=[]
          pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
          pg.goto('http://localhost:8323/voidspire/index.html',wait_until='load');pg.wait_for_timeout(4500)
          t0=time.time()
          try: out=pg.evaluate(JS,[race,L,SECS,1234+r*77])
          except Exception as e: out={'err':str(e)[:200]}
          out['wall']=round(time.time()-t0,1);out['errs']=errs[:2];res.append(out);pg.close()
        ok=[x for x in res if 'kills' in x]
        if ok:
          avg=lambda k:round(sum(x[k] for x in ok)/len(ok),1)
          print(f"Nv{L} {race:8} bajas/min={avg('kills')*60/SECS:5.1f} xp/min={avg('xp')*60/SECS:7.0f} dmg/baja={avg('dmgTaken')/max(1,avg('kills')):6.0f} pociones/min={avg('pots')*60/SECS:4.1f} muertes={avg('deaths'):.1f} habilidades/min={avg('skillUses')*60/SECS:5.1f} atk={ok[0]['atk']} def={ok[0]['def']} mhp={ok[0]['mhp']} wall={ok[0]['wall']}s errs={ok[0]['errs']}",flush=True)
        else: print(L,race,res[0],flush=True)
    b.close()
finally: srv.kill()
