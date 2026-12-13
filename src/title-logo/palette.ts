/**
 * Los colores del logo, de CasinoPalette, empaquetados como un píxel RGBA de 32 bits en el orden de ImageData
 * (byte bajo = rojo). 0 es transparente.
 */
export type Pixel = number;

const rgb = (hex: string): Pixel => {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 0xff;
  const g = (value >> 8) & 0xff;
  const b = value & 0xff;
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
};

export const TRANSPARENT: Pixel = 0;

export const Palette = {
  Ink: rgb('#0B0910'),
  InkSoft: rgb('#18131F'),
  White: rgb('#FFFFFF'),
  Felt: rgb('#113126'),
  FeltLight: rgb('#1A4334'),
  Wood: rgb('#4A2214'),
  WoodLight: rgb('#73391F'),
  BrassDark: rgb('#5E4114'),
  Brass: rgb('#A47A2C'),
  BrassLight: rgb('#E0B55A'),
  CyanDark: rgb('#0E5661'),
  CrimsonDark: rgb('#560714'),
  Crimson: rgb('#B3142E'),
  CrimsonLight: rgb('#F2475D'),
  BoneShade: rgb('#A6977A'),
  Bone: rgb('#E6DCC3'),
  BoneLight: rgb('#FFF6DF'),
  /** PixelColor.Lerp(Crimson, BrassLight, 0.5): el naranja del fuego. */
  Orange: rgb('#CA6444'),
  /** PixelColor.Lerp(InkSoft, CyanDark, 0.5): el borde del humo. */
  SmokeEdge: rgb('#133440'),
  /** PixelColor.Lerp(CyanDark, Cyan, 0.45): el núcleo del humo. */
  SmokeCore: rgb('#1D8A96'),
} as const;
