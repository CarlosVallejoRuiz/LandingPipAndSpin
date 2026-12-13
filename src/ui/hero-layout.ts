/**
 * Dónde va cada cosa en la calle, con las medidas del menú del juego (MainMenuLayout y StreetLayout, en píxeles de
 * arte de la escena de 384×216, contando las filas desde arriba):
 * - el logo, arriba a la derecha, sobre el escaparate (TitleSign: 146×98, centrado en x 309, fila 49);
 * - la pizarra de caballete, de pie en la acera y pegada a la puerta por su izquierda (98×95, acaba en x 148,
 *   con los pies en la fila 201).
 *
 * En pantallas apaisadas la calle se ve entera de una vez y a escala entera: se elige la escala más grande con la que
 * caben a la vez la pizarra, la puerta y el escaparate, y el alto de la portada nunca pasa del de la pantalla. Si la
 * pantalla es más baja que la escena, se recorta primero la calzada (abajo) y luego el cielo y el piso de arriba; si es
 * más ancha, la escena se funde con la noche por los lados. El logo se queda sobre el escaparate a la escala más grande
 * que no tape la puerta ni más de dos tercios del escaparate.
 */

export const SCENE_WIDTH = 384;
export const SCENE_HEIGHT = 216;

const LOGO_WIDTH = 146;
const LOGO_HEIGHT = 98;
/** Centro del logo en la escena (TitleSign 236, 118 en el juego, con la y hacia arriba). */
const LOGO_CENTER_X = 236 + LOGO_WIDTH / 2;
const LOGO_CENTER_Y = LOGO_HEIGHT / 2;
/** Donde empieza lo macizo del logo (el aro de la ruleta izquierda): el remolino, ralo, puede pisar la puerta; esto no. */
const LOGO_SOLID_LEFT = 34;
/** Hasta dónde puede bajar el logo: que deje a la vista al menos un tercio del escaparate (filas 70…156). */
const LOGO_MAX_BOTTOM = 124;
/** Aire mínimo sobre el logo, en píxeles de arte. */
const LOGO_TOP_GAP = 3;

const BOARD_WIDTH = 98;
/** Canto derecho de la pizarra: el marco de la puerta (x 150) menos el hueco de 2 px. */
const BOARD_RIGHT = 148;
/** Fila de los pies de la pizarra. */
const BOARD_FEET = 201;

/** Canto derecho del marco de la puerta (Doorway: x 150, 84 de ancho). */
const DOOR_RIGHT = 234;
/** Lo que no puede salirse por los lados: de la pizarra (x 50) al escaparate con su repisa (x 352), con un margen. */
const ESSENTIAL_LEFT = 44;
const ESSENTIAL_RIGHT = 356;
/** La primera fila que tiene que verse: el tejadillo de la puerta. */
const ESSENTIAL_TOP = 50;
/** La última fila que tiene que verse: el bordillo de la acera (debajo solo hay calzada). */
const ESSENTIAL_BOTTOM = 206;

export interface StageLayout {
  /** Píxeles de pantalla por píxel de arte de la escena. */
  scale: number;
  /** Alto de la portada, en píxeles de pantalla. */
  height: number;
  /** Dónde cae la esquina de arriba a la izquierda de la escena (negativo: recortada por ese lado). */
  sceneLeft: number;
  sceneTop: number;
  logoScale: number;
  logoX: number;
  logoY: number;
  boardScale: number;
  boardX: number;
  boardBottom: number;
  /** Tamaño del píxel de la cinta bajo el logo. */
  ribbonScale: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Qué filas de la escena se ven con un alto dado: se sacrifica primero la calzada y luego el cielo. */
function rowsFor(height: number, scale: number) {
  const rows = Math.min(height / scale, SCENE_HEIGHT);
  const bottom = clamp(rows, ESSENTIAL_BOTTOM, SCENE_HEIGHT);
  return { rows, bottom, top: bottom - rows };
}

/** La calle en pantallas apaisadas: entera, a escala entera, con el logo y la pizarra en su sitio. */
export function stageLayout(width: number, viewportHeight: number, gutter: number): StageLayout {
  // La escala que cubre la pantalla y, si con ella se sale algo importante, la siguiente más pequeña.
  let scale = Math.max(2, Math.ceil(Math.max(width / SCENE_WIDTH, viewportHeight / SCENE_HEIGHT)));
  for (; scale > 2; scale--) {
    const { top } = rowsFor(viewportHeight, scale);
    if (width / scale >= ESSENTIAL_RIGHT - ESSENTIAL_LEFT && top <= ESSENTIAL_TOP) break;
  }

  const height = Math.min(viewportHeight, SCENE_HEIGHT * scale);
  const { bottom } = rowsFor(height, scale);
  const sceneTop = Math.round(height - bottom * scale);
  const sceneLeft = Math.round((width - SCENE_WIDTH * scale) / 2);
  const toScreenX = (x: number) => sceneLeft + x * scale;
  const toRow = (y: number) => (y - sceneTop) / scale;

  const boardRight = toScreenX(BOARD_RIGHT);
  const boardScale = clamp(Math.floor((boardRight - gutter) / BOARD_WIDTH), 2, scale);

  let logoScale = 2;
  let logoX = 0;
  let logoY = 0;
  for (let candidate = scale; candidate >= 2; candidate--) {
    logoScale = candidate;
    logoX = Math.min(toScreenX(LOGO_CENTER_X) - (LOGO_WIDTH / 2) * candidate, width - gutter - LOGO_WIDTH * candidate);
    logoY = Math.max(
      Math.round(sceneTop + (LOGO_CENTER_Y * scale - (LOGO_HEIGHT / 2) * candidate)),
      LOGO_TOP_GAP * scale,
    );
    const solidLeft = (logoX - sceneLeft + LOGO_SOLID_LEFT * candidate) / scale;
    const logoBottom = toRow(logoY + LOGO_HEIGHT * candidate);
    if (solidLeft >= DOOR_RIGHT && logoBottom <= LOGO_MAX_BOTTOM) break;
  }

  return {
    scale,
    height,
    sceneLeft,
    sceneTop,
    logoScale,
    logoX,
    logoY,
    boardScale,
    boardX: boardRight - BOARD_WIDTH * boardScale,
    boardBottom: height - (sceneTop + BOARD_FEET * scale),
    ribbonScale: logoScale >= 5 ? 3 : 2,
  };
}

/** La calle en pantallas verticales: la escena cubre la portada a escala entera y se centra en la puerta. */
export function coverScale(width: number, height: number): number {
  return Math.max(1, Math.ceil(Math.max(width / SCENE_WIDTH, height / SCENE_HEIGHT)));
}

/** Pies de la pizarra respecto al borde de abajo de la escena, en píxeles de arte. */
export const BOARD_FEET_FROM_BOTTOM = SCENE_HEIGHT - BOARD_FEET;

/** Las escalas más grandes que caben a lo ancho en el móvil (logo y pizarra, uno sobre otro). */
export function stackCaps(width: number, gutter: number, scale: number) {
  const room = width - 2 * gutter;
  return {
    logo: clamp(Math.floor(room / LOGO_WIDTH), 2, Math.min(scale, 6)),
    board: clamp(Math.floor(room / BOARD_WIDTH), 2, Math.min(scale, 6)),
  };
}
