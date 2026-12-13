/**
 * Las marcas de color de los textos, las mismas que usa el juego:
 * [c]…[/] cian = Fichas, [m]…[/] carmín = Mult y crupieres, [b]…[/] latón = dinero, rondas y combinaciones.
 * Además, [i]…[/] para cursiva y un salto de línea con «\n».
 * Los diccionarios nunca llevan HTML: todo se escapa y solo estas marcas se convierten en etiquetas.
 */

const TAGS: Record<string, string> = {
  c: '<span class="tone-chips">',
  m: '<span class="tone-mult">',
  b: '<span class="tone-brass">',
  i: '<em>',
};

const CLOSE: Record<string, string> = { c: '</span>', m: '</span>', b: '</span>', i: '</em>' };

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** El texto como HTML seguro, con las marcas de color convertidas. */
export function renderRich(text: string): string {
  const open: string[] = [];
  let html = '';
  const pattern = /\[(c|m|b|i)\]|\[\/\]|\n/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    html += escapeHtml(text.slice(last, match.index));
    last = (match.index ?? 0) + match[0].length;
    if (match[0] === '\n') {
      html += '<br>';
    } else if (match[0] === '[/]') {
      const tag = open.pop();
      if (tag) html += CLOSE[tag];
    } else {
      const tag = match[1];
      open.push(tag);
      html += TAGS[tag];
    }
  }
  html += escapeHtml(text.slice(last));
  while (open.length) html += CLOSE[open.pop() as string];
  return html;
}

/** El texto sin marcas (para atributos como alt, aria-label o content). */
export function plainText(text: string): string {
  return text.replace(/\[(c|m|b|i)\]|\[\/\]/g, '').replace(/\n/g, ' ');
}
