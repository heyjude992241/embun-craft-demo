const garden = document.querySelector('.garden');
const gardenHint = document.querySelector('.garden-hint');

if (garden) {
  const hideHint = () => {
    if (!gardenHint) return;
    gardenHint.classList.add('is-hidden');
  };

  garden.addEventListener('pointerdown', () => {
    hideHint();

    if (
      typeof triggerGust === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      triggerGust();
    }
  }, { passive: true });

  window.setTimeout(hideHint, 6500);
}
