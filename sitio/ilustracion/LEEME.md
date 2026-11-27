# Ilustración

Capas SVG sueltas, pensadas para que Dany pueda redibujarlas sin tocar el código.

## Contrato de cada archivo

- `viewBox="0 0 1440 900"`, fondo transparente, colores planos, sin texto.
- El dibujo se apoya en el borde inferior. En la página se muestran con `<img>` a pantalla completa (`object-fit: cover; object-position: center bottom`).
- Zona libre para el texto del valle: nada por encima de `y = 430` entre `x = 0` y `x = 760`.
- `girasol.svg` es la excepción: una sola flor, `viewBox="0 0 80 240"`, tallo desde la base, ocho pétalos, centro marrón.

## Valle (`valle/`)

`sol.svg` (círculo de 120 px de radio), `tepuyes-fondo.svg` (cordillera lejana de cimas planas), `montanas-medias.svg` (un tepuy grande a la derecha con la cima plana cerca de `y = 300`), `colinas-fondo.svg`, `colinas-frente.svg` (con el sendero claro) y `girasol.svg`.

## Cumbre (`cumbre/`)

`horizonte.svg` (tepuyes lejanos vistos desde arriba) y `cima.svg` (borde de roca en primer plano con una banderita).

Los colores son los tokens de `css/tokens.css` (bloque «Ilustración del sendero»), escritos en cada SVG porque una imagen no hereda variables CSS.
