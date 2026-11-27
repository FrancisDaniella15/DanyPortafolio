# Diseño · «La onda» (portfolio con tema de música)

Fecha: 27 de noviembre de 2026 · Rama: `portfolio-musica` · Web: `web/propuesta-2026/`
Estado: **pendiente de aprobación de Roiner**. Reemplaza a «El sendero» (rama local `sendero`, abandonada).

## Para qué

El portfolio de Dany sirve para conseguir trabajo remoto como Product Designer. Tiene que mostrar su experiencia y su personalidad sin estorbar a quien recluta. La personalidad ya no se cuenta con naturaleza: se cuenta con **música**, que es color y ritmo. A Dany le gusta la música y «todo lo que tenga mucho color» (lo dice su «Sobre mí»).

## La idea en una frase

La página es una canción: una sola onda de sonido, hecha de color detrás de un vidrio acanalado, acompaña todo el recorrido y sube en un crescendo cada vez que cambia el capítulo.

## Referencias

Seis pines que pasó Roiner: ondas de sonido de color difuminado, simétricas y cortadas en franjas verticales sobre fondo claro; y color líquido que late. El inicio actual ya habla ese idioma: `assets/vidrio-lavanda.jpg` movida por `hero-wave.js`. También existe `assets/vidrio-coral.jpg` (rosa, rojo y naranja), que hoy no se usa.

## El recorrido

| Capítulo | Secciones | Cómo está la onda |
| --- | --- | --- |
| 1 · Inicio | Inicio | Como hoy: lavanda, a la derecha del texto. |
| — | *Crescendo 1* | Crece, cubre la pantalla y al bajar deja ver los proyectos. |
| 2 · Trabajo | Aro de proyectos, Proyectos seleccionados, Apps con IA | En calma detrás del contenido. En el aro marca un pulso cada vez que una tarjeta pasa por el centro. |
| — | *Crescendo 2* | Igual que el primero; sale con otro color (coral). |
| 3 · Quién soy | Mi trayectoria, Sobre mí | Baja al tercio inferior para dejar el texto limpio. |
| — | *Crescendo 3* | Más corto; vuelve al lavanda. |
| 4 · Contacto | Contacto | Casi quieta, como una línea: el final de la canción. |

Entre secciones del mismo capítulo el scroll es normal: la onda solo cambia de altura y de intensidad por detrás. **Tres crescendos, no seis**, para que cada uno pese.

## Objetivos

1. Una sola escena continua: la onda no desaparece ni se corta entre secciones.
2. Transiciones con peso en los tres cambios de capítulo.
3. Mismo nivel visual que el inicio actual: la onda sale de las imágenes de vidrio reales, no de formas dibujadas con código.
4. El aro de proyectos se conserva tal como gira hoy.

## Lo que no se hace ahora

- El disco (idea 2) y las franjas como transición (idea 3).
- Las páginas de caso (Carbon, Sozialens, PortalFi): siguen como están.
- Textos nuevos, cifras o capturas: no se inventa nada.
- El kit para que Dany siga sola con Codex: se retoma al terminar esto.
- Publicar el sitio.

## Lo que sería un fracaso aunque «funcione»

- Que el color dificulte leer un texto o ver una imagen de proyecto.
- Que los crescendos cansen, mareen o hagan sentir que el scroll no responde.
- Que parezca un fondo animado genérico en lugar de una onda de sonido.
- Que quede cualquier resto del tema de naturaleza (la mariposa y el destello del prado que hoy aparecen al cargar).

## Restricciones

- Los tokens del sistema de diseño (`design-system/tokens.css`) no se cambian; los nuevos se agregan.
- Sin franjas ni bordes de color de acento, sin gradientes decorativos ni glow en la interfaz (botones, tarjetas, paneles). El color vive solo en la onda.
- La página sigue siendo HTML, CSS y JS sin compilación. Cualquier librería nueva se justifica en el plan.
- Debe leerse con «reducir movimiento» y con JavaScript apagado.
- Se revisa en 1440 × 900 y 390 × 844.

## Caminos que se consideraron

1. **La onda continua** — una sola onda de fondo que hace crescendo entre secciones. *Elegida.*
2. **El disco** — el aro gira alrededor de un disco de color que crece y llena la pantalla. Es el «giro» más literal, pero el disco es un objeto nuevo que compite con las tarjetas.
3. **Las franjas** — la pantalla se corta en tiras, tipo ecualizador. Vistosa, pero es un efecto de transición, no una escena continua.
4. **Onda + disco solo en Proyectos** — punto medio que pidió ver Roiner. Yo la recomendé; él eligió la 1.

Roiner eligió **solo onda** el 27 de noviembre de 2026, tras ver el recorrido completo de las dos variantes: le gusta cómo se ve la onda y cómo hace la transición, y dudaba de que el disco valiera la pena al aparecer los proyectos.

## Decisiones mías (no las pidió nadie; se pueden cambiar)

- El crescendo retiene el scroll un instante, igual que ya lo hace el aro. Motivo: Roiner pidió transiciones con peso y Dany ya había elegido una transición de ese tipo («Pausa»).
- Colores: se empieza con las dos imágenes que existen, lavanda (capítulos 1, 2 y 4) y coral (capítulo 3).
- Se quitan la mariposa y el destello del inicio.
- Historias con prefijo `M` (M1, M2, M3) para no confundirlas con las H de «El sendero».

## Lo que se decide al construir

- La técnica exacta para que la onda cubra la pantalla (más amplitud, acercar la imagen o ambas) y sus tiempos. Se ajusta mirando el resultado en M1.
- Si los crescendos se hacen con el JS propio de la página (como el aro) o con GSAP ScrollTrigger.

## Historias

Entorno de todas: **solo local**. Cada una se revisa en Ego Lite.

### M1 · La onda de fondo y el primer crescendo (talla M)
Es la primera que se construye y la que Roiner y Dany miran antes de seguir.

- **M1-1** Al cargar la portada en 1440 × 900, la onda lavanda se ve en el inicio con la misma imagen y el mismo movimiento que hoy, y el texto del inicio se lee completo.
- **M1-2** Al bajar, la onda sigue visible detrás del contenido: no hay corte ni franja blanca entre el inicio y el aro de proyectos.
- **M1-3** Entre el inicio y el aro hay un crescendo: la onda crece hasta cubrir toda la pantalla y, al seguir bajando, deja ver el aro. Al subir ocurre al revés.
- **M1-4** En el aro, cada vez que una tarjeta pasa por el centro la onda marca un pulso visible detrás de ella. El aro gira igual que hoy.
- **M1-5** El enlace «Proyectos» del menú y el botón «Explora mi trabajo» llevan a Proyectos seleccionados y la pantalla queda limpia, sin la onda cubriéndola.
- **M1-6** Al cargar ya no aparecen la mariposa ni el destello.
- **M1-7** Con «reducir movimiento» la onda es una imagen fija, no hay crescendo y todo el contenido se lee.

### M2 · El resto del recorrido (talla M)
- **M2-1** En Proyectos seleccionados y en las apps con IA la onda sigue detrás, en calma, y no dificulta leer los títulos ni ver las imágenes.
- **M2-2** Entre las apps y «Mi trayectoria» hay un segundo crescendo y la onda sale de él en coral.
- **M2-3** En «Mi trayectoria» y «Sobre mí» la onda queda en el tercio inferior y los textos se leen sin color detrás.
- **M2-4** Entre «Sobre mí» y Contacto hay un tercer crescendo; en Contacto la onda queda casi quieta, como una línea, y vuelve al lavanda.
- **M2-5** «Ver toda mi trayectoria» se despliega como hoy y la onda no se descoloca.
- **M2-6** El cambio de idioma EN / ES funciona en toda la página.

### M3 · Pulido (talla M)
- **M3-1** En 390 × 844 la onda acompaña toda la página, los tres crescendos funcionan y ningún texto queda ilegible.
- **M3-2** Con «reducir movimiento» no hay animación ni crescendos y la página completa se lee.
- **M3-3** Con JavaScript apagado la página completa se lee y el inicio muestra la imagen de vidrio fija.
- **M3-4** Con el teclado (Tab) se llega a todos los enlaces, el foco siempre se ve y ninguna escena lo atrapa.
- **M3-5** Al cruzar los crescendos el scroll no da saltos (sin tareas largas repetidas de más de 50 ms en el panel de rendimiento).
- **M3-6** Las páginas de caso abren y vuelven a la portada como hoy.
