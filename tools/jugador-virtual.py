#!/usr/bin/env python3
"""
JUGADOR VIRTUAL · bot que juega VoidSpire como una persona (caza, usa poderes, se mueve, muere, sube de nivel) con el tiempo acelerado,
para equilibrar el juego y cazar errores. Cuentas nuevas desde cero, una por vocación.

Uso:   cd <repo> && (python3 -m http.server 8765 &) ; python3 tools/jugador-virtual.py [--min 20] [--vocs knight,druid] [--start 1] [--gear tier|none] [--seed 1]
Salida: tabla por vocación (nivel final, XP/min, muertes, oro, atascos) + errores de consola + invariantes rotas (NaN, oro negativo, HP raro…)
        + pruebas de humo de los sistemas (diario, tareas, raids, ecos, fosa, portales). Guarda el detalle en /tmp/jv_report.json
Notas:  --gear tier = el bot recibe el equipo de su nivel (prueba el equilibrio del combate); --gear none = solo lo que caiga (prueba la progresión real).
        El tiempo es virtual: 1 min de juego tarda unos segundos reales.
"""
import sys,json,time,argparse
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('--min',type=float,default=15);ap.add_argument('--vocs',default='knight,paladin,druid,sorcerer,monk')
ap.add_argument('--start',type=int,default=1);ap.add_argument('--gear',default='tier');ap.add_argument('--url',default='http://localhost:8765/voidspire/index.html')
ap.add_argument('--seed',type=int,default=1)
A=ap.parse_args()
BOT=r"""
async ({voc,mins,start,gear,seed})=>{
 const D=window.__dbg,h=D.hero;let rs=seed*9301+49297;const rnd=()=>{rs=(rs*9301+49297)%233280;return rs/233280};
 const out={voc,viol:[],stuck:0,deaths:0,kills:0,lvTimes:{},samples:[],exc:{}};
 const viol=(m)=>{if(out.viol.length<12&&!out.viol.includes(m))out.viol.push(m)};
 h.voc=voc;if(start>1){h.lv=start;h.xp=0}
 D.recalcStats(true);h.cds={};
 const setGear=()=>{let T=0;SETS.forEach((st,i)=>{if(st.req<=h.lv)T=i});const e=h.eq;e.head=e.chest=e.legs=e.boots=T;e.shield=T;e.weapon=T+1;e.ring=T+1;e.amulet=T;D.recalcStats(true)};
 if(gear==='tier')setGear();
 try{setQlMode(1)}catch(e){}window.__simPause=true;const _st=window.setTimeout;let vt=0;const q=[];window.setTimeout=(fn,ms)=>{q.push({t:vt+(ms||0)/1000,fn});return 0};
 const L=()=>D.LV;let lastTo=null,nudge=0,nd=['w'],tgt=null,goal=null,lastPos=[h.x,h.y],lastChk=0,lastLv=h.lv,wasDead=false,gold0=h.gold,xp0=0,lastSample=0,hits=0;
 const dmgSk=()=>kitOf(h.race).filter(s=>s.lv<=h.lv&&skOk(s)&&s.fx.some(f=>['aoe','shot','line','drain'].includes(f.t)));
 const pickGoal=()=>{const sp=(L().spawns||[]).filter(s=>s.lv[0]<=h.lv+2&&s.lv[1]>=h.lv-6);const pool=(sp.length?sp:(L().spawns||[])).slice().sort((a,b)=>Math.hypot((a.x0+a.x1)/2-h.x,(a.y0+a.y1)/2-h.y)-Math.hypot((b.x0+b.x1)/2-h.x,(b.y0+b.y1)/2-h.y)).slice(0,3);if(!pool.length)return null;
   for(let i=0;i<30;i++){const s=pool[(rnd()*pool.length)|0],x=s.x0+rnd()*(s.x1-s.x0),y=s.y0+rnd()*(s.y1-s.y0);if(!D.blocked(L(),x,y,h.h))return[x,y]}return null};
 const need=D.wild;const steps=Math.round(mins*60/.05);
 for(let i=0;i<steps;i++){
   try{
   const t=i*.05;
   // invariantes
   if(!isFinite(h.x)||!isFinite(h.y)||!isFinite(h.hp)||!isFinite(h.gold)||!isFinite(h.xp))viol('NaN en héroe en t='+Math.round(t));
   if(h.gold<0)viol('oro negativo '+h.gold);if(h.hp>h.mhp*1.01+1)viol('hp>mhp');if(D.wild.length>2500)viol('demasiados monstruos '+D.wild.length);
   if(h.x<0||h.y<0)viol('héroe fuera del mapa');
   if(h.hp<=0){if(!wasDead){out.deaths++;wasDead=true}}else wasDead=false;
   // nivel
   if(h.lv!==lastLv){for(let l=lastLv+1;l<=h.lv;l++)out.lvTimes[l]=Math.round(t);lastLv=h.lv;if(gear==='tier')setGear()}
   if(h.hp>0){
     // pociones
     if(h.hp<h.mhp*.4&&i%20===0){try{D.usePotion('hp')}catch(e){out.exc.pot=1}}
     // objetivo
     if(!tgt||tgt.hp<=0||!D.wild.includes(tgt)){tgt=null;let bd=1e9;for(const b of D.wild){if(b.hp<=0||b.pl||b.ally||b.ev||!b.mob||b.mob==='muneco')continue;const m=MOBS[b.mob];if(!m||m.boss)continue;if(b.lv>h.lv+6)continue;const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<bd&&d<700){bd=d;tgt=b}}}
     const keys=D.keys;['w','a','s','d'].forEach(k=>keys[k]=false);
     let to=null;
     if(tgt){const d=Math.hypot(tgt.x-h.x,tgt.y-h.y);to=d>(h.voc==='knight'||h.voc==='monk'?44:150)?[tgt.x,tgt.y]:null;
       if(d<(h.voc==='knight'||h.voc==='monk'?64:260)){const sk=dmgSk();let best=null,bs=0;for(const s of sk){if((h.cds[s.id]||0)>0||h.mp<s.mp)continue;const e=s.fx.find(f=>['aoe','shot','line','drain'].includes(f.t));if(e.m>bs){bs=e.m;best=s}}
         turnTo(tgt.x,tgt.y);h.aimX=tgt.x;h.aimY=tgt.y;if(best){try{D.useSkill(best)}catch(e){out.exc.sk=1}}try{if(D.lightAttack())hits++}catch(e){out.exc.atk=1}}}
     else{let cp=null;try{cp=nearestCorpse(520)}catch(e){}if(cp&&cp.items&&cp.items.length&&!cp.m&&!cp.bagRef)to=[cp.x,cp.y];else{if(!goal||Math.hypot(goal[0]-h.x,goal[1]-h.y)<60){goal=pickGoal()}to=goal}}
     if(to){if(!lastTo||Math.hypot(lastTo[0]-to[0],lastTo[1]-to[1])>40||i%30===0){setWalk(to[0],to[1]);lastTo=to}}else{clickTo=null;path=[];lastTo=null}
     // atasco
     if(t-lastChk>2){if(Math.hypot(h.x-lastPos[0],h.y-lastPos[1])<8&&(!tgt||Math.hypot(tgt.x-h.x,tgt.y-h.y)>90)){out.stuck++;goal=pickGoal();tgt=null;lastTo=null}lastPos=[h.x,h.y];lastChk=t}
   }
   D.update(.05);if(window.VFX)VFX.update(.05);vt+=.05;
   for(let k=q.length-1;k>=0;k--){if(q[k].t<=vt){const e=q.splice(k,1)[0];try{e.fn()}catch(_){}}}
   if(h.hp<=0&&i%40===0){try{D.onDeath&&0}catch(e){}}
   if(t-lastSample>=60){lastSample=t;out.samples.push({min:Math.round(t/60),pos:[h.x|0,h.y|0],goal:goal&&goal.map(Math.round),tgt:tgt?[tgt.mob,tgt.x|0,tgt.y|0]:0,lv:h.lv,gold:Math.round(h.gold),deaths:out.deaths})}
   }catch(e){const k=String(e).slice(0,70)+' @'+String(e.stack).split('\n').slice(1,3).join('|').replace(/https?:[^ )]*\//g,'').slice(0,110);out.exc[k]=(out.exc[k]||0)+1}
 }
 window.setTimeout=_st;
 out.final={lv:h.lv,gold:Math.round(h.gold),mhp:Math.round(h.mhp),atk:Math.round(h.atk),kills:h.kc?Object.values(h.kc).reduce((a,b)=>a+b,0):0,hits};
 return out}
"""
SMOKE=r"""
()=>{const r={};const T=(n,f)=>{try{r[n]=f()}catch(e){r[n]='ERROR '+String(e).slice(0,100)}};
 T('daily',()=>{const a=LOGROS.pending();return typeof a});
 T('logros html',()=>LOGROS.html('lg').length>50);T('diario html',()=>LOGROS.html('dia').length>50);
 T('tareas',()=>TAREAS.html('sem').length>100);T('charms',()=>TAREAS.html('charm').length>100);
 T('raid',()=>{const s=RAID.state?RAID.state():0;return typeof RAID.cur()});
 T('echo',()=>{return typeof ECHO.place});
 T('fosa',()=>FOSA.html({x:0,y:0},'ciudad').length>50);
 T('casas',()=>typeof CASA.rentTick);
 T('mercado',()=>typeof MKT);T('depot',()=>typeof DEPOT.html);
 T('portales',()=>{const a=TEMPLE_SPAWN,k=Object.keys(a);return k.length+' templos, costo '+portalCost(a[k[0]],a[k[1]])});
 return r}
"""
res=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in A.vocs.split(','):
        pg=b.new_page(viewport={'width':800,'height':420});errs=[];pg.on('pageerror',lambda e,errs=errs:errs.append(str(e)[:140]));pg.on('console',lambda m,errs=errs:errs.append('console: '+m.text[:140]) if m.type=='error' else 0)
        pg.goto(A.url+'?solo=1&x=%f'%time.time());pg.wait_for_timeout(3000)
        pg.evaluate("()=>document.querySelector('#bPlay').click()");pg.wait_for_timeout(600)
        pg.fill('input[placeholder^="Tu nombre"]','Bot'+v[:4]);pg.evaluate("()=>document.querySelector('#bGo').click()");pg.wait_for_timeout(2500)
        try: pg.get_by_text('Saltar').first.click(timeout=2000)
        except: pass
        t0=time.time()
        try: r=pg.evaluate(BOT,{'voc':v,'mins':A.min,'start':A.start,'gear':A.gear,'seed':A.seed})
        except Exception as e: r={'voc':v,'err':str(e)[:300]}
        r['real_s']=round(time.time()-t0,1)
        try: r['smoke']=pg.evaluate(SMOKE)
        except Exception as e: r['smoke']='ERROR '+str(e)[:100]
        r['errs']=sorted(set(e for e in errs if 'CLOUD is not defined' not in e))[:8]
        res.append(r);pg.close()
        f=r.get('final',{});print(f"{v:9} nivel {f.get('lv')} · oro {f.get('gold')} · muertes {r.get('deaths')} · atascos {r.get('stuck')} · golpes {f.get('hits')} · {r['real_s']}s reales")
        if r.get('viol'):print('   ⚠ invariantes:',r['viol'])
        if r.get('exc'):print('   ⚠ excepciones:',r['exc'])
        if r['errs']:print('   ⚠ errores de consola:',r['errs'])
        if isinstance(r.get('smoke'),dict):
            bad={k:x for k,x in r['smoke'].items() if isinstance(x,str) and x.startswith('ERROR') or x is False}
            if bad:print('   ⚠ humo:',bad)
        if r.get('err'):print('   ✖',r['err'])
json.dump(res,open('/tmp/jv_report.json','w'),indent=1,ensure_ascii=False)
print('detalle en /tmp/jv_report.json')
