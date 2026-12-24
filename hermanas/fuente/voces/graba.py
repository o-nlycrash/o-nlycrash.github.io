"""Graba las frases del juego con Kokoro (voz libre, corre en GitHub, sin costo). Solo hace las que faltan."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
A = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(A, '..', '..', 'voz'); os.makedirs(S, exist_ok=True)
F = json.load(open(os.path.join(A, 'frases.json')))
from kokoro import KPipeline
P = {'es': KPipeline(lang_code='e', repo_id='hexgrad/Kokoro-82M'), 'en': KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')}
V = {'es': ('ef_dora', .66), 'en': ('af_heart', .78)}
REC = str(V)  # si cambia la voz o la velocidad, se graba todo de nuevo
M = os.path.join(S, 'receta.txt')
if not os.path.exists(M) or open(M).read() != REC:
    for f in os.listdir(S): os.remove(os.path.join(S, f))
    open(M, 'w').write(REC)
hs = {h for h, _ in F} | {'receta'}
for f in os.listdir(S):
    if f.rsplit('.', 1)[0] not in hs: os.remove(os.path.join(S, f))
n = 0; NV = set()
for h, (l, t) in F:
    o = os.path.join(S, h + '.mp3')
    if os.path.exists(o) and os.path.getsize(o) > 500: continue
    # una palabra suelta sale mejor con punto
    q = t if t[-1] in '.!?' else t + '.'
    x = np.concatenate([np.asarray(r.audio) for r in P[l](q, voice=V[l][0], speed=V[l][1])])
    k = np.flatnonzero(np.abs(x) > .012)
    if len(k) < 500: print('MUDA', l, t); continue
    x = x[max(0, k[0] - 700):k[-1] + 2600]; x = x * min(.11 / max(.01, np.sqrt((x ** 2).mean())), .92 / max(.05, np.abs(x).max()))
    sf.write('/tmp/a.wav', x, 24000)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', '/tmp/a.wav', '-ac', '1', '-b:a', '40k', '-write_xing', '0', o], check=True); n += 1; NV.add(h)
L = [h for h, _ in F if os.path.exists(os.path.join(S, h + '.mp3'))]
open(os.path.join(A, '..', '..', 'js', 'voces.js'), 'w').write("/* huellas de las frases que ya tienen voz grabada */\nconst VOZ=new Set('" + ' '.join(L) + "'.split(' '));\n")
print('grabadas', n, 'total', len(L), 'de', len(F))

# otra IA las escucha y avisa cuales no se entienden
from faster_whisper import WhisperModel
import difflib, re, unicodedata
W = WhisperModel('small', device='cpu', compute_type='int8')
lim = lambda t: re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()).strip()
mal = 0; v = [f for f in F if len(f[1][1].split()) > 2 and f[0] in NV]
for h, (l, t) in v:
    o = ' '.join(x.text for x in W.transcribe(os.path.join(S, h + '.mp3'), language=l, beam_size=2)[0])
    q = difflib.SequenceMatcher(None, lim(t), lim(o)).ratio()
    if q < .72: mal += 1; print('DUDOSA %.2f' % q, l, '|', t, '|', o)
print('escuchadas', len(v), 'dudosas', mal)
