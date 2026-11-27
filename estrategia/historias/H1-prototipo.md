# H1 · Prototipo del sendero

Talla: **M** · Entorno: **solo local** · Estado: **en curso (se rehace lo visual)** · Plan: [H1-prototipo-plan.md](H1-prototipo-plan.md)

## Qué pasa hoy

La versión vigente (`web/propuesta-2026/`) no cuenta una historia y Dany todavía no ha visto «El sendero» funcionando. Solo existen dos bocetos esquemáticos.

## Qué debería pasar

Existe una carpeta `sitio/` con un tramo navegable del sendero: el valle, el mini mapa, los proyectos con Carbon abriendo su caso, y la cumbre. Usa los textos e imágenes ya aprobados. Sirve para que Dany diga si el recorrido y el dibujo van por buen camino antes de construir el resto.

## Qué no entra

Mirador, trayectoria, refugio, tramos ilustrados, los casos de Sozialens y PortalFi, el kit de Codex y la línea «qué busca» de contacto.

## Cómo se sabe que quedó bien

| N.º | Criterio |
| --- | --- |
| H1-1 | Al abrir `sitio/` se ve el valle a pantalla completa: saludo, rol, titular, descripción, botón «Explora mi trabajo» y los tres datos (6+ años, FinTech y DeFi, sistemas de diseño), sobre una ilustración de montañas de cima plana, colinas y girasoles. |
| H1-2 | Al bajar, las capas de la ilustración se mueven a velocidades distintas. Al mover el cursor sobre el valle, los girasoles se inclinan hacia él. |
| H1-3 | El mini mapa muestra un punto por sección existente (valle, proyectos, cumbre), marca el punto actual al avanzar y cada punto lleva a su sección con clic y con teclado. |
| H1-4 | La sección de proyectos muestra las cuatro tarjetas en dos columnas, encabezadas por la frase «Productos para lo complejo y lo cotidiano». Cada tarjeta aparece una sola vez al entrar en pantalla. |
| H1-5 | Al abrir Carbon Terminal, la imagen y el nombre de la tarjeta viajan hasta la página del caso. Al volver atrás, la página queda en proyectos. |
| H1-6 | La cumbre ocupa la pantalla con su propia escena y muestra «Disponible para trabajar», el titular, el correo y LinkedIn. No aparece ninguna línea de «qué busca». |
| H1-7 | El cambio EN/ES funciona en la portada y en el caso, y el idioma se conserva al abrir el caso. |
| H1-8 | Con «reducir movimiento» activado, todo el contenido se ve completo y nada se mueve con el scroll. |
| H1-9 | Con JavaScript apagado, todos los textos y las imágenes se leen (en inglés). |
| H1-10 | A 390 px de ancho no hay scroll horizontal, el botón principal se ve sin bajar y el mini mapa no tapa contenido. |
| H1-11 | Las carpetas antiguas (`web/`, `_descartado/` y demás) no tienen ningún cambio. |

## Revisión del 27 de noviembre

La primera versión quedó construida y funcionando, pero Roiner rechazó el aspecto: ilustración plana de nivel escolar y transiciones sin peso. No se verificó ni se informó. Se rehacen el valle, el paso a proyectos y la cumbre cuando estén las imágenes de `referencias/sendero/`. Los criterios H1-1, H1-2, H1-4 y H1-6 se reescriben con el plan nuevo; la estructura de `sitio/`, el idioma, el mini mapa y la transición al caso se conservan.

## Informe

Pendiente. Irá en `informes/H1.html`.
