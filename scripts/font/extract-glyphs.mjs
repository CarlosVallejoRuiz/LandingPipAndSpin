// Extrae los glifos de la fuente pixel del juego (BackroomFont.cs) a un JSON que usa build-font.mjs.
// Solo lee el archivo de origen: no toca nada del repositorio del juego.
//
// Uso: npm run font:extract -- [ruta/a/BackroomFont.cs]
// Por defecto busca ../PipAndSpin/Assets/_Project/Scripts/Presentation/PixelArt/BackroomFont.cs

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const defaultSource = resolve(
  here,
  '../../../PipAndSpin/Assets/_Project/Scripts/Presentation/PixelArt/BackroomFont.cs',
);
const source = resolve(process.argv[2] ?? defaultSource);
const output = resolve(here, 'backroom-glyphs.json');

const code = readFileSync(source, 'utf8');

const constant = (name) => {
  const match = code.match(new RegExp(`public const int ${name} = (\\d+);`));
  if (!match) throw new Error(`No encuentro la constante ${name} en ${source}`);
  return Number(match[1]);
};

/** Convierte un literal de carácter de C# (sin las comillas) en su carácter. */
const unescapeChar = (literal) => {
  if (!literal.startsWith('\\')) return literal;
  const escapes = { '\\\\': '\\', "\\'": "'", '\\"': '"', '\\n': '\n', '\\t': '\t' };
  if (escapes[literal]) return escapes[literal];
  const unicode = literal.match(/^\\u([0-9a-fA-F]{4})$/);
  if (unicode) return String.fromCharCode(parseInt(unicode[1], 16));
  throw new Error(`Literal de carácter no soportado: ${literal}`);
};

// Iconos de uso privado (TextIcons): nombre → carácter.
const icons = {};
for (const match of code.matchAll(/public const char (\w+) = '((?:\\.|[^'\\])+)';/g)) {
  icons[match[1]] = unescapeChar(match[2]);
}

const glyphs = {};
const addPattern = /Add\(\s*(?:'((?:\\u[0-9a-fA-F]{4}|\\.|[^'\\]))'|TextIcons\.(\w+))\s*,\s*"([.#/]*)"\s*(?:,\s*(-?\d+)\s*)?\)/g;
for (const match of code.matchAll(addPattern)) {
  const char = match[1] !== undefined ? unescapeChar(match[1]) : icons[match[2]];
  if (char === undefined) throw new Error(`Icono desconocido: ${match[2]}`);
  glyphs[char] = { top: match[4] ? Number(match[4]) : 0, rows: match[3].split('/') };
}

const data = {
  source: 'Assets/_Project/Scripts/Presentation/PixelArt/BackroomFont.cs',
  capHeight: constant('CapHeight'),
  accentRows: constant('AccentRows'),
  descentRows: constant('DescentRows'),
  spacing: constant('Spacing'),
  lineGap: constant('LineGap'),
  icons,
  glyphs,
};

writeFileSync(output, `${JSON.stringify(data, null, 2)}\n`);
console.log(`${Object.keys(glyphs).length} glifos → ${output}`);
