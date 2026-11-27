# Imágenes del sendero · cómo generarlas

27 de noviembre de 2026. Son las imágenes fuente del inicio nuevo del portfolio: un campo de girasoles con tepuyes al fondo, en el mismo estilo del valle de flores que Dany ya generó.

Se generan **por capas** para que el inicio tenga profundidad real: al bajar, los girasoles del frente se mueven distinto que las colinas y los tepuyes.

## Estado · generadas el 27 de noviembre

Se generaron en una sola conversación de ChatGPT, con la cuenta de Roiner, usando los textos de abajo. Todas salen a 1536 px de lado mayor, el máximo de la herramienta; se amplían al preparar la web.

| Archivo | Qué es |
| --- | --- |
| `01-escena-completa.png` | La escena de referencia, con girasoles. |
| `02-fondo-sin-girasoles.png` | El mismo encuadre sin girasoles. Es el fondo del inicio. |
| `03-girasoles-frente.png` | Franja de girasoles con transparencia (2172 × 724). **Ya no se usa en el sitio**: Roiner pidió quitar los girasoles del inicio. |
| `04-fondo-vertical.png` | El fondo recompuesto en vertical, para móvil. |
| `05-cumbre.png` | La vista desde la cima, para la sección de contacto. |
| `vista-capas-unidas.jpg` y `vista-capas-unidas-vertical.jpg` | Cómo se ven fondo y girasoles juntos. Solo para revisar. |
| `alternativas/03-girasoles-densos-magenta.png` | Otra franja de girasoles, más densa y alta, sobre fondo magenta. |

Dos cosas salieron distintas a lo pedido y no son problema:

- ChatGPT redibujó los girasoles de la capa 3 en vez de recortarlos de la escena, así que no coinciden uno a uno con la imagen 1. No importa: el inicio se arma con el fondo (2) más la franja (3), no con la imagen 1.
- Para móvil solo hizo falta el fondo vertical; la franja de girasoles es la misma.

Falta que Dany las vea y diga si son su mundo: tepuyes, cascada lejana y tono general.

## Antes de empezar

- Hazlo todo en **una sola conversación** de ChatGPT, en orden. Así las capas salen de la misma escena.
- Adjunta en el primer mensaje la imagen de estilo: `web/propuesta-2026/assets/paisaje-hero-mejorado.png`.
- Genera dos o tres variantes de la imagen 1 y elige la mejor antes de seguir. Esa elección es de Dany: es su identidad.
- Descarga cada imagen con el botón de descarga (PNG original, no captura de pantalla) y cópiala directo a esta carpeta con el nombre indicado. No las pegues en un chat: en este proyecto ya hubo imágenes que llegaron cortadas por ese camino.

## Cómo se generaron (para repetir o variar)

### 1 · Escena completa → `01-escena-completa.png`

```text
Usa la imagen adjunta solo como referencia de estilo: el mismo acabado de render 3D pictórico y limpio, luz suave, colores vivos pero suaves y cielo despejado. No copies su composición.

Crea una imagen horizontal 3:2, en la mayor resolución disponible, de un paisaje amplio y sereno:

- Cielo: despejado, sin ninguna nube, degradado suave de azul muy claro arriba a casi blanco cálido en el horizonte. El cielo ocupa algo más de la mitad superior de la imagen.
- Fondo: dos o tres tepuyes lejanos (montañas de cima plana y paredes verticales, como los de la Gran Sabana de Venezuela), con bruma lila azulada en la base. El más grande queda en el tercio derecho de la imagen. De uno de ellos cae una cascada muy fina y lejana.
- Plano medio: colinas verdes suaves y onduladas, con franjas de flores silvestres lilas y amarillas. Un sendero angosto de tierra clara serpentea desde el centro del borde inferior y se pierde a lo lejos en dirección a los tepuyes.
- Primer plano: una franja de girasoles grandes y nítidos en el borde inferior, más altos y densos hacia la esquina inferior derecha y más bajos hacia la izquierda. Miran hacia la cámara, apenas girados hacia la luz. El sendero pasa entre ellos.
- Composición: los dos tercios izquierdos de la mitad superior deben ser solo cielo, sin montañas ni flores, porque ahí irá un titular. Nada importante pegado a los bordes.
- Luz de mañana desde la izquierda, sombras suaves. Mucha profundidad: primer plano nítido y fondo con bruma atmosférica.
- Sin personas, sin animales, sin texto, sin logotipos, sin marcas de agua y sin marco.
```

Se acepta si: la zona superior izquierda es cielo limpio, los tepuyes se reconocen como tepuyes, los girasoles se ven reales y nítidos, el sendero se distingue y el conjunto se siente del mismo mundo que el valle de flores.

### 2 · Fondo sin girasoles → `02-fondo-sin-girasoles.png`

```text
Edita la escena completa que elegimos. Mantén exactamente el mismo encuadre, tamaño, cielo, tepuyes, colinas, sendero, luz y colores.

Quita por completo los girasoles del primer plano. En su lugar continúa las colinas verdes con pasto y flores silvestres pequeñas, y el sendero, de forma natural. No cambies nada más.
```

### 3 · Girasoles del frente → `03-girasoles-frente.png`

```text
A partir de la escena completa que elegimos, entrégame solo los girasoles del primer plano, con sus tallos y hojas, exactamente en la misma posición, tamaño y encuadre que tienen en la escena.

Fondo transparente (PNG con transparencia). Todo lo demás debe quedar transparente: sin cielo, sin colinas, sin sendero y sin sombras en el suelo. Bordes limpios, sin halo.
```

Si no entrega transparencia, pide lo mismo «sobre un fondo liso de color magenta puro (#FF00FF)». Ese fondo se quita después sin problema.

## Móvil y cumbre


### 4 · Fondo vertical para móvil → `04-fondo-vertical.png`

```text
Crea la versión vertical 2:3 de la segunda imagen de esta conversación (la escena sin girasoles), con el mismo estilo, luz, colores y elementos, recompuesta para la pantalla de un teléfono:

- Cielo despejado en la mitad superior, sin nubes, porque ahí irá un texto.
- El tepuy grande con su cascada fina a la derecha, a media altura, con la bruma lila en la base, y los tepuyes lejanos a su izquierda.
- Las colinas verdes con franjas de flores lilas y amarillas en la mitad inferior.
- El sendero de tierra sube serpenteando desde el centro del borde inferior.

Sin girasoles, sin personas, sin texto y sin marcas de agua.
```

### 5 · La cumbre → `05-cumbre.png`

```text
Mismo estilo y mismo mundo que la escena anterior. Imagen horizontal 3:2, en la mayor resolución disponible: la vista desde la cima plana de un tepuy en la hora dorada, con luz cálida y suave.

- Primer plano, en el borde inferior: el borde rocoso de la cima, con pasto bajo y unos pocos girasoles pequeños.
- Abajo y a lo lejos: el valle de colinas verdes, con el sendero ya pequeño, y otros tepuyes en el horizonte sobre un mar de bruma.
- Cielo despejado y cálido, de amarillo mantequilla muy claro cerca del horizonte a azul claro arriba. Ocupa la mitad superior y queda vacío, porque ahí irá un titular.
- Sin personas, sin texto, sin marcas de agua y sin marco.
```

## Qué pasa después

Con las imágenes 1, 2 y 3 en esta carpeta se rehace el inicio: se amplían, se separan cielo, tepuyes y colinas, se optimizan para web y se arma la escena con sus transiciones. Diferencias pequeñas de posición entre capas no importan; se corrigen al integrarlas.

Pendiente de confirmar con Dany: si sus montañas son tepuyes y si quiere la cascada lejana. Ambas cosas se quitan del texto de la imagen 1 sin afectar el resto.
