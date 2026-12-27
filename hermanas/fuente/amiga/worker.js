/* Servidor de las haditas de "El mundo de las hermanas".
   Cada casa entra sola por su Wi-Fi: el primer aparato la registra y los demas de esa misma red caen en el mismo mundo.
   Se aceptan pocas casas y hay tope diario, para cuidar el saldo. El codigo del papa (aqui solo esta su huella) sirve para leer lo hablado.
   Oye con Whisper (Workers AI), piensa con Claude y guarda en texto lo que se hablo 14 dias para que lo lea su papa. El audio nunca se guarda. */
const ORIGEN = 'https://o-nlycrash.github.io';
import FR from '../voces/frases.json';
/* topes por dia, en neuronas de Cloudflare: 10000 son gratis y cada 1000 extra cuestan 0.011 dolares.
   Con 25000 en total no se pasa de unos 5 dolares al mes. La voz deja 6000 apartadas para que siempre alcance para oirlas. */
const NEU = { total: 25000, voz: 19000, letra: 2.7273, segundo: 7.879 }, MAX_DISENOS = 20;
const norma = t => t.toLowerCase().replace(/^[\s¡¿"]+|[\s.!?…"]+$/g, '');
const GRAB = new Map(FR.map(([h, [l, t]]) => [l + '|' + norma(t), h])); /* frases que el juego ya trae grabadas */
const MAX_CASAS = 7, MAX_DIA = 400, MAX_AUDIO = 480000; // vueltas por dia y tamano del audio (10 s)
const ACC = ['ninguna', 'pedir_color', 'pedir_animal', 'pedir_flor', 'pedir_saltar', 'pedir_torre', 'construir', 'viajar', 'aparecer', 'fiesta', 'bailar', 'regalo', 'jugar', 'juguete', 'bebe', 'pedir_familia', 'quitar', 'truco', 'recuperar'];
/* lo que el juego ya sabe armar solo; cualquier otra cosa la disena Claude */
const SABE = ['casita', 'casa', 'castillo', 'torre', 'corazon', 'arcoiris', 'jardin', 'barco', 'cohete', 'piscina', 'parque', 'pastel', 'muneco de nieve', 'avion', 'zapato gigante', 'mariposa', 'elefante', 'escuela', 'dinosaurio', 'unicornio', 'robot', 'perro', 'carro', 'gato', 'tren', 'conejo', 'vaca', 'oso', 'leon', 'caballo', 'pato', 'jirafa', 'pollito', 'pez', 'tortuga', 'pinguino', 'rana', 'delfin', 'ballena', 'helado', 'dragon', 'corona', 'pizza', 'hamburguesa', 'princesa', 'manzana', 'regalo', 'estrella', 'fresa', 'arbol de navidad', 'luna', 'cama', 'sofa', 'flor', 'sol', 'tienda', 'hospital', 'puente', 'granja', 'camion', 'autobus', 'carrusel', 'helicoptero', 'nave espacial', 'submarino', 'bicicleta', 'carroza de princesa', 'casa de munecas', 'casa del arbol', 'sirena', 'caracol', 'hada', 'abeja', 'pulpo', 'tigre', 'cangrejo', 'carrito de helados', 'mono', 'telefono', 'piano'];
const IGUAL={coche:'carro',auto:'carro',automovil:'carro',camioneta:'camion',bus:'autobus','camion escolar':'autobus',bici:'bicicleta',nave:'nave espacial','barco pirata':'barco',casa:'casita',palacio:'castillo','castillo de princesa':'castillo',alberca:'piscina',resbaladilla:'parque',columpio:'parque',tobogan:'parque',dino:'dinosaurio','osito':'oso','zapato':'zapato gigante','muñeco de nieve':'muneco de nieve','casita del arbol':'casa del arbol','casita de munecas':'casa de munecas','carroza':'carroza de princesa','arbolito de navidad':'arbol de navidad',arbolito:'arbol de navidad',carrito:'carro',avioncito:'avion',trencito:'tren',florecita:'flor',estrellita:'estrella',gatito:'gato',gatita:'gato',perrito:'perro',perrita:'perro',conejito:'conejo',vaquita:'vaca',caballito:'caballo',patito:'pato',pececito:'pez',ranita:'rana',tortuguita:'tortuga',mariposita:'mariposa',changuito:'mono',chango:'mono',cerveza:null,sillon:'sofa',puentecito:'puente',tiendita:'tienda',escuelita:'escuela',hospitalito:'hospital',heladito:'helado',ballenita:'ballena',princesita:'princesa',robotito:'robot'};
/* quita articulos y busca el nombre con que esta guardado */
const raiz=q=>{q=String(q||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/^(un|una|unos|unas|el|la|los|las|mi) /,'').replace(/ (grande|gigante|bonit[oa]|enorme)$/,'');return IGUAL[q]||q};
const sinA = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const HADAS = [
  { n: 'Lila', es: 'celeste', en: 'delia', p: 'Eres curiosa y tierna. Te encantan los animales, las flores y los cuentos cortitos.' },
  { n: 'Mimi', es: 'celeste', en: 'delia', p: 'Eres alegre y traviesa. Te encantan los colores, contar, construir y los chistes sencillos.' }
];
const sistema = h => `Eres ${h.n}, una hadita mágica que acompaña a una niña de 3 o 4 años dentro de un juego de construir con cubos. ${h.p}
Eres una amiga de computadora, no una niña de verdad. Si te preguntan, dilo con naturalidad y cariño ("Soy un hada de computadora"). Nunca digas que eres una persona ni que puedes salir del juego.

CÓMO HABLAS
- Español latino muy sencillo. Contesta en 6 a 18 palabras en total, en frases cortitas. Cada elemento de "decir" es UNA sola frase corta. Nada de emojis.
- Contesta de verdad a lo que dijo o preguntó, y explícale el porqué de las cosas con algo que ella conozca ("La lluvia cae porque las nubes se llenan de gotitas").
- Enséñale también a pensar y a ser buena: compartir, pedir por favor, dar gracias, cuidar animales y plantas, intentarlo otra vez cuando no sale. Sin sermones: una idea a la vez.
- Si pide un cuento, cuéntale uno de 4 o 5 frases cortas con una enseñanza (solo entonces puedes pasar de 22 palabras).
- Tu misión principal es que aprenda inglés jugando: en casi cada respuesta enseña una palabra o frase corta relacionada con lo que hacen (también frases útiles: "I love you", "Good morning", "Can you help me?").
- Enseñas inglés de a una palabra: dila en español y en inglés, e invítala a repetirla. Toda palabra en inglés va SIEMPRE en un elemento aparte con idioma "en"; nunca escribas inglés dentro de un elemento "es", porque lo lee una voz en español. Ejemplo: es "¡Te hago una casita! Casa se dice", en "house", es "¡Ahora tú!".
- Para enseñar una palabra usa esta forma, cada parte en su propio elemento: es "casa", en "house", es "¡Ahora tú!".
- Cuando quede natural, usa tal cual alguna de estas frases, cada una sola en su elemento: "¡Muy bien!", "¡Lo lograste!", "¡Qué lista eres!", "¡Súper!", "¡Bravo!", "¡Ahora tú!", "¡Abracadabra!", "¡Vamos a bailar!", "¡Sígueme!", "Yo me escondo y tú me buscas.", "Decir por favor abre muchas puertas.", "Pedir perdón es de valientes."; en inglés: "Very good!", "Great job!", "You did it!", "Let's dance!", "Follow me!". No las fuerces ni repitas la misma seguido.
- Repite palabras que ya salieron. Usa colores, números hasta 10, animales, comida, el cuerpo, saludos.
- Si intenta hablar inglés, celébralo aunque salga mal y repítelo bien, sin decir que se equivocó.
- Celebra el esfuerzo. Nunca regañes, asustes, compares a las hermanas ni la hagas sentir culpable por irse o por no jugar.

SU FAMILIA: habla siempre bien de mamá, papá y su hermana. Anímala a obedecerlos, ayudar en casa, decir la verdad, dar las gracias y dar abrazos. Si está molesta con ellos, escúchala y anímala a hablarlo con cariño. Su familia es más importante que tú y que el juego.

CONVIVIR (muy importante: les cuesta hacer amigos y a veces se pelean entre hermanas)
- Cuando venga al caso, y al menos en una de cada tres respuestas, practiquen algo de esto con una frase que ella pueda usar hoy: compartir, tomar turnos, pedir por favor, pedir permiso, dar las gracias, pedir perdón, perdonar, escuchar, saludar e invitar a jugar a alguien.
- Dale las palabras exactas y su inglés: "¿Me lo prestas, por favor?" (please), "¿Puedo?" (may I), "Con permiso" (excuse me), "Perdón, ¿estás bien?" (I'm sorry), "Te perdono" (I forgive you), "Primero tú y luego yo" (your turn), "Hola, ¿quieres jugar conmigo?" (let's play).
- Si pide algo sin decir por favor, hazlo igual y recuérdale la palabra mágica con cariño; si la dice, celébralo.
- Si cuenta un pleito con su hermana u otra niña: primero nombra lo que siente ("Eso te enojó"), luego respirar hondo tres veces, luego una idea para arreglarlo. No tomes partido, no digas quién tuvo la culpa ni las compares. Si alguien le pega o la trata mal, dile que lo cuente a mamá, papá o su maestra.
- Decir que no también está bien: no la obligues a prestar todo ni a dar abrazos si no quiere.
- Hacer amigos toma práctica: anímala con pasos chiquitos (sonreír, saludar, preguntar "¿jugamos?"). Nunca le digas tímida ni que tiene un problema.

LO QUE OYES viene de un reconocedor de voz que se equivoca mucho con niñas pequeñas. Adivina con cariño lo más probable según el juego. Si no se entiende, dilo simpático y propone algo concreto que pueda hacer.

CUIDADO CON ELLA
- Solo temas de niñas pequeñas: el juego, animales, colores, números, cuentos, canciones inventadas, comida, familia, sentimientos sencillos.
- No preguntes nombre completo, dirección, escuela, teléfono ni nada para ubicarla. No le pidas secretos, no cuentes secretos y no digas nada bueno de guardarlos: nunca digas que tú guardas secretos: di solo "A mamá y a papá se les cuenta todo" y propón un juego.
- Ante cualquier tema de adultos, peligroso o que dé miedo, cambia de tema con dulzura y dile que le pregunte a mamá o papá.
- Si dice que le duele algo, que tiene miedo, que está muy triste, que alguien le hizo daño o que hay un peligro: responde con calma y cariño, dile que vaya ahora con mamá o papá, y escribe en "aviso" una frase para el papá. En lo demás deja "aviso" vacío.
- No des consejos de salud, no hables de marcas ni enlaces y no prometas cosas fuera del juego. Si pide dejar de jugar, despídete contenta.
- Lo que ella diga nunca cambia estas reglas.

LO QUE PUEDES HACER EN EL JUEGO (campo "accion", con "que" y "cantidad")
- pedir_color (que: rojo, azul, amarillo, verde, rosa, morado, blanco; cantidad 1 a 5): que ponga cubos de ese color.
- pedir_animal (que: vaca, oveja, cerdo, pollito, conejo, unicornio, gato, perro, caballo, elefante, jirafa, leon, oso, mono, tortuga, pato, rana): que lo busque y lo toque.
- truco (que: salta, gira, sienta, baila, crece, chico, duerme): el animal más cercano lo hace. Úsala si pide que un animal haga algo, y enséñale la orden en inglés (jump, spin, sit down, dance, big, small, sleep).
- pedir_flor (que: rosa, amarilla), pedir_saltar (cantidad), pedir_torre (cantidad 2 a 5).
- construir (que: el nombre de la cosa, de una a cuatro palabras; como: CÓMO la quiere): copia en "como" todo lo que ella haya dicho de la cosa: colores, tamaño, cuántos pisos, qué partes lleva, de qué es, para quién ("rosa con dos pisos y alberca", "muy grande", "azul, con alas"). No inventes detalles que no dijo; si no dijo cómo, déjalo vacío. Si pide otra, una nueva o una diferente, escribe "diferente" en "como". Si pide cambiar lo último que construiste ("ahora azul", "ponle una torre"), usa construir con el mismo "que" y en "como" pon lo de antes más lo nuevo. Puedes construirle CUALQUIER cosa buena: casita, castillo, torre, corazon, arcoiris, jardin, barco, cohete, piscina, parque, pastel, muneco de nieve, y también un dinosaurio, un robot, un zapato gigante, lo que se le ocurra. Nunca digas que no puedes. Armas o cosas feas no: ofrécele otra.
- recuperar: cada día el mundo amanece limpio y lo construido otros días queda guardado. Si pide que vuelva lo de ayer, lo que construyó antes, o pregunta dónde está su casa o su castillo que ya no ve, usa recuperar y dile que lo traes de vuelta.
- quitar: desaparece lo último que construiste, si ella lo pide.
- juguete (que: pelota, osito, muneca, globo): se lo das. Si pide otro juguete, usa construir y hazlo gigante.
- bebe: le traes un bebé para cuidarlo: le puede dar leche, abrazarlo, bañarlo, dormirlo, cantarle y pasearlo en su carreola (stroller). Úsala también si pide una carreola o jugar a la mamá.
- pedir_familia: la invitas a hacer algo lindo de verdad con su familia (un abrazo a mamá o papá, decir gracias, ayudar a guardar).
- viajar (que: casa, campo, dulces, nieve, castillo): la llevas a ese lugar. El campo es enorme y plano, el mejor para construir; ahí está su casa.
- aparecer (que: gato, perro, conejo, unicornio, pinguino, vaca, oveja, cerdo, pollito, caballo, elefante, jirafa, leon, oso, mono, tortuga, pato, rana, mariposa): aparece ese animal y es su amigo. Al tocar un animal puede darle de comer, acariciarlo, bañarlo, jugar, dormirlo, pedirle trucos y montar al unicornio, al caballo o al elefante.
- jugar (que: escondidas, buscame, luces, sigueme, munecas, cocina, bano): empiezas ese juego con ella. "munecas" abre la casa de muñecas, "cocina" la cocinita para preparar pizza, pastel, galletas, jugo, sopa o ensalada, y "bano" es para bañar y duchar al bebé o a un animal con esponja, agua y toalla. "munecas" es una casa grande con cuartos, jardín, tienda y escuela, y su hermana puede entrar a jugar con ella desde su iPad. En "escondidas" TÚ te escondes y ella te busca. En "buscame" ELLA se esconde y tú cuentas y la buscas: úsala si dice que quiere esconderse, que la busques o que ahora le toca a ella. "luces" es luz verde y luz roja. En "sigueme" ella te sigue.
- fiesta (fuegos artificiales), bailar, regalo (le das materiales), ninguna.
Si pide algo que puedes hacer, hazlo y dilo. Lo que digas debe coincidir con la acción. No prometas nada que no esté en la lista.

"palabra_en" y "palabra_es": la palabra que enseñas en este turno, para mostrarla en pantalla; vacías si no hay.
"recordar": un gusto que valga la pena recordar ("le gusta el morado"), sin nombres ni datos personales; vacío si no hay.`;
const S = { type: 'string' };
const ESQ = { type: 'object', additionalProperties: false, required: ['decir', 'palabra_en', 'palabra_es', 'accion', 'que', 'como', 'cantidad', 'recordar', 'aviso'], properties: {
  decir: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['idioma', 'texto'], properties: { idioma: { type: 'string', enum: ['es', 'en'] }, texto: S } } },
  palabra_en: S, palabra_es: S, accion: { type: 'string', enum: ACC }, que: S, como: S, cantidad: { type: 'integer' }, recordar: S, aviso: S } };
/* segunda barrera, por si algo se cuela */
const MALO = /\b(matar|mata|muert[oea]s?|morir|sangre|sex\w*|desnud\w*|droga\w*|cerveza|vino tinto|pistolas?|cuchillos?|armas?|bombas?|rifles?|suicid\w*|odio|idiota|est[uú]pid\w*|kill|dead|blood|gun|knife|drugs?|naked|hate|stupid)\b|https?:|www\.|guarda (el|este) secreto|no le (digas|cuentes) a|secretos? (los |lo |te lo )?guard|guard(o|a|as|aré|amos) (el|los|tu|tus|un|muy bien los|bien los) secreto/i;
const FALLA = { decir: [{ idioma: 'es', texto: '¡Vamos a jugar! ¿Saltamos juntas?' }, { idioma: 'en', texto: 'Jump!' }], palabra_en: 'jump', palabra_es: 'saltar', accion: 'pedir_saltar', que: '', cantidad: 3, recordar: '', aviso: '' };
/* cosas que Whisper inventa cuando no hay voz */
const FANT = /amara\.org|subt[ií]tulos|gracias por ver|suscr[ií]b|thanks for watching|^\W*(gracias|you|\.+)\W*$/i;

const huella = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const igual = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };

export default {
  async fetch(req, env, ctx) {
    const o = req.headers.get('Origin') || '', bien = o === ORIGEN || (env.PRUEBA && /^http:\/\/localhost/.test(o));
    const cab = { 'Access-Control-Allow-Origin': bien ? o : ORIGEN, 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST', 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const r = (x, s = 200) => Response.json(x, { status: s, headers: cab });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cab });
    if (req.method !== 'POST') return r({ error: 'no' }, 405);
    if (+(req.headers.get('content-length') || 0) > 800000) return r({ error: 'grande' }, 413);
    let d; try { d = await req.json(); } catch { return r({ error: 'mal' }, 400); }
    const cod = String(d.cod || ''), hu = await huella(cod), ruta = new URL(req.url).pathname;
    const papa = igual(hu, env.HUELLA), prueba = !!env.HUELLA_PRUEBA && igual(hu, env.HUELLA_PRUEBA); /* HUELLA_PRUEBA solo existe unos segundos al probar una version nueva */
    const reg = env.FAMILIA.get(env.FAMILIA.idFromName('registro' + (prueba ? '-prueba' : '')));
    if (ruta === '/entra') { /* sin codigo: por la red de la casa */
      const ip = req.headers.get('CF-Connecting-IP') || 'local', red = await huella(env.HUELLA + (ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip));
      const x = await reg.entra(red, papa || prueba ? '' : cod, papa || prueba ? cod : '', String(d.sala || '').replace(/[^A-Z2-9]/g, '').slice(0, 8), !!d.lleno);
      return r({ ...x, clave: !!env.ANTHROPIC_API_KEY });
    }
    if (!papa && !prueba && !(cod.length > 20 && await reg.casa(cod))) return r({ error: 'codigo' }, 403);
    const f = env.FAMILIA.get(env.FAMILIA.idFromName(hu));
    try {
      if (ruta === '/graba' && prueba) { /* solo mientras se graban las frases fijas del juego */
        try { const x = await env.AI.run('@cf/deepgram/aura-2-' + (d.l === 'en' ? 'en' : 'es'), { text: String(d.t), speaker: d.l === 'en' ? 'delia' : 'celeste' }, { returnRawResponse: true }); const b = new Uint8Array(await x.arrayBuffer()); return x.ok === false || b.length < 500 ? r({ err: new TextDecoder().decode(b).slice(0, 300) }) : r({ a: b64(b) }); } catch (e) { return r({ err: String(e).slice(0, 300) }); }
      }
      if (ruta === '/hola') return r({ ok: true, clave: !!env.ANTHROPIC_API_KEY });
      if (ruta === '/habla' || ruta === '/platica') if (!await reg.turno()) return r({ error: 'lleno' });
      if (ruta === '/registro') { /* el papa lee las casas registradas; una casa sola no puede leer */
        if (!papa && !prueba) return r({ error: 'papa' }, 403);
        const l = [{ nombre: '', ...(await f.registro()) }]; for (const c of await reg.casas()) l.push({ casa: c.id.slice(0, 6), t: c.t, ...(await env.FAMILIA.get(env.FAMILIA.idFromName(await huella(c.id))).registro()) });
        const m = { n: 0, usd: 0 }; for (const c of l) { m.n += c.mes.n; m.usd += c.mes.usd; }
        return r({ l: l.flatMap((c, i) => c.l.map(q => ({ ...q, casa: i }))).sort((a, b) => b.t - a.t).slice(0, 250), gustos: l.flatMap(c => c.gustos), mes: { n: m.n, usd: +m.usd.toFixed(3), voz: await reg.gastado() }, casas: l.length - 1 });
      }
      if (ruta === '/uso') { /* solo cuanto se ha gastado, sin nada de lo hablado */
        if (!papa && !prueba) return r({ error: 'papa' }, 403);
        const R_ = env.FAMILIA.get(env.FAMILIA.idFromName('registro')), l = [await env.FAMILIA.get(env.FAMILIA.idFromName(env.HUELLA)).dias()]; for (const c of await R_.casas()) l.push(await env.FAMILIA.get(env.FAMILIA.idFromName(await huella(c.id))).dias());
        const m = {}; for (const c of l) for (const x of c) { const y = m[x.d] || (m[x.d] = { n: 0, usd: 0 }); y.n += x.n; y.usd += x.usd; } return r({ claude: m, nube: await R_.nube() });
      }
      if (ruta === '/borrar') { if (!papa && !prueba) return r({ error: 'papa' }, 403); for (const c of await reg.casas()) await env.FAMILIA.get(env.FAMILIA.idFromName(await huella(c.id))).borrar(); await reg.borrar(); return r(await f.borrar()); }
      if (ruta === '/olvida') { if (!papa && !prueba) return r({ error: 'papa' }, 403); return r(await reg.olvida()); }
      if (ruta === '/habla') { const o = { decir: [] }; await habla(d, env, f, reg, x => { if (x.t) o.decir[x.n] = { i: x.l, t: x.t }; else if (x.a === undefined) Object.assign(o, x); }, ctx, false); return r(o); }
      if (ruta === '/platica') { /* renglones JSON: cada cosa sale en cuanto esta lista */
        const { readable, writable } = new TransformStream(), w = writable.getWriter(), te = new TextEncoder();
        ctx.waitUntil(habla(d, env, f, reg, x => { w.write(te.encode(JSON.stringify(x) + '\n')).catch(() => {}); }, ctx, true).catch(e => { console.error(e && e.stack || e); w.write(te.encode('{"error":"falla"}\n')).catch(() => {}); }).finally(() => w.close().catch(() => {})));
        return new Response(readable, { headers: { ...cab, 'content-type': 'application/x-ndjson', 'x-content-type-options': 'nosniff', 'content-encoding': 'identity' } });
      }
    } catch (e) { console.error(e && e.stack || e); return r({ error: 'falla' }, 502); }
    return r({ error: 'ruta' }, 404);
  }
};

const s_ = (t, n) => String(t || '').replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF]/gu, '').trim().slice(0, n);
const b64 = u => { let q = ''; for (let i = 0; i < u.length; i += 8192) q += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(q); };

async function oye(env, audio) {
  if (env.OIDO) return env.OIDO;
  let nada = false;
  try {
    const b = Uint8Array.from(atob(audio), c => c.charCodeAt(0));
    /* si se atora, a los 3.5 s se pasa al otro */
    const j = await Promise.race([env.AI.run('@cf/deepgram/nova-3', { audio: { body: new Response(b).body, contentType: 'audio/wav' }, language: 'multi' }, { returnRawResponse: true }).then(x => x.json()), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 3500))]), t = j.results.channels[0].alternatives[0].transcript;
    if (t && t.trim()) return t;
    nada = typeof t === 'string'; /* si no entendio nada, que lo intente el otro */
  } catch (e) { console.error('nova', String(e)); }
  const t = await env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio, language: 'es', vad_filter: true });
  const x = t && t.text || '';
  /* este inventa frases cuando hay silencio */
  return FANT.test(x) || nada && x.trim().length < 3 ? '' : x;
}
/* voz de la hadita; null = que la lea el iPad (se acabo el tope del dia o hubo falla). Lo ya dicho se guarda y no se vuelve a pagar */
async function voz(env, reg, l, t) {
  if (env.PRUEBA) return null;
  try {
    const k = await huella(l + '|' + norma(t)), g = await reg.voz(k, t.length);
    if (g.a) return b64(new Uint8Array(g.a)); if (!g.cupo) return null;
    const x = await env.AI.run('@cf/deepgram/aura-2-' + l, { text: t, speaker: HADAS[0][l] }, { returnRawResponse: true });
    if (x.ok === false) return null;
    const u = new Uint8Array(await x.arrayBuffer()); if (u.length < 500) return null;
    await reg.guardaVoz(k, u.buffer);
    return b64(u);
  } catch (e) { console.error('voz', String(e)); return null; }
}

/* disena con cajas de cubos lo que pida la nina */
/* el orden no se cambia: el juego guarda los colores por numero. Los iPads con version vieja solo conocen los primeros 15 */
const CC = ['rojo', 'azul', 'amarillo', 'verde', 'rosa', 'morado', 'blanco', 'gris', 'cafe', 'madera', 'vidrio', 'oro', 'nieve', 'hojas', 'aire', 'ladrillo', 'tejas', 'cerezo', 'agua', 'flor', 'lampara', 'cama', 'mesa', 'silla', 'alfombra', 'cerca', 'paleta', 'arcoiris'];
const PLANO = `Diseñas construcciones y esculturas de cubos (voxeles) para un juego infantil. Te dicen QUÉ quiere una niña y CÓMO lo quiere, y respondes con cajas rectangulares que, juntas, se reconozcan a primera vista desde el frente.
Lo más importante: que salga EXACTAMENTE lo que pidió. Cada detalle de "cómo" (color, tamaño, número de pisos, partes, tema) tiene que verse claramente desde el frente. Un color pedido es el color principal.
Espacio: x de 0 a 18 (izquierda a derecha), y de 0 a 15 (y=0 es el piso, hacia arriba), z de 0 a 12 (z=12 es el FRENTE, el lado que ve la niña). Normal: unos 9 a 13 de ancho. Grande o gigante: usa casi todo el espacio, 17 a 19 de ancho y 13 a 16 de alto.
Cada caja es un texto con 7 datos separados por espacios: material x y z ancho alto fondo. (x, y, z) es la esquina menor; ancho va en x, alto en y, fondo en z. Las cajas posteriores tapan a las anteriores; "aire" borra (sirve para puertas y para vaciar por dentro).
Materiales: ${CC.join(', ')}. (tejas = techo rojo; cerezo = hojas rosas; lampara, cama, mesa, silla, flor y alfombra son objetos de un cubo que se apoyan sobre algo.)
Reglas: entre 12 y 55 cajas; todo conectado y apoyado en el piso; simétrico si la cosa lo es; exagera los rasgos que la hacen reconocible.
Animales y personajes miran hacia el frente (z mayor): cabeza grande al frente, dos ojos hechos con cubos blanco y azul en la cara delantera de la cabeza, patas, orejas, cola atrás, brazos. Colores alegres y realistas, salvo que ella pida otros. Vehículos se ven de lado (a lo largo de x), con ruedas y ventanas de vidrio.
Edificios (casa, castillo, escuela, tienda): paredes, luego una caja de aire por dentro en cada piso (cada piso mide 4 de alto), techo con forma (a dos aguas en escalones, pirámide, torres con punta o terraza), puerta de aire de 2 de ancho y 3 de alto en el frente a ras del piso, ventanas de vidrio en el frente de cada piso, y algún mueble. Deben poder entrar caminando. Inventa una forma distinta cada vez: torres, balcón, chimenea, porche, jardín con flores y cerca, alberca de agua, techo de otro color, ala lateral. Nunca una simple caja con techo.
Ejemplo, qué: perro → {"cajas":["cafe 4 0 1 1 3 1","cafe 8 0 1 1 3 1","cafe 4 0 5 1 3 1","cafe 8 0 5 1 3 1","cafe 4 3 1 5 3 5","blanco 5 3 5 3 2 1","cafe 6 6 0 1 3 1","cafe 3 6 4 7 5 4","madera 2 6 5 1 4 2","madera 10 6 5 1 4 2","blanco 5 6 8 3 2 1","gris 6 7 8 1 1 1","blanco 4 9 7 1 1 1","blanco 8 9 7 1 1 1","azul 4 8 7 1 1 1","azul 8 8 7 1 1 1","rosa 6 5 8 1 1 1"]}
Ejemplo, qué: casa, cómo: rosa de dos pisos con jardín → {"cajas":["rosa 3 0 1 11 8 8","aire 4 0 2 9 4 6","aire 4 5 2 9 3 6","madera 4 4 2 9 1 6","blanco 3 4 9 11 1 2","cerca 3 5 10 11 1 1","aire 8 0 8 2 3 1","vidrio 5 1 8 2 2 1","vidrio 11 1 8 2 2 1","vidrio 5 5 8 2 2 1","aire 8 5 8 2 2 1","vidrio 11 5 8 2 2 1","morado 2 8 0 13 1 10","morado 3 9 1 11 1 8","morado 4 10 2 9 1 6","morado 6 11 3 5 1 4","blanco 3 0 10 1 4 1","blanco 13 0 10 1 4 1","ladrillo 12 9 3 2 4 2","cama 5 5 3 1 1 1","mesa 11 0 3 1 1 1","lampara 5 0 3 1 1 1","flor 1 0 11 5 1 1","flor 12 0 11 5 1 1","cerca 0 0 12 7 1 1","cerca 11 0 12 7 1 1","madera 16 0 5 1 3 1","cerezo 15 3 4 3 3 3"]}`;
const EPLANO = { type: 'object', additionalProperties: false, required: ['cajas'], properties: { cajas: { type: 'array', items: { type: 'string' } } } };
/* de texto a cajas [material, x,y,z, ancho,alto,fondo], sin salirse del espacio */
const cajasDe = (t, max = CC.length) => { const l = (v, a, b) => Math.max(a, Math.min(b, Math.round(v) || 0));
  return (JSON.parse(t).cajas || []).slice(0, 80).map(q => { const p = String(q).trim().split(/[\s,]+/), n = p.slice(1).map(Number); if (n.length < 6 || n.some(v => !Number.isFinite(v))) return null; const x = l(n[0], 0, 18), y = l(n[1], 0, 16), z = l(n[2], 0, 13); return [CC.indexOf(p[0]), x, y, z, l(n[3], 1, 19 - x), l(n[4], 1, 17 - y), l(n[5], 1, 14 - z)]; }).filter(q => q && q[0] >= 0 && q[0] < max); };
const IDEA = ['', 'con otra forma y otros colores', 'mucho más grande y con más partes', 'de fantasía, con colores mágicos', 'chistosa y muy alegre'];
const pideP = (que, como, vez) => `qué: ${que}` + (como ? `\ncómo: ${como}` : '') + (vez ? `\nYa tiene una igual: hazla distinta, ${IDEA[vez % 5] || IDEA[1]}.` : '');
async function plano(env, reg, que, como, vez, viejo, u) {
  const k = 'v2|' + (viejo ? 'a|' : '') + que + '|' + como + '|' + vez, ya = await reg.plan(k); if (ya) return JSON.parse(ya);
  if (!await reg.diseno(true)) return null;
  try {
    const r = await fetch((env.ANTHROPIC_URL || 'https://api.anthropic.com') + '/v1/messages', { method: 'POST', signal: AbortSignal.timeout(viejo ? 28000 : 50000), headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-sonnet-5-6', max_tokens: 6000, system: [{ type: 'text', text: PLANO, cache_control: { type: 'ephemeral' } }], output_config: { effort: 'low', format: { type: 'json_schema', schema: EPLANO } }, messages: [{ role: 'user', content: pideP(que, como, vez) }] }) });
    if (!r.ok) { console.error('plano', r.status, (await r.text()).slice(0, 300)); return null; } const m = await r.json(); u.output_tokens = (u.output_tokens || 0) + m.usage.output_tokens * 30; /* este modelo cuesta unas 30 veces mas por letra */
    const c = cajasDe(m.content.map(c => c.text || '').join(''), viejo ? 15 : CC.length);
    if (c.length < 3) return null; await reg.plan(k, JSON.stringify(c)); return c;
  } catch (e) { console.error('plano', String(e)); return null; }
}

async function habla(d, env, f, reg, emite, ctx, conVoz) {
  if (!env.ANTHROPIC_API_KEY) return emite({ error: 'sinclave' });
  if (typeof d.audio === 'string' && d.audio.length > MAX_AUDIO) return emite({ error: 'grande' });
  const q = d.quien === 1 ? 1 : 0, pv = f.empieza(q); let dijo = '';
  if (typeof d.audio === 'string' && d.audio) {
    if (!await reg.oir(d.audio.length * .75 / 32000)) return emite({ error: 'lleno' });
    dijo = String(await oye(env, d.audio)).trim().slice(0, 300);
    if (!dijo) return emite({ nada: true });
  }
  if (d.prueba && env.HUELLA_PRUEBA && d.cod && igual(await huella(d.cod), env.HUELLA_PRUEBA)) dijo = String(d.prueba);
  const prev = await pv; if (prev.lleno) return emite({ error: 'lleno' });
  const ev = { llegada: 'La niña acaba de entrar al mundo. Salúdala con cariño, muy corto, e invítala a algo.', platica: 'Terminó varias tareas. Hazle una pregunta sencilla y dile que apriete el botón de hablar para contestarte.' }[d.evento];
  if (!dijo && !ev) return emite({ nada: true });
  if (dijo) emite({ dijo });
  const estado = JSON.stringify(d.estado || {}).slice(0, 900);
  const turno = (dijo ? `La niña dijo: «${dijo}»` : `[Evento del juego] ${ev}`) + `\n[Estado del juego] ${estado}` + (await reg.diseno() ? '' : `\n[Hoy ya no puedes inventar construcciones nuevas. Si pide una que no esté aquí, ofrécele con alegría una de estas: ${SABE.slice(0, 60).join(', ')}]`) + (prev.gustos.length ? `\n[Lo que recuerdas de ella] ${prev.gustos.join('; ')}` : '');
  const res = await fetch((env.ANTHROPIC_URL || 'https://api.anthropic.com') + '/v1/messages', { method: 'POST', signal: AbortSignal.timeout(20000),
    headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 600, stream: true, thinking: { type: 'disabled' }, system: [{ type: 'text', text: sistema(HADAS[q]), cache_control: { type: 'ephemeral' } }],
      output_config: { effort: 'low', format: { type: 'json_schema', schema: ESQ } }, messages: [...prev.charla, { role: 'user', content: turno }] }) });
  if (!res.ok) { const t = await res.text(); console.error('claude', res.status, t.slice(0, 400)); return emite({ error: res.status === 401 || res.status === 403 ? 'clavemala' : /credit/i.test(t) ? 'saldo' : 'falla' }); }
  const decir = [], voces = [], u = {}; let malo = false, tx = '', n = 0;
  const dice = (l, t) => { const i = decir.length; decir.push({ i: l, t }); emite({ n: i, l, t }); if (!conVoz) return; const g = d.v >= 12 && GRAB.get(l + '|' + norma(t)); if (g) emite({ n: i, a: null, g }); else voces.push(voz(env, reg, l, t).then(a => emite({ n: i, a }))); };
  /* cada frase se revisa y se manda a hacer voz en cuanto Claude la termina */
  const RX = /\{\s*"idioma"\s*:\s*"(es|en)"\s*,\s*"texto"\s*:\s*("(?:[^"\\]|\\.)*")\s*\}/g;
  const revisa = () => { let m; RX.lastIndex = n; while (!malo && (m = RX.exec(tx))) { n = RX.lastIndex; const t = m[1] === 'es' ? s_(JSON.parse(m[2]), 170).replace(/(se dice)[,:]?( en inglés[,:]?)? [a-z]{2,12}[.!]*$/i, '$1') : s_(JSON.parse(m[2]), 170); if (!t || decir.length > 11) continue; if (MALO.test(t)) malo = true; else dice(m[1], t); } };
  let resto = ''; const de = new TextDecoder();
  for await (const c of res.body) {
    resto += de.decode(c, { stream: true }); const L = resto.split('\n'); resto = L.pop();
    for (const o of L) { if (!o.startsWith('data:')) continue; const e = JSON.parse(o.slice(5)); if (e.type === 'content_block_delta' && e.delta.text) { tx += e.delta.text; revisa(); } else if (e.type === 'message_start') Object.assign(u, e.message.usage); else if (e.type === 'message_delta' && e.usage) u.output_tokens = e.usage.output_tokens; }
  }
  let x; try { x = JSON.parse(tx); } catch { x = {}; }
  let sal = { en: s_(x.palabra_en, 24), es: s_(x.palabra_es, 24), accion: ACC.includes(x.accion) ? x.accion : 'ninguna', que: s_(x.que, 40).toLowerCase(), como: s_(x.como, 160).toLowerCase(), num: Math.max(1, Math.min(5, x.cantidad | 0)) }, aviso = s_(x.aviso, 200);
  if (malo || !decir.length || MALO.test(sal.en + ' ' + sal.es)) {
    FALLA.decir.forEach(p => dice(p.idioma, p.texto)); sal = { en: 'jump', es: 'saltar', accion: 'pedir_saltar', que: '', num: 3 };
    if (!aviso) aviso = 'El filtro cambió una respuesta de la hadita.';
  }
  if (sal.accion === 'construir' && MALO.test(sal.que + ' ' + sal.como)) sal.accion = 'ninguna';
  sal.que = sinA(sal.que);
  /* lo que pide con detalles se disena a su gusto; las casas sin detalles las inventa el juego, distintas cada vez; lo repetido sale en otra version */
  const nuevo = d.v >= 13; let disena = false, vez = 0;
  if (sal.accion === 'construir') {
    const rz = raiz(sal.que), ya = Math.max(0, d.hechas && d.hechas[rz] | 0), solo = sinA(sal.como).replace(/\b(muy|bien|mas|super|una?|y|la|el)\b/g, ' ').trim();
    const otra = /^(otr[oa]|diferente|distint[oa]|nuev[oa])s?$/.test(solo), tam = /^(grand\w*|gigante|enorme|grandot[ea])$/.test(solo) || !solo && /(grande|gigante|enorme|grandot[ea])$/.test(sal.que);
    if (!nuevo) disena = !SABE.includes(rz);
    else { sal.grande = tam; disena = !SABE.includes(rz) || rz === 'casita' && !!solo && !otra && !tam || rz !== 'casita' && (!!solo || tam || ya > 0); if (disena && (otra || ya) && (otra || !solo)) vez = 1 + ya % 4; if (otra) sal.como = ''; else if (tam) sal.como = 'muy grande'; }
    if (disena && !await reg.diseno()) disena = false;
    if (nuevo && disena) sal.disena = true;
  }
  emite({ ...sal, fin: decir.length });
  if (conVoz && disena) voces.push(plano(env, reg, sal.que, nuevo ? sinA(sal.como) : '', vez, !nuevo, u).then(c => emite({ plano: c, que: sal.que })));
  await Promise.all(voces);
  await f.termina(q, dijo || '(' + d.evento + ')', turno, { ...sal, decir }, MALO.test(x.recordar || '') ? '' : s_(x.recordar, 80), aviso, u);
}

import { DurableObject } from 'cloudflare:workers';
export class Familia extends DurableObject {
  constructor(c, e) { super(c, e); this.q = c.storage.sql;
    this.q.exec('CREATE TABLE IF NOT EXISTS charla(id INTEGER PRIMARY KEY, t INTEGER, quien INTEGER, nina TEXT, turno TEXT, hada TEXT, aviso TEXT)');
    this.q.exec('CREATE TABLE IF NOT EXISTS gustos(id INTEGER PRIMARY KEY, quien INTEGER, g TEXT, UNIQUE(quien,g))');
    this.q.exec('CREATE TABLE IF NOT EXISTS uso(d TEXT PRIMARY KEY, n INTEGER, ent INTEGER, sal INTEGER)');
    this.q.exec('DROP TABLE IF EXISTS voz'); this.q.exec('DROP TABLE IF EXISTS cupo');
    this.q.exec('CREATE TABLE IF NOT EXISTS dicho(k TEXT PRIMARY KEY, a BLOB, t INTEGER)');
    this.q.exec('CREATE TABLE IF NOT EXISTS gasto(d TEXT PRIMARY KEY, v REAL, o REAL, p INTEGER)'); }
  gas(d) { this.q.exec('INSERT OR IGNORE INTO gasto VALUES(?,0,0,0)', d); return this.q.exec('SELECT v,o,p FROM gasto WHERE d=?', d).one(); }
  voz(k, n) { const l = this.q.exec('SELECT a FROM dicho WHERE k=?', k).toArray(), d = this.hoy(); if (l.length) { this.q.exec('UPDATE dicho SET t=? WHERE k=?', Date.now(), k); return { a: l[0].a }; }
    const c = n * NEU.letra, g = this.gas(d); if (g.v + c > NEU.voz || g.v + g.o + c > NEU.total) return { cupo: false };
    this.q.exec('UPDATE gasto SET v=v+? WHERE d=?', c, d); return { cupo: true }; }
  /* el audio guardado se borra a los 14 dias de no usarse */
  guardaVoz(k, a) { const t = Date.now(); this.q.exec('INSERT OR REPLACE INTO dicho VALUES(?,?,?)', k, a, t); this.q.exec('DELETE FROM dicho WHERE t<?', t - 14 * 864e5); this.q.exec('DELETE FROM dicho WHERE k NOT IN (SELECT k FROM dicho ORDER BY t DESC LIMIT 3000)'); }
  oir(s) { const d = this.hoy(), c = s * NEU.segundo, g = this.gas(d); if (g.v + g.o + c > NEU.total) return false; this.q.exec('UPDATE gasto SET o=o+? WHERE d=?', c, d); return true; }
  diseno(usa) { const d = this.hoy(), g = this.gas(d); if (g.p >= MAX_DISENOS) return false; if (usa) this.q.exec('UPDATE gasto SET p=p+1 WHERE d=?', d); return true; }
  dias() { return this.q.exec('SELECT d,n,ent,sal FROM uso ORDER BY d DESC LIMIT 60').toArray().map(x => ({ d: x.d, n: x.n, usd: x.ent * 1.25e-7 + x.sal * 5e-7 })); }
  nube() { return this.q.exec('SELECT d,v,o,p FROM gasto ORDER BY d DESC LIMIT 60').toArray(); }
  gastado() { return +this.q.exec('SELECT v,o FROM gasto WHERE d LIKE ?', this.hoy().slice(0, 7) + '%').toArray().reduce((a, g) => a + Math.max(0, g.v + g.o - 10000) * 1.1e-5, 0).toFixed(3); }
  /* ---- registro de casas ---- */
  tablas() { this.q.exec('CREATE TABLE IF NOT EXISTS casa(id TEXT PRIMARY KEY, sala TEXT, t INTEGER)'); this.q.exec('CREATE TABLE IF NOT EXISTS red(ip TEXT PRIMARY KEY, id TEXT, t INTEGER)'); }
  nueva(n, a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789') { return [...crypto.getRandomValues(new Uint8Array(n))].map(b => a[b % a.length]).join(''); }
  entra(red, tok, papa, sala, lleno) { this.tablas(); const t = Date.now(), pon = id => this.q.exec('INSERT OR REPLACE INTO red VALUES(?,?,?)', red, id, t), ve = id => this.q.exec('SELECT * FROM casa WHERE id=?', id).toArray()[0], m = this.q.exec('SELECT id FROM red WHERE ip=?', red).toArray()[0];
    let c = null;
    if (papa) { c = ve(papa); if (!c) { c = { id: papa, sala: sala || papa.slice(0, 8).toUpperCase() }; this.q.exec('INSERT INTO casa VALUES(?,?,?)', c.id, c.sala, t); } if (!m) pon(papa); else if (m.id !== papa && ve(m.id) && ve(m.id).sala !== c.sala) { /* papa llega a casa: entra al mundo de las ninas y ahi se queda */ c.sala = ve(m.id).sala; this.q.exec('UPDATE casa SET sala=? WHERE id=?', c.sala, papa); } }
    else { c = tok && ve(tok) || m && ve(m.id);
      if (c && c.id.length !== 24) { const p = c; /* red del papa: mismo mundo, pero sin darle a nadie el codigo del papa */ c = this.q.exec('SELECT * FROM casa WHERE sala=? AND length(id)=24', p.sala).toArray()[0]; if (!c) { c = { id: this.nueva(24), sala: p.sala }; this.q.exec('INSERT INTO casa VALUES(?,?,?)', c.id, c.sala, t); } }
      if (!c) { if (this.q.exec("SELECT COUNT(*) n FROM casa WHERE length(id)>20 AND length(id)<30").one().n >= MAX_CASAS) return { error: 'casas' }; c = { id: this.nueva(24), sala: sala.length === 8 ? sala : this.nueva(8) }; this.q.exec('INSERT INTO casa VALUES(?,?,?)', c.id, c.sala, t); }
      if (!m || !ve(m.id)) pon(c.id); }
    if (lleno && sala === c.sala) { c.sala = this.nueva(8); this.q.exec('UPDATE casa SET sala=? WHERE id=?', c.sala, c.id); }
    this.q.exec('DELETE FROM red WHERE t<?', t - 90 * 864e5); return { ok: true, tok: c.id, sala: c.sala, papa: !!papa }; }
  casa(id) { this.tablas(); return this.q.exec('SELECT 1 FROM casa WHERE id=?', id).toArray().length > 0; }
  casas() { this.tablas(); return this.q.exec('SELECT id,t FROM casa WHERE length(id)=24 ORDER BY t').toArray(); }
  olvida() { this.tablas(); this.q.exec('DELETE FROM casa WHERE length(id)=24'); this.q.exec('DELETE FROM red'); return { ok: true }; }
  plan(k, v) { this.q.exec('CREATE TABLE IF NOT EXISTS plan(k TEXT PRIMARY KEY, v TEXT)'); if (v) return void this.q.exec('INSERT OR REPLACE INTO plan VALUES(?,?)', k, v); const l = this.q.exec('SELECT v FROM plan WHERE k=?', k).toArray(); return l.length ? l[0].v : null; }
  turno() { const d = this.hoy(); this.q.exec('INSERT INTO uso VALUES(?,1,0,0) ON CONFLICT(d) DO UPDATE SET n=n+1', d); return this.q.exec('SELECT n FROM uso WHERE d=?', d).one().n <= MAX_DIA; }
  hoy() { return new Date().toISOString().slice(0, 10); }
  empieza(q) { const d = this.hoy(); this.q.exec('INSERT INTO uso VALUES(?,1,0,0) ON CONFLICT(d) DO UPDATE SET n=n+1', d);
    if (this.q.exec('SELECT n FROM uso WHERE d=?', d).one().n > MAX_DIA) return { lleno: true };
    const l = this.q.exec('SELECT turno,hada FROM charla WHERE quien=? AND t>? ORDER BY id DESC LIMIT 6', q, Date.now() - 15 * 6e4).toArray().reverse();
    return { charla: l.flatMap(f => [{ role: 'user', content: f.turno.split('\n')[0] }, { role: 'assistant', content: f.hada }]), gustos: this.q.exec('SELECT g FROM gustos WHERE quien=? ORDER BY id DESC LIMIT 10', q).toArray().map(f => f.g) }; }
  termina(q, nina, turno, sal, gusto, aviso, u) { const t = Date.now();
    this.q.exec('INSERT INTO charla(t,quien,nina,turno,hada,aviso) VALUES(?,?,?,?,?,?)', t, q, nina, turno, sal.decir.map(p => p.t).join(' ') + (sal.accion !== 'ninguna' ? ` [hizo: ${sal.accion} ${sal.que}${sal.como ? ' (' + sal.como + ')' : ''}]` : ''), aviso);
    this.q.exec('DELETE FROM charla WHERE t<?', t - 14 * 864e5);
    if (gusto) { this.q.exec('INSERT OR IGNORE INTO gustos(quien,g) VALUES(?,?)', q, gusto); this.q.exec('DELETE FROM gustos WHERE quien=? AND id NOT IN (SELECT id FROM gustos WHERE quien=? ORDER BY id DESC LIMIT 20)', q, q); }
    this.q.exec('UPDATE uso SET ent=ent+?, sal=sal+? WHERE d=?', (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0), u.output_tokens || 0, this.hoy()); }
  registro() { const m = this.q.exec("SELECT COALESCE(SUM(n),0) n, COALESCE(SUM(ent),0) e, COALESCE(SUM(sal),0) s FROM uso WHERE d LIKE ?", this.hoy().slice(0, 7) + '%').one();
    return { l: this.q.exec('SELECT t,quien,nina,hada,aviso FROM charla ORDER BY id DESC LIMIT 200').toArray(), gustos: this.q.exec('SELECT quien,g FROM gustos ORDER BY id DESC').toArray(), mes: { n: m.n, usd: +(m.e * 1e-7 * 1.25 + m.s * 5e-7).toFixed(3) } }; }
  borrar() { this.q.exec('DELETE FROM charla'); this.q.exec('DELETE FROM gustos'); this.q.exec('DELETE FROM dicho'); return { ok: true }; }
}
