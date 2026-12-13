import { currentLang, isLang, onLangChange, setLang, type Lang } from '../i18n';
import { flagSvg } from './flags';

/** Los banderines del cordel: cada uno cambia el idioma al momento y marca el elegido con latón. */
export function initLanguagePicker(root: HTMLElement): void {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-lang]')];

  for (const button of buttons) {
    const cloth = button.querySelector<HTMLElement>('[data-flag]');
    const lang = button.dataset.lang;
    if (cloth && isLang(lang)) cloth.innerHTML = flagSvg(lang);
    button.addEventListener('click', () => {
      if (isLang(lang) && lang !== currentLang()) setLang(lang);
    });
  }

  const sync = (lang: Lang) => {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  };
  onLangChange(sync);
  sync(currentLang());
}
