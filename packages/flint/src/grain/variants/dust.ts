import type { GrainVariant } from '../core/types';

export const dust: GrainVariant = {
  grain: 3, spread: 0.62, jitter: 0.1,
  timing: (g, P) => ({ delay: (g.lx / P.w) * 0.62 + (1 - g.ly / P.h) * 0.04 + g.r1 * 0.1, life: 0.42 }),
  step(o, t, d, k) {
    const e = t * t;
    o.cx += (50 + d[k + 3] * 150) * e;
    o.cy += -(15 + d[k + 4] * 110) * e + Math.sin(t * 7 + d[k + 5] * 6.28) * 5 * t;
    o.s = 1 - t * 0.55;
    o.rot = (d[k + 5] - 0.5) * 6 * e;
  },
};
