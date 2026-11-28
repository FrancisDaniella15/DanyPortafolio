#!/bin/bash
# Prepara los clips del recorrido para la web. Se ejecuta desde la raíz del repo:
#   bash referencias/sendero/preparar-video.sh
# Entrada: referencias/sendero/video/*.mp4 (masters 1080p de Google Flow).
# Salida:  propuesta-sendero/video/*.mp4 (dos tamaños) y propuesta-sendero/imagenes/sendero/poster-*.webp.
#
# Los tramos que mueve el scroll llevan un fotograma completo cada 6 (-g 6): así el
# navegador puede saltar a cualquier punto sin trabarse. El color va marcado como BT.709
# para que el video y su póster se vean idénticos.
set -euo pipefail
ORIGEN=referencias/sendero/video
VIDEO=propuesta-sendero/video
IMAGEN=propuesta-sendero/imagenes/sendero
COLOR="-pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv"

# Bucle del inicio. El clip de Flow tiembla aunque se pidió con la cámara quieta, así que no
# se usa tal cual: preparar-bucle.py deja fijos el cielo, los tepuyes y el sendero, y pasa
# el pasto a un vaivén lento y sin saltos (ahí está explicado). Aquí solo se codifica.
bucle() {
  python3 referencias/sendero/preparar-bucle.py "$ORIGEN/0-inicio-bucle.mp4" /tmp/bucle-limpio.mp4
  for ancho in 1920 1280; do
    ffmpeg -v error -y -i /tmp/bucle-limpio.mp4 -an -vf "scale=$ancho:-2:flags=lanczos" \
      -c:v libx264 -preset slow -crf 26 $COLOR -movflags +faststart "$VIDEO/inicio-bucle-$ancho.mp4"
  done
  rm /tmp/bucle-limpio.mp4
}

tramo() { # nombre de entrada, nombre de salida
  for ancho in 1920 1280; do
    crf=27; [ "$ancho" = 1280 ] && crf=28
    ffmpeg -v error -y -i "$ORIGEN/$1.mp4" -an -vf "scale=$ancho:-2:flags=lanczos" \
      -c:v libx264 -preset slow -crf $crf -g 6 -keyint_min 6 -sc_threshold 0 $COLOR \
      -movflags +faststart "$VIDEO/$2-$ancho.mp4"
  done
}
if [ "${1:-}" = bucle ]; then bucle; exit 0; fi   # «… bucle» rehace solo el bucle del inicio
if [ "${1:-}" != posters ]; then                  # «… posters» rehace solo los pósters
tramo 1-valle-a-media-subida tramo-1
tramo 2-vuelo-al-tepuy tramo-2
tramo 3-subida-a-la-cima tramo-3
bucle
fi


# Pósters: lo que se ve mientras un clip carga, con «reducir movimiento» o sin JavaScript.
poster() { # clip, nombre, "primero" o "ultimo"
  lugar=""; [ "$3" = ultimo ] && lugar="-sseof -0.1"
  ffmpeg -v error -y $lugar -i "$VIDEO/$1-1920.mp4" -update 1 -frames:v 1 \
    -vf "scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24" "/tmp/poster-$2.png"
  python3 - "/tmp/poster-$2.png" "$IMAGEN/poster-$2" <<'PY'
import sys
from PIL import Image   # este ffmpeg no escribe WebP; Pillow sí
origen, destino = sys.argv[1], sys.argv[2]
imagen = Image.open(origen).convert("RGB")
for ancho in (1920, 1280):
    alto = round(imagen.height * ancho / imagen.width)
    imagen.resize((ancho, alto), Image.LANCZOS).save(f"{destino}-{ancho}.webp", quality=82, method=6)
PY
  rm "/tmp/poster-$2.png"
}
poster tramo-1 valle primero
poster tramo-2 media-subida primero
poster tramo-3 frente-al-tepuy primero
poster tramo-3 cumbre ultimo
ls -la "$VIDEO" "$IMAGEN"
