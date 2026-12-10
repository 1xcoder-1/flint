import { ss } from '../core/easing';
import { cloudScale } from '../core/math';
import type { GrainVariant } from '../core/types';

export const rain: GrainVariant = {
  grain: 3, natural: 'in', extra: 2,
  timing: (g, P) => ({ delay: (1 - g.ly / P.h) * 0.45 + g.r1 * 0.2, life: 0.5 }),
  prepare(d, stride, count, P) {
    const sc = cloudScale(P);
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = (d[k + 3] - 0.5) * 20;
      d[k + 9] = (120 + d[k + 4] * 200) * sc;
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const LAND = 0.82;
    if (t < LAND) {
      const q = t / LAND;
      o.cx += d[k + 8] * (1 - q);
      o.cy -= d[k + 9] * (1 - q * q);
    } else {
      const q = (t - LAND) / (1 - LAND);
      o.cy -= Math.sin(q * Math.PI) * (1.5 + d[k + 5] * 2.5) * (1 - q);
    }
    o.a = ss(Math.min(1, t * 4));
  },
};
