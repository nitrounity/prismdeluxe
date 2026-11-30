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
  // The app's library glass (LibraryLiquidGlass, the search field): the page
  // behind blurred ~6px, then bent hard through a deep rounded rim. The 1.5x
  // saturation and the whisper of white are CSS on the lens (style.css),
  // since liquidGL's tint can only darken.
  const APP_GLASS = {
    refraction: 0.02,
    aberration: 0.15,
    bevelDepth: 0.24,
    bevelWidth: 0.26,
    frost: 4,
    magnify: 1,
    tint: null,
  };

  const lensIn = (host) => {
    // keep the pill's own text out of the picture it refracts
    host.setAttribute('data-liquid-ignore', '');
    const lens = document.createElement('div');
    lens.className = 'lens';
    host.prepend(lens);
    return lens;
  };
  const glassed = (host) => ({ init() { host.classList.add('glassed'); } });

  // liquidGL's page rasteriser can't draw gradient-clipped text and paints
  // the whole gradient as a block, so leave the gradient headings out.
  document.querySelectorAll('.hero h1').forEach((el) => el.setAttribute('data-liquid-ignore', ''));

  const nav = document.querySelector('nav.top');
  if (nav) {
    lensIn(nav);
    liquidGL({
      ...shared,
      target: 'nav.top > .lens',
      ...APP_GLASS,
      specular: !calm,
      on: glassed(nav),
    });
  }

  const pill = document.querySelector('.float-cta');
  if (pill) {
    lensIn(pill);
    liquidGL({
      ...shared,
      target: '.float-cta > .lens',
      ...APP_GLASS,
      specular: !calm,
      interaction: calm ? 'none' : 'fluid',
      interactionStrength: 0.5,
      interactionRadius: 0.6,
      interactionViscosity: 0.5,
      on: glassed(pill),
    });
  }
});
