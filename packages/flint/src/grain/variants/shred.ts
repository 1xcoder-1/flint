import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const shred: GrainVariant = {
  // The view is cut into vertical strips that peel off and fall.
  grain: 4, spread: 0.55, jitter: 0.1, extra: 3,
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.42 + g.r1 * 0.1, life: 0.45 }),
  prepare(d, stride, count, P) {
    const span = Math.max(1, P.cols - 1);
    for (let i = 0; i < count; i++) {
      const k = i * stride, col = Math.min(span, Math.floor(d[k] / P.grain)), side = col / span - 0.5;
      // Strips fan apart as they fall, the outer ones hardest, so the page reads as paper.
      d[k + 8] = side * 60 + (d[k + 3] - 0.5) * 20;
      d[k + 9] = 80 + d[k + 4] * 180 + Math.abs(side) * 40;
      d[k + 10] = side * 2.4 + (d[k + 5] - 0.5) * 0.8;
    }
  },
  step(o, t, d, k) {
    const e = t * t;
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e;
    o.rot = d[k + 10] * e;
    o.s = 1 - 0.3 * t;
    o.a = 1 - ss(Math.max(0, (t - 0.25) / 0.75));
  },
};
