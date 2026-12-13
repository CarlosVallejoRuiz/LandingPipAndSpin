import { Palette, TRANSPARENT, type Pixel } from './palette';
import { atan2, cos, f, PI, roundEven, sin, sqrt, toInt } from './numeric';

/**
 * El logo del menú del juego (TitleLogoRaster.cs), pintado a píxeles enteros: «PIP» arriba, el «&» en medio con un
 * dado de marfil y una ruleta a cada lado, y «SPIN» abajo, en letras de cartel de feria, dentro de un remolino de fuego
 * y humo que gira y suelta brasas. Las coordenadas van con la y hacia arriba, como en el juego.
 */

export interface TitleEmber {
  x: number;
  y: number;
  heat: number;
}

export interface TitleSparkle {
  x: number;
  y: number;
  size: number;
}

export interface TitleLogoFrame {
  letterOffsets: readonly number[];
  shine: number;
  wheelRotation: number;
  ballAngle: number;
  ballDrop: number;
  wheelFlash: boolean;
  ballEchoes: readonly { angle: number; drop: number }[];
  leftDieFace: number;
  leftDieHop: number;
  rightDieFace: number;
  rightDieHop: number;
  swirlPhase: number;
  flare: number;
  embers: readonly TitleEmber[];
  sparkles: readonly TitleSparkle[];
}

export const NO_SHINE = Number.MIN_SAFE_INTEGER;

/** El logo quieto: letras en su sitio, sin brillo, la bola en su casilla, los dados en el 5 y el 3. */
export const REST_FRAME: TitleLogoFrame = {
  letterOffsets: [],
  shine: NO_SHINE,
  wheelRotation: 0,
  ballAngle: 20,
  ballDrop: 1,
  wheelFlash: false,
  ballEchoes: [],
  leftDieFace: 5,
  leftDieHop: 0,
  rightDieFace: 3,
  rightDieHop: 0,
  swirlPhase: 0,
  flare: 0,
  embers: [],
  sparkles: [],
};

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const right = (r: Rect) => r.x + r.width;
const top = (r: Rect) => r.y + r.height;

interface LetterPixel {
  x: number;
  y: number;
  color: Pixel;
  /** Cara (no bisel ni rombo): por donde pasa el brillo. */
  face: boolean;
}

interface Letter {
  solid: LetterPixel[];
  rim1: [number, number][];
  rim2: [number, number][];
  rim3: [number, number][];
}

export const MIN_WIDTH = 146;
export const MIN_HEIGHT = 98;
const LETTER_HEIGHT = 22;
const AMPERSAND_HEIGHT = 12;
const LETTER_GAP = 4;
const EXTRUSION = 2;
const WHEEL_RADIUS = 9;
export const WHEEL_POCKETS = 13;
const DIE_SIZE = 9;
export const TRAIL_LENGTH = 3;
const SWIRL_ARMS = 9;
const STRAND_CYCLE = 3;
const SWIRL_TWIST = f(3.2);
const SWIRL_WARP = f(1.3);
const SWIRL_THRESHOLD = f(-0.45);
const SWIRL_INNER = f(0.32);
const FLICKERS_PER_TURN = 9;
const PHASE_STEPS = 1440;

const TRACK_OUTER = f(WHEEL_RADIUS - 0.5);
const TRACK_INNER = f(WHEEL_RADIUS - f(2.4));
const POCKET_OUTER = f(WHEEL_RADIUS - f(3.1));
const POCKET_INNER = f(2.4);

const GLYPHS: Record<string, string[]> = {
  P: [
    '#############.....', '###############...', '################..', '..######...######.', '..######....#####.',
    '..######....######', '..######....######', '..######....######', '..######....#####.', '..######...######.',
    '..###############.', '..##############..', '..############....', '..######..........', '..######..........',
    '..######..........', '..######..........', '..######..........', '..######..........', '###########.......',
    '###########.......', '###########.......',
  ],
  I: [
    '##########', '##########', '##########', '..######..', '..######..', '..######..', '..######..', '..######..',
    '..######..', '..######..', '..######..', '..######..', '..######..', '..######..', '..######..', '..######..',
    '..######..', '..######..', '..######..', '##########', '##########', '##########',
  ],
  S: [
    '....#########....', '..#############..', '.######...######.', '######.....######', '######......#####',
    '######.......####', '######...........', '.######..........', '.#########.......', '..###########....',
    '...############..', '.....###########.', '........#########', '...........######', '............#####',
    '............#####', '####........#####', '#####......######', '######....######.', '.##############..',
    '..############...', '....########.....',
  ],
  N: [
    '#########....########', '#########....########', '#########....########', '..#######.......###..',
    '..########......###..', '..#########.....###..', '..##########....###..', '..###.######....###..',
    '..###..######...###..', '..###..######...###..', '..###...######..###..', '..###...######..###..',
    '..###....######.###..', '..###....######.###..', '..###.....#########..', '..###.....#########..',
    '..###......########..', '..###.......#######..', '..###........######..', '#######.......#####..',
    '#######........####..', '#######.........###..',
  ],
  '&': [
    '...####.....', '..######....', '.###..###...', '.###..###...', '..######....', '..#####..###',
    '.#######.###', '###..######.', '###...####..', '###....####.', '.##########.', '..#####..###',
  ],
};

const PIPS: [number, number][][] = [
  [[3, 2]],
  [[1, 0], [5, 4]],
  [[1, 0], [3, 2], [5, 4]],
  [[1, 0], [5, 0], [1, 4], [5, 4]],
  [[1, 0], [5, 0], [3, 2], [1, 4], [5, 4]],
  [[1, 0], [1, 2], [1, 4], [5, 0], [5, 2], [5, 4]],
];

const ramp = (v: number, from: number, to: number) => (v <= from ? 0 : v >= to ? 1 : f(f(v - from) / f(to - from)));

function lattice(x: number, y: number, seed: number): number {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = (h + Math.imul(seed, 1274126177)) >>> 0;
  h = Math.imul((h ^ (h >>> 13)) >>> 0, 1274126177) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return f((h & 1023) / 1023);
}

/** Ruido de valor suave (0…1), determinista por semilla. */
function valueNoise(x: number, y: number, seed: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = f(x - x0);
  const fy = f(y - y0);
  const sx = f(f(fx * fx) * f(3 - f(2 * fx)));
  const sy = f(f(fy * fy) * f(3 - f(2 * fy)));
  const a = lattice(x0, y0, seed);
  const b = lattice(x0 + 1, y0, seed);
  const c = lattice(x0, y0 + 1, seed);
  const d = lattice(x0 + 1, y0 + 1, seed);
  const ab = f(a + f(f(b - a) * sx));
  const cd = f(c + f(f(d - c) * sx));
  return f(ab + f(f(cd - ab) * sy));
}

/** Casilla (0…count − 1) que hay en un ángulo de la rueda. */
export function pocketAt(degrees: number, count: number): number {
  const span = f(360 / count);
  let angle = f(degrees % 360);
  if (angle < 0) angle = f(angle + 360);
  return Math.min(count - 1, toInt(f(angle / span)));
}

const key = (x: number, y: number) => `${x},${y}`;

function grow(from: Set<string>, exclude: Set<string>, diagonal = true): Set<string> {
  const ring = new Set<string>();
  for (const k of from) {
    const [x, y] = k.split(',').map(Number);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if ((dx === 0 && dy === 0) || (!diagonal && dx !== 0 && dy !== 0)) continue;
        const p = key(x + dx, y + dy);
        if (!exclude.has(p)) ring.add(p);
      }
    }
  }
  return ring;
}

const toPoints = (set: Set<string>) => [...set].map((k) => k.split(',').map(Number) as [number, number]);

function diamonds(c: string, w: number, h: number): [number, number][] {
  if (c === 'P') return [[5, 5]];
  if (c === 'I') return [[toInt(w / 2) - 1, toInt(h / 2)]];
  return [];
}

function buildLetter(c: string, glyph: string[], x0: number, y0: number): Letter {
  const w = glyph[0].length;
  const h = glyph.length;
  const face = (gx: number, gy: number) => gx >= 0 && gy >= 0 && gx < w && gy < h && glyph[h - 1 - gy][gx] === '#';
  const solid = new Map<string, LetterPixel>();

  // El bisel: la cara corrida 1 y 2 px hacia abajo a la derecha, donde no hay cara.
  for (let gy = 0; gy < h; gy++) {
    for (let gx = 0; gx < w; gx++) {
      if (!face(gx, gy)) continue;
      for (let e = 1; e <= EXTRUSION; e++) {
        if (!face(gx + e, gy - e)) {
          const x = x0 + gx + e;
          const y = y0 + gy - e;
          solid.set(key(x, y), { x, y, color: Palette.BrassDark, face: false });
        }
      }
    }
  }

  for (let gy = 0; gy < h; gy++) {
    for (let gx = 0; gx < w; gx++) {
      if (!face(gx, gy)) continue;
      let color: Pixel;
      if (!face(gx - 1, gy) || !face(gx, gy + 1)) {
        color = Palette.BoneLight; // luz arriba a la izquierda
      } else if (!face(gx + 1, gy) || !face(gx, gy - 1)) {
        color = Palette.Brass;
      } else {
        const up = f(gy / (h - 1));
        color = up >= 0.5 ? Palette.Bone : up >= f(0.18) ? Palette.BrassLight : Palette.Brass;
      }
      solid.set(key(x0 + gx, y0 + gy), { x: x0 + gx, y: y0 + gy, color, face: true });
    }
  }

  for (const [gx, gy] of diamonds(c, w, h)) {
    // Un rombo carmín (cinco píxeles) sobre la cara.
    const diamond: [number, number, Pixel][] = [
      [0, 0, Palette.CrimsonLight], [1, 0, Palette.Crimson], [-1, 0, Palette.Crimson],
      [0, 1, Palette.Crimson], [0, -1, Palette.CrimsonDark],
    ];
    for (const [dx, dy, color] of diamond) {
      if (face(gx + dx, gy + dy)) {
        const x = x0 + gx + dx;
        const y = y0 + gy + dy;
        solid.set(key(x, y), { x, y, color, face: false });
      }
    }
  }

  const inside = new Set(solid.keys());
  const ring1 = grow(inside, inside);
  const within1 = new Set([...inside, ...ring1]);
  const ring2 = grow(within1, within1);
  const within2 = new Set([...within1, ...ring2]);
  const ring3 = grow(within2, within2, false);
  return { solid: [...solid.values()], rim1: toPoints(ring1), rim2: toPoints(ring2), rim3: toPoints(ring3) };
}

const fireShade = (heat: number) =>
  heat < f(0.3) ? Palette.CrimsonDark
  : heat < f(0.55) ? Palette.Crimson
  : heat < f(0.8) ? Palette.Orange
  : heat < f(1.02) ? Palette.BrassLight
  : Palette.BoneLight;

const smokeShade = (s: number) => (s < f(0.3) ? Palette.SmokeEdge : s < f(0.75) ? Palette.CyanDark : Palette.SmokeCore);

const ballRadius = (drop: number) => {
  const track = f(f(TRACK_OUTER + TRACK_INNER) / 2);
  const pocket = f(f(POCKET_OUTER + POCKET_INNER) / 2);
  return f(track + f(f(pocket - track) * drop));
};

export class TitleLogoRaster {
  readonly width: number;
  readonly height: number;
  readonly leftDie: Rect;
  readonly rightDie: Rect;
  readonly leftWheel: { x: number; y: number };
  readonly rightWheel: { x: number; y: number };
  readonly swirlCenter: { x: number; y: number };
  readonly swirlRadiusX = 70;
  readonly swirlRadiusY = 47;
  readonly shineFrom: number;
  readonly shineTo: number;

  /** Los píxeles del fotograma, con la y hacia arriba (fila 0 = abajo). */
  readonly pixels: Uint32Array;

  private readonly letters: Letter[];
  private readonly swirlR: Float32Array;
  private readonly swirlAngle: Float32Array;
  private readonly noiseA: Float32Array;
  private readonly noiseB: Float32Array;
  private readonly density: Float32Array;
  private readonly painted: Uint8Array;

  constructor(width = MIN_WIDTH, height = MIN_HEIGHT) {
    if (width < MIN_WIDTH || height < MIN_HEIGHT) {
      throw new RangeError(`El logo necesita al menos ${MIN_WIDTH}×${MIN_HEIGHT} px.`);
    }
    this.width = width;
    this.height = height;
    const cx = toInt(width / 2);
    const bottom = toInt((height - MIN_HEIGHT) / 2);

    // Tres filas, de abajo arriba: «SPIN», el «&» y «PIP».
    const spinLine = this.lineRect('SPIN', cx, bottom + 18, LETTER_HEIGHT);
    const ampersandLine = this.lineRect('&', cx, bottom + 43, AMPERSAND_HEIGHT);
    const pipLine = this.lineRect('PIP', cx, bottom + 59, LETTER_HEIGHT);
    const dieY = ampersandLine.y + 1;
    this.leftDie = { x: ampersandLine.x - 3 - DIE_SIZE, y: dieY, width: DIE_SIZE, height: DIE_SIZE };
    this.rightDie = { x: right(ampersandLine) + 3, y: dieY, width: DIE_SIZE, height: DIE_SIZE };
    const wheelY = f(ampersandLine.y + AMPERSAND_HEIGHT / 2);
    this.leftWheel = { x: f(this.leftDie.x - 3 - WHEEL_RADIUS), y: wheelY };
    this.rightWheel = { x: f(right(this.rightDie) + 3 + WHEEL_RADIUS), y: wheelY };
    this.swirlCenter = { x: cx, y: f(bottom + 49) };

    this.letters = [
      ...this.addLine('PIP', pipLine),
      ...this.addLine('&', ampersandLine),
      ...this.addLine('SPIN', spinLine),
    ];

    let shineMin = Number.MAX_SAFE_INTEGER;
    let shineMax = Number.MIN_SAFE_INTEGER;
    for (const letter of this.letters) {
      for (const p of letter.solid) {
        const u = p.x - toInt(p.y / 2);
        shineMin = Math.min(shineMin, u);
        shineMax = Math.max(shineMax, u);
      }
    }
    this.shineFrom = shineMin - 6;
    this.shineTo = shineMax + 3;

    const size = width * height;
    this.pixels = new Uint32Array(size);
    this.painted = new Uint8Array(size);
    this.swirlR = new Float32Array(size);
    this.swirlAngle = new Float32Array(size);
    this.noiseA = new Float32Array(size);
    this.noiseB = new Float32Array(size);
    this.density = new Float32Array(size);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const dx = f(f(f(x + 0.5) - this.swirlCenter.x) / this.swirlRadiusX);
        const dy = f(f(f(y + 0.5) - this.swirlCenter.y) / this.swirlRadiusY);
        const r = sqrt(f(f(dx * dx) + f(dy * dy)));
        const angle = atan2(dy, dx);
        this.swirlR[i] = r;
        this.swirlAngle[i] = angle;
        this.noiseA[i] = valueNoise(f(x / 5), f(y / 4), 17);
        this.noiseB[i] = valueNoise(f(x / 4), f(y / 5), 91);
        const rough = f(r + f(f(0.16) * f(this.noiseA[i] - 0.5)));
        const radial = f(ramp(r, SWIRL_INNER, f(SWIRL_INNER + f(0.14))) * f(1 - ramp(rough, f(0.84), f(0.98))));
        // Más denso arriba a la izquierda y abajo a la derecha, nunca del todo vacío.
        const quadrant = f(f(0.68) + f(f(0.32) * cos(f(2 * f(angle - f(2.36))))));
        this.density[i] = f(radial * quadrant);
      }
    }
  }

  get letterCount(): number {
    return this.letters.length;
  }

  /** Donde pueden salir destellos: las esquinas de los dados, el canto de las ruletas y unos puntos del remolino. */
  sparkleAnchors(): [number, number][] {
    const { leftDie, rightDie, leftWheel, rightWheel, swirlCenter: c, swirlRadiusX: rx, swirlRadiusY: ry } = this;
    return [
      [leftDie.x, top(leftDie) - 1],
      [right(rightDie) - 1, top(rightDie) - 1],
      [toInt(f(leftWheel.x - 6)), toInt(f(leftWheel.y + 6))],
      [toInt(f(rightWheel.x + 6)), toInt(f(rightWheel.y + 6))],
      [toInt(f(c.x - f(rx * f(0.72)))), toInt(f(c.y + f(ry * f(0.55))))],
      [toInt(f(c.x + f(rx * f(0.74)))), toInt(f(c.y - f(ry * f(0.5))))],
      [toInt(f(c.x + f(rx * f(0.6)))), toInt(f(c.y + f(ry * f(0.7))))],
    ];
  }

  /** Pinta un fotograma en `pixels` (todo el logo, transparente fuera). */
  render(frame: TitleLogoFrame): Uint32Array {
    this.pixels.fill(TRANSPARENT);
    this.painted.fill(0);
    this.drawSwirl(frame);
    this.drawWheel(this.leftWheel, frame.wheelRotation, frame, true);
    this.drawWheel(this.rightWheel, f(f(-1.3) * frame.wheelRotation), frame, false);
    this.drawDie(this.leftDie, frame.leftDieFace, frame.leftDieHop);
    this.drawDie(this.rightDie, frame.rightDieFace, frame.rightDieHop);
    this.drawLetters(frame);
    for (const ember of frame.embers) this.drawEmber(ember);
    for (const sparkle of frame.sparkles) this.drawSparkle(sparkle);
    return this.pixels;
  }

  // ---------- Remolino ----------

  private drawSwirl(frame: TitleLogoFrame): void {
    // La fase, en pasos de 1/1440 de vuelta: sumar vueltas enteras da el mismo dibujo.
    const turns = frame.swirlPhase - Math.floor(frame.swirlPhase);
    const phase = f((roundEven(turns * PHASE_STEPS) % PHASE_STEPS) / PHASE_STEPS);
    const spin = f(f(f(phase * STRAND_CYCLE) * 2) * PI);
    const flickerArg = f(f(f(2 * PI) * FLICKERS_PER_TURN) * phase);
    const flickerC = cos(flickerArg);
    const flickerS = sin(flickerArg);
    const twist = f(f(SWIRL_TWIST * 2) * PI);
    const twoPi = f(2 * PI);
    const { width, height } = this;
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = y * width + x;
        const density = this.density[i];
        if (density <= 0) continue;
        const nA = f(this.noiseA[i] - 0.5);
        const nB = f(this.noiseB[i] - 0.5);
        const a = f(f(f(f(SWIRL_ARMS * this.swirlAngle[i]) - f(twist * this.swirlR[i])) - spin) + f(SWIRL_WARP * nB));
        const band = cos(a);
        const flicker = f(f(nA * flickerC) + f(nB * flickerS));
        const crest = roundEven(f(a / twoPi));
        const fire = ((crest % STRAND_CYCLE) + STRAND_CYCLE) % STRAND_CYCLE !== STRAND_CYCLE - 1;
        const flareShift = fire ? f(f(0.55) * frame.flare) : f(-0.18);
        const threshold = f(f(f(SWIRL_THRESHOLD + f(f(1 - density) * f(1.15))) + f(f(0.3) * flicker)) - flareShift);
        if (band <= threshold || threshold >= 1) continue;
        const s = f(f(band - threshold) / f(1 - threshold));
        const inner = f(1 - ramp(this.swirlR[i], SWIRL_INNER, 1));
        this.pixels[i] = fire
          ? fireShade(f(f(f(f(0.6) * s) + f(f(0.72) * inner)) + f(f(0.25) * frame.flare)))
          : smokeShade(s);
      }
    }
  }

  // ---------- Letras ----------

  private drawLetters(frame: TitleLogoFrame): void {
    // Primero todos los contornos (tinta de fuera, filete carmín y tinta pegada), luego las caras.
    this.drawRing(frame, (letter) => letter.rim3, Palette.Ink);
    this.drawRing(frame, (letter) => letter.rim2, Palette.Crimson);
    this.drawRing(frame, (letter) => letter.rim1, Palette.Ink);
    this.letters.forEach((letter, l) => {
      const offset = frame.letterOffsets[l] ?? 0;
      for (const p of letter.solid) {
        let color = p.color;
        if (p.face && frame.shine !== NO_SHINE) {
          const band = p.x - toInt(p.y / 2) - frame.shine;
          color = band === 1 ? Palette.White : band === 0 || band === 2 ? Palette.BoneLight : color;
        }
        this.paint(p.x, p.y + offset, color);
      }
    });
  }

  private drawRing(frame: TitleLogoFrame, ring: (letter: Letter) => [number, number][], color: Pixel): void {
    this.letters.forEach((letter, l) => {
      const offset = frame.letterOffsets[l] ?? 0;
      for (const [x, y] of ring(letter)) this.paint(x, y + offset, color);
    });
  }

  private paint(x: number, y: number, color: Pixel): void {
    if (!this.inside(x, y)) return;
    const i = y * this.width + x;
    this.pixels[i] = color;
    this.painted[i] = 1;
  }

  private lineRect(text: string, cx: number, y: number, height: number): Rect {
    let width = 0;
    [...text].forEach((c, i) => {
      width += GLYPHS[c][0].length + (i > 0 ? LETTER_GAP : 0);
    });
    return { x: cx - toInt(width / 2), y, width, height };
  }

  private addLine(text: string, line: Rect): Letter[] {
    let x = line.x;
    return [...text].map((c) => {
      const glyph = GLYPHS[c];
      const letter = buildLetter(c, glyph, x, line.y);
      x += glyph[0].length + LETTER_GAP;
      return letter;
    });
  }

  // ---------- Ruletas ----------

  private ballPoint(degrees: number, radius: number): [number, number] {
    const radians = f(f(degrees * PI) / 180);
    return [
      roundEven(f(f(this.leftWheel.x + f(sin(radians) * radius)) - 0.5)),
      roundEven(f(f(this.leftWheel.y + f(cos(radians) * radius)) - 0.5)),
    ];
  }

  ballPosition(frame: TitleLogoFrame): [number, number] {
    return this.ballPoint(frame.ballAngle, ballRadius(frame.ballDrop));
  }

  /** La estela de la bola mientras corre: por donde acaba de pasar, sin repetir un píxel ni pisar la bola. */
  ballTrail(frame: TitleLogoFrame): [number, number][] {
    const trail: [number, number][] = [];
    if (frame.ballDrop >= 1) return trail;
    const [bx, by] = this.ballPosition(frame);
    for (const echo of frame.ballEchoes) {
      if (trail.length === TRAIL_LENGTH) break;
      const [px, py] = this.ballPoint(echo.angle, ballRadius(echo.drop));
      const dx = px - bx;
      const dy = py - by;
      const underBall = (dx === 0 || dx === 1) && (dy === 0 || dy === 1);
      if (!underBall && !trail.some(([tx, ty]) => tx === px && ty === py)) trail.push([px, py]);
    }
    return trail;
  }

  private drawWheel(center: { x: number; y: number }, rotation: number, frame: TitleLogoFrame, ball: boolean): void {
    const ballPocket = pocketAt(f(frame.ballAngle - frame.wheelRotation), WHEEL_POCKETS);
    const minX = Math.floor(f(f(center.x - WHEEL_RADIUS) - 1));
    const maxX = Math.ceil(f(f(center.x + WHEEL_RADIUS) + 1));
    const minY = Math.floor(f(f(center.y - WHEEL_RADIUS) - 1));
    const maxY = Math.ceil(f(f(center.y + WHEEL_RADIUS) + 1));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        if (!this.inside(x, y)) continue;
        const dx = f(f(x + 0.5) - center.x);
        const dy = f(f(y + 0.5) - center.y);
        const r = sqrt(f(f(dx * dx) + f(dy * dy)));
        if (r > f(WHEEL_RADIUS + 0.5)) continue;
        const angle = f(f(atan2(dx, dy) * 180) / PI);
        const lit = f(dy - dx) > 0;
        let color: Pixel;
        if (r > TRACK_OUTER) {
          color = Palette.Ink;
        } else if (r > TRACK_INNER) {
          const diamond = f(f(f(f(angle + f(22.5)) % 45) + 45) % 45);
          color = diamond < 8 ? Palette.BrassLight : lit ? Palette.WoodLight : Palette.Wood;
        } else if (r > POCKET_OUTER) {
          color = Palette.Ink;
        } else if (r > POCKET_INNER) {
          const pocket = pocketAt(f(angle - rotation), WHEEL_POCKETS);
          if (ball && frame.wheelFlash && pocket === ballPocket) color = Palette.BrassLight;
          else if (pocket === 0) color = lit ? Palette.FeltLight : Palette.Felt;
          else if ((pocket & 1) === 1) color = lit ? Palette.Crimson : Palette.CrimsonDark;
          else color = lit ? Palette.InkSoft : Palette.Ink;
        } else {
          color = r < f(1.2) ? Palette.BrassLight : lit ? Palette.Brass : Palette.BrassDark;
        }
        this.pixels[y * this.width + x] = color;
      }
    }

    if (!ball) return;
    const trail = this.ballTrail(frame);
    for (let k = trail.length - 1; k >= 0; k--) {
      const color = k === 0 ? Palette.BoneLight : k === 1 ? Palette.Bone : Palette.BrassLight;
      this.setInside(trail[k][0], trail[k][1], color);
    }
    const [bx, by] = this.ballPosition(frame);
    this.setInside(bx, by + 1, Palette.White);
    this.setInside(bx + 1, by + 1, Palette.BoneLight);
    this.setInside(bx, by, Palette.BoneLight);
    this.setInside(bx + 1, by, Palette.BoneShade);
  }

  // ---------- Dados ----------

  /** Un dado de marfil en tres cuartos: la tapa arriba, más clara, y la cara de delante con sus puntos (el uno, carmín). */
  private drawDie(rest: Rect, face: number, hop: number): void {
    const x0 = rest.x;
    const y0 = rest.y + hop;
    for (let y = 0; y < DIE_SIZE; y++) {
      for (let x = 0; x < DIE_SIZE; x++) {
        const edge = x === 0 || y === 0 || x === DIE_SIZE - 1 || y === DIE_SIZE - 1;
        const corner = (x === 0 || x === DIE_SIZE - 1) && (y === 0 || y === DIE_SIZE - 1);
        if (corner) continue;
        const color = edge ? Palette.Ink
          : y >= DIE_SIZE - 3 ? Palette.BoneLight
          : x === DIE_SIZE - 2 ? Palette.BoneShade
          : Palette.Bone;
        this.setInside(x0 + x, y0 + y, color);
      }
    }
    for (const [px, py] of PIPS[face - 1]) {
      this.setInside(x0 + 1 + px, y0 + 1 + py, face === 1 ? Palette.Crimson : Palette.Ink);
    }
  }

  // ---------- Brasas y destellos ----------

  private drawEmber(ember: TitleEmber): void {
    const { x, y, heat } = ember;
    if (x < 1 || y < 1 || x > this.width - 2 || y > this.height - 2 || this.painted[y * this.width + x]) return;
    this.pixels[y * this.width + x] = heat > f(0.7) ? Palette.BoneLight
      : heat > f(0.45) ? Palette.BrassLight
      : heat > f(0.2) ? Palette.Orange
      : Palette.CrimsonDark;
  }

  private drawSparkle(sparkle: TitleSparkle): void {
    if (sparkle.size <= 0) return;
    this.setFree(sparkle.x, sparkle.y, Palette.White);
    for (let arm = 1; arm < sparkle.size; arm++) {
      const color = arm === 1 ? Palette.BoneLight : Palette.BrassLight;
      this.setFree(sparkle.x + arm, sparkle.y, color);
      this.setFree(sparkle.x - arm, sparkle.y, color);
      this.setFree(sparkle.x, sparkle.y + arm, color);
      this.setFree(sparkle.x, sparkle.y - arm, color);
    }
  }

  /** Pinta (x, y) si está dentro del lienzo (sin tocar el borde) y no es de una letra. */
  private setFree(x: number, y: number, color: Pixel): void {
    if (x >= 1 && y >= 1 && x <= this.width - 2 && y <= this.height - 2 && !this.painted[y * this.width + x]) {
      this.pixels[y * this.width + x] = color;
    }
  }

  private setInside(x: number, y: number, color: Pixel): void {
    if (this.inside(x, y)) this.pixels[y * this.width + x] = color;
  }

  private inside(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }
}
