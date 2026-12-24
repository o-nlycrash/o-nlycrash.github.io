"""Otra IA escucha las grabaciones y avisa cuales no se entienden."""
import difflib, json, os, re, unicodedata
from faster_whisper import WhisperModel
A = os.path.dirname(os.path.abspath(__file__)); F = json.load(open(os.path.join(A, 'frases.json')))
W = WhisperModel('small', device='cpu', compute_type='int8')
lim = lambda t: re.sub(r'[^a-z0-9 ]', '', unicodedata.normalize('NFD', t.lower()).encode('ascii', 'ignore').decode()).strip()
S_ = set(os.environ.get('SOLO', '').split()); v = [f for f in F if len(f[1][1].split()) > 2 and (not S_ or f[0] in S_)]; mal = 0
for h, (l, t) in v:
    o = ' '.join(x.text for x in W.transcribe(os.path.join(A, '..', '..', 'voz', h + '.mp3'), language=l, beam_size=1)[0])
    q = difflib.SequenceMatcher(None, lim(t), lim(o)).ratio()
    if q < .72: mal += 1; print('DUDOSA %.2f' % q, l, '|', t, '|', o)
print('escuchadas', len(v), 'dudosas', mal)
