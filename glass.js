// Real liquid glass on the nav pill and the floating Coming soon pill, using
// liquidGL (MIT, NaughtyDuk; vendor/liquidGL-LICENSE.txt). Browsers without
// WebGPU or WebGL keep the CSS frosted glass from style.css.
//
// liquidGL makes its target ignore clicks, so the glass goes on an empty
// .lens layer behind each pill's content and the links stay clickable.
document.addEventListener('DOMContentLoaded', () => {
  if (typeof liquidGL !== 'function') return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shared = { snapshot: 'body', resolution: 2, zIndex: 50, reveal: 'fade', shadow: true };

  const lensIn = (host) => {
    // keep the pill's own text out of the picture it refracts
    host.setAttribute('data-liquid-ignore', '');
    const lens = document.createElement('div');
    lens.className = 'lens';
    host.prepend(lens);
    return lens;
  };
  const glassed = (host) => ({ init() { host.classList.add('glassed'); } });

  const nav = document.querySelector('nav.top');
  if (nav) {
    lensIn(nav);
    liquidGL({
      ...shared,
      target: 'nav.top > .lens',
      refraction: 0.012,
      aberration: 0.6,
      bevelDepth: 0.06,
      bevelWidth: 0.2,
      frost: 1.5,
      specular: !calm,
      tint: 'rgba(10, 10, 26, 0.35)',
      on: glassed(nav),
    });
  }

  const pill = document.querySelector('.float-cta');
  if (pill) {
    lensIn(pill);
    liquidGL({
      ...shared,
      target: '.float-cta > .lens',
      refraction: 0.02,
      aberration: 1,
      bevelDepth: 0.1,
      bevelWidth: 0.24,
      frost: 4,
      specular: !calm,
      interaction: calm ? 'none' : 'fluid',
      interactionStrength: 0.5,
      interactionRadius: 0.6,
      interactionViscosity: 0.5,
      magnify: 1.04,
      tint: null, // tint multiplies, so it only darkens; the blue is a CSS glaze above the lens
      on: glassed(pill),
    });
  }
});
