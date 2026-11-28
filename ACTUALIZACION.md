# Actualización · 27 de noviembre de 2026

## La onda: el portfolio pasa al tema de música (rama `portfolio-musica`)

La dirección ya no es la naturaleza sino la música. El diseño está en [estrategia/diseno-musica-2026-11-27.md](estrategia/diseno-musica-2026-11-27.md) y el avance por historias en [estrategia/historias/](estrategia/historias/README.md).

**Hecho (historia M1)** en `web/propuesta-2026/`:
- La onda de vidrio lavanda dejó de ser solo del inicio: es un fondo fijo para toda la portada (`onda.js`, que reemplaza a `hero-wave.js`).
- Entre el inicio y el aro de proyectos hay un crescendo: el inicio se queda quieto, la onda crece hasta cubrir la pantalla y al bajar deja ver el aro.
- En el aro, la onda marca un pulso cada vez que un proyecto pasa por el centro. El giro no cambió.
- Se quitaron la mariposa y el destello que aparecían al cargar.
- Sin JavaScript o con «reducir movimiento» la portada queda como antes: imagen fija en el inicio.

**Cómo verlo:** abrir `web/propuesta-2026/index.html` en el navegador y bajar despacio. Los números que se afinan a ojo (cuánto sube, cuánto se oscurece, la fuerza del pulso) están con nombre al inicio de `onda.js`.

**Pendiente:** M2 (el resto del recorrido, con los otros dos crescendos y el color coral) y M3 (móvil, teclado y fluidez).

## 3 de noviembre de 2026 · Estructura de información con el sistema actual

Se completó [el prototipo Brass / Noir](web/prototipo-portfolio/index.html) con seis bloques: inicio, proyectos, apps con apoyo de IA, perfil y trayectoria, herramientas y contacto. Los tres proyectos abren su caso, la trayectoria se despliega y el correo se puede copiar. El selector visual conserva el caso abierto. Se mantienen los textos y aportaciones confirmados; no se añadieron capturas, métricas ni lanzamientos inventados.

La [estructura aplicada](contenido/estructura-aplicada.md) relaciona secciones, contenido, componentes y fuentes. La [guía del prototipo](web/prototipo-portfolio/LEEME.md) recoge cinco pruebas de lógica superadas y la revisión visual pendiente. La web principal con intro HELLO no se modificó.

## Historial · 1 de noviembre de 2026

Resumen de lo que se hizo en esta sesión, cómo probarlo y qué queda pendiente. Para el detalle de cada parte, ver [web/LEEME.md](web/LEEME.md).

## Qué se hizo

### 1. Orden del proyecto
- **Carpetas nuevas:** `web/` (la página), `contenido/` (textos y casos), `estrategia/` (documento de trabajo, brief, plan, estructura), `identidad/` (logo elegido) y `referencias/` (imágenes y análisis).
- **`_descartado/`:** guarda todo lo que ya no se usa, con la estructura de carpetas original: el boceto inicial, la versión con girasoles, el escritorio dibujado en código, las exploraciones de logo y los borradores superados.
- **[README.md](README.md):** funciona como índice de todo el proyecto.

### 2. La web nueva (`web/`)
- **Página real de una sola entrada** (`index.html`): hero, proyectos, trabajo reciente, sobre mí, herramientas, contacto y vista de caso de estudio.
- **Dos modos de color**, Claro y Cálido, que se eligen en el dock y se recuerdan en el navegador.
- **Hero con fotos del escritorio generadas por Dany** (una por modo, con el mismo encuadre). La herramienta las entrega a 1536 × 1024 como máximo, así que se escalaron ×4 con IA (Real-ESRGAN) y se exportaron en WebP en varios tamaños (`web/assets/hero/`).
- **Navegación:** arriba solo queda la firma, para no tapar el monitor de la foto, y los enlaces viven en un dock flotante abajo al centro.

### 3. Intro HELLO (elegida: «E3 · Y sobre la tecla»)
1. Las teclas HELLO reales de Dany (recortadas de sus imágenes, en `web/assets/hello/`) entran desde la derecha.
2. Se detienen con la O justo encima de su tecla.
3. H-E-L-L se disuelven y la O cae, da un rebote y encaja en la O del teclado de la foto.
4. Mientras tanto, la escena pasa de desenfocada a nítida.

Las otras opciones probadas siguen en `web/pruebas-hello/` por si se quiere cambiar.

### 4. Del hero a Proyectos (elegida: «3 · Pausa»)
- **Cómo funciona:** en escritorio y tablet en horizontal, la escena sigue al scroll. La cámara se acerca al espacio vacío de la alfombrilla, la mesa se funde con el fondo y los proyectos aparecen en su sitio, de difuminados a nítidos. Ya nítidos, se quedan fijos un tramo para que la inercia no se los lleve, y luego el scroll es normal.
- **Antes se probó «1 · Un gesto»:** quedó descartado a favor de «Pausa». Las tres formas siguen en `web/pruebas-scroll/`.

### 4b. Resoluciones
- **Escena completa:** desde 900 px de ancho en horizontal (escritorio y tablet en horizontal).
- **Encuadre:** la foto se ve entera de arriba a abajo (monitor y teclado completos). En pantallas panorámicas, el hueco de la derecha lo cubre una prolongación del escritorio generada a partir del borde de la foto. Solo en 21:9 se recorta el teclado.
- **Texto del hero:** se coloca en el hueco libre entre el monitor y el teclado, y se reduce un poco en pantallas anchas y bajas para no montarse sobre el teclado.
- **Tablet en vertical y móvil:** usan el diseño compacto (el móvil se definirá aparte).

### 5. En paralelo: `exploracion-hero/`
Francis subió a GitHub, en paralelo, una carpeta con exploraciones visuales del hero y un prototipo de transición (`exploracion-hero/`, ver su README). Se integró sin cambios y no afecta a `web/`.

## Cómo probarlo

1. Desde la raíz del proyecto, levantar el servidor local:
   ```bash
   python3 -m http.server 4173 --directory web
   ```
2. Abrir en el navegador:
   - **Web:** http://localhost:4173/
   - **Pruebas del HELLO:** http://localhost:4173/pruebas-hello/ (opciones `?v=b`, `?v=e`, `?v=e3`, `?v=e3c`, `?v=e3z`)
   - **Pruebas del scroll:** http://localhost:4173/pruebas-scroll/ (opciones `?v=gesto`, `?v=iman`, `?v=pausa`)
3. Qué revisar en la web, en una ventana de escritorio (por ejemplo 1440 × 900):
   - [ ] Al cargar se reproduce el HELLO y la O encaja en su tecla. «Saltar intro» o Esc lo saltan, y «Repetir el hello» (footer) lo vuelve a reproducir.
   - [ ] Al hacer scroll, la cámara se acerca al espacio en blanco y los proyectos aparecen nítidos y se quedan fijos un momento antes de seguir con el scroll normal.
   - [ ] Al volver a subir, la escena regresa al hero.
   - [ ] En pantalla completa (por ejemplo MacBook Pro 16" o 1920 × 1080) se ven el monitor y el teclado completos.
   - [ ] En ventanas bajas (por ejemplo 1000 × 575) y en tablet horizontal (1024 × 768), el texto del hero no se monta sobre el teclado.
   - [ ] En el dock, «Proyectos» reproduce la transición, «Sobre mí» y «Contacto» saltan directo, y la firma vuelve al inicio.
   - [ ] Al abrir un caso (por ejemplo Carbon) y volver, la página queda en Proyectos.
   - [ ] Claro/Cálido cambia las fotos y los colores.
4. Si el navegador muestra una versión vieja, forzar la recarga (Cmd + Shift + R). Los archivos llevan `?v=`, pero el HTML puede quedar en caché.

## Dónde está cada cosa (código)

- **`web/index.html`:** página.
- **`web/site.css`:** estilos, modos, dock e intro.
- **`web/desk.js`:** encuadre de la foto e intro HELLO.
- **`web/scroll-fx.js`:** transición del hero a Proyectos (variante «Pausa»).
- **`web/site.js`:** modos, header, casos de estudio y detalles.
- **`web/content.js`:** contenido de los casos.
- **Medidas de las teclas en la foto** (para la intro): en `referencias/hero-hello/LEEME.md`. Si se cambian las fotos, hay que volver a medirlas.

## Pendiente

- **Móvil:** se definirá aparte. Hoy usa el diseño compacto (texto arriba y franja del teclado debajo), sin la transición del scroll. La tablet en vertical también usa el diseño compacto.
- **Derechos de imagen:** la foto incluye la portada de *A Hard Day's Night* de The Beatles. Revisarlo antes de publicar.
- **Logo:** falta el archivo original del logo 3A; la firma usa la fuente Caveat mientras tanto.
- **Proyectos:** faltan las capturas reales; las tarjetas muestran «Capturas en preparación».
- **Lanzamiento:** faltan el enlace de agenda, el CV, la versión en inglés y la publicación. Lanzamiento objetivo: 20 de noviembre de 2026.
- **Calidad de las fotos:** si se consiguen los PNG originales de las fotos (sin recomprimir), re-exportarlos mejora un poco la calidad.
