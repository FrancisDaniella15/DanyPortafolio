# Botones para Francis Daniella · referencia Halaska

## Vista interactiva

Con el servidor local activo:

`http://localhost:8765/exploracion-botones-halaska/`

La vista es independiente: no cambia el portfolio principal ni la propuesta 02 hasta que se apruebe el componente.

## Hallazgos de la referencia

En `halaska.com/contact` se revisaron el CTA de navegación «Get in touch» y el enlace «Book a call instead».

- La referencia usa **48 px de alto**, radio de **24 px** y padding horizontal de **32 px** en escritorio. Para Francis Daniella se ajustó a **44 px**, radio de **22 px** y padding horizontal de **22 px**: mantiene comodidad táctil sin sobredimensionar las acciones.
- La etiqueta usa **Inter Display de 14 px** y peso medio. El botón principal observado tiene dos capas de sombra exteriores y un brillo interior suave.
- El texto aparece dos veces dentro de un contenedor de 24 px con recorte. La arquitectura indica que al interactuar una copia sustituye verticalmente a la otra.
- El color original es azul para la acción principal y blanco para la alternativa. Aquí se traduce a naranja sobre fondo blanco, manteniendo la geometría y el cambio vertical de etiqueta.

No fue posible extraer de forma fiable el tiempo exacto que Framer aplica a la transición de hover. La implementación usa **360 ms** con `cubic-bezier(.22, 1, .36, 1)` tanto al entrar como al salir: una aproximación breve, continua y sin rebote.

## Variantes implementadas

### Primaria

- Fondo: degradado naranja profundo `#DF6742 → #C94B28`.
- Texto: blanco, siguiendo la jerarquía de contraste de la referencia.
- Hover/foco: mantiene el cambio vertical de texto, con una sombra apenas más presente; no añade rellenos ni efectos extra.
- Pulsado: baja 2 px y reduce levemente la escala.

### Secundaria

- Fondo blanco/transparente visualmente.
- Sin borde: fondo blanco, sombra pequeña y texto tinta `#172033`.
- Hover/foco: fondo gris muy claro, movimiento vertical de etiqueta y sombra ligeramente más presente.
- Misma altura, radio, padding y tipografía de la primaria.

## Accesibilidad y dispositivos

- `focus-visible`: anillo naranja de 3 px para navegación por teclado.
- `disabled`: gris, sin movimiento ni cursor de acción.
- Táctil: se suprimen las transformaciones dependientes de hover; la jerarquía se conserva por color y borde.
- `prefers-reduced-motion`: mantiene cambios de estado, pero elimina la traslación vertical.
