# Guía para trabajar tu portfolio con Codex

Esta guía es para ti, Dany. No necesitas saber programar: tú dices qué quieres y Codex lo hace. Aquí está cómo pedirlo para que salga bien a la primera y sin gastar de más.

## Antes de empezar

1. Abre la app de ChatGPT en tu computador y entra a **Codex**.
2. Elige la carpeta de este proyecto (`DanyPortafolio`).
3. Para ver tu portfolio, pídele: **«Abre el portfolio en el navegador»**. Verás una portada con las dos propuestas:
   - **A · El sendero:** la página es una subida del valle a la cumbre.
   - **B · La onda:** una onda de color acompaña toda la página.

## La primera vez (solo una)

Abre Codex en la carpeta del proyecto, elige el modelo **Sol** y pega este mensaje tal cual. Codex trae la última versión, deja todo instalado y te explica cómo se trabaja.

```text
Hola. Soy Dany, diseñadora; no programo. Este es mi portfolio y quiero dejarlo listo para trabajar contigo. Háblame en español, corto y sin jerga.

Haz esto en orden y cuéntame cada paso en una línea:

1. Trae la última versión del proyecto desde GitHub (rama main). Si en mi computador hay cambios sin guardar, NO los borres: dime cuáles son y espera mi respuesta.
2. Lee AGENTS.md, GUIA-DANY.md y la nota más reciente de BITACORA.md. A partir de ahora sigue esas reglas y usa la skill «sesion» en cada sesión.
3. Comprueba que tengo lo necesario y prepáralo:
   - Python 3 (para abrir la página). Si falta, dime cómo instalarlo paso a paso.
   - graphify, el mapa del proyecto: «pip3 install --user graphifyy» y luego «graphify install --platform codex». Si algo falla, sigue sin él y avísame.
4. Enciende la página con «python3 -m http.server 4190» y ábreme http://localhost:4190/ en el navegador. Confirma que abren la portada y las dos propuestas (propuesta-sendero y propuesta-musica).
5. Explícame en máximo 12 líneas cómo vamos a trabajar: las dos propuestas, una sesión por objetivo, qué modelo usar para qué (Luna, Sol, Astra), cómo te pido un cambio, cómo reviso el resultado y para qué sirve la bitácora.
6. Termina preguntándome con cuál propuesta quiero empezar y cuál sería mi primer objetivo.

En esta sesión no cambies nada del portfolio: solo deja todo listo. Al cerrar, deja la nota en BITACORA.md.
```

Las siguientes veces no hace falta: abre una sesión nueva y di tu objetivo.

## La regla de oro: una sesión, un objetivo

Cada vez que abras una conversación nueva, pide **una sola cosa**. Cuando esté lista, cierra y abre otra para lo siguiente. Así Codex no se confunde y gastas menos.

- Bien: «En El sendero, cambia el titular del inicio por: …»
- Mal: «Cambia el titular, y de paso arregla el menú en el teléfono, y agrega un proyecto.» (Son tres sesiones.)

## Cómo pedir

Di siempre estas tres cosas:

1. **En cuál propuesta:** El sendero o La onda.
2. **Qué parte:** el inicio, los proyectos, mi trayectoria, sobre mí, el contacto, un caso.
3. **Qué quieres ver:** el texto exacto, o cómo debería quedar.

Si tienes una captura de pantalla o una referencia, pégala. Ayuda mucho.

## El modelo: cuál usar

Debajo del cuadro donde escribes puedes elegir el modelo. Al empezar, Codex te dirá cuál le corresponde a tu tarea. **Tú decides** si cambias o sigues.

| Modelo | Úsalo para | Costo |
| --- | --- | --- |
| **Luna** | Textos, traducciones, cambiar una imagen, actualizar tu trayectoria | El más bajo |
| **Sol** | Agregar un proyecto, una sección nueva, arreglar cómo se ve en el teléfono | Medio |
| **Astra** | Una animación nueva, cambiar el recorrido, rediseñar una sección | El más alto |

Si Codex te dice «esto necesita un modelo más capaz», hazle caso: abre una sesión nueva con ese modelo y pega el mensaje que te da. Y si te dice «esto lo puede hacer Luna», cambia y ahorras.

## Ejemplos para copiar

**Con Luna**
- «En El sendero, cambia la descripción del inicio por: “…”. En inglés: “…”.»
- «En La onda, actualiza mi trayectoria: agrega “Empresa, cargo, 2026–hoy”.»
- «En El sendero, reemplaza la imagen de PortalFi por esta.» (y adjuntas la imagen)

**Con Sol**
- «En El sendero, agrega un quinto proyecto al aro: se llama “…”, áreas “…”, con esta imagen.»
- «En El sendero, en el teléfono el botón del inicio queda muy abajo. Súbelo.»
- «En El sendero, agrega una parada de “Herramientas” después de “Sobre mí”, en un panel de vidrio, con este texto: “…”.»

**Con Astra**
- «En El sendero, quiero que mi trayectoria aparezca año por año mientras la cámara vuela.»
- «En La onda, quiero que la onda cambie de color al llegar al contacto.»

## Al terminar cada sesión

Codex te contará qué cambió y dónde verlo. Revisa tú misma:

1. Ábrelo en el navegador y míralo.
2. Achica la ventana (o pídele «muéstrame cómo se ve en el teléfono»).
3. Si está bien, dile **«guárdalo»**. Si no, dile qué ves mal.

Codex deja una nota en `BITACORA.md` con lo que hizo y lo que sigue. La próxima sesión empieza leyendo esa nota, así no tienes que explicar todo de nuevo.

## Cosas que Codex no debe hacer (y si lo hace, dile que no)

- Inventar datos sobre ti: cargos, cifras, clientes o textos que no le diste.
- Cambiar un texto en un solo idioma. Todo va en inglés y en español.
- Subir cambios a internet sin preguntarte.
- Decir «listo» sin haberlo abierto en el navegador.

## Si algo sale mal

- **«No me gusta cómo quedó»:** dile «deshaz el último cambio».
- **Se enredó o repite el mismo error:** cierra la sesión y abre una nueva con un modelo más capaz. Pídele: «Lee la última nota de la bitácora y continúa desde ahí».
- **No ves el cambio:** recarga la página con Cmd + Shift + R.

## Lo que no puede hacer Codex solo

El paisaje y los videos de El sendero se generaron con inteligencia artificial en otra herramienta (Google Flow). Si quieres otro paisaje o más recorrido, hay que generar videos nuevos; pídele a Roiner o dile a Codex «explícame cómo se cambia el video del sendero».

## Cuando elijas una propuesta

Dile a Codex, con Astra: «Me quedo con [El sendero / La onda]. Déjala como la página principal y archiva la otra». Antes de eso, las dos conviven.
