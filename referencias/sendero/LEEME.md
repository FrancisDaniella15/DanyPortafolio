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
- Adjunta en el primer mensaje la imagen de estilo: `propuesta-musica/assets/paisaje-hero-mejorado.png`.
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

## Recorrido en video (28 de noviembre de 2026)

Roiner pasó como referencia el video de midudev «Crea una Landing ESPECTACULAR con Claude Code» (código en `midudev/mcp-higgsfield-landing`): el recorrido es un video que el scroll hace avanzar y retroceder. Los clips se generaron en **Google Flow** con la cuenta de Roiner (proyecto «Dany · El sendero»), 720p y 8 s, descargados en 1080p («resolución mejorada», sin costo). Gasto total: 304 puntos, contando los intentos descartados.

| Archivo | Qué es | Modelo | Fotogramas |
| --- | --- | --- | --- |
| `fotogramas/1-valle.png` | Valle en 16:9 (recorte de `02-fondo-sin-girasoles.png`) | — | — |
| `fotogramas/2-media-subida.png` | Último fotograma del tramo 1; parada de proyectos | — | — |
| `fotogramas/2b-frente-al-tepuy.png` | Último fotograma del tramo 2; el tepuy ya grande en pantalla | — | — |
| `fotogramas/3-cumbre.png` | Cumbre en 16:9 (recorte de `05-cumbre.png`) | — | — |
| `video/0-inicio-bucle.mp4` | El valle quieto, con viento en el pasto; empieza y termina igual | Veo 3.1 Fast | inicio y fin: `1-valle` |
| `video/1-valle-a-media-subida.mp4` | La cámara avanza despacio por el sendero | Omni 1.2 Flash | inicio: `1-valle` |
| `video/2-vuelo-al-tepuy.mp4` | La cámara despega y vuela hacia el mismo tepuy de la cascada, que crece en pantalla | Veo 3.1 Fast | inicio: `2-media-subida` |
| `video/3-subida-a-la-cima.mp4` | Llega a la pared, sube junto a la cascada, cruza el borde y se asienta en la cima | Veo 3.1 Fast | inicio: `2b-frente-al-tepuy`, fin: `3-cumbre` |
| `video/vista-previa.mp4` | Los cuatro seguidos, para revisar | — | — |

La carpeta `video/` no está en el repo (pesa 45 MB y está en `.gitignore`): los masters se vuelven a bajar del proyecto de Flow, cada clip en «1080p · Resolución mejorada». Para llevarlos a la web: `bash referencias/sendero/preparar-video.sh`, que escribe `propuesta-sendero/video/` y los pósters de `propuesta-sendero/imagenes/sendero/`.

Lo aprendido al generarlos:

- Si la petición describe cómo termina la toma («al final la cámara está a media subida»), Omni corta a otra toma y cambia el estilo. Funciona describir solo el movimiento: «slow, steady forward dolly… one continuous take… no cuts, no scene change».
- Para unir dos imágenes distintas, Omni 1.2 Flash funde una con otra; Veo 3.1 Fast sí hace el recorrido de cámara. Veo 3.1 Fast deja de estar disponible en Flow el 5 de diciembre de 2026.
- Cada tramo arranca en el último fotograma del anterior, por eso las uniones casi no se notan.
- La primera versión iba de media subida a la cumbre en un solo clip y Roiner la rechazó: a mitad de camino el tepuy se convertía en otro («pareciera que cambia la escena en vez de acercarse más a la cumbre»). Se partió en dos tramos y se le pidió al modelo que la misma montaña se mantenga en cuadro y solo crezca; la pared de roca tapa la vista justo antes de la cima, así el cambio al paisaje del amanecer se siente como llegar arriba.
- Un clip «con la cámara quieta» no sale quieto de verdad: todo el cuadro tiembla un poco y las texturas parpadean. Se arregla al prepararlo con `preparar-bucle.py` (fondo y sendero fijos, pasto lento y promediado en el tiempo), no volviendo a generar.
- Flow a veces responde «No se ha podido generar este vídeo» y devuelve los puntos; al repetir la misma petición funcionó.

Peticiones usadas (en inglés, tal cual):

- **Bucle:** «Locked-off static camera, no camera movement at all. A calm living landscape: the grass and wildflowers sway very gently in a light breeze, thin mist drifts slowly in front of the distant table mountains, the waterfall shimmers softly. Nothing else changes. The last frame is identical to the first so the shot loops seamlessly. Same painterly illustrated style, same light.»
- **Tramo 1:** «A slow, steady forward dolly shot along the dirt path. One continuous take from the first frame to the last: the camera simply travels forward, following the path as it curves between the flower-covered hills, getting gradually closer to the table mountain. The landscape, the painterly illustrated style, the colors and the light stay exactly the same for the whole shot. Flowers and grass sway softly. No cuts, no scene change, no transition, no time jump.»
- **Tramo 2:** «One continuous shot, no cuts. The camera lifts gently off the dirt path and flies straight ahead, low over the flower hills, toward the large table mountain with the waterfall on the horizon. That same mountain stays in the frame for the whole shot, keeps its exact shape and its waterfall, and simply grows steadily larger as the camera gets closer. The meadow hills pass below. Clear blue morning sky with thin mist only at the foot of the mountain. No other mountain appears and the scene never changes. Smooth constant speed. Same painterly illustrated style and same colors as the first frame.»
- **Tramo 3:** «One continuous shot, no cuts and no dissolves. The camera keeps flying straight toward the same large table mountain with the waterfall. The mountain keeps its shape and grows until its rock wall and the waterfall fill the whole frame. Then the camera rises straight up along the cliff face beside the waterfall, clears the top edge of the mountain, and settles on its flat rocky summit with a few sunflowers, looking out over a sea of low clouds and distant table mountains at golden sunrise. We arrive on top of that same mountain; the scene never switches to a different place. Smooth constant motion. Same painterly illustrated style throughout.»
