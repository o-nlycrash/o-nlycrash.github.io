# Prototipo 2D por capas Z (v1)

Carpeta independiente: no depende de ninguna otra del repo. Cuadricula de 32x32, pixel art nitido
(sin suavizado, escala entera) y proyeccion clasica de fachada + techo con pisos Z.

Abrir: `index.html` (necesita servidor, no sirve con `file://`). En GitHub Pages: `/z2d/`.

## Archivos

| Archivo | Para que sirve |
|---|---|
| `index.html` | Pagina, estilos y controles tactiles (D-pad, botones de piso, minimapa, panel DBG) |
| `js/tiles.js` | Atlas de tiles: dibuja los placeholders por codigo y, si hay spritesheet, lo usa |
| `js/world.js` | Carga del mapa JSON, pisos Z, enlaces (escaleras/huecos), puertas, A*, minimapa |
| `js/main.js` | Bucle, entrada (teclado / D-pad / tocar para caminar), render por capas, debug |
| `data/tileset.json` | Catalogo de tiles (id, nombre, tipo, solido, placeholder, color de minimapa) |
| `data/arenal_sector.json` | Mapa de muestra (piramide escalonada, calles, casas, tumba en Z -1) |
| `tools/gen_sample_map.py` | Genera el mapa de muestra (editable, mas facil que tocar el JSON) |
| `tools/otbm2json.py` | Convierte un `.otbm` al JSON del prototipo |
| `tools/mapping_ejemplo.json` | Plantilla de mapeo id-del-servidor -> tile (los ids son de ejemplo) |
| `tools/test_otbm2json.py` | Autotest del convertidor con un `.otbm` sintetico |

## Pisos y proyeccion

* `Z 0` = superficie, `+1, +2...` = pisos de arriba, `-1...` = subsuelo.
* Cada piso por encima del tuyo se dibuja desplazado 1 casilla arriba-izquierda por nivel
  (asi se ven las fachadas sur/este y los techos "vuelan" al noroeste). Los pisos por debajo
  (cuando estas en Z > 0) se desplazan abajo-derecha.
* Los pisos de arriba se ocultan (con fundido) cuando algo los cubre sobre ti: la casilla
  `(x+dz, y+dz, z+dz)` tiene suelo o techo. Asi desaparecen los techos al entrar a una casa o
  a la tumba. Boton del panel DBG: `AUTO / OCULTAR / MOSTRAR` (tecla `T`).
* En Z < 0 hay oscuridad con luz alrededor del jugador y de los braseros (`light` en el tileset).

## Formato del mapa (`data/*.json`)

```json
{
  "format": "z2d-map", "version": 1, "name": "...",
  "bounds": {"minX":0,"minY":0,"maxX":63,"maxY":47,"minZ":-1,"maxZ":4},
  "spawn": [32, 24, 0],
  "meta": {"floorNames": {"-1": "Tumba", "0": "Superficie"}},
  "tiles": [[x, y, z, [ids...], flags?], ...],
  "links": [{"from": [x,y,z], "to": [x,y,z]}, ...]
}
```

* `tiles`: pila de ids por casilla (el suelo se dibuja primero). `flags` es opcional.
* `links`: escaleras y huecos. Al **pisar** la casilla `from` apareces en `to` (que debe ser
  una casilla normal para no volver a dispararse). Los tiles de tipo `stairs_up/stairs_down` solo
  ponen el dibujo; el destino lo define el enlace.
* Puertas: un tile `door` es caminable; al entrar se abre (queda abierta).
* Caminable = tiene suelo caminable y ningun item `solid`. Cubre la vista de arriba = tiene `ground` o `roof`.

## Spritesheet definitivo (PNG 32x32, sin suavizado)

1. Abre el juego con `?dbg=1` y pulsa **Exportar atlas**: baja `atlas_z2d.png` con todos los placeholders
   en rejilla de 32x32. Sirve de plantilla: pinta encima, celda por celda, y guardalo en `data/`.
2. En `data/tileset.json` pon `"sheet": "mi_sheet.png"` (ruta relativa al tileset).
3. Cada tile toma su celda por su posicion en la lista (`columna = i % sheetCols`, `fila = i // sheetCols`)
   o por `"sprite": [columna, fila]`. `"sprite": null` fuerza el placeholder. Si la celda cae fuera del PNG
   o esta totalmente transparente (salvo `"allowEmpty": true`), ese tile usa su placeholder: puedes ir
   reemplazando tiles de a poco. Con otro tamano de celda usa `"sheetTileSize"` (se reescala sin suavizar).
4. La consola dice cuantos tiles salieron del PNG y cuales usan placeholder.

Los ids no cambian, asi que los mapas existentes siguen valiendo.

## Orden de dibujado

Por cada piso: 1) suelo de todas las casillas (+ linea de borde donde un suelo con `edge` linda con otro);
2) muros, puertas e items por filas de norte a sur, con el personaje justo despues de su fila (lo que esta
al sur lo tapa); 3) los pisos de arriba (techos, plantas altas) despues, desplazados y con fundido.
La camara se centra en el personaje y no sale del mapa; el zoom es entero (minimo 15x9 casillas visibles).

## Convertir un `.otbm`

```bash
# 1) ver que ids hay en una zona (coordenadas del .otbm, x1,y1,x2,y2 inclusivo)
python3 tools/otbm2json.py mapa.otbm --bbox 32300,32800,32400,32900 --list-ids

# 2) completar un mapeo (copia tools/mapping_ejemplo.json y pon tus ids reales)

# 3) convertir
python3 tools/otbm2json.py mapa.otbm -o data/sector.json \
    --bbox 32300,32800,32400,32900 --mapping mi_mapeo.json --spawn 32350,32850,7

# 4) probar
#   index.html?map=data/sector.json
```

* El origen se reubica al `--bbox` (el original queda en `meta.origin`).
* `--ground-z 7` (por defecto): el z 7 del `.otbm` pasa a Z 0; el z 6 a +1; el z 8 a -1.
* Lo que no esta en el mapeo se descarta y se lista al final (con cuantas veces aparece).
  `default_ground` rellena el suelo sin mapear; `"skip"` descarta un id a proposito.
* Escaleras y huecos: en el mapeo `{"tile": "stairs_up", "link": [dx,dy,dz]}` con `dz` +1 sube y -1 baja.
* Para movil conviene recortar con `--bbox` (unos pocos miles de casillas por piso).
* Autotest: `python3 tools/test_otbm2json.py`.

## Controles

* **Mover**: D-pad tactil (8 direcciones) o flechas del teclado.
* **Tocar para caminar**: toca una casilla del piso actual y el A* te lleva (toca una escalera para usarla).
* **Cambiar de piso (depuracion)**: botones ▲▼ o teclas `U` (subir) / `A` (bajar); te lleva a la casilla
  caminable mas cercana del otro piso. Las teclas se cambian en `CFG.keys` de `js/main.js`.
* **DBG**: boton o `F3`: FPS, X/Y/Z, piso actual, pisos dibujados, tiles/draws, zoom, ids del suelo, enlace.
  Con `?dbg=1` arranca abierto.
* **Pantalla completa**: boton ⛶ (intenta bloquear horizontal donde el navegador lo permite).
* El zoom es siempre un entero (se elige el mayor que deja ver al menos 15x9 casillas).


## Capa jugable (js/game.js)

* **Puertas**: bloquean mientras estan cerradas y se abren solas cuando el personaje o una criatura esta a 1 casilla
  (se cierran ~0,35 s despues de alejarse). Cambian el sprite y la colision. El pathfinding las trata como pasables.
* **Enlaces Z** (escaleras, huecos, entradas/salidas de la tumba): destino exacto, el destino nunca es otro enlace y
  el generador comprueba que desde todo el mapa se puede volver al spawn. `Z2D.debug.checkLinks()` lista destinos malos.
* **Criaturas** (7): Escarabajo y Momia en la tumba Z -1, Chacal afuera. Patrullan cerca de su casa, detectan al
  jugador en su piso dentro de su rango, lo persiguen con A* respetando muros, puertas y otras criaturas, atacan al
  llegar, vuelven a casa si se alejan demasiado o si el jugador cambia de piso, y reaparecen 12 s despues.
  Tipos, rangos y casas: `TYPES` y `SPAWNS` al inicio de `game.js`.
* **Target**: tocar una criatura la marca (borde rojo, flecha y barra de vida; nombre y HP en el HUD y en DBG).
  Segundo toque: se acerca y ataca. Espacio / F o el boton ⚔ atacan; Esc quita el target.
* **Combate**: cuerpo a cuerpo (cooldown 650 ms, sin MP, ataca solo al estar contiguo) y disparo basico a
  distancia <= 4 casillas (cooldown 1,1 s, 4 MP). Numeros flotantes de dano; si el jugador cae reaparece en el spawn.
  El disparo necesita linea de tiro: lo paran los muros, las puertas cerradas y el vacio (sin gastar MP ni cooldown; se
  acerca solo). Si una puerta se cierra con el disparo en vuelo, se pierde ('bloqueado'). Una criatura pegada a una puerta
  la mantiene abierta. El target se limpia al morir, al cambiar de piso, al alejarse >14 casillas, al morir el jugador o con Esc;
  al cambiar de piso tambien se pierden los disparos en vuelo.
* **HUD horizontal**: barras HP/MP a la derecha del D-pad, boton de ataque junto a los de piso; el centro queda libre.

### Sprites de criaturas (PNG) con fallback por codigo

La lista `creatures` de `data/tileset.json` define el arte de cada tipo (`escarabajo`, `momia`, `chacal`). Cada criatura tiene
**8 celdas de 32x32**: `s0 s1` (sur/frente), `n0 n1` (norte), `e0 e1` (este), `w0 w1` (oeste); 0 = quieto, 1 = paso.
Van en el mismo PNG (`sheet`), una fila por criatura, columnas 0..7, **debajo de las filas de tiles** (fila = filas de tiles + indice).
**Exportar atlas** ya baja la plantilla con ese orden (con el dibujo por codigo en cada celda para pintar encima).

* Una celda que falta (fuera del PNG o transparente) sigue dibujandose por codigo, celda por celda; `"sprites": {"s0": null}` fuerza el codigo.
* Si hay arte para este y no para oeste (o al reves) se usa el espejo. Mover una celda: `"sprites": {"s0": [col, fila]}`; `creaturesRow` cambia la fila inicial.
* Con `?dbg=1` la consola lista por criatura cuantas celdas salen de la hoja, espejo o codigo (y cuales); el panel DBG muestra
  `Sprites hoja/espejo/codigo`. El boton **Slots (JSON)** descarga `atlas_z2d_slots.json` con la celda (columna, fila) y el estado de cada tile y celda de criatura.

### Atlas Tibia (data/atlas_tibia.png)

`tileset.json` apunta a `atlas_tibia.png` (512x160, 16 columnas x 5 filas de 32x32): fila 0 = 16 tiles (arena, dunas, grietas, losas,
tablones, suelo de tumba, arenisca, ladrillo, jeroglificos, muro oscuro, ladrillo rojo, puerta cerrada/abierta, escalera arriba/abajo,
hueco), fila 1 = 15 props (palmera ... obelisco), filas 2-4 = escarabajo, momia, chacal (`s0 s1 n0 n1 e0 e1 w0 w1`).
Se genera con `python3 tools/fit_tibia_atlas.py` desde la hoja original `tools/src/REF56B6003.png` (1740x544, no multiplo de 32):
corta en 16x5 celdas iguales, quita el fondo claro de props/criaturas, reduce con vecino mas cercano (`--mode box` para suavizar;
`--debug` escribe una vista x4 con fondo magenta). Las puertas se recortan al arte y se estiran a 32x32.
Para volver al dibujo por codigo: `"sheet": null` en `tileset.json`.

### Biomas (data/biomas.json, data/atlas_biomas_tibia.png)

`python3 tools/slice_biomes.py [--mode box] [--trim 1] [--debug]` corta `tools/src/biomas_tibia.png` (16x12 celdas, 1152x864) a 32x32 con
vecino mas cercano y escribe `data/atlas_biomas_tibia.png` (512x544): filas 0-11 = la hoja de biomas (filas 0-5 tiles de bosque, pantano, cueva,
desierto, hielo, cripta; filas 6-11 criaturas, 2 por fila con 8 celdas: 0 frente, 1-2 espalda, 3-4 lado derecho, 6-7 lado izquierdo) y filas 12-16 =
copia de `data/atlas_tibia.png` (Ankrahmun), que **no se modifica** (solo se lee). Los fondos cosidos de escarabajo y oso se vuelven transparentes.

Activar un bioma (la jugabilidad no cambia, solo el dibujo, los nombres de criaturas y el minimapa):
* `?bioma=bosque|pantano|cueva|hielo|cripta` (alias: thais, venore, kazordoon, svargrond, edron/infierno). `?tileset=biomas` = bosque.
* Sin parametro, `?bioma=tibia`, `desierto` o `ankrahmun` = el atlas base `atlas_tibia.png` (por defecto).
* Boton **Bioma: ...** del panel DBG: recarga con el siguiente bioma, conservando posicion y `?dbg=1`.

`biomas.json` mapea, por bioma, el NOMBRE de cada tile del tileset base a `[columna, fila]` del atlas (`comun` + lo propio del bioma) y que aspecto
toma cada tipo de criatura (escarabajo = debil, chacal = medio de la superficie, momia = fuerte de la tumba) y con que nombre. Los aspectos estan en
`criaturas` (fila/col de la hoja, o `slots` explicitos; el golem solo tiene frente/espalda y el "lobo de hielo" son las celdas 11-15 de su fila).
Para cambiar una celda, edita solo ese JSON. Con `?dbg=1` la consola imprime `[z2d] bioma: ... tiles del PNG: 31/31 | celdas de criatura del PNG: 24/24 | placeholders: 0`.

Notas de ajuste: `slots` en `criaturas` admite `null` = sin arte en esa celda; en ese caso el atlas la espeja del lado contrario (este <-> oeste) y cuenta como
`espejo` (sigue siendo del PNG). Se usa en el troll (oeste espejado del este verde) y en el oso (este espejado del oeste). Los suelos de camino de la hoja
(`[3,0]` empedrado, `[2,0]` tierra con hierba, `[3,1]`/`[13,1]` tablones, `[1,2]` grieta, `[3,4]` nieve empedrada) no repiten sin costuras: no se usan como suelo base.

## Pasada de fidelidad (biomas)
- `tools/slice_biomes.py`: `PROP_KEYS` quita el suelo cosido de props sueltos (brasero, pilar, vagoneta, cristales, rocas, trineo, fogata, raices, juncos, tocon, barro, ataud...) para que se apoyen sobre el suelo real. Los props oscuros (huesos, altar, gargola, antorcha, pinchos) se dejan con su fondo porque al quitarlo pierden el cuerpo. `--no-keys` lo desactiva.
- `biomas.json`: `celdas` por criatura (override relativo de `s0..w1`), `mm` (colores de minimapa por bioma) y `pisos` (etiquetas de piso por bioma).
- Huecos de arte en la hoja (no se inventaron sprites): sin flechas de escalera tematicas (todos usan las de arenisca); lobo sin vista frontal (solo de espalda/costado); orco y momia sin vista de espalda; golem sin vistas laterales (usa su frente); lobo_hielo usa su costado para N/S; enano 3/4 en laterales; sin frames de caminar de frente en ninguna criatura; el desierto no tiene chacal en la hoja nueva; puertas de hielo/cueva usan el marco de madera [7,0]/[11,2].

## Regiones (multi-mapa)
- `data/regions/index.json` (generado por `tools/gen_regions.py`) lista las regiones: `ankrahmun` (por defecto, el mapa 80x64 de siempre en `data/arenal_sector.json`, intacto), `thais` (112x100, bioma bosque), `venore` (104x88, pantano) y `kazordoon` (96x80, cueva). Cada una trae `puntos` de salto, `criaturas` (casas), `pisos` (nombres) y, si hace falta, `sprites`/`mm` (celdas de la hoja de biomas, nunca arte nuevo).
- URLs: `?region=<id>` (+ `&lugar=<nombre>` o `&z=<piso>` para saltar directo; con `?dbg=1` ves region, tamano, Z y placeholders). `?bioma=` fuerza otro bioma sobre la region. Panel DBG: botones **Region** (siguiente region) y **Lugar** (siguiente punto de salto, con fundido).
- Pisos: Thais Z -1..2 (cueva orca + alcantarilla, castillo de 2 pisos), Venore Z -1..2 (cripta anegada bajo el pantano, casas de 2 pisos), Kazordoon Z -2..2 (ciudad Z 0, minas Z -1, sala profunda con cíclopes Z -2). Conexiones: escaleras, huecos (`hole_stairs` con escalera de vuelta) y un barco (Thais: muelle <-> islote).
- Regenerar: `python3 tools/gen_regions.py` (valida spawn, puntos, casas de criaturas, puertas y enlaces alcanzables, y ida y vuelta entre pisos).

## Mundo completo (region `tibia`, por defecto)
Un solo enlace: `index.html` abre el mundo entero, 2560x2048 casillas x 16 pisos (las dimensiones del mapa original; piso 7 = Z 0).
- Datos: `tools/gen_mundo.py` convierte los mapas de github.com/tibiamaps/tibia-map-data (map + path por piso) a `data/mundo/fNN.png`
  (1 byte por casilla: clase de color, caminable, escaleras/huecos) y `data/mundo/mundo.json` (enlaces entre pisos, ciudades, criaturas).
  Las escaleras salen de las casillas amarillas del minimapa emparejadas entre pisos contiguos (9.5k pares) y los huecos sin pareja (13.5k).
- Motor: `js/mundo.js` (MundoWorld) no guarda un objeto por casilla; resuelve el tile al vuelo con la misma interfaz que World.
  Estilo visual propio: celdas de `atlas_biomas_tibia.png` (`data/mundo/tiles.json`), sin tocar ningun atlas.
- Botones DBG: **Lugar** salta entre 14 ciudades; **Region** cambia a Ankrahmun/Thais/Venore/Kazordoon (mapas aparte). `?lugar=venore`, `?region=ankrahmun`.
- Los mapas son una replica de la geometria real; no hay arte nuevo (hierba, agua, rocas y muros salen de la hoja de biomas).

## Packs de arte (A/B/C/D) y region `demo`

Pipeline (no toca `atlas_tibia.png` ni `atlas_biomas_tibia.png`):

1. `python3 tools/slice_packs.py` -> `data/packs/manifest.json` + `data/packs/sprites/<pack>/<id>.png`. Campos: `id, pack, x,y,w,h, pivot, zLayer, walkable, blockProjectile, groundType, elevationDelta, animFrames` (+ categoria, light, bioma, vista, `TODO_ASSET`). Pack A/D con rectangulos manuales (piezas pegadas), B por rejilla 16x9, C por rejilla 6x11 (fondo blanco eliminado).
2. `python3 tools/build_pack_atlas.py` -> `data/atlas_packs.png` (copia de la hoja de biomas + celdas nuevas de 32x32) y `data/packs/tiles_packs.json` (tiles, autotile y criaturas). Pack C se rectifica de isometrico a cenital; faltan mascaras en algunos pares y se sintetizan por cuadrantes (lista `sintetizadas`).
3. `js/autotile.js`: bordes por 4 esquinas (16 mascaras por par agua|arena, hierba|arena, barro|piedra, lava|roca, nieve|tierra).
4. `tools/gen_demo.py` -> `data/demo/demo.json` (ciudad costera con depot/templo/taberna/herreria/muelle, montana con volcan y nieve, cueva Z -1 con escalera). `js/demo.js` lo convierte en `World`. Abrir: `index.html?dbg=1&region=demo`.

TODO_ASSET: los monstruos del Pack D solo traen vista frontal/espalda/unica (sin caminar/atacar/laterales) y estan recortados a celdas de 32x32; la demo sigue usando las 3 criaturas animadas del motor. Falta arte de sombras/relieve de acantilados.
