import { FLARE_SECONDS, frameAt, frameIndex } from '../title-logo/motion';
import { REST_FRAME, TitleLogoRaster, type TitleLogoFrame } from '../title-logo/raster';
import { onReducedMotionChange, prefersReducedMotion } from './motion';

/**
 * El logo vivo del menú: cambia el letrero quieto (title_sign.png, que sigue en la página para lectores de pantalla y
 * sin JavaScript) por un lienzo de 146×98 píxeles de arte donde se pinta, a 30 fotogramas por segundo, la misma
 * animación que en el juego. Al tocarlo, la llamarada. Se para fuera de la pantalla, con la pestaña oculta y si se pide
 * menos movimiento (entonces queda el logo quieto, idéntico al del juego en reposo).
 */
export function initTitleSign(sign: HTMLElement): void {
  const still = sign.querySelector('img');
  const raster = new TitleLogoRaster();
  const canvas = document.createElement('canvas');
  canvas.className = 'hero__logo hero__logo--live pixel';
  canvas.width = raster.width;
  canvas.height = raster.height;
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (!context) return;
  const image = context.createImageData(raster.width, raster.height);
  const out = new Uint32Array(image.data.buffer);

  let time = 0;
  let last = 0;
  let paintedFrame = -1;
  let flareAt = -1;
  let raf = 0;
  let visible = true;

  const paint = (frame: TitleLogoFrame) => {
    const pixels = raster.render(frame);
    const { width, height } = raster;
    // El juego cuenta las filas de abajo arriba; el lienzo, de arriba abajo.
    for (let y = 0; y < height; y++) out.set(pixels.subarray(y * width, (y + 1) * width), (height - 1 - y) * width);
    context.putImageData(image, 0, 0);
  };

  const paintNow = () => {
    paintedFrame = frameIndex(time);
    const flareAge = flareAt >= 0 ? time - flareAt : -1;
    paint(frameAt(time, raster, flareAge));
  };

  const tick = (now: number) => {
    raf = 0;
    if (!running()) return;
    time += Math.min(0.1, (now - (last || now)) / 1000);
    last = now;
    if (flareAt >= 0 && time - flareAt >= FLARE_SECONDS) flareAt = -1;
    if (frameIndex(time) !== paintedFrame) paintNow();
    raf = requestAnimationFrame(tick);
  };

  const running = () => visible && document.visibilityState === 'visible' && !prefersReducedMotion();

  const start = () => {
    if (raf || !running()) return;
    last = 0;
    raf = requestAnimationFrame(tick);
  };

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const rest = () => {
    stop();
    paintedFrame = -1;
    paint(REST_FRAME);
  };

  canvas.addEventListener('pointerdown', () => {
    if (prefersReducedMotion()) return;
    flareAt = time;
    paintedFrame = -1;
  });

  if (still) still.after(canvas);
  else sign.append(canvas);
  sign.classList.add('is-live');

  if (prefersReducedMotion()) rest();
  else paintNow();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  }).observe(sign);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') start();
    else stop();
  });

  onReducedMotionChange((reduced) => {
    if (reduced) rest();
    else {
      paintNow();
      start();
    }
  });
}
