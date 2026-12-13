import die1 from '../assets/media/sprites/die3q_1.png';
import die2 from '../assets/media/sprites/die3q_2.png';
import die3 from '../assets/media/sprites/die3q_3.png';
import die4 from '../assets/media/sprites/die3q_4.png';
import die5 from '../assets/media/sprites/die3q_5.png';
import die6 from '../assets/media/sprites/die3q_6.png';
import { onLangChange, t } from '../i18n';
import type { MessageKey } from '../i18n/locales/en';
import { renderRich } from '../i18n/markup';
import { prefersReducedMotion } from './motion';

const FACES = [die1, die2, die3, die4, die5, die6];
const DICE = 5;
const REROLLS = 2;

/** Las jugadas de dados con su base de Fichas × Mult en La casa (HandRankTable.CreateHouse + 5 × 1). */
export const COMBOS = [
  { id: 'five', key: 'combo.five', chips: 50, mult: 21 },
  { id: 'four', key: 'combo.four', chips: 35, mult: 13 },
  { id: 'full', key: 'combo.full', chips: 30, mult: 9 },
  { id: 'straight', key: 'combo.straight', chips: 25, mult: 8 },
  { id: 'three', key: 'combo.three', chips: 20, mult: 5 },
  { id: 'twoPair', key: 'combo.twoPair', chips: 15, mult: 3 },
  { id: 'pair', key: 'combo.pair', chips: 10, mult: 2 },
  { id: 'high', key: 'combo.high', chips: 5, mult: 1 },
] as const satisfies readonly { id: string; key: MessageKey; chips: number; mult: number }[];

type Combo = (typeof COMBOS)[number];

/** La mejor jugada de cinco dados de seis caras, como HandEvaluator: la escalera son cinco caras seguidas. */
export function evaluate(values: readonly number[]): Combo {
  const counts = new Map<number, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const groups = [...counts.values()].sort((a, b) => b - a);
  const [primary = 0, secondary = 0] = groups;
  const faces = [...counts.keys()].sort((a, b) => a - b);
  const straight =
    faces.length === 5 && faces[4] - faces[0] === 4;

  const id =
    primary >= 5 ? 'five'
    : primary === 4 ? 'four'
    : primary === 3 && secondary >= 2 ? 'full'
    : straight ? 'straight'
    : primary === 3 ? 'three'
    : primary === 2 && secondary === 2 ? 'twoPair'
    : primary === 2 ? 'pair'
    : 'high';
  return COMBOS.find((combo) => combo.id === id) as Combo;
}

const rollDie = () => 1 + Math.floor(Math.random() * 6);

/**
 * «Agita el cubilete»: cinco dados con los sprites del juego, dos re-tiradas y la jugada que sale,
 * con su base de Fichas × Mult resaltada en la tabla de jugadas.
 */
export function initDiceTray(root: HTMLElement): void {
  const dice = [...root.querySelectorAll<HTMLButtonElement>('[data-die]')];
  const images = dice.map((die) => die.querySelector('img') as HTMLImageElement);
  const rollButton = root.querySelector<HTMLButtonElement>('[data-roll]');
  const result = root.querySelector<HTMLElement>('[data-result]');
  const hint = root.querySelector<HTMLElement>('[data-hint]');
  const rows = [...document.querySelectorAll<HTMLElement>('[data-combo]')];
  if (dice.length !== DICE || !rollButton || !result || !hint) return;

  let values = [1, 2, 3, 4, 5];
  let held = new Array<boolean>(DICE).fill(false);
  let rerolls = REROLLS;
  let phase: 'empty' | 'rolled' | 'done' = 'empty';
  let rolling = false;

  const render = () => {
    dice.forEach((die, i) => {
      images[i].src = FACES[values[i] - 1];
      const canHold = phase === 'rolled' && !rolling;
      die.disabled = !canHold;
      die.setAttribute('aria-pressed', String(held[i]));
      die.classList.toggle('is-held', held[i]);
      die.classList.toggle('is-idle', phase === 'empty');
      die.setAttribute(
        'aria-label',
        t(held[i] ? 'cup.dieHeld' : 'cup.die', { n: i + 1, value: values[i] }),
      );
    });

    rollButton.textContent =
      phase === 'empty' ? t('cup.roll')
      : phase === 'rolled' ? t('cup.reroll', { n: rerolls })
      : t('cup.newHand');
    rollButton.disabled = rolling;

    const combo = phase === 'empty' ? null : evaluate(values);
    result.innerHTML = combo
      ? renderRich(t('cup.result', { combo: t(combo.key), chips: combo.chips, mult: combo.mult }))
      : renderRich(t('cup.empty'));
    hint.textContent =
      phase === 'empty' ? t('cup.hint.start') : phase === 'rolled' ? t('cup.hint.hold') : t('cup.hint.done');

    for (const row of rows) {
      const active = combo !== null && row.dataset.combo === combo.id;
      row.classList.toggle('is-active', active);
      if (active) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    }
  };

  const settle = (targets: number[]) => {
    values = targets;
    rolling = false;
    render();
  };

  const roll = () => {
    if (rolling) return;
    if (phase === 'empty' || phase === 'done') {
      held = new Array<boolean>(DICE).fill(false);
      rerolls = REROLLS;
      phase = 'rolled';
    } else {
      rerolls -= 1;
      if (rerolls === 0) phase = 'done';
    }

    const targets = values.map((value, i) => (held[i] ? value : rollDie()));
    if (prefersReducedMotion()) {
      settle(targets);
      return;
    }

    // Los dados que se tiran dan unas vueltas antes de caer: unas pocas caras al azar y la buena.
    rolling = true;
    render();
    const tumbling = dice.filter((_, i) => !held[i]);
    for (const die of tumbling) die.classList.add('is-rolling');
    let steps = 0;
    const spin = window.setInterval(() => {
      steps += 1;
      values = values.map((value, i) => (held[i] ? value : rollDie()));
      images.forEach((image, i) => {
        image.src = FACES[values[i] - 1];
      });
      if (steps >= 6) {
        window.clearInterval(spin);
        for (const die of tumbling) die.classList.remove('is-rolling');
        settle(targets);
      }
    }, 55);
  };

  rollButton.addEventListener('click', roll);
  dice.forEach((die, i) => {
    die.addEventListener('click', () => {
      if (phase !== 'rolled' || rolling) return;
      held[i] = !held[i];
      render();
    });
  });

  // El teclado del juego: Z tira (cuando el foco está en la bandeja).
  root.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'z' && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      roll();
    }
  });

  onLangChange(render);
  render();
}
