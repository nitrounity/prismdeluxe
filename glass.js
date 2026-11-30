// Real liquid glass on the nav pill and the floating Coming soon pill, using
// liquidGL (MIT, NaughtyDuk; vendor/liquidGL-LICENSE.txt). Browsers without
// WebGPU or WebGL keep the CSS frosted glass from style.css.
//
// liquidGL makes its target ignore clicks, so the glass goes on an empty
// .lens layer behind each pill's content and the links stay clickable.
document.addEventListener('DOMContentLoaded', () => {
  if (typeof liquidGL !== 'function') return;
  // the app's environment blur: 6dp, applied before the lens refracts it
  window.liquidGLPreBlur = 6;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shared = { snapshot: 'body', resolution: 2, zIndex: 50, reveal: 'fade', shadow: true };
  // The app's library glass (LibraryLiquidGlass, the search field): the page
  // behind blurred ~6px, then bent hard through a deep rounded rim. The 1.5x
  // saturation and the whisper of white are CSS on the lens (style.css),
  // since liquidGL's tint can only darken.
  const APP_GLASS = {
    // fractions of the pill's height (patched liquidGL; see its header).
    // A wide bevel so the top and bottom rims bend too, not just the ends.
    refraction: 0.16,
    aberration: 0.12,
    bevelDepth: 0.45,
    bevelWidth: 0.42,
    frost: 0, // the blur happens once, before refraction (liquidGLPreBlur)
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
