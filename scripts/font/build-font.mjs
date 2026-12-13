// Compila la fuente pixel del juego («Backroom») en una webfont WOFF a partir de backroom-glyphs.json.
// Cada píxel de arte es un cuadrado de 100 unidades y el em mide 1000: con font-size de 20px, 30px, 40px…
// cada píxel de la fuente ocupa 2, 3, 4… píxeles de pantalla, sin medios píxeles.
//
// Uso: npm run font

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import opentype from 'opentype.js';

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(resolve(here, 'backroom-glyphs.json'), 'utf8'));
const outDir = resolve(here, '../../src/assets/fonts');
const outFile = resolve(outDir, 'backroom.woff');

const UNIT = 100;
const UNITS_PER_EM = 1000;
const { capHeight, accentRows, descentRows, spacing } = data;

/**
 * Traza el contorno de los píxeles encendidos de un glifo (y hacia arriba, línea base en y = 0).
 * Devuelve contornos cerrados en sentido antihorario para el exterior y horario para los huecos.
 */
function traceGlyph({ top, rows }) {
  const filled = new Set();
  const key = (x, y) => `${x},${y}`;
  rows.forEach((row, i) => {
    const y = capHeight - (top + i) - 1;
    [...row].forEach((cell, x) => {
      if (cell === '#') filled.add(key(x, y));
    });
  });

  const edges = [];
  for (const cell of filled) {
    const [x, y] = cell.split(',').map(Number);
    if (!filled.has(key(x, y - 1))) edges.push([x, y, x + 1, y]);
    if (!filled.has(key(x + 1, y))) edges.push([x + 1, y, x + 1, y + 1]);
    if (!filled.has(key(x, y + 1))) edges.push([x + 1, y + 1, x, y + 1]);
    if (!filled.has(key(x - 1, y))) edges.push([x, y + 1, x, y]);
  }

  const byStart = new Map();
  edges.forEach((edge, index) => {
    const k = key(edge[0], edge[1]);
    if (!byStart.has(k)) byStart.set(k, []);
    byStart.get(k).push(index);
  });

  const used = new Array(edges.length).fill(false);
  const contours = [];
  for (let first = 0; first < edges.length; first++) {
    if (used[first]) continue;
    const points = [];
    let current = first;
    while (current !== undefined && !used[current]) {
      used[current] = true;
      const [x0, y0, x1, y1] = edges[current];
      points.push([x0, y0]);
      const dx = x1 - x0;
      const dy = y1 - y0;
      const candidates = (byStart.get(key(x1, y1)) ?? []).filter((i) => !used[i]);
      // En un cruce en diagonal, gira a la izquierda: cada píxel que solo se toca por la esquina va en su propio contorno.
      const turn = (i) => {
        const [a, b, c, d] = edges[i];
        const ex = c - a;
        const ey = d - b;
        if (ex === -dy && ey === dx) return 0; // izquierda
        if (ex === dx && ey === dy) return 1; // recto
        return 2; // derecha
      };
      candidates.sort((a, b) => turn(a) - turn(b));
      current = candidates[0];
    }

    // Quita los vértices intermedios de los tramos rectos.
    const simplified = points.filter((point, i) => {
      const prev = points[(i - 1 + points.length) % points.length];
      const next = points[(i + 1) % points.length];
      return !((prev[0] === point[0] && point[0] === next[0]) || (prev[1] === point[1] && point[1] === next[1]));
    });
    contours.push(simplified);
  }
  return contours;
}

function widthOf({ rows }) {
  return Math.max(...rows.map((row) => row.length));
}

function makeGlyph(name, unicodes, glyph) {
  const path = new opentype.Path();
  for (const contour of traceGlyph(glyph)) {
    contour.forEach(([x, y], i) => {
      if (i === 0) path.moveTo(x * UNIT, y * UNIT);
      else path.lineTo(x * UNIT, y * UNIT);
    });
    path.close();
  }
  return new opentype.Glyph({
    name,
    unicodes,
    advanceWidth: (widthOf(glyph) + spacing) * UNIT,
    path,
  });
}

const glyphList = [
  new opentype.Glyph({ name: '.notdef', advanceWidth: 4 * UNIT, path: new opentype.Path() }),
];

// Alias: los espacios de no separación (los que pide el francés antes de « : ; ! ? ») usan el espacio del juego,
// y el guion que no parte línea, el guion del juego.
const aliases = {
  ' ': [' ', ' ', ' '],
  '-': ['‑'],
};

let index = 0;
for (const [char, glyph] of Object.entries(data.glyphs)) {
  const codePoint = char.codePointAt(0);
  const unicodes = [codePoint, ...(aliases[char] ?? []).map((c) => c.codePointAt(0))];
  const name = codePoint < 0x80 && /[A-Za-z0-9]/.test(char) ? char : `uni${codePoint.toString(16).toUpperCase().padStart(4, '0')}`;
  glyphList.push(makeGlyph(name, unicodes, glyph));
  index++;
}

const font = new opentype.Font({
  familyName: 'Backroom',
  styleName: 'Regular',
  unitsPerEm: UNITS_PER_EM,
  ascender: (capHeight + accentRows) * UNIT,
  descender: -descentRows * UNIT,
  designer: 'Tundra Games',
  manufacturer: 'Tundra Games',
  description: 'Pip & Spin house pixel font',
  version: '1.0',
  glyphs: glyphList,
});

const sfnt = Buffer.from(font.toArrayBuffer());
const woff = toWoff(sfnt);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, woff);
console.log(`${index} glifos · ${sfnt.length} B sfnt → ${woff.length} B WOFF · ${outFile}`);

/** Empaqueta una fuente sfnt (TTF/OTF) en WOFF 1.0, con cada tabla comprimida con zlib si así ocupa menos. */
function toWoff(buffer) {
  const flavor = buffer.readUInt32BE(0);
  const numTables = buffer.readUInt16BE(4);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const record = 12 + i * 16;
    tables.push({
      tag: buffer.readUInt32BE(record),
      checksum: buffer.readUInt32BE(record + 4),
      offset: buffer.readUInt32BE(record + 8),
      length: buffer.readUInt32BE(record + 12),
    });
  }
  tables.sort((a, b) => a.tag - b.tag);

  const pad4 = (n) => (n + 3) & ~3;
  let totalSfntSize = 12 + numTables * 16;
  let offset = 44 + numTables * 20;
  const chunks = [];
  const directory = Buffer.alloc(numTables * 20);
  tables.forEach((table, i) => {
    const raw = buffer.subarray(table.offset, table.offset + table.length);
    const compressed = deflateSync(raw);
    const body = compressed.length < raw.length ? compressed : raw;
    directory.writeUInt32BE(table.tag, i * 20);
    directory.writeUInt32BE(offset, i * 20 + 4);
    directory.writeUInt32BE(body.length, i * 20 + 8);
    directory.writeUInt32BE(table.length, i * 20 + 12);
    directory.writeUInt32BE(table.checksum, i * 20 + 16);
    const padded = Buffer.alloc(pad4(body.length));
    body.copy(padded);
    chunks.push(padded);
    offset += padded.length;
    totalSfntSize += pad4(table.length);
  });

  const header = Buffer.alloc(44);
  header.write('wOFF', 0, 'latin1');
  header.writeUInt32BE(flavor, 4);
  header.writeUInt32BE(offset, 8);
  header.writeUInt16BE(numTables, 12);
  header.writeUInt16BE(0, 14);
  header.writeUInt32BE(totalSfntSize, 16);
  header.writeUInt16BE(1, 20);
  header.writeUInt16BE(0, 22);
  return Buffer.concat([header, directory, ...chunks]);
}
