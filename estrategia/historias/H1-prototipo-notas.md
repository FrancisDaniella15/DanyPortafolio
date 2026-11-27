# H1 · Notas de construcción

Decisiones tomadas al construir (lo que el plan dejaba «a decidir al construir»). Todo dentro de las reglas del diseño.

- **Ilustración.** Capas de formas planas: tepuyes de cima plana (la grande de la derecha con una franja clara en la cima), colinas con un sendero claro (`--camino`), sol de 120 px a la izquierda del tepuy grande, girasoles en la mitad derecha (cinco en escritorio, dos en móvil). Tokens nuevos añadidos además de los del plan: `--tepuy-sombra`, `--roca`, `--camino`. La cumbre reutiliza `valle/sol.svg`, desplazado por CSS.
- **Paralaje.** Valores del plan sin cambios (sol 180, tepuyes 140, medias 90, colinas de fondo 40, frente 0; mitad en móvil).
- **Barra superior fija.** 72 px de alto (el plan decía `--header-height`, 60 px, que no cabe con los controles). En móvil (700 px o menos) la barra no es fija: baja con la página, porque con dos filas ocupa 128 px.
- **Mini mapa.** La línea punteada usa `--muted` (el plan decía `--border`, demasiado débil sobre el cielo). Bajo 1024 px es una franja horizontal de 14 px, a 96 px del borde (72 con la barra fija, 0 en móvil). El sol queda detrás de los puntos.
- **Texto del valle.** En 1024 px o más se desplaza 40 px a la derecha para que la etiqueta del mini mapa no tape las letras. En móvil se oculta el sol del valle porque caía sobre la descripción.
- **Enlaces.** «Work» y la omisión: «About» queda sin enlace hasta H3, «Curriculum» como en el origen; el contacto del pie enlaza a `#cumbre`. El texto del enlace de salto («Skip to work» / «Saltar a los proyectos») es nuevo y funcional.
- **Caso Carbon.** Se conserva la sección de contacto del origen al pie del caso (con `id="contacto"`), con estilos propios en `caso.css`.
- **Puntos de quiebre:** 700 px y 1024 px (los del sistema de diseño).
- **Descargado:** GSAP 3.15.1 (solo `gsap.min.js` y `ScrollTrigger.min.js`).
