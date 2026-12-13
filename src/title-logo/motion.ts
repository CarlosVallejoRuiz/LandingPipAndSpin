import { cos, f, hash, local, PI, roundEven, sin, smoothStep, toInt, unit } from './numeric';
import {
  NO_SHINE,
  TRAIL_LENGTH,
  WHEEL_POCKETS,
  type TitleEmber,
  type TitleLogoFrame,
  type TitleLogoRaster,
  type TitleSparkle,
} from './raster';

/**
 * La animación del logo del menú (TitleLogoMotion.cs), determinista y a 30 fotogramas por segundo: el remolino gira
 * una vuelta de su dibujo cada 12 s y suelta brasas; las letras respiran un píxel en ola y de vez en cuando saltan
 * una tras otra; un brillo las barre; los dados saltan por turnos y caen en otra cara; la ruleta de la izquierda lanza
 * la bola y la de la derecha gira al revés. Al tocarlo, la llamarada.
 */

export const FRAME_RATE = 30;
const SWIRL_PERIOD = 12;
export const FLARE_SECONDS = f(1.2);
const FLARE_ATTACK = f(0.15);
const BREATH_PERIOD = f(3.2);
const HOP_PERIOD = f(6.5);
const HOP_DURATION = f(0.36);
const HOP_STAGGER = f(0.07);
const HOP_HEIGHT = 3;
const SHINE_PERIOD = f(5.5);
const SHINE_DURATION = f(0.8);
const DIE_HOP_PERIOD = f(4.2);
const DIE_HOP_DURATION = f(0.5);
const DIE_HOP_HEIGHT = 5;
const WHEEL_PERIOD = f(7.5);
const WHEEL_SPEED = -45;
const BALL_ROLL = f(4.4);
const BALL_DROP_TIME = f(0.5);
const BALL_TURNS = 4;
const FLASH_DURATION = f(0.5);
const TRAIL_SECONDS = f(1 / 60);
const EMBER_COUNT = 14;
const EMBER_LIFE = f(1.7);
const SPARKLE_SLOTS = 3;
const SPARKLE_LIFE = f(0.55);

export const frameIndex = (seconds: number) =>
  seconds <= 0 || Number.isNaN(seconds) ? 0 : Math.floor(f(seconds * FRAME_RATE));

/** Lo viva que está la llamarada (0…1): sube en 0,15 s y se apaga hasta 1,2 s. */
export function flare(age: number): number {
  if (Number.isNaN(age) || age < 0 || age >= FLARE_SECONDS) return 0;
  if (age < FLARE_ATTACK) return f(age / FLARE_ATTACK);
  const fall = f(1 - f(f(age - FLARE_ATTACK) / f(FLARE_SECONDS - FLARE_ATTACK)));
  return f(fall * f(Math.sqrt(fall)));
}

/** La vuelta de más del remolino durante la llamarada; al acabar vale 0, que dibuja lo mismo que 1. */
const extraTurn = (age: number) =>
  Number.isNaN(age) || age < 0 || age >= FLARE_SECONDS ? 0 : smoothStep(f(age / FLARE_SECONDS));

/** Altura (px, hacia arriba) de la letra: respira un píxel en ola y cada 6,5 s da un saltito tras la anterior. */
export function letterOffset(letter: number, seconds: number): number {
  const breath = Math.sin((2.0 * Math.PI * seconds) / BREATH_PERIOD - letter * 0.55);
  let offset = breath > 0.55 ? 1 : breath < -0.55 ? -1 : 0;
  const at = f(f(local(seconds, HOP_PERIOD).local - f(HOP_PERIOD - f(1.2))) - f(letter * HOP_STAGGER));
  if (at >= 0 && at < HOP_DURATION) {
    const hop = roundEven(f(HOP_HEIGHT * sin(f(f(at / HOP_DURATION) * PI))));
    offset = Math.max(offset, hop);
  }
  return Math.max(-1, offset);
}

/** Por dónde pasa el brillo diagonal (o NO_SHINE). */
function shine(seconds: number, raster: TitleLogoRaster): number {
  const at = local(seconds, SHINE_PERIOD).local;
  const start = f(SHINE_PERIOD - SHINE_DURATION);
  if (at < start) return NO_SHINE;
  const s = smoothStep(f(f(at - start) / SHINE_DURATION));
  return raster.shineFrom + toInt(roundEven(f(s * (raster.shineTo - raster.shineFrom))));
}

/** La cara del dado en su ciclo: dos ciclos seguidos nunca dan la misma. */
function dieFace(cycle: number, seed: number): number {
  const start = seed === 0 ? 4 : 2;
  const bump = hash(cycle >>> 0, (23 + seed * 31) >>> 0) & 1;
  const face = (start + 3 * cycle + bump) % 6;
  return (face < 0 ? face + 6 : face) + 1;
}

/** Un dado: quieto en su cara; al final de cada ciclo da un saltito y, en lo más alto, cambia de cara. */
function die(seconds: number, shift: number, seed: number): { face: number; hop: number } {
  const { local: at, cycle } = local(f(f(seconds + DIE_HOP_PERIOD) - shift), DIE_HOP_PERIOD);
  const start = f(DIE_HOP_PERIOD - DIE_HOP_DURATION);
  if (at < start) return { face: dieFace(cycle, seed), hop: 0 };
  const s = f(f(at - start) / DIE_HOP_DURATION);
  const hop = roundEven(f(DIE_HOP_HEIGHT * sin(f(s * PI))));
  return { face: s < 0.5 ? dieFace(cycle, seed) : dieFace(cycle + 1, seed), hop };
}

/** Ángulo (relativo a la rueda) del centro de la casilla donde queda la bola en el ciclo. */
function ballPocketAngle(cycle: number): number {
  const pocket = hash((cycle + 1000) >>> 0, 41) % WHEEL_POCKETS;
  return f(f(f(360 * pocket) / WHEEL_POCKETS) + f(180 / WHEEL_POCKETS));
}

/**
 * La ruleta de la bola: gira despacio y, cada 7,5 s, la bola sale de su casilla, corre al revés frenando, baja a su
 * casilla nueva y viaja con la rueda; la casilla destella.
 */
function wheel(seconds: number): { rotation: number; ball: number; drop: number; flash: boolean } {
  const t = Math.max(0, seconds);
  const rotation = f(WHEEL_SPEED * t);
  const { local: at, cycle } = local(t, WHEEL_PERIOD);
  const from = ballPocketAngle(cycle - 1);
  const to = ballPocketAngle(cycle);
  const travel = f(f(f(f(f(to - from) % 360) + 360) % 360) + 360 * BALL_TURNS);
  if (at >= BALL_ROLL) {
    const flash = f(at - BALL_ROLL) < FLASH_DURATION;
    return { rotation, ball: f(rotation + to), drop: 1, flash: flash && cycle >= 0 };
  }
  const s = f(at / BALL_ROLL);
  const rest = f(1 - s);
  const eased = f(1 - f(f(rest * rest) * rest));
  const relative = f(from + f(travel * eased));
  const dropStart = f(BALL_ROLL - BALL_DROP_TIME);
  const drop = at < f(0.15) ? f(1 - f(at / f(0.15)))
    : at < dropStart ? 0
    : smoothStep(f(f(at - dropStart) / BALL_DROP_TIME));
  return { rotation, ball: f(rotation + relative), drop, flash: false };
}

/** Las brasas: salen del anillo del remolino hacia fuera y hacia arriba, frenando, y se enfrían. */
function embers(seconds: number, raster: TitleLogoRaster, flareLevel: number): TitleEmber[] {
  const count = EMBER_COUNT + (flareLevel > 0 ? Math.ceil(f(EMBER_COUNT * Math.min(1, flareLevel))) : 0);
  const list: TitleEmber[] = [];
  const { swirlCenter: c, swirlRadiusX: rx, swirlRadiusY: ry } = raster;
  for (let i = 0; i < count; i++) {
    const life = f(EMBER_LIFE * f(f(0.8) + f(f(0.4) * unit(hash(i, 61)))));
    const { local: age, cycle } = local(f(seconds + f(life * unit(hash(i, 67)))), life);
    const h = hash(cycle >>> 0, (i * 131 + 7) >>> 0);
    const angle = f(f(2 * PI) * unit(h));
    const ring = f(f(0.78) + f(f(0.12) * unit(hash(h, 3))));
    const speed = f(9 + f(7 * unit(hash(h, 5))));
    const s = f(age / life);
    const rest = f(1 - s);
    const travel = f(f(f(speed * f(1 - f(rest * rest))) * life) / 2);
    const x = f(c.x + f(cos(angle) * f(f(rx * ring) + travel)));
    const y = f(f(c.y + f(sin(angle) * f(f(ry * ring) + f(travel * f(0.6))))) + f(6 * s));
    list.push({ x: roundEven(x), y: roundEven(y), heat: Math.min(1, Math.max(0, f(1 - s))) });
  }
  return list;
}

function sparkles(seconds: number, anchors: [number, number][]): TitleSparkle[] {
  const list: TitleSparkle[] = [];
  if (anchors.length === 0) return list;
  for (let slot = 0; slot < SPARKLE_SLOTS; slot++) {
    const period = f(f(1.9) + f(f(0.7) * slot));
    const { local: at, cycle } = local(f(seconds + f(slot * f(0.41))), period);
    if (at >= SPARKLE_LIFE) continue;
    const step = toInt(f(f(at / SPARKLE_LIFE) * 5));
    const size = step === 2 ? 3 : step === 1 || step === 3 ? 2 : 1;
    const [x, y] = anchors[hash(cycle >>> 0, (slot * 97 + 3) >>> 0) % anchors.length];
    list.push({ x, y, size });
  }
  return list;
}

/** El logo a los `seconds` segundos (redondeados a su fotograma), con la llamarada que empezó hace `flareAge` s. */
export function frameAt(seconds: number, raster: TitleLogoRaster, flareAge = -1): TitleLogoFrame {
  const t = f(frameIndex(seconds) / FRAME_RATE);
  const letterOffsets = Array.from({ length: raster.letterCount }, (_, i) => letterOffset(i, t));
  const { rotation, ball, drop, flash } = wheel(t);
  const ballEchoes = Array.from({ length: TRAIL_LENGTH }, (_, k) => {
    const past = wheel(f(t - f((k + 1) * TRAIL_SECONDS)));
    return { angle: past.ball, drop: past.drop };
  });
  const left = die(t, 0, 0);
  const rightDie = die(t, f(DIE_HOP_PERIOD / 2), 1);
  const flareLevel = flare(flareAge);
  return {
    letterOffsets,
    shine: shine(t, raster),
    wheelRotation: rotation,
    ballAngle: ball,
    ballDrop: Math.min(1, Math.max(0, drop)),
    wheelFlash: flash,
    ballEchoes,
    leftDieFace: left.face,
    leftDieHop: Math.max(0, left.hop),
    rightDieFace: rightDie.face,
    rightDieHop: Math.max(0, rightDie.hop),
    swirlPhase: f(f(t / SWIRL_PERIOD) + extraTurn(flareAge)),
    flare: Math.min(1, Math.max(0, flareLevel)),
    embers: embers(t, raster, flareLevel),
    sparkles: sparkles(t, raster.sparkleAnchors()),
  };
}
