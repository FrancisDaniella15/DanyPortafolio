# Imágenes del sendero

Pósters del recorrido y la imagen de la cumbre. No se editan a mano.

| Archivo | Qué es | Dónde se usa |
| --- | --- | --- |
| `poster-valle-*.webp` | Primer fotograma del tramo 1. | El mundo, en el inicio. |
| `poster-media-subida-*.webp` | Primer fotograma del tramo 2. | El mundo, detrás de los proyectos. |
| `poster-frente-al-tepuy-*.webp` | Primer fotograma del tramo 3. | El mundo, a mitad del vuelo. |
| `poster-cumbre-*.webp` | Último fotograma del tramo 3. | El mundo, en el contacto. |
| `cumbre-*.webp` | La vista desde la cima, con el borde superior transparente. | Contacto, solo cuando no hay JavaScript. |

Los pósters salen de los propios videos, para que no se note cuándo el video reemplaza a la imagen:

```bash
bash referencias/sendero/preparar-video.sh          # videos y pósters
bash referencias/sendero/preparar-video.sh posters  # solo los pósters
```

`cumbre-*.webp` sale de `python3 referencias/sendero/preparar-capas.py`. Ese script también vuelve a escribir las capas antiguas del valle (`lejos-*`, `colinas-*`, `fondo-vertical-*`), que ya no se usan: si aparecen, se borran.

Si un video nuevo trae otro azul en el borde superior, hay que ajustar `--cielo-video` en `css/tokens.css`.
