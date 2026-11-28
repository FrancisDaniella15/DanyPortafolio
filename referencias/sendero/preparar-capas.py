"""Prepara las capas web del sendero a partir de las imágenes fuente de esta carpeta.

Uso (desde la raíz del repo):
    python3 referencias/sendero/preparar-capas.py

Necesita Pillow y numpy. Lee los PNG de referencias/sendero/ y escribe WebP en
propuesta-sendero/imagenes/sendero/. Si se cambia una imagen fuente, se vuelve a correr y listo.

Qué hace:
  1. Separa el fondo (02) en dos capas: «lejos» (cielo, tepuyes y bruma) y «colinas»
     (con transparencia por encima de la línea de las lomas).
  2. Desvanece el borde superior de las capas con cielo, para que se fundan con el color
     de cielo de la página (token --cielo) y valle y cumbre se sientan una sola escena.
  3. Amplía cada capa y la guarda en dos tamaños. También el fondo vertical (04) y la cumbre (05).

La franja de girasoles (03) ya no se usa en el sitio; queda como fuente por si se retoma.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

FUENTE = Path(__file__).resolve().parent
DESTINO = FUENTE.parents[1] / "propuesta-sendero" / "imagenes" / "sendero"
VISTA = len(sys.argv) > 1 and sys.argv[1] == "--vista"   # guarda una imagen de control de la máscara


def linea_de_lomas(rgb: Image.Image) -> np.ndarray:
    """Devuelve, por columna, la fila donde empiezan las colinas cercanas."""
    hsv = np.asarray(rgb.convert("HSV")).astype(np.int16)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    alto, ancho = h.shape
    azul_cielo = (h > 138) & (h < 172)
    cercano = ((s > 92) & ~azul_cielo) | (v < 140)
    linea = np.zeros(ancho, dtype=np.float32)
    tope, fondo = int(alto * 0.40), int(alto * 0.78)
    for x in range(ancho):
        columna = cercano[:, x]
        seguidos, y = 0, fondo
        encontrada = tope
        while y > tope:
            if columna[y]:
                seguidos = 0
            else:
                seguidos += 1
                if seguidos >= 14:
                    encontrada = y + 14
                    break
            y -= 1
        linea[x] = encontrada
    # Quita muescas angostas (un claro del pasto confundido con bruma): primero sube la
    # línea con un mínimo móvil y luego la devuelve con un máximo móvil del mismo ancho.
    def movil(valores, k, fn):
        relleno = np.pad(valores, k // 2, mode="edge")
        return np.array([fn(relleno[i:i + k]) for i in range(len(valores))])
    linea = movil(movil(linea, 61, np.min), 61, np.max)
    linea = movil(linea, 15, np.median)
    return movil(linea, 9, np.mean)


def separar(placa: Image.Image):
    rgb = placa.convert("RGB")
    ancho, alto = rgb.size
    linea = linea_de_lomas(rgb)
    filas = np.arange(alto, dtype=np.float32)[:, None]
    # Colinas: opaco por debajo de la línea, con un borde suave de 3 px.
    alfa = np.clip((filas - (linea[None, :] - 2.0)) / 3.0, 0, 1)
    colinas = rgb.convert("RGBA")
    colinas.putalpha(Image.fromarray((alfa * 255).astype(np.uint8)))

    # Lejos: por debajo de la línea no debe quedar la colina (se vería doble al mover
    # las capas). Se rellena con el color de la bruma que hay justo encima.
    datos = np.asarray(rgb).astype(np.float32)
    lejos = datos.copy()
    for x in range(ancho):
        y0 = int(linea[x])
        muestra = datos[max(0, y0 - 10):max(1, y0 - 3), x].mean(axis=0)
        lejos[y0 - 2:, x] = muestra
    lejos_img = Image.fromarray(lejos.astype(np.uint8))
    difuso = lejos_img.filter(ImageFilter.GaussianBlur(70))
    mezcla = np.clip((filas - (linea[None, :] - 6.0)) / 26.0, 0, 1)
    lejos_img = Image.composite(difuso, lejos_img, Image.fromarray((mezcla * 255).astype(np.uint8)))
    return lejos_img, colinas, linea


def desvanecer_arriba(img: Image.Image, fraccion: float) -> Image.Image:
    """Hace transparente el borde superior, en rampa suave, para fundirlo con el cielo."""
    rgba = img.convert("RGBA")
    ancho, alto = rgba.size
    filas = np.arange(alto, dtype=np.float32)[:, None] / (alto * fraccion)
    rampa = np.clip(filas, 0, 1)
    rampa = rampa * rampa * (3 - 2 * rampa)            # entrada y salida suaves
    alfa = np.asarray(rgba.getchannel("A")).astype(np.float32) * np.broadcast_to(rampa, (alto, ancho))
    rgba.putalpha(Image.fromarray(alfa.astype(np.uint8)))
    return rgba


def ampliar(img: Image.Image, ancho: int) -> Image.Image:
    if img.size[0] == ancho:
        return img
    alto = round(img.size[1] * ancho / img.size[0])
    grande = img.resize((ancho, alto), Image.LANCZOS)
    if ancho > img.size[0]:
        if grande.mode == "RGBA":
            r, g, b, a = grande.split()
            nitida = Image.merge("RGB", (r, g, b)).filter(ImageFilter.UnsharpMask(radius=1.4, percent=45, threshold=2))
            grande = Image.merge("RGBA", (*nitida.split(), a))
        else:
            grande = grande.filter(ImageFilter.UnsharpMask(radius=1.4, percent=45, threshold=2))
    return grande


def guardar(img: Image.Image, nombre: str, anchos, calidad=82):
    for ancho in anchos:
        salida = DESTINO / f"{nombre}-{ancho}.webp"
        ampliar(img, ancho).save(salida, "WEBP", quality=calidad, method=6)
        print(f"  {salida.name}  {salida.stat().st_size // 1024} KB")


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    placa = Image.open(FUENTE / "02-fondo-sin-girasoles.png")
    lejos, colinas, linea = separar(placa)
    print(f"línea de lomas: entre {linea.min():.0f} y {linea.max():.0f} px de {placa.size[1]}")
    if VISTA:
        control = Image.new("RGB", placa.size, (255, 0, 160))
        control.paste(colinas, mask=colinas.getchannel("A"))
        junto = Image.new("RGB", (placa.size[0], placa.size[1] * 2))
        junto.paste(control, (0, 0)); junto.paste(lejos, (0, placa.size[1]))
        junto.thumbnail((1100, 1500))
        junto.save(DESTINO.parents[2] / "referencias" / "sendero" / "control-mascara.jpg", quality=85)
        print("guardada control-mascara.jpg"); return
    guardar(desvanecer_arriba(lejos, 0.16), "lejos", (1536, 2400), calidad=86)
    guardar(colinas, "colinas", (1536, 2400), calidad=84)
    guardar(desvanecer_arriba(Image.open(FUENTE / "04-fondo-vertical.png"), 0.16), "fondo-vertical", (800, 1280), calidad=84)
    guardar(desvanecer_arriba(Image.open(FUENTE / "05-cumbre.png"), 0.14), "cumbre", (1536, 2400), calidad=84)

main()
