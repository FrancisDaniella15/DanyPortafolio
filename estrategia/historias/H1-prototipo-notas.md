# H1 · Notas de construcción

Versión rehecha el 27 de noviembre de 2026. El plan original (`H1-prototipo-plan.md`) vale para la estructura de `sitio/`, el idioma, el mini mapa y la transición al caso; su parte de ilustración plana quedó descartada.

## Decisiones

- **Una sola escena.** El fondo de toda la página es cielo. `--cielo` (#62abf9) es el azul que comparten la imagen del valle y la de la cumbre; las dos tienen el borde superior transparente y se funden con él. A media subida el cielo se aclara a `--cielo-claro` y vuelve al azul antes de la cumbre (`--altura`, que mueve `valle.js`). Solo el pie es papel blanco.
- **Imagen.** El valle usa dos capas reales: lejos (cielo y tepuyes) y colinas (recortadas por su silueta). Se preparan con `referencias/sendero/preparar-capas.py`. Las fuentes miden 1536 px y se amplían a 2400 px; no se usó un ampliador con IA.
- **Sin girasoles en el inicio.** Roiner los pidió fuera. La franja generada queda en `referencias/sendero/` por si se retoma; en el sitio solo hay unos pocos en la imagen de la cumbre.
- **Encuadre.** La escena es un lienzo 3:2 un 16 % más grande que la pantalla y bajado un 13 %, para que el horizonte quede cerca del 60 % de la altura y el cielo sea del texto. En teléfonos usa el fondo vertical de una sola capa, más grande y más abajo.
- **Texto del inicio.** Todo va en tinta oscura sobre el cielo. El saludo y el rol comparten línea; los tres datos van antes del botón, porque el botón se lee en cualquier parte y los datos no.
- **Escena de cámara.** Dura un scroll de 1,35 pantallas (1,15 en teléfonos). La cámara sube: las colinas bajan más rápido que los tepuyes y lo último del horizonte se funde con el cielo. Solo anima posición, escala y opacidad. La frase de cierre es la que antes encabezaba los proyectos.
- **Proyectos.** Se mantiene la grilla de dos columnas aprobada por Dany, ahora como hojas blancas sobre el cielo claro. Suben por debajo de la frase cuando termina la escena.
- **Cumbre.** La vista sube un poco más despacio que la página y se asienta. Su alto descuenta el del pie (`--pie-alto`) para que, al llegar al final, el contacto no quede bajo la barra.
- **Barra superior.** Al bajar no hay barra de lado a lado: la firma y el menú flotan como dos piezas blancas. Sobre el valle y la cumbre la firma va sin fondo.
- **Mini mapa.** El nombre de cada punto solo aparece al pasar el cursor o con foco, para no tapar contenido.
- **Sin movimiento o sin JavaScript.** La escena queda quieta y completa, la frase aparece debajo como un bloque normal y el cielo de la página es el claro.
- **Caché.** Los enlaces a CSS y a `main.js` llevan `?v=`; se cambia el valor cuando se publican estilos nuevos.

## Revisado por quien construyó (no cuenta como verificación)

Capturas en 1440 × 900, 1280 × 720 y 390 × 844, en inglés y español, con movimiento reducido y con JavaScript apagado. Sin scroll horizontal y sin imágenes rotas.

## Pendiente

- Verificador independiente e informe de H1.
- Dany no ha visto las imágenes ni confirmado que sus montañas sean tepuyes.
- Sozialens y PortalFi siguen sin enlace hasta H2.
