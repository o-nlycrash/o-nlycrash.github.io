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
