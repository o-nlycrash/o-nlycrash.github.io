"""Graba las frases fijas con la misma voz con que la hadita platica (Aura-2 en Cloudflare, cerca de 0.03 dolares por cada 1000 letras).
Solo hace las que faltan: hechas.txt lleva la cuenta. Si algo falla, para y se puede seguir despues."""
import base64, json, os, re, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
A = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(A, '..', '..', 'voz'); os.makedirs(S, exist_ok=True)
F = json.load(open(os.path.join(A, 'frases.json'))); H = os.path.join(A, 'hechas.txt')
ya = set(open(H).read().split()) if os.path.exists(H) else set()
U = 'https://hermanas-amiga.mashauriona.workers.dev'; TOPE = int(os.environ.get('TOPE', '17000'))
def pide(ruta, d):
    q = urllib.request.Request(U + ruta, json.dumps({'cod': os.environ['COD'], **d}).encode(), {'content-type': 'application/json', 'user-agent': 'graba-voces'})
    return json.load(urllib.request.urlopen(q, timeout=60))
for _ in range(20):
    try:
        if pide('/hola', {}).get('ok'): break
    except Exception as e: print('espera', e)
    time.sleep(3)
fallas = []; letras = 0
def una(x):
    global letras
    h, (l, t) = x
    if len(fallas) > 4 or letras + len(t) > TOPE: return
    q = t if t[-1] in '.!?' else t + '.'
    letras += len(q)
    for i in range(3):
        try: r = pide('/graba', {'l': l, 't': q})
        except Exception as e: r = {'err': str(e)}
        if r.get('a'): break
        time.sleep(2)
    if not r.get('a'): fallas.append((t, r.get('err'))); return
    w = f'/tmp/{h}.src'; o = os.path.join(S, h + '.mp3'); open(w, 'wb').write(base64.b64decode(r['a']))
    # quita silencios de las orillas, sin tocar el volumen
    f = 'silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.12,areverse'
    c = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w, '-af', f, '-ac', '1', '-ar', '24000', '-b:a', '40k', '-write_xing', '0', o + '.tmp.mp3'])
    if c.returncode or os.path.getsize(o + '.tmp.mp3') < 700: fallas.append((t, 'audio vacio')); return
    # mismo volumen para todas y ritmo tranquilo
    t0 = o + '.tmp.mp3'; m = float(re.search(r'mean_volume: ([-\d.]+)', subprocess.run(['ffmpeg', '-i', t0, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr)[1])
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', t0], capture_output=True, text=True).stdout); k = min(1, max(.74, d / (len(t) + 6) / .076))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', t0, '-af', f'atempo={k:.3f},volume={-22.5 - m}dB,alimiter=limit=0.89:level=0', '-ac', '1', '-ar', '24000', '-b:a', '40k', '-write_xing', '0', o], check=True); os.remove(t0); ya.add(h)
hs = {h for h, _ in F}
for f in os.listdir(S):
    if f.split('.')[0] not in hs: os.remove(os.path.join(S, f))
with ThreadPoolExecutor(5) as ex: list(ex.map(una, [x for x in F if x[0] not in ya]))
open(H, 'w').write('\n'.join(h for h, _ in F if h in ya) + '\n')
L = [h for h, _ in F if os.path.exists(os.path.join(S, h + '.mp3'))]
open(os.path.join(A, '..', '..', 'js', 'voces.js'), 'w').write("/* huellas de las frases que ya tienen voz grabada */\nconst VOZ=new Set('" + ' '.join(L) + "'.split(' '));\n")
print('LISTAS', len(ya), 'de', len(F), 'letras', letras, 'fallas', fallas[:5])
