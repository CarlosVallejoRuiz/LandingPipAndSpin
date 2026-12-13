/** La cabecera va transparente sobre la calle y se vuelve sólida en cuanto la calle queda atrás. */
export function initHeader(header: HTMLElement, hero: HTMLElement): void {
  new IntersectionObserver(
    ([entry]) => {
      header.classList.toggle('is-solid', !entry.isIntersecting);
    },
    { rootMargin: '-72px 0px 0px 0px', threshold: 0 },
  ).observe(hero);
}
