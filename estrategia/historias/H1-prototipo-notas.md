# H1 · Notas de construcción

Tercera versión, del 28 de noviembre de 2026: el recorrido es un video que el scroll mueve. El plan original (`H1-prototipo-plan.md`) vale para la estructura de `propuesta-sendero/`, el idioma, el mini mapa y la transición al caso.

## Decisiones

- **El mundo.** Detrás de toda la página hay un paisaje fijo (`.mundo`, en `css/secciones/mundo.css`): un lienzo 16:9 que siempre cubre la pantalla, con cuatro pósters y cuatro videos. El contenido va encima. Solo el pie es papel blanco.
- **El scroll manda.** `js/sendero/mundo.js` no reproduce los videos: traduce el scroll al segundo de cada clip. Al bajar la cámara avanza; al subir, retrocede. Arriba del todo corre un bucle del valle con viento.
- **Los tramos.** Tramo 1 (valle → proyectos): la cámara avanza por el sendero. En los proyectos espera quieta. Tramos 2 y 3 (proyectos → cumbre): vuela hacia el tepuy de la cascada, sube por su pared y llega a la cima. Cada tramo empieza en el último fotograma del anterior.
- **Cómo se hicieron los clips.** En Google Flow, a partir del valle y la cumbre ya aprobados. Las peticiones y lo aprendido están en `referencias/sendero/LEEME.md`. Se preparan para la web con `bash referencias/sendero/preparar-video.sh` (un fotograma completo cada 6, dos anchos, y los pósters salen del propio video para que no se note el cambio).
- **El bucle del inicio se corrige al prepararlo.** El clip de Flow temblaba: saltos de hasta 3,7 px entre fotogramas y texturas que parpadean. Roiner lo notó dos veces; dejar fijo solo el fondo no bastó. `referencias/sendero/preparar-bucle.py` deja fijos el cielo, los tepuyes y el sendero, y pasa el pasto a un vaivén 2,5 veces más lento, promediado en el tiempo (salto máximo entre fotogramas: 0,08 px). Para comprobar un clip «quieto» se mide el salto entre fotogramas en una zona que no debería moverse.
- **Caché.** `main.js` importa los módulos con el mismo `?v=` de `index.html`, y los videos llevan `VERSION_VIDEO` (en `mundo.js`). Se suben cuando cambia algo, para que una recarga normal traiga lo nuevo.
- **Los masters no están en el repo.** `referencias/sendero/video/` (45 MB) está en `.gitignore`; se pueden volver a bajar del proyecto «Dany · El sendero» de Flow. Lo que usa la web está en `propuesta-sendero/video/` (32 MB).
- **Encuadre del inicio.** El lienzo va bajado (13 % de la pantalla; 30 % en teléfonos) y su borde superior se funde con `--cielo-video`, el azul de arriba de los videos: así el texto tiene más cielo. Al avanzar, el lienzo sube a su sitio.
- **Teléfono.** El 16:9 se recorta en vertical; `TRAMOS[].foco` en `mundo.js` dice qué parte horizontal se sigue en cada tramo. Carga los clips de 1280 px.
- **Contenido como paradas** (`css/secciones/paradas.css`). Dos tratamientos: texto grande y suelto donde el cuadro tiene cielo (proyectos, frase, contacto) y panel de vidrio (`.vidrio`) para lo que lleva párrafos (trayectoria, sobre mí). Nada de tarjetas blancas ni de desenfocar todo el paisaje: Roiner lo eligió entre tres bocetos (`estrategia/boceto-tratamientos.jpg`).
- **Reparto del video.** El tramo 1 dura desde el inicio hasta el cuarto proyecto; el tramo 2 corre durante «Mi trayectoria» y el 3 durante «Sobre mí», cuyos paneles quedan fijos (`position: sticky`) mientras la cámara vuela. El cambio del clip 1 al 2 ya no queda escondido: se nota un salto leve en las flores.
- **Textos.** Trayectoria y sobre mí son los aprobados de `propuesta-musica/`, sin cambios. El proyecto con caso lleva un botón con flecha, sin etiqueta nueva.
- **Cumbre.** El contenido entra cuando la cámara ya se asentó arriba. Sin JavaScript la sección usa su propia imagen (`cumbre-*.webp`).
- **Sin movimiento.** Con «reducir movimiento», ahorro de datos o sin GSAP no se carga ningún video: el póster cambia según la sección que se lee y la frase va como bloque normal sobre el velo.
- **Sin girasoles en el inicio.** Solo aparecen unos pocos en la cima.
- **Texto del inicio, barra superior, mini mapa y caché (`?v=`).** Sin cambios respecto de la versión anterior.

## Revisado por quien construyó (no cuenta como verificación)

Capturas con Ego en 1440 × 900 y 390 × 844 de todo el recorrido, con «reducir movimiento» y con JavaScript apagado. Los cuatro clips cargan, el video sigue al scroll en los dos sentidos y no hay scroll horizontal. **No se pudo medir la fluidez**: hay que sentirla en un equipo real, sobre todo el velo encima del video.

## Pendiente

- Que Roiner lo vea andando y diga si el ritmo y el velo van bien.
- Verificador independiente e informe de H1.
- Dany no ha visto las imágenes ni los videos.
- Sozialens y PortalFi siguen sin enlace hasta H2. Faltan las apps con IA y el historial completo de trayectoria.
- Si el sendero se queda corto para cuatro proyectos, se puede alargar con uno o dos clips más de Flow.
