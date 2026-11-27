# Estructura de información aplicada al sistema visual

3 de noviembre de 2026. Propuesta local para revisar con Francis.

Ver la página en [prototipo-portfolio](../web/prototipo-portfolio/index.html). Conserva las dos direcciones del [sistema visual](../web/diseno-sistema-final/index.html): Brass y Noir. Esta prueba no sustituye todavía la web principal con intro HELLO.

## Recorrido de la portada

| Orden | Sección | Información | Acción |
|---|---|---|---|
| 1 | Inicio | Rol, presentación y especialidad. Se conserva el hero del prototipo del sistema. | Ver proyectos y Contactarme. |
| 2 | Proyectos seleccionados | IntentX → Carbon, Sozialens y PortalFi. Producto, aportación personal y hasta tres áreas de trabajo por tarjeta. Carbon destacado. | Cada tarjeta abre su caso. |
| 3 | Apps móviles con apoyo de IA | Introducción aceptada y tres propuestas: cuidados del bebé, idiomas y creación de imágenes. | Lectura breve; sin enlaces a demos inexistentes. |
| 4 | Sobre mí | Presentación personal, música, colores y naturaleza. Método dentro del mismo bloque: entender, diseñar y revisar. | Contacto y perfil profesional. |
| 4.1 | Mi trayectoria | Ocho experiencias con empresa, cargo y años. Las tres más recientes visibles; las cinco restantes se despliegan. | Ver toda mi trayectoria / Mostrar menos y LinkedIn. |
| 5 | Mis herramientas | Figma, Notion, ChatGPT, Claude, Gemini, Stitch y Banani. Siete tarjetas de nombres, sin porcentajes. | Lectura; no se presentan como botones. |
| 6 | Contacto | Invitación breve, correo visible y enlace al perfil en el footer. | Escribir por correo o copiarlo. |

Hay una sola galería de proyectos. Los casos no forman un segundo listado. No se incorpora una sección de servicios: el método forma parte de Sobre mí y se demuestra en cada caso.

## Estructura de cada caso

1. **Producto y contexto:** nombre, qué es y resumen del trabajo.
2. **Mi aportación:** responsabilidades confirmadas, distinguiendo participación de autoría exclusiva.
3. **El trabajo, paso a paso:** tres etapas basadas en los relatos de cada proyecto.
4. **Entrega o implementación:** lo entregado y el estado confirmado. Carbon recoge la aprobación y llegada a producción de gran parte del reskin; no se generaliza ese resultado a otros productos.
5. **Continuar:** siguiente caso, volver al listado o contactar.

Se reutilizan los datos de `web/content.js` para no mantener una segunda versión de los hechos. Las imágenes y las decisiones detalladas todavía necesitan selección; no se inventaron capturas ni métricas para rellenar los casos.

## Aplicación del sistema

- **Fundamentos:** blanco como base, Manrope para lectura y títulos, DM Mono para etiquetas y metadatos.
- **Brass:** tinta cacao #4B4236 y acciones oliva #65731B.
- **Noir:** tinta y acciones #151515, con superficies neutras.
- **Jerarquía:** índice breve de sección, título, contexto y contenido. Descripciones de proyecto y listas con medidas legibles y espacios consistentes.
- **Componentes:** tarjetas de proyecto, resúmenes de apps, filas de trayectoria, tarjetas de herramientas, botones de 44 px y estados de foco.
- **Interacción:** rollover vertical del sistema, sin duplicar las etiquetas para lectores de pantalla. Sin transformaciones con reducir movimiento.
- **Versiones:** el selector Brass/Noir conserva la sección o el caso abierto; no cambia el contenido.

Las letras grandes de las herramientas son recursos tipográficos, no logos oficiales redibujados.

## Fuentes de contenido

- [Estructura de la web](../estrategia/estructura-web.md).
- [Portada propuesta](portada-textos-es-propuesta.md).
- [Proyectos seleccionados](secciones/selected-work-copy.md).
- [Apps recientes](secciones/apps-recientes-copy.md).
- [Sobre mí](secciones/sobre-mi-copy.md).
- [Trayectoria](secciones/trayectoria-contenido.md).
- [Herramientas](secciones/herramientas-copy.md).
- [Contacto](secciones/contacto-copy.md).
- [Casos y aportaciones](casos/propuesta-editorial.md).

La nueva petición autoriza probar la composición con el sistema actual. Los documentos de fases anteriores que posponían el diseño se conservan como historial, sin tratar su fase de trabajo como una prohibición vigente.

## Pendientes para la versión final

- Elegir las capturas reales y las evidencias que se mostrarán en los tres casos.
- Confirmar nombres y material de las apps que se podrán divulgar. En esta prueba se usan descripciones por tipo de producto, sin nombres de cliente ni pantallas privadas.
- Preparar el CV y la adaptación al inglés. No hay controles vacíos que aparenten ofrecerlos.
- Confirmar qué dirección visual se incorporará a la web principal.
- Revisar visualmente en navegador los encuadres y la adaptación. El acceso automatizado al archivo local sigue bloqueado; las verificaciones de código y lógica no sustituyen esa revisión.
