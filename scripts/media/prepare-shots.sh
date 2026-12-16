#!/bin/sh
# Prepara para la web las capturas del juego (Screenshots/v<fecha> del repositorio del juego): el menú y «Elige mesa», dos
# jefes en su mesa (El Magnate y El Diablo), la trastienda con el barman, el periódico «ÚLTIMA HORA» de tres retos del día,
# el folleto del reto y su resultado, en los cinco idiomas, más las posturas del barman de cerca (sin texto).
# Solo lee de las capturas: todo lo que genera va a src/assets/media/shots/<idioma>/ y a src/assets/media/sprites/barman.png.
# Las pantallas de partida (la mesa en plena mano) salen aparte, en los cinco idiomas, con: npm run media:tables
# Necesita ffmpeg.
#
# Uso: npm run media:shots -- [carpeta de capturas]   (por defecto, la más reciente de ../PipAndSpin/Screenshots)

set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
if [ $# -ge 1 ]; then
  SHOTS=$1
else
  SHOTS=$(ls -d "$ROOT/../PipAndSpin/Screenshots/v"* | sort | tail -n 1)
fi
SHOTS=$(CDPATH= cd -- "$SHOTS" && pwd)
echo "Capturas: $SHOTS"

MENUS="$SHOTS/01_menus_y_flujo"
DAILY="$SHOTS/02_reto_diario"
BAR="$SHOTS/03_barman_y_mesas"
BOSSES="$SHOTS/04_jefes_y_manual/jefes"
OUT="$ROOT/src/assets/media/shots"

ff() { ffmpeg -v error -y "$@"; }
# Las capturas son de 1920×1080 y la escena del juego mide 384×216 (5×): 0,5 la deja a 2,5×, 0,6 a 3× y 0,8 a 4×.
jpg() { # jpg <entrada> <salida> <filtro>
  ff -i "$1" -vf "$3" -pix_fmt yuvj444p -q:v 3 "$2"
}
GALLERY="scale=960:540:flags=lanczos"
# El periódico (con su esquina doblada), el folleto del cartel y el panel del resultado, centrados y con un margen de mesa
# alrededor: los tres con la misma proporción y el mismo tamaño, para que en la web vayan en la misma cuadrícula.
PAPER="crop=1250:890:330:90,scale=1000:712:flags=lanczos"
FLYER="crop=1430:1018:245:31,scale=1000:712:flags=lanczos"
RESULT="crop=1050:748:435:166,scale=1000:712:flags=lanczos"

echo "Capturas en los cinco idiomas"
for lang in en es it de fr; do
  mkdir -p "$OUT/$lang"
  # La galería: el menú de la calle (con el cartel del reto), «Elige mesa», El Magnate y El Diablo.
  jpg "$MENUS/01_calle_$lang.png" "$OUT/$lang/street.jpg" "$GALLERY"
  jpg "$MENUS/04_elige_mesa_la_casa_$lang.png" "$OUT/$lang/pick-table.jpg" "$GALLERY"
  jpg "$BOSSES/13_magnate_$lang.png" "$OUT/$lang/tycoon.jpg" "$GALLERY"
  jpg "$BOSSES/14_devil_modo_infinito_$lang.png" "$OUT/$lang/devil.jpg" "$GALLERY"
  # La trastienda: el barman de cerca, con su bocadillo, las ofertas y la barra.
  jpg "$BAR/tienda_$lang.png" "$OUT/$lang/shop.jpg" "scale=1152:648:flags=lanczos"
  # El reto del día: el de hoy, el de El Magnate y uno de la Hardcore, el folleto y el resultado.
  jpg "$DAILY/periodico_trickster_fret_$lang.png" "$OUT/$lang/paper.jpg" "$PAPER"
  jpg "$DAILY/periodico_magnate_ranch_$lang.png" "$OUT/$lang/paper-tycoon.jpg" "$PAPER"
  jpg "$DAILY/periodico_one_number_$lang.png" "$OUT/$lang/paper-hardcore.jpg" "$PAPER"
  jpg "$MENUS/03_folleto_oferta_$lang.png" "$OUT/$lang/flyer.jpg" "$FLYER"
  jpg "$MENUS/11_resultado_reto_superado_$lang.png" "$OUT/$lang/daily-result.jpg" "$RESULT"
done

echo "El barman de cerca, devuelto a 1× (72×80 por postura, x4 en las láminas)"
# Una tira de diez posturas para su rutina en la web: en reposo, apoyado, sacando brillo a un vaso, agitando la coctelera,
# sirviendo, el pulgar arriba y saludando.
POSES="Rest Lean PolishA PolishB ShakeUp ShakeDown Pour Thumb WaveUp WaveDown"
set --
inputs=""
i=0
for pose in $POSES; do
  set -- "$@" -i "$BAR/barman_cerca/postura_$pose.png"
  inputs="$inputs[$i:v]scale=72:80:flags=neighbor[p$i];"
  i=$((i + 1))
done
stack=""
j=0
while [ "$j" -lt "$i" ]; do
  stack="$stack[p$j]"
  j=$((j + 1))
done
ff "$@" -filter_complex "${inputs}${stack}hstack=inputs=$i" "$ROOT/src/assets/media/sprites/barman.png"

echo "Listo: capturas en src/assets/media/shots y el barman en src/assets/media/sprites/barman.png."
