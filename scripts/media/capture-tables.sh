#!/bin/sh
# Pantallas de partida de la web, en los cinco idiomas, sacadas de la mesa del juego: una mano de La casa (dados, fichas y
# cobertura; el plano detalle de la bola; el crupier cabreado tras el golpe), la mesa de póker y la Hardcore.
#
# Las capturas del juego (Screenshots/…) solo sacan la mesa en español. Esto hace lo mismo que su herramienta, en los cinco
# idiomas: un clon temporal del proyecto (con otro productName, para no tocar partidas, opciones ni ranking), Unity en modo
# batch y tables/TableCapture.cs, que juega la mano y renderiza la mesa a 1920×1080. Las imágenes de la web salen en
# src/assets/media/shots/<idioma>/. Al acabar se borran el clon, su carpeta de datos y sus preferencias. En el repositorio del
# juego no se escribe nada.
#
# Necesita macOS (la copia usa clonefile), Unity 6000.3.29f1, ffmpeg y el proyecto del juego.
# Uso: npm run media:tables -- [ruta/al/repositorio/PipAndSpin]

set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
GAME=${1:-"$ROOT/../PipAndSpin"}
GAME=$(CDPATH= cd -- "$GAME" && pwd)
UNITY=${UNITY:-/Applications/Unity/Hub/Editor/6000.3.29f1/Unity.app/Contents/MacOS/Unity}
PRODUCT=PipAndSpinLandingTables
SAVES="$HOME/Library/Application Support/DefaultCompany/$PRODUCT"
PREFS="unity.DefaultCompany.$PRODUCT"

WORK=$(mktemp -d "${TMPDIR:-/tmp}/pipandspin-tables.XXXXXX")
cleanup() {
  rm -rf "$WORK" "$SAVES"
  defaults delete "$PREFS" >/dev/null 2>&1 || true
  rm -f "$HOME/Library/Preferences/$PREFS.plist"
}
trap cleanup EXIT INT TERM
CLONE="$WORK/project"
RAW="$WORK/shots"
OUT="$ROOT/src/assets/media/shots"

echo "Clon del proyecto del juego en $CLONE"
mkdir -p "$CLONE" "$RAW"
(cd "$GAME" && cp -Rc Assets Packages ProjectSettings Library "$CLONE/")
sed -i '' "s/^  productName: .*/  productName: $PRODUCT/" "$CLONE/ProjectSettings/ProjectSettings.asset"
mkdir -p "$CLONE/Assets/LandingTables"
cp "$ROOT/scripts/media/tables/TableCapture.cs" "$ROOT/scripts/media/tables/LandingTables.PlayMode.asmdef" \
  "$CLONE/Assets/LandingTables/"

echo "Unity en modo batch (unos minutos: se juega una mano en cada idioma)"
SHOTS_OUT="$RAW" "$UNITY" -batchmode -projectPath "$CLONE" -runTests -testPlatform PlayMode \
  -testFilter TableCapture -testResults "$WORK/results.xml" -logFile "$WORK/unity.log" >/dev/null 2>&1 || true

if ! grep -q 'failed="0"' "$WORK/results.xml" 2>/dev/null; then
  echo "La captura no terminó bien. Final del registro de Unity:" >&2
  grep -m 5 "error CS\|Exception" "$WORK/unity.log" >&2 || tail -n 20 "$WORK/unity.log" >&2
  exit 1
fi

count=$(ls "$RAW" | wc -l | tr -d ' ')
if [ "$count" -ne 25 ]; then
  echo "Se esperaban 25 capturas (5 por idioma) y salieron $count." >&2
  exit 1
fi

grep "SIN BOCADILLO" "$WORK/unity.log" | sed 's/^/Aviso: /' >&2 || true

ff() { ffmpeg -v error -y "$@"; }
# La escena del juego mide 384×216 y se renderiza a 1920×1080 (5×): 0,6 la deja a 3× y 0,8 a 4×.
jpg() { # jpg <entrada> <salida> <filtro>
  ff -i "$1" -vf "$3" -pix_fmt yuvj444p -q:v 3 "$2"
}

for lang in en es it de fr; do
  mkdir -p "$OUT/$lang"
  # La mano, entera (con las chinchetas de «Cómo se juega» encima).
  jpg "$RAW/house_bets_$lang.png" "$OUT/$lang/table.jpg" "scale=1152:648:flags=lanczos"
  # El plano detalle de la bola, con «E: ¡golpe!», y el crupier a su lado (el mismo tamaño que el del crupier cabreado).
  jpg "$RAW/house_slam_$lang.png" "$OUT/$lang/slam.jpg" "crop=1060:440:30:10,scale=848:352:flags=lanczos"
  # El crupier cabreado: su marca de ×0,5 y el bocadillo (en algunos idiomas, una sola línea larga), sin el rótulo de apuestas.
  jpg "$RAW/house_anger_$lang.png" "$OUT/$lang/anger.jpg" "crop=1060:440:110:112,scale=848:352:flags=lanczos"
  # La galería: la de póker y la Hardcore.
  jpg "$RAW/poker_$lang.png" "$OUT/$lang/poker.jpg" "scale=960:540:flags=lanczos"
  jpg "$RAW/hardcore_$lang.png" "$OUT/$lang/hardcore.jpg" "scale=960:540:flags=lanczos"
done

echo "Listo: 5 pantallas de partida por idioma en src/assets/media/shots."
