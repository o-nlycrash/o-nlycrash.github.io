# Modo cine de VoidSpire (herramienta interna para grabar)

Solo existe con `?cine=1` en la dirección; sin eso ni se descarga y el juego público no cambia.

## Grabar
```
python3 voidspire/cine/grabar.py voidspire/cine/ejemplo.json salida.mp4 [--ss 2] [--solo 120] [--stills 0,60]
```
- Sale a 1080x1920 (cambia con `"out":{"w":..,"h":..,"fps":..}`), cuadro por cuadro con reloj virtual: no hay lag posible.
- `--ss 2` dibuja al doble y reduce (más nítido, más lento). `--solo N` graba solo N cuadros. `--stills` guarda PNG de esos cuadros.

## Guion (JSON). Coordenadas en casillas (centro de la casilla = número entero)
- `dur` segundos · `level` · `start:{tx,ty,dir}` · `bars` (0.1 = 10 % arriba y abajo) · `mood` (0 día, 1 atardecer, 2 noche) · `names:true` muestra nombres y barras de vida · `clamp:false` deja salir la cámara del mapa
- `hero:{race,g,set,name}` apariencia del héroe
- `actors`: `{"lobo":{"mob":"lobo_nieve","tx":..,"ty":..,"dir":"w","lv":4}}` monstruos · `{"amigo":{"race":"humano","g":"f","tx":..,"ty":..}}` otros héroes
- `cam0:{at:[tx,ty],z}` cámara inicial
- `tl` (línea de tiempo, cada evento con `t` en segundos):
  - `{"cam":{"cut":[tx,ty]|"hero","z":1.6}}` corte · `{"cam":{"to":[tx,ty],"z":2,"dur":3,"ease":"inout"}}` paneo/zoom · `{"cam":{"follow":"hero","z":1.6,"k":4,"ox":0,"oy":-1}}` seguir · `{"cam":{"orbit":{"around":"hero","r":3,"from":0,"turns":.5,"dur":4,"squash":.6,"z":2}}}` órbita (la cámara da la vuelta alrededor del objetivo; el mundo no se gira) · `{"cam":{"shake":[amp,seg]}}` temblor
  - `{"speed":{"to":.25,"dur":.3}}` cámara lenta (afecta a actores y partículas) · `{"bars":{"to":.12,"dur":1}}` · `{"fade":{"to":1,"dur":1,"c":"#000"}}` fundido
  - `{"fx":"puff|shock|rune|stars|shake","at":[tx,ty]|"actor","c":"#fff","r":60}` · `{"say":"texto","actor":"hero","dur":2.4}` globo de texto
- `script`: por actor, acciones en orden: `move` (`[tx,ty]` o `path:[[..],..]`, `speed` px/s o `dur`), `face` (`n/s/e/w` o actor), `wait`, `until` (segundo absoluto), `anim` (cualquier ataque/habilidad, ver lista), `attack:"actor"` (+`hit`, `dmg`, `fx`), `hurt`, `die` (+`from`), `say`, `fx`, `remove`
- Animaciones del héroe: slashA slashB smash heavy thrust spin cast castup raise buffflex roar guard kneel leap dash thrustdash blink claw stomp bite throw plant pshoot shoot drink cloak sweep bowshot staffcast stab chop uppercut

## Límites conocidos
- La cámara es 2D con vista de arriba: paneo, zoom, órbita circular y cámara lenta sí; giro real en 3D o primera persona no.
- Los monstruos del guion no pelean solos (su IA está apagada): todo lo mandas tú.

## Modo 3D (prueba)
`"out":{"mode":"3d"}` en el guion usa el mismo mapa y los mismos actores con una cámara 3D real (three.js): suelo con las losas del juego, edificios como cajas con techo, personajes como cartones que miran a la cámara (ven de frente, espalda o lado según hacia dónde caminan). Ejemplo: `historia3d.json`.
Eventos de cámara 3D (`tl`): `{"cam3":{"fp":"hero","fov":72,"bob":1.4}}` primera persona · `{"cam3":{"chase":"hero","d":3,"h":1.9,"side":.8}}` hombro · `{"cam3":{"orbit":{"around":"actor"|[tx,ty],"r":3.2,"h":1.5,"from":200,"turns":.35,"dur":3}}}` órbita real · `{"cam3":{"pos":[tx,ty,altura],"look":[tx,ty,altura]|"actor","dur":2}}` travelling.
Faltan en 3D: árboles y objetos del mapa, gente de la ciudad y efectos de habilidades (solo anillos de luz). Tarda ~1,5 min por cada 9 s a 1080×1920.
Opciones nuevas: `"npcs":false` oculta a la gente de la ciudad; `"mood"` 0/1/2 día/atardecer/noche.


## Personajes 3D (x39)
En modo 3D los héroes y monstruos son figuras articuladas hechas con código (cabeza, torso, brazos, piernas, arma) con colores tomados del sprite del juego. Caminan, respiran, atacan, reciben golpe y mueren. Para volver a los sprites planos usa `"chars":"sprite"` en el guion.
