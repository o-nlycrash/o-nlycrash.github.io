# Arnés de pruebas multijugador: abre N jugadores REALES del juego (cada uno en su navegador aislado) conectados por una
# base de datos falsa (con retraso y pérdida de paquetes configurables) y permite medir jefes, anfitrión, caídas, etc.
import asyncio, json, random, subprocess, time, sys, os
from playwright.async_api import async_playwright

ROOT='/home/claude/o-nlycrash.github.io/juego'
PORT=8123
FAKE_CLOUD=r"""
const UID=new URLSearchParams(location.search).get('uid')||'u1';
const subs=new Map();let sid=0;
const mkSnap=v=>({val:()=>v===undefined||v===null?null:JSON.parse(JSON.stringify(v)),exists:()=>v!=null&&v!==undefined,key:null});
const call=(o)=>window.__fdb_call(o);
const DB={
 ref:(db,path)=>({path:String(path||'')}),
 onValue:(ref,cb,err)=>{const id=++sid;subs.set(id,cb);call({op:'sub',id,path:ref.path});return()=>{subs.delete(id);call({op:'unsub',id})}},
 set:(ref,val)=>call({op:'set',path:ref.path,val:val===undefined?null:val}).then(()=>{}),
 remove:ref=>call({op:'set',path:ref.path,val:null}).then(()=>{}),
 get:async ref=>mkSnap(await call({op:'get',path:ref.path})),
 runTransaction:async(ref,fn)=>{const cur=await call({op:'get',path:ref.path});const nv=fn(cur);if(nv===undefined)return{committed:false,snapshot:mkSnap(cur)};await call({op:'set',path:ref.path,val:nv});return{committed:true,snapshot:mkSnap(nv)}},
 onDisconnect:ref=>({remove:()=>call({op:'od',path:ref.path,val:null}),set:v=>call({op:'od',path:ref.path,val:v})}),
 push:(ref,v)=>({key:'k'+Math.random()}),query:r=>r,limitToLast:()=>0,orderByChild:()=>0,onChildAdded:()=>()=>{}
};
window.CLOUD={user:null,ready:true,err:'',last:0,busy:false,_d:0,_cb:[],on(f){this._cb.push(f)},dirty(){},signIn:async()=>false,push:async()=>false,pull:async()=>null,signOut:async()=>{},uid:()=>UID,oldProfile:async()=>null,shopSync:async()=>null};
window.__fdb_recv=(id,val)=>{const cb=subs.get(id);if(cb)cb(mkSnap(val))};
window.__fdb_go=()=>{CLOUD.rt={db:{},DB};window.dispatchEvent(new Event('rt-ready'))};
window.dispatchEvent(new Event('cloud-ready'));
"""

def getp(store,path):
    cur=store
    for k in [x for x in path.split('/') if x]:
        if not isinstance(cur,dict) or k not in cur: return None
        cur=cur[k]
    return cur
def setp(store,path,val):
    ks=[x for x in path.split('/') if x]
    if not ks: return
    cur=store; chain=[]
    for k in ks[:-1]:
        if k not in cur or not isinstance(cur[k],dict): 
            if val is None: return
            cur[k]={}
        chain.append((cur,k)); cur=cur[k]
    if val is None:
        cur.pop(ks[-1],None)
        for par,k in reversed(chain):
            if not par[k]: par.pop(k)
            else: break
    else: cur[ks[-1]]=val

class Net:
    def __init__(s,lat=0.0,jit=0.0,loss=0.0):
        s.store={};s.subs={};s.pages={};s.od={};s.lat=lat;s.jit=jit;s.loss=loss;s.sent={}
    def delay(s): return max(0,s.lat+random.uniform(-s.jit,s.jit))
    async def handler(s,pid,o):
        await asyncio.sleep(s.delay())
        op=o['op']
        if op=='set':
            setp(s.store,o['path'],o['val']); s.notify(o['path']); return None
        if op=='get': return json.loads(json.dumps(getp(s.store,o['path'])))
        if op=='sub':
            s.subs[(pid,o['id'])]=o['path']; s.push(pid,o['id'],force=True); return None
        if op=='unsub': s.subs.pop((pid,o['id']),None); return None
        if op=='od': s.od.setdefault(pid,[]).append((o['path'],o['val'])); return None
    def notify(s,path):
        for (pid,sid),sp in list(s.subs.items()):
            if path.startswith(sp) or sp.startswith(path) or sp=='' or path=='': s.push(pid,sid)
    def push(s,pid,sid,force=False):
        sp=s.subs.get((pid,sid))
        if sp is None: return
        v=getp(s.store,sp); js=json.dumps(v,sort_keys=True)
        if not force and s.sent.get((pid,sid))==js: return
        s.sent[(pid,sid)]=js
        if not force and random.random()<s.loss: return
        asyncio.create_task(s.deliver(pid,sid,v))
    async def deliver(s,pid,sid,v):
        await asyncio.sleep(s.delay())
        p=s.pages.get(pid)
        if not p: return
        try: await p.evaluate("([i,v])=>window.__fdb_recv&&window.__fdb_recv(i,v)",[sid,v])
        except Exception: pass
    def run_disconnect(s,pid):
        for path,val in s.od.pop(pid,[]):
            setp(s.store,path,val); s.notify(path)

class Player:
    pass

async def start_server():
    return subprocess.Popen(['python3','-m','http.server',str(PORT),'--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)

async def new_player(br,net,uid,name,q='',viewport=(480,300),noprender=True,immortal=True):
    ctx=await br.new_context(viewport={'width':viewport[0],'height':viewport[1]})
    page=await ctx.new_page(); p=Player(); p.page=page;p.ctx=ctx;p.uid=uid;p.name=name;p.errors=[];p.logs=[]
    page.on('pageerror',lambda e:p.errors.append(str(e)[:300]))
    page.on('console',lambda m:(p.errors.append('console.error: '+m.text[:300]) if m.type=='error' and 'Failed to load resource' not in m.text and 'ERR_' not in m.text else None))
    async def fulfill(r): await r.fulfill(body=FAKE_CLOUD,content_type='application/javascript')
    await page.route('**/js/cloud.js*',fulfill)
    await page.route('**/*gstatic*/**',lambda r:r.abort())
    await page.route('**/*googleapis*/**',lambda r:r.abort())
    net.pages[uid]=page
    async def fdb(o): return await net.handler(uid,o)
    await page.expose_function('__fdb_call',fdb)
    url=f'http://localhost:{PORT}/index.html?nointro=1&uid={uid}&'+q
    await page.goto(url)
    await page.wait_for_function('window.__dbg&&window.__dbg.hero&&window.__dbg.LV',timeout=60000)
    if noprender: await page.evaluate("()=>{window.render=()=>{};}")
    await page.evaluate("(n)=>{__dbg.hero.name=n;window.__fdb_go()}",name)
    if immortal: await page.evaluate("()=>{setInterval(()=>{const h=__dbg.hero;h.mhp=1e7;h.hp=1e7;h.def=1e5},250)}")
    return p

async def close_player(net,p,clean=True):
    if clean: net.run_disconnect(p.uid)
    net.pages.pop(p.uid,None)
    for k in [k for k in net.subs if k[0]==p.uid]: net.subs.pop(k,None)
    try: await p.ctx.close()
    except Exception: pass

async def launch():
    pw=await async_playwright().start()
    br=await pw.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
    return pw,br
