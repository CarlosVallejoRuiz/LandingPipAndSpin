import { t } from '../i18n';
import type { MessageKey } from '../i18n/locales/en';
import { renderRich } from '../i18n/markup';

/**
 * El pie de la pizarra, como en el menú del juego: una línea de tiza que dice qué hace la opción bajo el ratón (o con
 * el foco) y, si no, el estado del juego. Guarda la clave en data-i18n, así que un cambio de idioma la vuelve a escribir.
 */
export function initChalkBoard(board: HTMLElement): void {
  const hint = board.querySelector<HTMLElement>('[data-board-hint]');
  if (!hint) return;
  const fallback = (hint.dataset.i18n ?? 'hero.hint.default') as MessageKey;

  const show = (key: MessageKey) => {
    if (hint.dataset.i18n === key) return;
    hint.dataset.i18n = key;
    hint.innerHTML = renderRich(t(key));
  };

  for (const option of board.querySelectorAll<HTMLElement>('[data-hint]')) {
    // La clave se lee al entrar: links.ts la cambia en la opción STEAM cuando hay página.
    const enter = () => show(option.dataset.hint as MessageKey);
    const leave = () => show(fallback);
    option.addEventListener('pointerenter', enter);
    option.addEventListener('focus', enter);
    option.addEventListener('pointerleave', leave);
    option.addEventListener('blur', leave);
  }
}
