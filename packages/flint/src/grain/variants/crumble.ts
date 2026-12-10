import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const crumble: GrainVariant = {
  // Heavy chunks break loose from the top down (delay grows with ly), tumble and squash as they land.
  grain: 5, spread: 0.55, jitter: 0.12, extra: 3,
  timing: (g, P) => ({ delay: (g.ly / P.h) * 0.35 + (1 - g.lx / P.w) * 0.1 + g.r1 * 0.14, life: 0.5 }),
  prepare(d, stride, count) {
    for (let i = 0; i < count; i++) {
      const k = i * stride, side = d[k + 3] - 0.5;
      d[k + 8] = side * 80;
      d[k + 9] = 60 + d[k + 4] * 200;
      d[k + 10] = side * 6 + (d[k + 5] - 0.5) * 3;
    }
  },
  step(o, t, d, k) {
    const e = t * t, land = ss(Math.max(0, (t - 0.55) / 0.45));
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e;
    o.rot = d[k + 10] * e;
    o.s = (1 - 0.2 * t) * (1 + 0.24 * land);
    o.a = 1 - ss(Math.max(0, (t - 0.32) / 0.68));
  },
};
