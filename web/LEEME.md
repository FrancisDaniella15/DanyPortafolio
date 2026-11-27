# Web · Francis Daniella

## Abrir

**Prueba nueva · 3 de noviembre:** [prototipo-portfolio/index.html](prototipo-portfolio/index.html) aplica Brass y Noir a la estructura de contenido completa. Su [guía](prototipo-portfolio/LEEME.md) describe el alcance. Esta prueba es independiente de la web con intro HELLO documentada a continuación.

**Comparativa Figma · 9 de noviembre:** [comparativa-figma/index.html](comparativa-figma/index.html) presenta dos direcciones pulidas con los textos y proyectos actuales. Es una vista de evaluación para elegir la composición antes de aplicar una versión final a la portada principal.

Doble clic en `index.html`, o con servidor local desde la raíz del proyecto:

```bash
python3 -m http.server 4173 --directory web
```

y abrir http://localhost:4173. No requiere instalaciones; fuentes e imágenes están en `assets/`.

## Estado vigente · 1 de noviembre de 2026

**Intro HELLO → hero (versión «E3 · Y sobre la tecla», provisional).** Al entrar, las teclas HELLO reales de Dany entran deslizándose desde la derecha, con el tamaño de las teclas del teclado, y se detienen con la O justo encima de su tecla. H-E-L-L se disuelven y la O cae en vertical con gravedad, da un solo rebote y encaja en la O del teclado de la foto, mientras toda la escena pasa de desenfocada a nítida. Al encajar aparecen el texto y el header. Funciona igual en móvil, calculando la posición desde el encuadre real de la foto; si la tecla no queda a la vista, HELLO se desvanece sin caer. Se puede saltar con «Saltar intro», un clic o Esc, Enter o espacio. No aparece si se entra con un enlace a una sección ni con «reducir movimiento». «Repetir el hello», en el footer, la vuelve a reproducir. Las demás opciones siguen en `pruebas-hello/` para cambiarla si hace falta.

**Hero con las fotos del escritorio.** Se usan las fotos de Dany (`../referencias/hero-hello/`), mejoradas para web. Se escalaron ×4 con IA (Real-ESRGAN, modelo realesrgan-x4plus) de 1536 a 6144 px y se redujeron a los tamaños web. Se exportaron a WebP en 1200, 1920 y 3072 px (`assets/hero/`), y el navegador elige el tamaño según la pantalla. El texto cae sobre la parte libre de la alfombrilla. Las posiciones de H, E, L y O en la foto están en `index.html` (`.desk__key`, en píxeles de la imagen original).

**Del hero a Proyectos (variante «Pausa»).** Con la escena completa, la escena sigue al scroll con inercia. El texto del hero se va, la cámara se acerca al espacio vacío de la alfombrilla con un leve cambio de perspectiva y la mesa se funde con el fondo de cuadrícula. La sección de proyectos aparece en su sitio, de difuminada a nítida, y se queda fija un tramo para absorber la inercia; después sigue con el scroll normal. «Proyectos» en el dock lleva al final de la pausa (la transición se ve al pasar), «Sobre mí» y «Contacto» saltan directo, y la firma vuelve al hero. No actúa en el diseño compacto ni con «reducir movimiento». Código en `scroll-fx.js`; las otras formas probadas siguen en `pruebas-scroll/`.

**Navegación.** Arriba solo queda la firma, sin barra, para que el monitor de la foto se vea entero; al desplazarse gana un fondo esmerilado. Los enlaces, el selector Claro/Cálido y el CTA viven en un dock flotante abajo al centro. En pantallas estrechas el dock es más compacto y sin CTA (Contacto lleva al mismo sitio); el diseño móvil está pendiente de definir.

**Dos modos.** **Claro** usa la foto blanca y **Cálido** la foto crema; al cambiar de modo, una se funde con la otra. El resto de la página usa los mismos colores. Se eligen en el header y se guardan en el navegador. Cálido es el modo por defecto.

**Sistema visual.**
- **Color:** naranja #EF6A21 como acento, con texto oscuro encima para cumplir contraste.
- **Tipografía:** Instrument Serif en títulos, Instrument Sans en textos y Caveat para la firma y las notas.
- **Componentes:** los botones y la lista de herramientas usan la misma forma de tecla que el hero.

**Resoluciones.** La escena completa se usa en pantallas horizontales desde 900 px de ancho (escritorio y tablet en horizontal). La foto se ve entera de arriba a abajo: el monitor arriba y el teclado completo abajo, con un poco de aire. En pantallas panorámicas (16:9 o más) eso deja la foto más estrecha que la ventana, y el hueco de la derecha lo cubre una prolongación del escritorio (`.desk__edge`, imágenes `assets/hero/escritorio-*-borde.webp`), que repite fila a fila el borde derecho de la foto, donde solo hay mesa. Monitor y teclado quedan centrados. Solo en ultrapanorámicas (21:9) se recorta la parte de abajo del teclado. El texto del hero ocupa el hueco entre monitor y teclado y, si no cabe, se reduce hasta un 55 %. Probado en 1000 × 575, 1024 × 768, 1440 × 900, 1708 × 923, 1728 × 1000, 1728 × 1117 (MacBook Pro 16") y 1920 × 1080.

**Pantallas estrechas o verticales.** El texto va primero y debajo va un recorte de la foto. En móvil, el recorte se centra en las letras de HELLO del teclado; en tablet muestra el teclado, la bandeja y el macropad.

## Archivos

- `index.html`: página completa (inicio y vista de caso).
- `site.css`: estilos y los dos modos (variables en `[data-theme]`).
- `desk.js`: encuadre de la foto e intro.
- `scroll-fx.js`: transición del hero a Proyectos al hacer scroll (variante «Pausa», con la escena completa).
- `site.js`: modos, header, casos de estudio, trayectoria, copiar correo y apariciones al desplazarse.
- `content.js`: contenido de los tres casos.
- `assets/hero/`: fotos del escritorio en tres tamaños por modo.
- `assets/fonts/`: Instrument Sans, Instrument Serif y Caveat, con licencias OFL.

## Pruebas del HELLO

`pruebas-hello/index.html` compara tres entradas al hero sobre el hero real, con la barra inferior (también cambia entre Claro y Cálido):
- **B · Teclas reales:** las teclas HELLO de Dany caen y vuelan en curva hasta su letra del teclado.
- **E1 · Zoom:** HELLO entra de derecha a izquierda; mientras la cámara se acerca a la O (tecla enfocada, teclado algo desenfocado), el teclado de la foto aparece a su alrededor. Luego la tecla se funde con la del teclado y la cámara se aleja.
- **E3 · La O cae**, en dos versiones para comparar 2D y 3D. En ambas, HELLO entra deslizándose con una frenada suave y un ligero fundido, sin rebote. Después H-E-L-L se disuelven en su sitio, en onda desde la O hacia fuera, mientras la O ya empieza a caer. La escena aparece durante la caída y, al encajar la O, aparece el hero.
  - **E3 · Y centrado** (opción por defecto) y **E3 · Y sobre la tecla**: caída 2D con teclas del tamaño de las del teclado. La O cae acelerando, da un solo rebote corto (8 % de la caída) y se asienta; la tecla se hunde en cada contacto y la O se funde con ella. Toda la escena aparece a la vez, de desenfocada y transparente a nítida. Solo cambia dónde aparece HELLO:
    - **Centrado:** en el centro horizontal y en el centro óptico (42 % de la altura). La O cae en un arco suave hasta su tecla; el desplazamiento horizontal va aparte y a ritmo constante.
    - **Sobre la tecla:** desplazado para que la O quede en la vertical de su tecla, a un tercio de la altura. La O cae recta.
  - **E3 · Cae en Z (3D)**: HELLO aparece centrado y a 2,2 veces el tamaño de las teclas, como si estuviera cerca de la cámara. La O baja hasta su tecla mientras se encoge y su sombra se le acerca. La escena se abre desde la tecla de destino con un borde muy suave.

Las teclas HELLO están recortadas de las imágenes de Dany, mejoradas con Real-ESRGAN y con fondo transparente (`assets/hello/`). E1 usa además la foto en 4608 px y una capa de detalle alrededor de la O (`assets/hero/`).

**Límite de calidad:** en la foto original cada tecla mide unos 45 px. Por eso E1 limita el zoom a unos 6 px de pantalla por px original y usa un desenfoque de cámara. E3 y B no necesitan primeros planos de la foto. Para un primer plano nítido de verdad haría falta una foto generada a más resolución (4096 px o más), o un escalado generativo que añada detalle.

La página está pensada para escritorio; la versión elegida se ajustará a móvil al pasarla a `index.html`.

## Prueba de scroll: al espacio en blanco

`pruebas-scroll/index.html` prueba la transición del hero a Proyectos. Al hacer scroll, el texto del hero se desvanece y la cámara se acerca al hueco libre de la alfombrilla, entre el monitor y el teclado, con un leve cambio de perspectiva. El hueco se funde con el fondo de la web (con cuadrícula) y la sección de proyectos aparece en su sitio, de difuminada a nítida. Usa solo la foto real. Hay tres formas de controlarla para comparar:
- **1 · Un gesto:** un solo movimiento de rueda, trackpad o teclado reproduce toda la transición por tiempo (unos 1,5 s) y se detiene en los proyectos ya nítidos; durante la animación se ignora el scroll extra, para que la inercia no se lleve el contenido. Hacia arriba, desde el inicio de los proyectos, vuelve al hero.
- **2 · Imán:** el acercamiento sigue al scroll; al dejar de desplazarse en medio del recorrido, la página se coloca sola en el hero o en los proyectos, y los proyectos aparecen por tiempo al llegar.
- **3 · Pausa:** sigue al scroll; los proyectos se enfocan antes y quedan fijos un tramo, para absorber la inercia antes de seguir con el scroll normal.

Pensada para escritorio; el móvil se definirá aparte. Descartadas: «Hacia el monitor» (la pantalla dibujada no encajaba con la foto) y «La mesa se inclina».

## Pendientes

- **Logo:** la firma usa Caveat mientras falta el archivo original del logo 3A, porque el PNG está dañado.
- **Proyectos:** las tarjetas muestran «Capturas en preparación» hasta tener imágenes reales.
- **Lanzamiento:** faltan el enlace de agenda (por ahora el CTA lleva a Contacto), el CV, la versión en inglés y la publicación. Lanzamiento objetivo: 20 de noviembre de 2026.
- **Derechos de imagen:** la foto incluye la portada de *A Hard Day's Night* de The Beatles, que tiene derechos de autor. Antes de publicar conviene regenerar o retocar esa zona con un disco genérico.

## Historial

Versiones anteriores: girasoles en `../_descartado/web-girasoles/` y escritorio dibujado en código en `../_descartado/web-escritorio-codigo/`. Cambios y notas de esa etapa: [HISTORIAL.md](HISTORIAL.md). Referencias del nuevo hero: `../referencias/hero-hello/`.
