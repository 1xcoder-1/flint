import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const bloom: GrainVariant = {
  // The view swells out of its own centre, the whole frame growing until it is whole.
  grain: 3, natural: 'in', extra: 2,
  timing: (g) => ({ delay: g.r1 * 0.5, life: 0.45 }),
  prepare(d, stride, count, P) {
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      // Start at 22% of the view around its centre, so the frame itself grows.
      d[k + 8] = (P.w / 2 - d[k]) * 0.78 + (d[k + 3] - 0.5) * 10;
      d[k + 9] = (P.h / 2 - d[k + 1]) * 0.78 + (d[k + 4] - 0.5) * 10;
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - ss(t);
    o.cx += d[k + 8] * v;
    o.cy += d[k + 9] * v;
    // Scale overshoots on the way in, the frame lands with a small pop.
    o.s = 0.55 + 0.45 * eo(t) + 0.14 * Math.max(0, Math.sin((t - 0.55) * Math.PI * 2.6)) * ss(Math.min(1, t * 3));
    o.rot = (d[k + 5] - 0.5) * 1.5 * v;
    o.a = ss(Math.min(1, t * 3.2));
  },
};
