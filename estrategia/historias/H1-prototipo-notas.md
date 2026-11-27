# H1 · Notas de construcción

Versión rehecha el 27 de noviembre de 2026. El plan original (`H1-prototipo-plan.md`) vale para la estructura de `sitio/`, el idioma, el mini mapa y la transición al caso; su parte de ilustración plana quedó descartada.

## Decisiones

- **Imagen.** El valle usa tres capas reales: lejos (cielo y tepuyes), colinas (recortadas por su silueta) y girasoles. Se preparan con `referencias/sendero/preparar-capas.py`. Las fuentes miden 1536 px y se amplían a 2400 px; no se usó un ampliador con IA.
- **Encuadre.** La escena es un lienzo 3:2 un 16 % más grande que la pantalla y bajado un 13 %, para que el horizonte quede cerca del 60 % de la altura y el cielo sea del texto. En teléfonos usa el fondo vertical de una sola capa, más grande y más abajo.
- **Texto del inicio.** Todo va en tinta oscura sobre el cielo. El saludo y el rol comparten línea; los tres datos van antes del botón, porque el botón se lee en cualquier parte y los datos no.
- **Escena de cámara.** Dura un scroll de 1,5 pantallas (1,25 en teléfonos). Solo anima posición, escala y opacidad. La frase de cierre es la que antes encabezaba los proyectos.
- **Proyectos.** Se mantiene la grilla de dos columnas aprobada por Dany. Suben por debajo de la frase cuando termina la escena.
- **Cumbre.** La barra superior vuelve a ser transparente sobre la imagen.
- **Mini mapa.** El nombre de cada punto solo aparece al pasar el cursor o con foco, para no tapar contenido.
- **Sin movimiento o sin JavaScript.** La escena queda quieta y completa, y la frase aparece debajo como un bloque normal.
- **Caché.** Los enlaces a CSS y a `main.js` llevan `?v=`; se cambia el valor cuando se publican estilos nuevos.

## Revisado por quien construyó (no cuenta como verificación)

Capturas en 1440 × 900, 1280 × 720 y 390 × 844, en inglés y español, con movimiento reducido y con JavaScript apagado. Sin scroll horizontal y sin imágenes rotas.

## Pendiente

- Verificador independiente e informe de H1.
- Dany no ha visto las imágenes ni confirmado que sus montañas sean tepuyes.
- Sozialens y PortalFi siguen sin enlace hasta H2.
