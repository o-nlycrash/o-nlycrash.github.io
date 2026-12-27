# Pueblo de las Cenizas: cómo seguir el trabajo
- Código en esta carpeta (`cenizas/fuente/`). Lo que ve la gente está en `cenizas/` (juego.js, inicio.js, vista.js y los dibujos).
- Para armar el taller: copiar `*.js`, `datos.mjs`, `index.html` y `en/` a `/home/claude/demo/g16/`, y `pruebas/*` ahí mismo; copiar los archivos de `cenizas/` (sin `fuente/`) a `g16/out/`; `servidor/` a `demo/srv/`, `mapa/` a `demo/mapa/`, `piezas/` a `demo/kit/`, `arco.py` a `demo/s/`. Luego `npm i` (esbuild, three, playwright-core).
- `./pub.sh NN` compila la versión de pruebas (abre con `?dbg` y deja `window.G`). `./pub.sh NN "mensaje"` publica. `bash espera.sh` espera a que GitHub Pages termine. Después, `./pub.sh NN+1` para volver a pruebas.
- Todo texto nuevo va también en inglés: `en/t/11.txt`, una línea `=texto=>text`. Si falta alguno, no publica.
- No cambiar dibujos, modelos, sonidos ni .json ya publicados: usar un nombre nuevo, para que nadie los baje otra vez.
- Hechizos: datos en `hechizos*.js`/`combate.js`; dibujo en `poderes.js`, `efectos3d.js`, `figuras.js`; textos en `describe.js`; colores por elemento en `elementos.js`. Los monstruos en línea los lleva el servidor (`servidor/mundo.js`): si un poder los mueve, tiene que moverlos allá.
- Última versión publicada: v140.
- Poderes propios (en prueba): el Vórtice del mago está en `vortice.js` y solo existe en la página de prueba `cenizas/vortice.html` (se compila con `hazv.sh`, que pone `__VORT__`). En el juego publicado no aparece hasta que él lo apruebe. Falta para llevarlo al juego: probarlo en línea con el servidor y equilibrarlo.
