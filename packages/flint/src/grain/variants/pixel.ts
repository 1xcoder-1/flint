import type { GrainVariant } from '../core/types';

export const pixel: GrainVariant = {
  grain: 7, spread: 0.65, jitter: 0.1,
  timing: (g) => ({ delay: g.r1 * 0.75, life: 0.32 }),
  step(o, t, d, k) {
    const q = Math.floor(t * 5) / 5;
    o.cx += (d[k + 3] - 0.5) * 24 * q;
    o.cy += (d[k + 4] - 0.5) * 24 * q;
    o.s = 1 - q;
    o.a = 1 - q * q;
  },
};
