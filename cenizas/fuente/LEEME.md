# Pueblo de las Cenizas: cómo seguir el trabajo
- Código en esta carpeta (`cenizas/fuente/`). Lo que ve la gente está en `cenizas/` (juego.js, inicio.js, vista.js y los dibujos).
- Para armar el taller: copiar `*.js`, `datos.mjs`, `index.html` y `en/` a `/home/claude/demo/g16/`, y `pruebas/*` ahí mismo; copiar los archivos de `cenizas/` (sin `fuente/`) a `g16/out/`; `servidor/` a `demo/srv/`, `mapa/` a `demo/mapa/`, `piezas/` a `demo/kit/`, `arco.py` a `demo/s/`. Luego `npm i` (esbuild, three, playwright-core).
- `./pub.sh NN` compila la versión de pruebas (abre con `?dbg` y deja `window.G`). `./pub.sh NN "mensaje"` publica. `bash espera.sh` espera a que GitHub Pages termine. Después, `./pub.sh NN+1` para volver a pruebas.
- Todo texto nuevo va también en inglés: `en/t/11.txt`, una línea `=texto=>text`. Si falta alguno, no publica.
- No cambiar dibujos, modelos, sonidos ni .json ya publicados: usar un nombre nuevo, para que nadie los baje otra vez.
- Hechizos: datos en `hechizos*.js`/`combate.js`; dibujo en `poderes.js`, `efectos3d.js`, `figuras.js`; textos en `describe.js`; colores por elemento en `elementos.js`. Los monstruos en línea los lleva el servidor (`servidor/mundo.js`): si un poder los mueve, tiene que moverlos allá.
- Última versión publicada: v142 (la primera con poderes propios, controles apuntados y gráficos G2).
- Poderes propios (en prueba, solo en `cenizas/poderes.html`; en el juego publicado no aparecen hasta que él los apruebe): `vortice.js` (física y Vórtice), `propios.js` + `propios-datos.js` (8 ataques por vocación), `apoyos.js` + `apoyos-datos.js` (5 apoyos por vocación, golpes normales y `AP`: lo que cambian en las cuentas), `holo.js` (dobles de luz del jugador). Barra de 5 + 5 con `VOR5`: roja 1-5, verde Shift+1-5, F cambia, Z y X runas. Se compila con `hazv.sh false` (pone `__VORT__`). Falta para llevarlos al juego: equilibrar, que el servidor mueva a los monstruos, que los demás jugadores vean los apoyos y pasar los hechizos ya aprendidos a los nuevos. Pruebas: `pruebas/poder-*.mjs`. Papeles: `escalones.js` (básico, truco, control, fuerte y supremo; esperas, daño por papel `KF` y por vocación `KV`, que salen de `dps.mjs`; cada hueco de la barra roja acepta solo su papel; los básicos acortan el supremo).

## Muestra hecha para 3D (`/cenizas-valle/`, 27 dic)
Página aparte; no comparte nada con el juego publicado. Fuente en `fuente/valle/`. Orden: `texturas.py` (texturas propias) → `mundo.py` (terreno, cueva y dónde va cada cosa) → `hornea.py 64` (luz, ~10 min) → `empaca.py` → `pub.sh N [false]`. Las casas salen de `piezas3d.pkl`, que se vuelve a sacar con `valle/piezas/saca3d.py`. Necesita también los modelos .glb de `cenizas-valle/`. `valle3.js` = mundo y materiales; `main.js` = pelea, aventura y cámara. Los efectos se calculan con el suelo en cero y se suben a la altura del terreno al dibujar (`ZS`, `sube/baja`). `bot.mjs 0|1` juega la aventura completa.

## Apuntar sin objetivo fijo (27 dic, solo con VOR5)
- `ph0` es el boton grande: el basico. `patk` queda oculto. Mantener = `manten(f)`; toque = `basico()`; arrastrar = `MIRA` y sale al soltar.
- `mira.js`: `elige` (el enemigo señalado; a los demas los ignora), `rapido` (toque sin apuntar), `vacio` (blanco sin nadie, `falso:1`), `dibuja2` (rango, camino, abanico; dibujos 42-44 de `fx.js`).
- `obj` ya no fija ni ataca solo: `foco` recuerda 4,5 s al ultimo golpeado para criaturas, combos y musica.
- Los apoyos del golpe normal salen del basico: `K.toco` -> `AP.tras`.
- Pruebas: `apu.mjs VOCES 0,1` (toques y raton de verdad), `dps.mjs`, `pant.mjs` (pantallas).
## Graficos G2 (solo con VOR5; `?g=0` muestra los de antes)
- `mat.js` personajes, `main.js` RELIEVE y color final, `mundo.js` ciudades y campo.
- Personajes, NPC y monstruos (G2): `col_X.webp` es el color con el detalle original y `nor_X.webp` el relieve (R,G normales; B rincones y filos). Salen de `relieve/relieve.py` y `relieve/color.py` a partir del modelo en alta. `pincel()` de `main.js` los carga juntos; las monturas `m_*` siguen con `pin_`. Mirar todos lado a lado: `mesa.mjs`.
- Armas y objetos (G2, `armas.js`): `caja/hoja/cil/bola` ponen bordes y el atributo `dt` (posicion y material: 1 metal, 2 madera, 3 cuero, 4 hueso, 5 brilla) que `mat.js` usa para vetas y rayones. Las siete armas de heroe se redefinen en el `Object.assign(ARMAS,...)`. Monturas: usan `col_/nor_` del animal base; el dragon tiene los suyos.
- Ciudades y campo: `mundo.js` usa el mismo `RELIEVE` de `main.js`. Pendiente al pasar a oficial: volver a sacar las fotos quietas `cara_*` y `mon_*`.
- Camara y suelo: el suelo se dibuja con la camara exacta (redondear a pixeles hacia latir la nitidez al caminar). `ritmo()` en `main.js` da pasos parejos aunque el reloj del telefono tiemble. Medir con `tem.mjs` + `tem.py`.
- El relieve se calcula una sola vez por pedazo: `relieva()` en el pueblo y al componer en `mundo.js`.
- Carga del mundo: `adelanta()` baja lo de alrededor antes de llegar, el margen crece hacia donde caminas, y si falta una pieza el pedazo sale con lo que hay (`c.pro`) y se completa con fundido. Medir huecos con internet lento: `entra.mjs pagina espera_ms KB/s velocidad`.
- Carga con el juego corriendo: `real.mjs espera KB/s cpu viaje|pie segundos` (con `LENTA=1` camina a paso de 60 cuadros). `fila()` en `tiras.js`: lo del suelo (`alto`) sube antes que la gente; `calma()` hace esperar a vecinos y monstruos mientras `MU.faltan()`. `fondo()` en `mundo.js` pinta el color del suelo donde falta un pedazo (colores en COLS, sacados de los `s_*.bin`), asi nunca sale negro.

## Luz bajo tierra (página de prueba)
`cv`/`cw` (uniforms en `U`, usados en `tono()`): afuera la luz de fondo es la luna; en criptas, alcantarillas y cuevas cada tipo tiene su color en `LUZC` (main.js, `luzCueva()`), y el vacío queda negro. Prueba: `pruebas/cue_.mjs TAG QUERY 'nombre,x,y;…'`.

## v142: los poderes propios ya son los del juego
- `pub.sh` y `en/hace.mjs` compilan con `__VORT__=true`; `servidor/arma.sh` tambien. `__DEMO__` queda solo para `hazv.sh` (monstruos y vida de la vieja pagina de prueba). `poderes.html` ahora manda al juego.
- Niveles en `escalones.js` (`NIV`): 1, 4, 6, 9, 14, 18, 22, 28, 38, 50 (supremo), 75, 110, 150. Se conservan luz, buscar y correr (`UTIL`).
- Equilibrio: `KN` (reglas.js) y `JEFE` (escalones.js) salen de `calv.mjs`, que compara con el ritmo del juego de antes (`ref6.json`) usando lo que cada poder pega de verdad (`poderes-ef.json`, medido con `ef.mjs`/`efa.mjs`; jefes con `efj.mjs`). Contra jugadores: `tunpkv.mjs` + `duelov.mjs` -> tablas de `pk.js`.
- Cuentas de antes: `reglas.js` (`h.pv`) y `servidor/mundo.js` (`propiosH`) dan gratis los de su nivel, devuelven puntos del arbol y conservan runas. Prueba: `migra2.mjs`.
- En linea: los golpes viajan juntos cada 90 ms (`{t:'d',l:[[id,d]]}`); `RIV` (combate.js) son los jugadores a los que alcanzan tus poderes. Prueba con dos jugadores: `v142.mjs`. El servidor pide `e:2`.
- Cuentas nuevas: `novato.mjs`. Pantallas: `pan142.mjs [en]`. Graficos ligeros: Ajustes, Graficos (`cenizas-graf`).
- v143: `nueva()` traia `pv:1` y al mezclarse con las cuentas guardadas las daba por hechas: no recibian los poderes. Ahora `pv:2` se pone solo en `propiosH`. Nunca poner banderas de cambio de version en `nueva()`. Prueba: `paso143.mjs` (v141 -> v142 -> nuevo, con el mismo guardado). Premio diario: espera la respuesta del servidor (`dia143.mjs`).
- v144: `mini.py` hace `mini1_Z.bin` (copia 1/6 de cada pieza de pueblo, criptas, bosque, puerto y alcantarillas); `minis()`/`ponMi` en main.js la dibujan mientras llega la grande. Si se rehace una pieza hay que volver a correrlo y cambiar el numero. `abre()` en tiras.js abre y corta los dibujos en otro hilo. Prueba: `mini_t.mjs [demora ms]`.

## v146: el básico va aparte
- `escalones.js`: hueco 12 (`BAS`) = básico (botón rojo grande `#ph12`, Espacio, clic). Huecos 0–4 = Rápida, Truco, Control, Fuerte, Supremo; `hueco1(H)` dice cuál le toca. `RAP` = las seis rápidas (nivel 4); el truco se aprende en el 14.
- El básico pega cerca de la mitad (`KF[1]`), con un piso en niveles bajos (`reglas.js`) para que no baje al subir. Verlo con `basn.mjs`.
- Migración: `h.pv=2` local y `E.pv=3` en el servidor (nunca en `nueva()`). Prueba: `srv/paso146.mjs`, `bas146.mjs`.

## v147: cuatro opciones por espacio (mago listo; faltan las otras cinco)
- Datos en `mago-datos.js` (`MAG2`, iconos `DM2`), efectos en `mago.js` (`mago2`, se mezcla en `propios.js`). `nue:1` = se compra con el maestro y nunca se regala. `GRATIS` (`escalones.js`) = la primera de cada espacio: precio 0 y llega sola (`regala()` en `combate.js`).
- Para otra vocacion: copiar ese par de archivos, poner los ids en las listas de `escalones.js` (papel, `RAP`, `CDX`) y en `en/igual.txt`, y los textos en `en/t`.
- Banderas nuevas de un poder: `libre` (se lanza sin nadie cerca), `huye` (sin apuntar, se aleja). `e.len` = monstruo en camara lenta. Buff `mentea` = la habilidad sale dos veces.
- Medir: `ef.mjs 2 id,id` (daño real, pagina de `hazv.sh`) -> `poderes-ef.json`; `opm.mjs` compara cada opcion con la de siempre (60 = igual); `calv.mjs` y `tunpkv.mjs` ahora cuentan una sola habilidad por espacio, como en el juego.
- Ver: `Z=1.9 node vermago.mjs id:t1,t2,t3`. Pruebas: `mago147.mjs`, `red147.mjs` (dos jugadores), `srv/ap147.mjs`.

## v148: cuadros perdidos y pantalla bajita
- El contador de cuadros promedia medio segundo: un cuadro perdido de vez en cuando se siente al caminar y aun asi marca 60. `cuida()` (main.js) los cuenta cada 10 s; si son muchos baja el detalle de los cuerpos un escalon (`SSL`), y si no ayuda lo devuelve. Avisa en /avisos con `ayuda 1` o `ayuda 0`.
- `MAS`/`rm`: mascara de 1/16 que dice donde hay cuerpos. El contorno se busca solo ahi (2 a 8 % de la pantalla). El cuadro final es identico (`masc.mjs`).
- `hierve.mjs` + `hierve.py`: miden si el suelo tiembla al caminar. Dio 2 a 6 %: el suelo no era la causa. Leerlo con cuatro muestras no cambio casi nada y se quito.
- `corto.mjs`: ningun boton encima de otro, de 296 a 844 de alto. `cuida.mjs`: la prueba del bajar y devolver detalle.

## v149: Medir mi aparato
- Ajustes, Gráficos, "Medir mi aparato" (`mide.js`): apaga una parte del dibujo a la vez y da los milisegundos de cada una (leyendo un punto para esperar a la gráfica) y los cuadros perdidos caminando. Llega a /avisos como `medida ...`: su suelo, cu cuerpos, co contorno y luces, ef efectos, js preparar. En perdidos: 0 todo, 1 sin letreros, 2 sin botones, 3 sin cuerpos, 4 sin suelo, 5 menos nitidez, 6 nada, 7 todo otra vez. Prueba: `medir.mjs`.

## v150: menos trabajo para la gráfica del teléfono
- Medido en un iPhone a 120: suelo 1.8, cuerpos 2.7, contorno 2.2, efectos 1.8 ms; 205 a 318 cuadros perdidos cada 10 s.
- `m.visible=undefined` para three es visible: los pedazos sin cargar se dibujaban en negro (los cuadros negros al entrar a la ciudad). `visible` siempre con false de verdad.
- `huesos()`: las texturas de huesos se suben juntas antes de abrir el dibujo de cuerpos; subirlas en medio parte el dibujo en pedazos en los teléfonos.
- `tapado()` y `veo`: la tierra de relleno y la zona vecina (suelo y segunda pasada de cuerpos) solo se dibujan si se ven. `clearDepth` antes de los efectos pasa al inicio.
- `igualq.mjs`: el cuadro con atajos es idéntico al completo. `llam.mjs`: órdenes a la gráfica por pasada.

## v151: caballero con sus 13 habilidades
- `cab-datos.js` (`CAB2`, iconos `DC2`) y `cab.js` (`cab2`). `NUEV` en `propios-datos.js` junta las nuevas de cada vocacion: para la siguiente basta agregar su lista ahi.
- Golpe cargado: `H.carga`; `cargaIni/cargaFin` en `combate.js` cuentan desde que aprietas (`T_CG`), y el poder recibe `cg` de 0 a 1.
- Defensas: `golpese`, `cargac` (para lo que venga de frente), `avatarh`, `bastionu` (no baja de 1 de vida y guarda lo recibido en `p.inm`), `duelohn` (`e.due` = le pegas 35 % mas).
- Arreglado: desde la v142 el heroe no podia morir (linea de la pagina de prueba que quedo dentro).
- Pruebas: `cab151.mjs`, `red151.mjs`, `srv/ap151.mjs`, `node opm.mjs 0`, `VOC=0 node vermago.mjs id:t1,t2`.

## v152: las 52 habilidades que faltaban y la página de prueba
- Paladín `pal*.js`, druida `dru*.js`, invocador `inv*.js`, monje `mon*.js`; `util-hab.js` = lo que comparten (`dura`, `mueve`, `agarra`, `sujeta`...). Con mago y caballero, las seis tienen 13 nuevas.
- Enganches: `apoyos.js` (oso, dragón, campana en `AP.tras`; espinas en `AP.golpeo`), `combate.js` (`borraEn` en `lanza`, `criaQuita`, `recarga`, `sinEspera`, `rompe`; `BICHO` baja oso/lobo/dragón al poner la habilidad en la barra).
- Los que pegan muchas veces reparten: con un solo enemigo cada golpe baja, para que no superen a los demás contra jefes.
- `poderes.html` sale de `index.html` con `gen-poderes.py` + `gen-poderes.js` (lo llama `hazv.sh`; `bash hazv.sh false` antes de publicar). En esa página (`__DEMO__`) se sabe todo, no se muere y las esperas son cortas. El juego normal no lleva nada de eso.
- Pruebas: `VOC=n node hab152.mjs` (todas, con enemigos y al vacío), `VOC=n node hab152b.mjs` (que hagan lo que dice el libro), `VOC=n node red152.mjs` (otro jugador las ve), `srv/ap152.mjs n` (comprarlas), `node opm.mjs n`, `node pr152.mjs`.

## v154: el Renacido (séptima vocación, solo en la página de prueba)
- `con7.js`: `CON7` es verdadero solo con `__DEMO__` (o `globalThis.VOC7` en pruebas y simuladores). El juego oficial sigue con seis. Cuando esté completo (mujer, maestro, equipo, servidor, reglas de la nube, pantalla de inicio) se quita ese interruptor.
- `ren-datos.js` (el cuarto número de cada fila es el % de vida que cuesta), `ren.js` (dibujo y golpes), `sangre.js` (costo, deuda, robo con tope, al borde, cadáveres). `H.sang` = costo en %.
- Figuras nuevas en `figuras.js`: ataud, fauce, corazon, ola, luna.
- Equilibrio: `node ren7.mjs [vueltas]` lo compara con el promedio de las otras seis; `node ren8.mjs` comprueba la sangre en la página; `VOC=6 node hab152.mjs ids`.

## Salon de los Heroes (v168)
- Ocupa el lugar de dos casas del sur (CASAS[5]; la 6 quedo vacia para no mover los numeros). Se dibuja con `salon/haz.py` (arma salon.py desde sur.py + pieza.py), y `salon/empaca.py` saca los pedazos: calle `t50_i.bin`, interior `t51_i.bin` y `salon-datos.js`. Luego `mapa.py` (mapa0b.webp) y `mini.py` (mini2_0.bin).
- La base de la calle es lo YA publicado (t9_*), no los crudos: la muralla del oeste se agrego despues y los crudos no la tienen.
- Maestros y estatuas usan los cuerpos nuevos. Parado frente a una estatua manda la estatua, aunque el maestro este mas cerca (`vecinos` en main.js).

## Mundo nuevo (v170): silueta, maravillas y diez cuevas
- El juego usa `m/mundo2.png`, `abajo2.png`, `mundo2.json`, `piezas2.json`, `mapaM2.webp` y `mapaB2.webp`. Los de antes siguen ahi para quien tenga la pagina vieja abierta.
- No se regenero con gen.mjs: `mapa/todo2.sh` parte de lo publicado en v169 (commit 6ed710e), redibuja diez pisos en su misma casilla (`cuevas10.mjs`, `rehace.mjs`), mueve cada isla entera y cambia la costa del centro (`traslada.py`), pasa las coordenadas fijas (`muda_datos.py`), pone una maravilla por ciudad (`colocam.py`, piezas `hi_*` de `piezas/hitos.py`) y empaca. OJO: muda_datos.py vuelve a escribir mis-*.js, asaltos-datos.js, historia-datos.js, etapas.js y datos.mjs desde v169; si se tocaron despues, no correrlo.
- Tras cambiar el mapa: vaciar FAN y ROC en fantasmas.js, compilar, `node maleza.mjs`, compilar, `node gen-econ.mjs` (tabla del servidor). Pruebas: w3 (cuevas), w4 (todo se alcanza), w5 (jugador de antes), srv/paso170 (casas).
- Lo guardado se pasa con `traslado.js` (`muda`, `mudaCasa`), en cliente y servidor. `mv` de cada ciudad guarda cuanto se movio: el sorteo de casas en alquiler lo usa para que sean las mismas. El servidor exige `mp:2` en el saludo.

## Vida en el campo (v172)
- `mapa/todo3.sh` parte de lo publicado en v171 (`sacaw.py 2` y copiar ter2/reg2/fl2/b/g2 a /tmp/w3) y agrega: 5 cuevas a mano al final de CUE/PIS (`nuevas.mjs`, indices 166-170 y 303-307), caminos a las tierras nuevas, 23 hallazgos y el puente roto (`campo.py`). Escribe mundo3/abajo3/piezas3.
- Hallazgos: `hallazgos.js` (textos, NO cambiar el orden: el numero es lo que se guarda en pag[2]) y `hallazgos-sitios.js` (lugares, lo escribe campo.py). Se descubren al llegar; con cuenta lo cobra el servidor (`pg` con `h`).
- `niveles.js`: las cuevas desde la 166 traen su nivel puesto y no mueven el de las demas.
- Dibujos nuevos: `piezas/campo.py` (en_*).
- Pruebas: `h1.mjs` (se descubren todos), `h2.mjs` (ciclopedia en celular), `h3.mjs` (cuevas nuevas se recorren).

## Bajar y subir sin corte (v173)
- `bajada.js`: el ultimo cuadro se copia a una textura y se abre en circulo desde la puerta mientras lo de abajo ya se mueve. Las puertas con `d` (1 baja, -1 sube) usan `cruzaB`; barcos, muerte y viajes siguen con `viaja`.
- `mundo.js` `asoma`: al acercarse baja lo del otro lado y dibuja un pedazo en la boca de la cueva. `recicla` guarda los pedazos en vez de tirarlos.
- Caminar contra la entrada basta (`empuja`), menos si el nivel sale en rojo.
- Pruebas: `b1.mjs` (cuadro por cuadro, con reloj de mentira `reloj.mjs`), `c1.mjs` (chat en pantallas bajitas), `v1.mjs` (la vida del monstruo nunca se esconde).

## Los secretos de las ciudades (v174)
- 45 (tres por ciudad). `secretos.js` = datos y formulas (NO cambiar los `id`: es lo que se guarda en E.qs; 1 resuelto, 2 llave tomada o jefe vencido); `secretos-sitios.js` = lugares, lo escribe `sitios-q.mjs`; `secreto.js` = lo que ve el jugador. Con cuenta manda el servidor (accion `qs` en econ.js; la bandera del jefe la pone `vence`).
- Tipos: cofre, llave, jefe, pregunta, palancas (el orden vive en la conexion), ofrenda. No salen en el mapa: las pistas estan en el libro de rumores (`q_atril`) de cada plaza.
- Piezas dibujadas: `piezas/secre.py` (q_*), van en piezas4.json. 15 objetos unicos u_* con icono en obj3.webp (`icogen2.mjs 3`).
- Pruebas: `q1.mjs` (los 45 de punta a punta, tambien con `en`), `q2.mjs` (fotos), `q3.mjs` (ventana en tres tamanos), servidor `secretos-p.mjs` y `secretos-u.js`.

## Cuentos a medias (v176)
- 10 historias de varios pasos. `cuentos.js` = datos (NO cambiar ids ni el orden de los pasos); `cuentos-sitios.js` = lugares, lo escribe `sitios-c.mjs`; `cuento.js` = lo que ve el jugador. Estado E.hs[id] = [paso que sigue, bando, jefe vencido]; 99 = terminado. Accion del servidor: `cue`.
- La primera pista es la hoja arrancada del libro de rumores. Pasos con `si` solo existen para quien eligio ese bando.
- Pruebas: `k1.mjs` (las 10 por los dos finales, tambien con `en`), servidor `cuentos-u.js`.
- OJO: las claves de logros y los nombres de acciones no pueden repetirse (paso en v174: q1-q3).

## Tierras nuevas (v177): el agua baja del 62 % al 34 %
- El juego usa `m/mundo4.png/json`, `abajo4.png`, `piezas5.json`, `mapaM4.webp`, `mapaB4.webp`. Lo viejo no se movio: ninguna ciudad, cueva, casa ni lugar guardado cambia.
- `mapa/todo4.sh`: parte de mundo3/abajo3 en crudo en /tmp/w4 (ter, reg, fl, b, g.json), corre `tierras.py` (costas, biomas, puentes, muelles, caminos, lugares, cuevas 171-203, hallazgos), `pasa4.py` (biomas y regiones a datos.mjs), `rehace.mjs` con `nuevas4.mjs` (excava los pisos 308-377), empaca y dibuja el mapa. Luego vaciar fantasmas.js, compilar, `maleza.mjs`, compilar, `gen-econ.mjs`.
- `tierras_datos.py`: zonas, biomas, puentes y muelles. El orden de ZON es el numero de region: agregar solo al final.
- Hallazgos: ya son 30; en pag[2] cabe uno mas como mucho (31 bits).
- Piezas: `piezas/tierra.py` (cerezo, bambu, coral, setag, baobab, crig, florsil, florg, termita). Monstruos nuevos en vida.js.

## v179: las cinco historias grandes, gente en las tierras nuevas y cuevas nuevas con vida
- **Error grave que venia de v177:** `sitios()` en vida.js trataba todo lo de abajo con y>620 como la Senda, y las 33 cuevas nuevas salian sin monstruos ni jefes. Ahora se pregunta por `p.ave`. `node vivas.mjs` revisa los pisos uno por uno; correrlo siempre que se toque el mapa de abajo.
- `grandes.js`: cinco historias que se suman al final de CTO (misma accion `cue`, mismo guardado `E.hs`). Clases nuevas: `caza` (K, N), `varj` (varios jefes, J=[cueva,piso]) y `placas` (tres losas en menos de VENT segundos). El tercer numero guardado es el avance: ver `listoC` y `avanzaC` en cuentos.js, que usan el juego y el servidor.
- Losas: `cue` con `l`. Cuentan las de todo el grupo que este en ese piso (`j.g.pla`), aunque quien ayude no lleve la historia. El servidor avisa con `pl`.
- `sitios-c.mjs` ya no mueve lo que tenia sitio: solo calcula lo que falta. Tambien escribe GSIT, los sitios de `gente-nueva.js` (11 personas).
- `JGRU` en vida.js: cuevas con jefe para grupo (180 y 200). `node jefesg.mjs` los simula solo y entre tres.
- Piezas unicas nuevas u_sello, u_huellas, u_latido, u_otro, u_vertebra: `node icogen2.mjs 4` hace obj4.webp.
- Cuidado: una clave de codigo que tambien sea una palabra del diccionario ('jefes') se traduce en la version en ingles y rompe la comparacion.
- Pruebas: `k1.mjs [en]`, `servidor/cuentos-u.js`, `servidor/grandes-p.mjs`.

## v180: tres cuentos mas para niveles 30 a 65
- `MEDIAS` en grandes.js: naufrago (Palmar Hundido), baobab (Llanura de los Baobabs) y sopa (Bosque de los Sombreros). Son cuentos normales (sin `g`), con la clase `caza`. Ya son 13 cuentos; el logro ct2 pide 10.

## v181: runas de apoyo, equipo del 1 al 20, joyas de tienda y Renacido
- **Runas:** ahora son ocho (`VIVAS` en runas.js), sin nivel de magia y con efecto que crece solo con el nivel del heroe. Las 25 de antes estan en `VIEJAS`: conservan nombre e icono, y al entrar (`cambiaRu`) o al llegar a una mochila (`suma`) se vuelven oro a su precio. No borrar `VIEJAS`: puede quedar alguna en puestos del mercado o casas.
- **Equipo del 1 al 20:** `nov:1` en EQ = ya no se vende, pero sigue cayendo. Queda un solo juego de nivel 8 entre lo de nacer y lo del centinela (20).
- **Joyas:** `am_t1..5` y `an_t1..5` (campo `joy`), niveles 45, 90, 150, 230 y 340, en todas las ciudades. Iconos: `node icogen2.mjs 5`.
- **Renacido:** suben Salto, Coagulo, Tiron, Estacas, Pacto, Terror, Explosion y Cosecha; `KNs` mas parejo entre 16 y 45; en pk.js su golpe a nivel 20 baja a .68 (duelos en 51 %).
- **Disfraz:** el barril no se veia desde los graficos nuevos (material sin escena); ahora usa matPJ.
- `node revisa.mjs voc|poder|tienda|salta|runas|version|bolsillo` mide todo. `node runas-v.mjs [en] [voc]` usa las ocho runas de verdad; `servidor/runas-p.mjs` prueba el cambio y las compras.

## v182: portada, logo e icono nuevos
- **Fondo:** `portada/escena2.py m=a|v e=1 s=40 o=/tmp/fi_a.png` (Blender: los siete heroes con sus modelos del juego y el Señor detras; `m=v` es la version parada). Saca tres pases: fondo, heroes con alfa y distancia. Luego `post2.py`, `datos.py fi` (puntos del fuego -> `portada-datos.js`) y `empaca.py fo` (webp).
- **Fuego vivo:** `portada.js` (WebGL): fondo + fuego de atras + heroes + fuego de magia + brasas. Baja solo la resolucion si va lento, se apaga al entrar a jugar y con "menos movimiento" se queda la imagen fija.
- **Interfaz:** estilos al final de `index.html` ("portada v182"); letra Grenze (`letra4/6.woff2`). `#inm.nuevo` = sin personaje, `#inm.invi` = invitado con personaje. `#lvo` = medallones de vocaciones (tocar uno cambia el lema).
- **Icono:** `portada/icono.py` (el rey de ceniza). `icono-48` para la pestaña, 180 para iPhone, 192/512 y `icono-mask` para Android en `juego.webmanifest`. Antes usaba por error el de otro juego.
