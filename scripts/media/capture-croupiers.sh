#!/bin/sh
# Retratos de los dieciséis crupieres (las dos ciegas, los trece jefes de la mesa y El Diablo) tal y como se ven ahora
# en la mesa del juego. El Bóxer, el jefe secreto, se queda fuera: la web no lo desvela.
#
# Hace un clon temporal del proyecto del juego (con otro productName, para no tocar partidas, opciones ni ranking),
# lo abre en Unity en modo batch y sienta a cada crupier en la mesa sin marcador ni rótulos
# (croupiers/PortraitCapture.cs). Los retratos salen a 1× en src/assets/media/croupiers. Al acabar se borran el clon,
# su carpeta de datos y sus preferencias. En el repositorio del juego no se escribe nada.
#
# Necesita macOS (la copia usa clonefile), Unity 6000.3.29f1 y el proyecto del juego.
# Uso: npm run media:croupiers -- [ruta/al/repositorio/PipAndSpin]

set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
GAME=${1:-"$ROOT/../PipAndSpin"}
GAME=$(CDPATH= cd -- "$GAME" && pwd)
UNITY=${UNITY:-/Applications/Unity/Hub/Editor/6000.3.29f1/Unity.app/Contents/MacOS/Unity}
PRODUCT=PipAndSpinLandingPortraits
SAVES="$HOME/Library/Application Support/DefaultCompany/$PRODUCT"
PREFS="unity.DefaultCompany.$PRODUCT"

WORK=$(mktemp -d "${TMPDIR:-/tmp}/pipandspin-croupiers.XXXXXX")
cleanup() {
  rm -rf "$WORK" "$SAVES"
  defaults delete "$PREFS" >/dev/null 2>&1 || true
  rm -f "$HOME/Library/Preferences/$PREFS.plist"
}
trap cleanup EXIT INT TERM
CLONE="$WORK/project"
OUT="$ROOT/src/assets/media/croupiers"

echo "Clon del proyecto del juego en $CLONE"
mkdir -p "$CLONE" "$WORK/portraits"
(cd "$GAME" && cp -Rc Assets Packages ProjectSettings Library "$CLONE/")
sed -i '' "s/^  productName: .*/  productName: $PRODUCT/" "$CLONE/ProjectSettings/ProjectSettings.asset"
mkdir -p "$CLONE/Assets/LandingPortraits"
cp "$ROOT/scripts/media/croupiers/PortraitCapture.cs" "$ROOT/scripts/media/croupiers/LandingPortraits.PlayMode.asmdef" \
  "$CLONE/Assets/LandingPortraits/"

echo "Unity en modo batch (un par de minutos)"
PORTRAIT_OUT="$WORK/portraits" "$UNITY" -batchmode -projectPath "$CLONE" -runTests -testPlatform PlayMode \
  -testFilter PortraitCapture -testResults "$WORK/results.xml" -logFile "$WORK/unity.log" >/dev/null 2>&1 || true

if ! grep -q 'failed="0"' "$WORK/results.xml" 2>/dev/null; then
  echo "La captura no terminó bien. Final del registro de Unity:" >&2
  grep -m 5 "error CS\|Exception" "$WORK/unity.log" >&2 || tail -n 20 "$WORK/unity.log" >&2
  exit 1
fi

count=$(ls "$WORK/portraits" | wc -l | tr -d ' ')
if [ "$count" -ne 16 ]; then
  echo "Se esperaban 16 retratos y salieron $count." >&2
  exit 1
fi

cp "$WORK/portraits/"*.png "$OUT/"
echo "Listo: $count retratos en src/assets/media/croupiers."
