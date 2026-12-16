#!/bin/sh
# Prepara las imágenes y el vídeo de la web a partir del repositorio del juego.
# Solo lee del juego: todo lo que genera va a src/assets/media y public/ de esta carpeta.
# Necesita ffmpeg.
#
# Uso: npm run media -- [ruta/al/repositorio/PipAndSpin]

set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
GAME=${1:-"$ROOT/../PipAndSpin"}
GAME=$(CDPATH= cd -- "$GAME" && pwd)

BAKED="$GAME/Assets/_Project/Art/Generated/Sandbox"
DOCS="$GAME/docs/media"
TRAILER="$GAME/PresentacionVideo/PipAndSpin_Trailer_1080p.mp4"
KEYART="$GAME/PresentacionVideo/AnuncioPip&Spin.jpeg"
STUDIO="$GAME/TundraGames/TundraGames.jpeg"

OUT="$ROOT/src/assets/media"
PUB="$ROOT/public"
mkdir -p "$OUT/sprites" "$OUT/tables" "$OUT/frames" "$PUB/media"

ff() { ffmpeg -v error -y "$@"; }

echo "Arte horneado del juego (1 píxel = 1 píxel de arte)"
for name in menu_street title_sign menu_chalkboard speakeasy_bar \
  die3q_1 die3q_2 die3q_3 die3q_4 die3q_5 die3q_6; do
  cp "$BAKED/$name.png" "$OUT/sprites/$name.png"
done

# La pizarra del menú, sin marco: el fondo de tiza que repite la pizarra de la web.
ff -i "$BAKED/menu_chalkboard.png" -vf "crop=86:56:6:6" "$OUT/sprites/chalk_texture.png"

echo "Ampliaciones sin suavizar, devueltas a 1x"
# Mejoras del bar (x5). El barman sale de las capturas del juego: npm run media:shots
ff -i "$DOCS/mejoras.png" -vf "scale=iw/5:ih/5:flags=neighbor" "$OUT/sprites/upgrades.png"

# Los dados y la ficha de cada mesa (x4): siete casillas de 54x48 a 1x.
i=0
for table in house open-bar high-roller old-cup marked-table poker-table hardcore; do
  x=$((12 + i * 216)); i=$((i + 1))
  ff -i "$DOCS/dados-y-fichas.png" -vf "crop=216:192:$x:0,scale=54:48:flags=neighbor" "$OUT/tables/$table.png"
done

# Las capturas de la web (en los cinco idiomas) ya no salen del tráiler: npm run media:shots y npm run media:tables
echo "Imagen del anuncio, logo del estudio e imagen para redes"
ff -i "$KEYART" -pix_fmt yuvj444p -q:v 3 "$OUT/frames/key-art.jpg"
ff -i "$KEYART" -vf "scale=1200:-2:flags=lanczos,crop=1200:630" -q:v 3 "$PUB/og-image.jpg"
ff -i "$STUDIO" -vf "scale=240:240:flags=lanczos,format=gray" "$OUT/sprites/tundra-games.png"

echo "Tráiler para la web (H.264, arranque rápido)"
ff -i "$TRAILER" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 128k "$PUB/media/pip-and-spin-trailer.mp4"

echo "Listo. Las capturas salen con npm run media:shots y npm run media:tables; los retratos, con npm run media:croupiers"
