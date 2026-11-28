# Portfolio de Francis Daniella (Dany Cova)

Portfolio de una Product Designer para conseguir empleo remoto. Quien lo visita es una persona de selección o de diseño con poco tiempo. **Dany es quien te escribe: es diseñadora, no programa.**

## Cómo hablarle a Dany

- En español, en lenguaje llano y corto. Sin jerga: di «la imagen del inicio», no «el hero asset».
- Dile qué cambió y dónde mirarlo en la página. No le pegues código salvo que lo pida.
- Si algo no se puede o quedó a medias, dilo claro. No digas «listo» sin haberlo visto en el navegador.
- Si la petición es ambigua y equivocarse cuesta, haz **una** pregunta antes de tocar nada. Si es obvio, hazlo.

## Regla de sesión (obligatoria)

Antes de cualquier trabajo, usa la skill **`sesion`** (`.agents/skills/sesion/SKILL.md`): una sesión = un objetivo, el modelo que le corresponde, comprobación en el navegador y una nota en `BITACORA.md` al cerrar. Lee primero las últimas notas de `BITACORA.md`: ahí está en qué quedó la sesión anterior.

## Las dos propuestas

Hay dos versiones del portfolio y Dany todavía no elige. No mezcles una con otra ni borres ninguna sin que ella lo pida.

| Propuesta | Carpeta | Idea |
| --- | --- | --- |
| A · El sendero | `propuesta-sendero/` | Subida del valle a la cumbre. Un video de fondo avanza con el scroll. |
| B · La onda | `propuesta-musica/` | Una onda de color acompaña la página y crece entre secciones. |

`index.html` (en la raíz, con su imagen en `portada/`) es solo la portada de trabajo para entrar a cada una. Si Dany dice «la página» sin aclarar, pregunta cuál.

## Cómo abrirlo

```bash
python3 -m http.server 4190
```

Portada: `http://localhost:4190/` · Sendero: `http://localhost:4190/propuesta-sendero/` · Onda: `http://localhost:4190/propuesta-musica/`. Añade `?idioma=es` para verla en español. No hay instalación, compilación ni pruebas automáticas: es HTML, CSS y JavaScript a mano.

## Mapa (lee solo lo que la tarea necesita)

**El sendero, `propuesta-sendero/`**
- `index.html`: todo el contenido de la portada. `casos/`: una página por caso de estudio.
- `css/tokens.css`: colores, tipografías y medidas. `css/secciones/`: un archivo por sección (`valle`, `mundo`, `aro`, `paradas`, `cumbre`, `mapa`, `caso`).
- `js/sendero/mundo.js`: el video de fondo que sigue al scroll. `js/secciones/aro.js`: el aro de proyectos. `js/idioma.js`: inglés/español.
- `video/` e `imagenes/sendero/`: clips y pósters del paisaje. **No se editan a mano**; salen de `referencias/sendero/` (ver su `LEEME.md`).
- Cómo está construido y por qué: `estrategia/historias/H1-prototipo-notas.md`.

**La onda, `propuesta-musica/`**
- `index.html` y las páginas de caso (`carbon-terminal.html`, `sozialens.html`, `portalfi.html`).
- `design-system/tokens.css`: colores y tipografías. `style.css`: estilos. `onda.js`: la onda. `main.js`: el aro de proyectos.
- Diseño: `estrategia/diseno-musica-2026-11-27.md`.

**Archivo: no leer ni tocar** salvo que Dany lo pida por nombre: `_descartado/`, `exploracion-hero/`, `identidad/`, `referencias/` (menos `referencias/sendero/`) y toda la carpeta `web/`. Son versiones viejas y pesan mucho.

## Mapa del proyecto (graphify)

En `graphify-out/` hay un mapa de las dos propuestas: qué archivo hace qué y cómo se conectan sus funciones.

- **Cuándo usarlo:** si la tarea toca JavaScript de más de un archivo, o no sabes dónde vive algo. Lee primero `graphify-out/GRAPH_REPORT.md` en vez de abrir archivos a ciegas. Para textos, imágenes y cambios de una sola sección alcanza con el mapa de arriba: no lo leas, es gasto de más.
- **Si el comando `graphify` está instalado:** `graphify query "¿dónde se mueve el video con el scroll?"`, `graphify explain "aro.js"` o `graphify path "mundo.js" "valle.js"` responden sin leer archivos enteros.
- **Después de cambiar `.js` o `.html`:** `graphify update .` (no cuesta nada, no usa IA) y guarda `graphify-out/` en el mismo commit.
- **Instalarlo (una vez por computador):** `pip3 install --user graphifyy` y luego `graphify install --platform codex`. Si no está instalado, el informe sigue sirviendo; avísale a Dany que el mapa puede estar desactualizado.
- Qué entra al mapa lo decide `.graphifyignore` (solo las dos propuestas; el archivo y las imágenes quedan fuera).

## Reglas del contenido

- **No inventes nada sobre Dany:** ni cifras, ni cargos, ni clientes, ni testimonios, ni textos. Si falta un dato, pregúntale.
- **Todo texto va en inglés y en español.** Cada frase tiene dos `<span>`: `data-locale="en"` y `data-locale="es"`. Si cambias uno, cambia el otro; si Dany dio solo un idioma, propón la traducción y pídele el visto bueno.
- Los textos aprobados están en `contenido/`. Si cambias un texto en la página, no hace falta tocar esa carpeta.

## Reglas de diseño

Lee `DESIGN.md` antes de tocar estilos. Lo esencial: usa los colores y medidas de `tokens.css` (no escribas colores sueltos), sobrio y limpio, sin franjas ni bordes de color, sin degradados decorativos ni brillos. Todo movimiento debe tener versión quieta para quien activa «reducir movimiento».

## Comprobar antes de decir «listo»

1. Abre la página en el navegador y mira el cambio.
2. Míralo en escritorio (1440 de ancho) y en teléfono (390).
3. Si tocaste movimiento, pruébalo también con «reducir movimiento».
4. Cuéntale a Dany qué viste. Si no pudiste abrir el navegador, dilo.

Si cambiaste un `.css` o `.js` del sendero, sube el número de `?v=sendero-N` en `propuesta-sendero/index.html` y en `propuesta-sendero/js/main.js` (el mismo en los dos), o el navegador seguirá mostrando lo anterior.

## Cuidar el gasto

- Lee solo los archivos del mapa que la tarea toca. No recorras el repo «para entender».
- No abras imágenes ni videos para «mirarlos» salvo que la tarea sea sobre ellos.
- Cambios pequeños y directos. No reescribas un archivo entero para cambiar unas líneas.
- Si en dos intentos no sale, para y dilo (la skill `sesion` explica qué hacer).

## Guardar el trabajo

- Al terminar un objetivo que Dany aprobó, guarda con un commit corto en español que diga qué cambió.
- **No subas a GitHub (`git push`) sin preguntarle.** No borres ramas ni uses comandos que reescriban el historial.
- Las ramas `sendero` y `portfolio-musica` son el historial de cada propuesta; el trabajo nuevo va en `main`.

## Tareas frecuentes

| Dany pide | Dónde | Modelo |
| --- | --- | --- |
| Cambiar un texto o una traducción | `index.html` de la propuesta (los dos idiomas) | Luna |
| Cambiar la imagen de un proyecto | `propuesta-sendero/imagenes/` o `propuesta-musica/assets/`, mismo nombre y proporción | Luna |
| Actualizar la trayectoria o el contacto | `index.html` de la propuesta | Luna |
| Agregar o quitar un proyecto | Sendero: bloque del aro en `propuesta-sendero/index.html` (un `.aro__nombre` y un `.aro__tarjeta` con el mismo `data-proyecto`) y la regla de orden en `css/secciones/aro.css` | Sol |
| Ajustar cómo se ve algo en el teléfono | El `.css` de esa sección | Sol |
| Agregar una sección al recorrido del sendero | `propuesta-sendero/index.html`, `css/secciones/paradas.css` y los puntos de `mundo.js` | Sol |
| Una animación nueva o cambiar el recorrido | `js/sendero/`, `js/secciones/` | Astra |
| Cambiar el paisaje o un video del sendero | `referencias/sendero/LEEME.md` (se generan fuera, en Google Flow) | Astra, y avisar que requiere generar video |
