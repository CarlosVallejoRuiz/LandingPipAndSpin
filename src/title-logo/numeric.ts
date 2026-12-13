/**
 * La aritmética del juego (C#): floats de 32 bits, redondeo al par (Math.Round / MathF.Round) y enteros sin signo
 * de 32 bits que se desbordan. Con esto, el logo sale igual píxel a píxel que en el menú.
 */

/** Redondea a float de 32 bits, como cada operación con float en C#. */
export const f = Math.fround;

/** π en float (MathF.PI). */
export const PI = f(Math.PI);

/** Math.Round / MathF.Round de .NET: la mitad, al par. */
export function roundEven(value: number): number {
  const floor = Math.floor(value);
  const rest = value - floor;
  if (rest > 0.5) return floor + 1;
  if (rest < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}

export const sin = (x: number) => f(Math.sin(x));
export const cos = (x: number) => f(Math.cos(x));
export const sqrt = (x: number) => f(Math.sqrt(x));
export const atan2 = (y: number, x: number) => f(Math.atan2(y, x));

/** (int)x de C#: trunca hacia el cero. */
export const toInt = Math.trunc;

/** Multiplicación de uint de C# (se queda con los 32 bits de abajo). */
export const mulU = (a: number, b: number) => Math.imul(a, b) >>> 0;

export function smoothStep(s: number): number {
  const x = s < 0 ? 0 : s > 1 ? 1 : s;
  return f(f(x * x) * f(3 - f(2 * x)));
}

/** TitleLogoMotion.Local: segundos dentro del ciclo y número de ciclo. */
export function local(seconds: number, period: number): { local: number; cycle: number } {
  const t = seconds < 0 || Number.isNaN(seconds) ? 0 : seconds;
  const cycle = Math.floor(f(t / period));
  return { local: f(t - f(cycle * period)), cycle };
}

/** TitleLogoMotion.Hash. */
export function hash(value: number, seed: number): number {
  let h = (mulU(value >>> 0, 0x9e3779b1) ^ mulU(seed >>> 0, 0x85ebca77)) >>> 0;
  h = (h ^ (h >>> 15)) >>> 0;
  h = mulU(h, 0x2c1b3c6d);
  h = (h ^ (h >>> 12)) >>> 0;
  h = mulU(h, 0x297a2d39);
  h = (h ^ (h >>> 15)) >>> 0;
  return h;
}

/** TitleLogoMotion.Unit: un hash a 0…1. */
export const unit = (h: number) => f((h & 0xffff) / 65535);
