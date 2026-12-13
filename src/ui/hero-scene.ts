import { onLangChange } from '../i18n';
import { BOARD_FEET_FROM_BOTTOM, coverScale, SCENE_WIDTH, stackCaps, stageLayout } from './hero-layout';
import { onReducedMotionChange, prefersReducedMotion } from './motion';

interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
}

/** Pantallas apaisadas: la calle entera, con el logo y la pizarra clavados en la fachada. */
const STAGE_QUERY = '(min-width: 40em) and (min-aspect-ratio: 5/4)';

/** El mismo margen que --gutter en CSS: clamp(1rem, 4vw, 2.5rem). */
const gutterFor = (width: number) => Math.min(40, Math.max(16, width * 0.04));

const LAYOUT_VARS = [
  '--hero-height',
  '--scene-top',
  '--logo-scale',
  '--logo-x',
  '--logo-y',
  '--board-scale',
  '--board-x',
  '--board-bottom',
  '--ribbon-scale',
];

/**
 * La calle del héroe: escala la escena a un múltiplo entero (cada píxel de arte, un bloque cuadrado), coloca el logo y
 * la pizarra donde los pone el menú del juego sin que la portada pase del alto de la pantalla, hace llover en la misma
 * rejilla y, de vez en cuando, cae un rayo. Sin movimiento si se pide así.
 */
export function initHeroScene(hero: HTMLElement): void {
  const scene = hero.querySelector<HTMLElement>('[data-hero-scene]');
  if (!scene) return;
  const canvas = scene.querySelector<HTMLCanvasElement>('[data-rain]');
  const flash = scene.querySelector<HTMLElement>('[data-flash]');
  const sign = hero.querySelector<HTMLElement>('.hero__sign');
  const board = hero.querySelector<HTMLElement>('.board');
  const context = canvas?.getContext('2d') ?? null;
  const stage = window.matchMedia(STAGE_QUERY);

  let scale = 4;
  let drops: Drop[] = [];
  let frame = 0;
  let lastTime = 0;
  let visible = true;
  let lightningTimer = 0;

  const set = (name: string, value: number, unit = 'px') => hero.style.setProperty(name, `${value}${unit}`);

  /** Apaisado: todo sale de las medidas de la escena. */
  const layoutStage = (width: number) => {
    const place = stageLayout(width, window.innerHeight, gutterFor(width));
    scale = place.scale;
    set('--hero-height', place.height);
    set('--scene-left', place.sceneLeft);
    set('--scene-top', place.sceneTop);
    set('--logo-scale', place.logoScale, '');
    set('--logo-x', place.logoX);
    set('--logo-y', place.logoY);
    set('--board-scale', place.boardScale, '');
    set('--board-x', place.boardX);
    set('--board-bottom', place.boardBottom);
    set('--ribbon-scale', place.ribbonScale, '');
  };

  /**
   * Vertical: el logo arriba y la pizarra en la acera, delante de la puerta, a la escala más grande que quepa a lo
   * ancho; si no caben de alto en la pantalla, se encoge primero el más grande de los dos.
   */
  const layoutStack = (width: number) => {
    const height = window.innerHeight;
    scale = coverScale(width, height);
    set('--scene-left', Math.round((width - SCENE_WIDTH * scale) / 2));
    set('--scene-scale', scale, '');
    if (!sign || !board) return;
    const caps = stackCaps(width, gutterFor(width), scale);
    let logo = caps.logo;
    let chalk = caps.board;
    const style = getComputedStyle(hero);
    const chrome =
      Number.parseFloat(style.paddingTop) + Number.parseFloat(style.rowGap || '0') + BOARD_FEET_FROM_BOTTOM * scale;
    const apply = () => {
      set('--logo-scale', logo, '');
      set('--board-scale', chalk, '');
      set('--ribbon-scale', logo >= 5 ? 3 : 2, '');
    };
    apply();
    while (chrome + sign.offsetHeight + board.offsetHeight > height && (logo > 2 || chalk > 2)) {
      if (logo > 2 && (logo >= chalk || chalk === 2)) logo--;
      else chalk--;
      apply();
    }
  };

  const layout = () => {
    const width = hero.clientWidth;
    const staged = stage.matches;
    hero.classList.toggle('is-staged', staged);
    for (const name of LAYOUT_VARS) hero.style.removeProperty(name);
    if (staged) layoutStage(width);
    else layoutStack(width);
    set('--scene-scale', scale, '');
  };

  const fit = () => {
    layout();
    if (canvas) {
      const { width, height } = scene.getBoundingClientRect();
      canvas.width = Math.ceil(width / scale);
      canvas.height = Math.ceil(height / scale);
      seedRain();
      draw();
    }
  };

  const seedRain = () => {
    if (!canvas) return;
    const count = Math.round((canvas.width * canvas.height) / 900);
    drops = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: 2 + Math.floor(Math.random() * 3),
      speed: 140 + Math.random() * 90,
    }));
  };

  const draw = () => {
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (prefersReducedMotion()) return;
    for (const drop of drops) {
      context.fillStyle = drop.length > 3 ? 'rgba(168, 245, 248, 0.32)' : 'rgba(166, 151, 122, 0.28)';
      context.fillRect(Math.floor(drop.x), Math.floor(drop.y), 1, drop.length);
    }
  };

  const tick = (time: number) => {
    frame = 0;
    if (!canvas || !visible || prefersReducedMotion()) return;
    const delta = Math.min(0.05, (time - (lastTime || time)) / 1000);
    lastTime = time;
    for (const drop of drops) {
      drop.y += drop.speed * delta;
      drop.x -= drop.speed * delta * 0.12;
      if (drop.y > canvas.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * (canvas.width + 20);
      }
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (frame || !visible || prefersReducedMotion()) return;
    lastTime = 0;
    frame = requestAnimationFrame(tick);
    scheduleLightning();
  };

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    window.clearTimeout(lightningTimer);
  };

  const scheduleLightning = () => {
    window.clearTimeout(lightningTimer);
    if (!flash) return;
    lightningTimer = window.setTimeout(() => {
      if (visible && !prefersReducedMotion() && document.visibilityState === 'visible') {
        flash.classList.remove('is-striking');
        void flash.offsetWidth;
        flash.classList.add('is-striking');
      }
      scheduleLightning();
    }, 9000 + Math.random() * 9000);
  };

  // Se recoloca al cambiar el tamaño de la ventana (también su alto) y el idioma (la cinta puede partirse en dos líneas).
  let pending = 0;
  const refit = () => {
    if (pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      fitted = { width: window.innerWidth, height: window.innerHeight };
      fit();
    });
  };
  // En el móvil, las barras del navegador cambian el alto al desplazarse: eso no mueve la portada.
  const touch = window.matchMedia('(pointer: coarse)');
  let fitted = { width: window.innerWidth, height: window.innerHeight };
  window.addEventListener('resize', () => {
    const sameWidth = window.innerWidth === fitted.width;
    if (touch.matches && sameWidth && Math.abs(window.innerHeight - fitted.height) < 160) return;
    refit();
  });
  stage.addEventListener('change', refit);
  onLangChange(refit);
  // La cinta y la pizarra se miden con la fuente del juego: al cargarla, se vuelve a medir.
  void document.fonts?.ready.then(refit);
  fit();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  }).observe(hero);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') start();
    else stop();
  });

  onReducedMotionChange((reduced) => {
    if (reduced) {
      stop();
      draw();
    } else {
      start();
    }
  });
}
