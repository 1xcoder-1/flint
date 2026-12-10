import { backOut, ss } from '../core/easing';
import { cloudScale } from '../core/math';
import type { GrainVariant } from '../core/types';

export const gather: GrainVariant = {
  grain: 3, natural: 'in', extra: 2,
  timing: (g, P) => ({ delay: (g.ly / P.h) * 0.4 + (g.lx / P.w) * 0.1 + g.r1 * 0.15, life: 0.5 }),
  prepare(d, stride, count, P) {
    const sc = cloudScale(P);
    for (let i = 0; i < count; i++) {
      const k = i * stride, ang = d[k + 3] * Math.PI * 2, dist = (40 + d[k + 4] * 120) * sc;
      d[k + 8] = Math.cos(ang) * dist; d[k + 9] = Math.sin(ang) * dist;
    }
  },
  step(o, t, d, k) {
    if (t >= 1) { o.a = 1; return; }
    const v = 1 - backOut(t);
    o.cx += d[k + 8] * v;
    o.cy += d[k + 9] * v;
    o.s = 1 - 0.6 * (1 - Math.min(1, t * 1.5));
    o.rot = (d[k + 5] - 0.5) * 4 * v;
    o.a = ss(Math.min(1, t * 2.5));
  },
};
