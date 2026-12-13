/**
 * El tráiler no se descarga hasta que alguien lo pide: el botón con la imagen del anuncio
 * se cambia por el vídeo, que empieza solo y se queda con el foco.
 */
export function initTrailer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>('[data-trailer-play]');
  const source = root.dataset.src;
  if (!button || !source) return;

  button.addEventListener('click', () => {
    const video = document.createElement('video');
    video.className = 'trailer__video';
    video.src = import.meta.env.BASE_URL + source; // desde la raíz de la web publicada (/LandingPipAndSpin/)
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'auto';
    const poster = button.querySelector('img');
    if (poster) video.poster = poster.currentSrc || poster.src;
    const label = button.querySelector('[data-i18n="trailer.play"]')?.textContent?.trim();
    if (label) video.setAttribute('aria-label', label);
    button.replaceWith(video);
    video.focus();
    void video.play().catch(() => {
      // Si el navegador no deja empezar solo, quedan los controles del vídeo.
    });
  });
}
