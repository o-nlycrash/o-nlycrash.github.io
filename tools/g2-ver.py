# Solo lectura: resume los casos de /tmp/g2.json (lo que cambió y números de economía)
import json
OK = ['tl','up','bz','rel','sp','sty','sq','rz','rs','twc','dly','rch','shp','nav','btd','blg','egg','fsh','frm','car','vt','bcp','ck','bwk','wd','tut','x1','x2','x3','tmp']
for i, c in enumerate(json.load(open('/tmp/g2.json'))):
    o, d = c['o'], c['d']; n = dict(o); n.update(d)
    print("==", i, c['name'][:60])
    if 'pg' in d:
        pg = d['pg']; print("  pg claves:", len(pg), "raras:", [k for k in pg if k not in OK], "rel", len(pg.get('rel', {})), "bz", len(pg.get('bz', [])), "bytes", len(json.dumps(pg)))
        print("  cambió en pg:", [k for k in set(pg) | set(o.get('pg', {})) if pg.get(k) != o.get('pg', {}).get(k)])
    if 'coins' in d:
        same = n.get('cday') == o.get('cday')
        g = n['coins'] - o['coins'] - (n.get('paidSeen', 0) - o.get('paidSeen', 0))
        e = n.get('cearn', 0) + n.get('cov', 0) - (o.get('cearn', 0) + o.get('cov', 0) if same else 0) + n.get('crew', 0) - (o.get('crew', 0) if same else 0)
        print("  dia", o.get('cday'), '->', n.get('cday'), "coins", o['coins'], '->', n['coins'], "cearn", o.get('cearn'), '->', n.get('cearn'), "cov", o.get('cov'), '->', n.get('cov'), "crew", o.get('crew'), '->', n.get('crew'), "| gain", g, "earned", e, "spent", e - g)
        for k in ('owned', 'nets', 'rd', 'pet'):
            if k in d and d[k] != o.get(k): print("  ", k, str(o.get(k))[:120], '->', str(d[k])[:120])
    if 'rpg' in d:
        r, q = d['rpg'], o.get('rpg', {})
        print("  rpg weaps", len(q.get('weaps', [])), '->', len(r.get('weaps', [])), "armrs", len(q.get('armrs', [])), '->', len(r.get('armrs', [])), "cambió:", [k for k in set(r) | set(q) if r.get(k) != q.get(k)])
