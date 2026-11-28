# Diseño · «El sendero» y kit de trabajo para Codex

27 de noviembre de 2026. Estado: **pendiente de aprobación de Roiner**. Nada de esto está construido.

> **Corrección del 27 de noviembre, tras ver el prototipo.** Roiner rechazó el aspecto: la ilustración plana dibujada con código se ve escolar y las transiciones no tienen peso. Cambia lo siguiente y manda sobre la sección 5:
>
> - **Imagen:** el inicio usa una imagen generada de nivel profesional (campo de girasoles con tepuyes), en el estilo del valle de flores de Dany y separada en capas. Instrucciones en `referencias/sendero/LEEME.md`. La ilustración plana queda descartada.
> - **Transiciones:** se permiten dos escenas que retienen el scroll un momento: el paso del valle a los proyectos (la cámara entra al paisaje) y la secuencia de proyectos. Dany ya había elegido una transición de este tipo («Pausa»). Con «reducir movimiento» siguen apagadas.
> - **Quién construye lo visual:** el trabajo de diseño y animación no se delega a un modelo más barato.
>
> - **Una sola escena (segunda corrección, mismo día):** el paisaje no desaparece en blanco. El fondo de toda la página es el cielo de la imagen: el paisaje baja, los proyectos van sobre el cielo como hojas blancas y la cumbre emerge de ese mismo cielo. Sin girasoles en el inicio.
>
> - **Recorrido en video (tercera corrección, 28 de noviembre):** el paisaje ya no son capas que se deslizan. Es un video generado con IA entre el valle y la cumbre, y el scroll lo hace avanzar y retroceder (referencia de Roiner: el video de midudev, `youtube A4QYEDQCnaQ`). El inicio se mueve solo en bucle. Detalle en `historias/H1-prototipo-notas.md`.
>
> El recorrido, el contenido, el código por piezas y el kit de Codex no cambian.

## 1. Qué se quiere y por qué

El portfolio de Francis Daniella (Dany Cova) sirve para conseguir empleo remoto como Senior Product Designer. Quien lo visita es un responsable de diseño o producto, o una persona de selección con poco tiempo.

Hoy la versión vigente (`propuesta-musica/`) tiene buen contenido y un sistema visual definido, pero no cuenta una historia: el movimiento vive arriba y el resto queda quieto. Además el repo tiene unas cinco versiones de la web conviviendo, lo que confunde a cualquier IA que lo abra.

Se piden dos cosas:

1. Una página con una historia, pulida y con transiciones que impacten, hecha con lo que es de Dany: **montañas, naturaleza, girasoles y música retro en vinilo**.
2. Un código ordenado que Dany pueda seguir iterando sola desde **Codex en la app de escritorio de ChatGPT**, con sesiones de un solo objetivo y un modelo recomendado por tarea.

## 2. Metas, no metas y lo que sería un fracaso

**Metas**
- En 30 segundos se entiende qué diseña Dany, se ve un proyecto y se encuentra cómo contactarla.
- La historia del sendero se siente de principio a fin, en escritorio y en móvil.
- Dany puede pedir un cambio típico a Codex (un texto, un proyecto nuevo) y sale bien al primer intento.

**No metas (fuera de este trabajo)**
- Publicar el sitio o elegir hosting.
- Redactar el CV en PDF, casos nuevos o textos nuevos. El contenido aprobado no cambia.
- Audio real. El tocadiscos gira, pero no suena hasta que Dany dé una lista o pistas.
- Mover o borrar las carpetas antiguas del repo.

**Sería un fracaso si**
- La animación estorba a quien solo quiere ver proyectos o contactar.
- Aparecen cifras, testimonios o cargos que Dany no confirmó.
- El sitio no se puede leer con «reducir movimiento» activado o sin JavaScript.
- Codex necesita leer medio repo para hacer un cambio pequeño.

## 3. Caminos considerados

| Camino | Qué es | Por qué sí o por qué no |
| --- | --- | --- |
| Entre pantallas | El vidrio acanalado se abre y deja ver los proyectos. | Descartado: Roiner no lo reconoce como identidad de Dany. |
| Lado A, lado B | La página es un vinilo; los proyectos son pistas. | Memorable, pero la metáfora puede pesar más que el trabajo. |
| Girasol | La página actual con tres detalles vivos. | Segura; cuenta poca historia. |
| **El sendero** | La página es una subida del valle a la cumbre. | **Elegido por Roiner.** La historia y la experiencia avanzan juntas. El vinilo vive en «Sobre mí». |

## 4. El recorrido

El orden es el que conviene para buscar empleo: primero el trabajo, después quién es.

| Punto | Sección | Contenido (el ya aprobado) |
| --- | --- | --- |
| Valle | Inicio | Saludo, rol, titular, descripción y botón a proyectos. Suma tres datos que hoy están en la franja que corre: 6+ años, FinTech y DeFi, sistemas de diseño. |
| 4 paradas | Proyectos | Carbon Terminal, Sozialens, PortalFi y Lode, en la grilla de dos columnas actual. Las tres primeras abren su caso; Lode sigue sin caso. |
| Mirador | Apps con IA | Gugú, Camvert y Fablo, con el texto actual. |
| Tramo alto | Trayectoria | Dos etapas resumidas, tabla completa plegada, LinkedIn y CV (desactivado hasta tener el PDF). |
| Refugio | Sobre mí | Texto actual y el tocadiscos. |
| Cumbre | Contacto | «Disponible para trabajar», titular, correo y LinkedIn. Suma una línea de qué busca: Senior Product Designer, remoto, español e inglés. |

Se quita la franja de texto que corre. La sección de herramientas con logos no se incluye; queda como una línea en el refugio si Dany la quiere (ella la pidió al inicio del proyecto, así que decide ella).

## 5. Cómo se ve y se mueve

Decisiones de quien diseña (Claude), a corregir si no convencen:

- **Dos escenas grandes y papel blanco en medio.** El valle y la cumbre ocupan la pantalla completa con la ilustración. Entre ambas, las secciones van sobre el blanco del sistema actual, porque los mockups de los proyectos necesitan fondo limpio.
- **Tramos ilustrados entre secciones.** Franjas bajas que muestran cómo cambia el paisaje al subir: colinas, roca, cima.
- **Mini mapa del sendero.** Una línea punteada con los seis puntos, fija a un lado en escritorio y arriba en móvil. Marca el avance y cada punto es un enlace. Es navegación real, no adorno.
- **Ilustración plana por capas** (cielo, sol, montañas de fondo, montañas medias, colinas, girasoles), cada capa en su propio archivo SVG. Las montañas son de cima plana, como tepuyes. Dany puede redibujar cualquier capa en Figma y exportarla con el mismo nombre sin tocar código.
- **Paleta y tipografía:** las del sistema actual (`design-system/tokens.css`, Manrope y Anek Bangla). Los colores de la ilustración se agregan como tokens nuevos; no se cambia ninguno existente.

Movimiento:

| Momento | Efecto |
| --- | --- |
| Valle | Las capas se mueven a distinta velocidad al bajar. Los girasoles se inclinan hacia el cursor. |
| Todo el recorrido | El sol sube en el mini mapa conforme se avanza. |
| Proyectos | Cada tarjeta aparece una vez al entrar en pantalla. Al abrir un caso, la imagen de la tarjeta crece hasta ser la cabecera del caso. |
| Trayectoria | El perfil de altura 2019–2026 se dibuja con el scroll. |
| Refugio | El vinilo gira mientras la sección está en pantalla. |
| Cumbre | La escena se arma por capas al llegar. |

Reglas de movimiento: una sola curva (`cubic-bezier(.22, 1, .36, 1)`, ya es token), solo se animan posición, escala y opacidad (más el trazo del perfil de altura), las apariciones ocurren una vez, ninguna escena retiene el scroll, y en móvil el paralaje se simplifica. Con «reducir movimiento» todo se ve estático y completo.

### Precisiones tras la revisión independiente

Decisiones de Claude, a corregir si no convencen:

- **Transición al abrir un caso.** La página de cada caso conserva el diseño aprobado el 24 de noviembre (nombre, espacio y galería de dos vistas). Lo que viaja de la tarjeta al caso es el nombre del proyecto, que pasa a ser el título, y la imagen de la tarjeta, que crece y se funde con la primera vista de la galería. Se valida en el prototipo; si el efecto queda débil, se propone a Dany abrir el caso con la misma imagen de la tarjeta.
- **Menú y mini mapa.** La barra aprobada (Proyectos, Sobre mí, CV, EN/ES) se mantiene y pasa a quedar fija al bajar, en versión compacta. El mini mapa va aparte: al costado en escritorio y como una línea fina bajo la barra en móvil. El idioma y el CV no cambian de lugar.
- **Secciones vacías de los casos.** Hoy dos de los tres bloques de cada caso son un título sin nada debajo. Se ocultan hasta tener contenido, sin borrarlos, y `AGENTS.md` explica cómo reactivarlos.
- **Perfil de altura.** Es una línea ascendente con las dos etapas ya resumidas y sus años. No dibuja cargo por cargo, para no exponer estancias de un mes ni huecos que hoy están plegados.
- **Sección de la órbita.** Desaparece. Su frase aprobada («Productos para lo complejo y lo cotidiano») pasa a encabezar la sección de proyectos. La variante alternativa de la frase se retira.
- **Tres datos del valle.** Usan las palabras ya aprobadas de la franja: «6+ años», «FinTech y DeFi», «Sistemas de diseño», con su versión en inglés existente.
- **LinkedIn en la cumbre.** Reutiliza el enlace que ya está en trayectoria y en el pie.
- **Nombres de modelos.** Luna, Sol y Astra existen en la documentación de Codex revisada hoy. Las etiquetas exactas del selector de Dany se confirman en la prueba del kit.
- **`AGENTS.md`.** No existe hoy en la raíz; se crea nuevo.

## 6. Cómo se construye

- **Carpeta nueva `propuesta-sendero/`** en la raíz: será la única web viva. Parte de las piezas de `propuesta-musica/` (textos, casos, imágenes, tokens, componentes). Las carpetas antiguas no se tocan; `AGENTS.md` las marca como archivo que no se lee.
- **Sin framework ni paso de compilación:** HTML, CSS y JavaScript en módulos. Se abre con un servidor local de un comando.
- **GSAP con ScrollTrigger** para lo que sigue al scroll, guardado dentro del repo (sin depender de internet). La transición al abrir un caso usa la función nativa del navegador; donde no exista, el caso abre normal.
- **Los textos viven en el HTML**, en español e inglés uno junto al otro como hoy, pero con un elemento por línea para que se puedan editar con precisión. Así la página se lee aunque falle el JavaScript. (Antes se habló de separar los textos en otro archivo; se descarta por esa razón.)
- **Un archivo por pieza:** un CSS y un JS por punto del sendero, tokens en un solo archivo, cada capa de ilustración en su SVG.

Estructura prevista:

```text
propuesta-sendero/
  index.html
  casos/            carbon-terminal.html · sozialens.html · portalfi.html
  css/              tokens.css · base.css · componentes.css · secciones/*.css
  js/               main.js · idioma.js · sendero/*.js · secciones/*.js
  ilustracion/      una capa SVG por archivo
  imagenes/         las de imagenes-web actuales
  fuentes/  vendor/
```

## 7. Kit de trabajo para Dany en Codex

Verificado en la documentación de Codex el 27 de noviembre: lee `AGENTS.md` antes de empezar (límite de 32 KiB), carga skills desde `.agents/skills/` dentro del repo en la app de escritorio, y el modelo se cambia en el control que está debajo del cuadro de mensaje.

| Archivo | Para qué |
| --- | --- |
| `AGENTS.md` | Qué es el proyecto, cómo abrirlo, mapa de carpetas, qué no se toca y la regla de sesión. Corto. |
| `DESIGN.md` | Colores, tipografía, componentes y reglas de movimiento en un solo lugar. |
| `.agents/skills/sesion/` | Los pasos de una sesión y la tabla de modelos. |
| `BITACORA.md` | Una nota corta por sesión: qué se hizo, qué quedó y el siguiente objetivo sugerido. |
| `GUIA-DANY.md` | Cómo pedir cambios, con ejemplos. |

Una sesión:

1. Dany dice un solo objetivo.
2. Codex clasifica la tarea, nombra el modelo que le corresponde y se detiene. Ella compara con el que tiene seleccionado y decide si cambia o sigue.
3. Si pide algo fuera del objetivo, Codex sugiere otra sesión.
4. Si falla dos veces en lo mismo o la tarea crece, se detiene y recomienda subir de modelo.
5. Al cerrar, escribe la nota en la bitácora.

Tabla de partida (se calibra con uso real):

| Modelo | Tareas |
| --- | --- |
| Luna | Textos, traducciones, reemplazar una imagen, actualizar la trayectoria. |
| Sol | Agregar un proyecto, ajustar el diseño en móvil, corregir un error visual. |
| Astra | Animación nueva, cambio de estructura, rediseño de una sección, lo que Sol no resolvió. |

Límites conocidos: el aviso es una instrucción, no un bloqueo; Codex no sabe con certeza en qué modelo corre, por eso nombra el que la tarea necesita; el aviso hacia arriba va por reglas fijas y no por la opinión del modelo.

## 8. Orden de trabajo

1. **Prototipo:** valle, mini mapa, una parada (Carbon) con su transición al caso, y cumbre. Sirve para que Dany reaccione antes de seguir.
2. **Sitio completo** en `propuesta-sendero/`, con los tres casos.
3. **Kit:** `AGENTS.md`, `DESIGN.md`, skill de sesión, bitácora y guía.
4. **Prueba del kit:** una sesión real en Codex con una tarea de cada nivel. Esta prueba la tiene que correr Roiner o Dany; Claude no puede manejar Codex.

## 9. Cómo se comprueba

- Revisión en pantalla a 1440 × 900 y 390 × 844, con y sin «reducir movimiento», y con JavaScript apagado.
- Teclado: se llega a todo y el foco se ve.
- Los textos coinciden con los aprobados; no hay datos nuevos sin confirmar.
- Revisión final con las pautas de interfaz web.

## 10. Pendiente de decidir

| Tema | Quién |
| --- | --- |
| Instalar las 4 skills de animación (GSAP y accesibilidad) dentro del repo. | Roiner |
| Línea de «qué busca» en la cumbre: texto exacto y si dice «Senior». Hoy el sitio dice «Product Designer» en todas partes. Hasta decidirlo, la línea no se publica. | Roiner y Dany |
| Montañas como tepuyes, o de otro tipo. | Dany |
| Estilo final de la ilustración, después de ver el prototipo. | Dany |
| Línea de herramientas en el refugio. | Dany |
| Lista de música para el tocadiscos. | Dany |
| CV en PDF. | Dany |

## 11. Queda a criterio de quien construye

Nombres de clases y archivos dentro de la estructura, el detalle de cada animación dentro de las reglas, el dibujo exacto de cada capa, los puntos de quiebre de pantalla y cómo se organiza el JavaScript de cada sección.
