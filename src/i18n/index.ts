import { de } from './locales/de';
import { en, type MessageKey, type Messages } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { it } from './locales/it';
import { plainText, renderRich } from './markup';

/** Los idiomas del juego, en el orden del selector. La página siempre arranca en inglés. */
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];
export const DEFAULT_LANG: Lang = 'en';

const dictionaries: Record<Lang, Messages> = { en, es, it, de, fr };

let current: Lang = DEFAULT_LANG;
const listeners = new Set<(lang: Lang) => void>();

export function isLang(value: string | null | undefined): value is Lang {
  return LANGUAGES.some((language) => language.code === value);
}

export function currentLang(): Lang {
  return current;
}

/** El texto de una clave en el idioma actual, con sus {variables} sustituidas. */
export function t(key: MessageKey, vars: Record<string, string | number> = {}): string {
  const template = dictionaries[current][key] ?? en[key];
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

/** Reescribe en el idioma actual todo lo marcado con data-i18n y data-i18n-attr dentro de root. */
export function applyTranslations(root: ParentNode = document): void {
  for (const element of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const key = element.dataset.i18n as MessageKey;
    element.innerHTML = renderRich(t(key));
  }

  for (const element of root.querySelectorAll<HTMLElement>('[data-i18n-attr]')) {
    for (const pair of (element.dataset.i18nAttr ?? '').split(';')) {
      const [attribute, key] = pair.split(':').map((part) => part.trim());
      if (attribute && key) element.setAttribute(attribute, plainText(t(key as MessageKey)));
    }
  }
}

export function setLang(lang: Lang): void {
  if (!isLang(lang)) return;
  current = lang;
  document.documentElement.lang = lang;
  document.title = plainText(t('meta.title'));
  applyTranslations();
  for (const listener of listeners) listener(lang);
}

export function onLangChange(listener: (lang: Lang) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
