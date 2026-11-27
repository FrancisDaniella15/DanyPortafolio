# Paletas y encabezado — exploración 2 de noviembre de 2026

Vista comparativa local: `web/exploracion-paletas/index.html`.

## Referencia observada

El frame de Figma indicado por Francis usa un encabezado de fondo blanco, navegación compacta centrada, una línea inferior muy tenue y una retícula de baja intensidad en el contenido. La propuesta local conserva esa estructura, pero sustituye el avatar de la referencia por una firma provisional de Francis Daniella a la izquierda y el CTA **Book a call** a la derecha.

La firma actual usa la fuente local Caveat sólo para probar la posición y el peso visual. No reemplaza las propuestas 3A/3B de lettering que siguen siendo la decisión provisional de marca. La tipografía del sistema y los botones conservan Manrope + DM Mono, definidos previamente en la dirección **Precisión suave**.

## Paletas (primera comparación)

| Dirección | Base | Acento | Uso recomendado |
| --- | --- | --- | --- |
| Verde estudio | `#FCFDFB` | `#2F7B5D` | Opción recomendada: sobria, humana y versátil para el portfolio completo. |
| Amarillo solar | `#FFFDF7` | `#E7B92F` | Más luminosa y memorable; reservar el amarillo para acciones y detalles. |
| Naranja arcilla | `#FFFDFC` | `#C55435` | Más cálida y expresiva; mejor para una voz cercana y editorial. |

Las tres mantienen tinta oscura para texto y contraste, tonos suaves para superficies secundarias y blanco/casi blanco como fondo dominante.

Decisión de base posterior: el fondo principal, incluido header y hero, es siempre blanco puro (`#FFFFFF`) y ocupa al menos el 60% de la composición. Los tonos crema, verde, lavanda, rosa o amarillo se reservan para muestras de color, etiquetas, detalles y superficies pequeñas; no sustituyen al blanco como lienzo del portfolio.

## Paletas de referencia floral (segunda comparación)

La segunda versión sustituye la comparación inicial por tres combinaciones tomadas de las láminas compartidas por Francis:

| Dirección | Colores de referencia | Uso de botones |
| --- | --- | --- |
| Teal meadow | `#204654`, `#CAFFA6`, `#A9E0F1`, `#F7F9E1` | Teal profundo con etiqueta blanca. |
| Jardín lavanda | `#CBD83B`, `#A88AED`, `#FFFEEC`, `#4B63B6` | Negro `#171717`: alternativa formal. |
| Flores retro | `#A6B13C`, `#F1E69F`, `#FB9FC5`, `#AA9FBE` | Verde brass con etiqueta oscura. |

## Comparación enfocada (tercera comparación)

Se sustituyen las tres muestras de la página por las direcciones solicitadas para comprobar cada color protagonista por separado:

| Dirección | Color protagonista | Botón con texto blanco |
| --- | --- | --- |
| Brass | `#A6B13C` | Oliva profundo `#65731B` |
| Butter Yellow | `#F1E69F` | Mostaza profundo `#7B7118` |
| Blue | `#4B63B6` | Azul profundo `#354B9B` |

Para la dirección Brass, el verde queda reservado únicamente para los CTAs: **Book a call** y botón primario. La tipografía, navegación, foco y detalles estructurales usan tinta neutra `#4B4236`.

## Sistemas a comparar

Vista local: `web/diseno-sistema-final/index.html`.

- **Brass / Personal:** blanco como base, tinta cacao `#4B4236` y oliva `#65731B` sólo para CTAs.
- **Noir / Formal:** blanco como base, tinta y CTAs negros `#151515`, superficies grises `#F2F2F2`.

Ambos conservan Manrope, DM Mono, firma provisional, botones de 44 px y el rollover vertical sin líneas bajo los enlaces de navegación.

## Firma e identidad en el header

Dos variantes añadidas a `web/diseno-sistema-final/index.html`:

- **Brass / Personal** y **Noir / Formal:** comparten exactamente la misma cápsula compacta y centrada. La marca es un monograma `FD` dentro de un anillo fino; al hover el anillo se completa y el monograma rota levemente hacia el verde Brass. No hay líneas ni divisores internos.
- Junto al monograma vive una única etiqueta dinámica en Manrope: inicia en `Francis Daniella` y alterna después **Product Designer**, **Design Systems** y **AI Workflows**. El comportamiento se inspira en el header de Carme: identidad y roles que se relevan verticalmente, sin separarse visualmente.

El ciclo se aplica a ambas propuestas y se detiene cuando la persona prefiere reducir movimiento. Las frases alternativas sirven para ampliar el rol sin inventar títulos nuevos: describen el tipo de trabajo ya presente en el portfolio. En pantallas muy estrechas se conserva el nombre y se oculta el ciclo para evitar que el header se comprima.

## Disponibilidad y ubicación

Ambos headers ahora incluyen un indicador de contexto inspirado en el patrón observado en Leo Marlowe: punto de estado y hora local.

- Texto visible: **VZLA + hora local**, actualizado en el navegador.
- Hover y foco: cápsula verde **Disponible para nuevos proyectos**.

El punto verde pulsa de forma suave. El tooltip se desactiva visualmente cuando se solicita reducir movimiento.

## Header probado

- Cápsula: centrada, de ancho intrínseco y 64 px de alto en escritorio; conserva aire alrededor de cada grupo, sin estirarse al ancho del contenedor.
- Orden: `FD` + identidad dinámica, **Work**, **About**, estado **VZLA + hora local** y **Say hi**. En móvil se ocultan navegación y estado antes de comprimir el conjunto.
- **Say hi:** icono de conversación legible con tres puntos y rollover vertical de etiqueta; al hover recibe una superficie suave, sin flechas ni líneas bajo los enlaces.
- Cuerpo: se mantienen los CTAs compactos ya aprobados, con texto medio, sin borde, sombra pequeña y rollover vertical de etiqueta inspirado en Halaska.
- Accesibilidad: foco visible, CTA siempre disponible en táctil y transiciones reducidas si el sistema pide menos movimiento.
