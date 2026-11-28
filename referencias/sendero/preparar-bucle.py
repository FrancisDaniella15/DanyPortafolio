"""Prepara el bucle del inicio a partir del clip de Google Flow.

Uso, desde la raíz del repo (lo llama preparar-video.sh):
    python3 referencias/sendero/preparar-bucle.py ENTRADA.mp4 SALIDA.mp4

El clip «con la cámara quieta» no sale quieto de verdad: todo el cuadro tiembla (saltos de
hasta un par de píxeles entre fotogramas) y las texturas parpadean. Roiner lo notó dos
veces. Este script deja el bucle sin nada que tiemble:

  1. Lo que no debe moverse queda fijo: el cielo, los tepuyes y el sendero salen siempre
     del primer fotograma. Solo el pasto y las flores toman el movimiento del video.
  2. El movimiento va mucho más lento (LENTO veces) y cada fotograma de salida es un
     promedio suave de los fotogramas vecinos del original: desaparecen los saltos y el
     parpadeo, y queda un vaivén tranquilo.
  3. El final se funde con el principio, así que la vuelta del bucle no se nota.

Escribe un video intermedio de alta calidad; preparar-video.sh lo codifica para la web.
"""
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ANCHO, ALTO, FPS = 1920, 1080, 24
LENTO = 2.5            # cuántas veces más lento que el original
SIGMA = 0.9            # suavizado en el tiempo, en fotogramas del original
DESDE, CUANTOS = 14, 112   # tramo del original que se usa (fotograma inicial y cantidad)
FUNDIDO = 36           # fotogramas de salida en los que el final se funde con el principio
HORIZONTE = (0.50, 0.61)   # el movimiento empieza a asomar en 50 % de la altura y es total en 61 %


def leer(entrada):
    orden = ["ffmpeg", "-v", "error", "-i", entrada, "-vf", f"scale={ANCHO}:{ALTO}:flags=lanczos",
             "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    crudo = subprocess.run(orden, check=True, capture_output=True).stdout
    return np.frombuffer(crudo, dtype=np.uint8).reshape(-1, ALTO, ANCHO, 3)


def mascara(fijo):
    """1 donde el video puede moverse (pasto), 0 donde todo queda fijo (cielo, tepuyes, sendero)."""
    filas = np.linspace(0, 1, ALTO, dtype=np.float32)[:, None]
    abajo = np.clip((filas - HORIZONTE[0]) / (HORIZONTE[1] - HORIZONTE[0]), 0, 1)
    abajo = abajo * abajo * (3 - 2 * abajo)

    # El sendero es tierra: tono entre naranja y ocre, poco saturado y claro.
    hsv = np.asarray(Image.fromarray(fijo).convert("HSV"), dtype=np.float32)
    tono, saturacion, valor = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    tierra = (tono > 8) & (tono < 38) & (saturacion > 0.16) & (saturacion < 0.62) & (valor > 0.5) & (filas > 0.5)
    sendero = Image.fromarray((tierra * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(9))
    # De todo lo que tiene color de tierra solo interesa el sendero: se toma la mancha que
    # toca la parte baja del cuadro (la tira más ancha de esa fila) y se descarta el resto,
    # que son flores sueltas de tono parecido.
    fila = int(ALTO * 0.93)
    tira = np.asarray(sendero)[fila] > 127
    bordes = np.flatnonzero(np.diff(np.concatenate(([0], tira.astype(np.int8), [0]))))
    inicios, finales = bordes[::2], bordes[1::2]
    mayor = int(np.argmax(finales - inicios))
    ImageDraw.floodfill(sendero, (int((inicios[mayor] + finales[mayor]) // 2), fila), 128)
    sendero = Image.fromarray(((np.asarray(sendero) == 128) * 255).astype(np.uint8))
    sendero = sendero.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(10))
    sendero = np.asarray(sendero, dtype=np.float32) / 255
    return (abajo * (1 - np.clip(sendero * 1.4, 0, 1)))[..., None]


def main(entrada, salida):
    cuadros = leer(entrada)
    fijo = cuadros[0]
    mezcla = mascara(fijo)
    Image.fromarray((mezcla[..., 0] * 255).astype(np.uint8)).resize((960, 540)).save("/tmp/bucle-mascara.png")
    base = fijo.astype(np.float32)

    def en(tau):
        """Fotograma en el instante tau (en fotogramas del original), promediado en el tiempo."""
        indices = np.arange(int(np.floor(tau - 3 * SIGMA)), int(np.ceil(tau + 3 * SIGMA)) + 1)
        indices = indices[(indices >= 0) & (indices < len(cuadros))]
        pesos = np.exp(-0.5 * ((indices - tau) / SIGMA) ** 2)
        pesos /= pesos.sum()
        suma = np.zeros_like(base)
        for indice, peso in zip(indices, pesos):
            suma += peso * cuadros[indice]
        return suma

    total = int(CUANTOS * LENTO)          # fotogramas de salida antes de cerrar el bucle
    largo = total - FUNDIDO               # fotogramas del bucle ya cerrado
    orden = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{ANCHO}x{ALTO}",
             "-r", str(FPS), "-i", "-", "-an", "-c:v", "libx264", "-preset", "medium", "-crf", "10",
             "-pix_fmt", "yuv420p", salida]
    codificador = subprocess.Popen(orden, stdin=subprocess.PIPE)
    for j in range(largo):
        movido = en(DESDE + j / LENTO)
        if j < FUNDIDO:                   # los primeros cuadros llevan mezclado el final: cierra el bucle
            t = j / FUNDIDO
            t = t * t * (3 - 2 * t)
            movido = t * movido + (1 - t) * en(DESDE + (largo + j) / LENTO)
        cuadro = base + mezcla * (movido - base)
        codificador.stdin.write(np.clip(cuadro + 0.5, 0, 255).astype(np.uint8).tobytes())
    codificador.stdin.close()
    codificador.wait()
    print(f"bucle: {largo} cuadros, {largo / FPS:.1f} s")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
