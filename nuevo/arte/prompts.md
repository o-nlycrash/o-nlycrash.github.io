# Prompts para Google Flow (Ciudad OnlyCrash 2)

## 1. Caminar del caballero (adjuntar la hoja de la armadura de hierro)
Using the attached knight (iron armor, brown hair) as exact reference — same face, helmet, armor, colors, proportions and pixel-art style — make a WALK CYCLE sprite sheet on a flat solid magenta (#FF00FF) background. 3 rows x 4 columns. Row 1: front view walking toward the camera. Row 2: side view facing right. Row 3: back view walking away. 4 frames per row: contact (left foot forward), passing (legs together, body slightly raised), contact (right foot forward), passing. No sword, arms swinging naturally. Same character size in every cell, feet on the same baseline, equal spacing, nothing overlapping or touching between cells. No text, no shadows, no ground.

## 2. Armas (adjuntar la hoja de la armadura como referencia de estilo)
Pixel-art weapon sprite sheet in the same style as the attached image, on a flat solid magenta (#FF00FF) background. Each weapon separate with wide empty space around it, all vertical with the blade or head pointing up, no hands, no text, no shadows. Row 1, swords from basic to epic: rusty iron sword, iron sword, steel sword, knight sword with golden guard, enchanted blue glowing sword. Row 2: wooden hatchet, iron axe, double-bladed battle axe, iron spear, long halberd. Row 3: short wooden bow, reinforced long bow, wooden staff with a crystal, mage staff with glowing orb, iron dagger, curved dagger.

## 3. Interior de la Armería (adjuntar el edificio de la Armería)
Pixel-art interior of a medieval weapon shop, same style and palette as the attached snow-village building, warm candlelight, 3/4 top-down view like Stardew Valley, wide 16:9 landscape room. Back wall with racks of swords and shields and armor stands, a wooden counter in the middle-back, wooden plank floor, a rug, windows with warm light, an exit door at the bottom center. Leave the center and bottom of the floor empty for the character to walk. No characters, no text.

## 4. Edificios con la puerta abierta (adjuntar la hoja de edificios)
Redraw the attached sheet of 6 buildings with exactly the same layout, same angle, same size, same roofs, snow and props, same flat magenta background. Only change: in every building the front door is wide open, showing a warm glowing interior. Keep everything else pixel-identical.

---
## Interiores restantes (misma base que Armería; adjunta el edificio como referencia)
BASE: "Interior of a cozy medieval-fantasy {LUGAR}, pixel art, 3/4 top-down view like Stardew Valley / Tibia, warm lantern light, snowy-winter village feel, wooden floor and stone walls, large EMPTY walkable floor in the center, entrance door at the bottom center, no characters, no text, flat solid magenta (#FE02FB) outside the room walls. Detailed furniture along the walls only."
- Hospital: beds with white sheets and red crosses, medicine shelves, herb jars, healer desk, curtain screens, bandages.
- Botica: shelves of glowing potion bottles, alchemy table with cauldron, hanging herbs, counter with scales, ingredient crates.
- Herrería: big forge with fire, anvil, water barrel, weapon racks, bellows, coal pile, hammers on the wall.
- Casa: bed, fireplace, dining table, bookshelf, rug, kitchen corner, Christmas decorations.
- Ayuntamiento: large hall, mayor's desk, banners, notice board with quests, long council table, fireplace, stairs.

## Monstruos y jefe (fondo magenta plano)
STYLE: "Realistic dark-fantasy pixel art creature, 3/4 view, game sprite sheet, flat solid magenta (#FE02FB) background, 4 poses in a row: idle, attack, hurt, death. No text."
- Rata Reina (jefe cloacas): giant armored queen rat with a crown made of scrap metal and teeth, scarred fur, glowing red eyes, sewer sludge dripping, huge claws.
- Rata de cloaca: large grey sewer rat, matted fur, yellow fangs.
- Cucaracha gigante: dark shiny shell, long antennae, spiky legs.
- Limo tóxico: green translucent slime with floating bones and bubbles.

## Equipar arma en la Armería (arte)
- Ficha de tienda: "Pixel art weapon shop UI panel, wooden frame, 16 empty item slots grid, price tag area, EQUIP button, dark fantasy, magenta background." (el resto es código)

---
## Animaciones de combate estilo TESO (hoja de sprites, fondo magenta)
Adjunta la hoja del caballero caminando como referencia (mismo personaje, misma armadura).
PROMPT (repetir cambiando ARMA y VISTA):
"Pixel art sprite sheet of the SAME armored knight from the reference, holding a {ARMA}, {VISTA} view, combat animation frames in one row, 8 frames, consistent size and feet position in every frame, flat solid magenta (#FE02FB) background, no text, no shadows. Frames: 1 ready stance, 2 wind-up pulling the weapon back with body twisting, 3 fast strike mid-swing with motion blur arc, 4 full extension of the strike with lunge forward, 5 follow-through, 6 recovery, 7 return to guard, 8 ready stance."
- ARMA: longsword / battle axe (two-handed overhead chop) / spear (thrust) / bow (draw and release) / staff (cast with glowing orb) / dagger (quick double stab)
- VISTA: front (facing the camera), side (facing right), back (facing away)
Extras: heavy attack (6 frames, charge up + big overhead slam), block with shield (3 frames), dodge roll (6 frames), hurt (2 frames), death (6 frames).
