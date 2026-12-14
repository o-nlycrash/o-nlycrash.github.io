#!/usr/bin/env python3
"""
JUGADOR VIRTUAL v2 · bot que juega VoidSpire como persona y sirve para equilibrar y cazar errores. Ver tools/bot/LEEME.txt
Modos:
  farm   progresión real: caza, esquiva, poderes, compra pociones/equipo, forja, vende, misiones, sube de zona. (cuenta nueva por vocación)
  duel   matriz de equilibrio: cada vocación (a un nivel) contra cada criatura/jefe típico de ese nivel con IA real; mide victoria, tiempo de muerte, daño recibido, pociones.
  raid   raid forzada (?raid=1): el bot defiende la ciudad 15 min; mide muertes, bajas, premio.
  smoke  pruebas de humo de todos los sistemas + invariantes + errores de consola.
  party  varios jugadores a la vez (procesos en paralelo, cada uno con su navegador): mezcla de vocaciones/niveles para raid, farm, etc.
Ejemplos:
  python3 tools/bot/bot.py farm --min 30 --vocs knight,druid --gear real
  python3 tools/bot/bot.py duel --lvs 10,30,60,100 --vocs knight,paladin,druid,sorcerer,monk --per 3
  python3 tools/bot/bot.py party --n 4 --mode farm --min 20
"""
import sys,json,time,argparse,os,random
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));CER=open(os.path.join(HERE,'cerebro.js')).read()
URL='http://localhost:8765/voidspire/index.html'
def newpage(b,extra=''):
    pg=b.new_page(viewport={'width':800,'height':420});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:150]));pg.on('console',lambda m:errs.append('console: '+m.text[:150]) if m.type=='error' else 0)
    pg.goto(URL+'?solo=1'+extra+'&x=%f'%time.time());pg.wait_for_timeout(3000)
    pg.evaluate("()=>document.querySelector('#bPlay').click()");pg.wait_for_timeout(600)
    pg.fill('input[placeholder^="Tu nombre"]','Bot'+str(random.randint(100,999)));pg.evaluate("()=>document.querySelector('#bGo').click()");pg.wait_for_timeout(2500)
    try: pg.get_by_text('Saltar').first.click(timeout=2000)
    except: pass
    pg.evaluate(CER);return pg,errs
def clean(errs): return sorted(set(e for e in errs if 'CLOUD is not defined' not in e and '404' not in e))[:8]
SETUP=r"""({voc,lv,gear})=>{const D=window.__dbg,h=D.hero;h.voc=voc;h.lv=lv;h.xp=0;h.hp=h.mhp;
 if(gear==='tier'){let T=0;SETS.forEach((st,i)=>{if(st.req<=lv)T=i});const e=h.eq;e.head=e.chest=e.legs=e.boots=T;e.shield=T;e.weapon=T+1;e.ring=T+1;e.amulet=T}
 D.recalcStats(true);h.cds={};h.hp=h.mhp;h.mp=h.mmp;h.st=100;
 if(lv<=1)return {ok:1,at:'inicio'};
 const L=D.LV,sp=(L.spawns||[]).filter(s=>s.lv[0]<=lv+3&&s.lv[1]>=lv-4)[0];if(sp){const x=(sp.x0+sp.x1)/2,y=(sp.y0+sp.y1)/2;for(let r=0;r<400;r+=40)for(let a=0;a<6.3;a+=.7){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(!D.blocked(L,px,py,h.h)){h.x=px;h.y=py;return {ok:1,at:[px|0,py|0]}}}}
 return {ok:0}}"""
FARM=r"""async({voc,mins,seed,gear,chunk})=>{const D=window.__dbg;
 if(!window.__bot){window.__bot=BOT.make({seed,noShop:gear==='tier',dbg:true});window.__run=BOT.runner()}
 const n=Math.round(chunk*20);for(let i=0;i<n;i++){window.__bot.step(.05);window.__run.tick(.05)}
 return window.__bot.report()}"""
def job_farm(a):
    voc,mins,lv,gear,seed=a
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg,errs=newpage(b)
        pg.evaluate(SETUP,{'voc':voc,'lv':lv,'gear':gear});t0=time.time();r=None
        done=0
        while done<mins*60:
            c=min(120,mins*60-done);r=pg.evaluate(FARM,{'voc':voc,'mins':mins,'seed':seed,'gear':gear,'chunk':c});done+=c
        r['real_s']=round(time.time()-t0,1);r['errs']=clean(errs);r['mode']='farm';r['gear']=gear;b.close();return r
DUEL=r"""async({voc,lv,gear,mobs,n,secs})=>{const D=window.__dbg,h=D.hero,out=[];const R=BOT.runner();
 for(const id of mobs){
  const m=MOBS[id];if(!m)continue;
  h.voc=voc;h.lv=lv;h.xp=0;h.deaths=0;if(gear.startsWith('tier')){let T=0;SETS.forEach((st,i)=>{if(st.req<=lv)T=i});const e=h.eq;e.head=e.chest=e.legs=e.boots=T;e.shield=T;e.weapon=T+1;e.ring=T+1;e.amulet=T}
  if(gear==='tier+imb'){h.gold=1e8;IMB.apply('arma','vamp',3);IMB.apply('arm','ward',3)}
  D.recalcStats(true);h.cds={};h.grpT={a:0,h:0,s:0};h.hp=h.mhp;h.mp=h.mmp;h.st=100;h.ult=0;h.stun=0;h.inv=0;h.bf={atk:1,def:1,spd:1,t:0};
  // inventario: pociones del nivel
  for(const k of Object.keys(POTS)){if(POTS[k].req<=lv){const have=itemCount(k);if(have<10)addItem(k,10-have)}}
  D.wild.length=0;const L=D.LV;
  // sitio libre
  let found=false;for(let tryZ=0;tryZ<8&&!found;tryZ++){const zs=(L.spawns||[]).filter(s=>s.lv[0]<=lv+4&&s.lv[1]>=lv-4),zz=zs.length?zs[(Math.random()*zs.length)|0]:null;const sx=zz?(zz.x0+zz.x1)/2:L.start.x,sy=zz?(zz.y0+zz.y1)/2:L.start.y;const inCity=(x,y)=>!!(L.noSpawn&&L.noSpawn.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3]));
  for(let r=0;r<1500&&!found;r+=60)for(let a=0;a<6.3&&!found;a+=.5){const x=sx+Math.cos(a)*r,y=sy+Math.sin(a)*r;let ok=true;for(let t=0;t<12&&ok;t++){const q=t*.52;if(D.blocked(L,x+Math.cos(q)*210,y+Math.sin(q)*210,h.h)||D.blocked(L,x+Math.cos(q)*120,y+Math.sin(q)*120,h.h))ok=false}if(ok&&!D.blocked(L,x,y,h.h)&&!inCity(x,y)&&!inCity(x+230,y)&&!inCity(x-230,y)){h.x=x;h.y=y;found=true}}
  }
  if(!found){out.push({id,err:'sin sitio'});continue}
  const mlv=m.boss?m.lv[0]:Math.max(m.lv[0],Math.min(m.lv[1],lv));const spw={x0:h.x-300,x1:h.x+300,y0:h.y-300,y1:h.y+300,lv:[mlv,mlv]};
  const bs=[];for(let i=0;i<n;i++){for(const dist of [230,190,150,260,110]){const a=i*(6.283/n)+(dist%7)*.05,b0=D.wild.length;D.spawnOne(L,spw,m,h.x+Math.cos(a)*dist,h.y+Math.sin(a)*dist,null);if(D.wild.length>b0){const b=D.wild[D.wild.length-1];b.aggro=1;bs.push(b);break}}}
  if(!bs.length){out.push({id,err:'no spawn'});continue}
  const bot=BOT.make({seed:7,noShop:true,bosses:true});bot.S.deaths0=0;let t=0,hp0=h.mhp,died=false,minHp=h.mhp;const pot0=itemCount(Object.keys(POTS)[0]);
  while(t<secs){bot.step(.05);R.tick(.05);t+=.05;if(h.hp<minHp)minHp=h.hp;if(h.hp<=0){died=true;break}if(bs.every(b=>b.hp<=0||!D.wild.includes(b)))break}
  const win=!died&&bs.every(b=>b.hp<=0||!D.wild.includes(b));
  out.push({id,n,mlv,boss:!!m.boss,win,died,t:Math.round(t),minHp:Math.round(minHp/h.mhp*100),pots:bot.S.pots.hp+bot.S.pots.mp,dmgIn:Math.round(bot.S.dmgIn),mhp:Math.round(h.mhp),atk:Math.round(h.atk),exc:bot.S.exc,viol:bot.S.viol});
  D.wild.length=0;h.hp=h.mhp;
 }
 R.restore();return out}"""
def pick_mobs(pg,lv,per,boss=False):
    return pg.evaluate("""({lv,per,boss})=>{const ids=Object.keys(MOBS).filter(id=>{const m=MOBS[id];return m&&m.lv&&!m.pl&&!m.noq&&!m.wb&&(boss?m.boss:!m.boss)&&m.lv[0]<=lv+4&&m.lv[1]>=lv-6});
      ids.sort((a,b)=>Math.abs(MOBS[a].lv[1]-lv)-Math.abs(MOBS[b].lv[1]-lv));return ids.slice(0,per)}""",{'lv':lv,'per':per,'boss':boss})
def job_duel(a):
    voc,lvs,gear,per,n,secs,bosses=a;res=[]
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg,errs=newpage(b)
        for lv in lvs:
            mobs=pick_mobs(pg,lv,per)+(pick_mobs(pg,lv,1,True) if bosses else [])
            try: r=pg.evaluate(DUEL,{'voc':voc,'lv':lv,'gear':gear,'mobs':mobs,'n':n,'secs':secs})
            except Exception as e: r=[{'err':str(e)[:200]}]
            for x in r:x.update({'voc':voc,'lv':lv});res.append(x)
        b.close()
    return {'mode':'duel','voc':voc,'rows':res,'errs':clean(errs)}
RAID=r"""async({voc,lv,mins,seed})=>{const D=window.__dbg,h=D.hero;h.voc=voc;h.lv=lv;D.recalcStats(true);h.hp=h.mhp;
 let T=0;SETS.forEach((st,i)=>{if(st.req<=lv)T=i});const e=h.eq;e.head=e.chest=e.legs=e.boots=T;e.shield=T;e.weapon=T+1;e.ring=T+1;e.amulet=T;D.recalcStats(true);
 for(const k of Object.keys(POTS)){if(POTS[k].req<=lv)addItem(k,20)}
 const w=await new Promise(r=>setTimeout(r,1500));
 const c=RAID.cur();if(!c)return {err:'sin raid activa'};const city=c.city;hero_to:{h.x=(city.cx+30)*TS;h.y=(city.cy+.5)*TS}
 const g0=h.gold,x0=h.xp,l0=h.lv;const bot=BOT.make({seed,noShop:true,bosses:true,raidOnly:true});bot.S.deaths0=h.deaths||0;const R=BOT.runner(true);let t=0,maxAlive=0;
 while(t<mins*60){bot.step(.05);R.tick(.05);t+=.05;if(t%10<.05)maxAlive=Math.max(maxAlive,D.wild.filter(b=>b.raid!=null).length);try{RAID.tick()}catch(e){}}
 R.restore();const st=RAID.state?RAID.state():null;
 const rm=D.wild.filter(b=>b.raid!=null).slice(0,6).map(b=>({m:b.mob,lv:b.lv,hp:Math.round(b.hp),max:Math.round(b.max),d:Math.round(Math.hypot(b.x-h.x,b.y-h.y)/TS)}));return {rm,hatk:Math.round(h.atk),hlv:h.lv,kills:st&&st.kills,paid:st&&st.paid,goldGain:Math.round(h.gold-g0),lvUp:h.lv-l0,deaths:(h.deaths||0),maxAlive,rep:bot.report(),city:city.name||''}}"""
def job_raid(a):
    voc,lv,mins,seed=a
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg,errs=newpage(b,'&raid=1')
        try: r=pg.evaluate(RAID,{'voc':voc,'lv':lv,'mins':mins,'seed':seed})
        except Exception as e: r={'err':str(e)[:300]}
        r.update({'mode':'raid','voc':voc,'lvl':lv,'errs':clean(errs)});b.close();return r
SMOKE=r"""()=>{const r={};const T=(n,f)=>{try{r[n]=f()}catch(e){r[n]='ERROR '+String(e).slice(0,100)}};
 T('logros',()=>LOGROS.html('lg').length>50&&LOGROS.html('dia').length>50);T('tareas',()=>TAREAS.html('sem').length>100&&TAREAS.html('charm').length>100);
 T('raid',()=>typeof RAID.cur());T('echo',()=>typeof ECHO.place);T('fosa',()=>FOSA.html({x:0,y:0},'ciudad').length>50);T('casas',()=>typeof CASA.rentTick);
 T('portales',()=>Object.keys(TEMPLE_SPAWN).length+' templos');
 T('guia',()=>{const g=document.querySelector('#pHelp,#pGuide');return !!g||'sin panel'});
 // npc: abrir todos los NPC y renderizar todas sus pestañas
 T('npcs',()=>{let bad=[];for(const n of Object.keys(NPC_INFO)){const role=NPC_INFO[n].role,tabs=NPC_TABS[role]||[];for(const tb of tabs){try{npcUI={n:{n,x:0,y:0},tab:tb};renderNpc()}catch(e){bad.push(n+'/'+tb+': '+String(e).slice(0,60))}}}npcUI=null;return bad.length?bad.slice(0,8):'ok '+Object.keys(NPC_INFO).length});
 T('items',()=>{let bad=[];for(const id of Object.keys(MOBS)){const m=MOBS[id];if(!m.n||!m.hp||!m.lv)bad.push(id)}return bad.length?bad.slice(0,8):'mobs ok'});
 T('gear',()=>{let bad=[];for(const sl of ALLSLOTS)for(let i=0;i<EQO(sl).length;i++){if(!(i in EQO(sl)))continue;const g=gearOpt(sl+':'+i);if(!g.o||!g.o.n)bad.push(sl+i)}return bad.length?bad.slice(0,8):'equipo ok'});
 return r}"""
def job_smoke(a):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg,errs=newpage(b)
        r=pg.evaluate(SMOKE);b.close();return {'mode':'smoke','smoke':r,'errs':clean(errs)}
def show_farm(r):
    print(f"{r['voc']:9} nv {r['lv']:3} oro {r['gold']} muertes {r['deaths']} atascos {r['stuck']} esq {r['dodges']} pesado {r['heavy']} ligero {r['light']} pots {r['pots']} compras {r['bought']} forjado {r['forged']} misiones {r['quests']} · {r['real_s']}s")
    print('    poderes:',{k:v for k,v in sorted(r['casts'].items(),key=lambda x:-x[1])[:6]},'| vida',r['mhp'],'atk',r['atk'],'def',r['def'])
    lt=r['lvTimes'];ks=sorted(map(int,lt));print('    min por nivel:',{k:round(lt[str(k)]/60,1) for k in ks[::max(1,len(ks)//8)]})
    if r.get('cause'):print('    muertes por:',dict(sorted(r['cause'].items(),key=lambda x:-x[1])[:14]))
    for k in('viol','exc','errs'):
        if r.get(k):print('   ⚠',k,r[k])
def ensure_server():
    import socket,subprocess
    try: socket.create_connection(('localhost',8765),1).close();return
    except Exception: pass
    root=os.path.abspath(os.path.join(HERE,'..','..'))
    subprocess.Popen([sys.executable,'-m','http.server','8765'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True);time.sleep(1.5)
def main():
    ensure_server()
    ap=argparse.ArgumentParser();ap.add_argument('mode',choices=['farm','duel','raid','smoke','party']);ap.add_argument('--min',type=float,default=15)
    ap.add_argument('--vocs',default='knight,paladin,druid,sorcerer,monk');ap.add_argument('--start',type=int,default=1);ap.add_argument('--gear',default='real')
    ap.add_argument('--lvs',default='5,15,30,60,100');ap.add_argument('--per',type=int,default=3);ap.add_argument('--n',type=int,default=2);ap.add_argument('--secs',type=int,default=90)
    ap.add_argument('--bosses',action='store_true');ap.add_argument('--workers',type=int,default=2);ap.add_argument('--seed',type=int,default=1);ap.add_argument('--submode',default='farm')
    A=ap.parse_args();vocs=A.vocs.split(',');out=[]
    if A.mode=='smoke': r=job_smoke(None);print(json.dumps(r,indent=1,ensure_ascii=False));out=[r]
    elif A.mode=='farm':
        with ProcessPoolExecutor(A.workers) as ex:
            for r in ex.map(job_farm,[(v,A.min,A.start,A.gear,A.seed) for v in vocs]):show_farm(r);out.append(r)
    elif A.mode=='duel':
        lvs=[int(x) for x in A.lvs.split(',')]
        with ProcessPoolExecutor(A.workers) as ex:
            for r in ex.map(job_duel,[(v,lvs,'tier',A.per,A.n,A.secs,A.bosses) for v in vocs]):
                out.append(r)
                for x in r['rows']:
                    print(f"{x['voc']:9} nv{x['lv']:3} vs {x.get('id','?'):18} x{x.get('n','?')} {'GANA ' if x.get('win') else 'PIERDE'} {x.get('t','-')}s vida mín {x.get('minHp','-')}% pots {x.get('pots','-')} {x.get('err','')}")
                if r['errs']:print('   ⚠',r['errs'])
    elif A.mode=='raid':
        with ProcessPoolExecutor(A.workers) as ex:
            for r in ex.map(job_raid,[(v,max(12,A.start),A.min,A.seed+i) for i,v in enumerate(vocs)]):print(json.dumps({k:v for k,v in r.items() if k!='rep'},ensure_ascii=False));out.append(r)
    elif A.mode=='party':
        rnd=random.Random(A.seed);jobs=[]
        for i in range(A.n):
            v=vocs[i%len(vocs)];lv=A.start if A.start>1 else rnd.choice([1,10,25,40])
            jobs.append((v,A.min,lv,A.gear,A.seed+i))
        with ProcessPoolExecutor(min(A.workers,A.n)) as ex:
            if A.submode=='raid':
                for r in ex.map(job_raid,[(j[0],max(12,j[2]),j[1],j[4]) for j in jobs]):print(json.dumps({k:v for k,v in r.items() if k!='rep'},ensure_ascii=False));out.append(r)
            else:
                for r in ex.map(job_farm,jobs):show_farm(r);out.append(r)
    json.dump(out,open('/tmp/bot_report.json','w'),indent=1,ensure_ascii=False);print('detalle: /tmp/bot_report.json')
if __name__=='__main__':main()
