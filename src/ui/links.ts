import { links } from '../config';
import { escapeHtml } from '../i18n/markup';

/**
 * Pone los enlaces de config.ts en la página. Sin página de Steam, el botón de deseados queda como aviso
 * («Steam page coming soon») y la opción STEAM de la pizarra, apagada; con ella, las dos llevan a la lista de deseados.
 */
export function applyLinks(): void {
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('[data-link="discord"]')) {
    anchor.href = links.discord;
  }

  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('[data-link="playtest"]')) {
    anchor.href = links.playtest || links.discord;
  }

  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('[data-link="steam"]')) {
    if (links.steam) {
      anchor.href = links.steam;
      anchor.removeAttribute('aria-disabled');
      anchor.dataset.i18n = 'pact.cta.wishlist';
      anchor.target = '_blank';
      anchor.rel = 'noopener';
    } else {
      anchor.removeAttribute('href');
      anchor.setAttribute('aria-disabled', 'true');
      anchor.dataset.i18n = 'pact.cta.steamSoon';
    }
  }

  // La opción STEAM de la pizarra: apagada, como «CONTINUAR» en el juego sin partida, hasta que haya página.
  // Con página, se enciende y pasa a ser la principal (en carmín).
  const steamOption = document.querySelector<HTMLAnchorElement>('[data-link="steam-option"]');
  if (steamOption && links.steam) {
    steamOption.href = links.steam;
    steamOption.target = '_blank';
    steamOption.rel = 'noopener';
    steamOption.removeAttribute('aria-disabled');
    steamOption.removeAttribute('role');
    steamOption.dataset.hint = 'hero.hint.steam';
    steamOption.classList.add('is-primary');
    document.querySelector('[data-option="trailer"]')?.classList.remove('is-primary');
  }

  const emailRow = document.querySelector<HTMLElement>('[data-contact-email-row]');
  const email = emailRow?.querySelector<HTMLElement>('[data-contact-email]');
  const contact = document.querySelector<HTMLElement>('[data-contact]');
  if (emailRow && email && contact && links.email) {
    const address = escapeHtml(links.email);
    email.innerHTML = `<a href="mailto:${address}">${address}</a>`;
    emailRow.hidden = false;
    contact.hidden = true;
  }
}
