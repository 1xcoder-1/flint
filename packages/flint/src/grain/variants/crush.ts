import { ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const crush: GrainVariant = {
  // Pressed inward and down: the view is squeezed into the floor line.
  grain: 3, spread: 0.5, jitter: 0.12, extra: 3,
  timing: (g, P) => ({ delay: (1 - g.ly / P.h) * 0.35 + g.r1 * 0.12, life: 0.4 }),
  prepare(d, stride, count, P) {
    const squeeze = 0.3; // keeps some width, so the pile reads as crushed paper not a line
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = P.w / 2 + (d[k] - P.w / 2) * squeeze + (d[k + 3] - 0.5) * 24 - d[k];
      d[k + 9] = P.h + 10 + d[k + 4] * 32 - d[k + 1];
      d[k + 10] = (d[k + 5] - 0.5) * 5;
    }
  },
  step(o, t, d, k) {
    const e = t * t;
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e;
    o.rot = d[k + 10] * e;
    o.s = (1 - 0.55 * t) * (1 + 0.25 * Math.sin(t * Math.PI));
    o.a = 1 - ss(Math.max(0, (t - 0.1) / 0.9)); // lands on 0 at t=1, so the pile is gone before the burst is deleted
  },
};
