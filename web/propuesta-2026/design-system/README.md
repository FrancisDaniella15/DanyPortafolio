# Sistema de diseño de Francis Daniella

17 de noviembre de 2026. Base revisada en la carpeta propuesta-2026 y sus tres casos. La captura compartida por Dany aporta la dirección visual. No se verificó una URL de despliegue.

## Archivos

- [Guía visual](index.html), con muestras y componentes interactivos que cargan el CSS del portfolio.
- [Tokens CSS](tokens.css), variables compartidas por la guía y las cuatro páginas.
- [Catálogo JSON](tokens.json), valores base y descripciones para consulta. Cada nivel tipográfico incluye sus valores de escritorio, tablet y móvil en responsive.
- [Fuentes locales](fonts.css), Manrope y Anek Bangla en pesos 300, 400, 500, 600 y 700, descargadas de Google Fonts. Licencias OFL incluidas en fonts/.

## Tipografía y referencia

Revisión del 18 de noviembre de 2026, basada en estilos calculados de [Halaska](https://halaska.com/) a 1440 y 390 px. Usa Suisse Intl Display y Geist: titular 60 px / móvil 40 px; secciones 38 px / móvil 28 px; títulos de tarjetas 18 px; párrafos 16 px; rótulos 14 px y metadatos 13 px. El titular lleva interlineado 1,05 y los párrafos entre 1,45 y 1,55. Ver [mediciones y alcance](halaska-type-audit.json).

Manrope es la tipografía principal: títulos, párrafos, descripciones, cargos, firma, navegación y botones. Anek Bangla se reserva para tags, categorías y créditos breves. Usa tarjetas de 20 px y añade un nivel de 12 px para información secundaria breve. Esas dos medidas son decisiones del portfolio. Botones y navegación mantienen 14 px.

| Rol | Familia / peso | Escritorio ≥1024 | Tablet 701–1023 | Móvil ≤700 |
| --- | --- | --- | --- | --- |
| Titular | Manrope 500 | 60 px | 52 px | 40 px |
| Sección | Manrope 500 | 38 px | 34 px | 28 px |
| Subtítulo | Manrope 500 | 28 px | 26 px | 24 px |
| Tarjeta | Manrope 500 | 20 px | 20 px | 20 px |
| Párrafo | Manrope 400 | 16 px | 16 px | 16 px |
| Etiqueta / botón | Manrope 500 / Anek Bangla 400 | 14 px | 14 px | 14 px |
| Detalle pequeño | Anek Bangla 400 | 12 px | 12 px | 12 px |

Interlineados: titular 1,1; sección 1,15; subtítulo 1,25; tarjeta 1,3; párrafo 1,55; rótulo y detalle 1,5. Peso 500 en títulos y controles, 400 en lectura. Las muestras de la guía y las cuatro páginas consumen los mismos tokens.

## Composición y componentes

Contenido de hasta 1320 px. Espaciado general de sección de 90 px y margen interior del 5,5 %. A 700 px o menos, 62 px y 5 %. Cada bloque conserva sus separaciones particulares. Selected Work utiliza dos columnas y hasta 1600 px de ancho, con 48 px entre columnas y 64 px entre filas. En tablet, la separación horizontal baja a 32 px. En móvil se apila con 40 px entre tarjetas. Los casos usan columnas de texto y ficha en proporción 1,6 a 1.

La guía reúne firma, navegación, idiomas, CV pendiente, CTA principal, acción secundaria, tarjeta de proyecto, etiquetas y trayectoria desplegable. La tarjeta de proyecto tiene una única acción en imagen y pie, sin un CTA separado. El texto y la flecha del CTA son un solo enlace. El idioma usa un único botón con role="switch" y aria-checked; activado representa español. La trayectoria usa details y una tabla con desplazamiento horizontal.

Las tarjetas priorizan imagen, nombre y etiquetas. La composición actual sigue la referencia de Dany del 18 de noviembre: Carbon y Sozialens en la primera fila, PortalFi y Lode en la segunda. Carbon, Sozialens y PortalFi enlazan a sus casos; Lode es una tarjeta visual sin caso enlazado. Ver el [inventario](../../../contenido/imagenes-portfolio.md).

## Movimiento

El hero usa brisa de 7 s, destello de 0,8 s, mariposa de una pasada de 4 s y entrada de CTA de 0,4 s. La órbita responde al scroll y la franja recorre su contenido en 32 s. Con movimiento reducido, el hero se muestra estático, la órbita como lista y la franja se detiene.

## Uso

El CSS principal importa fonts.css y tokens.css. Cambiar un token actualiza el portfolio y la guía. Hay medidas específicas de componentes en style.css. Al modificar un valor base, actualizar el catálogo JSON y las especificaciones afectadas.

## Contraste y legibilidad

#171717 define los títulos sobre superficies claras; #4C4C4C se mantiene como gris de base. Los botones usan #171717 en texto e iconos; los textos de apoyo conservan #707070. Se suavizó el negro anterior y se unificó la escala en siete niveles. El texto de apoyo usa #707070 sobre #FFFFFF. El tono #989898 se reserva para detalles decorativos; las etiquetas y créditos del portfolio usan el tono de apoyo. Los ratios se muestran en la guía. El contraste del hero necesita evaluación por encuadre porque utiliza una imagen con un degradado blanco.

## Controles e iconos

Ajustado según la revisión de Dany: iconos de 18 px y hover sin contorno añadido. La flecha sale y reaparece desde el extremo opuesto y el fondo cambia suavemente. La etiqueta conserva su posición. El foco de teclado tiene su propio indicador. El movimiento se elimina si el dispositivo solicita reducirlo.

- Botón principal de 48 px y secundario de 44 px como mínimo.
- Manrope 500 a 14 px en botones. Menú e idiomas a 14 px.
- Foco de teclado visible con anillo azul y separación exterior. Equivale visualmente al hover y permite identificar el control.
- Estados normal, hover, foco, pulsado y deshabilitado. El deshabilitado usa el atributo nativo disabled.
- Navegación e idiomas dentro de una sola barra blanca rectangular de radio 12 px. Altura de 60 px en escritorio y 56 px en móvil; los controles tienen 44 px de altura. El switch de idioma es una única pista gris de radio 10 px y un bloque #171717 deslizante. En móvil se mantiene la misma barra y Curriculum se abrevia a CV; la firma ocupa la fila superior.
- components.css es el archivo compartido de controles que cargan las cuatro páginas y la guía.

El [set de iconos](icons/portfolio-icons.zip) contiene catorce SVG de 24 × 24 px y un manifiesto. Trazo base de 1,75 px, extremos redondos y currentColor. Se representan a 18 px en la interfaz. Los botones y enlaces de acción usan SVG en línea para funcionar también al abrir el archivo local. Los SVG independientes son los originales reutilizables.

## Verificación

Recursos locales, anclas, SVG, ZIP y catálogos revisados. Verificados los valores calculados en el portfolio: a 1440 px, titular 60, sección 38, subtítulo del caso 28, tarjeta 20, párrafo 16, etiqueta 14 y crédito/pie 12 px. A 390 px se verificaron titular 40, sección 28, párrafo 16 y crédito 12 px; a 900 px, titular 52 y sección 34 px. Se revisó visualmente el hero en escritorio y móvil y la tabla de la guía. Las mediciones de referencia corresponden solo a la página de inicio de Halaska el día indicado. Los 12 px se aplican a créditos, fuentes del caso y pie de página, con #707070 sobre #F8F8F7 (4,66:1). Se conservan la navegación accesible, foco visible y movimiento reducido del sistema anterior.

## Header rectangular · 18 noviembre 2026

Actualizado según la imagen de Dany: Work / About / Curriculum / EN / ES en una sola superficie blanca, con textos #707070, Manrope 400 a 14 px y esquinas suaves de 12 px. Se conservan las rutas de proyectos y sobre mí y el switch bilingüe con aria-checked. El CV sigue pendiente de PDF y no se simula un enlace de descarga. La guía reutiliza el mismo componente.

Verificado el header en el portfolio a 1440 y 320 px y en la guía a 320 px: barra de 60/56 px, radio 12 px y sin desbordamiento interno. Probado el cambio EN/ES en el portfolio.

## Hover y switch EN/ES

Hover de enlaces #F5F5F4, sin subrayado ni borde. El switch EN/ES ocupa una sola parada de teclado, con base #F1F1EE y bloque activo #171717 que se desliza en 360 ms. Se activa con clic, Espacio o Enter; izquierda selecciona EN y derecha ES. Movimiento reducido elimina las transiciones. Este componente se comparte entre las cuatro páginas y la guía.

Comprobado el nuevo switch con clic, Espacio y flecha izquierda, incluyendo el estado aria-checked, el idioma de la página y la conservación de idioma en los enlaces a los casos. Revisado a 320 px sin desbordamiento. El foco del menú activa el mismo gris de interacción.

## Proyectos en dos columnas · 18 noviembre 2026

El periodo 2023–2026 reemplaza el párrafo introductorio en la cabecera de la galería. Los resúmenes y créditos de los tres casos siguen en sus páginas. Se prepararon ocho JPG web (768 y 1440 px): Carbon y Sozialens se extraen de los mockups del adjunto, PortalFi usa su teléfono azul y Lode su mockup de fondo melocotón. La tarjeta de PortalFi conserva una interfaz de PortalFi, en lugar del teléfono de Sozialens que aparece bajo ese nombre en la referencia. La imagen adjunta tiene transparencia; se mantiene el fondo claro acordado.

Verificado Selected Work a 1440 px: cuatro tarjetas, dos columnas de 616,8 px y separación de 48 px. A 390 px: una columna de 351 px sin desbordamiento. Comprobado el enlace de Carbon y la conservación de español en el enlace de Sozialens.

Color de títulos: token text-heading #171717 aplicado a proyectos, secciones, casos y muestras tipográficas de la guía. Se conservan los párrafos en gris y el título blanco del hero para mantener contraste con el paisaje oscurecido.

## Trayectoria Light · 18 noviembre 2026

Se incorporan variantes oficiales locales 300 de Manrope y Anek Bangla, con las licencias OFL existentes. Nombres de etapas, cargos y fechas: Manrope Light 300, sin negrita. Se mantienen tamaños 20/16/14 px, colores #171717 / #4C4C4C / #707070 y separadores finos. Fechas a la derecha y 32 px entre etapas (26 px en móvil). Se conservan las dos etapas reales resumidas; no se repiten los ejemplos de la referencia como empleos nuevos.

El resumen nativo details usa un botón dividido con flecha abajo/arriba. Los dos párrafos originales de contribuciones se encuentran dentro del desplegable junto a la tabla completa. El mismo componente está documentado en la guía.

Verificación Light: pesos 300 confirmados en las tablas OS/2 de ambas fuentes y cargados en el navegador. Comprobados nombres y cargos con font-weight 300; apertura con Enter, cierre con Espacio, dos descripciones conservadas y ocho filas de experiencia. A 320 px la columna de trayectoria ocupa 288 px, sin desbordamiento.

## Distribución tipográfica corregida

Manrope para todo el contenido de lectura, también la introducción y cargos de trayectoria en Light 300. Anek Bangla se usa solo en etiquetas, categorías, créditos cortos y la franja de rótulos. Los tokens font-display y font-body apuntan a Manrope; font-label apunta a Anek Bangla. El ejemplo de párrafo de la guía también usa Manrope.

Verificación de familias: párrafos de perfil con Manrope 400, cargos de trayectoria con Manrope 300 y tags de proyectos con Anek Bangla 400, confirmados en estilos calculados del navegador. Revisada la columna de trayectoria a 320 px, sin desbordamiento.


### Detalle de proyectos · 24 de noviembre de 2026

Apertura compartida por Carbon Terminal, Sozialens y PortalFi: nombre de producto, espacio de 112 px y galería de dos vistas en proporción 2:1 con separación de 12 px. Debajo: ficha ligera a la izquierda y titular, descripción y aportación del documento a la derecha. En móvil las imágenes y columnas se apilan. Manrope para lectura y datos; Anek Bangla solo para la ruta breve. Se conservan los textos bilingües del documento de contenido, el enlace al producto cuando existe y las secciones de demostración, captura y sistema/QA. No se añaden fechas ni cargos a partir de la maqueta visual. Las demostraciones reales siguen pendientes según el documento.
