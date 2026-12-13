const query = window.matchMedia('(prefers-reduced-motion: reduce)');

/** ¿Pide la persona menos movimiento? Se consulta en cada uso: puede cambiar con la página abierta. */
export function prefersReducedMotion(): boolean {
  return query.matches;
}

export function onReducedMotionChange(listener: (reduced: boolean) => void): void {
  query.addEventListener('change', () => listener(query.matches));
}
