// Real liquid glass on the nav pill and the floating Coming soon pill, using
// liquidGL (MIT, NaughtyDuk; vendor/liquidGL-LICENSE.txt). Browsers without
// WebGPU or WebGL keep the CSS frosted glass from style.css.
document.addEventListener('DOMContentLoaded', () => {
  if (typeof liquidGL !== 'function') return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shared = { snapshot: 'body', resolution: 2, zIndex: 50, reveal: 'fade', shadow: true };

  liquidGL({
    ...shared,
    target: 'nav.top',
    refraction: 0.012,
    aberration: 0.6,
    bevelDepth: 0.06,
    bevelWidth: 0.2,
    frost: 1.5,
    specular: !calm,
    tint: 'rgba(10, 10, 26, 0.35)',
  });

  if (document.querySelector('.float-cta')) {
    liquidGL({
      ...shared,
      target: '.float-cta',
      refraction: 0.02,
      aberration: 1,
      bevelDepth: 0.1,
      bevelWidth: 0.24,
      frost: 1,
      specular: !calm,
      interaction: calm ? 'none' : 'fluid',
      interactionStrength: 0.5,
      interactionRadius: 0.6,
      interactionViscosity: 0.5,
      magnify: 1.04,
      tint: 'rgba(40, 110, 255, 0.38)',
    });
  }
});
