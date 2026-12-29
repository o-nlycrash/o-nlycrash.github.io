# genera icono.svg (grande) e icono-ch.svg (pestana)
def pico(x0,x1,xp,yp,yb0,yb1,xm=None):
    xm=xm if xm is not None else (x0+x1)/2; ym=(yb0+yb1)/2+8
    return f'<path fill="url(#ca)" d="M{x0} {yb0}L{xp} {yp}L{xm} {ym}Z"/><path fill="url(#cb)" d="M{x1} {yb1}L{xp} {yp}L{xm} {ym}Z"/>'
def svg(ch):
    gr=16 if ch else 11
    # corona de hierro con filo de oro
    P=[(120,184,92,92,238,204),(170,222,176,58,206,196),(208,304,256,16,198,198),(290,342,336,58,196,206),(328,392,420,92,204,238)]
    con='M120 246L92 92L166 168L176 58L222 150L256 16L290 150L336 58L346 168L420 92L392 246C306 222 206 222 120 246Z'
    pic=''.join(pico(*q) for q in P)
    ojos='M146 286L240 332L222 362L160 350Z','M366 286L272 332L290 362L352 350Z'
    if ch: ojos='M136 276L244 334L222 376L152 362Z','M376 276L268 334L290 376L360 362Z'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{"56 8 400 400" if ch else "0 0 512 512"}"><defs>
<radialGradient id="f" cx=".5" cy=".46" r=".74"><stop offset="0" stop-color="#ffb53a"/><stop offset=".30" stop-color="#ee5a12"/><stop offset=".62" stop-color="#7c1d10"/><stop offset="1" stop-color="#1c0912"/></radialGradient>
<linearGradient id="l1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb02e"/><stop offset=".55" stop-color="#f2600f"/><stop offset="1" stop-color="#b9260a"/></linearGradient>
<linearGradient id="l2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffefab"/><stop offset=".6" stop-color="#ffc13a"/><stop offset="1" stop-color="#ff8518"/></linearGradient>
<linearGradient id="ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a0"/><stop offset=".4" stop-color="#d98f2e"/><stop offset="1" stop-color="#7a3a14"/></linearGradient>
<linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9822a"/><stop offset=".5" stop-color="#7a4216"/><stop offset="1" stop-color="#3c1d0f"/></linearGradient>
<linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c456"/><stop offset=".35" stop-color="#a8611f"/><stop offset="1" stop-color="#4a2411"/></linearGradient>
<linearGradient id="k1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a464a"/><stop offset="1" stop-color="#2a1d22"/></linearGradient>
<linearGradient id="k2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2b31"/><stop offset="1" stop-color="#150d12"/></linearGradient>
<radialGradient id="o" cx=".6" cy=".55"><stop offset="0" stop-color="#fffde8"/><stop offset=".4" stop-color="#ffd650"/><stop offset="1" stop-color="#ff6410"/></radialGradient>
<filter id="g" x="-60%" y="-80%" width="220%" height="260%"><feGaussianBlur stdDeviation="15"/></filter></defs>
<rect width="512" height="512" fill="url(#f)"/>
<path fill="url(#l1)" d="M10 512C-6 410 34 340 18 236c40 30 54 66 54 98 20-70-4-150 30-228 10 50 28 78 38 110 30-60 60-120 116-206 56 86 86 146 116 206 10-32 28-60 38-110 34 78 10 158 30 228 0-32 14-68 54-98-16 104 24 174 8 276Z"/>
<path fill="url(#l2)" d="M66 512c-20-62 10-116 14-172 14 20 24 34 28 56 14-50 2-96 20-150h256c18 54 6 100 20 150 4-22 14-36 28-56 4 56 34 110 14 172Z"/>
<path fill="#120a0f" d="M0 512v-52c46-38 88-52 128-56l128 74 128-74c40 4 82 18 128 56v52Z"/><path fill="#33242a" d="M0 462c46-40 88-54 128-58l40 24C110 436 50 456 0 500Z"/><path fill="#22171c" d="M512 462c-46-40-88-54-128-58l-40 24c58 8 118 28 168 72Z"/>
<path fill="none" stroke="#e0912f" stroke-width="7" d="M-4 462c46-40 92-54 134-58M516 462c-46-40-92-54-134-58"/>
<path fill="#0c0609" stroke="#0c0609" stroke-width="{gr*2}" stroke-linejoin="round" d="M130 226h252l12 96-34 104-62 62h-84l-62-62-34-104Z"/>
<path fill="url(#k1)" d="M130 226h126v262h-42l-62-62-34-104Z"/><path fill="url(#k2)" d="M382 226H256v262h42l62-62 34-104Z"/>
<path fill="#6d565a" d="M130 236l126 62v30L128 268Z"/><path fill="#46343a" d="M382 236l-126 62v30l128-60Z"/>
<path fill="#1b1217" d="M118 322l78 56 18 110-62-62Z" opacity=".75"/><path fill="#0b0609" d="M394 322l-78 56-18 110 62-62Z" opacity=".6"/>
<path fill="#0c0609" d="M256 322l26 58-26 24-26-24Z"/>{'' if ch else '<g stroke="#0c0609" stroke-width="20" stroke-linecap="round"><path d="M210 424v24M241 432v34M271 432v34M302 424v24"/></g><g stroke="#ff9a2a" stroke-width="8" stroke-linecap="round"><path d="M210 424v24M241 432v34M271 432v34M302 424v24"/></g>'}
<g fill="#ff5205" filter="url(#g)"><path d="{ojos[0]}"/><path d="{ojos[1]}"/></g>
<g stroke="#0c0609" stroke-width="{6 if ch else 7}" stroke-linejoin="round" paint-order="stroke" fill="url(#o)"><path d="{ojos[0]}"/><path d="{ojos[1]}"/></g>
<path fill="#0c0609" stroke="#0c0609" stroke-width="{gr*2}" stroke-linejoin="round" d="{con}"/>
<path fill="url(#cb)" d="{con}"/>{pic}
<path fill="url(#ar)" d="M106 176L120 246C206 222 306 222 392 246L406 176C306 196 206 196 106 176Z" transform="translate(0 6)"/><path fill="none" stroke="#ffe39a" stroke-width="5" opacity=".9" d="M108 186C206 206 306 206 404 186"/>
<path fill="#e3300f" stroke="#0c0609" stroke-width="7" stroke-linejoin="round" d="M256 176l{26 if not ch else 30} 28-{26 if not ch else 30} 30-{26 if not ch else 30}-30Z"/><path fill="#ffb08a" d="M256 184l14 18-14 7-14-7Z"/>
{'' if ch else '<g fill="#ff8a22" stroke="#0c0609" stroke-width="5"><path d="M168 200l11 13-10 14-11-13ZM344 200l-11 13 10 14 11-13Z"/></g>'}
</svg>'''
D='/home/claude/demo/port/'
open(D+'icono.svg','w').write(svg(0)); open(D+'icono-ch.svg','w').write(svg(1))
