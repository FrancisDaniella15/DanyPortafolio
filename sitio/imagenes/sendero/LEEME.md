# Capas del sendero

Imágenes del valle y de la cumbre. No se editan a mano: se generan desde las imágenes fuente de `referencias/sendero/` con:

```bash
python3 referencias/sendero/preparar-capas.py
```

| Archivo | Qué es | Dónde se usa |
| --- | --- | --- |
| `lejos-*.webp` | Cielo, tepuyes y bruma. | Valle, capa del fondo. |
| `colinas-*.webp` | Las lomas con el sendero, con transparencia arriba. | Valle, capa media. |
| `girasoles-*.webp` | Franja de girasoles con transparencia. | Valle, capa del frente. |
| `fondo-vertical-*.webp` | La escena completa en vertical, sin girasoles. | Valle en teléfonos. |
| `cumbre-*.webp` | La vista desde la cima. | Contacto. |

Cada una va en dos anchos; el navegador elige según la pantalla. Para cambiar una imagen: se reemplaza el PNG fuente con el mismo nombre y encuadre, y se vuelve a correr el comando.
