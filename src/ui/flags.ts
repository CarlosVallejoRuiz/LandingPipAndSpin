import type { Lang } from '../i18n';

/**
 * Los banderines del selector de idioma, pintados como en el menú del juego
 * (PixelArtPainter.Flags.cs): tela de 13×9 píxeles con un pliegue en sombra en la columna 8.
 * El contorno (tinta, o latón si está elegido) lo pone el CSS.
 */
const C = {
  ink: '#0B0910',
  crimson: '#B3142E',
  crimsonDark: '#560714',
  brass: '#A47A2C',
  brassLight: '#E0B55A',
  bone: '#E6DCC3',
  boneLight: '#FFF6DF',
  navy: '#1F2B5E',
  blue: '#2C4FA8',
  green: '#2E8B4E',
} as const;

const WIDTH = 13;
const HEIGHT = 9;

/** Color de la tela en (x, y), con (0, 0) abajo a la izquierda, como en el juego. */
function cloth(lang: Lang, x: number, y: number): string {
  switch (lang) {
    case 'en': {
      const crossRed = x === 6 || y === 4;
      const crossWhite = Math.abs(x - 6) <= 1 || Math.abs(y - 4) <= 1;
      const diagonal = Math.abs(x * 9 - y * 13) <= 7 || Math.abs(x * 9 - (8 - y) * 13) <= 7;
      return crossRed ? C.crimson : crossWhite || diagonal ? C.boneLight : C.navy;
    }
    case 'it':
      return x < 4 ? C.green : x < 9 ? C.boneLight : C.crimson;
    case 'de':
      return y >= 6 ? C.ink : y >= 3 ? C.crimson : C.brassLight;
    case 'fr':
      return x < 4 ? C.blue : x < 9 ? C.boneLight : C.crimson;
    default:
      if (y <= 1 || y >= 7) return C.crimson;
      return (x === 3 || x === 4) && (y === 4 || y === 3) ? C.crimsonDark : C.brassLight;
  }
}

function darker(color: string): string {
  switch (color) {
    case C.boneLight:
      return C.bone;
    case C.brassLight:
      return C.brass;
    case C.crimson:
      return C.crimsonDark;
    case C.ink:
      return C.ink;
    default: {
      const value = parseInt(color.slice(1), 16);
      const channel = (shift: number) => Math.floor((((value >> shift) & 0xff) * 3) / 4);
      return `#${[16, 8, 0].map((shift) => channel(shift).toString(16).padStart(2, '0')).join('')}`;
    }
  }
}

/** El banderín como SVG de 13×9 píxeles, con las filas agrupadas en tramos del mismo color. */
export function flagSvg(lang: Lang): string {
  const rects: string[] = [];
  for (let row = 0; row < HEIGHT; row++) {
    const y = HEIGHT - 1 - row;
    let start = 0;
    let previous = '';
    for (let x = 0; x <= WIDTH; x++) {
      const color = x < WIDTH ? (x === 8 ? darker(cloth(lang, x, y)) : cloth(lang, x, y)) : '';
      if (color !== previous) {
        if (previous) {
          rects.push(`<rect x="${start}" y="${row}" width="${x - start}" height="1" fill="${previous}"/>`);
        }
        start = x;
        previous = color;
      }
    }
  }
  return `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects.join('')}</svg>`;
}
