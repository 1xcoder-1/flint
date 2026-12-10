import { eo, ss } from '../core/easing';
import { cloudScale } from '../core/math';
import type { GrainVariant } from '../core/types';

export const sink: GrainVariant = {
  // In from underneath: grains float up from below and cushion into place.
  grain: 3, natural: 'in', spread: 0.55, jitter: 0.12, extra: 2,
  timing: (g, P) => ({ delay: (1 - g.ly / P.h) * 0.4 + g.r1 * 0.16, life: 0.55 }),
  prepare(d, stride, count, P) {
    const sc = cloudScale(P);
    for (let i = 0; i < count; i++) {
      const k = i * stride;
      d[k + 8] = (d[k + 3] - 0.5) * 26;
      d[k + 9] = (90 + d[k + 4] * 150) * sc;
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const rise = 1 - eo(t);
    o.cx += d[k + 8] * rise;
    o.cy += d[k + 9] * rise;
    o.s = 1 + 0.3 * Math.sin(t * Math.PI);
    o.rot = (d[k + 5] - 0.5) * 2 * rise;
    o.a = ss(Math.min(1, t * 3));
  },
};
