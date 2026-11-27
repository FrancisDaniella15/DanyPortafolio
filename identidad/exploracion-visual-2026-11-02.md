# Exploración visual · Francis Daniella

**Propósito:** comparar tres sistemas visuales nuevos sobre el mismo fragmento de portfolio antes de reemplazar la interfaz actual.

## Cómo revisarlo

Con el servidor local activo, abrir:

`http://localhost:8765/exploracion-sistema/`

La exploración no modifica `web/index.html` ni el sistema actual. Incluye la misma navegación, presentación, dos acciones y tarjeta de proyecto para las tres direcciones.

## Lo observado en las referencias

| Referencia | Hallazgo observable | Fuente identificada | Qué se toma, sin copiar |
| --- | --- | --- | --- |
| ElevenLabs | Jerarquía limpia de sans, mucho aire y contraste por escala más que por color. En la vista revisada, el H1 usa 48 px, peso 300 y tracking negativo. | `Waldenburg` para título y `Inter` para texto/interfaz. Waldenburg es una fuente de marca y no se asume disponible para reutilización. | Precisión, espacios amplios y una interfaz que no compite con el titular. |
| Gilion | Titular sans editorial ancho, ritmo calmado, pocos elementos por fila y color contenido. En la vista revisada, el titular usa 44 px y tracking de -1.32 px. | `ABC Social Regular`, una tipografía comercial/de marca; no se asume disponible para reutilización. | Sans editorial con proporciones abiertas y composición clara. |
| Spencer Gabor | Display en mayúsculas, escala extrema y contraste gráfico. En la vista revisada, los titulares llegan a ~90 px con tracking negativo. | `Futura Now Headline`, tipografía comercial; no se asume disponible para reutilización. | Energía tipográfica y señalética, en una dosis compatible con portfolio de producto. |
| Leo Marlowe | Fondo claro cálido, serif expresiva, color de acento puntual y header en cápsula centrada. En la vista revisada, el H1 usa `Fraunces Variable`, 64 px, peso 400 y tracking -2.24 px. | `Fraunces Variable` es una alternativa abierta disponible mediante Google Fonts. | Contraste entre calidez editorial y estructura de producto; navegación compacta y con respuesta física sutil. |

La inspección de la página permitió revisar la estructura del header y de los botones de Leo Marlowe. El header es fijo, centrado y mide 50 px; combina fondo translúcido, borde tenue, desenfoque de 14 px y sombra corta. Sus enlaces ocultan dos copias del texto en una ventana: al hover/foco una sube y la otra entra desde abajo. Los botones aplican el mismo texto rodante, intercambian el icono en vertical y expanden un círculo de color desde el centro en 450 ms con una curva de desaceleración fuerte. La propuesta 02 incorpora esos **principios de interacción** con colores y contenido propios; no reproduce los recursos ni la identidad de la referencia.

## Tipografías de la exploración

| Propuesta | Titulares | Texto e interfaz | Motivo |
| --- | --- | --- | --- |
| 01 · Editorial táctil | Fraunces | Manrope | El contraste serif/sans crea una voz personal y legible, sin parecer una copia de Leo Marlowe. |
| 02 · Precisión suave | Manrope | Manrope + DM Mono | Un sistema sobrio para demostrar pensamiento de producto, con código/etiquetas discretas. |
| 03 · Señal gráfica | Space Grotesk | Space Grotesk + DM Mono | Una alternativa de gran personalidad que traslada la energía de Futura a una fuente abierta y disponible. |

Las fuentes de esta exploración se cargan desde Google Fonts para comparar visualmente. Si se elige una dirección, el siguiente paso es descargar e incorporar los archivos con sus licencias al repositorio para que el portfolio no dependa de una conexión externa.

## Tres direcciones

### 01 · Editorial táctil — recomendada

Blanco cálido, tinta muy oscura y coral mineral. Usa Fraunces para una voz sensible y Manrope para el sistema. Sus bordes suaves y la interacción compacta del header dan personalidad sin competir con los casos de estudio.

- **Paleta:** `#FFFFFF`, `#171719`, `#6D6B70`, `#DD644E`, `#F4EBE8`.
- **Retícula:** máximo 1120 px, hero de 970 px; escala generosa y lectura centrada.
- **Forma:** cápsulas de 999 px para acciones y header; tarjetas rectas para que el contenido tenga presencia.
- **Movimiento:** desplazamiento de header de hasta 5 px, botones con elevación de 3 px y tarjeta con sombra coral al hover/foco.

Es la mejor candidata para Francis Daniella: conserva humanidad y sensibilidad visual, pero se sostiene como un portfolio de Product Designer que trabaja sistemas complejos.

### 02 · Precisión suave

Blanco, azul iris y una jerarquía modular. Es la alternativa más serena y tecnológica: transmite estructura, método y confianza.

- **Paleta:** `#FFFFFF`, `#15213A`, `#5D6779`, `#5669FF`, `#EFF3FB`.
- **Retícula:** modular, con tarjetas de radio 16 px y controles de radio 10 px.
- **Tipo:** Manrope domina títulos y lectura; DM Mono ordena metadatos.
- **Movimiento:** header fijo en cápsula; texto de enlaces y botones que rueda carácter a carácter; iconos que se intercambian en vertical y relleno circular de 450 ms. El efecto está disponible también con foco de teclado.

Es buena si se quiere enfatizar el trabajo en FinTech, sistemas de diseño e IA por encima de la faceta editorial.

### 03 · Señal gráfica

La alternativa más decidida. Usa mayúsculas, bordes rectos y verde señal para una presencia visual más singular, inspirada en la energía tipográfica de Spencer Gabor, pero aplicada a una interfaz funcional.

- **Paleta:** `#FFFFFF`, `#111212`, `#555B58`, `#C7FF39`, `#E9EEE6`.
- **Retícula:** hero de alineación izquierda y bloques con contorno de 2 px.
- **Tipo:** Space Grotesk con tracking compacto; DM Mono para índices y metadatos.
- **Movimiento:** el contraste está en la composición; los hover son cortos, de borde/sombra, no efectos decorativos.

Es la opción correcta si se busca una marca más visible y cultural. Requiere disciplina para no sacrificar la serenidad en los casos de estudio.

## Reglas compartidas de interacción y accesibilidad

- La animación usa 220–350 ms, con desaceleración suave; no hay rebotes largos ni movimiento continuo.
- Los estados `focus-visible` tienen contorno de 3 px en el color de acento.
- `active` reduce la elevación de botones para confirmar presión sin depender solo del color.
- En táctil se elimina el gesto magnético: la navegación y las acciones permanecen siempre disponibles.
- `prefers-reduced-motion` elimina transformaciones y conserva el contraste de todos los estados.
- En la propuesta elegida se validarán todos los pares de contraste AA con texto real antes de integrarla.

## Siguiente decisión

Elegir una dirección o indicar qué combinar: por ejemplo, «tipografía de la 01 con estructura de la 02». Solo después se trasladará a los tokens y componentes de la página principal.
