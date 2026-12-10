import { DPR } from './constants';

/**
 * The full viewport overlay every burst draws on, plus the offscreen layers the
 * goo and peel variants need. Moved verbatim from the original engine.ts.
 */
export type Stage = {
  overlay: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  /** Liquid layer for goo variants: allocated at the overlay size while a goo burst runs. */
  goo: HTMLCanvasElement;
  gctx: CanvasRenderingContext2D;
  flap: HTMLCanvasElement;
  fctx: CanvasRenderingContext2D;
};

let stage: Stage | null = null;

export const canvas2d = (c: HTMLCanvasElement, opts?: CanvasRenderingContext2DSettings) => c.getContext('2d', opts) as CanvasRenderingContext2D;

/**
 * The full viewport canvas every burst draws on. Its CSS box must match its bitmap exactly: on
 * iOS, 100vh is the viewport with the toolbar hidden while innerHeight is the visible one, so a
 * 100vh canvas stretched the grains downward. Both are sized from innerWidth / innerHeight and
 * follow the toolbar as it moves. Stacking: --flint-overlay-z, on top of the page by default.
 */
export function ensureStage(): Stage {
  if (stage) return stage;
  const overlay = document.createElement('canvas');
  overlay.className = 'flint-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  Object.assign(overlay.style, { position: 'fixed', left: '0', top: '0', pointerEvents: 'none', zIndex: 'var(--flint-overlay-z, 2147483000)' });
  document.body.appendChild(overlay);
  const resize = () => {
    overlay.width = innerWidth * DPR;
    overlay.height = innerHeight * DPR;
    overlay.style.width = innerWidth + 'px';
    overlay.style.height = innerHeight + 'px';
  };
  resize();
  addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);

  // Goo recipe: grains drawn offscreen, composited through blur + an alpha threshold
  // (alpha * 18 - 7), the same as the Skia gooey layer.
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = '<filter id="flint-goo" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/></filter>';
  document.body.appendChild(svg);

  const goo = document.createElement('canvas');
  goo.width = goo.height = 0;
  const flap = document.createElement('canvas');
  stage = { overlay, ctx: canvas2d(overlay), goo, gctx: canvas2d(goo), flap, fctx: canvas2d(flap) };
  return stage;
}
