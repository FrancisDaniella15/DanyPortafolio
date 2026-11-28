# Plan · H1 Prototipo del sendero

> **Nota del 27 de noviembre:** los pasos 3 y 6 (ilustración plana del valle y de la cumbre) quedaron descartados y se rehicieron con imágenes reales. Ver `H1-prototipo-notas.md`. El resto del plan sigue vigente.

Plan hecho en: `claude-fable-5-2` · 27 de noviembre de 2026 · Estado: **pendiente del «hazlo» de Roiner**
Historia: [H1-prototipo.md](H1-prototipo.md) · Diseño: [diseno-sendero-2026-11-27.md](../diseno-sendero-2026-11-27.md)
Ejecución: sesión nueva, Sonnet 5.5 esfuerzo medio, rama `sendero`, un commit por paso, sin push.

## Antes de escribir código

1. Leer `~/.agents/skills/impeccable/SKILL.md`, `reference/craft-floor.md` y `reference/animate.md`.
2. Leer las cuatro skills de `.agents/skills/` (GSAP y `accessible-animation`).
3. Reglas fijas: sin franjas ni bordes de color de acento, sin gradientes decorativos ni glow, colores planos. No se edita nada fuera de `propuesta-sendero/`, `estrategia/historias/` y `.claude/launch.json`.

Fuente de todo lo que se copia: `propuesta-musica/` (abajo, «origen»). Su `style.css` tiene reglas viejas pisadas por otras más abajo: **vale siempre la última regla de cada selector**.

## Estructura que se crea

```text
propuesta-sendero/
  index.html
  casos/carbon-terminal.html
  css/tokens.css  fuentes.css  base.css  componentes.css
  css/secciones/valle.css  mapa.css  paradas.css  cumbre.css  caso.css
  js/main.js  idioma.js  movimiento.js
  js/sendero/valle.js  girasoles.js  mapa.js
  js/secciones/paradas.js  cumbre.js
  ilustracion/valle/   sol.svg  tepuyes-fondo.svg  montanas-medias.svg  colinas-fondo.svg  colinas-frente.svg  girasol.svg
  ilustracion/cumbre/  horizonte.svg  cima.svg
  imagenes/   fuentes/   vendor/
```

## Paso 1 · Base copiada

| Destino | Origen | Cambio |
| --- | --- | --- |
| `propuesta-sendero/css/tokens.css` | `design-system/tokens.css` | Copia íntegra. Al final se agrega un bloque `/* Ilustración del sendero */` con tokens nuevos (ver paso 3). No se modifica ningún token existente. |
| `propuesta-sendero/css/fuentes.css` | `design-system/fonts.css` | Rutas `fonts/…` pasan a `../fuentes/…`. |
| `propuesta-sendero/fuentes/` | `design-system/fonts/` | Los 10 `.ttf` y los 2 `OFL.txt`. |
| `propuesta-sendero/css/componentes.css` | `design-system/components.css` | Copia íntegra. |
| `propuesta-sendero/imagenes/` | `assets/imagenes-web/` | Solo: `carbon-selected-*`, `sozialens-selected-*`, `portalfi-selected-*`, `lode-selected-*`, `carbon-detail-desktop-*`, `carbon-detail-mobile-*`, `carbon-laptop-mountains-*` (768 y 1440 de cada una). |
| `propuesta-sendero/vendor/gsap.min.js`, `ScrollTrigger.min.js` | paquete `gsap` de npm | En el scratchpad: `npm pack gsap`, descomprimir y copiar `dist/gsap.min.js` y `dist/ScrollTrigger.min.js`. Crear `vendor/LEEME.md` con la versión y la fecha. Es la única descarga del plan. |

Agregar a `.claude/launch.json` una segunda configuración, sin tocar la existente:

```json
{ "name": "propuesta-sendero", "runtimeExecutable": "python3", "runtimeArgs": ["-m", "http.server", "4180", "--directory", "sitio"], "port": 4180 }
```

Hecho cuando: `http://localhost:4180/css/tokens.css` y una fuente responden 200.

## Paso 2 · `base.css` e `index.html` en esqueleto

`base.css` (nuevo, escrito limpio, una regla por línea):

- Importa `fuentes.css` y `tokens.css`. Reset mínimo (`box-sizing`, `margin: 0` en `body`), `body` con `--paper`, `--ink`, `--font-body`.
- Idioma, copiado de `style.css` líneas 177-178: `html[lang="en"] [data-locale="es"], html[lang="es"] [data-locale="en"] { display: none; }`.
- `.section` (ancho `--layout-max`, relleno `--section-space` y `--page-gutter`), `.sr-only`, tipografía de `h1`/`h2`/`h3`/`p` con los tokens `--type-*` y `--leading-*`.
- Transición entre páginas: `@view-transition { navigation: auto; }` y, dentro de `@media (prefers-reduced-motion: reduce)`, `@view-transition { navigation: none; }`.
- `html { scroll-behavior: smooth; }` solo dentro de `@media (prefers-reduced-motion: no-preference)`.

`index.html`: un elemento por línea, con sangría. Orden del `<body>`:

1. `<a class="sr-only" href="#proyectos">` de salto al contenido.
2. `<header class="topbar">`: copia del origen `index.html` líneas 14-24. Los enlaces pasan a `#proyectos` y `#cumbre`; «About» queda con `aria-disabled="true"` y sin `href` hasta H3.
3. `<nav class="mapa" aria-label="Trail" data-label-es="Recorrido">` (paso 4).
4. `<main id="top">` con `<section class="valle" id="valle">`, `<section class="paradas section" id="proyectos">`, `<section class="cumbre" id="cumbre">`.
5. `<footer>`: copia del origen línea 112.
6. Scripts al final: `vendor/gsap.min.js`, `vendor/ScrollTrigger.min.js` (clásicos) y `<script type="module" src="js/main.js">`.

Barra superior (`base.css`): `position: fixed`, fondo transparente sobre el valle. `mapa.js` le pone la clase `topbar--fija` al pasar 80 px de scroll: fondo `--paper`, altura `--header-height` y sombra `--shadow-nav`. Texto de la firma en `--text-heading` (el cielo es claro; ya no es blanco como en el origen).

`js/idioma.js`: mover tal cual la lógica del origen `main.js` desde `const languageSwitches` hasta el cierre del `languageSwitches.forEach` (cambio de idioma y teclado). Dos cambios: se elimina todo lo de `frase`, y la expresión que detecta enlaces a páginas pasa a `/^(?:\.\.\/|casos\/)?[a-z-]+\.html(?:#|$)/`. No tocar los atributos `data-locale`, `data-label-es` ni `aria-checked`.

`js/movimiento.js` exporta:

```js
export const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
export const tactil = window.matchMedia('(pointer: coarse)');
export const CURVA = 'cubic-bezier(.22, 1, .36, 1)';
export function conMovimiento(fn) { /* gsap.registerPlugin(ScrollTrigger) una vez; gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', fn) */ }
```

Todo estado inicial oculto lo pone JavaScript dentro de `conMovimiento`, nunca el CSS: así sin JavaScript o con movimiento reducido el contenido se ve completo (criterios H1-8 y H1-9).

Hecho cuando: la página carga sin errores en consola, el cambio EN/ES funciona y con JavaScript apagado se leen los textos.

## Paso 3 · Valle

**Tokens nuevos** al final de `tokens.css` (valores de partida; se afinan en pantalla):

```css
--cielo: #f1ecfd;  --cielo-cumbre: #fffbef;  --sol: #f2df85;
--tepuy-lejos: #dcd6f6;  --tepuy-medio: #b9b0ea;
--colina-lejos: #a5cf88;  --colina-cerca: #7fb572;
--girasol: #f4c430;  --girasol-centro: #6b4423;  --tallo: #3f7d5a;
```

**Capas** en `ilustracion/valle/`. Contrato de cada archivo, que va escrito en `ilustracion/LEEME.md` para que Dany pueda redibujarlas:

- `viewBox="0 0 1440 900"`, fondo transparente, colores planos, sin texto.
- El dibujo se apoya en el borde inferior. Se muestran con `<img>` a pantalla completa, `object-fit: cover; object-position: center bottom`.
- Zona libre para el texto: nada por encima de `y = 430` entre `x = 0` y `x = 760`.
- `tepuyes-fondo.svg`: cordillera lejana con dos o tres cimas planas. `montanas-medias.svg`: un tepuy grande a la derecha, cima plana cerca de `y = 300`. `colinas-fondo.svg` y `colinas-frente.svg`: lomas suaves. `sol.svg`: círculo de 120 px de radio.
- `girasol.svg`: una sola flor, `viewBox="0 0 80 240"`, tallo desde la base, ocho pétalos, centro marrón.

Referencia de formas y proporciones: los bocetos del diseño (montañas de cima plana, sendero, girasoles a la derecha). El dibujo exacto se decide al construir mirando la pantalla.

**HTML** de `.valle`: `<div class="valle__escena" aria-hidden="true">` con un `<img>` por capa (clases `valle__capa valle__capa--sol`, `--tepuyes`, `--medias`, `--colinas-fondo`, `--colinas-frente`) y cinco `<img class="valle__girasol" src="ilustracion/valle/girasol.svg" alt="">`. Después `<div class="valle__texto">` con el contenido del origen `index.html` líneas 33-37 (saludo, especialidad, `h1`, descripción y botón), más una lista nueva:

```html
<ul class="valle__datos">
  <li><span data-locale="en" lang="en">6+ years</span><span data-locale="es" lang="es">6+ años</span></li>
  <li><span data-locale="en" lang="en">Fintech &amp; DeFi</span><span data-locale="es" lang="es">Fintech y DeFi</span></li>
  <li><span data-locale="en" lang="en">Design systems</span><span data-locale="es" lang="es">Sistemas de diseño</span></li>
</ul>
```

El botón conserva su marcado (`button-pair hero-cta`) y apunta a `#proyectos`. No se copian `canvas.hero-wave`, `hero-glint` ni `hero-flight`.

**CSS** (`valle.css`): `min-height: 100svh`, fondo `--cielo`, texto en `--text-heading` y `--ink`, bloque de texto con ancho máximo 720 px arriba a la izquierda. Girasoles con `position: absolute; bottom: 0; transform-origin: 50% 100%`, cada uno con su `left` y `height` (entre 22 y 32 vh) en la mitad derecha. En pantallas de 700 px o menos: texto arriba, escena en la mitad inferior, tres girasoles.

**`js/sendero/valle.js`**, dentro de `conMovimiento`: una línea de tiempo con `scrollTrigger: { trigger: '.valle', start: 'top top', end: 'bottom top', scrub: true }` y `ease: 'none'`. Desplazamiento en `y` por capa, de partida: sol 180, tepuyes 140, medias 90, colinas fondo 40, colinas frente 0; el texto sube 40 y baja a opacidad 0. En `(max-width: 700px)` los valores se reducen a la mitad. Sin `pin`.

**`js/sendero/girasoles.js`**: un `gsap.quickTo(flor, 'rotation', { duration: .6, ease: 'power3' })` por flor. En `pointermove` sobre `.valle`, rotación = `clamp((xCursor - xFlor) / 18, -12, 12)` grados. Al salir el cursor vuelven a mirar al sol. No se activa si `tactil.matches` o `reducido.matches`.

Hecho cuando: criterios H1-1 y H1-2 se ven a 1440 × 900.

## Paso 4 · Mini mapa

HTML: `<ol>` con un `<li><a href="#valle">`, `#proyectos` y `#cumbre`, cada uno con su nombre en dos idiomas (Valley/Valle, Work/Proyectos, Summit/Cumbre) dentro de un `<span class="mapa__nombre">`, más `<span class="mapa__sol" aria-hidden="true">`. Solo se listan secciones que existen; H2 y H3 agregan las suyas.

CSS (`mapa.css`): en 1024 px o más, `position: fixed` al borde izquierdo, centrado en vertical, línea punteada vertical (`border-left: 2px dotted var(--border)`, que es neutra, no de acento), puntos de 10 px con área de clic de 44 px, nombre visible al pasar el cursor, con foco y en el punto actual. Por debajo de 1024 px: línea horizontal fina pegada bajo la barra superior, sin nombres. El punto actual se distingue por relleno `--text-heading`; el sol es un círculo `--sol` de 14 px. `z-index` por debajo de la barra superior.

`js/sendero/mapa.js`: un `ScrollTrigger` por sección (`start: 'top center'`, `end: 'bottom center'`, `onToggle`) que pone `aria-current="true"` en su enlace y lo quita de los demás. Dentro de `conMovimiento`, el sol recorre la línea con `scrub: true` sobre el documento entero. Aquí también va la clase `topbar--fija` (paso 2). Sin movimiento, el sol salta al punto actual.

Hecho cuando: criterio H1-3, con ratón y con tabulador.

## Paso 5 · Proyectos y transición al caso

HTML de `.paradas`: cabecera del origen `index.html` línea 57 (`h2` «Selected Work» y periodo) más un párrafo nuevo `.paradas__lema` con la frase aprobada del origen línea 43 (`data-phrase="a"`: «Products for the complex and the everyday.» / «Productos para lo complejo y lo cotidiano.»). Después las cuatro tarjetas del origen líneas 59-74, con `src` y `srcset` apuntando a `imagenes/`. Carbon enlaza a `casos/carbon-terminal.html`. Sozialens y PortalFi pasan de `<a>` a `<article>` (igual que Lode) hasta H2; se conserva el resto del marcado.

CSS (`paradas.css`): las reglas vigentes del origen `style.css` para `.work-grid` (líneas 241 y 311), `.selected-work-card`, `.project-preview` y `.work-meta` (líneas 368-399) y `.section-title`/`.work-period`, reescritas una por línea. No cambiar medidas.

`js/secciones/paradas.js`:

- Apariciones, dentro de `conMovimiento`: `gsap.set('.work-card', { autoAlpha: 0, y: 32 })` y `ScrollTrigger.batch('.work-card', { once: true, start: 'top 85%', onEnter: (lote) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: .7, ease: 'power3.out', stagger: .08 }) })`.
- Transición: en el `click` de `a.work-card`, asignar `style.viewTransitionName = 'caso-imagen'` a su `img` y `'caso-titulo'` a su `h3`, y guardar el `href` en `sessionStorage` (`sendero:caso`). En el evento `pagereveal` de la portada, si existe esa clave, asignar los mismos nombres a esa tarjeta, y quitarlos y borrar la clave al terminar la transición. Todo protegido con `if (!document.startViewTransition) return;`.

`casos/carbon-terminal.html`: copia del origen `carbon-terminal.html` con rutas a `../css/…`, `../imagenes/…`, `../js/main.js` y enlaces a `../index.html#proyectos`. «Next project · Sozialens» se quita hasta H2. Las dos secciones `case-piece` sin imagen ni contenido propio («Screenshot…» y «Design system…») llevan el atributo `hidden` y un comentario `<!-- Oculto hasta tener contenido. Quitar "hidden" para mostrarlo. -->`; la de «Demo», que sí tiene imagen, se queda. Aplica a los dos bloques de idioma.

CSS (`caso.css`): las reglas vigentes de `.case-*` del origen `style.css` (bloque desde la línea 459; las anteriores de 278-294 solo donde no estén pisadas), más:

```css
.case-heading h1 { view-transition-name: caso-titulo; }
.case-gallery__desktop img { view-transition-name: caso-imagen; }
::view-transition-group(caso-imagen), ::view-transition-group(caso-titulo) { animation-duration: .6s; animation-timing-function: var(--ease-control); }
```

La página tiene el contenido duplicado por idioma; el bloque del idioma inactivo está en `display: none`, así que los nombres no se repiten entre elementos visibles. No cambiar ese mecanismo.

Hecho cuando: criterios H1-4, H1-5 y H1-7 en un navegador Chromium.

## Paso 6 · Cumbre

HTML de `.cumbre`: `<div class="cumbre__escena" aria-hidden="true">` con `sol.svg`, `ilustracion/cumbre/horizonte.svg` (tepuyes lejanos vistos desde arriba, pegados abajo) y `cima.svg` (borde de roca en primer plano con una banderita `--girasol`). Mismo contrato de `viewBox` que el valle. Después el contenido de contacto del origen `index.html` línea 110 (indicador «OPEN TO WORK», `h2` y los dos botones de correo, sin cambios de texto), más un enlace a LinkedIn con el marcado `small-button` y el `href` del origen línea 90. No se agrega ninguna línea de «qué busca».

CSS (`cumbre.css`): `min-height: 100svh`, fondo `--cielo-cumbre`, contenido centrado en el tercio superior, escena en la mitad inferior. Reglas de `.contact` vigentes del origen como punto de partida para el indicador y los botones.

`js/secciones/cumbre.js`, dentro de `conMovimiento`: al entrar (`start: 'top 60%'`, `once: true`), las capas suben desde `y: 40` con `autoAlpha: 0` a su sitio, `stagger: .12`, `duration: .8`, `ease: 'power3.out'`.

Hecho cuando: criterio H1-6.

## Paso 7 · Revisión propia antes del verificador

- 1440 × 900 y 390 × 844, con y sin «reducir movimiento», y con JavaScript apagado (criterios H1-8, H1-9 y H1-10).
- Consola sin errores. `ScrollTrigger` sin `markers`.
- Buscar en `propuesta-sendero/css` `border-top|border-left|border-inline-start` con color de acento y `gradient`: no debe haber ninguno decorativo.
- `git status`: solo cambian `propuesta-sendero/`, `estrategia/historias/` y `.claude/launch.json` (criterio H1-11).

## Barrido de impacto

Hecho con el código delante el 27 de noviembre.

1. **¿Quién más lee lo que cambia?** Nadie. `propuesta-sendero/` es nuevo y todo lo demás se copia, no se mueve. `propuesta-musica/` sigue funcionando igual.
2. **¿Hay otro camino que haga lo mismo?** Sí: `web/index.html` (versión del escritorio) y `propuesta-musica/`. Siguen ahí como archivo; el kit de H5 les dirá a los agentes que no las lean.
3. **¿Qué guardó el visitante que se retira?** Nada. El idioma viaja en la dirección (`?idioma=es`), como hoy; la variante `?frase=b` se retira y un enlace viejo con ella simplemente la ignora.
4. **¿Qué disparaba lo que se quita?** La órbita y la onda del inicio se disparaban con el scroll en el origen; no se copian, así que no queda código colgado.
5. **Producción:** no aplica, no hay despliegue.
6. **Lo que escribe:** solo archivos del repo.

Hallazgo que entra al plan: las imágenes se duplican entre `propuesta-musica/assets/imagenes-web/` y `propuesta-sendero/imagenes/` (unos 6 MB al terminar H2). Se acepta; limpiar el archivo viejo es decisión aparte de Roiner.

## Se decide al construir

El trazo de cada capa, los valores finos del paralaje, la posición y el tamaño de cada girasol y los puntos de quiebre intermedios. Todo dentro de las reglas del diseño.
