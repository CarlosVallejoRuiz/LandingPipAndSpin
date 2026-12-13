import { defineConfig, type Plugin } from 'vite';
import { en } from './src/i18n/locales/en.ts';
import { escapeHtml, plainText, renderRich } from './src/i18n/markup.ts';

/**
 * Escribe el inglés dentro de index.html al servir y al compilar, así la página llega ya en su idioma
 * por defecto (sin parpadeo y legible para buscadores y redes):
 *   {{clave}}       → el texto con sus marcas de color, como HTML seguro.
 *   {{attr:clave}}  → el texto plano, escapado para un atributo.
 * Una clave que no exista en el diccionario rompe la compilación.
 */
function i18nHtml(): Plugin {
  const messages: Record<string, string> = en;
  return {
    name: 'pip-and-spin-i18n-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const missing = new Set<string>();
        const lookup = (key: string) => {
          if (!(key in messages)) missing.add(key);
          return messages[key] ?? '';
        };
        const output = html
          .replace(/\{\{attr:([\w.]+)\}\}/g, (_, key: string) => escapeHtml(plainText(lookup(key))))
          .replace(/\{\{([\w.]+)\}\}/g, (_, key: string) => renderRich(lookup(key)));
        if (missing.size > 0) {
          throw new Error(`index.html usa claves que no están en en.ts: ${[...missing].join(', ')}`);
        }
        return output;
      },
    },
  };
}

export default defineConfig({
  plugins: [i18nHtml()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
  },
});
