# Plan · M1 · La onda de fondo y el primer crescendo

Plan hecho en: `claude-fable-5-2` · Ejecutado en el mismo chat (lo visual no se delega) · Base: `origin/portfolio-musica` (`ff7c23a`)

Todo ocurre en `web/propuesta-2026/`. Sin librerías nuevas: el aro ya usa JS propio con `requestAnimationFrame` y la onda sigue ese patrón.

## Idea técnica

1. **Una capa fija.** Un `<div class="onda">` con un `<canvas>` fijo a la ventana, detrás de todo. Dibuja `assets/vidrio-lavanda.jpg` en tiras verticales desplazadas por una onda, igual que hacía `hero-wave.js` dentro del inicio.
2. **Mejora progresiva.** Sin JavaScript o con «reducir movimiento», la página queda como hoy: imagen fija en el inicio. Solo cuando el script arranca agrega `onda-activa` a `<html>` y las reglas nuevas hacen transparentes el inicio y el aro.
3. **El crescendo es estirar, no agrandar.** Para cubrir la pantalla se estira la imagen solo en vertical alrededor de la franja de color (las costillas del vidrio no se deforman), se acerca un poco en horizontal y se oscurece multiplicando el lienzo sobre sí mismo.
4. **El inicio se queda quieto mientras sube.** El inicio va dentro de `.escena-inicio`, más alta que la pantalla, y se pega arriba (`position: sticky`). El aro se monta debajo con margen negativo para que, al soltarse el inicio, su escena ya esté fija y la onda baje sobre la frase y las tarjetas.
5. **El pulso sale del aro.** `main.js` publica en `window.portfolioOrbit` por dónde va el giro; la onda se hincha en el centro cuando ese valor pasa por un entero (una tarjeta al frente).

## Pasos

### 1. `index.html`
- Justo después de `<body>`: `<div class="onda" aria-hidden="true"><canvas class="onda__lienzo" data-image="assets/vidrio-lavanda.jpg"></canvas></div>`.
- Envolver la sección `.hero` en `<div class="escena-inicio" data-escena="inicio">`.
- En `.hero-art`: quitar `canvas.hero-wave`, `.hero-glint` y `.hero-flight`. El `div.hero-art` se queda (imagen fija de respaldo y velo blanco).
- Scripts: `hero-wave.js` → `onda.js`. Cambiar el `?v=` de `style.css`, `main.js` y el script nuevo.
- No tocar: textos, `data-locale`, el aro, el resto de secciones.
- Queda bien si: sin JavaScript el inicio se ve como hoy.

### 2. `style.css` (bloque nuevo al final, «La onda»)
- `.onda`: fija, `z-index: -1`, `display: none`; visible con `html.onda-activa`.
- Con `html.onda-activa`: `.hero--editorial` y `.feature[data-orbit]` sin fondo; `.hero-art` sin imagen; el velo `.hero-art::after` pierde el fundido inferior a blanco (era el corte) y, junto con `.hero-copy`, toma su opacidad de `--inicio-visible`.
- `.escena-inicio.is-fija`: alto `100svh + 100svh`; su `.hero` pegado arriba; el aro que le sigue, `margin-top: -100svh`. El tramo fijo mide lo mismo que el solape, así que activar la onda no mueve nada de lo que sigue.
- `.feature[data-orbit]` con `pointer-events: none` (no tiene nada clicable) para no tapar el botón del inicio.
- Borrar las reglas y los `@keyframes` de `.hero-wave`, `.hero-glint`, `.hero-flight`, `.hero-butterfly` y `meadow-glint`, `meadow-flight`, `meadow-wing`.
- No tocar: tokens, las dos primeras líneas heredadas, `meadow-cta` (entrada del botón), nada de las páginas de caso.

### 3. `main.js`
- Al inicio del bloque del aro: `window.portfolioOrbit = { journey, count, redraw }`. `drawOrbit` actualiza `journey`; `redraw` deja que la onda pida un redibujo del aro.
- No tocar: los números del giro. El aro debe girar igual que hoy.

### 4. `onda.js` (nuevo; reemplaza a `hero-wave.js`, que se borra)
- Patrón a copiar: `hero-wave.js` (tiras, onda, `IntersectionObserver` no hace falta porque la capa siempre está en pantalla; sí pausar con la pestaña oculta).
- Cada cuadro lee el scroll (`getBoundingClientRect` de `.escena-inicio` y de `[data-orbit]`) y saca: `cover` (0 a 1), `alpha` del lienzo, `beat` del pulso y `--inicio-visible`.
- `is-fija` solo si el inicio cabe entero en la ventana. Si no cabe, el inicio se va con scroll normal y el crescendo sube mientras se va.
- Si el foco entra al inicio estando oculto, vuelve arriba (para que el foco nunca quede invisible).
- Queda bien si: en 1440 × 900 se cumplen M1-1 a M1-5.

### 5. Documentación
- `ACTUALIZACION.md`: nota corta de lo que cambió y cómo verlo.

## Se decide al construir
Los números del crescendo (cuánto estira, cuánto acerca, cuánto oscurece, en qué tramo sube y baja) y la opacidad de la onda detrás del aro y en el resto de la página. Se fijan mirando capturas; quedan como constantes con nombre al inicio de `onda.js`.

## Barrido de impacto
1. **¿Quién más lee esto?** `hero-wave.js`, `.hero-wave`, la mariposa y el destello solo se usan en `index.html`. `style.css` y `main.js` los cargan también las páginas de caso, `cabeceras.html` y `estudios-de-luz.html`: las reglas nuevas dependen de `html.onda-activa`, que solo pone `onda.js`, y `onda.js` solo se carga en la portada. El cambio de `main.js` vive dentro del bloque del aro, que solo existe en la portada.
2. **¿Otro camino que haga lo mismo?** No. `web/index.html` (la web del escritorio) es otra página y no se toca.
3. **¿Qué guardó el usuario ahí?** Nada: el idioma va por la URL y no cambia.
4. **¿Qué disparaba lo que se quita?** La mariposa y el destello se disparaban solos al cargar; nada depende de ellos.
5. **Producción:** no aplica, entorno solo local.
6. **Lo que escribe:** nada.
7. **Base:** `portfolio-musica` está igual que `origin/portfolio-musica`.

Hallazgo que entra al plan: el aro montado bajo el inicio taparía los clics del botón «Explora mi trabajo» → `pointer-events: none` en el aro.

## Cambios tras la primera verificación y la revisión del código
- El tramo fijo pasó de 90svh a 100svh: la página mide lo mismo con onda que sin ella y el aro empieza en el mismo punto que antes.
- La onda empieza a bajar antes de que el aro quede fijo (`BAJA_ANTES`, `BAJA_DESPUES`), para que la frase aparezca sobre la onda en calma.
- El inicio apagado pasa a `visibility: hidden` (antes solo perdía los clics): ya no recibe foco.
- `is-fija` se recalcula cuando cambia el alto del inicio (idioma, fuentes), no solo al cambiar la ventana.
- La onda solo se activa si la página cargó con movimiento permitido, igual que el aro.
- Siempre se pinta un primer cuadro, aunque la pestaña cargue en segundo plano.
