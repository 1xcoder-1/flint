import { burstOut } from '../core/math';
import type { GrainVariant } from '../core/types';

export const snap: GrainVariant = {
  grain: 3, ownsOrigin: true, extra: 2,
  timing: (g, P) => ({ delay: (Math.hypot(g.lx - P.ox, g.ly - P.oy) / (P.maxD || 1)) * 0.55 + g.r1 * 0.08, life: 0.45 }),
  prepare(d, stride, count, P) {
    const f = burstOut(d, P, P.n0 > 0 ? P.n0 : 1, 8, true);
    for (let i = 0; i < count; i++) f(i * stride);
  },
  step(o, t, d, k) {
    const u = 1 - t, e = 1 - u * u * u;
    o.cx += d[k + 8] * e;
    o.cy += d[k + 9] * e - 20 * t * t;
    o.s = 1 - 0.6 * t;
    o.rot = (d[k + 5] - 0.5) * 4 * e;
  },
};
