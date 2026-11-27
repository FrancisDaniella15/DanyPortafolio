# Portfolio con Brass y Noir · estructura aplicada

Abrir [index.html](index.html). La página usa el sistema visual de `../diseno-sistema-final/`; permite comparar Brass y Noir con el mismo contenido. Conserva la foto y la composición del hero que ya tenía este prototipo.

La estructura completa y las fuentes están en [contenido/estructura-aplicada.md](../../contenido/estructura-aplicada.md).

## Qué funciona

- Seis bloques: inicio, proyectos, apps con IA, sobre mí y trayectoria, herramientas y contacto.
- Tres casos reales conectados a las tarjetas, con siguiente proyecto y regreso al listado.
- Trayectoria: tres entradas iniciales y cinco desplegables.
- Siete herramientas, incluida Banani.
- Correo visible, enlace para escribir y copia con mensaje de confirmación o alternativa.
- Brass/Noir sin perder el caso ni la sección abiertos; enlaces directos a cada caso.
- Rollover vertical con una sola etiqueta accesible y reducción de movimiento.

No se publicó la web. La entrada principal de `web/index.html`, su intro HELLO y sus animaciones no se modificaron. La prueba con girasoles tampoco se modifica.

## Archivos

- `index.html`: estructura y contenido de la portada y vista de caso.
- `prototipo.css`: estilos iniciales del prototipo del sistema.
- `estructura.css`: composición de las secciones, tarjetas, trayectoria y casos.
- `prototipo.js`: variantes, navegación de casos, trayectoria, copiar correo y rollover.
- `../content.js`: datos compartidos de los casos.
- `prototipo.test.cjs`: pruebas de lógica con un modelo de eventos y DOM; no es un navegador ni valida la composición visual.

## Verificación

Cinco pruebas de lógica superadas: casos y regreso, trayectoria, cambio de variante conservando el caso, copia de correo con alternativa y clics modificados. Sintaxis JavaScript, identificadores, recursos locales, destinos y relaciones ARIA comprobados.

La revisión visual en navegador y en distintos anchos sigue pendiente por el bloqueo del acceso automatizado al archivo local. Las fuentes Manrope y DM Mono continúan cargándose desde Google Fonts, como en el sistema de referencia.
