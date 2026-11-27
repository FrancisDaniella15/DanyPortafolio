# H1 · Prototipo del sendero

Talla: **M** · Entorno: **solo local** · Estado: **en curso (rehecha lo visual, falta verificar)** · Plan: [H1-prototipo-plan.md](H1-prototipo-plan.md)

## Qué pasa hoy

La versión vigente (`web/propuesta-2026/`) no cuenta una historia y Dany todavía no ha visto «El sendero» funcionando. Solo existen dos bocetos esquemáticos.

## Qué debería pasar

Existe una carpeta `sitio/` con un tramo navegable del sendero: el valle, el mini mapa, los proyectos con Carbon abriendo su caso, y la cumbre. Usa los textos e imágenes ya aprobados. Sirve para que Dany diga si el recorrido y el dibujo van por buen camino antes de construir el resto.

## Qué no entra

Mirador, trayectoria, refugio, tramos ilustrados, los casos de Sozialens y PortalFi, el kit de Codex y la línea «qué busca» de contacto.

## Cómo se sabe que quedó bien

| N.º | Criterio |
| --- | --- |
| H1-1 | Al abrir `sitio/` se ve el valle a pantalla completa con la imagen real en capas (cielo y tepuyes, colinas con el sendero), sin girasoles. Sobre el cielo van el saludo, el rol, el titular, la descripción, los tres datos (6+ años, FinTech y DeFi, sistemas de diseño) y el botón «Explora mi trabajo». Nada de texto queda encima de las colinas ni del tepuy. |
| H1-2 | Al cargar, la escena se asienta y el titular sube palabra por palabra. Al bajar, la sección se fija un momento: las colinas y los tepuyes bajan hasta salir de la pantalla, queda el cielo abierto y la frase «Productos para lo complejo y lo cotidiano» se enciende palabra por palabra. Con el cursor sobre el valle, las colinas se desplazan un poco hacia él. |
| H1-3 | El mini mapa muestra un punto por sección existente (valle, proyectos, cumbre), marca el punto actual al avanzar y cada punto lleva a su sección con clic y con teclado. |
| H1-4 | Tras la frase, los proyectos aparecen sobre el cielo como cuatro hojas blancas en dos columnas. Cada hoja sube y su imagen se descubre de abajo hacia arriba una sola vez al entrar en pantalla. |
| H1-5 | Al abrir Carbon Terminal, la imagen y el nombre de la tarjeta viajan hasta la página del caso. Al volver atrás, la página queda en proyectos. |
| H1-6 | Del valle a la cumbre el fondo es siempre cielo: no hay ningún tramo en blanco ni corte visible, y la vista desde la cima emerge de ese mismo cielo. La cumbre muestra «Disponible para trabajar», el titular, el correo y LinkedIn, sin meterse bajo la barra superior al llegar al final de la página. No aparece ninguna línea de «qué busca». |
| H1-7 | El cambio EN/ES funciona en la portada y en el caso, y el idioma se conserva al abrir el caso. |
| H1-8 | Con «reducir movimiento» activado, todo el contenido se ve completo y nada se mueve con el scroll. |
| H1-9 | Con JavaScript apagado, todos los textos y las imágenes se leen (en inglés). |
| H1-10 | A 390 px de ancho no hay scroll horizontal, el botón principal se ve sin bajar y el mini mapa no tapa contenido. |
| H1-11 | Las carpetas antiguas (`web/`, `_descartado/` y demás) no tienen ningún cambio. |

## Revisiones del 27 de noviembre

1. La primera versión (ilustración plana) fue rechazada por Roiner. Se rehizo con las imágenes generadas de `referencias/sendero/`.
2. Roiner vio la segunda y pidió dos cambios: quitar los girasoles del inicio («son muchos, no hacen falta») y que el paisaje no desaparezca en blanco para volver después en la cumbre («no se siente como una sola escena»). Se rehizo como una escena continua: el paisaje baja, queda el cielo, los proyectos van sobre ese cielo y la cumbre emerge de él.

Los criterios de arriba describen la versión actual. Falta el verificador independiente y el informe.

## Informe

Pendiente. Irá en `informes/H1.html`.
