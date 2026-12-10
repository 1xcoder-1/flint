import { eo, ss } from '../core/easing';
import type { GrainVariant } from '../core/types';

export const evaporate: GrainVariant = {
  // Burns off as mist: the view thins upward and lightens toward paper as it goes.
  grain: 2.5, spread: 0.5, jitter: 0.12, tint: 'paper',
  timing: (g, P) => ({ delay: (g.ly / P.h) * 0.3 + g.r1 * 0.22, life: 0.6 }),
  step(o, t, d, k, P) {
    const drift = Math.min(2, Math.max(0.3, P.n0 || 1)), e = eo(t);
    // The curl grows as the grain leaves, so the mist opens out instead of vibrating.
    o.cx += Math.sin(t * 4.2 + d[k + 5] * 6.28) * (6 + 10 * t) * drift * e + (d[k + 3] - 0.5) * 18 * e;
    o.cy -= (28 + d[k + 4] * 90) * e * (0.6 + 0.4 * drift);
    o.s = 1 - 0.45 * t;
    o.rot = (d[k + 5] - 0.5) * 2 * e;
    o.k = ss(Math.min(1, t * 1.6)) * 0.78;
  },
};
