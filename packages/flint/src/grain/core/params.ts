import { DPR } from './constants';
import type { Origin, Params, PlayOptions, Point } from './types';

/** Origin + params builders shared by play(), shatter and the variants. Moved verbatim from the original engine.ts. */

export function originPoint(o: Origin | undefined, w: number, h: number): Point {
  if (o === 'left') return { x: 0, y: h / 2 };
  if (o === 'right') return { x: w, y: h / 2 };
  if (o === 'top') return { x: w / 2, y: 0 };
  if (o === 'bottom') return { x: w / 2, y: h };
  if (o === 'center' || !o) return { x: w / 2, y: h / 2 };
  return o;
}

export function originField(o: Origin, lx: number, ly: number, P: Params) {
  if (o === 'left') return lx / P.w;
  if (o === 'right') return 1 - lx / P.w;
  if (o === 'top') return ly / P.h;
  if (o === 'bottom') return 1 - ly / P.h;
  return Math.hypot(lx - P.ox, ly - P.oy) / (P.maxD || 1);
}

/** core.ts buildParams. */
export function buildParams(b: PlayOptions, grain: number, duration: number): Params {
  const { w, h } = b;
  const o = originPoint(b.origin, w, h);
  const maxD = Math.max(Math.hypot(o.x, o.y), Math.hypot(w - o.x, o.y), Math.hypot(o.x, h - o.y), Math.hypot(w - o.x, h - o.y));
  const t = b.target, n = b.n ?? [];
  // Origin on the device pixel grid, so a burst that ends with every grain at rest paints the
  // view exactly where it sits and the hand back to the real node is invisible.
  const px = Math.round(b.x * DPR) / DPR, py = Math.round(b.y * DPR) / DPR;
  return {
    x: px, y: py, w, h, grain,
    cols: Math.ceil(w / grain), rows: Math.ceil(h / grain),
    maxR: Math.hypot(w / 2, h / 2),
    dir: b.direction === 'in' ? 1 : 0,
    sec: duration / 1000,
    ox: o.x, oy: o.y, maxD,
    vx: b.velocity?.x ?? 0, vy: b.velocity?.y ?? 0,
    tx: t ? t.x + t.width / 2 : innerWidth / 2, ty: t ? t.y + t.height / 2 : innerHeight - 64,
    tw: t?.width ?? 24, th: t?.height ?? 24,
    n0: n[0] ?? 0, n1: n[1] ?? 0, n2: n[2] ?? 0,
  };
}
